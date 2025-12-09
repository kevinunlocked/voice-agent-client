import express from "express";
import WebSocket, { WebSocketServer } from "ws";
import fetch from "node-fetch";

const N8N_WEBHOOK_URL = "http://localhost:5678/webhook-test/voice-in";

const app = express();
// Bind to all interfaces so both IPv4 and IPv6 localhost names work
const wss = new WebSocketServer({ port: 3001, host: "0.0.0.0" });
console.log("Relay server running ws://localhost:3001");

wss.on("error", (err) => {
  console.error("WebSocket server error:", err);
});

wss.on("connection", (ws, req) => {
  console.log("WebSocket connection from", req.socket.remoteAddress);
  ws.on("close", (code, reason) => {
    console.log("Client disconnected", code, reason && reason.toString());
  });

  ws.on("message", (raw) => {
    try {
      const len = raw && raw.byteLength ? raw.byteLength : (raw && raw.length) || 0;
      console.log("Received message from client, bytes:", len);
    } catch (e) {
      console.log("Received message (unknown length)");
    }
  });
});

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
