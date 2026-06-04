import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Professor = sequelize.define('Professor', {
    professorid: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
        },
    professorname: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    age: {
        type: DataTypes.INTEGER,
        allowNull: false 
    },
    classid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'Class', key: 'classid' }
    }

}, {
    tableName: 'professors',
    timestamps: true,
    underscored: true
});

export default Professor;