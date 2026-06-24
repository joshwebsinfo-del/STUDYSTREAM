import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001;

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' }
    }
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/ai-recommendations", async (req, res) => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Give me 5 trending educational topics on YouTube as a JSON array of strings ['topic1', 'topic2', ...]",
        config: {
          responseMimeType: "application/json",
        }
      });
      const text = response.text!.trim().replace(/^```json\s*/, '').replace(/\s*```$/, '');
      res.json(JSON.parse(text));
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: "Failed to fetch AI recommendations" });
    }
  });

  const MOCK_VIDEOS = [
  {
    id: { videoId: "Ke90Tje7VS0" },
    snippet: {
      title: "React JS - React Tutorial for Beginners",
      channelTitle: "Programming with Mosh",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/Ke90Tje7VS0/hqdefault.jpg" } }
    },
    category: "Programming"
  },
  {
    id: { videoId: "zQnBqd47eGg" },
    snippet: {
      title: "TypeScript Tutorial for Beginners",
      channelTitle: "Programming with Mosh",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/zQnBqd47eGg/hqdefault.jpg" } }
    },
    category: "Programming"
  },
  {
    id: { videoId: "W6NZfCO5SIk" },
    snippet: {
      title: "JavaScript Tutorial for Beginners",
      channelTitle: "Programming with Mosh",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/W6NZfCO5SIk/hqdefault.jpg" } }
    },
    category: "Programming"
  },
  {
    id: { videoId: "HXV3zeQKqGY" },
    snippet: {
      title: "SQL Tutorial - Full Database Course for Beginners",
      channelTitle: "freeCodeCamp.org",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/HXV3zeQKqGY/hqdefault.jpg" } }
    },
    category: "Databases"
  },
  {
    id: { videoId: "ExcRbA77c4M" },
    snippet: {
      title: "MongoDB Complete Course",
      channelTitle: "SuperSimpleDev",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/ExcRbA77c4M/hqdefault.jpg" } }
    },
    category: "Databases"
  },
  {
    id: { videoId: "IPvYjXCsTg8" },
    snippet: {
      title: "Computer Networking Course - Beginner to Advanced",
      channelTitle: "freeCodeCamp.org",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/IPvYjXCsTg8/hqdefault.jpg" } }
    },
    category: "Networking & Cybersecurity"
  },
  {
    id: { videoId: "3Kq1MIfTWCE" },
    snippet: {
      title: "Cyber Security Full Course for Beginners",
      channelTitle: "Edureka",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/3Kq1MIfTWCE/hqdefault.jpg" } }
    },
    category: "Networking & Cybersecurity"
  },
  {
    id: { videoId: "GwIo3gHJuQE" },
    snippet: {
      title: "Machine Learning for Beginners",
      channelTitle: "freeCodeCamp.org",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/GwIo3gHJuQE/hqdefault.jpg" } }
    },
    category: "AI & Machine Learning"
  },
  {
    id: { videoId: "VyW3CgHyves" },
    snippet: {
      title: "Deep Learning Full Course",
      channelTitle: "Simplilearn",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/VyW3CgHyves/hqdefault.jpg" } }
    },
    category: "AI & Machine Learning"
  },
  {
    id: { videoId: "fNk_zzaMoEs" },
    snippet: {
      title: "Essence of linear algebra",
      channelTitle: "3Blue1Brown",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/fNk_zzaMoEs/hqdefault.jpg" } }
    },
    category: "Academic Lectures"
  },
  {
    id: { videoId: "WUvTyaaNkzM" },
    snippet: {
      title: "Essence of calculus",
      channelTitle: "3Blue1Brown",
      thumbnails: { high: { url: "https://i.ytimg.com/vi/WUvTyaaNkzM/hqdefault.jpg" } }
    },
    category: "Academic Lectures"
  }
];



  app.get("/api/youtube/search", async (req, res) => {
    const q = req.query.q as string;
    if (!q) return res.status(400).json({ error: "Missing query" });

    try {
      const apiKey = process.env.YOUTUBE_API_KEY;
      if (!apiKey) {
        throw new Error("YOUTUBE_API_KEY not configured");
      }

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(q)}&key=${apiKey}`
      );
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("YouTube API error:", errorText);
        throw new Error(`YouTube API returned ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.warn("Falling back to mock search results due to error:", error);
      const terms = q.toLowerCase().split(/\s+/);
      const filtered = MOCK_VIDEOS.filter(video => {
        const title = video.snippet.title.toLowerCase();
        const channel = video.snippet.channelTitle.toLowerCase();
        return terms.some(term => title.includes(term) || channel.includes(term));
      });
      const items = filtered.length > 0 ? filtered : MOCK_VIDEOS.slice(0, 3);
      res.json({ items });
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
