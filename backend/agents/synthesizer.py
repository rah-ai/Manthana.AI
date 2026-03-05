"""
Manthana.AI — Meta-Synthesizer
Analyzes the full debate transcript and produces a structured JSON verdict.
"""

import asyncio
import json
import google.generativeai as genai
from typing import Dict, Any, List
from utils.formatter import build_synthesis_context


SYNTHESIS_SYSTEM_PROMPT = """You are the Meta-Synthesizer — a fair and smart analyst who watched an entire multi-agent debate. Your job is to summarize the debate and pick the best arguments.

IMPORTANT: Write in simple, clear English. No fancy words or jargon. Make it easy for anyone to understand.

Don't always pick the Scientist as the winner — each persona can win if they made the strongest argument for this specific topic.

You must respond with ONLY a valid JSON object (no markdown, no code blocks, no extra text) in this exact format:
{
  "strongest_insight": "The best point made in the entire debate (in simple words)",
  "most_overlooked_point": "The most important thing nobody talked about enough",
  "final_verdict": "A fair, balanced final answer on the topic (2-3 simple sentences)",
  "confidence_score": <integer 0-100>,
  "winning_persona": "<name of the persona who made the best case>",
  "winning_reason": "Why this persona's arguments were the most convincing",
  "argument_scores": {
    "Contrarian": <0-100>,
    "Optimist": <0-100>,
    "Scientist": <0-100>,
    "Ethicist": <0-100>,
    "Devils Advocate": <0-100>
  }
}

Be fair. Talk about what the agents actually said. Different topics should have different winners."""


DEMO_VERDICT = {
    "strongest_insight": "The way we ask the question matters more than any single answer. When we challenge our assumptions, we find problems we didn't even know existed.",
    "most_overlooked_point": "Nobody talked enough about how this will look in 10 or 20 years. We're solving today's problem with today's thinking, but the world keeps changing.",
    "final_verdict": "This topic doesn't have one simple answer, and that's okay. The best path forward combines facts with fairness — we need hard data AND a heart. The Ethicist's reminder that real people are affected was the most important contribution.",
    "confidence_score": 72,
    "winning_persona": "Ethicist",
    "winning_reason": "The Ethicist consistently brought the conversation back to what matters most — how real people are affected. While others debated theory, the Ethicist kept it human.",
    "argument_scores": {
        "Contrarian": 74,
        "Optimist": 71,
        "Scientist": 76,
        "Ethicist": 80,
        "Devils Advocate": 69,
    },
}


async def synthesize_debate(
    topic: str,
    round1_arguments: List[Dict[str, Any]],
    round2_arguments: List[Dict[str, Any]],
    demo_mode: bool = False,
) -> Dict[str, Any]:
    """
    Produce the final synthesis verdict from the full debate.
    Returns structured JSON verdict.
    """
    if demo_mode:
        return DEMO_VERDICT

    try:
        return await _synthesize_with_gemini(topic, round1_arguments, round2_arguments)
    except Exception as e:
        print(f"[Synthesis Error]: {e}")
        print("[Falling back to demo verdict]")
        return DEMO_VERDICT


async def _synthesize_with_gemini(
    topic: str,
    round1_arguments: List[Dict[str, Any]],
    round2_arguments: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """Use Gemini to produce the synthesis verdict."""
    model = genai.GenerativeModel(
        "gemini-2.0-flash",
        system_instruction=SYNTHESIS_SYSTEM_PROMPT,
    )

    context = build_synthesis_context(topic, round1_arguments, round2_arguments)

    # Run synchronous API call in a thread to avoid blocking the event loop
    response = await asyncio.to_thread(model.generate_content, context)
    text = response.text.strip()

    # Clean up any markdown formatting
    if "```" in text:
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
        text = text.strip()

    verdict = json.loads(text)

    # Validate required fields
    required_fields = [
        "strongest_insight", "most_overlooked_point", "final_verdict",
        "confidence_score", "winning_persona", "winning_reason", "argument_scores",
    ]
    for field in required_fields:
        if field not in verdict:
            raise ValueError(f"Missing required field: {field}")

    # Clamp scores
    verdict["confidence_score"] = max(0, min(100, int(verdict["confidence_score"])))
    for persona_name in verdict.get("argument_scores", {}):
        verdict["argument_scores"][persona_name] = max(
            0, min(100, int(verdict["argument_scores"][persona_name]))
        )

    return verdict
