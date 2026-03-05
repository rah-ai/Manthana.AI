"""
Manthana.AI — Orchestrator
Coordinates the full debate flow: Round 1 → Round 2 → Synthesis.
Wires WebSocket events at each stage for real-time frontend updates.
"""

import asyncio
from typing import Dict, Any, List
from fastapi import WebSocket

from agents.personas import PERSONAS, Persona
from agents.debate_engine import run_round
from agents.synthesizer import synthesize_debate
from utils.scorer import score_argument
from utils.formatter import format_round_transcript
from utils.preprocessor import preprocess_topic
from websocket.manager import ConnectionManager


async def run_debate(
    topic: str,
    websocket: WebSocket,
    manager: ConnectionManager,
    demo_mode: bool = False,
):
    """
    Run the complete debate pipeline and stream results over WebSocket.

    Flow:
    1. Send debate_started
    2. Round 1: All 5 agents respond independently
    3. Send round_complete for Round 1
    4. Round 2: All 5 agents respond to Round 1 arguments
    5. Send round_complete for Round 2
    6. Synthesis: Meta-synthesizer produces verdict
    7. Send synthesis_complete
    """
    try:
        # ═══ PREPROCESS TOPIC (NLP + Multilingual) ═══
        topic_data = await preprocess_topic(topic, demo_mode=demo_mode)
        normalized_topic = topic_data["normalized"]
        topic_context = topic_data["context"]
        
        # Use normalized topic for debate but show original to user
        debate_topic = normalized_topic if normalized_topic != topic else topic
        
        # Build initial context with factual background
        initial_context = ""
        if topic_context:
            initial_context = f"\n\nBackground context: {topic_context}"

        # ═══ ROUND 1 ═══
        await manager.send_debate_started(websocket, debate_topic, 1)

        round1_arguments = await _run_debate_round(
            topic=debate_topic,
            round_num=1,
            context=initial_context,
            websocket=websocket,
            manager=manager,
            demo_mode=demo_mode,
        )

        await manager.send_round_complete(websocket, 1, round1_arguments)

        # Brief pause between rounds
        await asyncio.sleep(0.5)

        # ═══ ROUND 2 ═══
        await manager.send_debate_started(websocket, debate_topic, 2)

        # Build context from Round 1 for cross-referencing
        round1_context = format_round_transcript(round1_arguments, 1)

        # Add topic context to round 2 as well
        round2_full_context = round1_context
        if topic_context:
            round2_full_context = f"Background context: {topic_context}\n\n{round1_context}"

        round2_arguments = await _run_debate_round(
            topic=debate_topic,
            round_num=2,
            context=round2_full_context,
            websocket=websocket,
            manager=manager,
            demo_mode=demo_mode,
        )

        await manager.send_round_complete(websocket, 2, round2_arguments)

        # Brief pause before synthesis
        await asyncio.sleep(0.5)

        # ═══ SYNTHESIS ═══
        await manager.send_synthesis_started(websocket)

        verdict = await synthesize_debate(
            topic=debate_topic,
            round1_arguments=round1_arguments,
            round2_arguments=round2_arguments,
            demo_mode=demo_mode,
        )

        await manager.send_synthesis_complete(websocket, verdict)

    except Exception as e:
        error_msg = str(e)
        print(f"[Debate Error]: {error_msg}")
        await manager.send_debate_error(websocket, f"Debate failed: {error_msg}")


async def _run_debate_round(
    topic: str,
    round_num: int,
    context: str,
    websocket: WebSocket,
    manager: ConnectionManager,
    demo_mode: bool,
) -> List[Dict[str, Any]]:
    """Run a single debate round with WebSocket streaming."""

    async def on_chunk(chunk: str, persona: Persona):
        await manager.send_argument_chunk(
            websocket,
            persona=persona.name,
            color=persona.color,
            emoji=persona.emoji,
            chunk=chunk,
            round_num=round_num,
        )

    async def on_complete(persona: Persona, argument: str, arg_entry: dict):
        """Score the argument and store the score back in the entry dict."""
        argument_score = await score_argument(argument, topic, persona.name)
        
        # Store score back in the entry so it's available for Round 2 context
        arg_entry["score"] = argument_score

        await manager.send_argument_complete(
            websocket,
            persona=persona.name,
            full_argument=argument,
            score=argument_score,
            round_num=round_num,
        )

    arguments = await run_round(
        topic=topic,
        round_num=round_num,
        context=context,
        on_chunk=on_chunk,
        on_complete=on_complete,
        demo_mode=demo_mode,
    )

    return arguments

