// src/models/Task.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Task = sequelize.define('task', {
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
    title: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    start_time: {
        type: DataTypes.TIME,
        allowNull: true
    },
    end_time: {
        type: DataTypes.TIME,
        allowNull: true
    },
    duration_min: {
        type: DataTypes.INTEGER.UNSIGNED,
        defaultValue: 0
    },
    section: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('active', 'completed', 'archived', 'inProgress'),
        defaultValue: 'active'
    },
    tags: {
        type: DataTypes.JSON,
        allowNull: true
    },
    checklist: {
        type: DataTypes.JSON,
        allowNull: true
    },
    files: {
        type: DataTypes.JSON,
        allowNull: true
    },
    work_note: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'work_note'
    },
    links: {
        type: DataTypes.JSON,
        allowNull: true
    },
    project_info: {
        type: DataTypes.JSON,
        allowNull: true,
        field: 'project_info'
    }
}, {
    tableName: 'tasks',
    modelName: 'task',
});

module.exports = Task;