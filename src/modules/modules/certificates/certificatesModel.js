import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Certificate = sequelize.define('Certificate', {
    certificateid: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'User', key: 'id' }
    },
    professorid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'Professor', key: 'professorid' }
    },
    classid: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references:  { model: 'Class', key: 'classid' }
    },

}, {
    tableName: 'Certificates',
    timestamps: true,
    underscored: true
});

export default Certificate;
