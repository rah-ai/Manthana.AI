"""
Manthana.AI — Formatter Utilities
Formats debate transcripts and argument objects for the synthesizer and frontend.
"""

from typing import List, Dict, Any
from agents.personas import Persona


def format_argument_for_display(persona: Persona, argument: str, round_num: int, score: int) -> Dict[str, Any]:
    """Format a single argument for frontend display."""
    return {
        "persona": persona.name,
        "emoji": persona.emoji,
        "color": persona.color,
        "role": persona.role,
        "argument": argument,
        "round": round_num,
        "score": score,
    }


def format_round_transcript(arguments: List[Dict[str, Any]], round_num: int) -> str:
    """Format all arguments from a round into a readable transcript."""
    lines = [f"═══ ROUND {round_num} ═══\n"]
    for arg in arguments:
        lines.append(f"{arg['emoji']} {arg['persona']} ({arg['role']}):")
        lines.append(f"  {arg['argument']}")
        lines.append(f"  [Score: {arg.get('score', 'N/A')}/100]")
        lines.append("")
    return "\n".join(lines)


def format_full_debate_transcript(
    round1_arguments: List[Dict[str, Any]],
    round2_arguments: List[Dict[str, Any]],
) -> str:
    """Format the complete debate transcript for the synthesizer."""
    transcript = "══════════════════════════════════════\n"
    transcript += "       FULL DEBATE TRANSCRIPT\n"
    transcript += "══════════════════════════════════════\n\n"

    transcript += format_round_transcript(round1_arguments, 1)
    transcript += "\n"
    transcript += format_round_transcript(round2_arguments, 2)

    return transcript


def build_synthesis_context(
    topic: str,
    round1_arguments: List[Dict[str, Any]],
    round2_arguments: List[Dict[str, Any]],
) -> str:
    """Build the full context string for the meta-synthesizer."""
    context = f"DEBATE TOPIC: {topic}\n\n"
    context += format_full_debate_transcript(round1_arguments, round2_arguments)
    context += "\n══════════════════════════════════════\n"
    context += "Please analyze the above debate and produce your synthesis verdict.\n"
    return context
