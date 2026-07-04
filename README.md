# 📄 AI Invoice Processing System

<div align="center">

An AI-powered invoice processing application that automatically extracts invoice data, generates professional reports, and sends email summaries using n8n and Groq AI.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![n8n](https://img.shields.io/badge/n8n-Workflow-red)
![Groq](https://img.shields.io/badge/Groq-AI-green)

</div>

---

# ✨ Overview

AI Invoice Processing System is an intelligent document automation solution that allows users to upload invoice PDFs, extract financial information using AI, generate structured reports, and automatically deliver the results via email.

Designed for businesses looking to automate invoice processing workflows.

---

# 📸 Screenshots

| Home | Processing |
|-------|------------|
| ![](screenshots/home.png) | ![](screenshots/processing.png) |

| Success | Workflow |
|---------|----------|
| ![](screenshots/success.png) | ![](screenshots/workflow.png) |

---

# 🚀 Features

- 📄 PDF Invoice Upload
- 🤖 AI Invoice Analysis
- 🧾 Invoice Number Extraction
- 💰 Financial Information Extraction
- 📅 Date Detection
- 📧 Automated Email Reports
- ⚡ n8n Workflow Automation
- 📱 Responsive Frontend
- 🔍 Structured JSON Output

---

# 🏗 Architecture

```text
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

# 🔄 Workflow

1. Upload Invoice
2. Extract PDF Text
3. AI Invoice Analysis
4. JSON Parsing
5. Report Generation
6. Email Delivery
7. Response to Frontend

---

# 📊 AI Extracts

| Field | Description |
|------|-------------|
| Vendor Name | Supplier Name |
| Invoice Number | Unique Invoice ID |
| Invoice Date | Invoice Issue Date |
| Due Date | Payment Due Date |
| Currency | Invoice Currency |
| Tax | Tax Amount |
| Total | Invoice Total |
| Payment Status | Paid / Pending |
| Bill To | Customer Name |
| Summary | AI Generated Summary |

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript

## Automation

- n8n

## AI

- Groq LLM

## Email

- Gmail

---

# 📁 Folder Structure

```text
AI-Invoice-Processing-System/
├── frontend/
├── n8n/
├── sample-data/
├── screenshots/
├── docs/
├── README.md
├── LICENSE
└── .gitignore
```

---

# ⚙ Installation

```bash
git clone https://github.com/yourusername/AI-Invoice-Processing-System.git
```

Import

```
workflow.json
```

Configure

- Groq Credentials
- Gmail Credentials
- Webhook URL

Run

```
frontend/index.html
```

---

# 📤 Sample Output

```json
{
  "vendor_name":"ABC Technologies",
  "invoice_number":"INV-1045",
  "total_amount":"$295.00",
  "payment_status":"Paid"
}
```

---

# 🎯 Use Cases

- Invoice Automation
- Finance Teams
- Accounting
- Accounts Payable
- Small Businesses
- Freelancers

---

# 🗺 Roadmap

- OCR Support
- Google Sheets Integration
- Database Storage
- Dashboard
- Analytics
- Batch Processing

---

# 📚 Documentation

See the **docs/** folder.

- Architecture
- Workflow
- API

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch
3. Commit
4. Push
5. Open a Pull Request

---

# 👨‍💻 Author

**Chaitanya Ramisetti**

AI Automation & Backend Developer

GitHub:
https://github.com/chaitanyaramisetti4589-gif

---

# ⭐ Support

If you found this project helpful, please consider giving it a ⭐.
