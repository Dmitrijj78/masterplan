// src/models/index.js
// Подключаем все модели и настраиваем связи
const User         = require('./User');
const Task         = require('./Task');
const TimerSession = require('./TimerSession');
const Setting      = require('./Setting');
const Folder       = require('./Folder');
const FileMeta     = require('./FileMeta');

// --- Связи пользователей с задачами и таймерами ---
User.hasMany(Task, { foreignKey: 'owner_id' });
Task.belongsTo(User, { foreignKey: 'owner_id' });

User.hasMany(TimerSession, { foreignKey: 'owner_id' });
TimerSession.belongsTo(User, { foreignKey: 'owner_id' });

Task.hasMany(TimerSession, { foreignKey: 'task_id' });
TimerSession.belongsTo(Task, { foreignKey: 'task_id' });

// --- Настройки пользователя ---
User.hasOne(Setting, { foreignKey: 'owner_id', onDelete: 'CASCADE' });
Setting.belongsTo(User, { foreignKey: 'owner_id' });

// --- Папки и файлы ---
User.hasMany(Folder, { foreignKey: 'owner_id' });
Folder.belongsTo(User, { foreignKey: 'owner_id' });

Folder.hasMany(Folder, { as: 'children', foreignKey: 'parent_id' });
Folder.belongsTo(Folder, { as: 'parent', foreignKey: 'parent_id' });

User.hasMany(FileMeta, { foreignKey: 'owner_id' });
FileMeta.belongsTo(User, { foreignKey: 'owner_id' });

Folder.hasMany(FileMeta, { foreignKey: 'folder_id' });
FileMeta.belongsTo(Folder, { foreignKey: 'folder_id' });

module.exports = { User, Task, TimerSession, Setting, Folder, FileMeta };
