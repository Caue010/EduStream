const Professor = require('../modules/professor/professorModuel');
const User = require('../modules/user/userModel');
const Class = require('../modules/classes/classesModel');
const Certificate = require('../modules/certificates/certificatesModel');

User.hasMany(Certificate, { foreignKey: 'certificateid'});
Certificate.belongsTo(User, { foreignKey: 'id'});
User.hasMany(Class, { foreignKey: 'classid'});
Class.hasMany(User, { foreignKey: 'id'});

Professor.hasMany(Class, { foreignKey: 'professorid'});
Class.belongsTo(Professor, { foreignKey: 'classid'});

Certificate.hasMany(Class, { foreignKey: 'certificateid'});
Class.belongsTo(Certificate, { foreignKey: 'classid' });
Certificate.hasMany(Professor, { foreignKey: 'professorid'});
Professor.belongsTo(Certificate, { foreignKey: 'certificateid' });

