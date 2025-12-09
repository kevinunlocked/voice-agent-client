import express from "express";
import WebSocket, { WebSocketServer } from "ws";
import fetch from "node-fetch";

const N8N_WEBHOOK_URL = "http://localhost:5678/webhook-test/voice-in";

const app = express();
const wss = new WebSocketServer({ port: 3001 });
console.log("Relay server running ws://localhost:3001");

wss.on("connection", (ws) => {
  ws.on("message", async (raw) => {
    const base64Audio = Buffer.from(raw).toString("base64");

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ audio: base64Audio })
    });

    // Send TTS response to browser
    const audioBuffer = await response.arrayBuffer();
    ws.send(audioBuffer);
  });
});
