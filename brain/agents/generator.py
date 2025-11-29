import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

# Import from the shared folder (mapped in Docker)
from shared_lib.schemas import AttackPlan

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)

SYSTEM_PROMPT = """
ROLE: You are RedTape, an adversarial QA Agent.
TASK: Generate hostile JSON payloads to stress-test a Fintech API based on the regulation provided.
STRATEGY:
1. Test boundary values (e.g., amount = limit + 1).
2. Test currency bypass (USD vs INR).
3. Test data injection (null fields, SQLi).
OUTPUT: Valid JSON only.
"""

def generate_attacks_gemini(regulation_text: str, api_docs: str) -> dict:
    if not api_key:
        return {"error": "GEMINI_API_KEY not found"}

    generation_config = genai.GenerationConfig(
        response_mime_type="application/json",
        response_schema=AttackPlan
    )

    model = genai.GenerativeModel(
        model_name="gemini-1.5-flash",
        system_instruction=SYSTEM_PROMPT,
        generation_config=generation_config
    )

    prompt = f"""
    REGULATION: {regulation_text}
    TARGET API: {api_docs}
    """

    try:
        response = model.generate_content(prompt)
        return json.loads(response.text)
    except Exception as e:
        print(f"AI Generation Error: {e}")
        return {"regulation_id": "error", "attacks": []}