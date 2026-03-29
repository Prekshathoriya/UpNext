# UpNext

A project blueprint generator I built to solve a real problem — most students (including me) waste weeks figuring out *what* to build for their portfolio. UpNext takes your resume, your target role, and a rough idea, and gives you a structured, domain-specific project plan in under a minute.

No LLMs. No API keys. No cloud bills. Runs entirely on your machine.

---

## What it actually does

You fill in 7 fields. The backend reads your resume PDF, detects your skills, scores your resume against the target domain, and generates:

- A project title and overview
- A resume impact score (5 dimensions, max 50)
- Project goals tailored to your target role
- Feature modules with descriptions
- A recommended free/paid tech stack
- A phased implementation plan
- Resources, advanced extensions
- A ready-to-paste AI coding prompt (3 detail levels)

Everything is rule-based — `templates.json` and `tech_stack.json` drive the content, `app.py` drives the logic.

---

## Stack

**Frontend:** Vanilla HTML/CSS/JS — GSAP for animations, particles.js for the background, VanillaTilt for card effects, Bootstrap 5 for layout.

**Backend:** Flask + pdfplumber. That's it.

---

## Setup

### Backend

```bash
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install flask flask-cors pdfplumber

python app.py
# Runs at http://localhost:5000
```

### Frontend

```bash
python -m http.server 8080
# Open http://localhost:8080
```

Both need to run simultaneously — Flask on 5000, static server on 8080.

---

## File structure

```
UpNext/
├── index.html
├── styles.css
├── scripts.js
├── app.py
├── templates.json      ← goals, features, plans, resources per domain
└── tech_stack.json     ← free + paid stack per domain
```

---

## Extending it

The whole system is designed to be edited, not just run.

- **New domain:** Add a matching key to both `templates.json` and `tech_stack.json`
- **New skills:** Extend `known_skills` in `parse_skills_from_text()` in `app.py`
- **Replace rule-based output with AI:** Any `generate_*` function in `app.py` can be swapped for an LLM call — the response schema stays the same

---

## API

`POST /api/generate` — multipart/form-data

| Field | Required |
|---|---|
| `user_name` | ✅ |
| `target_job` | ✅ |
| `project_description` | ✅ |
| `domain` | ✅ |
| `experience_level` | ✅ |
| `tech_stack_pref` | ✅ |
| `resume_pdf` | ✅ |

`GET /api/health` — sanity check

---

## Design tokens

```
--bg-deep:    #1D1616
--bg-mid:     #251c1c
--accent-1:   #8E1616
--accent-2:   #D84040
--text-main:  #EEEEEE
Font display: Bebas Neue
Font body:    DM Sans
```

Chose this palette deliberately — dark warm tones instead of the typical cold dark theme most dev tools use. The red accent pulls from the idea of something being marked, highlighted, important.

---

## Requirements

- Python 3.10+
- Modern browser (Chrome/Firefox/Edge)
- Flask, flask-cors, pdfplumber

---
