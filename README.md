# EngageIQ – AI-Powered Social Media Engagement Agent

EngageIQ is an AI-powered social media engagement agent designed to help creators and businesses generate engaging content, understand audience preferences, analyze sentiment, and make smarter content decisions.

Built using React, Node.js, Express, and Hindsight AI memory.

## Key Features

- **AI Content Studio:** Generates social media content based on topics, platforms, and stored audience preferences.
- **Hindsight Memory Integration:** Stores user feedback and recalls previous audience preferences to improve future content suggestions.
- **Audience Insights:** Analyzes stored memories and feedback to identify audience interests, preferences, and content patterns.
- **Sentiment Analysis:** Classifies text feedback as positive, negative, or neutral.
- **Best Time to Post:** Displays suggested posting times to help plan social media content.
- **Dashboard:** Provides an overview of engagement-related insights and content recommendations.

## Technology Stack

**Frontend**
- React.js
- Vite
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API

**AI Memory**
- Hindsight AI
- `@vectorize-io/hindsight-client`

## How Hindsight Is Used

Hindsight acts as the long-term memory layer of EngageIQ.

1. **Retain:** Stores audience preferences and Like/Dislike feedback.
2. **Recall:** Retrieves relevant stored memories.
3. **Reflect:** Analyzes stored memories to generate context-aware content suggestions and audience insights.

This allows EngageIQ to use previous feedback when generating future content.

## Project Setup

### Prerequisites
- Node.js
- npm
- Hindsight API key
- Hindsight memory bank

### 1. Clone the Repository

```bash
git clone https://github.com/SIGHAKOLLI-HEMASRI/EngageIQ.git
cd EngageIQ
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
HINDSIGHT_BASE_URL=https://api.hindsight.ai
HINDSIGHT_API_KEY=your_api_key
HINDSIGHT_BANK_ID=engageiq
```

Replace `your_api_key` with your own Hindsight API key.

**Important:** Never upload your `.env` file or expose your API key publicly.

### 4. Start the Backend

Open a terminal and run:

```bash
node server/index.js
```

Backend runs at:

`http://localhost:3001`

### 5. Start the Frontend

Open another terminal and run:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Backend API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/retain` | Stores audience feedback |
| POST | `/api/recall` | Retrieves relevant memories |
| POST | `/api/reflect` | Generates insights using memory |

## Project Structure

```text
EngageIQ/
├── public/
├── server/
│   └── index.js
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Project Notes

- Dashboard metrics and posting-time suggestions are illustrative prototype data.
- Sentiment Analysis uses keyword-based classification.
- Live social media account integration is not currently implemented.
- Hindsight-powered memory and feedback workflows are connected to the backend.

## Project Repository

[GitHub – EngageIQ](https://github.com/SIGHAKOLLI-HEMASRI/EngageIQ)

---

**EngageIQ – Create Smarter. Understand Better. Engage More.**