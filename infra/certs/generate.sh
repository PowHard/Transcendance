#!/usr/bin/env sh
set -eu

CERT_DIR="/certs"
KEY="${CERT_DIR}/server.key"
CRT="${CERT_DIR}/server.crt"

mkdir -p "$CERT_DIR"

if [ -f "${KEY}" ] && [ -f "${CRT}" ]; then
    echo "Certs already exist in ${CERT_DIR}"
    exit 0
fi

echo "Generating self-signed TLS certs with OpenSSL..."

openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout "${KEY}" \
    -out "${CRT}" \
    -subj "/C=FR/ST=42/L=Intra/O=ft_transcendence/OU=dev/CN=localhost" \

chmod 644 "${KEY}" "${CRT}"

echo "Generated:"
echo " - ${CRT}"
echo " - ${KEY}"