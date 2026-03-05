"""
Manthana.AI — WebSocket Connection Manager
Handles multiple WebSocket connections and sends typed events to the frontend.
"""

import json
import asyncio
from typing import Dict, Any
from fastapi import WebSocket


class ConnectionManager:
    """Manages active WebSocket connections and broadcasts typed events."""

    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def send_event(self, websocket: WebSocket, event_type: str, data: Dict[str, Any]):
        """Send a typed event to a specific WebSocket client."""
        message = json.dumps({"type": event_type, "data": data})
        try:
            await websocket.send_text(message)
        except Exception:
            self.disconnect(websocket)

    async def broadcast_event(self, event_type: str, data: Dict[str, Any]):
        """Broadcast a typed event to all connected clients."""
        message = json.dumps({"type": event_type, "data": data})
        disconnected = []
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception:
                disconnected.append(connection)
        for conn in disconnected:
            self.disconnect(conn)

    # ── Convenience methods for specific event types ──

    async def send_debate_started(self, ws: WebSocket, topic: str, round_num: int):
        await self.send_event(ws, "debate_started", {"topic": topic, "round": round_num})

    async def send_argument_chunk(
        self, ws: WebSocket, persona: str, color: str, emoji: str, chunk: str, round_num: int
    ):
        await self.send_event(ws, "argument_chunk", {
            "persona": persona,
            "color": color,
            "emoji": emoji,
            "chunk": chunk,
            "round": round_num,
        })

    async def send_argument_complete(
        self, ws: WebSocket, persona: str, full_argument: str, score: int, round_num: int
    ):
        await self.send_event(ws, "argument_complete", {
            "persona": persona,
            "full_argument": full_argument,
            "score": score,
            "round": round_num,
        })

    async def send_round_complete(self, ws: WebSocket, round_num: int, all_arguments: list):
        await self.send_event(ws, "round_complete", {
            "round": round_num,
            "all_arguments": all_arguments,
        })

    async def send_synthesis_started(self, ws: WebSocket):
        await self.send_event(ws, "synthesis_started", {})

    async def send_synthesis_complete(self, ws: WebSocket, verdict_json: dict):
        await self.send_event(ws, "synthesis_complete", {"verdict_json": verdict_json})

    async def send_debate_error(self, ws: WebSocket, message: str):
        await self.send_event(ws, "debate_error", {"message": message})


manager = ConnectionManager()
