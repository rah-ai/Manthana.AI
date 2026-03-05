"""
Manthana.AI — Debate Engine
Core debate logic: generates agent arguments using Gemini with streaming,
handles Round 1 (independent) and Round 2 (cross-referencing) responses.
"""

import asyncio
import google.generativeai as genai
from typing import List, Dict, Any, Callable, Awaitable, Optional
from agents.personas import Persona, PERSONAS


# Demo mode responses for when API is unavailable
DEMO_RESPONSES = {
    "Contrarian": {
        1: "Wait — everyone's jumping to conclusions here. Let's slow down. The question itself might be wrong. Are we even looking at this the right way? Most people just go with what sounds popular, but popularity doesn't mean it's correct. Where's the proof? Show me the numbers. Before we all agree on a solution, let's make sure we actually understand the problem. I've seen too many times where 'obvious' answers turned out to be completely wrong.",
        2: "Interesting how everyone picked the safe answer. The Optimist sees good things — of course they do, that's their job. The Scientist wants data, but data can be twisted to say anything. The Ethicist talks about fairness, but fair for who exactly? And the Devil's Advocate played it too safely. The real question nobody wants to ask: what if everything we just discussed becomes completely pointless in a few years?",
    },
    "Optimist": {
        1: "Here's what excites me about this — there's real opportunity here if we play it right. Yes, there are challenges, but every big success story started with someone saying 'let's try.' We have better tools, more knowledge, and smarter people working on this than ever before. The path forward isn't about avoiding mistakes — it's about learning fast and moving forward. I say we focus on what we can actually do today.",
        2: "I love where this conversation is going. The Contrarian's pushback is actually helpful — it keeps us honest. The Scientist brings solid thinking. The Ethicist reminds us this is about real people, not just ideas. Even the Devil's Advocate pushes us to think harder. Put all of that together and we have something really strong. That's the beauty of different viewpoints — the best ideas come from healthy disagreement.",
    },
    "Scientist": {
        1: "Let's look at what the evidence actually says. There are at least three big claims here that nobody has backed up with facts. What do the numbers show? What have studies found? I'm not interested in opinions — I want to see real data. Without solid evidence, we're just guessing. Let me break this down into parts we can actually test and measure. That's the only way to know if we're right or wrong.",
        2: "Looking at what everyone said, I see a gap. The Contrarian raises good questions but doesn't offer alternatives. The Optimist is hopeful but needs more evidence. The Ethicist makes important points that are hard to measure. The Devil's Advocate finds edge cases worth looking at. My conclusion: we need a clear plan with measurable goals before we can move forward with confidence.",
    },
    "Ethicist": {
        1: "Before we rush to solve this, let's ask: who benefits and who gets hurt? Every decision has winners and losers. The people who get affected the most usually have the least say. We need to think about fairness — not just what works best on paper, but what's actually right. History has shown us many times that being efficient without being fair leads to real harm for real people.",
        2: "What's missing from this debate is the human element. The Contrarian questions the idea — good, but doesn't ask who made these rules and why. The Optimist is hopeful but assumes everyone gets the same chance. The Scientist wants data, but some things you can't put into numbers — like trust, dignity, and hope. The real question is: will this make people's lives genuinely better?",
    },
    "Devils Advocate": {
        1: "Let me take the side nobody wants to take. What if the popular opinion here is not just wrong, but harmful? I know that sounds extreme, but the most dangerous ideas are the ones nobody questions because they seem 'obviously right.' Let's stress-test what we believe. The position nobody wants to defend might actually teach us the most about what's really going on.",
        2: "Five smart perspectives and yet we're all still thinking inside the same box. The Contrarian challenges details but not the big picture. The Optimist reframes problems — that's just putting a nice label on a bad situation. The Scientist looks at data but only the data that fits existing thinking. The Ethicist uses old rules for new problems. What if the whole way we're looking at this is the actual problem?",
    },
}



async def generate_argument(
    persona: Persona,
    topic: str,
    round_num: int,
    context: str = "",
    on_chunk: Optional[Callable[[str], Awaitable[None]]] = None,
    demo_mode: bool = False,
) -> str:
    """
    Generate an argument for a persona using Gemini streaming.
    Falls back to demo mode if API fails.
    """
    if demo_mode:
        return await _generate_demo_argument(persona, round_num, on_chunk)

    try:
        return await _generate_with_gemini(persona, topic, round_num, context, on_chunk)
    except Exception as e:
        print(f"[Gemini API Error for {persona.name}]: {e}")
        print(f"[Falling back to demo mode for {persona.name}]")
        return await _generate_demo_argument(persona, round_num, on_chunk)


async def _generate_with_gemini(
    persona: Persona,
    topic: str,
    round_num: int,
    context: str,
    on_chunk: Optional[Callable[[str], Awaitable[None]]],
) -> str:
    """Generate argument using Gemini API with streaming and retry on rate limits."""
    model = genai.GenerativeModel(
        "gemini-2.0-flash",
        system_instruction=persona.system_prompt,
    )

    if round_num == 1:
        prompt = f"The topic of debate is: \"{topic}\"\n\nGive your perspective as the {persona.name}."
    else:
        prompt = (
            f"The topic of debate is: \"{topic}\"\n\n"
            f"Here are the arguments from Round 1:\n{context}\n\n"
            f"Now respond to the other agents' arguments as the {persona.name}. "
            f"Challenge, build upon, or refine the points made. Stay in character."
        )

    # Retry with exponential backoff for rate limits
    max_retries = 3
    for attempt in range(max_retries):
        try:
            full_text = ""
            response = model.generate_content(prompt, stream=True)

            for chunk in response:
                if chunk.text:
                    full_text += chunk.text
                    if on_chunk:
                        await on_chunk(chunk.text)
                    await asyncio.sleep(0.02)

            return full_text.strip()
        except Exception as e:
            error_str = str(e)
            if "429" in error_str or "quota" in error_str.lower() or "rate" in error_str.lower():
                wait_time = (attempt + 1) * 10  # 10s, 20s, 30s
                print(f"⏳ Rate limited for {persona.name}, retrying in {wait_time}s (attempt {attempt+1}/{max_retries})")
                await asyncio.sleep(wait_time)
            else:
                raise  # Non-rate-limit errors should propagate

    raise Exception(f"Rate limit exceeded after {max_retries} retries for {persona.name}")


async def _generate_demo_argument(
    persona: Persona,
    round_num: int,
    on_chunk: Optional[Callable[[str], Awaitable[None]]],
) -> str:
    """Generate a demo argument without API calls — simulates streaming."""
    demo_text = DEMO_RESPONSES.get(persona.name, {}).get(round_num, "")
    if not demo_text:
        demo_text = f"As the {persona.name}, I believe this topic requires careful consideration from multiple angles. The key insight here is that we must look beyond surface-level assumptions and examine the deeper structural forces at play."

    # Simulate streaming by chunking the text
    words = demo_text.split(" ")
    full_text = ""
    chunk_size = 3  # Send 3 words at a time

    for i in range(0, len(words), chunk_size):
        chunk = " ".join(words[i : i + chunk_size])
        if i > 0:
            chunk = " " + chunk
        full_text += chunk
        if on_chunk:
            await on_chunk(chunk)
        await asyncio.sleep(0.05)  # Simulate typing speed

    return full_text.strip()


async def run_round(
    topic: str,
    round_num: int,
    context: str = "",
    on_chunk: Optional[Callable[[str, Persona], Awaitable[None]]] = None,
    on_complete: Optional[Callable[[Persona, str, dict], Awaitable[None]]] = None,
    demo_mode: bool = False,
) -> List[Dict[str, Any]]:
    """
    Run a full debate round — all 5 agents respond sequentially.
    Sequential to avoid hitting API rate limits and for better UX (one agent at a time).
    """
    round_arguments = []

    for persona in PERSONAS:
        async def chunk_callback(chunk: str, p=persona):
            if on_chunk:
                await on_chunk(chunk, p)

        argument = await generate_argument(
            persona=persona,
            topic=topic,
            round_num=round_num,
            context=context,
            on_chunk=chunk_callback,
            demo_mode=demo_mode,
        )

        # Build the argument entry
        arg_entry = {
            "persona": persona.name,
            "emoji": persona.emoji,
            "color": persona.color,
            "role": persona.role,
            "argument": argument,
            "round": round_num,
            "score": 50,  # default, updated by on_complete
        }
        round_arguments.append(arg_entry)

        if on_complete:
            await on_complete(persona, argument, arg_entry)

        # Rate limiting pause between agents
        if not demo_mode:
            await asyncio.sleep(4.0)  # Longer pause to respect free-tier rate limits

    return round_arguments
