# bloc (like object)
storage "file" {
	path = "/vault/data"
}

#nested bloc
listener "tcp" {
	address = "0.0.0.0:8200"
	tls_disable = true

	telemetry { # access to metric data
		unauthenticated_metrics_access = true # access without vault command
	}
}

api_addr = "http://vault:8200"
ui = true # active web interface