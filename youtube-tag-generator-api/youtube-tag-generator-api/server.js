const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 5,
  message: {
    error: "Daily limit reached. Upgrade to premium for unlimited access."
  }
});

function generateTags(title) {
  const words = title
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(" ")
    .filter(word => word.length > 2);

  let tags = new Set();

  for (let i = 0; i < words.length; i++) {
    tags.add(words.slice(i).join(" "));
  }

  const extraTags = [
    "youtube seo",
    "youtube tags",
    "youtube growth",
    "increase youtube views",
    "youtube algorithm",
    "content creator tips",
    "youtube marketing"
  ];

  extraTags.forEach(tag => tags.add(tag));

  return Array.from(tags).slice(0, 30);
}

app.post("/api/generate", limiter, (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Video title is required" });
  }

  const tags = generateTags(title);

  res.json({
    success: true,
    tags,
    total: tags.length
  });
});

app.get("/", (req, res) => {
  res.send("YouTube Tag Generator API is running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
