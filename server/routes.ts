import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { sendContactEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const result = insertContactMessageSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validationError.message 
        });
      }

      const message = await storage.createContactMessage(result.data);
      
      console.log("📨 New contact message received:", {
        name: message.name,
        email: message.email,
        company: message.company,
        timestamp: message.createdAt,
      });

      try {
        await sendContactEmail(result.data);
        res.status(201).json({ 
          success: true, 
          message: "Contact message received and email sent successfully",
          id: message.id,
        });
      } catch (emailError: any) {
        if (emailError?.name === 'EmailConfigError') {
          res.status(201).json({ 
            success: true, 
            message: "Contact message received successfully (email notifications not configured)",
            id: message.id,
            warning: "Email notifications are not configured on the server",
          });
        } else {
          console.error("❌ Email notification failed:", emailError);
          res.status(500).json({ 
            error: "Message received but failed to send email notification. Please try again or contact us directly.",
            messageStored: true,
          });
        }
      }
    } catch (error) {
      console.error("Error processing contact message:", error);
      res.status(500).json({ 
        error: "Failed to process contact message" 
      });
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const messages = await storage.getAllContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Error fetching contact messages:", error);
      res.status(500).json({ 
        error: "Failed to fetch contact messages" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
