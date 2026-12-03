# URL Shortener

A full-stack URL Shortener application built using the MERN stack. It allows users to generate unique short links and redirect them to their original URLs, with Redis caching and rate limiting for improved performance and API protection.

## Features

- **Short URL Generation:** Generates unique short codes for original URLs.
- **URL Redirection:** Redirects users to the original URL using a short link.
- **Redis Caching:** Caches frequently accessed URLs to reduce MongoDB read operations.
- **Rate Limiting:** Protects APIs from excessive requests using Redis-backed rate limiting.
- **Click Tracking:** Tracks the number of times a shortened URL is accessed.
- **Cache Expiration:** Automatically expires cached URLs using Redis TTL.

## Tech Stack

**Frontend:**
- React.js
- Tailwind CSS
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis
- Nanoid

## Project Structure

```text
URL-Shortener/
├── client/
│   ├── src/
│   └── package.json
│
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── server.js
    └── package.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd URL-Shortener
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:5000
REDIS_URL=your_redis_connection_url
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/urls` | Create a short URL |
| GET | `/:shortCode` | Redirect to the original URL |

## System Design Concepts Implemented

- **Caching:** Redis Cache-Aside Pattern.
- **Rate Limiting:** Redis-backed request limiting.
- **Database Indexing:** Indexed short codes for faster lookups.
- **TTL:** Automatic cache expiration.
- **Click Tracking:** Atomic MongoDB updates using `$inc`.

## Future Improvements

- User authentication and URL management.
- Custom short URL aliases.
- URL expiration and deletion.
- Analytics dashboard.
- QR code generation.
- Improved monitoring and logging.

## Author

**Subrat Kumar Sahoo**

- GitHub: https://github.com/subratcode45-ai
- LinkedIn: https://linkedin.com/in/subratsahoo45/
