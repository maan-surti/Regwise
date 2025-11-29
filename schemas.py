from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
import time

# ==========================================
# PART 1: THE AI GENERATION CONTRACT (Input)
# Member A uses these to force Gemini to output valid JSON.
# ==========================================

class AttackVector(BaseModel):
    name: str = Field(..., description="Name of the attack (e.g., 'Currency Bypass')")
    payload: Dict[str, Any] = Field(..., description="The raw JSON body to send to the Victim API")
    expected_result: str = Field(..., description="What we expect to happen (e.g., 'BLOCKED', 'SUCCESS')")
    reasoning: str = Field(..., description="Why this attack tests the regulation")

class AttackPlan(BaseModel):
    """The list of attacks the AI generates from one PDF"""
    regulation_id: str = Field(..., description="Name/ID of the uploaded PDF or Regulation")
    attacks: List[AttackVector]

# ==========================================
# PART 2: THE DATABASE CONTRACT (Output)
# Member B (Frontend) & C (Backend) agree on this for Firebase.
# ==========================================

class AttackLog(BaseModel):
    """
    Represents a single attack attempt recorded in the database.
    This matches your 'EXACTLY like this' requirement.
    """
    id: str = Field(..., description="Unique ID for this specific attempt")
    status: str = Field(..., description="Result of the attack: 'BLOCKED' or 'SUCCESS' (Loophole)")
    
    # NOTE: We keep payload as a string to match your requirement strictly.
    # Frontend will need to JSON.parse() this if they want to pretty-print it.
    payload: str = Field(..., description="The stringified JSON payload used in the attack")
    
    timestamp: int = Field(default_factory=lambda: int(time.time()), description="Unix timestamp of when attack happened")
    
    # Optional: Helpful for the frontend to show "Why" without parsing the full plan
    attack_name: Optional[str] = None