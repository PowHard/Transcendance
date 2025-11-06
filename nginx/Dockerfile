FROM nginx:1.27-alpine-slim

RUN apk add --no-cache openssl && \
	mkdir -p /etc/nginx/ssl && \
	openssl req -x509 -nodes -days 365 \
	-newkey rsa:2048 \
	-keyout /etc/nginx/ssl/self.key \
	-out /etc/nginx/ssl/self.crt \
	-subj "/CN=localhost"

COPY conf.d/ /etc/nginx/conf.d/
