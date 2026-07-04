# AI Invoice Processing System Architecture

## Overview

The AI Invoice Processing System is an intelligent document automation workflow built using n8n, Groq AI, JavaScript, HTML, CSS, and Gmail.

The application extracts structured information from uploaded invoice PDFs, generates a professional invoice report, and emails the results automatically.

---

## Architecture

```
                 User
                  │
                  ▼
        Frontend (HTML/CSS/JS)
                  │
                  ▼
              Webhook
                  │
                  ▼
         PDF Text Extraction
                  │
                  ▼
        AI Invoice Analyzer
                  │
                  ▼
          JSON Parser
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
 AI Report Generator   Respond to Webhook
        │
        ▼
      Gmail
```

---

## Technologies

- HTML5
- CSS3
- JavaScript
- n8n
- Groq AI
- Gmail API

---

## Features

- Upload Invoice PDF
- AI Invoice Data Extraction
- Structured JSON Output
- Professional Invoice Report
- Email Automation
- Responsive User Interface