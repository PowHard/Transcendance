FROM hashicorp/vault:1.15

#Extract token in init.json file (more readable with this command)
RUN apk add --no-cache jq

COPY initVault.sh /initVault.sh
COPY policies /policies
COPY config.hcl /config.hcl

RUN chmod +x /initVault.sh

ENTRYPOINT ["/initVault.sh"]