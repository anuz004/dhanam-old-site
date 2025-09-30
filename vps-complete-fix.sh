#!/bin/bash

# Complete VPS Fix Script for Dhanam Finance SSL Setup
# Copy this entire script and run it on your VPS

set -e

echo "🚀 Complete Dhanam Finance VPS Setup & SSL Fix"
echo "================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Configuration
DOMAIN="dhanamfinance.com"
CONTAINER_NAME="dhanam-finance"
IMAGE_NAME="simdevs/dhanam-finance-website:latest"

print_status "Starting complete setup for $DOMAIN..."

# Step 1: Update system and install dependencies
print_status "Updating system packages..."
apt update -y

# Step 2: Install Docker if not present
if ! command -v docker &> /dev/null; then
    print_status "Installing Docker..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    rm get-docker.sh
    print_success "Docker installed successfully"
else
    print_success "Docker is already installed"
fi

# Step 3: Install Nginx if not present
if ! command -v nginx &> /dev/null; then
    print_status "Installing Nginx..."
    apt install -y nginx
    print_success "Nginx installed successfully"
else
    print_success "Nginx is already installed"
fi

# Step 4: Install Certbot if not present
if ! command -v certbot &> /dev/null; then
    print_status "Installing Certbot..."
    apt install -y certbot python3-certbot-nginx
    print_success "Certbot installed successfully"
else
    print_success "Certbot is already installed"
fi

# Step 5: Stop existing services
print_status "Stopping existing services..."
systemctl stop nginx 2>/dev/null || true
docker stop $CONTAINER_NAME 2>/dev/null || true
docker rm $CONTAINER_NAME 2>/dev/null || true

# Step 6: Configure firewall
print_status "Configuring firewall..."
ufw --force enable
ufw allow ssh
ufw allow 'Nginx Full'
ufw allow 80/tcp
ufw allow 443/tcp
print_success "Firewall configured"

# Step 7: Pull and run Docker container
print_status "Setting up Docker container..."
docker pull $IMAGE_NAME
docker run -d \
    --name $CONTAINER_NAME \
    --restart unless-stopped \
    -p 3000:3000 \
    $IMAGE_NAME

# Wait for container to start
print_status "Waiting for container to start..."
sleep 10

# Check if container is running
if docker ps | grep -q $CONTAINER_NAME; then
    print_success "Docker container is running"
else
    print_error "Docker container failed to start"
    docker logs $CONTAINER_NAME
    exit 1
fi

# Step 8: Test if app is responding locally
print_status "Testing application locally..."
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    print_success "Application is responding on port 3000"
else
    print_warning "Application might not be ready yet"
fi

# Step 9: Create Nginx configuration
print_status "Creating Nginx configuration..."
cat > /etc/nginx/sites-available/$CONTAINER_NAME << 'EOF'
# HTTP - Redirect to HTTPS
server {
    listen 80;
    server_name dhanamfinance.com ;
    
    # Redirect all HTTP requests to HTTPS
    return 301 https://$server_name$request_uri;
}

# HTTPS
server {
    listen 443 ssl http2;
    server_name dhanamfinance.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/dhanamfinance.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/dhanamfinance.com/privkey.pem;
    
    # SSL Settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384;
    ssl_session_timeout 1d;
    ssl_session_cache shared:MozTLS:10m;
    ssl_session_tickets off;
    
    # OCSP stapling
    ssl_stapling on;
    ssl_stapling_verify on;

    # Security Headers
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: https:; img-src 'self' data: https:; font-src 'self' data: https:;" always;

    # Gzip Compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types
        application/atom+xml
        application/geo+json
        application/javascript
        application/x-javascript
        application/json
        application/ld+json
        application/manifest+json
        application/rdf+xml
        application/rss+xml
        application/xhtml+xml
        application/xml
        font/eot
        font/otf
        font/ttf
        image/svg+xml
        text/css
        text/javascript
        text/plain
        text/xml;

    # Proxy Configuration
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Port $server_port;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
        proxy_connect_timeout 60;
        proxy_send_timeout 60;
    }

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Favicon
    location = /favicon.ico {
        proxy_pass http://localhost:3000;
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    # Robots.txt
    location = /robots.txt {
        proxy_pass http://localhost:3000;
        access_log off;
    }
}
EOF

# Step 10: Enable the site
print_status "Enabling Nginx site..."
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/$CONTAINER_NAME /etc/nginx/sites-enabled/

# Step 11: Test Nginx configuration
print_status "Testing Nginx configuration..."
if nginx -t; then
    print_success "Nginx configuration is valid"
else
    print_error "Nginx configuration has errors"
    exit 1
fi

# Step 12: Get SSL Certificate
print_status "Obtaining SSL certificate for $DOMAIN..."
if certbot certonly --standalone -d $DOMAIN --email admin@$DOMAIN --agree-tos --non-interactive; then
    print_success "SSL certificate obtained successfully"
else
    print_error "Failed to obtain SSL certificate"
    print_warning "Make sure $DOMAIN points to this server's IP address"
    exit 1
fi

# Step 13: Start Nginx
print_status "Starting Nginx..."
systemctl start nginx
systemctl enable nginx

# Step 14: Setup SSL auto-renewal
print_status "Setting up SSL auto-renewal..."
(crontab -l 2>/dev/null; echo "0 12 * * * /usr/bin/certbot renew --quiet && systemctl reload nginx") | crontab -
print_success "SSL auto-renewal configured"

# Step 15: Final checks
print_status "Performing final checks..."

# Check if Docker container is still running
if docker ps | grep -q $CONTAINER_NAME; then
    print_success "✅ Docker container is running"
else
    print_error "❌ Docker container is not running"
fi

# Check if Nginx is running
if systemctl is-active --quiet nginx; then
    print_success "✅ Nginx is running"
else
    print_error "❌ Nginx is not running"
fi

# Check if SSL certificate exists
if [ -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    print_success "✅ SSL certificate is installed"
else
    print_error "❌ SSL certificate not found"
fi

# Test local connection
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    print_success "✅ Application responds on port 3000"
else
    print_warning "⚠️ Application may not be ready on port 3000"
fi

echo ""
echo "🎉 ============================================="
echo "🎉 DEPLOYMENT COMPLETED SUCCESSFULLY!"
echo "🎉 ============================================="
echo ""
echo "📋 Your website is now available at:"
echo "   🔒 https://$DOMAIN"
echo "   🔓 http://$DOMAIN (redirects to HTTPS)"
echo ""
echo "📊 Service Status:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
echo ""
echo "🔧 Useful commands:"
echo "   📋 View app logs: docker logs $CONTAINER_NAME"
echo "   🔄 Restart app: docker restart $CONTAINER_NAME"
echo "   🌐 Nginx status: systemctl status nginx"
echo "   🔒 SSL status: certbot certificates"
echo ""
echo "🧪 Test your SSL grade at:"
echo "   https://www.ssllabs.com/ssltest/analyze.html?d=$DOMAIN"
echo ""
print_success "Setup complete! Your Dhanam Finance website is now live with SSL!"