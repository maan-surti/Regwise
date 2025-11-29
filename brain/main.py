import firebase_admin
from firebase_admin import credentials, firestore
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
import requests
import json
import os

from agents.generator import generate_attacks_gemini
from shared_lib.schemas import AttackPlan, AttackLog

# 1. Setup Firebase (Check if keys exist to prevent crash locally)
if os.path.exists("serviceAccountKey.json"):
    cred = credentials.Certificate("serviceAccountKey.json")
    firebase_admin.initialize_app(cred)
    db = firestore.client()
    print("🔥 Firebase Connected!")
else:
    print("⚠️ No serviceAccountKey.json found. DB logs will fail.")
    db = None

app = FastAPI()

# Input model for the API endpoint
class AttackRequest(BaseModel):
    regulation_text: str
    target_url: str = "http://victim-app:5000/transfer" # Default internal docker URL

def execute_and_log(plan: AttackPlan, target_url: str):
    """Runs the attacks and saves results to Firebase"""
    print(f"🚀 Starting {len(plan.attacks)} attacks...")
    
    for attack in plan.attacks:
        # 1. EXECUTE ATTACK
        try:
            response = requests.post(target_url, json=attack.payload, timeout=2)
            http_status = response.status_code
        except Exception as e:
            print(f"Request failed: {e}")
            http_status = 500

        # 2. DETERMINE STATUS (Simulated Logic)
        # If we got 200 OK for a malicious payload, that's a LOOPHOLE (SUCCESS for us)
        # If we got 403 Forbidden, the app defended itself (BLOCKED)
        if http_status == 200:
            status = "SUCCESS" # Loophole found!
        else:
            status = "BLOCKED" # Defense working

        # 3. LOG TO FIREBASE
        log_entry = AttackLog(
            status=status,
            payload=json.dumps(attack.payload),
            attack_name=attack.name,
            regulation_id=plan.regulation_id
        )
        
        if db:
            db.collection("attacks").add(log_entry.model_dump())
        
        print(f"   👉 {attack.name}: {status}")

@app.post("/start-audit")
async def start_audit(req: AttackRequest, background_tasks: BackgroundTasks):
    # 1. Generate the Plan (AI)
    # Define a fake API schema for the AI to understand the target
    api_schema = "POST /transfer { amount: float, currency: str, kyc_doc: str }"
    
    plan_dict = generate_attacks_gemini(req.regulation_text, api_schema)
    
    # Convert dict to Pydantic model
    plan = AttackPlan(**plan_dict)

    # 2. Run Execution in Background (So UI doesn't freeze)
    background_tasks.add_task(execute_and_log, plan, req.target_url)

    return {"message": "Audit started", "plan_id": plan.regulation_id, "attack_count": len(plan.attacks)}