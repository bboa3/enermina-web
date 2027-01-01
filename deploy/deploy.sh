#!/usr/bin/env bash
# Atualiza o site no servidor: git pull, build e pm2.
set -euo pipefail
cd "$(dirname "$0")/.."

git pull --ff-only
yarn install --frozen-lockfile
yarn build
pm2 startOrReload ecosystem.config.js
pm2 save
