#!/bin/bash

# Setup SSL with Let's Encrypt on DigitalOcean Droplet
# Usage: ./setup-ssl.sh your-domain.com

set -e

DOMAIN=$1
CONTAINER_NAME="dhanam-finance"

if [ -z "$DOMAIN" ]; then
    echo "❌ Please provide a domain name"
    echo "Usage: ./setup-ssl.sh your-domain.com"
    exit 1
fi

echo "🔒 Setting up SSL for domain: $DOMAIN"

# Install certbot
echo "📦 Installing Certbot..."
apt update
apt install -y certbot python3-certbot-nginx

# Stop nginx temporarily
systemctl stop nginx

# Get SSL certificate
echo "🔑 Obtaining SSL certificate..."
certbot certonly --standalone -d $DOMAIN --email admin@$DOMAIN --agree-tos --non-interactive

# Create SSL nginx configuration
echo "⚙️ Creating SSL Nginx configuration..."
cat > /etc/nginx/sites-available/dhanam-finance << EOF
# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name $DOMAIN;
    return 301 https://\$server_name\$request_uri;
}

# HTTPS server
server {
    listen 443 ssl http2;
    server_name $DOMAIN;

    # SSL configuration
    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-SHA384;
    ssl_session_timeout 10m;
    ssl_session_cache shared:SSL:10m;
    ssl_session_tickets off;
    ssl_stapling on;
    ssl_stapling_verify on;

    # Security headers
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_read_timeout 86400;
    }
}
EOF

# Test nginx configuration
nginx -t

# Start nginx
systemctl start nginx

# Setup auto-renewal
echo "🔄 Setting up SSL auto-renewal..."
(crontab -l 2>/dev/null; echo "0 12 * * * /usr/bin/certbot renew --quiet && systemctl reload nginx") | crontab -

echo ""
echo "🎉 SSL setup completed successfully!"
echo ""
echo "✅ Your website is now available at:"
echo "   🔒 https://$DOMAIN"
echo "   🔓 http://$DOMAIN (redirects to HTTPS)"
echo ""
echo "🔄 SSL certificate will auto-renew every day at 12:00 PM"
echo ""
echo "🧪 Test your SSL configuration at:"
echo "   https://www.ssllabs.com/ssltest/analyze.html?d=$DOMAIN"