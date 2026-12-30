# Development image for the Staglaberget String Band site.
# Vite 8 / TanStack Start need Node >= 22.12.
FROM node:22-bookworm-slim

# Run as the unprivileged "node" user (uid 1000) so files created in the
# bind-mounted source tree (dist/, src/routeTree.gen.ts, ...) are owned by
# your host user rather than root.
RUN mkdir -p /app/node_modules && chown -R node:node /app
USER node
WORKDIR /app

# Install dependencies first so they are cached between source changes.
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .

# 3000 = Vite dev server, 42069 = TanStack devtools event bus
EXPOSE 3000 42069

CMD ["npm", "run", "dev"]
