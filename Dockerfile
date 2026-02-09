# Multi-stage build for smaller image size and better caching
FROM node:20-alpine AS base

# Install Chromium dependencies in base for use in all stages
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont \
    ttf-liberation \
    font-noto-cjk \
    && rm -rf /var/cache/apk/*

# Install dependencies only when needed
FROM base AS dependencies

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install pnpm if not already installed
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build stage
FROM dependencies AS build

# Copy source code
COPY . .

# Build the application
RUN pnpm run build

# Production stage
FROM base AS runner

# Tell Puppeteer to use installed Chromium
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Increase memory limit for Node.js and shared memory for Chromium
ENV NODE_OPTIONS="--max-old-space-size=1024"

# Set proper permissions for Chromium to run as non-root user
RUN chromium-browser --version && \
    rm -rf /tmp/.X*-lock /tmp/.X11-unix

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 -G nodejs

WORKDIR /app

# Copy necessary files
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/.env.development ./.env.development

# Create directories for uploads with proper permissions
RUN mkdir -p uploads/pdf uploads logs

# Change ownership of directories to nodejs user (as root)
RUN chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 8080

# Start the application
CMD ["npm", "run", "start:dev"]

