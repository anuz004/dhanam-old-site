#!/bin/bash

# Complete Deployment Script for DigitalOcean
# Dhanam Investment and Finance Pvt. Ltd.

set -e

SERVER_IP="139.59.28.228"
PROJECT_DIR="/var/www/dhanam-finance"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_header() {
    echo -e "${BLUE}"
    echo "========================================"
    echo "🏢 DHANAM INVESTMENT & FINANCE PVT. LTD."
    echo "🚀 DigitalOcean Deployment Script"
    echo "📡 Server: $SERVER_IP"
    echo "========================================"
    echo -e "${NC}"
}

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

check_connection() {
    print_status "Checking server connectivity..."
    if ssh -o ConnectTimeout=10 -o BatchMode=yes root@$SERVER_IP 'echo "Connection successful"' > /dev/null 2>&1; then
        print_status "✅ Server connection successful"
        return 0
    else
        print_error "❌ Cannot connect to server. Please check:"
        print_error "   1. Server IP is correct: $SERVER_IP"
        print_error "   2. SSH key is set up or password is available"
        print_error "   3. Server is running and accessible"
        return 1
    fi
}

upload_files() {
    print_status "Uploading project files to server..."
    
    # Create exclude file for rsync
    cat > .rsync-exclude << EOF
node_modules/
.next/
.git/
*.log
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local
backup-*.tar.gz
EOF

    if rsync -avz --exclude-from=.rsync-exclude ./ root@$SERVER_IP:$PROJECT_DIR/; then
        print_status "✅ Files uploaded successfully"
        rm -f .rsync-exclude
        return 0
    else
        print_error "❌ File upload failed"
        rm -f .rsync-exclude
        return 1
    fi
}

deploy_application() {
    print_status "Deploying application on server..."
    
    ssh root@$SERVER_IP << EOF
        set -e
        
        echo "🔧 Setting up server environment..."
        
        # Update system
        apt update > /dev/null 2>&1
        
        # Install Docker if not present
        if ! command -v docker &> /dev/null; then
            echo "Installing Docker..."
            curl -fsSL https://get.docker.com -o get-docker.sh
            sh get-docker.sh > /dev/null 2>&1
            rm get-docker.sh
        fi
        
        # Install Docker Compose if not present
        if ! command -v docker-compose &> /dev/null; then
            echo "Installing Docker Compose..."
            curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-\$(uname -s)-\$(uname -m)" -o /usr/local/bin/docker-compose
            chmod +x /usr/local/bin/docker-compose
        fi
        
        # Setup firewall
        ufw allow ssh > /dev/null 2>&1 || true
        ufw allow 80/tcp > /dev/null 2>&1 || true
        ufw allow 443/tcp > /dev/null 2>&1 || true
        echo "y" | ufw enable > /dev/null 2>&1 || true
        
        # Navigate to project directory
        cd $PROJECT_DIR
        
        # Stop existing containers
        docker-compose down > /dev/null 2>&1 || true
        
        # Build and start containers
        echo "🔨 Building Docker images..."
        docker-compose build --no-cache
        
        echo "🚀 Starting services..."
        docker-compose up -d
        
        # Wait for services
        echo "⏳ Waiting for services to be ready..."
        sleep 15
        
        # Check if services are running
        if docker-compose ps | grep -q "Up"; then
            echo "✅ Deployment successful!"
            echo "🌐 Website available at: http://$SERVER_IP"
        else
            echo "❌ Deployment failed"
            docker-compose logs
            exit 1
        fi
EOF
}

check_deployment() {
    print_status "Verifying deployment..."
    
    if curl -sf http://$SERVER_IP > /dev/null 2>&1; then
        print_status "✅ Website is responding correctly"
        return 0
    else
        print_error "❌ Website is not responding"
        return 1
    fi
}

show_completion() {
    echo -e "${GREEN}"
    echo "=========================================="
    echo "🎉 DEPLOYMENT COMPLETED SUCCESSFULLY! 🎉"
    echo "=========================================="
    echo -e "${NC}"
    echo -e "${BLUE}Your Dhanam Investment & Finance website is now live!${NC}"
    echo ""
    echo -e "${GREEN}📱 Website URL:${NC} http://$SERVER_IP"
    echo ""
    echo -e "${YELLOW}🔒 Next Steps for SSL (Optional):${NC}"
    echo "1. Point your domain to: $SERVER_IP"
    echo "2. Run: ./ssl-setup.sh your-domain.com"
    echo ""
    echo -e "${BLUE}🛠 Management Commands:${NC}"
    echo "• View logs: ssh root@$SERVER_IP 'cd $PROJECT_DIR && docker-compose logs'"
    echo "• Restart: ssh root@$SERVER_IP 'cd $PROJECT_DIR && docker-compose restart'"
    echo "• Update: Re-run this script"
    echo ""
    echo -e "${GREEN}📞 Support: Check DIGITALOCEAN-DEPLOY.md for troubleshooting${NC}"
}

# Main execution
main() {
    print_header
    
    if ! check_connection; then
        exit 1
    fi
    
    if ! upload_files; then
        exit 1
    fi
    
    if ! deploy_application; then
        exit 1
    fi
    
    if ! check_deployment; then
        print_warning "Deployment completed but website verification failed"
        print_warning "This might be temporary. Please check manually: http://$SERVER_IP"
    fi
    
    show_completion
}

# Check if rsync is available
if ! command -v rsync &> /dev/null; then
    print_error "rsync is required for deployment. Please install it:"
    print_error "Ubuntu/Debian: sudo apt install rsync"
    print_error "macOS: brew install rsync"
    print_error "CentOS/RHEL: sudo yum install rsync"
    exit 1
fi

# Run main function
main "$@"