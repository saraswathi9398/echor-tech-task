const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/transform", (req, res) => {
  const sentence = req.body.sentence || "";

  // Word count
  const words = sentence.split(" ");

  const word_count = words.length;

  // Unique words (converted to lowercase)
  const unique_words = [...new Set(words.map(w => w.toLowerCase()))];

  // Reversed sentence
  const reversed_sentence = words.reverse().join(" ");

  res.json({
    word_count,
    unique_words,
    reversed_sentence
  });
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
