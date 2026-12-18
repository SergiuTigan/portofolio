# Self-hosted portfolio (Coolify): Vite build + tiny Node server (deploy/server.mjs)
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# public, build-time keys for the browser SDKs (set as build variables in Coolify)
ARG VITE_DD_APPLICATION_ID
ARG VITE_DD_CLIENT_TOKEN
ARG VITE_DD_SITE=datadoghq.eu
ARG VITE_AMPLITUDE_API_KEY
ARG VITE_AMPLITUDE_SERVER_ZONE=EU
ARG SOURCE_COMMIT
ENV VITE_DD_APPLICATION_ID=$VITE_DD_APPLICATION_ID VITE_DD_CLIENT_TOKEN=$VITE_DD_CLIENT_TOKEN VITE_DD_SITE=$VITE_DD_SITE \
    VITE_AMPLITUDE_API_KEY=$VITE_AMPLITUDE_API_KEY VITE_AMPLITUDE_SERVER_ZONE=$VITE_AMPLITUDE_SERVER_ZONE VITE_APP_VERSION=$SOURCE_COMMIT
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ARG SOURCE_COMMIT
ENV NODE_ENV=production PORT=3000 APP_VERSION=$SOURCE_COMMIT
COPY --from=build /app/dist ./dist
COPY api ./api
COPY deploy ./deploy
COPY package.json ./
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "deploy/server.mjs"]
