FROM node:20-alpine AS base
RUN npm install -g pnpm
WORKDIR /app

FROM base AS dev
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --modules-dir /deps/node_modules
ENV NODE_PATH=/deps/node_modules
COPY . .
EXPOSE 3333
CMD ["pnpm", "dev"]

FROM base AS builder
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm db:generate
RUN pnpm build

FROM node:20-alpine AS prod
RUN npm install -g pnpm
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3333
CMD ["node", "dist/server.js"]