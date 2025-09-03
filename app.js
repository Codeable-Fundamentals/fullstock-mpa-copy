import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";
import expressLayouts from "express-ejs-layouts";
import morgan from "morgan";
import compression from "compression";
import routes from "./routes/index.js";
import sessionMiddleware from "./middlewares/sessionMiddleware.js";
import sharedDataMiddleware from "./middlewares/sharedDataMiddleware.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandlers.js";

// Cargar variables de entorno desde el archivo .env
dotenv.config();

// Crear equivalente de __dirname para módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Inicializar la aplicación
const app = express();

// Habilitar compresión para todas las respuestas
app.use(compression());

// Configurar el procesador del cuerpo (body parser)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Configurar archivos estáticos
app.use(express.static(join(__dirname, "public")));

// Configurar registro de solicitudes (logging)
app.use(morgan("dev"));

// Configurar EJS y plantillas (layouts)
app.set("view engine", "ejs");
app.set("views", join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layouts/root");

app.use(sessionMiddleware);
app.use(sharedDataMiddleware);

// Registrar rutas
app.use("/", routes);

// Manejo de errores
app.use(notFoundHandler); // Para rutas 404
app.use(errorHandler); // Manejador genérico de errores

export default app;
