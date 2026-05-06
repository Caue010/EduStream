const {Sequelize} = require('sequelize'); 
//Carregar pacote
require('dotenv').config();


const sequelize = new Sequelize(
//Objeto
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host : process.env.DB_HOST,
        port : process.env.DB_PORT,
        dialect : 'mysql',
        logging : false,
        define : {
            timestamps : true,
            underscored : true
        }
    }
);


module.exports = sequelize;