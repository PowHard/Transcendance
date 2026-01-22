FROM hashicorp/vault:1.15

#Extract token in init.json file (more readable with this command)
RUN apk add --no-cache jq

COPY init-vault.sh /init/vault.sh
COPY policies /policies

RUN chmod +x /init-vault.sh

Entrypoint["/init-vault.sh"]