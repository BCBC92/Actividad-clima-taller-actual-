const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors'); // <-- 1. IMPORTAMOS LA LIBRERÍA
const activityRoutes = require('./routes/activity');

const app = express();

// --- 2. CONFIGURACIÓN DE PERMISOS (CORS) ---
// Le decimos al servidor que acepte peticiones desde cualquier origen.
// Para producción, se podría limitar solo al dominio de Salesforce.
app.use(cors()); 

// Le decimos explícitamente al navegador que esta página puede ser
// incrustada en un iframe por Salesforce. Esta es una cabecera de seguridad CLAVE.
app.use((req, res, next) => {
    res.setHeader('Content-Security-Policy', "frame-ancestors 'self' https://*.exacttarget.com https://*.marketingcloudapps.com");
    return next();
});
// --- FIN DE LA CONFIGURACIÓN DE PERMISOS ---

// El resto del código es el que ya teníamos
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use('/journeybuilder', activityRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});