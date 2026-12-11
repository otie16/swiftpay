const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");

test("GET /health returns healthy status", async () => {
  const response = await request(app).get("/health");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, {
    status: "healthy",
    service: "swiftpay-payment-api"
  });
});

test("GET /api/v1/payments returns an empty demo collection", async () => {
  const response = await request(app).get("/api/v1/payments");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.payments, []);
});

test("POST /api/v1/payments rejects invalid requests", async () => {
  const response = await request(app).post("/api/v1/payments").send({ amount: -100 });
  assert.equal(response.status, 400);
});

test("POST /api/v1/payments accepts valid demo requests", async () => {
  const response = await request(app).post("/api/v1/payments").send({
    amount: 5000, currency: "NGN", reference: "SWP-001"
  });
  assert.equal(response.status, 202);
  assert.deepEqual(response.body.payment, {
    amount: 5000, currency: "NGN", reference: "SWP-001", status: "PENDING"
  });
});

test("unknown routes return 404", async () => {
  const response = await request(app).get("/does-not-exist");
  assert.equal(response.status, 404);
});
