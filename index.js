const express = require('express');
const config = require('./src/config/config');
const taskService = require('./src/services/taskServices');

const app = express();
app.use(express.json());

app.get('/tasks', async (req, res) => {
  try {
    const result = await taskService.getAll();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(config.port, () => {
  console.log(` Server running on port ${config.port} in ${config.env} mode`);
});