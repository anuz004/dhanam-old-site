#!/bin/bash

# Production Deployment Script for DigitalOcean Droplet
# Server IP: 139.59.28.228

set -e

echo "🚀 Starting deployment to DigitalOcean droplet..."

SERVER_IP="139.59.28.228"
DOMAIN="${DOMAIN:-$SERVER_IP}"  # Use IP if no domain is set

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

# Check if we're running on the server or locally
if [[ $(hostname -I | grep -o "$SERVER_IP") ]]; then
    print_status "Running deployment on server..."
    
    # Update system packages
    print_status "Updating system packages..."
    sudo apt update && sudo apt upgrade -y
    
    # Install Docker if not installed
    if ! command -v docker &> /dev/null; then
        print_status "Installing Docker..."
        curl -fsSL https://get.docker.com -o get-docker.sh
        sudo sh get-docker.sh
        sudo usermod -aG docker $USER
    fi
    
    # Install Docker Compose if not installed
    if ! command -v docker-compose &> /dev/null; then
        print_status "Installing Docker Compose..."
        sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
    fi
    
    # Configure firewall
    print_status "Configuring firewall..."
    sudo ufw allow ssh
    sudo ufw allow 80/tcp
    sudo ufw allow 443/tcp
    sudo ufw --force enable
    
    # Stop any existing containers
    print_status "Stopping existing containers..."
    docker-compose down 2>/dev/null || true
    
    # Build and start containers
    print_status "Building and starting containers..."
    docker-compose build --no-cache
    docker-compose up -d
    
    # Wait for services to be ready
    print_status "Waiting for services to be ready..."
    sleep 10
    
    # Check if services are running
    if docker-compose ps | grep -q "Up"; then
        print_status "✅ Deployment successful!"
        print_status "Website is available at: http://$SERVER_IP"
        
        # Check if domain is set for SSL setup
        if [[ "$DOMAIN" != "$SERVER_IP" ]]; then
            print_warning "To enable SSL, run: ./ssl-setup.sh $DOMAIN"
        else
            print_warning "To enable SSL, first point your domain to $SERVER_IP, then run: ./ssl-setup.sh your-domain.com"
        fi
    else
        print_error "❌ Deployment failed. Check logs with: docker-compose logs"
        exit 1
    fi
    
else
    print_status "This script should be run on the server. Uploading files..."
    
    # Check if rsync is available
    if ! command -v rsync &> /dev/null; then
        print_error "rsync is required for deployment. Please install it."
        exit 1
    fi
    
    # Upload files to server
    print_status "Uploading files to server..."
    rsync -avz --exclude 'node_modules' --exclude '.next' --exclude '.git' \
          ./ root@$SERVER_IP:/var/www/dhanam-finance/
    
    # Connect to server and run deployment
    print_status "Connecting to server to run deployment..."
    ssh root@$SERVER_IP "cd /var/www/dhanam-finance && ./production-deploy.sh"
fi

print_status "🎉 Deployment completed successfully!"