#!/bin/sh
set -e

echo "Running database migrations..."

if [ -d "prisma/migrations" ] && [ "$(ls -A prisma/migrations)" ]; then
  npx prisma migrate deploy
else
  npx prisma migrate dev --name init --skip-seed
fi

echo "Starting server..."
exec pnpm dev