// src/middleware/upload.middleware.js
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');

// куда сохраняем файлы
const UPLOAD_DIR = path.join(__dirname, '../../public/user-uploads');

// гарантируем, что папка существует
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// стратегия сохранения: уникальное имя + исходное расширение
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${uuidv4()}${ext}`);
  }
});

// допустимые расширения
const ALLOWED = new Set([
  '.jpg', '.jpeg', '.png', '.webp', '.gif',
  '.pdf', '.txt', '.doc', '.docx', '.xls', '.xlsx'
]);

function fileFilter(_req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!ALLOWED.has(ext)) return cb(new Error('Unsupported file type'), false);
  cb(null, true);
}

// создаём экземпляр multer
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10 MB
});

// экспорт именно таким образом!
module.exports = { upload, UPLOAD_DIR };
