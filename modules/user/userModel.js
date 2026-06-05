import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fullName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    bio: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    profilePicture: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'default-profile.png'
    },
    classid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'Class', key: 'classid' }
    },
    certificateid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'Certificate', key: 'certificateid' }
    },

}, {
    tableName: 'users',
    timestamps: true,
    underscored: true
});

export default User;