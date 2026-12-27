# Krikbuzz Live 🏏

**Real-Time Cricket Scores, Match Updates & Cricket News**

Krikbuzz Live is a responsive cricket information platform that provides users with live cricket scores, upcoming fixtures, completed match results, and cricket news through a clean and modern interface.

## Features

- Live cricket match updates
- Upcoming match schedules
- Completed match results
- Match details popup
- Team names, logos and scores
- Tournament and match format information
- Responsive design for desktop and mobile
- Automatic match data refresh

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- CricAPI

## Project Structure

```text
krikbuzz-live/
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
├── server/
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd krikbuzz-live
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and add your CricAPI key:

```env
API_KEY=your_cricapi_key_here
PORT=5000
```

Start the backend:

```bash
npm start
```

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Production Build

To create a production frontend build:

```bash
cd client
npm run build
```

## API

The backend provides:

- `GET /api/health` — Checks backend availability.
- `GET /api/matches` — Retrieves cricket match information.

## Security

API credentials are stored in environment variables and excluded from Git using `.gitignore`.

## Project Status

Frontend and backend integration completed. Production frontend build tested successfully.

## Developer

Developed as a cricket live-score web application project.