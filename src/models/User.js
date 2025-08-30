// src/models/User.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('user', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false,
        // validate: {
        //     len: [6, 100] // Минимальная длина пароля
        // }
    },
    display_name: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
    // createdAt и updatedAt добавляются автоматически
}, {
    tableName: 'users',
    modelName: 'user',
    // Хуки для хеширования пароля перед сохранением
    hooks: {
        beforeCreate: async (user) => {
            if (user.password_hash) {
                const saltRounds = 12; // Рекомендуемое значение
                user.password_hash = await bcrypt.hash(user.password_hash, saltRounds);
            }
        },
        beforeUpdate: async (user) => {
            // Хешируем только если пароль был изменен
            if (user.changed('password_hash')) {
                const saltRounds = 12;
                user.password_hash = await bcrypt.hash(user.password_hash, saltRounds);
            }
        }
    }
});

// Метод для проверки пароля
User.prototype.validatePassword = async function(password) {
    return bcrypt.compare(password, this.password_hash);
};

module.exports = User;