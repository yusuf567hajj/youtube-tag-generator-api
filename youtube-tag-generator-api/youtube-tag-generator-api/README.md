# YouTube Tag Generator API

A lightweight Node.js backend that generates SEO-optimized YouTube tags.

## Features
- Free tag generation
- Daily rate limit for free users
- Fast and scalable
- Ready for monetization

## Installation
```bash
npm install
```

## Run Locally
```bash
npm start
```

Server runs at:
http://localhost:3000

## API Usage

### POST /api/generate

Request:
{
  "title": "How to Grow a YouTube Channel Fast"
}

Response:
{
  "success": true,
  "tags": ["youtube seo", "youtube growth"],
  "total": 2
}

## License
MIT
