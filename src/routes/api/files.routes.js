// src/routes/api/files.routes.js
const express = require('express');
const path = require('path');
const fs = require('fs');

const auth = require('../../middleware/auth.middleware');
const { upload } = require('../../middleware/upload.middleware');
const { asyncHandler } = require('../../utils/helpers');
const { FileMeta } = require('../../models');

const router = express.Router();

// список файлов
router.get('/', auth, asyncHandler(async (req, res) => {
  const files = await FileMeta.findAll({
    where: { owner_id: req.userId },
    order: [['createdAt', 'DESC']]
  });
  res.json({ files });
}));

// загрузка файла (поле form-data: "file")
router.post('/upload', auth, upload.single('file'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });

  const storage_path = `/user-uploads/${req.file.filename}`;
  const meta = await FileMeta.create({
    owner_id: req.userId,
    folder_id: null,
    original_name: req.file.originalname,
    storage_path,
    mime_type: req.file.mimetype,
    size: req.file.size
  });

  res.status(201).json({ file: meta });
}));

// удалить файл
router.delete('/:id', auth, asyncHandler(async (req, res) => {
  const file = await FileMeta.findOne({ where: { id: req.params.id, owner_id: req.userId } });
  if (!file) return res.status(404).json({ message: 'File not found' });

  const abs = path.join(__dirname, '../../public', file.storage_path);
  if (fs.existsSync(abs)) {
    try { fs.unlinkSync(abs); } catch {}
  }
  await file.destroy();
  res.status(204).send();
}));

module.exports = router;
