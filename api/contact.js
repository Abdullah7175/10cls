import express from "express";
import { randomUUID } from "crypto";
import { fromZodError } from "zod-validation-error";
import { z } from "zod";

// In-memory storage (replace with database in production)
const storage = new Map();

// Contact message schema
const insertContactMessageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters")
});

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      const messages = Array.from(storage.values());
      return res.json(messages);
    } catch (error) {
      console.error("Error fetching contact messages:", error);
      return res.status(500).json({
        error: "Failed to fetch contact messages"
      });
    }
  }

  if (req.method === 'POST') {
    try {
      const result = insertContactMessageSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({
          error: "Validation failed",
          details: validationError.message
        });
      }

      const id = randomUUID();
      const message = {
        ...result.data,
        id,
        company: result.data.company ?? null,
        createdAt: new Date()
      };

      storage.set(id, message);

      console.log("📧 New contact message received:", {
        name: message.name,
        email: message.email,
        company: message.company,
        timestamp: message.createdAt
      });

      return res.status(201).json({
        success: true,
        message: "Contact message received successfully",
        id: message.id
      });
    } catch (error) {
      console.error("Error processing contact message:", error);
      return res.status(500).json({
        error: "Failed to process contact message"
      });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
