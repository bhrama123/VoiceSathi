# VoiceSathi – AI Career Assistant

A voice-first career guidance prototype for students and job seekers in India.

## Features
- Voice input using the browser Web Speech API (where supported).
- Spoken answers using Speech Synthesis.
- English (India), Kannada, Hindi, Tamil and Telugu language choices.
- Career guidance, resume tips and a simple mock-interview practice flow.
- Editable transcript and typed-input fallback.
- Responsive layout for desktop and mobile.

## Requirements
- Node.js 20 or newer
- npm
- Google Chrome recommended for speech recognition testing

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build
```bash
npm run build
```

## Run with Docker
```bash
docker build -t voicesathi .
docker run --rm -p 8080:80 voicesathi
```
Open http://localhost:8080.

## Important prototype notes
- Microphone access requires user permission and a secure context. `localhost` is generally allowed.
- Browser speech recognition availability and language accuracy vary by browser, device, network and accent.
- This prototype uses sample, rule-based career guidance. It does not connect to live job listings or a production AI model.
- Do not enter sensitive personal information. Use fictional details for the demo.

## Suggested demo flow
1. Select Kannada or English (India).
2. Press the microphone and say: "I am a final-year engineering student. How should I prepare for a software developer job?"
3. Show the recognized text.
4. Show VoiceSathi's response and spoken playback.
5. Open Mock Interview and answer a sample question.
6. Demonstrate the typed-input fallback if microphone recognition is unavailable.
