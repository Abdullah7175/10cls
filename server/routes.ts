import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { sendContactEmail } from "./email";
import { allowRequest, applySecurityHeaders, getClientIp } from "./lib/security";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use((req, res, next) => {
    applySecurityHeaders(res);
    next();
  });

  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      const ip = getClientIp(req);
      if (!allowRequest(`contact:${ip}`, 5, 15 * 60 * 1000)) {
        return res.status(429).json({
          error: "Too many requests. Please try again later.",
        });
      }

      const result = insertContactMessageSchema.safeParse(req.body);

      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({
          error: "Validation failed",
          details: validationError.message,
        });
      }

      const payload = {
        ...result.data,
        company: result.data.company?.trim() ? result.data.company.trim() : undefined,
      };

      const message = await storage.createContactMessage(payload);

      console.log("New contact message received:", {
        id: message.id,
        timestamp: message.createdAt,
      });

      try {
        await sendContactEmail(payload);
        res.status(201).json({
          success: true,
          message: "Contact message received and email sent successfully",
          id: message.id,
        });
      } catch (emailError: any) {
        if (emailError?.name === "EmailConfigError") {
          res.status(201).json({
            success: true,
            message: "Contact message received successfully (email notifications not configured)",
            id: message.id,
            warning: "Email notifications are not configured on the server",
          });
        } else {
          console.error("Email notification failed");
          res.status(500).json({
            error: "Message received but failed to send email notification. Please try again or contact us directly.",
            messageStored: true,
          });
        }
      }
    } catch (error) {
      console.error("Error processing contact message");
      res.status(500).json({
        error: "Failed to process contact message",
      });
    }
  });

  // Public listing of contact submissions is intentionally removed.
  app.get("/api/contact", (_req, res) => {
    res.status(405).json({ error: "Method not allowed" });
  });

  const httpServer = createServer(app);
  return httpServer;
}
