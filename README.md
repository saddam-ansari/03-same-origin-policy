
# Same-Origin Policy (SOP) Security

A beginner-friendly full-stack application demonstrating how
the browser's Same-Origin Policy protects web applications.

This is Project 03 of my Frontend Security Learning Series.

## Features

- Origin comparison using protocol, hostname and port
- Same-origin and cross-origin API requests
- Fetch API modes: cors, same-origin and no-cors
- Opaque response demonstration
- Cross-origin GET and POST request experiments
- CORS preflight demonstration
- Cross-origin image loading
- Same-origin and cross-origin iframe DOM access
- Secure cross-origin communication using postMessage
- Browser storage and cookie isolation experiments

## Tech Stack

### Frontend

- React JS
- Vite
- Tailwind CSS
- JavaScript
- Fetch API

### Backend

- Node.js
- Express.js

## Project Structure

```text
03-same-origin-policy/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── OriginChecker.jsx
│   │   │   ├── ApiAccess.jsx
│   │   │   └── DomAccess.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── pages/
│   │   └── frame.html
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Modern web browser

### Install and Build Frontend

```bash
cd client
npm ci
npm run build
```

### Install and Run Backend

From the project root:

```bash
cd server
npm ci
npm run dev
```

### Open Application

http://localhost:5000

The backend starts two Express servers:

- Server A: http://localhost:5000
- Server B: http://localhost:5001

Use port 5000 to perform the same-origin experiments.

## API Endpoints

| Server | Method | Endpoint |
|--------|--------|----------|
| A | GET | /api/user |
| B | GET | /api/user |
| B | POST | /api/message |
| B | GET | /api/messages |
| A and B | GET | /frame |
| B | GET | /demo-image |

## Security Concepts Covered

- Same-Origin Policy
- Cross-origin resource access
- Fetch API request modes
- CORS fundamentals
- DOM isolation
- iframe security
- postMessage origin and source validation
- localStorage and sessionStorage isolation
- Cookie scope
- Same-origin vs same-site

## Learning Outcomes

- Understand how browsers identify an origin.
- Understand why cross-origin API responses are restricted.
- Understand why CORS errors do not always prevent requests
  from reaching the backend.
- Understand how browsers protect cross-origin iframe content.
- Implement controlled cross-origin window communication.
- Understand browser storage isolation.

## Disclaimer

This project is intended for educational purposes and local
security experiments only.

Some endpoints intentionally lack authentication and CORS
permissions to demonstrate browser security behavior.

The application uses dummy data and in-memory storage.
It is not intended for production deployment.
