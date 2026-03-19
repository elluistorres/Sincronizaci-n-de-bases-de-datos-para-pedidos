Genera un README.md profesional y completo en español para un proyecto llamado "MV TLMK SYNC". 

INFORMACIÓN DEL PROYECTO:

# Sincronizacion-de-bases-de-datos-para-pedidos
Este es un servicio web que sincroniza dos base de datos para optener los pedidos generados del dia desde una Base SQL SERVER hacian una base de datos MYSQL y posteriormente una vez recibidos los registros borrarlos de la base origen con una tarea programada, ademas muestra esttus de los pedidos para saber que pedido ya fue entregado o esta en procesop de entrega (esto internamente en la empresa) para que el personal pueda darle seguimiento a los pedidos y mejor atención al cliente. la fase dos de ezste proyecto sera una version similar para que los clientres puedan ver sus pedidos mediante un sitio web por medio de sus serie el folio de pedido.

El sistema ayuda a:
- Mejorar la experiencia del cliente al darle mejor seguimiento y prioridad a sus pedidos
- Hacer revisiones contantes (al día,semanal,mensual) de ventas pendientes ya sea por falta de material o por pedido de mercancia y darle un seguimiento.
- Mejor control de incidencias debido a que la ventas ya tienen un nombre de vendedor y un choifer encargado de entrega de dicha venta.

Características principales:
1. Visualización de ventas por entregar (ya sea material a enviar o pendiente debido a pedido)
2. Seguimiento de las entregas mediante estatus, dinámicos
3. Busqueda por diversos periodos de tiempo (al día,semanal,mensual).
4. Delegación de responsabilidades, las ventas tiene tanto el nombre del vendedor como el nombre del chofer que entrega y una fecha de entrega.

Tecnologías utilizadas:
- Backend: Node js v22.20.0
- Frontend: boostrap
- npm --version: 11.6.2
- Base de datos: SQL server y SQL Workbench
-  "axios": "^1.9.0",
- "bootstrap": "^5.3.6",
- "cors": "^2.8.5",
- "dotenv": "^16.5.0",
- "express": "^5.1.0",
- "mssql": "^11.0.1",
- "mysql2": "^3.14.1",
- "node-cron": "^4.2.1",
- "path": "^0.12.7",
- "sequelize": "^6.37.7",
- "tedious": "^18.6.1",
- "winston": "^3.17.0",
- "winston-daily-rotate-file": "^5.0.0"
- PM2 para el lanzamiento local de la aplicación (nombre de la aplicación: tlmksync) la idea es deplegarse en un servidor linux y que sea global pero ya eso seria en la fase 2.

Requisitos previos:
(creo que es un poco intuitivo que se usa, asi que asignalos por favor)

Pasos de instalación:
ayudame identificando y especificando el tipo de modelo de trabajo.
primero instalar node js en su version mas actual ya que esto funciona con las versiones más recientes sin problema (por lo que es escalable).
1. Clonar el repositorio
2. Entra al directorio del proyecto
3. ejecutar en la carpeta npm install para instalar las dependencias
4. Configura las variables de entorno (si es necesario)
   Busca un archivo .env.example o revisa el README
   Crea tu propio archivo .env con las variables necesarias.

Uso:
 ejecuta el projecto en local usando nodemon server.js
 te saldra Servidor iniciado en puerto 9000 si todo fue instalado de manera correcta.

Estructura del proyecto:
como se menciona el index del proyecto es el archivo server.js este inicia todos lo procesos y hace referencia a las rutas del proyecto, mi enrutador esta en const viewsRouter = require('./routes/index');
app.use('/', viewsRouter); y mi ruta principal es // Ruta principal (http://localhost:8000/)
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../Public/index.html'));
});
 como puedes ver mi index.html no hace referencia a los controladores, si no que es controlado por mis middlewere de la carpeta //Public/assets/js/ en ellos se llevan a cabo 2 procesos, en search.js
