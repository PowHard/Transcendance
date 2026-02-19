#!/bin/sh

vault server -config=config.hcl & # & is back ground

while true; do
    vault status > /dev/null 2>&1
    st=$?
    [ "$st" -eq 0 ] || [ "$st" -eq 2 ] && break
    sleep 1
done


# Security barrier creation
if [ -f /vault/data/init.json ]; then
    echo "Vault already initialized, skipping init"
elif ! vault operator init -format=json > /vault/data/init.json; then
    echo "Init failed"; exit 1
fi

# research key to Unseal vault
UNSEAL_KEY1=$(jq -r '.unseal_keys_b64[0]' /vault/data/init.json)
vault operator unseal ${UNSEAL_KEY1}
UNSEAL_KEY2=$(jq -r '.unseal_keys_b64[1]' /vault/data/init.json)
vault operator unseal ${UNSEAL_KEY2}
UNSEAL_KEY3=$(jq -r '.unseal_keys_b64[2]' /vault/data/init.json)
vault operator unseal ${UNSEAL_KEY3}

ROOT_TOKEN=$(jq -r '.root_token' /vault/data/init.json)
vault login ${ROOT_TOKEN}

# Take credential for each service
vault secrets enable -path=secret kv-v2 || true
# Stock the secrets
vault kv put secret/auth/jwt secret="$JWT_SECRET"
vault kv put secret/database/postgres user="$POSTGRES_USER" password="$POSTGRES_PASSWORD"
vault kv put secret/grafana secret="$GF_SERVER_ROOT_URL"

# Policy creation from hcl file
vault policy write user-service /policies/user-service.hcl
vault policy write game-service /policies/game-service.hcl 
vault policy write grafana /policies/grafana.hcl 
vault policy write api-gateway /policies/api-gateway.hcl 

vault auth enable approle

#Create a roleId (fixe)
vault write auth/approle/role/user-service \
	token_policies="user-service" \
	token_ttl=1h \
	token_max_ttl=4h 
vault write auth/approle/role/game-service \
	token_policies="game-service" \
	token_ttl=1h \
	token_max_ttl=4h 
vault write auth/approle/role/grafana \
	token_policies="grafana" \
	token_ttl=1h \
	token_max_ttl=4h 
vault write auth/approle/role/api-gateway \
	token_policies="api-gateway" \
	token_ttl=1h \
	token_max_ttl=4h 

#Get SecretId (can be regenerated)
# vault write -f auth/approle/role/user-service/secret-id
# vault write -f auth/approle/role/game-service/secret-id
# vault write -f auth/approle/role/grafana/secret-id
# vault write -f auth/approle/role/api-gateway/secret-id

mkdir -p /vault/data/credentials

ROLE_ID=$(vault read -format=json auth/approle/role/user-service/role-id \
  | jq -r '.data.role_id')
SECRET_ID=$(vault write -format=json -f auth/approle/role/user-service/secret-id \
  | jq -r '.data.secret_id')
echo "$ROLE_ID"  > /vault/data/credentials/user-service-role-id
echo "$SECRET_ID" > /vault/data/credentials/user-service-secret-id

ROLE_ID=$(vault read -format=json auth/approle/role/game-service/role-id \
  | jq -r '.data.role_id')
SECRET_ID=$(vault write -format=json -f auth/approle/role/game-service/secret-id \
  | jq -r '.data.secret_id')
echo "$ROLE_ID"  > /vault/data/credentials/game-service-role-id
echo "$SECRET_ID" > /vault/data/credentials/game-service-secret-id

ROLE_ID=$(vault read -format=json auth/approle/role/api-gateway/role-id \
  | jq -r '.data.role_id')
SECRET_ID=$(vault write -format=json -f auth/approle/role/api-gateway/secret-id \
  | jq -r '.data.secret_id')
echo "$ROLE_ID"  > /vault/data/credentials/api-gateway-role-id
echo "$SECRET_ID" > /vault/data/credentials/api-gateway-secret-id

ROLE_ID=$(vault read -format=json auth/approle/role/grafana/role-id \
  | jq -r '.data.role_id')
SECRET_ID=$(vault write -format=json -f auth/approle/role/grafana/secret-id \
  | jq -r '.data.secret_id')
echo "$ROLE_ID"  > /vault/data/credentials/grafana-role-id
echo "$SECRET_ID" > /vault/data/credentials/grafana-secret-id

echo "Vault is ready"

wait