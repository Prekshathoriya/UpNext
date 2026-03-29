# UpNext

**UpNext** is a deliberately engineered, rule-driven project blueprint generator designed to eliminate one of the most persistent inefficiencies in early technical careers: the inability to translate vague ambition into structured, portfolio-grade execution.

It operationalizes intent.

Instead of spending weeks oscillating between ideas, uncertainty, and over-engineering, UpNext synthesizes your **resume, target role, and conceptual direction** into a rigorously structured, domain-aligned project architecture—within seconds.

No speculative AI outputs. No opaque model behavior. No external dependencies.

A deterministic system. Fully local. Entirely under your control.

---

## Conceptual Premise

Most portfolio projects fail not because of poor execution, but because of poor **problem framing**.

UpNext addresses this by acting as a **decision compression engine**:

* It interprets your existing skill surface
* Benchmarks it against a defined professional trajectory
* Produces a project blueprint that is not just buildable—but strategically valuable

The result is not merely a project idea, but a **portfolio asset with intent, direction, and measurable impact alignment**

---

## System Capabilities

Given a constrained set of structured inputs, UpNext produces a multi-dimensional output architecture:

* **Project Title & Strategic Overview**
  A concise yet directionally aligned project definition

* **Resume Impact Scoring System (50-point scale)**
  Evaluated across five independent dimensions to quantify portfolio strength

* **Role-Specific Project Objectives**
  Explicit alignment with industry expectations for the selected role

* **Feature Architecture Breakdown**
  Modular decomposition of the system into implementable units

* **Technology Stack Recommendation**
  Dual-path suggestions (free vs paid) based on scalability and realism

* **Phased Implementation Roadmap**
  Chronological execution plan to reduce cognitive overload

* **Curated Resource Layer**
  Focused references to accelerate development velocity

* **Advanced Extension Vectors**
  Strategic upgrades to elevate the project beyond baseline expectations

* **AI Coding Prompt Generator**
  Structured prompts (multi-granularity) to bootstrap downstream development workflows

All outputs are derived through deterministic logic layers powered by:

* `templates.json` (domain intelligence)
* `tech_stack.json` (tooling intelligence)
* `app.py` (execution logic)

---

## Architectural Philosophy

UpNext is intentionally **non-LLM-dependent**.

This is not a limitation—it is a design choice.

* Predictability over probabilistic outputs
* Transparency over abstraction
* Zero operational cost over recurring API dependencies
* Full offline operability

The system is designed to be **inspectable, extensible, and hackable**—not a black box.

---

## Technology Stack

**Frontend Layer**
A deliberately lightweight yet visually responsive interface:

* Vanilla HTML, CSS, JavaScript
* GSAP for motion orchestration
* particles.js for environmental depth
* VanillaTilt for micro-interactions
* Bootstrap 5 for structural consistency

**Backend Layer**
A minimalistic yet functional processing core:

* Flask (routing and orchestration)
* pdfplumber (resume parsing and text extraction)

No superfluous abstractions. No unnecessary frameworks.

---

## Local Setup

### Backend Initialization

```bash
python -m venv venv
venv\Scripts\activate

pip install flask flask-cors pdfplumber

python app.py
```

The backend will be available at:
http://localhost:5000

---

### Frontend Initialization

```bash
python -m http.server 8080
```

Access the interface at:
http://localhost:8080

Both services must run concurrently for full system functionality.

---

## Repository Structure

```
UpNext/
├── index.html
├── styles.css
├── scripts.js
├── app.py
├── templates.json
├── tech_stack.json
```

Each file is purposefully scoped to maintain clarity and reduce cognitive overhead during modification.

---

## Extensibility Model

UpNext is not a static tool—it is a **framework for controlled evolution**.

* **Domain Expansion**
  Introduce new domains by extending both `templates.json` and `tech_stack.json`

* **Skill Detection Enhancement**
  Expand `known_skills` within `parse_skills_from_text()` for improved parsing accuracy

* **AI Integration (Optional)**
  Replace any `generate_*` function with an LLM pipeline while preserving output schema integrity

The system is architected such that **every layer can be replaced without breaking the whole**

---

## API Specification

### Generate Blueprint

`POST /api/generate`
Content-Type: multipart/form-data

| Field               | Requirement |
| ------------------- | ----------- |
| user_name           | Required    |
| target_job          | Required    |
| project_description | Required    |
| domain              | Required    |
| experience_level    | Required    |
| tech_stack_pref     | Required    |
| resume_pdf          | Required    |

---

### Health Check

`GET /api/health`

A lightweight endpoint to verify backend availability.

---

## Design System

```
--bg-deep:    #1D1616
--bg-mid:     #251c1c
--accent-1:   #8E1616
--accent-2:   #D84040
--text-main:  #EEEEEE
```

Typography:

* Display: Bebas Neue
* Body: DM Sans

The visual language intentionally deviates from conventional cold-dark palettes, opting instead for **warm, assertive tonal depth**. The accent system emphasizes **focus, urgency, and directional clarity**.

---

## Operational Requirements

* Python 3.10 or higher
* Modern browser (Chromium-based or equivalent)
* Flask, flask-cors, pdfplumber

No additional infrastructure required.

---

## Closing Perspective

UpNext is not positioned as a novelty tool.

It is a **precision instrument** for individuals who recognize that in a saturated technical landscape, **what you build matters as much as how you build it**.

It reduces ambiguity.
It enforces structure.
It accelerates meaningful output.

And most importantly—it ensures that effort compounds, rather than dissipates.
