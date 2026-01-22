#!/bin/bash

vault server -config=/vault/config.hcl & # & is back ground

while (!(vault status > /dev/null 2>&1));
do
	echo "Waiting for Vault..."
	sleep 1
done
echo "Vault is ready"

if [!(vault operator init -format=json > /vault/data/init.json)]; then
	echo "Vault key initialisation"
fi

# research key to Unseal vault
UNSEAL_KEY1=$(jq -r '.unseal_keys[0]' /vault/data/init.json)
vault operator unseal ${UNSEAL_KEY1}
UNSEAL_KEY2=$(jq -r '.unseal_keys[0]' /vault/data/init.json)
vault operator unseal ${UNSEAL_KEY2}
UNSEAL_KEY3=$(jq -r '.unseal_keys[0]' /vault/data/init.json)
vault operator unseal ${UNSEAL_KEY3}

ROOT_TOKEN=$(jq -r '.root_token' /vault/data/init.json)
vault login ${ROOT_TOKEN}

if (!(vault secret enable -path=secret kv-v2 )) then
	vault kv put secret/auth/jwt secret="$JWT_SECRET"
	vault kv put secret/database/posgres user="$POSTGRES_USER" password="$POSTGRES_PASSWORD"
	vault kv put secret/grafana = secret="$GF_SERVER_ROOT_URL"
fi

vault policy write user-service /policies/user-service.hcl
vault policy write game-service /policies/game-service.hcl
vault policy write grafana.hcl /policies/grafana.hcl.hcl
vault policy write api-gateway /policies/api-gateway.hcl

vault auth enable approle
