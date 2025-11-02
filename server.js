
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 4000;

// Allow your frontend (localhost:5500) to talk to this server
app.use(cors());

// Proxy route for AQI
app.get("/api/airquality", async (req, res) => {
  const { city } = req.query;
  const apiKey = "3e30120d19310a03cbf9cf0f400bc2be44ec3790ef14a5dc1f82d37465697ce8";

  try {
    const response = await fetch(`https://api.openaq.org/v3/latest?country=IN&city=${encodeURIComponent(city)}`, {
      headers: { "X-API-Key": apiKey },
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching AQ data:", error);
    res.status(500).json({ error: "Failed to fetch AQ data" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
