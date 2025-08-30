// src/models/Folder.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Folder = sequelize.define('folder', {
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
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    parent_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        defaultValue: null,
        references: {
            model: 'folders', // Ссылка на себя для вложенности
            key: 'id'
        },
        onDelete: 'CASCADE', // При удалении папки удаляются и вложенные
        field: 'parent_id'
    }
    // created_at добавляется автоматически
}, {
    tableName: 'folders',
    modelName: 'folder',
});

// Folder.belongsTo(User, { foreignKey: 'owner_id' });
// Folder.belongsTo(Folder, { as: 'parent', foreignKey: 'parent_id' }); // Самоссылка

module.exports = Folder;