# Backend API Contract

This document defines the API contract the frontend expects from the separate backend project.

**Base URL:** Configured via `NEXT_PUBLIC_API_URL` (default: `http://localhost:8080/api`)

---

## GET /homepage

Returns all data needed to render the landing page.

### Response

```json
{
  "programs": [
    {
      "id": "1",
      "slug": "modern-software-ai-engineering",
      "title": "Modern Software & AI Engineering",
      "subtitle": "For Engineers Building Apps & Systems",
      "category": "AI Software Engineer",
      "rating": 4.8,
      "ratingCount": "25K+",
      "durationMonths": 12,
      "highlights": ["...", "...", "..."],
      "roleEvolution": "Forward Deployed Engineers who...",
      "href": "/programs/modern-software-ai-engineering"
    }
  ],
  "features": [
    {
      "id": "1",
      "title": "AI-Integrated Curriculum",
      "description": "...",
      "icon": "curriculum"
    }
  ],
  "stories": [
    {
      "id": "1",
      "name": "Shivam Prakash",
      "currentRole": "Computer Scientist",
      "currentCompany": "Adobe",
      "previousRole": "Backend Engineer",
      "previousCompany": "Ericsson",
      "hikePercent": 120,
      "offersCount": 3,
      "quote": "optional",
      "quoteAuthor": "optional"
    }
  ],
  "howItWorks": [
    {
      "id": "1",
      "step": "01",
      "title": "AI-first structured curriculum",
      "description": "..."
    }
  ],
  "stats": [
    {
      "id": "1",
      "value": "94",
      "suffix": "%",
      "label": "Career transition rate..."
    }
  ],
  "podcasts": [
    {
      "id": "1",
      "title": "Coding Isn't Enough to Build Great Products",
      "guest": "Akhil Gupta",
      "role": "Founder Insights, @NoBrokerOfficial"
    }
  ],
  "blogPosts": [
    {
      "id": "1",
      "title": "AI Agent Frameworks: What It Is & How It Works",
      "author": "Agnish Rawat",
      "readTime": "20 min read",
      "slug": "ai-agent-frameworks"
    }
  ],
  "news": [
    {
      "id": "1",
      "title": "Google for Startups and Scaler launch AI skilling program",
      "date": "10th April, 2026"
    }
  ]
}
```

---

## POST /callbacks

Submit a callback request from the frontend forms.

### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+919876543210",
  "program": "software-ai"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | yes | Full name |
| `email` | string | yes | Email address |
| `phone` | string | yes | Phone number |
| `program` | string | no | Program slug or ID |

### Response (201)

```json
{
  "success": true,
  "message": "Callback request received"
}
```

### Error Response (4xx/5xx)

```json
{
  "success": false,
  "message": "Validation error: invalid email"
}
```

---

## GET /brochures/:slug

Returns a download URL for a program brochure.

### Response (200)

```json
{
  "url": "https://cdn.example.com/brochures/modern-software-ai-engineering.pdf"
}
```

### Error Response (404)

```json
{
  "message": "Brochure not found"
}
```

---

## CORS

The backend should allow requests from the frontend origin:

```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

## TypeScript Types

All types are defined in `src/lib/types.ts` and can be shared with the backend project.
