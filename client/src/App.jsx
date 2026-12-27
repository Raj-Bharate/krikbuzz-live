
import {
  Trophy, Radio, CalendarDays, Newspaper, Search,
  Menu, ChevronRight, Clock, Activity, TrendingUp
} from "lucide-react";
import { useEffect, useState } from "react";
import "./App.css";

const news = [
  {
    category: "CRICKET NEWS",
    title: "The biggest cricket stories and updates from around the world",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800"
  },
  {
    category: "MATCH ANALYSIS",
    title: "Inside the game: strategies, performances and key moments",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800"
  },
  {
    category: "CRICKET WORLD",
    title: "Everything happening across international cricket",
    image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=800"
  }
];

function App() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [demoBalls, setDemoBalls] = useState([]);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await fetch("/api/matches");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load matches");
        }

        setMatches(result.data || []);
        setError("");
      } catch (err) {
        setError(err.message || "Unable to connect to server");
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
    const interval = setInterval(fetchMatches, 60000);

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
  if (selectedMatch?.id !== "demo") {
    setDemoBalls([]);
    return;
  }

  const fetchDemoBalls = async () => {
    try {
      const response = await fetch("/api/matches/demo/balls");
      const result = await response.json();
      setDemoBalls(result.balls || []);
    } catch (error) {
      console.error("Demo balls error:", error);
    }
  };

  fetchDemoBalls();

  const interval = setInterval(fetchDemoBalls, 3000);

  return () => clearInterval(interval);
}, [selectedMatch]);

  const liveMatches = matches.filter(match => match.ms === "live");
  const upcomingMatches = matches.filter(match => match.ms === "fixture");
  const completedMatches = matches.filter(match => match.ms === "result");

  const formatMatch = (match) => ({
    ...match,
    team1: match.t1 || "Team 1",
    team2: match.t2 || "Team 2",
    score1: match.t1s || "-",
    score2: match.t2s || "-",
    tournament: match.series || match.matchType || "Cricket Match",
    status: match.ms === "live" ? "LIVE" :
      match.ms === "fixture" ? "UPCOMING" : "COMPLETED",
    note: match.status || "Match information unavailable"
  });

  const renderMatch = (rawMatch) => {
    const match = formatMatch(rawMatch);

    return (
      <article
        className="match-card"
        key={match.id}
        onClick={() => setSelectedMatch(match)}
        style={{ cursor: "pointer" }}
          >
        <div className="match-top">
          <span>{match.tournament}</span>
          <span className={`status ${
            match.status === "LIVE" ? "live-status" : "upcoming-status"
          }`}>
            {match.status === "LIVE" && <span className="pulse"></span>}
            {match.status}
          </span>
        </div>

        <div className="teams">
          <div className="team">
            <div className="team-logo">
              {match.t1img ? (
                <img src={match.t1img} alt={match.team1} />
              ) : match.team1[0]}
            </div>
            <strong>{match.team1}</strong>
            <span>{match.score1}</span>
          </div>

          <div className="versus">VS</div>

          <div className="team">
            <div className="team-logo">
              {match.t2img ? (
                <img src={match.t2img} alt={match.team2} />
              ) : match.team2[0]}
            </div>
            <strong>{match.team2}</strong>
            <span>{match.score2}</span>
          </div>
        </div>

        <div className="match-footer">
          <span>{match.note}</span>
          <ChevronRight size={18} />
        </div>
      </article>
    );
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="brand">
            <Trophy size={26} />
            <span>KRIK<span className="gold">BUZZ</span></span>
            <span className="live-dot"></span>
          </a>

          <div className="nav-links">
            <a href="#home" className="active">Home</a>
            <a href="#scores">Live Scores</a>
            <a href="#schedule">Schedule</a>
            <a href="#news">News</a>
          </div>

          <div className="nav-actions">
            <Search size={20} />
            <Menu size={23} />
          </div>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-tag">
            <Radio size={15} /> YOUR CRICKET UNIVERSE
          </div>

          <h1>
            EVERY BALL.<br />
            EVERY <span>MOMENT.</span>
          </h1>

          <p>
            Stay connected to the game you love.
            Scores, stories and everything cricket.
          </p>

          <div className="hero-buttons">
            <a href="#scores" className="primary-btn">
              Explore Live Scores <ChevronRight size={18} />
            </a>
            <a href="#news" className="secondary-btn">
              Latest News
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>THE GAME NEVER STOPS.</span>
          <span>BUILT FOR CRICKET FANS</span>
        </div>
      </header>

      <main className="main-content">
        <section className="section" id="scores">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <Activity size={15} /> MATCH CENTRE
              </div>
              <h2>Follow The <span>Action.</span></h2>
              <p>All the action, all in one place.</p>
            </div>

            <a href="#schedule" className="view-all">
              View Schedule <ChevronRight size={17} />
            </a>
          </div>

          {loading && <p>Loading cricket matches...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && (
            <>
              <h3>Live Matches</h3>
              <div className="match-grid">
                {liveMatches.length > 0
                  ? liveMatches.map(renderMatch)
                  : <p>No live matches right now.</p>}
              </div>

              <div id="schedule">
                <h3>Upcoming Matches</h3>
                <div className="match-grid">
                  {upcomingMatches.length > 0
                    ? upcomingMatches.slice(0, 6).map(renderMatch)
                    : <p>No upcoming matches available.</p>}
                </div>

                <h3>Recent Results</h3>
                <div className="match-grid">
                  {completedMatches.length > 0
                    ? completedMatches.slice(0, 6).map(renderMatch)
                    : <p>No recent results available.</p>}
                </div>
              </div>
            </>
          )}
        </section>

        <section className="quick-access">
          <a href="#scores" className="quick-card">
            <Radio />
            <div>
              <h3>Live Scores</h3>
              <p>Follow every match</p>
            </div>
            <ChevronRight />
          </a>

          <a href="#schedule" className="quick-card">
            <CalendarDays />
            <div>
              <h3>Schedule</h3>
              <p>Upcoming fixtures</p>
            </div>
            <ChevronRight />
          </a>

          <a href="#news" className="quick-card">
            <Newspaper />
            <div>
              <h3>Cricket News</h3>
              <p>Latest stories</p>
            </div>
            <ChevronRight />
          </a>
        </section>

        <section className="section news-section" id="news">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <TrendingUp size={15} /> THE LATEST
              </div>
              <h2>Beyond The <span>Boundary.</span></h2>
              <p>Explore cricket stories and insights.</p>
            </div>
          </div>

          <div className="news-grid">
            {news.map(item => (
              <article className="news-card" key={item.category}>
                <div className="news-image">
                  <img src={item.image} alt="Cricket" />
                  <span>{item.category}</span>
                </div>
                <div className="news-content">
                  <small><Clock size={13} /> Latest updates</small>
                  <h3>{item.title}</h3>
                  <a href="#news">
                    Explore Story <ChevronRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>


{selectedMatch && (
  <div className="match-modal-overlay" onClick={() => setSelectedMatch(null)}>
    <div className="match-modal" onClick={(e) => e.stopPropagation()}>
      <button
        className="modal-close"
        onClick={() => setSelectedMatch(null)}
      >
        ✕
      </button>

      <span className="eyebrow">
        <Activity size={15} /> MATCH CENTRE
      </span>

      <h2>{selectedMatch.tournament}</h2>

      <p className="modal-format">
        {selectedMatch.matchType?.toUpperCase() || "CRICKET"} MATCH
      </p>

      <div className="modal-teams">
        <div>
          {selectedMatch.t1img && (
            <img src={selectedMatch.t1img} alt={selectedMatch.team1} />
          )}
          <h3>{selectedMatch.team1}</h3>
          <strong>{selectedMatch.score1 || "Yet to bat"}</strong>
        </div>

        <span className="versus">VS</span>

        <div>
          {selectedMatch.t2img && (
            <img src={selectedMatch.t2img} alt={selectedMatch.team2} />
          )}
          <h3>{selectedMatch.team2}</h3>
          <strong>{selectedMatch.score2 || "Yet to bat"}</strong>
        </div>
      </div>

      <div className="modal-status">
        <span className="status-dot"></span>
        {selectedMatch.status}
      </div>

      <div className="modal-info">
        <div>
          <span>Tournament</span>
          <strong>{selectedMatch.tournament}</strong>
        </div>
        <div>
          <span>Match Format</span>
          <strong>{selectedMatch.matchType || "Cricket"}</strong>
        </div>
        <div>
          <span>Match Status</span>
          <strong>
            {selectedMatch.ms === "live"
              ? "LIVE"
              : selectedMatch.ms === "result"
              ? "COMPLETED"
              : "UPCOMING"}
          </strong>
        </div>
        <div>
          <span>Team 1 Score</span>
          <strong>{selectedMatch.score1 || "Not started"}</strong>
        </div>
        <div>
          <span>Team 2 Score</span>
          <strong>{selectedMatch.score2 || "Not started"}</strong>
        </div>
      </div>


      {selectedMatch.id === "demo" && (
  <div className="ball-feed">
    <h3>🏏 Ball-by-Ball Commentary</h3>

    {demoBalls.length === 0 ? (
      <p>Waiting for the first delivery...</p>
    ) : (
      [...demoBalls].reverse().map((ball) => (
        <div className="ball-item" key={ball.seq}>
          <strong>
            {ball.over}.{ball.ball}
          </strong>
          <span>
            {ball.wicket
              ? "WICKET"
              : `${ball.runs} RUN${ball.runs === 1 ? "" : "S"}`}
          </span>
          <p>{ball.commentary}</p>
        </div>
      ))
    )}
  </div>
)}

      {selectedMatch.ms === "result" && (
        <div className="match-result">
          <Trophy size={18} />
          {selectedMatch.status}
        </div>
      )}

      <button
        className="modal-close-btn"
        onClick={() => setSelectedMatch(null)}
      >
        Close Match Centre
      </button>
    </div>
  </div>
)}

      <footer className="footer">
        <div className="footer-brand">
          KRIK<span>BUZZ</span>
        </div>
        <p>Built for the love of cricket. Every ball tells a story.</p>
        <div className="footer-line"></div>
        <small>© 2026 Krikbuzz Live. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
