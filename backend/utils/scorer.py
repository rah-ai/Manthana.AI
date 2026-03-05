"""
Manthana.AI — Argument Scorer
Scores each argument 0-100 using Gemini, based on:
  - Logical Coherence (30%)
  - Relevance to Topic (25%)
  - Novelty of Point (25%)
  - Persuasiveness (20%)
Falls back to heuristic scoring if API is unavailable.
"""

import asyncio
import json
import re
import google.generativeai as genai
from typing import Optional


async def score_argument(argument: str, topic: str, persona_name: str) -> int:
    """
    Score an argument 0-100 using Gemini.
    Falls back to heuristic scoring on API failure.
    """
    try:
        return await _score_with_gemini(argument, topic, persona_name)
    except Exception as e:
        print(f"⚠️  Scoring API failed for {persona_name}: {e}")
        return _heuristic_score(argument)


async def _score_with_gemini(argument: str, topic: str, persona_name: str) -> int:
    """Use Gemini to evaluate an argument's quality."""
    scoring_prompt = f"""You are an expert debate judge. Score the following argument on a scale of 0-100.

Topic being debated: "{topic}"
Persona: {persona_name}
Argument: "{argument}"

Score based on these weighted criteria:
- Logical Coherence (30%): Is the reasoning sound and well-structured?
- Relevance to Topic (25%): Does it directly address the topic?
- Novelty of Point (25%): Does it bring a fresh perspective?
- Persuasiveness (20%): Is it compelling and convincing?

Respond with ONLY a JSON object in this exact format:
{{"score": <integer 0-100>}}
"""
    model = genai.GenerativeModel("gemini-2.0-flash")

    # Run synchronous API call in a thread to avoid blocking the event loop
    response = await asyncio.to_thread(model.generate_content, scoring_prompt)
    text = response.text.strip()

    # Extract JSON from response (handle markdown code blocks)
    if "```" in text:
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
        text = text.strip()

    # Try parsing as JSON first
    try:
        result = json.loads(text)
        score = int(result.get("score", 50))
        return max(0, min(100, score))
    except (json.JSONDecodeError, TypeError):
        pass

    # Fallback: extract any number from the response
    numbers = re.findall(r'\b(\d{1,3})\b', text)
    for n in numbers:
        val = int(n)
        if 0 <= val <= 100:
            return val

    # Last resort: heuristic
    return _heuristic_score(argument)


def _heuristic_score(argument: str) -> int:
    """Fallback heuristic scoring based on text properties."""
    score = 50  # base

    word_count = len(argument.split())
    if 40 <= word_count <= 120:
        score += 10
    elif word_count < 20:
        score -= 10

    # Reward structured arguments
    structure_markers = ["however", "therefore", "because", "first", "second",
                         "moreover", "furthermore", "in contrast", "evidence"]
    marker_count = sum(1 for m in structure_markers if m.lower() in argument.lower())
    score += min(marker_count * 5, 20)

    # Reward specificity (numbers, percentages)
    if any(char.isdigit() for char in argument):
        score += 5

    return max(0, min(100, score))
