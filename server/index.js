
import express from "express";
import { EdgeTTS } from "node-edge-tts";

const app = express();
const PORT = Number(process.env.PORT || 5001);

app.use(express.json({ limit: "32kb" }));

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

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "VoiceSathi Edge TTS"
  });
});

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

app.listen(PORT, () => {
  console.log(`VoiceSathi TTS server running at http://localhost:${PORT}`);
});
