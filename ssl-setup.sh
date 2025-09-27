#!/bin/bash

# SSL Setup Script for DigitalOcean Droplet
# Usage: ./ssl-setup.sh your-domain.com

set -e

DOMAIN="$1"
SERVER_IP="139.59.28.228"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

if [[ -z "$DOMAIN" ]]; then
    print_error "Usage: ./ssl-setup.sh your-domain.com"
    exit 1
fi

print_status "🔒 Setting up SSL for $DOMAIN..."

# Check if domain points to our server
print_status "Checking DNS configuration..."
DOMAIN_IP=$(dig +short $DOMAIN | tail -n1)
if [[ "$DOMAIN_IP" != "$SERVER_IP" ]]; then
    print_warning "Domain $DOMAIN resolves to $DOMAIN_IP but should point to $SERVER_IP"
    print_warning "Please update your DNS settings first."
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Install Certbot if not installed
if ! command -v certbot &> /dev/null; then
    print_status "Installing Certbot..."
    sudo apt update
    sudo apt install -y certbot
fi

# Stop nginx container temporarily
print_status "Stopping nginx temporarily..."
docker-compose stop nginx

# Get SSL certificate
print_status "Obtaining SSL certificate for $DOMAIN..."
sudo certbot certonly --standalone \
    --preferred-challenges http \
    --email admin@$DOMAIN \
    --agree-tos \
    --no-eff-email \
    -d $DOMAIN

# Create SSL directory and copy certificates
print_status "Setting up SSL certificates..."
mkdir -p ssl
sudo cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem ssl/cert.pem
sudo cp /etc/letsencrypt/live/$DOMAIN/privkey.pem ssl/key.pem
sudo chown -R $USER:$USER ssl/
chmod 600 ssl/*.pem

# Update nginx configuration with SSL
print_status "Updating nginx configuration..."
cp nginx.conf nginx.conf.backup
cp nginx-ssl.conf nginx.conf

# Replace domain placeholder in nginx config
sed -i "s/your-domain.com/$DOMAIN/g" nginx.conf

# Update docker-compose to include SSL volumes
if ! grep -q "/etc/nginx/ssl" docker-compose.yml; then
    print_status "Updating docker-compose.yml for SSL..."
    
    # Backup original docker-compose.yml
    cp docker-compose.yml docker-compose.yml.backup
    
    # Add SSL volume to nginx service
    sed -i '/- \.\/nginx\.conf:\/etc\/nginx\/nginx\.conf/a\      - ./ssl:/etc/nginx/ssl:ro' docker-compose.yml
    
    # Update ports to include 443
    sed -i 's/- "80:80"/- "80:80"\n      - "443:443"/' docker-compose.yml
fi

# Start nginx with SSL configuration
print_status "Starting nginx with SSL configuration..."
docker-compose up -d nginx

# Wait for nginx to start
sleep 5

# Test SSL certificate
print_status "Testing SSL configuration..."
if curl -sSf https://$DOMAIN > /dev/null 2>&1; then
    print_status "✅ SSL setup successful!"
    print_status "Your website is now available at: https://$DOMAIN"
else
    print_error "❌ SSL setup failed. Check nginx logs: docker-compose logs nginx"
    # Restore backup configuration
    mv nginx.conf.backup nginx.conf
    mv docker-compose.yml.backup docker-compose.yml
    docker-compose up -d nginx
    exit 1
fi

# Setup auto-renewal
print_status "Setting up SSL certificate auto-renewal..."
(crontab -l 2>/dev/null; echo "0 12 * * * /usr/bin/certbot renew --quiet && cd $(pwd) && docker-compose restart nginx") | crontab -

print_status "🎉 SSL setup completed successfully!"
print_status "Certificate will auto-renew. Your site is now secured with HTTPS!"

# Redirect HTTP to HTTPS
print_status "Setting up HTTP to HTTPS redirect..."
if ! grep -q "return 301 https" nginx.conf; then
    print_warning "Consider adding HTTP to HTTPS redirect in your nginx configuration."
fi

print_status "🔒 Your secure website is ready at: https://$DOMAIN"