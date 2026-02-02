# ============================================================
# Multi-Stage Dockerfile for Angular Application
# ============================================================
# 
# WHY MULTI-STAGE BUILD?
# - Reduces final image size (by 80-90%)
# - Separates build environment from runtime
# - More secure (no build tools in production)
# - Only includes compiled assets and nginx
#
# STAGES:
# 1. Build: Install deps and build Angular app
# 2. Production: Serve with nginx
# ============================================================

# ============================================================
# Stage 1: Build Angular Application
# ============================================================
FROM node:22-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
# Doing this first leverages Docker layer caching
# If package.json hasn't changed, npm install is cached
COPY package*.json ./

# Install dependencies
# --legacy-peer-deps: Handles peer dependency conflicts
# npm ci: Clean install (faster and more reliable than npm install)
RUN npm ci --legacy-peer-deps

# Copy source code
COPY . .

# Build Angular app for production
# --configuration production: Optimizations (minification, tree-shaking, AOT)
# Output goes to dist/frontend/browser directory
RUN npm run build

# ============================================================
# Stage 2: Serve with Nginx
# ============================================================
FROM nginx:alpine

# Remove default nginx website
RUN rm -rf /usr/share/nginx/html/*

# Copy built Angular app from build stage
# dist/frontend/browser contains the compiled Angular app
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

# Copy custom nginx configuration
# This handles:
# - SPA routing (all routes go to index.html)
# - API proxy to backend
# - Gzip compression
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start nginx
# daemon off: Keeps nginx in foreground (required for Docker)
CMD ["nginx", "-g", "daemon off;"]



