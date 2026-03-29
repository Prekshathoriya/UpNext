"""
UpNext — backend/app.py
Flask backend: accepts 7 inputs, parses PDF, and generates
a fully rule-based project blueprint using templates.json
and tech_stack.json.

Run:
    pip install flask flask-cors pdfplumber
    python app.py
"""

import os, json, re, math, random
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import pdfplumber                    # pip install pdfplumber

# ── App setup ──────────────────────────────────────────────
app = Flask(__name__)
CORS(app)                            # Allow calls from the frontend (localhost)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load static JSON rules once at startup
with open(os.path.join(BASE_DIR, 'templates.json'), encoding='utf-8') as f:
    TEMPLATES = json.load(f)

with open(os.path.join(BASE_DIR, 'tech_stack.json'), encoding='utf-8') as f:
    TECH_STACKS = json.load(f)

# ── Utility helpers ────────────────────────────────────────

def extract_text_from_pdf(file_storage) -> str:
    """Extract plain text from an uploaded PDF file object."""
    text_chunks = []
    try:
        with pdfplumber.open(file_storage) as pdf:
            for page in pdf.pages:
                t = page.extract_text()
                if t:
                    text_chunks.append(t)
    except Exception as e:
        print(f"[PDF ERROR] {e}")
    return " ".join(text_chunks)


def parse_skills_from_text(text: str) -> list[str]:
    """
    Very fast rule-based skill detection.
    Checks for known tech keywords present in the resume text.
    Returns a list of matched skill tags.
    """
    known_skills = [
        # Languages
        "python","javascript","typescript","java","c++","c#","go","rust",
        "scala","r","kotlin","swift","php","ruby","matlab",
        # ML / DS
        "tensorflow","pytorch","keras","scikit-learn","pandas","numpy",
        "huggingface","transformers","xgboost","lightgbm","nltk","spacy",
        "opencv","yolo","llm","langchain","rag","bert","gpt",
        # Web
        "react","vue","angular","node","express","django","flask","fastapi",
        "nextjs","svelte","graphql","rest","html","css","tailwind","bootstrap",
        # Cloud & DevOps
        "aws","gcp","azure","docker","kubernetes","ci/cd","jenkins","github actions",
        "terraform","linux","bash","postgresql","mysql","mongodb","redis",
        # Blockchain / Other
        "solidity","web3","ethereum","blockchain","iot","embedded","arduino","raspberry pi",
    ]
    text_lower = text.lower()
    found = [skill for skill in known_skills if re.search(r'\b' + re.escape(skill) + r'\b', text_lower)]
    return list(set(found))


def compute_impact_score(skills: list, experience: str, domain: str, description: str) -> dict:
    """
    Calculate a personalised resume impact score (max 50).
    Broken down into 5 dimensions (max 10 each).
    """
    # 1. Skill relevance — how many resume skills map to target domain
    domain_keywords = {
        "Machine Learning / AI":     ["python","tensorflow","pytorch","scikit-learn","keras","llm","bert","huggingface","numpy","pandas"],
        "Web Development":           ["javascript","typescript","react","node","html","css","django","fastapi","nextjs","graphql"],
        "Data Science / Analytics":  ["python","r","pandas","numpy","tableau","sql","postgresql","mysql","scikit-learn","xgboost"],
        "Cybersecurity":             ["linux","bash","python","c++","network","crypto","kali","nmap","wireshark"],
        "DevOps / Cloud":            ["docker","kubernetes","aws","gcp","azure","terraform","ci/cd","linux","bash","jenkins"],
        "Mobile Development":        ["kotlin","swift","react","flutter","java","android","ios","firebase"],
        "Blockchain / Web3":         ["solidity","web3","ethereum","blockchain","python","javascript","node"],
        "Computer Vision":           ["opencv","yolo","pytorch","tensorflow","python","keras","numpy","c++"],
        "NLP / LLM":                 ["python","transformers","huggingface","bert","gpt","langchain","rag","spacy","nltk"],
        "Embedded / IoT":            ["c++","embedded","arduino","raspberry pi","matlab","python","c","iot"],
        "Game Development":          ["c++","unity","python","opengl","javascript","physics","lua"],
        "Other":                     [],
    }
    relevant = domain_keywords.get(domain, [])
    matches  = sum(1 for s in skills if s in relevant)
    skill_score = min(10, int(10 * matches / max(len(relevant), 1)) + (3 if matches >= 2 else 0))

    # 2. Experience multiplier
    exp_map = {"Beginner": 3, "Intermediate": 6, "Advanced": 10}
    exp_score = exp_map.get(experience, 5)

    # 3. Project complexity (based on description length + keywords)
    complexity_score = min(10, max(2, len(description.split()) // 8))

    # 4. Tech diversity
    tech_score = min(10, len(skills))

    # 5. Alignment bonus (skills appearing in description)
    desc_lower = description.lower()
    alignment  = sum(1 for s in skills if s in desc_lower)
    align_score = min(10, alignment * 2 + 2)

    total = skill_score + exp_score + complexity_score + tech_score + align_score

    return {
        "total": total,
        "breakdown": [
            {"label": "Skill Relevance",  "score": skill_score,    "max": 10},
            {"label": "Experience Level", "score": exp_score,      "max": 10},
            {"label": "Project Depth",    "score": complexity_score,"max": 10},
            {"label": "Tech Diversity",   "score": tech_score,      "max": 10},
            {"label": "Domain Alignment", "score": align_score,     "max": 10},
        ]
    }


def generate_project_title(description: str, target_job: str, domain: str) -> str:
    """Generate a refined project title based on description + domain templates."""
    templates = TEMPLATES.get("title_templates", {}).get(domain, TEMPLATES["title_templates"]["Other"])
    # Pick a template and fill placeholders
    tpl = random.choice(templates)
    # Extract first meaningful noun phrase from description (simple heuristic)
    words = [w for w in description.split() if len(w) > 4 and w[0].isupper()]
    core  = words[0] if words else "Smart"
    job_words = target_job.split()[:2]
    job_key   = " ".join(job_words) if job_words else "Developer"
    return tpl.replace("{core}", core).replace("{job}", job_key)


def get_estimated_time(experience: str, description: str) -> str:
    word_count = len(description.split())
    base_weeks = {"Beginner": 10, "Intermediate": 7, "Advanced": 4}.get(experience, 6)
    extra = 1 if word_count > 80 else 0
    weeks = base_weeks + extra
    return f"{weeks}–{weeks + 3} weeks"


def get_difficulty(experience: str) -> str:
    return {"Beginner": "Beginner-friendly", "Intermediate": "Moderate", "Advanced": "Advanced"}.get(experience, "Moderate")


def generate_goals(domain: str, target_job: str, description: str) -> list[str]:
    base_goals = TEMPLATES.get("goals", {}).get(domain, TEMPLATES["goals"]["Other"])
    dynamic    = [
        f"Demonstrate real-world impact relevant to '{target_job}' roles",
        f"Showcase end-to-end project ownership in the {domain} space",
        "Produce clean, documented, and testable code",
    ]
    return (base_goals + dynamic)[:6]


def generate_features(domain: str, skills: list, experience: str) -> list[dict]:
    domain_features = TEMPLATES.get("features", {}).get(domain, TEMPLATES["features"]["Other"])
    # Personalise 2 features based on detected skills
    skill_features  = []
    for skill in skills[:3]:
        skill_features.append({
            "icon": "⚙️",
            "name": f"{skill.capitalize()} Integration",
            "description": f"Leverage {skill} as a core component for performance and scalability."
        })
    combined = domain_features + skill_features
    return combined[:8]


def generate_enhancements(domain: str, skills: list, experience: str) -> list[dict]:
    return TEMPLATES.get("enhancements", {}).get(domain, TEMPLATES["enhancements"]["Other"])[:5]


def get_tech_stack(domain: str, preference: str) -> dict:
    stack = TECH_STACKS.get(domain, TECH_STACKS["Other"])
    if preference == "free":
        return {"free": stack.get("free", []), "paid": []}
    elif preference == "paid":
        return {"free": [], "paid": stack.get("paid", stack.get("free", []))}
    else:  # both
        return stack


def generate_implementation_plan(domain: str, experience: str, features: list) -> list[dict]:
    plans = TEMPLATES.get("implementation_plans", {}).get(domain, TEMPLATES["implementation_plans"]["Other"])
    return plans


def generate_resources(domain: str, skills: list) -> list[dict]:
    base = TEMPLATES.get("resources", {}).get(domain, TEMPLATES["resources"]["Other"])
    return base[:8]


def generate_advanced_ideas(domain: str, experience: str) -> list[dict]:
    return TEMPLATES.get("advanced_ideas", {}).get(domain, TEMPLATES["advanced_ideas"]["Other"])[:4]


def generate_ai_prompt(title: str, description: str, domain: str, tech_stack: dict, skills: list) -> dict:
    free_tech_names = ", ".join(t['name'] for t in tech_stack.get("free", [])[:5]) or "relevant tools"
    basic = (
        f"I'm building a project called '{title}' in the {domain} domain. "
        f"Help me get started with the core architecture using {free_tech_names}. "
        f"Project overview: {description}"
    )
    mid = (
        f"I'm developing '{title}' — {description}\n\n"
        f"Domain: {domain}\nKey skills I have: {', '.join(skills[:6]) or 'general programming'}\n"
        f"Tech stack: {free_tech_names}\n\n"
        f"Please provide:\n1. High-level system architecture\n"
        f"2. Core module breakdown\n3. A starter code scaffold for the main component."
    )
    detailed = (
        f"PROJECT: {title}\n"
        f"DESCRIPTION: {description}\n"
        f"DOMAIN: {domain}\n"
        f"MY SKILLS: {', '.join(skills) or 'general programming'}\n"
        f"TECH STACK: {free_tech_names}\n\n"
        f"I need a comprehensive guide including:\n"
        f"1. Full system architecture diagram (as ASCII art)\n"
        f"2. Database/data schema design\n"
        f"3. API contract (if applicable)\n"
        f"4. Step-by-step implementation with code examples for each module\n"
        f"5. Testing strategy and edge cases\n"
        f"6. Deployment checklist\n"
        f"7. Performance optimisation tips\n"
        f"Assume I want production-quality output with clear comments."
    )
    return {"basic": basic, "mid": mid, "detailed": detailed}


# ── API Route ──────────────────────────────────────────────
@app.route('/api/generate', methods=['POST'])
def generate_blueprint():
    """
    Main endpoint. Accepts multipart/form-data with:
      - user_name, target_job, project_description, domain,
        experience_level, tech_stack_pref, resume_pdf
    Returns a JSON blueprint dict.
    """
    try:
        # ── Parse inputs ────────────────────────────────────
        user_name   = request.form.get('user_name',   '').strip()
        target_job  = request.form.get('target_job',  '').strip()
        description = request.form.get('project_description', '').strip()
        domain      = request.form.get('domain',      'Other').strip()
        experience  = request.form.get('experience_level', 'Intermediate').strip()
        stack_pref  = request.form.get('tech_stack_pref',  'free').strip()
        resume_file = request.files.get('resume_pdf')

        # Basic validation
        if not all([user_name, target_job, description, domain]):
            return jsonify({"error": "Missing required fields"}), 400

        if not resume_file or resume_file.filename == '':
            return jsonify({"error": "Resume PDF is required"}), 400

        # ── PDF parsing ─────────────────────────────────────
        resume_text = extract_text_from_pdf(resume_file)
        skills      = parse_skills_from_text(resume_text + ' ' + description)

        # ── Rule-based generation (all fast, no LLM) ────────
        project_title = generate_project_title(description, target_job, domain)
        impact_score  = compute_impact_score(skills, experience, domain, description)
        goals         = generate_goals(domain, target_job, description)
        features      = generate_features(domain, skills, experience)
        enhancements  = generate_enhancements(domain, skills, experience)
        tech_stack    = get_tech_stack(domain, stack_pref)
        impl_plan     = generate_implementation_plan(domain, experience, features)
        resources     = generate_resources(domain, skills)
        adv_ideas     = generate_advanced_ideas(domain, experience)
        ai_prompt     = generate_ai_prompt(project_title, description, domain, tech_stack, skills)
        est_time      = get_estimated_time(experience, description)
        difficulty    = get_difficulty(experience)

        # ── Build response payload ───────────────────────────
        blueprint = {
            "generated_at":       datetime.utcnow().isoformat(),
            "user_name":          user_name,
            "target_job":         target_job,
            "project_title":      project_title,
            "project_description": description,
            "domain":             domain,
            "experience_level":   experience,
            "detected_skills":    skills,
            "estimated_time":     est_time,
            "difficulty":         difficulty,
            "impact_score":       impact_score,
            "goals":              goals,
            "features":           features,
            "enhancements":       enhancements,
            "tech_stack":         tech_stack,
            "implementation_plan": impl_plan,
            "resources":          resources,
            "advanced_ideas":     adv_ideas,
            "ai_prompt":          ai_prompt,
        }

        return jsonify(blueprint), 200

    except Exception as e:
        print(f"[SERVER ERROR] {e}")
        return jsonify({"error": str(e)}), 500


# ── Health check ────────────────────────────────────────────
@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok", "timestamp": datetime.utcnow().isoformat()})


# ── Entry point ─────────────────────────────────────────────
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
