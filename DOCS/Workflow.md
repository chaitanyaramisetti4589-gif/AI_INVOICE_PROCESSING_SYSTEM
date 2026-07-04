# Workflow Documentation

## Workflow Steps

### 1. Frontend

The user uploads an invoice PDF and enters an email address.

---

### 2. Webhook

Receives:

```json
{
  "email": "user@example.com",
  "invoice": "invoice.pdf"
}
```

---

### 3. PDF Extraction

Extracts all readable text from the uploaded invoice.

---

### 4. AI Invoice Analyzer

The extracted invoice text is sent to Groq AI.

The AI returns structured JSON containing:

- Vendor Name
- Invoice Number
- Invoice Date
- Due Date
- Currency
- Tax
- Total Amount
- Payment Status
- Invoice Summary

---

### 5. Code Node

The JavaScript node:

- Removes markdown
- Parses JSON
- Validates the response
- Returns clean structured data

---

### 6. AI Report Generator

Creates a professional invoice processing report.

---

### 7. Gmail

Emails the generated report to the user.

---

### 8. Respond to Webhook

Returns structured invoice details back to the frontend.

---

## Workflow Diagram

```
Frontend
    │
    ▼
Webhook
    │
    ▼
Extract PDF
    │
    ▼
AI Invoice Analyzer
    │
    ▼
Code Parser
    │
    ├────────► Respond to Webhook
    │
    ▼
AI Report Generator
    │
    ▼
Gmail
```