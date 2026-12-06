# Custom domain front door

Cloudflare Pages forwards requests to the application Worker through the APP service binding, preserving the original host, cookies, request body, and response. This allows the public www CNAME to remain managed at GoDaddy.

Deploy the application Worker first, then this Pages project. Validate application pages and authentication before switching DNS.
