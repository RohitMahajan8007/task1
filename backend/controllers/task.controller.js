const pool = require('../config/db');

async function createTask(req, res) {
  try {
    const { title } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Task title must not be empty' });
    }

    const [result] = await pool.query(
      'INSERT INTO tasks (title, user_id) VALUES (?, ?)',
      [title, req.user.id]
    );

    const [newTask] = await pool.query('SELECT * FROM tasks WHERE id = ?', [result.insertId]);

    res.status(201).json(newTask[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function getTasks(req, res) {
  try {
    const [tasks] = await pool.query(
      'SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { title, is_completed } = req.body;

    const [taskResult] = await pool.query(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (taskResult.length === 0) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    await pool.query(
      'UPDATE tasks SET title = COALESCE(?, title), is_completed = COALESCE(?, is_completed) WHERE id = ? AND user_id = ?',
      [title, is_completed, id, req.user.id]
    );

    const [updatedTask] = await pool.query('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(updatedTask[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

async function deleteTask(req, res) {
  try {
    const { id } = req.params;

    const [taskResult] = await pool.query(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );

    if (taskResult.length === 0) {
      return res.status(404).json({ message: 'Task not found or unauthorized' });
    }

    await pool.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, req.user.id]);
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
