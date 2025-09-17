const connection = new Postmonger.Session();
let payload = {}; // Este objeto guardará la configuración de nuestra actividad

// Cuando la ventana de la actividad está lista, se lo comunicamos a Journey Builder
$(window).ready(function () {
    connection.trigger('ready');
});

// Journey Builder nos envía la configuración guardada cuando se carga la actividad
connection.on('initActivity', function (initialPayload) {
    if (initialPayload) {
        payload = initialPayload;
    }
});

// Cuando el usuario hace clic en "Done" (Siguiente), guardamos la configuración
connection.on('clickedNext', function () {
    // En nuestro caso simple, solo necesitamos decirle a Journey Builder que la actividad está configurada.
    payload['metaData'] = payload['metaData'] || {};
    payload['metaData'].isConfigured = true;

    console.log('Guardando configuración: ', JSON.stringify(payload));
    connection.trigger('updateActivity', payload);
});