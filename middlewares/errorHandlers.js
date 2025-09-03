import { NotFoundError, BadRequest } from "../utils/errors.js";

export function notFoundHandler(req, res, next) {
  next(new NotFoundError("Página no encontrada"));
}

export function errorHandler(err, req, res, next) {
  if (err instanceof NotFoundError) {
    return res.status(err.statusCode).render("not-found", {
      title: "Página no encontrada",
      message: err.message,
    });
  }

  if (err instanceof BadRequest) {
    return res.status(err.statusCode).render("error", {
      title: "Petición inválida",
      message: err.message,
    });
  }

  res.status(500).render("error", {
    title: "Error de servidor",
    message: err.message,
    layout: false,
  });
}
