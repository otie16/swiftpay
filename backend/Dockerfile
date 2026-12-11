
# Stage 1: Install production dependencies
FROM node:22-bookworm-slim AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

# Stage 2: Minimal production runtime
FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

COPY --from=dependencies --chown=65532:65532 /app/node_modules ./node_modules
COPY --chown=65532:65532 package.json ./
COPY --chown=65532:65532 src ./src

EXPOSE 8080

CMD ["src/server.js"]
