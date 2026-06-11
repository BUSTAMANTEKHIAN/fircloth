require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

// 🔑 OpenAI client (uses your .env key)
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 🧠 Test route (optional but helpful)
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 🎨 Image generation route
app.post("/generate", async (req, res) => {
  try {
    const prompt = req.body.prompt;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is required",
      });
    }

    const result = await client.images.generate({
      model: "gpt-image-1",
      prompt: prompt,
      size: "1024x1024",
    });

    res.json(result);
  } catch (error) {
    console.error("Error:", error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// 🚀 Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});