const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('../frontend'));

// Simple API
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from Backend!' });
});

app.post('/api/message', (req, res) => {
  const { text } = req.body;
  res.json({ received: text });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});