// src/routes/api/time.routes.js
const express = require('express');
const { asyncHandler } = require('../../utils/helpers');
const auth = require('../../middleware/auth.middleware');
const Task = require('../../models/Task');

const router = express.Router();

// GET /api/time/tasks
router.get('/tasks', auth, asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { date, section, status, page = 1, limit = 100 } = req.query;

  const where = { owner_id: userId };
  if (date) where.date = date;
  if (section) where.section = section;
  if (status) where.status = status;

  const offset = (parseInt(page) - 1) * parseInt(limit);

  const { count, rows: tasks } = await Task.findAndCountAll({
    where,
    order: [['date', 'ASC'], ['start_time', 'ASC']],
    limit: parseInt(limit),
    offset
  });

  res.json({ tasks, pagination: { page: parseInt(page), limit: parseInt(limit), total: count } });
}));

// POST /api/time/tasks
router.post('/tasks', auth, asyncHandler(async (req, res) => {
  const userId = req.userId;
  const { title, ...rest } = req.body || {};
  if (!title) return res.status(400).json({ message: 'Название задачи обязательно' });

  const newTask = await Task.create({ title, ...rest, owner_id: userId });
  res.status(201).json(newTask);
}));

// PUT /api/time/tasks/:id
router.put('/tasks/:id', auth, asyncHandler(async (req, res) => {
  const userId = req.userId;
  const taskId = req.params.id;
  const [updated] = await Task.update(req.body, { where: { id: taskId, owner_id: userId } });
  if (!updated) return res.status(404).json({ message: 'Задача не найдена или доступ запрещен' });

  const task = await Task.findByPk(taskId);
  res.json(task);
}));

// DELETE /api/time/tasks/:id
router.delete('/tasks/:id', auth, asyncHandler(async (req, res) => {
  const userId = req.userId;
  const taskId = req.params.id;
  const deleted = await Task.destroy({ where: { id: taskId, owner_id: userId } });
  if (!deleted) return res.status(404).json({ message: 'Задача не найдена или доступ запрещен' });

  res.status(204).send();
}));

module.exports = router;
