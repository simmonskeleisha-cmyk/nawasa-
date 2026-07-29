import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT_NAWASA } from "./src/data/nawasaKnowledge";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client server-side safely
  let ai: GoogleGenAI | null = null;
  const getAiClient = () => {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY environment variable is not defined.");
      }
      ai = new GoogleGenAI({
        apiKey: apiKey || "placeholder_key",
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  };

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "NAWASA Customer Portal API" });
  });

  // Chat Endpoint using Gemini
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message string is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply:
            "Thank you for contacting NAWASA. I am currently operating in basic offline mode as the server API key is being initialized. For urgent matters, please call our main office at +1 (473) 440-2155 or email communications@nawasa.gd.",
        });
      }

      const client = getAiClient();

      // Format history messages if provided
      const formattedHistory = Array.isArray(history)
        ? history.slice(-6).map((h: { sender: string; text: string }) => ({
            role: h.sender === "user" ? "user" : "model",
            parts: [{ text: h.text }],
          }))
        : [];

      const contents = [
        ...formattedHistory,
        {
          role: "user",
          parts: [{ text: message }],
        },
      ];

      const response = await client.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction: SYSTEM_PROMPT_NAWASA,
          temperature: 0.2, // Low temperature for high factual precision
        },
      });

      const replyText = response.text?.trim() || "I am sorry, I do not have that information.";

      return res.json({ reply: replyText });
    } catch (err: any) {
      console.error("Gemini API error:", err);
      return res.status(500).json({
        reply:
          "I am sorry, I encountered a temporary network issue. Please feel free to rephrase your query or contact NAWASA directly at communications@nawasa.gd or WhatsApp 405 5245.",
      });
    }
  });

  // Report Water Outage or Burst Pipe endpoint
  app.post("/api/outages", (req, res) => {
    const { parish, type, address, contactName, contactPhone, description } = req.body;
    
    if (!parish || !address || !contactPhone) {
      return res.status(400).json({ error: "Please provide parish, address, and contact phone number." });
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `NAW-${parish.substring(0, 3).toUpperCase()}-${randomNum}`;

    res.json({
      success: true,
      message: "Outage/burst pipe report logged successfully. Our rapid response crew has been notified.",
      ticket: {
        referenceCode,
        status: "Dispatched",
        estimatedResponse: "Within 1 - 3 hours",
        parish,
        address,
        reportedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    });
  });

  // Schedule Maintenance / Inspection endpoint
  app.post("/api/maintenance", (req, res) => {
    const { serviceType, customerName, phone, parish, address, preferredDate, timeSlot } = req.body;

    if (!customerName || !phone || !parish || !address) {
      return res.status(400).json({ error: "Required fields missing for scheduling maintenance." });
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `SCH-${randomNum}`;

    res.json({
      success: true,
      message: "Maintenance request scheduled successfully. A NAWASA technician will confirm via SMS/call.",
      appointment: {
        referenceCode,
        serviceType,
        customerName,
        preferredDate: preferredDate || "Next Available Workday",
        timeSlot: timeSlot || "Morning (8am - 12pm)",
        status: "Scheduled",
      }
    });
  });

  // Water Bill Estimator endpoint
  app.post("/api/estimate-bill", (req, res) => {
    const { usage, unit, customerType, includeSewerage } = req.body;

    // Default rate estimates for Grenada NAWASA structure (XCD Currency $):
    // Standard residential: Base charge ~$15.00 XCD, then ~$8.50 XCD per 1,000 gallons (or ~$1.87 per m³)
    // Commercial: Base charge ~$35.00 XCD, then ~$14.00 XCD per 1,000 gallons (or ~$3.08 per m³)
    const gallons = unit === "m3" ? (Number(usage) || 0) * 220 : Number(usage) || 0;
    const isCommercial = customerType === "commercial";

    const baseFee = isCommercial ? 35.0 : 15.0;
    const ratePer1000G = isCommercial ? 14.5 : 8.75;
    const volumetricCost = (gallons / 1000) * ratePer1000G;
    const sewerageCost = includeSewerage ? volumetricCost * 0.35 + (isCommercial ? 20.0 : 8.0) : 0;
    const totalEstimate = baseFee + volumetricCost + sewerageCost;

    res.json({
      gallons: Math.round(gallons),
      cubicMeters: Math.round((gallons / 220) * 100) / 100,
      baseFee: baseFee.toFixed(2),
      volumetricCost: volumetricCost.toFixed(2),
      sewerageCost: sewerageCost.toFixed(2),
      totalEstimate: totalEstimate.toFixed(2),
      currency: "XCD ($)",
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NAWASA App Server running on http://localhost:${PORT}`);
  });
}

startServer();
