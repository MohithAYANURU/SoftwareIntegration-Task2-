const db = require('../db'); // or wherever your pool connection is
const TaskModel = require('../models/task.model');

const taskService = {
  createTask: async (taskData) => {
    // 1. Use the model to validate data
    const validatedData = TaskModel.validate(taskData);

    // 2. Execute the query
    const query = 'INSERT INTO tasks (title) VALUES ($1) RETURNING *';
    const values = [validatedData.title];
    
    const result = await db.query(query, values);
    return result.rows[0];
  },

  getAllTasks: async () => {
    const result = await db.query('SELECT * FROM tasks ORDER BY created_at DESC');
    return result.rows;
  }
};

module.exports = taskService;