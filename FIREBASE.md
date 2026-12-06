# Conectar IDAOTEC a Firebase

## Preparar el proyecto

1. En Firebase Console, crea o selecciona un proyecto y registra una aplicación **Web**. Copia el objeto de configuración de esa aplicación.
2. Crea la base de datos predeterminada de **Cloud Firestore**. En **Authentication → Método de acceso**, activa correo electrónico y contraseña. En **Usuarios**, crea la cuenta del propietario y copia su **UID**.
3. Sustituye `REEMPLAZA_CON_UID_DEL_PROPIETARIO` por ese UID en `firestore.rules` y publica las reglas en Firebase Console. En un proyecto dedicado a IDAOTEC puedes publicar también las exenciones de índices de imágenes desde el directorio que contiene `firebase.json` con `firebase deploy --only firestore --project TU_PROJECT_ID`. Si el proyecto ya tiene reglas para otras aplicaciones, integra las reglas de IDAOTEC con ellas.
4. Abre el panel de IDAOTEC en el navegador que contiene el catálogo actual. En **Cuenta / Seguridad → Conexión a la Nube (Firebase)**, pega la configuración web y pulsa **Probar conexión**. Introduce el correo y la contraseña del propietario de Firebase y pulsa **Conectar y Sincronizar Datos Actuales a la Nube**. La primera publicación carga el catálogo y los textos de ese navegador. Si ya hay una publicación, se carga la versión de la nube.
5. Pega la configuración web en `js/firebase-config.js` o reemplázalo con el archivo que descarga el panel. Publica los archivos del sitio por HTTPS para que todos los dispositivos encuentren el mismo proyecto. La configuración guardada desde el formulario solo se aplica en el navegador que la guarda.

La configuración web es pública. Conserva la contraseña de Firebase Authentication en la cuenta del propietario. El sitio usa Authentication y las reglas para autorizar publicaciones. El inicio de sesión de IDAOTEC conserva su hash SHA-256 y se sincroniza mediante un documento privado al conectar la cuenta propietaria de Firebase. Los clientes tienen acceso de lectura a la publicación y al catálogo.

## Fotos y respaldo

Las fotos se optimizan en el navegador y se guardan dentro de Firestore. Las imágenes de configuración ocupan documentos individuales y cada producto conserva su propia foto. La aplicación funciona con el plan gratuito dentro de las cuotas de Firestore. Firebase Storage queda fuera de esta configuración.

La tienda usa una copia local o los datos iniciales cuando Firestore está sin configurar o pierde la conexión. El panel puede guardar cambios locales sin conexión. Cuando vuelva la conexión, usa el botón de sincronización. Si otra publicación avanzó desde que empezaste a editar, se conservan los cambios locales y la publicación de la nube. El panel avisa de la diferencia.
