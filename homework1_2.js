const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (so index.html can be opened at http://localhost:3000/)
app.use(express.static(path.join(__dirname)));

app.get('/about', (req, res) => {
  res.send('This is about page.');
});

app.get('/users2', (req, res) => {
  res.json([
    { id: 1, firstname: 'Somchai', lastname: 'Jaidee' },
    { id: 2, firstname: 'Tony', lastname: 'Stark' }
  ]);
});

app.get('/read-users', async (req, res) => {
  try {
    const data = await fs.readFile(path.join(__dirname, 'users.json'), 'utf8');
    const users = JSON.parse(data);
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read users.json', message: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
