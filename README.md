# VoiceSathi – AI Career Assistant

A voice-first AI career guidance prototype designed for students and job seekers in India.

## Features

- Voice input using the browser Web Speech API.
- Spoken responses using Edge Text-to-Speech (Edge TTS).
- Supports five languages: English (India), Kannada, Hindi, Tamil and Telugu.
- Career guidance and resume tips.
- Mock interview practice.
- Editable transcript and typed-input fallback.
- Responsive interface for desktop and mobile.

## Technology Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Text-to-Speech:** Edge TTS (`node-edge-tts`)
- **Speech Recognition:** Browser Web Speech API

## Requirements

- Node.js 20 or newer
- npm
- Google Chrome recommended for speech recognition testing
- Internet connection for Edge TTS

## Installation

Clone the repository:

```bash
git clone https://github.com/bhrama123/VoiceSathi.git
cd VoiceSathi
```

Install dependencies:

```bash
npm install
```

## Run Locally

Open two terminals in the project directory.

**Terminal 1 – Start the backend:**

```bash
npm run server
```

The backend runs at:

`http://localhost:5001`

**Terminal 2 – Start the frontend:**

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

`http://localhost:5173`

## Test Backend

Open this URL in your browser:

`http://localhost:5001/api/health`

It should return a successful health response.

## Build

```bash
npm run build
```

## Important Prototype Notes

- Microphone access requires user permission and a secure context. `localhost` is generally allowed.
- Browser speech recognition availability and language accuracy vary by browser, device, network and accent.
- Edge TTS requires an internet connection and depends on the availability of the external speech service.
- This prototype uses sample, rule-based career guidance. It does not connect to live job listings or a production AI model.
- Do not enter sensitive personal information. Use fictional details for the demo.

## Suggested Demo Flow

1. Select Kannada or English (India).
2. Press the microphone and ask a career-related question.
3. Show the recognized text.
4. Demonstrate VoiceSathi's response and spoken playback.
5. Switch to another supported language and demonstrate speech playback.
6. Open Mock Interview and answer a sample question.
7. Demonstrate the typed-input fallback if microphone recognition is unavailable.

## Project Repository

GitHub: https://github.com/bhrama123/VoiceSathi