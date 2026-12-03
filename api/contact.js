import { randomUUID } from "crypto";
import { fromZodError } from "zod-validation-error";
import { z } from "zod";

const storage = new Map();
const rateBuckets = new Map();

const insertContactMessageSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Invalid email address").max(254),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
});

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function allowRequest(key, limit = 5, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const existing = rateBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) return false;
  existing.count += 1;
  rateBuckets.set(key, existing);
  return true;
}

function applySecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
}

function getAllowedOrigin(req) {
  const origin = req.headers.origin;
  const allowed = [
    "https://10cls-corp.com",
    "https://www.10cls-corp.com",
    process.env.SITE_ORIGIN,
  ].filter(Boolean);

  if (origin && allowed.includes(origin)) return origin;
  if (process.env.NODE_ENV !== "production" && origin?.startsWith("http://localhost")) {
    return origin;
  }
  return allowed[0] || "https://10cls-corp.com";
}

export default async function handler(req, res) {
  applySecurityHeaders(res);

  const allowedOrigin = getAllowedOrigin(req);
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Vary", "Origin");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (req.method === "POST") {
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

      const id = randomUUID();
      const message = {
        ...result.data,
        id,
        company: result.data.company?.trim() ? result.data.company.trim() : null,
        createdAt: new Date(),
      };

      storage.set(id, message);

      console.log("New contact message received:", {
        id: message.id,
        timestamp: message.createdAt,
      });

      return res.status(201).json({
        success: true,
        message: "Contact message received successfully",
        id: message.id,
      });
    } catch (error) {
      console.error("Error processing contact message");
      return res.status(500).json({
        error: "Failed to process contact message",
      });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
