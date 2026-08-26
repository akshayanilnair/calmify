import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { getOrCreateUser, getUserProfile, updateCalmPoints } from "./src/db/users.ts";
import { addMoodEntry, getMoodEntries, addJournalEntry, getJournalEntries, addActivity, getActivities } from "./src/db/queries.ts";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Auth / Profile
  app.post("/api/auth/login", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const { name, picture } = req.user;
      const email = req.user.email || "";
      const user = await getOrCreateUser(req.user.uid, email, name, picture);
      res.json(user);
    } catch (error: any) {
      console.error("Login failed:", error);
      res.status(500).json({ error: "Failed to authenticate user" });
    }
  });

  app.get("/api/profile", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const profile = await getUserProfile(req.user.uid);
      res.json(profile);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  // Mood
  app.post("/api/mood", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const { mood, intensity, emotion, notes } = req.body;
      const entry = await addMoodEntry(req.user.uid, mood, intensity, emotion, notes);
      
      // Personalized simple insight using Gemini
      const prompt = `The user just logged their mood as ${mood} with an intensity of ${intensity}/5. They are feeling ${emotion}. Notes: "${notes}". Provide a short, empathetic, one-sentence insight or tip based on this. Be warm and supportive.`;
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      });
      const insight = response.text || "Thank you for checking in. Tracking your mood is a great step toward wellness.";

      res.json({ entry, insight });
    } catch (error: any) {
      console.error("Failed to add mood:", error);
      res.status(500).json({ error: "Failed to add mood" });
    }
  });

  app.get("/api/mood", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const entries = await getMoodEntries(req.user.uid);
      res.json(entries);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch mood entries" });
    }
  });

  // AI Chat (Support)
  app.post("/api/chat", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const { message, history } = req.body;

      const systemPrompt = `You are Calmify's AI Wellness Companion. 
Your goal is to provide empathetic, personalized support.
Do NOT diagnose. Do NOT claim to be a therapist.
Listen actively, ask helpful questions, and offer short, practical coping tools if asked.
If a user indicates they are in crisis, immediately and compassionately recommend they contact a professional helpline or 911/emergency services.
Keep responses concise, warm, and natural.`;

      let contents = [];
      if (history && history.length > 0) {
        contents = history.map((msg: any) => ({
           role: msg.role === 'user' ? 'user' : 'model',
           parts: [{text: msg.text}]
        }));
      }
      contents.push({ role: 'user', parts: [{text: message}] });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: { systemInstruction: systemPrompt }
      });
      
      res.json({ response: response.text });
    } catch (error: any) {
      console.error("AI chat failed:", error);
      res.status(500).json({ error: "Failed to generate AI response" });
    }
  });

  // Journal
  app.post("/api/journal", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const { content, generateReflection } = req.body;
      
      let aiReflection = "";
      if (generateReflection) {
        const prompt = `The user wrote a journal entry: "${content}". Write a short, empathetic reflection (2-3 sentences) acknowledging their feelings and offering a gentle, encouraging thought.`;
        const aiResp = await ai.models.generateContent({ model: "gemini-2.5-flash", contents: prompt });
        aiReflection = aiResp.text || "";
      }

      const entry = await addJournalEntry(req.user.uid, content, aiReflection);
      await updateCalmPoints(req.user.uid, 5); // 5 points for journaling

      res.json(entry);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to save journal entry" });
    }
  });

  app.get("/api/journal", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const entries = await getJournalEntries(req.user.uid);
      res.json(entries);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch journal entries" });
    }
  });

  // Activities (Quick Calm)
  app.post("/api/activity", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const { type, title, durationMinutes } = req.body;
      const activity = await addActivity(req.user.uid, type, title, durationMinutes);
      const profile = await updateCalmPoints(req.user.uid, 10); // 10 points per activity
      res.json({ activity, profile });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to log activity" });
    }
  });

  app.get("/api/activity", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const entries = await getActivities(req.user.uid);
      res.json(entries);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch activities" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
