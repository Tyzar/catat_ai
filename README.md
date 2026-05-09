# Catat AI 🚀

Catat AI is a modern, AI-powered personal finance assistant that helps you track your expenses and income through natural language conversations. Simply tell the AI what you spent, and it will automatically categorize and log your transactions.

## ✨ Features

### 1. AI-Powered Transaction Parsing

Talk to Catat AI like a friend. It understands natural language and extracts titles, amounts, and categories automatically. It also support image as input.
![Chat Interface](screenshots/chat.png)

You still able to edit transaction before confirm it.
![Edit Interface](screenshots/edit.png)

### 2. Multi-Account System

Register and sign in with local accounts. Your data is isolated per user and persists in your browser.
![Auth Screen](screenshots/auth.png)

### 3. Financial Dashboard

Get a high-level overview of your total balance, income, and expenses.
![Dashboard](screenshots/dashboard.png)

### 4. Advanced Transaction History

Track all your spending with ease. Includes powerful search and filtering by type (Income/Expense) and category.
![History Filters](screenshots/history.png)

---

## 🛠 Tech Stack

### Frontend

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (Premium Dark Theme)
- **Icons**: Lucide React
- **State Management**: React Context + useReducer
- **Animations**: CSS Transitions & Glassmorphism

### Backend

- **Framework**: Node.js
- **Language**: TypeScript
- **AI Engine**: Google Gemini
- **API**: RESTful Endpoints

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- NPM or Yarn
- Gemini API Key (for AI features)

### 1. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=4500
GEMINI_API_KEY=your_api_key_here
```

Run the server:

```bash
npm run dev
```

### 2. Setup Frontend

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:4500/api
```

Run the app:

```bash
npm run dev
```

The app will be available at `http://localhost:5174`.

---

## 🐞 Debugging

- **Frontend**: Use browser developer tools (F12). Check the **Application** tab → **Local Storage** to see your persisted data.
- **Backend**: Server logs will show in the terminal. AI parsing errors are caught and logged with detailed context.
- **Network**: All API calls go to `http://localhost:4500/api`. Ensure both servers are running if AI features are not responding.

---

## 📝 License

MIT License. Created with ❤️ by Tyzar.
