// Define un módulo AMD, igual que tu "Hola Mundo"
define(function () {
  console.log("Cargado: customActivity.js (versión final 'Hola Mundo')");

  // Espera a que la ventana esté lista
  window.onload = function () {
    // Verifica que el objeto 'journey' de SFMC exista
    if (window.journey) {

      // Se ejecuta cuando la actividad se inicializa (cuando abres la ventana)
      window.journey.onInit(function (data) {
        console.log('Actividad inicializada con:', data);
      });

      // ¡LA PARTE CLAVE! Se ejecuta cuando el usuario hace clic en "Guardar" o "Done"
      window.journey.onSave(function () {
        console.log('¡Clic en "Done" detectado por window.journey.onSave!');

        // Preparamos el payload (la configuración que se guarda)
        // Como nuestra actividad es simple, no necesita argumentos complejos.
        const payload = {};
        payload.metaData = { isConfigured: true };

        // Disparamos el evento 'save' para cerrar la ventana y guardar.
        window.journey.trigger('save', payload);
      });
      
      // Le decimos a Journey Builder que estamos listos
      window.journey.trigger('ready');
    }
  };
});