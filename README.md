# FullStock MPA

Este es un proyecto de aplicación web FullStack de tipo MPA (Multi-Page Application) desarrollado con Node.js, Express, y EJS.

## Descripción

FullStock MPA es una aplicación de comercio electrónico que permite a los usuarios navegar por categorías de productos, agregar productos al carrito de compras y realizar pedidos. La aplicación está estructurada utilizando el patrón MVC (Modelo-Vista-Controlador) para una mejor organización y mantenibilidad del código.

## Características

- **Categorías de Productos:** Los usuarios pueden explorar productos organizados por categorías.
- **Carrito de Compras:** Los usuarios pueden agregar productos a un carrito de compras y gestionar las cantidades.
- **Pedidos:** Los usuarios pueden realizar pedidos de los productos en su carrito.
- **Diseño Responsivo:** La aplicación está diseñada para ser compatible con dispositivos de diferentes tamaños.

## Estructura del Proyecto

```
.
├── .env.example # Ejemplo de archivo .env
├── .gitignore # Archivo que especifica los archivos ignorados por Git
├── app.js # Archivo principal de la aplicación Express
├── nodemon.json # Configuración para Nodemon
├── package.json # Archivo de metadatos del proyecto y dependencias
├── server.js # Archivo para iniciar el servidor
├── controllers/ # Controladores MVC
├── data/ # Datos de la aplicación (ej: db.json)
├── middlewares/ # Middlewares (manejo de errores, sesiones de usuario y datos compartidos)
├── public/ # Archivos estáticos (CSS, imágenes, etc.)
├── repositories/ # Repositorios para acceder a los datos
├── routes/ # Rutas de la aplicación
├── services/ # Lógica de negocio de la aplicación
├── utils/ # Utilidades
└── views/ # Plantillas EJS
└── ...
```

## Tecnologías Utilizadas

- Node.js
- Express
- EJS (Embedded JavaScript templates)
- express-ejs-layouts
- dotenv
- morgan
- compression

## Configuración

1.  Clonar el repositorio:

    ```bash
    git clone <URL_DEL_REPOSITORIO>
    ```

2.  Instalar las dependencias:

    ```bash
    npm install
    ```

3.  Configurar las variables de entorno:

    - Crear un archivo `.env` basado en el ejemplo `.env.example`.
    - Ajustar las variables de entorno según sea necesario (ej: `PORT`, `SESSION_SECRET`).

## Ejecución

1.  Iniciar el servidor:

    ```bash
    npm run dev
    ```

    o

    ```bash
    node server.js
    ```

2.  Abrir la aplicación en el navegador: `http://localhost:3000` (o el puerto configurado en el archivo `.env`).

## Rutas

Las rutas están definidas en el archivo [`routes/index.js`](routes/index.js) y utilizan los controladores ubicados en el directorio `controllers/`.

## Base de Datos

La aplicación utiliza un archivo `db.json` en el directorio [`data/`](data/) para simular una base de datos. Puedes modificar este archivo para cambiar los productos, categorías, etc.

## Middlewares

La aplicación utiliza varios middlewares, incluyendo:

- [`sessionMiddleware`](middlewares/sessionMiddleware.js): Para la gestión de sesiones de usuario.
- [`sharedDataMiddleware`](middlewares/sharedDataMiddleware.js): Para compartir datos con las vistas.
- [`errorHandler`](middlewares/errorHandlers.js) y [`notFoundHandler`](middlewares/errorHandlers.js): Para el manejo de errores.

## Plantillas

Las plantillas EJS se encuentran en el directorio `views/` y utilizan layouts definidos con `express-ejs-layouts`. El layout principal se encuentra en `views/layouts/root.ejs`.
