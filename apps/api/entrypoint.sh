#!/bin/sh
set -e

echo "Running database migrations..."

if [ -d "prisma/migrations" ] && [ "$(ls -A prisma/migrations)" ]; then
  ./node_modules/.bin/prisma migrate deploy
else
  ./node_modules/.bin/prisma migrate dev --name init --skip-seed
fi

echo "Starting server..."
exec pnpm dev