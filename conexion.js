const { Sequelize } = require('sequelize');

const conexion = new Sequelize('bd_usuarios', 'root', 'jesussqlea', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

conexion.authenticate()
    .then(() => console.log('Conectado a la base de datos'))
    .catch(err => console.error('Error de conexion:', err));

module.exports = conexion;