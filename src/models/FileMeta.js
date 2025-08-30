// src/models/FileMeta.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Folder = require('./Folder');
const User = require('./User');

const FileMeta = sequelize.define('file_meta', {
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
    folder_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        references: {
            model: 'folders',
            key: 'id'
        },
        onDelete: 'SET NULL',
        field: 'folder_id'
    },
    original_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: 'original_name'
    },
    storage_path: {
        type: DataTypes.STRING(500),
        allowNull: false, // Путь к файлу или ключ в S3/GridFS
        field: 'storage_path'
    },
    mime_type: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: 'mime_type'
    },
    size: {
        type: DataTypes.BIGINT.UNSIGNED, // Для больших файлов
        allowNull: true
    }
    // uploaded_at добавляется автоматически как createdAt
}, {
    tableName: 'file_meta',
    modelName: 'file_meta',
});

// FileMeta.belongsTo(User, { foreignKey: 'owner_id' });
// FileMeta.belongsTo(Folder, { foreignKey: 'folder_id' });

module.exports = FileMeta;