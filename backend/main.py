"""
Manthana.AI — Backend Server
FastAPI application with WebSocket endpoint for real-time debate streaming.
"""

import os
import json
from dotenv import load_dotenv
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai

from agents.orchestrator import run_debate
from agents.personas import PERSONAS
from websocket.manager import manager

# Load environment variables
load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY", "")
demo_mode = not api_key or api_key == "your_gemini_api_key_here"

if not demo_mode:
    genai.configure(api_key=api_key)
    print("✅ Gemini API configured — Live mode enabled")
else:
    print("⚠️  No valid GEMINI_API_KEY found — Demo mode enabled")

# ── FastAPI App ──
app = FastAPI(
    title="Manthana.AI",
    description="Multi-Agent Debate & Reasoning Arena",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "online",
        "app": "Manthana.AI",
        "version": "1.0.0",
        "mode": "demo" if demo_mode else "live",
        "personas": [
            {"name": p.name, "emoji": p.emoji, "color": p.color, "role": p.role}
            for p in PERSONAS
        ],
    }


@app.get("/api/personas")
async def get_personas():
    """Return list of all debate personas."""
    return [
        {"name": p.name, "emoji": p.emoji, "color": p.color, "role": p.role}
        for p in PERSONAS
    ]


@app.websocket("/ws/debate")
async def websocket_debate(websocket: WebSocket):
    """
    WebSocket endpoint for running debates.
    Client sends: { "topic": "string" }
    Server streams debate events back in real-time.
    """
    await manager.connect(websocket)
    print(f"🔌 Client connected. Active connections: {len(manager.active_connections)}")

    try:
        while True:
            # Wait for client to send a topic
            data = await websocket.receive_text()
            message = json.loads(data)
            topic = message.get("topic", "").strip()

            if not topic:
                await manager.send_debate_error(websocket, "Please provide a debate topic.")
                continue

            print(f"🎯 Starting debate on: \"{topic}\" (mode: {'demo' if demo_mode else 'live'})")

            # Run the full debate pipeline
            await run_debate(
                topic=topic,
                websocket=websocket,
                manager=manager,
                demo_mode=demo_mode,
            )

            print(f"✅ Debate completed: \"{topic}\"")

    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print(f"🔌 Client disconnected. Active connections: {len(manager.active_connections)}")
    except Exception as e:
        print(f"❌ WebSocket error: {e}")
        manager.disconnect(websocket)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
