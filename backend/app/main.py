import os
from datetime import datetime, timedelta
from typing import Literal
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session
from .database import Base, engine, get_db
from .models import Course, Reminder

Base.metadata.create_all(bind=engine)
app = FastAPI(title="Saarthi AI API", version="0.1.0", description="Local development API for the Saarthi AI mobile app")
origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=False, allow_methods=["*"], allow_headers=["*"])

class ReminderIn(BaseModel):
    title: str = Field(min_length=1, max_length=180)
    category: str = "Personal"
    scheduled_at: datetime
    recurrence: str = "None"
    notes: str = ""

class ChatIn(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    explanation_level: Literal["Simple", "Step-by-Step", "Detailed"] = "Simple"
    language: str = "English"
    history: list[dict[str, str]] = []

def reminder_data(row: Reminder):
    return {"id": row.id, "title": row.title, "category": row.category, "scheduled_at": row.scheduled_at.isoformat(), "recurrence": row.recurrence, "notes": row.notes, "completed": row.completed, "notification_status": row.notification_status}

@app.on_event("startup")
def seed_data():
    with Session(engine) as db:
        if not db.scalar(select(Course).limit(1)):
            db.add_all([
                Course(title="Smartphone Basics", description="Learn the everyday essentials of your phone.", completed_lessons=2, total_lessons=5),
                Course(title="WhatsApp", description="Stay in touch with messages, calls and photos.", minutes=15, total_lessons=4),
                Course(title="Safe UPI Payments", description="Recognize safe payment steps and common scams.", minutes=18, total_lessons=5),
            ])
        if not db.scalar(select(Reminder).limit(1)):
            today = datetime.now().replace(hour=10, minute=0, second=0, microsecond=0)
            db.add_all([
                Reminder(title="Morning medication", category="Medication", scheduled_at=today),
                Reminder(title="Afternoon walk", category="Exercise", scheduled_at=today.replace(hour=16)),
                Reminder(title="Call Ananya", category="Family call", scheduled_at=today.replace(hour=18, minute=30)),
                Reminder(title="Eye check-up", category="Appointment", scheduled_at=today + timedelta(days=1, hours=1)),
            ])
        db.commit()

@app.get("/api/health")
def health():
    return {"status": "ok", "mode": "provider" if os.getenv("OPENAI_API_KEY") else "demo"}

@app.get("/api/dashboard")
def dashboard(db: Session = Depends(get_db)):
    reminders = db.scalars(select(Reminder).where(Reminder.completed.is_(False)).order_by(Reminder.scheduled_at)).all()
    course = db.scalar(select(Course).order_by(Course.completed_lessons.desc()))
    return {"next_reminder": reminder_data(reminders[0]) if reminders else None, "course": course_data(course) if course else None}

def course_data(row: Course):
    return {"id": row.id, "title": row.title, "description": row.description, "difficulty": row.difficulty, "minutes": row.minutes, "completed_lessons": row.completed_lessons, "total_lessons": row.total_lessons, "progress": round(row.completed_lessons / row.total_lessons * 100) if row.total_lessons else 0}

@app.get("/api/learning/modules")
def courses(db: Session = Depends(get_db)):
    return [course_data(row) for row in db.scalars(select(Course).order_by(Course.id)).all()]

@app.get("/api/learning/recommendations")
def recommendations(db: Session = Depends(get_db)):
    return {"recommended": course_data(db.scalar(select(Course).order_by(Course.completed_lessons.desc())))}

@app.post("/api/learning/progress/{course_id}")
def advance_course(course_id: int, db: Session = Depends(get_db)):
    course = db.get(Course, course_id)
    if not course:
        raise HTTPException(404, "Course not found")
    course.completed_lessons = min(course.total_lessons, course.completed_lessons + 1)
    db.commit()
    return course_data(course)

@app.get("/api/reminders")
def list_reminders(db: Session = Depends(get_db)):
    return [reminder_data(row) for row in db.scalars(select(Reminder).order_by(Reminder.scheduled_at)).all()]

@app.post("/api/reminders")
def create_reminder(item: ReminderIn, db: Session = Depends(get_db)):
    row = Reminder(**item.model_dump())
    db.add(row)
    db.commit()
    db.refresh(row)
    return reminder_data(row)

@app.put("/api/reminders/{reminder_id}")
def update_reminder(reminder_id: int, item: ReminderIn, db: Session = Depends(get_db)):
    row = db.get(Reminder, reminder_id)
    if not row:
        raise HTTPException(404, "Reminder not found")
    for key, value in item.model_dump().items():
        setattr(row, key, value)
    db.commit()
    return reminder_data(row)

@app.delete("/api/reminders/{reminder_id}")
def delete_reminder(reminder_id: int, db: Session = Depends(get_db)):
    row = db.get(Reminder, reminder_id)
    if not row:
        raise HTTPException(404, "Reminder not found")
    db.delete(row)
    db.commit()
    return {"deleted": True}

@app.patch("/api/reminders/{reminder_id}/complete")
def complete_reminder(reminder_id: int, db: Session = Depends(get_db)):
    row = db.get(Reminder, reminder_id)
    if not row:
        raise HTTPException(404, "Reminder not found")
    row.completed = not row.completed
    db.commit()
    return reminder_data(row)

@app.post("/api/assistant/chat")
def chat(body: ChatIn):
    # Demo mode is explicit; configure a provider before presenting generated content as AI.
    if os.getenv("OPENAI_API_KEY"):
        return {"reply": "The provider key is configured, but provider calls are not wired yet. Please use demo mode or connect a provider adapter.", "mode": "provider-not-connected"}
    reply = "I can help with that. Tell me which app or screen you are using, and I will guide you one step at a time."
    msg = body.message.lower()
    if "photo" in msg or "picture" in msg:
        reply = "Open the chat. Tap the plus or camera button, choose a photo, then tap Send. Ask me if you would like help with one step."
    elif "upi" in msg or "payment" in msg:
        reply = "UPI lets you send money from your bank using a phone app. Never share your UPI PIN or OTP."
    elif "remind" in msg or "medicine" in msg:
        reply = "I can help you set a reminder. Open Reminders, tap Add Reminder, review the time, and save it when it looks right."
    elif body.explanation_level == "Step-by-Step":
        reply = "1. Open the app you need.\n2. Find the button for your task.\n3. Check the details before you confirm."
    elif body.explanation_level == "Detailed":
        reply += " I am using local demonstration guidance, so check important details in the app you are using."
    return {"reply": reply, "mode": "demo"}

@app.post("/api/reminders/parse-voice")
def parse_voice(body: ChatIn):
    text = body.message.strip()
    lower = text.lower()
    title = "Take medicine" if "med" in lower or "medicine" in lower else text.removeprefix("Remind me to ").strip(" .")
    return {"title": title[:180], "category": "Medication" if "med" in lower else "Personal", "scheduled_at": datetime.now().replace(hour=20, minute=0, second=0, microsecond=0).isoformat(), "recurrence": "Daily" if "every day" in lower or "daily" in lower else "None", "requires_confirmation": True}
