# API Documentation

## Endpoint

```
POST /webhook/invoice-processing
```

---

## Request

Content-Type:

```
multipart/form-data
```

Parameters

| Name | Type | Required |
|------|------|----------|
| email | String | Yes |
| invoice | PDF File | Yes |

---

## Example Request

```
POST /webhook/invoice-processing
```

Form Data

```
email = user@example.com

invoice = invoice.pdf
```

---

## Success Response

```json
{
  "vendor_name": "ABC Technologies",
  "invoice_number": "INV-1045",
  "invoice_date": "2026-07-05",
  "due_date": "2026-07-20",
  "currency": "USD",
  "total_amount": 295.50,
  "payment_status": "Paid"
}
```

---

## Error Response

```json
{
  "success": false,
  "message": "Unable to process invoice."
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Invalid Request |
| 500 | Internal Server Error |

---

## Security

- Only PDF files are accepted.
- Input validation is performed before processing.
- AI responses are parsed and validated before returning data.

---

## Email Output

After successful processing, the system automatically sends an invoice processing report to the provided email address.