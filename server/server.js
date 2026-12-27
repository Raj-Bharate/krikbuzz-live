
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(express.json());

let cachedMatches = null;
let lastFetched = 0;

const CACHE_DURATION = 10 * 60 * 1000;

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
        data: cachedMatches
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
      data: cachedMatches
    });

  } catch (error) {
    console.error("Match API error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve cricket matches."
    });
  }
});

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("🏏 KRIKBUZZ LIVE BACKEND");
  console.log("--------------------------------");
  console.log(`Server running at http://localhost:${PORT}`);
});
