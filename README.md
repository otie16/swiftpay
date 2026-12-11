# SwiftPay

A learning project for a production-style delivery path using GitHub Actions, Amazon ECR, ECS Fargate, RDS PostgreSQL, S3 and CloudFront.

## Current scope

This starter contains a demo Node.js/Express payment API and GitHub Actions CI.

The workflow runs tests, builds the Docker image and scans it with Trivy. It does **not** authenticate to AWS, push to ECR or deploy to ECS yet. We will add those stages after configuring GitHub OIDC and the AWS IAM role.

## Repository layout

```text
backend/
  src/app.js
  src/server.js
  tests/health.test.js
  Dockerfile
  .dockerignore
  package.json
.github/workflows/backend-ci.yml
```

## Run locally

Requirements: Node.js 22+ and npm.

```bash
cd backend
npm install
npm test
npm start
```

Health check: `curl http://localhost:8080/health`

Demo payment request:

```bash
curl -X POST http://localhost:8080/api/v1/payments \
  -H "Content-Type: application/json" \
  -d '{"amount":5000,"currency":"NGN","reference":"SWP-001"}'
```

## Build locally

From repository root:

```bash
docker build -t swiftpay-payment-api:local ./backend
docker run --rm -p 8080:8080 swiftpay-payment-api:local
```

## Important payment-safety note

The payment endpoint is for demonstration only. It does not process real payments, persist transactions, implement idempotency, authenticate callers or integrate with a payment provider. Do not use it for real financial transactions.

## Next milestones

- Configure GitHub OIDC federation with AWS IAM.
- Push immutable, commit-SHA-tagged images to the existing private ECR repository.
- Create ECS Fargate task definition and service in private subnets.
- Configure ALB health checks and deployment rollback.
- Add RDS-backed persistence, secrets management, logging and alarms.
- Build React frontend and deploy it to S3 + CloudFront.
# swiftpay
