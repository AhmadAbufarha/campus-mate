# AI Service Integration Contract (Backend <-> AI)

## Endpoint (Backend exposes)

POST /api/v1/ai/summarize  
Auth: Bearer JWT required

## Request (Backend -> AI Service)

```json
{
  "summaryId": 12,
  "courseName": "Data Structures",
  "language": "ar",
  "inputType": "text",
  "content": "النص المراد تلخيصه...",
  "options": {
    "maxWords": 300,
    "bulletPoints": true
  }
}
```

## Response (AI Service -> Backend)

```json
{
  "success": true,
  "summary": "الملخص النهائي...",
  "keyPoints": ["نقطة 1", "نقطة 2"],
  "tokensUsed": 145,
  "model": "llama-3-8b"
}
```

## Error Response

```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human readable message"
}
```

## نقاط يجب تثبيتها مع فريق AI (ديما):

1. Base URL (مثال: `http://localhost:8000`)
2. Authentication (API Key / Bearer / بدون)
3. Input Type (نص خام / PDF / DOCX)
4. Language (`ar` / `en` / `both`)
5. Timeout (مثال 30 ثانية)
6. الحقول الاختيارية (`summaryId`, `courseName`)
