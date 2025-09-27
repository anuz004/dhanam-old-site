#!/bin/bash

# Quick Update Script - Deploy new version to production
# Usage: ./update.sh [version-tag]

set -e

VERSION=${1:-latest}
DOCKER_USERNAME="simdevs"  # Replace with your Docker Hub username
IMAGE_NAME="dhanam-finance-website"
SERVER_IP="139.59.28.228"

echo "🚀 Quick Update Deployment"
echo "📦 Building version: $VERSION"
echo "🎯 Target server: $SERVER_IP"

# Step 1: Build and push locally
echo "📦 Building and pushing to Docker Hub..."
./build-and-push.sh $VERSION

# Step 2: Update on server via SSH
echo "🌐 Updating on production server..."
ssh root@$SERVER_IP << EOF
    echo "📥 Pulling latest image..."
    docker pull $DOCKER_USERNAME/$IMAGE_NAME:$VERSION
    
    echo "🔄 Updating container..."
    docker stop dhanam-finance || true
    docker rm dhanam-finance || true
    
    docker run -d \
        --name dhanam-finance \
        --restart unless-stopped \
        -p 3000:3000 \
        $DOCKER_USERNAME/$IMAGE_NAME:$VERSION
    
    echo "⏳ Waiting for application to start..."
    sleep 10
    
    if docker ps | grep -q dhanam-finance; then
        echo "✅ Update completed successfully!"
        echo "📊 Container status:"
        docker ps | grep dhanam-finance
    else
        echo "❌ Update failed. Checking logs:"
        docker logs dhanam-finance
        exit 1
    fi
EOF

echo ""
echo "🎉 Production update completed!"
echo "🌐 Your website is live at: http://$SERVER_IP"