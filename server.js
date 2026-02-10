import express from "express";
import { dogFacts } from "./dog_facts.js";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({ success: true, message: "Dog Facts API running" });
});

app.get("/facts", (req, res) => {
  const { number } = req.query;

  if (number === undefined) {
    return res.json({ success: true, facts: dogFacts });
  }

  const n = Number(number);

  if (!Number.isInteger(n) || n < 0) {
    return res.status(400).json({
      success: false,
      error: "number must be a non-negative integer"
    });
  }

  res.json({
    success: true,
    facts: dogFacts.slice(0, n)
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
