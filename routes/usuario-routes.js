const express = require('express');
const router = express.Router();
const conexion = require('../conexion');
const Usuario = require('../models/usuario')(conexion);

// Página 1: Datos del equipo
router.get('/', (req, res) => {
    res.render('pages/index');
});

// Página 2: Gestión de Usuarios
router.get('/listaUsuarios', async (req, res) => {
    const usuarios = await Usuario.findAll();
    res.render('pages/listaUsuarios', { usuarios });
});

// Formulario para agregar usuario
router.get('/insertaUsuario', (req, res) => {
    res.render('pages/insertaUsuario');
});

// Guardar nuevo usuario
router.post('/guardarUsuario', async (req, res) => {
    const { nombreUsuario, apellidoPaterno, apellidoMaterno, correoUsuario, rolUsuario, estadoUsuario } = req.body;
    await Usuario.create({
        nombreUsuario,
        apellidoPaterno,
        apellidoMaterno,
        correoUsuario,
        rolUsuario,
        estadoUsuario
    });
    res.redirect('/listaUsuarios');
});

// Formulario para modificar usuario
router.get('/modificarUsuario/:id', async (req, res) => {
    const usuarios = await Usuario.findAll({
        where: { idUsuario: req.params.id }
    });
    res.render('pages/modificarUsuario', { usuarios });
});

// Actualizar usuario
router.post('/modificarUsuario', async (req, res) => {
    const { idUsuario, nombreUsuario, apellidoPaterno, apellidoMaterno, correoUsuario, rolUsuario, estadoUsuario } = req.body;
    await Usuario.update(
        { nombreUsuario, apellidoPaterno, apellidoMaterno, correoUsuario, rolUsuario, estadoUsuario },
        { where: { idUsuario } }
    );
    res.redirect('/listaUsuarios');
});

// Eliminar usuario
router.get('/eliminarUsuario/:id', async (req, res) => {
    await Usuario.destroy({
        where: { idUsuario: req.params.id }
    });
    res.redirect('/listaUsuarios');
});

module.exports = router;