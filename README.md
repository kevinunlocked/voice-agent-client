# voice-agent-client

Browser client for the AI Voice Agent demo.

Features:
- Capture microphone, visualize waveform
- VAD-based interrupt (barge-in)
- Streams 600ms audio chunks to a WebSocket relay
- Receives and plays TTS audio returned from the server

## Quick start

1. Edit `index.html` and set `RELAY_WS` to your relay WebSocket URL (default: `ws://localhost:3000/ws`).
2. Serve the folder (one of the options below).
3. Open the page, click **Start**, allow mic, speak, pause — you should hear responses when the pipeline returns TTS.

## Serve locally

Using `http-server`:
```bash
npm install -g http-server
http-server -p 8080
# open http://localhost:8080
