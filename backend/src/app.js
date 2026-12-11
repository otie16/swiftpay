const express = require("express");
const helmet = require("helmet");

const app = express();
app.use(helmet());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => res.status(200).json({
  status: "healthy",
  service: "swiftpay-payment-api"
}));

app.get("/api/v1/payments", (_req, res) => res.status(200).json({
  message: "SwiftPay payment API is operational",
  payments: []
}));

app.post("/api/v1/payments", (req, res) => {
  const { amount, currency, reference } = req.body || {};
  if (
    typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0 ||
    typeof currency !== "string" || !/^[A-Za-z]{3}$/.test(currency) ||
    typeof reference !== "string" || !reference.trim()
  ) {
    return res.status(400).json({ error: "Invalid payment request" });
  }

  // Demo only: this endpoint does not move money or persist transactions.
  return res.status(202).json({
    message: "Payment request accepted for processing",
    payment: {
      amount,
      currency: currency.toUpperCase(),
      reference: reference.trim(),
      status: "PENDING"
    }
  });
});

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Malformed JSON request body" });
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
module.exports = app;
