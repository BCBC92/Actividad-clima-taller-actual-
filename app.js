const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');

const app = express();

// --- Configuración de Seguridad y Archivos ---
app.use(cors());
// Esta línea le dice a Express que sirva todos los archivos que están en la carpeta "public"
app.use(express.static(path.join(__dirname, 'public'))); 
app.use(bodyParser.json());
app.use((req, res, next) => {
    res.setHeader('Content-Security-Policy', "frame-ancestors 'self' https://*.exacttarget.com https://*.marketingcloudapps.com");
    return next();
});

// --- Rutas de la Aplicación ---

// 1. Ruta que genera dinámicamente el config.json
// Journey Builder buscará esta ruta para entender cómo funciona tu actividad.
app.get('/config.json', (req, res) => {
    const host = `https://${req.get('host')}`;
    return res.status(200).json({
        workflowApiVersion: "1.1",
        key: "bryan-weather-activity-definitive",
        name: "Verificador de Clima (Definitivo)",
        description: "Una actividad simple que funciona, basada en la documentación oficial.",
        type: "REST",
        lang: {
            "en-US": { "name": "Weather Checker (Definitive)" }
        },
        metaData: {
            icon: "images/icon.png",
            category: "messages"
        },
        arguments: {
            execute: {
                inArguments: [],
                outArguments: [],
                url: `${host}/execute`,
                verb: "POST",
                useJwt: false,
                timeout: 10000
            }
        },
        configurationArguments: {
            save: { url: `${host}/save` },
            publish: { url: `${host}/publish` },
            validate: { url: `${host}/validate` }
        },
        userInterfaces: {
            configModal: {
                // Journey Builder usa la Endpoint URL del paquete + esta ruta relativa
                url: "index.html", 
                height: 400,
                width: 600
            }
        }
    });
});

// 2. Endpoints del ciclo de vida que Journey Builder necesita
app.post('/save', (req, res) => {
    console.log('-> Petición a /save recibida');
    res.status(200).json({ success: true });
});
app.post('/publish', (req, res) => {
    console.log('-> Petición a /publish recibida');
    res.status(200).json({ success: true });
});
app.post('/validate', (req, res) => {
    console.log('-> Petición a /validate recibida');
    res.status(200).json({ success: true });
});

// 3. Endpoint de ejecución que se usa en el Journey
app.post('/execute', (req, res) => {
    console.log('⚙️ Ejecutando Verificador de Clima...');
    res.status(200).json({ success: true });
});

// --- Arranque del Servidor ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor definitivo corriendo en el puerto ${PORT}`);
});