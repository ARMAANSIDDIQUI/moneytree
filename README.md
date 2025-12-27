# MoneyTree Realty - MERN Stack Migration

This project is a migration of the MoneyTree Realty static website to a dynamic **MERN (MongoDB, Express, React, Node.js)** stack application.

## 🚀 Project Overview

The goal is to transform the existing static HTML/CSS/JS files into a modern, scalable web application. This involves:
- **Frontend**: Moving from static HTML files to a **React** Single Page Application (SPA).
- **Backend**: Implementing a **Node.js/Express** server to handle API requests.
- **Database**: Using **MongoDB** to store property listings, blog posts, and user inquiries, replacing the hundreds of individual static HTML pages.

## 🛠 Tech Stack

- **Client**: React.js (Vite), React Router, Tailwind CSS (optional/recommended for styling updates), Axios.
- **Server**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Tools**: Cheerio (for initial data extraction from static files), JWT (for admin authentication).

## 📂 Proposed Directory Structure

```
moneytree-mern/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable UI (Header, Footer, Cards)
│   │   ├── pages/          # Page views (Home, PropertyDetails, About)
│   │   ├── services/       # API calls
│   │   └── App.jsx
│   └── package.json
├── server/                 # Express Backend
│   ├── config/             # DB connection
│   ├── controllers/        # Route logic
│   ├── models/             # Mongoose schemas (Property, Blog, User)
│   ├── routes/             # API endpoints
│   ├── utils/              # Seeding scripts (Data migration)
│   └── server.js
├── README.md
└── TASKS.md
```

## 🏁 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

### Installation

1.  **Clone/Setup**:
    ```bash
    git init
    ```

2.  **Install Dependencies**:
    *   **Server**:
        ```bash
        cd server
        npm install express mongoose dotenv cors helmet
        ```
    *   **Client**:
        ```bash
        cd client
        npm install
        ```

3.  **Environment Variables**:
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    ```

4.  **Run Development Servers**:
    *   Server: `npm run dev` (in /server)
    *   Client: `npm run dev` (in /client)

## 📄 License
[Your License Here]
