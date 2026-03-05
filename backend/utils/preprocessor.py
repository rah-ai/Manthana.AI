"""
Manthana.AI — Topic Preprocessor
NLP preprocessing for debate topics:
  - Detects language (English, Hindi, Hinglish, etc.)
  - Normalizes mixed-language inputs
  - Extracts core debate question
  - Enriches topic context for better agent responses
"""

import asyncio
import json
import google.generativeai as genai


async def preprocess_topic(topic: str, demo_mode: bool = False) -> dict:
    """
    Preprocess the user's topic input using NLP.
    Returns: { "original": str, "normalized": str, "language": str, "context": str }
    """
    if demo_mode:
        return {
            "original": topic,
            "normalized": topic,
            "language": "en",
            "context": "",
        }

    try:
        return await _preprocess_with_gemini(topic)
    except Exception as e:
        print(f"⚠️  Topic preprocessing failed: {e}")
        return {
            "original": topic,
            "normalized": topic,
            "language": "en",
            "context": "",
        }


async def _preprocess_with_gemini(topic: str) -> dict:
    """Use Gemini to analyze and normalize the topic."""
    prompt = f"""You are a multilingual NLP preprocessor for a debate platform.

Analyze this user input and return a JSON response:

User Input: "{topic}"

Tasks:
1. Detect the language(s) used (en, hi, hinglish, mixed, etc.)
2. If the input contains non-English text (Hindi, Hinglish, or any other language), translate it to clear English while preserving the original intent and nuance.
3. If already in English, keep it as-is but make it a clear debate question.
4. Extract any contextual keywords (geopolitics, technology, ethics, etc.)
5. Add brief factual context about the topic (1-2 sentences) that would help debaters give informed arguments.

Respond with ONLY a JSON object:
{{"original": "{topic}", "normalized": "<clear English debate question>", "language": "<detected language code>", "context": "<brief factual context about the topic>"}}
"""
    model = genai.GenerativeModel("gemini-2.0-flash")
    response = await asyncio.to_thread(model.generate_content, prompt)
    text = response.text.strip()

    # Clean markdown
    if "```" in text:
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
        text = text.strip()

    result = json.loads(text)
    
    # Ensure required fields
    result.setdefault("original", topic)
    result.setdefault("normalized", topic)
    result.setdefault("language", "en")
    result.setdefault("context", "")
    
    print(f"🌐 Topic preprocessed: [{result['language']}] \"{result['normalized']}\"")
    if result["context"]:
        print(f"   Context: {result['context']}")

    return result
