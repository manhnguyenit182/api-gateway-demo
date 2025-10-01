const express = require('express');
const app = express();
const PORT = 4004;

app.get('/', (req, res) => {
  res.send('Chat API is running!');
});

app.listen(PORT, () => {
  console.log(`Chat API listening on port ${PORT}`);
});
