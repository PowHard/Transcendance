#!/bin/sh

ROLE_ID=$(cat /vault/credentials/game-service-role-id)
SECRET_ID=$(cat /vault/credentials/game-service-secret-id)

# Auth AppRole → token client
TOKEN=$(curl -sf -X POST "${VAULT_ADDR}/v1/auth/approle/login" \
  -H "Content-Type: application/json" \
  -d "{\"role_id\":\"${ROLE_ID}\",\"secret_id\":\"${SECRET_ID}\"}" \
  | jq -r '.auth.client_token')

# Fetch JWT
export JWT_SECRET=$(curl -sf -H "X-Vault-Token: ${TOKEN}" \
  "${VAULT_ADDR}/v1/secret/data/auth/jwt" | jq -r '.data.data.secret')

# Fetch DB credentials
DB=$(curl -sf -H "X-Vault-Token: ${TOKEN}" \
  "${VAULT_ADDR}/v1/secret/data/database/postgres")
export POSTGRES_USER=$(echo "$DB" | jq -r '.data.data.user')
export POSTGRES_PASSWORD=$(echo "$DB" | jq -r '.data.data.password')

exec "$@"