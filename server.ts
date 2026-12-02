import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// 🔥 OpenRouter client
const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// =============================
// 🤖 CHAT BOT (HydroBot)
// =============================
app.post('/api/chat', async (req, res) => {
  try {
    const { system, messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages wajib array' });
    }

    const completion = await client.chat.completions.create({
      model: "openrouter/free", // 🔥 Menggunakan Auto-Router Gratis OpenRouter
      messages: [
        {
          role: "system",
          content:
            system ||
            "Kamu adalah HydroBot, asisten AI hidroponik. Tolak pertanyaan di luar topik.",
        },
        ...messages,
      ],
    });

    const reply = completion.choices[0].message.content;

    res.json({ reply });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({
      reply: "AI lagi error 😅 coba lagi ya",
    });
  }
});

// =============================
// 🌱 SENSOR ADVISOR (optional)
// =============================
app.post('/api/advisor', async (req, res) => {
  try {
    const { pH, tds, temp, humidity, waterLevel } = req.body;

    const prompt = `
Data hidroponik:
pH: ${pH}
TDS: ${tds}
Suhu: ${temp}
Kelembaban: ${humidity}
Air: ${waterLevel}

Analisis kondisi + beri rekomendasi singkat.
`;

    const completion = await client.chat.completions.create({
      model: "openrouter/free", // 🔥 Menggunakan Auto-Router Gratis OpenRouter
      messages: [
        {
          role: "system",
          content: "Kamu ahli hidroponik profesional.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
    });

  } catch (err) {
    console.error("Advisor error:", err);
    res.status(500).json({
      error: "Gagal analisis AI",
    });
  }
});

// =============================
// VITE SETUP
// =============================
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();