#!/bin/bash

# Simple deployment script for DigitalOcean droplet
# Just copy this script to your server and run it

set -e

echo "🚀 Deploying Dhanam Finance Website"
echo "📍 Server: 139.59.28.228"
echo "📦 Image: simdevs/dhanam-finance-website:latest"

# Update system and install Docker
echo "📦 Installing Docker..."
apt update
apt install -y docker.io
systemctl start docker
systemctl enable docker

# Stop any existing container
echo "🛑 Stopping existing containers..."
docker stop dhanam-finance 2>/dev/null || true
docker rm dhanam-finance 2>/dev/null || true

# Pull and run the container
echo "📥 Pulling latest image..."
docker pull simdevs/dhanam-finance-website:latest

echo "🏃 Starting application..."
docker run -d \
    --name dhanam-finance \
    --restart unless-stopped \
    -p 3000:3000 \
    simdevs/dhanam-finance-website:latest

# Install and setup nginx
echo "🌐 Setting up Nginx..."
apt install -y nginx

# Create nginx config
cat > /etc/nginx/sites-available/default << 'EOF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    
    server_name _;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }
}
EOF

# Test and start nginx
nginx -t
systemctl restart nginx

# Setup firewall
echo "🔒 Setting up firewall..."
ufw --force enable
ufw allow ssh
ufw allow 'Nginx Full'

echo ""
echo "🎉 Deployment completed!"
echo ""
echo "✅ Your website is now available at:"
echo "   🌐 http://139.59.28.228"
echo ""
echo "📊 Check status:"
echo "   docker logs dhanam-finance"
echo "   docker ps"
echo ""
echo "🔒 To setup SSL (if you have a domain):"
echo "   1. Point your domain A record to 139.59.28.228"
echo "   2. Install certbot and get SSL certificate"
echo "   3. Update nginx configuration for HTTPS"