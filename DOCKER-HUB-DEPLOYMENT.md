# 🚀 Docker Hub Deployment Guide

Deploy your Dhanam Investment and Finance website using Docker Hub and DigitalOcean droplet.

## 📋 Prerequisites

- Docker Hub account
- DigitalOcean droplet (139.59.28.228)
- Domain name (optional, for SSL)

## 🎯 Deployment Workflow

```
Local Machine → Docker Hub → DigitalOcean Droplet
```

## 🔧 Step 1: Local Setup (Your Machine)

### 1. Update Configuration
Edit the following files with your actual values:

**build-and-push.sh:**
```bash
DOCKER_USERNAME="your-dockerhub-username"  # Replace with your Docker Hub username
```

**deploy-from-dockerhub.sh:**
```bash
DOCKER_USERNAME="your-dockerhub-username"  # Replace with your Docker Hub username
DOMAIN="your-domain.com"  # Replace with your actual domain (optional)
```

### 2. Make Scripts Executable
```bash
chmod +x build-and-push.sh
chmod +x deploy-from-dockerhub.sh
chmod +x setup-ssl.sh
```

### 3. Build and Push to Docker Hub
```bash
# Build and push latest version
./build-and-push.sh

# Or build and push with specific tag
./build-and-push.sh v1.0.0
```

## 🌐 Step 2: DigitalOcean Droplet Setup

### 1. Connect to Your Droplet
```bash
ssh root@139.59.28.228
```

### 2. Upload Deployment Script
```bash
# Option A: Copy script content manually
nano deploy-from-dockerhub.sh
# Paste the script content and save

# Option B: Download from GitHub (if you pushed to GitHub)
wget https://raw.githubusercontent.com/yourusername/your-repo/main/deploy-from-dockerhub.sh
```

### 3. Make Script Executable
```bash
chmod +x deploy-from-dockerhub.sh
```

### 4. Run Deployment
```bash
./deploy-from-dockerhub.sh
```

## 🔒 Step 3: SSL Setup (Optional)

If you have a domain name:

### 1. Point Domain to Server
Add an A record in your domain DNS:
```
Type: A
Name: @
Value: 139.59.28.228
TTL: 300
```

### 2. Wait for DNS Propagation
Check if your domain points to the server:
```bash
nslookup your-domain.com
```

### 3. Setup SSL
```bash
# Upload SSL script
nano setup-ssl.sh
# Paste the script content and save

chmod +x setup-ssl.sh
./setup-ssl.sh your-domain.com
```

## 📊 Managing Your Deployment

### View Application Logs
```bash
docker logs dhanam-finance -f
```

### Restart Application
```bash
docker restart dhanam-finance
```

### Update Application
1. Push new version from local machine:
   ```bash
   ./build-and-push.sh v1.1.0
   ```

2. Update on server:
   ```bash
   docker pull your-dockerhub-username/dhanam-finance-website:v1.1.0
   docker stop dhanam-finance
   docker rm dhanam-finance
   docker run -d --name dhanam-finance --restart unless-stopped -p 3000:3000 your-dockerhub-username/dhanam-finance-website:v1.1.0
   ```

### Monitor Resources
```bash
# Check container stats
docker stats dhanam-finance

# Check disk usage
df -h

# Check memory usage
free -h
```

## 🛠 Troubleshooting

### Container Won't Start
```bash
# Check logs
docker logs dhanam-finance

# Check if port is in use
netstat -tlnp | grep :3000

# Restart Docker service
systemctl restart docker
```

### Website Not Accessible
```bash
# Check if container is running
docker ps

# Check nginx status
systemctl status nginx

# Check firewall
ufw status

# Test local connection
curl http://localhost:3000
```

### SSL Issues
```bash
# Check SSL certificate
certbot certificates

# Test SSL
curl -I https://your-domain.com

# Renew SSL manually
certbot renew
```

## 📱 URLs After Deployment

- **Without Domain:** http://139.59.28.228
- **With Domain (HTTP):** http://your-domain.com  
- **With Domain (HTTPS):** https://your-domain.com

## 🔄 Quick Commands Reference

```bash
# Local (Build & Push)
./build-and-push.sh

# Server (Deploy)
./deploy-from-dockerhub.sh

# Server (SSL Setup)
./setup-ssl.sh your-domain.com

# Server (View logs)
docker logs dhanam-finance -f

# Server (Restart)
docker restart dhanam-finance
```

## 🎉 Success Checklist

- [ ] Docker Hub image pushed successfully
- [ ] DigitalOcean droplet accessible via SSH
- [ ] Deployment script executed without errors
- [ ] Website accessible via IP address
- [ ] Domain pointing to server (if using domain)
- [ ] SSL certificate obtained and configured (if using domain)
- [ ] Website accessible via HTTPS (if using SSL)

---

**Need help?** Check the logs with `docker logs dhanam-finance` and ensure all configurations are updated with your actual values.