
import express from "express";
import { EdgeTTS } from "node-edge-tts";

const app = express();
const PORT = Number(process.env.PORT || 5001);

// Enable JSON requests
app.use(express.json({ limit: "32kb" }));

// Allow frontend requests from Vercel and local development
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Microsoft Edge Neural voices
const voices = {
  "en-IN": {
    voice: "en-IN-NeerjaNeural",
    lang: "en-IN"
  },
  "kn-IN": {
    voice: "kn-IN-SapnaNeural",
    lang: "kn-IN"
  },
  "hi-IN": {
    voice: "hi-IN-SwaraNeural",
    lang: "hi-IN"
  },
  "ta-IN": {
    voice: "ta-IN-PallaviNeural",
    lang: "ta-IN"
  },
  "te-IN": {
    voice: "te-IN-ShrutiNeural",
    lang: "te-IN"
  }
};

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "VoiceSathi Edge TTS"
  });
});

// Text-to-speech API
app.post("/api/tts", async (req, res) => {
  const { text, languageCode } = req.body ?? {};

  if (typeof text !== "string" || !text.trim()) {
    return res.status(400).json({
      error: "Please provide text to speak."
    });
  }

  if (text.length > 4500) {
    return res.status(400).json({
      error: "Text is too long. Please keep it under 4,500 characters."
    });
  }

  const selectedVoice = voices[languageCode];

  if (!selectedVoice) {
    return res.status(400).json({
      error: "This language is not enabled for speech playback."
    });
  }

  try {
    const tts = new EdgeTTS({
      voice: selectedVoice.voice,
      lang: selectedVoice.lang,
      outputFormat: "audio-24khz-96kbitrate-mono-mp3",
      saveSubtitles: false,
      timeout: 30000
    });

    const audioChunks = [];

    for await (const chunk of tts.streamAudio(text.trim())) {
      if (Buffer.isBuffer(chunk)) {
        audioChunks.push(chunk);
      }
    }

    if (audioChunks.length === 0) {
      throw new Error("No audio received from Edge TTS.");
    }

    const audioBuffer = Buffer.concat(audioChunks);

    res.set({
      "Content-Type": "audio/mpeg",
      "Content-Length": audioBuffer.length,
      "Cache-Control": "no-store"
    });

    return res.send(audioBuffer);

  } catch (error) {
    console.error("Edge TTS error:", error);

    return res.status(502).json({
      error: "Speech generation failed. Check your internet connection and try again."
    });
  }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`VoiceSathi TTS server running on port ${PORT}`);
});
