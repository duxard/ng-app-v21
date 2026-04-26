# =============================================================================
# Stage 1 — BUILD
# Install all dependencies and compile the Angular app.
# =============================================================================
FROM node:22-alpine AS builder

WORKDIR /app

# Copy only the dependency manifests first (better layer caching).
# If package.json hasn't changed, Docker reuses the cached npm ci layer.
COPY package*.json ./
RUN npm ci

# Copy the rest of the source code and build.
COPY . .
RUN npm run build


# =============================================================================
# Stage 2 — RUN
# Start from a clean image and copy only the compiled output.
# The final image stays small — no TypeScript, no dev tooling.
# =============================================================================
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

# Copy the compiled app from the builder stage.
COPY --from=builder /app/dist ./dist

# Copy manifests and install only production dependencies.
COPY package*.json ./
RUN npm ci --omit=dev

EXPOSE 4000

CMD ["node", "dist/ng-app-v21/server/server.mjs"]