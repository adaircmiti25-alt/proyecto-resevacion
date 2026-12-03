const { DataTypes } = require('sequelize');

module.exports = (conexion) => {
    const Usuario = conexion.define('usuario', {
        idUsuario: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreUsuario: {
            type: DataTypes.STRING,
            allowNull: false
        },
        apellidoPaterno: {
            type: DataTypes.STRING,
            allowNull: false
        },
        apellidoMaterno: {
            type: DataTypes.STRING,
            allowNull: false
        },
        correoUsuario: {
            type: DataTypes.STRING,
            allowNull: false
        },
        rolUsuario: {
            type: DataTypes.STRING,
            allowNull: false
        },
        estadoUsuario: {
            type: DataTypes.STRING,
            allowNull: false
        },
        fechaRegistro: {
            type: DataTypes.DATEONLY,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'usuarios',
        timestamps: false
    });

    return Usuario;
};