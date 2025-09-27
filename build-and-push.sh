#!/bin/bash

# Build and Push Docker Image to Docker Hub
# Usage: ./build-and-push.sh [tag-version]

set -e

# Configuration
DOCKER_USERNAME="simdevs"  # Replace with your Docker Hub username
IMAGE_NAME="dhanam-finance-website"
TAG=${1:-latest}
FULL_IMAGE_NAME="$DOCKER_USERNAME/$IMAGE_NAME:$TAG"

echo "🚀 Building and pushing Docker image: $FULL_IMAGE_NAME"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Login to Docker Hub (you'll be prompted for credentials)
echo "🔐 Logging into Docker Hub..."
docker login

# Build the Docker image
echo "🔨 Building Docker image..."
docker build -t $FULL_IMAGE_NAME .

# Push to Docker Hub
echo "📤 Pushing image to Docker Hub..."
docker push $FULL_IMAGE_NAME

echo "✅ Successfully pushed $FULL_IMAGE_NAME to Docker Hub!"
echo ""
echo "📋 Next steps:"
echo "1. SSH into your DigitalOcean droplet: ssh root@139.59.28.228"
echo "2. Run the deployment script: ./deploy-from-dockerhub.sh"
echo "3. Or manually pull and run: docker run -d -p 80:80 $FULL_IMAGE_NAME"