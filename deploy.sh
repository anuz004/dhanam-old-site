#!/bin/bash

# Deploy script for Dhanam Investment and Finance website

echo "🚀 Starting deployment process..."

# Stop existing containers
echo "📦 Stopping existing containers..."
docker-compose down

# Build new images
echo "🔨 Building Docker images..."
docker-compose build --no-cache

# Start services
echo "⭐ Starting services..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 30

# Check if services are running
echo "✅ Checking service health..."
if docker-compose ps | grep -q "Up"; then
    echo "🎉 Deployment successful!"
    echo "🌐 Website is available at: http://localhost"
    echo "📊 To view logs: docker-compose logs -f"
    echo "🔧 To stop services: docker-compose down"
else
    echo "❌ Deployment failed. Check logs with: docker-compose logs"
    exit 1
fi