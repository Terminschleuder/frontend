# Multi-stage build for the terminschleuder frontend.
#
# The app is a static SPA; the API URL defaults to `window.location.origin`
# (same-origin behind Caddy) and remains configurable in Settings, so one build
# runs anywhere — no rebuild needed to retarget testing vs. production.
# Runtime is the unprivileged nginx image (runs as non-root, listens on 8080,
# no privileged port binding).

# --- build stage -----------------------------------------------------------
FROM node:26-alpine AS build
WORKDIR /app

# Install deps first for better layer caching.
COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build

# --- runtime stage ---------------------------------------------------------
FROM nginxinc/nginx-unprivileged:alpine AS runtime

# Apply Alpine security updates (e.g. brotli-libs CVE fixes) before dropping
# back to the unprivileged nginx user.
USER root
RUN apk upgrade --no-cache
USER nginx

# Static assets. The unprivileged image serves from the same root as nginx.
COPY --from=build /app/dist /usr/share/nginx/html

# nginx config (SPA fallback, gzip, hashed-asset caching). Listens on 8080.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# OCI image metadata. CI (docker/metadata-action) appends source/revision/version.
LABEL org.opencontainers.image.title="terminschleuder-frontend" \
      org.opencontainers.image.description="Official React web frontend for the terminschleuder events platform" \
      org.opencontainers.image.licenses="Apache-2.0" \
      org.opencontainers.image.base.name="docker.io/nginxinc/nginx-unprivileged:alpine"

EXPOSE 8080

# Optional: uncomment to proxy /api/ to a backend if deploying without Caddy
# (in the standard deployment stack, Caddy routes /api/* to the backend).
# ENV BACKEND_HOST=http://backend:8000

CMD ["nginx", "-g", "daemon off;"]