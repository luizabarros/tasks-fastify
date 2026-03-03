#!/bin/sh
set -e

echo "Running database migrations..."

if [ -d "prisma/migrations" ] && [ "$(ls -A prisma/migrations)" ]; then
  ./node_modules/.bin/prisma migrate deploy
else
  ./node_modules/.bin/prisma migrate dev --name init --skip-seed
fi

echo "Generating Prisma client..."
./node_modules/.bin/prisma generate

echo "Starting server..."
exec pnpm dev