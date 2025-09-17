// app.js
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const activityRoutes = require('./routes/activity'); // Importa nuestras rutas

const app = express();

// Sirve los archivos estáticos de la carpeta 'public' (nuestro frontend)
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

// Le dice a la app que use las rutas definidas en activity.js
// Todo lo que venga de Journey Builder usará el prefijo /journeybuilder
app.use('/journeybuilder', activityRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});