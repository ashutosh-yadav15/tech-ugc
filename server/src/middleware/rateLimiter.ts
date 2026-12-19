import rateLimit from "express-rate-limit";

export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    ok: false,
    message:
      "Too many enquiries sent from this connection. Please wait a few minutes or email talk.to.asy@gmail.com directly.",
  },
});
