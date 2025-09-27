#!/bin/bash

# Deploy from Docker Hub on DigitalOcean Droplet
# Run this script on your DigitalOcean droplet

set -e

# Configuration - UPDATE THESE VALUES
DOCKER_USERNAME="simdevs"  # Replace with your Docker Hub username
IMAGE_NAME="dhanam-finance-website"
TAG="latest"
DOMAIN="your-domain.com"  # Replace with your actual domain
CONTAINER_NAME="dhanam-finance"
NGINX_CONTAINER="dhanam-nginx"

FULL_IMAGE_NAME="$DOCKER_USERNAME/$IMAGE_NAME:$TAG"

echo "🚀 Deploying Dhanam Finance Website from Docker Hub"
echo "📦 Image: $FULL_IMAGE_NAME"
echo "🌐 Domain: $DOMAIN"
echo "📍 Server IP: 139.59.28.228"

# Update system
echo "📝 Updating system packages..."
apt update && apt upgrade -y

# Install Docker if not installed
if ! command -v docker &> /dev/null; then
    echo "🐳 Installing Docker..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    rm get-docker.sh
fi

# Install Docker Compose if not installed
if ! command -v docker-compose &> /dev/null; then
    echo "🐙 Installing Docker Compose..."
    curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose
fi

# Stop existing containers if running
echo "🛑 Stopping existing containers..."
docker stop $CONTAINER_NAME $NGINX_CONTAINER 2>/dev/null || true
docker rm $CONTAINER_NAME $NGINX_CONTAINER 2>/dev/null || true

# Pull latest image from Docker Hub
echo "📥 Pulling latest image from Docker Hub..."
docker pull $FULL_IMAGE_NAME

# Create nginx configuration
echo "⚙️ Creating Nginx configuration..."
mkdir -p /etc/nginx/sites-available
cat > /etc/nginx/sites-available/dhanam-finance << EOF
server {
    listen 80;
    server_name $DOMAIN 139.59.28.228;

    # Security headers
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

# Run the container
echo "🏃 Starting the application container..."
docker run -d \
    --name $CONTAINER_NAME \
    --restart unless-stopped \
    -p 3000:3000 \
    $FULL_IMAGE_NAME

# Install and configure Nginx
echo "🌐 Setting up Nginx..."
if ! command -v nginx &> /dev/null; then
    apt install -y nginx
fi

# Enable the site
ln -sf /etc/nginx/sites-available/dhanam-finance /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test nginx configuration
nginx -t

# Start/restart nginx
systemctl enable nginx
systemctl restart nginx

# Setup UFW firewall
echo "🔒 Configuring firewall..."
ufw --force enable
ufw allow ssh
ufw allow 'Nginx Full'

# Wait for container to be healthy
echo "⏳ Waiting for application to start..."
sleep 10

# Check if everything is running
if docker ps | grep -q $CONTAINER_NAME; then
    echo "✅ Container is running!"
else
    echo "❌ Container failed to start. Checking logs:"
    docker logs $CONTAINER_NAME
    exit 1
fi

# Test the application
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Application is responding!"
else
    echo "⚠️ Application might not be ready yet. Check logs with: docker logs $CONTAINER_NAME"
fi

echo ""
echo "🎉 Deployment completed successfully!"
echo ""
echo "📋 Your website is now available at:"
echo "   🌐 http://139.59.28.228"
if [ "$DOMAIN" != "your-domain.com" ]; then
    echo "   🌐 http://$DOMAIN"
fi
echo ""
echo "🔒 To enable SSL/HTTPS:"
echo "   1. Point your domain to this server (139.59.28.228)"
echo "   2. Run: ./setup-ssl.sh $DOMAIN"
echo ""
echo "📊 Useful commands:"
echo "   📋 View logs: docker logs $CONTAINER_NAME"
echo "   🔄 Restart: docker restart $CONTAINER_NAME"
echo "   🛑 Stop: docker stop $CONTAINER_NAME"
echo "   📈 Stats: docker stats $CONTAINER_NAME"