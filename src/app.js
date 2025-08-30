// src/app.js
require('dotenv').config();

const express   = require('express');
const cors      = require('cors');
const path      = require('path');
const fs        = require('fs');
const sequelize = require('./config/db');

// ИНИЦИАЛИЗАЦИЯ МОДЕЛЕЙ И АССОЦИАЦИЙ (важно выполнить до sync)
require('./models');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ---------- MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

/* ---------- СТАТИКА ---------- */
// раздаём фронт из /public
app.use(express.static(path.join(__dirname, '../public')));

/* ---------- API РОУТЫ (ИМЕННО *.routes.js) ---------- */
app.use('/api/auth',  require('./routes/api/auth.routes'));
app.use('/api/time',  require('./routes/api/time.routes'));
app.use('/api/files', require('./routes/api/files.routes'));

/* ---------- HTML fallback ---------- */
// 1) если запрашивают корень или каталог — отдаём /public/index.html
// 2) если просят путь без .html — пробуем добавить .html
// 3) если не найдено — 404
app.get('*', (req, res) => {
  const isDirectory = req.path === '/' || req.path.endsWith('/');

  if (isDirectory) {
    const indexPublic = path.join(__dirname, '../public/index.html');
    if (fs.existsSync(indexPublic)) return res.sendFile(indexPublic);
  }

  const htmlPath   = req.path.endsWith('.html') ? req.path : `${req.path}.html`;
  const publicFile = path.join(__dirname, '../public', htmlPath);

  if (fs.existsSync(publicFile)) return res.sendFile(publicFile);

  return res.status(404).send('<h1>Страница не найдена</h1>');
});

/* ---------- ГЛОБАЛЬНЫЙ ХЭНДЛЕР ОШИБОК ---------- */
app.use((err, req, res, _next) => {
  console.error('--- APP ERROR ---');
  console.error('URL:', req.method, req.url);
  console.error(err.stack || err);
  res.status(500).json({ message: 'Internal Server Error' });
});

/* ---------- СТАРТ СЕРВЕРА ---------- */
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ База данных: подключение успешно');

    const alter = process.env.NODE_ENV === 'development';
    await sequelize.sync({ alter });
    console.log('✅ Модели синхронизированы');

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
    });

    const shutdown = async () => {
      console.log('\n⏳ Остановка сервера…');
      await sequelize.close();
      server.close(() => {
        console.log('✅ HTTP сервер остановлен');
        process.exit(0);
      });
    };

    process.on('SIGINT',  shutdown);
    process.on('SIGTERM', shutdown);
    process.on('unhandledRejection', (r) => {
      console.error('UNHANDLED REJECTION:', r);
    });
  } catch (e) {
    console.error('❌ Ошибка при запуске сервера:', e);
    process.exit(1);
  }
}

module.exports = { app, startServer };
