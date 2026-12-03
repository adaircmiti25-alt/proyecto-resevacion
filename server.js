const express = require('express');
const app = express();
const conexion = require('./conexion');
const usuarioRoutes = require('./routes/usuario-routes');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/img', express.static('img'));

app.use('/', usuarioRoutes);

conexion.sync().then(() => {
    app.listen(3000, () => {
        console.log('Servidor corriendo en http://localhost:3000');
    });
});