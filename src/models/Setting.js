// src/models/Setting.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Setting = sequelize.define('setting', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    owner_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        unique: true, // Одна запись на пользователя
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    timer_default_min: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 25,
        field: 'timer_default_min'
    },
    sounds: {
        type: DataTypes.JSON, // Массив звуков
        allowNull: true
    },
    timer_sound: {
        type: DataTypes.JSON, // Выбранный звук
        allowNull: true,
        field: 'timer_sound'
    },
    preferences: {
        type: DataTypes.JSON, // Другие настройки
        allowNull: true
    }
    // created_at, updated_at добавляются автоматически
}, {
    tableName: 'settings',
    modelName: 'setting',
});

// Setting.belongsTo(User, { foreignKey: 'owner_id' });

module.exports = Setting;