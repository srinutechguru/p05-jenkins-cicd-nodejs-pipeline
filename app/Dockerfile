FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

FROM node:20-alpine
LABEL maintainer="srinutechguru@gmail.com"
LABEL org.opencontainers.image.source="https://github.com/srinutechguru/p05-jenkins-cicd-nodejs-pipeline"

RUN addgroup -S stggroup && adduser -S stguser -G stggroup
WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY server.js package.json ./
RUN chown -R stguser:stggroup /app

USER stguser
EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=3s \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "server.js"]


### Note: Multi-stage build keeps the final image small (--omit=dev), runs as non-root user stguser for container security compliance, and defines a built-in HEALTHCHECK against /health.
