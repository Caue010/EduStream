import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Classe = sequelize.define('Class', {
    classid: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    classesname: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    subject: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    professorid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'Professor', key: 'professorid' }
    },
    userid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'User', key: 'id' }
    }
    
}, {
    tableName: 'classes',
    timestamps: true,
    underscored: true
});

export default Class;