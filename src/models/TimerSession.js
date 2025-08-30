// src/models/TimerSession.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Task = require('./Task');
const User = require('./User');

const TimerSession = sequelize.define('timer_session', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    owner_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'SET NULL'
    },
    task_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        references: {
            model: 'tasks',
            key: 'id'
        },
        onDelete: 'SET NULL'
    },
    start_at: {
        type: DataTypes.DATE,
        allowNull: true
    },
    end_at: {
        type: DataTypes.DATE,
        allowNull: true
    },
    duration_min: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true // Может быть null, если сессия еще не завершена
    },
    type: { // pomodoro, manual
        type: DataTypes.ENUM('pomodoro', 'manual'),
        defaultValue: 'manual'
    },
    notes: {
        type: DataTypes.TEXT
    }
    // createdAt добавляется автоматически
}, {
    tableName: 'timer_sessions',
    modelName: 'timer_session',
});

// Определяем связи (ассоциации)
// TimerSession.belongsTo(User, { foreignKey: 'owner_id' });
// TimerSession.belongsTo(Task, { foreignKey: 'task_id' });

module.exports = TimerSession;