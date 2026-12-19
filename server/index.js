
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { HindsightClient } from "@vectorize-io/hindsight-client";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new HindsightClient({
  baseUrl: process.env.HINDSIGHT_BASE_URL,
  apiKey: process.env.HINDSIGHT_API_KEY
});

const bankId = process.env.HINDSIGHT_BANK_ID;

app.get("/", (req, res) => {
  res.json({ message: "EngageIQ backend is running!" });
});

// Save a memory
app.post("/api/retain", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    await client.retain(bankId, content);

    res.json({ success: true, message: "Memory saved successfully!" });
  } catch (error) {
    console.error("Retain error:", error.message);
    res.status(500).json({ error: "Could not save memory" });
  }
});

// Retrieve memories
app.post("/api/recall", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const result = await client.recall(bankId, query);

    res.json({ success: true, memories: result.results });
  } catch (error) {
    console.error("Recall error:", error.message);
    res.status(500).json({ error: "Could not retrieve memories" });
  }
});

// Generate a memory-based answer
app.post("/api/reflect", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const result = await client.reflect(bankId, query);

    res.json({ success: true, answer: result.text });
  } catch (error) {
    console.error("Reflect error:", error.message);
    res.status(500).json({ error: "Could not generate answer" });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EngageIQ backend running on port ${PORT}`);
});
