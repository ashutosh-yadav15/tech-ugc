import type { NextFunction, Request, Response } from "express";

interface HttpError extends Error {
  status?: number;
  type?: string;
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    ok: false,
    message: "The requested endpoint was not found.",
  });
}

export function errorHandler(
  err: HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err.type === "entity.too.large") {
    res.status(413).json({
      ok: false,
      message: "Request payload is too large. Please shorten your message.",
    });
    return;
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    res.status(400).json({
      ok: false,
      message: "Malformed JSON payload.",
    });
    return;
  }

  if (err.message === "CORS_ORIGIN_NOT_ALLOWED") {
    res.status(403).json({
      ok: false,
      message: "Origin not permitted by CORS policy.",
    });
    return;
  }

  console.error("[server] Unhandled error:", err.message);
  res.status(500).json({
    ok: false,
    message: "Something went wrong on our side. Please try again later.",
  });
}
