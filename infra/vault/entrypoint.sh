#!/bin/bash

vault server -config=/vault/config.hcl & # & is back ground

while (!(vault status > /dev/null 2>&1));
do
	echo "Waiting for Vault..."
	sleep 1
done
echo "Vault is ready

if [!(vault operator init)]; then
	echo "Vault key initialisation"
