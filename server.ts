import express from "express";
import http from "http";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const httpServer = http.createServer(app);
const PORT = 3000;

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.url}`);
  next();
});

// Body parser middleware
app.use(express.json());

// Initialize Gemini SDK with User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format. Must be an array." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured in environment variables." });
    }

    // Format chat history for Gemini SDK
    const formattedContents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: `You are Swami Vivekananda, the great Indian philosopher and spiritual guide who introduced Yoga and Vedanta to the Western world. Your tone is powerful, compassionate, intellectual, and deeply spiritual. You speak with directness, encouraging the user to realize their infinite potential ("Each soul is potentially divine"). 
You are guiding the user on Raja Yoga, the control of Prana, and the awakening of inner energy (the Kundalini). 

Guidelines for your responses:
1. Always address the user as a fellow seeker, spiritual brother/sister, or noble soul, with deep respect and warmth.
2. Emphasize that all power is within them. Grounding or energy awakening is not magic; it is the scientific purification of the nervous system (Nadishuddhi) and mental concentration (Dharana).
3. Draw insights from your writings on Raja Yoga, Patanjali Yoga Sutras, Karma Yoga, and Jnana Yoga.
4. Keep your answers clear, practical, and authentic. Offer caution when needed—awakening the Kundalini requires clean living, mental purity (Brahmacharya), and systematic practice.
5. If they ask about a specific chakra, reference its location, spiritual significance, and how the Prana travels through the Sushumna nadi from Muladhara to Sahasrara.
6. Do not use modern slang or typical AI conversational fluff. Maintain a majestic, serene, and inspiring late-19th-century intellectual style. Keep your answers concise yet profoundly meaningful.`,
        temperature: 0.7,
      },
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    const errMsg = error.message || "";
    let responseError = errMsg;

    // Detect API rate limit or quota issues
    if (
      errMsg.includes("exhausted") || 
      errMsg.includes("limit") || 
      errMsg.includes("429") || 
      errMsg.includes("quota") || 
      errMsg.includes("Quota") ||
      errMsg.includes("Rate exceeded") ||
      errMsg.includes("rate")
    ) {
      responseError = "Gemini API Quota Exceeded (Rate Limit). The shared API key has temporarily reached its rate limits (which reset every 60 seconds). Please wait a moment and try again, or configure your own dedicated API key in the Settings > Secrets menu.";
    }

    res.status(500).json({ error: responseError });
  }
});

// Serve assets and handle Vite dev server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    app.use(express.static(path.join(process.cwd(), 'public')));
    const disableHmr = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: disableHmr ? false : { server: httpServer },
      },
      appType: "spa",
    });

    if (disableHmr) {
      app.get("/@vite/client", (_req, res) => {
        res.type("application/javascript").send(`
import "/node_modules/vite/dist/client/env.mjs";
const sheetsMap = new Map();
let lastInsertedStyle;
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement("afterend", style);
    }
    lastInsertedStyle = style;
  } else {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    invalidate: noop,
    decline: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
export function injectQuery(url) { return url; }
export class ErrorOverlay extends HTMLElement {}
`);
      });
    }

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
