
# Krikbuzz Live – System Architecture

## 1. Project Overview

Krikbuzz Live is a responsive cricket match centre that displays live scores, upcoming fixtures, completed matches and match details. It also includes a simulated ball-by-ball commentary feed for a demo match.

## 2. Technology Stack

- Frontend: React.js and Vite
- Styling: CSS
- Backend: Node.js and Express.js
- Cricket Data: CricAPI
- Icons: Lucide React
- Version Control: Git and GitHub
- Frontend Hosting: Vercel
- Backend Hosting: Render

## 3. System Architecture

```text
          USER
            |
            v
     REACT FRONTEND
       (Vercel)
            |
            v
      EXPRESS API
       (Render)
            |
       +----+----+
       |         |
       v         v
     CricAPI   Demo Match
       |       Simulator
       |         |
       +----+----+
            |
            v
      JSON RESPONSE
            |
            v
     REACT INTERFACE
            |
            v
    SCORES AND COMMENTARY
```

## 4. Frontend Layer

The React frontend provides the user interface. It displays match categories, team information, scores, match details and the demo ball-by-ball commentary feed.

## 5. Backend Layer

The Express backend provides API endpoints and handles requests from the frontend. It retrieves cricket match information from CricAPI and provides demo match delivery data.

## 6. Cricket Data Integration

CricAPI supplies cricket match information such as team names, scores, match status and tournament details. The API key is stored in the backend environment variables.

## 7. Demo Match Simulator

The backend generates a simulated India vs Australia match. A new delivery is generated every three seconds, with runs, wickets and commentary. The frontend periodically fetches and displays these deliveries.

The simulator currently uses in-memory data, which resets when the backend restarts.

## 8. Deployment

- GitHub: Source code repository
- Vercel: Hosts the React frontend
- Render: Hosts the Express backend

Frontend URL: https://krikbuzz-live-six-gules.vercel.app/

Backend URL: https://krikbuzz-live-pq4e.onrender.com/

## 9. Current Scope and Future Enhancements

The current implementation includes cricket score integration, match categories, match details and simulated ball-by-ball commentary.

Potential future enhancements include user authentication, persistent delivery storage, WebSocket-based live updates, predictions, leaderboards, fan chat and AI-powered commentary and match Q&A.
