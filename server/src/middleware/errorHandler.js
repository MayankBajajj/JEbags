import { ZodError } from "zod";

export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err instanceof ZodError) {
    const first = err.issues[0];
    return res.status(400).json({ message: first?.message || "Invalid input" });
  }

  const status = err.status || 500;
  // Only an error a controller/service deliberately gave a status to (e.g.
  // a 400/502 with a message already written for users) gets that message
  // shown — anything genuinely unexpected (a thrown Error with no status,
  // which is most third-party/SDK failures like a rejected SMTP login)
  // gets a generic message instead of leaking internals to the client.
  const message = err.status ? err.message || "Something went wrong" : "Something went wrong. Please try again.";
  res.status(status).json({
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
}
