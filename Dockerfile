# syntax=docker/dockerfile:1

# ---------- Build stage ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first for better layer caching.
COPY package.json package-lock.json ./
RUN npm ci

# Build the static Astro site.
COPY . .
RUN npm run build

# ---------- Serve stage ----------
FROM nginx:alpine

# Default listen port; Railway injects $PORT at runtime and overrides this.
ENV PORT=8080

# nginx:alpine ships envsubst-based templating: files in
# /etc/nginx/templates/*.template are rendered to /etc/nginx/conf.d/
# on startup with $PORT substituted (Railway injects PORT).
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
