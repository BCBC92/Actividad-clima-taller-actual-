// routes/activity.js
const express = require('express');
const router = express.Router();

// Ruta de EJECUCIÓN: Journey Builder llama aquí cuando un contacto llega a la actividad
router.post('/execute', (req, res) => {
    console.log("-> Entrando a /execute");

    // En un proyecto real, aquí es OBLIGATORIO validar el JWT que envía Salesforce
    // para asegurar que la petición es legítima. Por simplicidad, lo omitimos.

    // LÓGICA DE NEGOCIO SIMULADA:
    // En lugar de llamar a una API de clima, simplemente elegimos un resultado al azar.
    const outcomes = ['soleado', 'lluvioso'];
    const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)];

    console.log(`   Resultado simulado: ${randomOutcome}`);

    // Devolvemos el resultado a Journey Builder para que sepa por qué rama ir.
    // El nombre "branchResult" es una palabra clave que Journey Builder entiende.
    res.status(200).json({ branchResult: randomOutcome });
});

// Ruta de GUARDADO: Se llama cuando el usuario hace clic en "Done" en la interfaz.
router.post('/save', (req, res) => {
    console.log("-> Entrando a /save");
    res.status(200).json({ success: true });
});

// Ruta de PUBLICACIÓN: Se llama cuando el usuario activa el Journey.
router.post('/publish', (req, res) => {
    console.log("-> Entrando a /publish");
    res.status(200).json({ success: true });
});

// Ruta de VALIDACIÓN: Se llama antes de guardar para asegurar que la configuración es válida.
router.post('/validate', (req, res) => {
    console.log("-> Entrando a /validate");
    res.status(200).json({ success: true });
});

module.exports = router;