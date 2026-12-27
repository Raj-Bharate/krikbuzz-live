
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

let cachedMatches = null;
let lastFetched = 0;

const CACHE_DURATION = 10 * 60 * 1000;
// DEMO MATCH SIMULATOR

const demo = {
  seq: 0,
  runs: 0,
  wickets: 0,
  legalBalls: 0,
  balls: []
};

const demoOutcomes = [
  { runs: 0, text: "Defended safely." },
  { runs: 1, text: "Quick single taken." },
  { runs: 4, text: "FOUR! Beautiful boundary!" },
  { runs: 0, text: "Dot ball." },
  { runs: 2, text: "Good running between the wickets." },
  { runs: 6, text: "SIX! What a shot!" },
  { runs: 1, text: "Single taken." },
  { runs: 0, wicket: true, text: "OUT! Wicket falls!" }
];

function getDemoMatch() {
  const overs = Math.floor(demo.legalBalls / 6);
  const balls = demo.legalBalls % 6;

  return {
    id: "demo",
    t1: "India",
    t2: "Australia",
    t1s: `${demo.runs}/${demo.wickets} (${overs}.${balls})`,
    t2s: "Yet to bat",
    ms: "live",
    matchType: "T20",
    series: "Krikbuzz Demo Championship",
    status: "Demo match in progress"
  };
}

function generateDemoBall() {
  const outcome = demoOutcomes[demo.seq % demoOutcomes.length];

  demo.seq++;
  demo.legalBalls++;

  if (outcome.wicket) {
    demo.wickets++;
  } else {
    demo.runs += outcome.runs;
  }

  const ball = {
    seq: demo.seq,
    innings: 1,
    over: Math.floor((demo.legalBalls - 1) / 6),
    ball: ((demo.legalBalls - 1) % 6) + 1,
    runs: outcome.runs,
    wicket: Boolean(outcome.wicket),
    commentary: outcome.text,
    timestamp: new Date().toISOString()
  };

  demo.balls.push(ball);

  if (demo.balls.length > 500) {
    demo.balls.shift();
  }
}

setInterval(generateDemoBall, 3000);

// Get demo match deliveries after a given sequence number
app.get("/api/matches/demo/balls", (req, res) => {
  const since = Number(req.query.since) || 0;

  res.json({
    balls: demo.balls.filter(ball => ball.seq > since)
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Krikbuzz Live backend is running!"
  });
});

app.get("/api/matches", async (req, res) => {
  try {
    const apiKey = process.env.CRICKET_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "Cricket API key is missing."
      });
    }

    const now = Date.now();

    if (cachedMatches && now - lastFetched < CACHE_DURATION) {
      return res.json({
        success: true,
        cached: true,
        data: [...cachedMatches, getDemoMatch()]
      });
    }

    const apiUrl = new URL(
      "https://api.cricapi.com/v1/cricScore"
    );

    apiUrl.searchParams.set("apikey", apiKey);

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const result = await response.json();

    if (result.status !== "success") {
      return res.status(502).json({
        success: false,
        message: result.message || "Cricket API request failed."
      });
    }

    cachedMatches = result.data ?? [];
    lastFetched = now;

    return res.json({
      success: true,
      cached: false,
      data: [...cachedMatches, getDemoMatch()]
    });

  } catch (error) {
    console.error("Match API error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve cricket matches."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Krikbuzz Live running on port ${PORT}`);
});
