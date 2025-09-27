# 🚀 Deployment Guide - Dhanam Investment and Finance

This guide will help you deploy the Dhanam Investment and Finance website using Docker and Nginx.

## 📋 Prerequisites

- Docker and Docker Compose installed
- Basic knowledge of Linux/Unix commands
- Domain name (for production with SSL)

## 🛠 Quick Start

### 1. Clone and Setup
```bash
git clone <your-repository>
cd open-react-template
```

### 2. Environment Configuration
```bash
cp .env.example .env.production
# Edit .env.production with your actual values
```

### 3. Deploy with One Command
```bash
./deploy.sh
```

Your website will be available at `http://localhost`

## 📦 Manual Deployment

### Build and Run
```bash
# Build the Docker image
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🔒 SSL/HTTPS Setup

### 1. Get SSL Certificates
```bash
# Using Let's Encrypt (recommended)
sudo apt install certbot
sudo certbot certonly --standalone -d your-domain.com
```

### 2. Copy Certificates
```bash
mkdir ssl
sudo cp /etc/letsencrypt/live/your-domain.com/fullchain.pem ssl/cert.pem
sudo cp /etc/letsencrypt/live/your-domain.com/privkey.pem ssl/key.pem
```

### 3. Use SSL Configuration
```bash
# Replace nginx.conf with SSL version
cp nginx-ssl.conf nginx.conf
# Update your-domain.com in the file
sed -i 's/your-domain.com/youractual-domain.com/g' nginx.conf
```

### 4. Update Docker Compose
Make sure your docker-compose.yml has the SSL volume mounted:
```yaml
volumes:
  - ./ssl:/etc/nginx/ssl:ro
```

## 🌐 Production Setup

### 1. Server Requirements
- Minimum 1GB RAM
- 10GB free disk space
- Ubuntu 20.04+ or similar Linux distro

### 2. Install Docker
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 3. Configure Firewall
```bash
# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### 4. Setup Auto-renewal for SSL (if using Let's Encrypt)
```bash
# Add to crontab
echo "0 12 * * * /usr/bin/certbot renew --quiet && docker-compose restart nginx" | sudo crontab -
```

## 📊 Monitoring and Maintenance

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f nextjs-app
docker-compose logs -f nginx
```

### Update Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and deploy
./deploy.sh
```

### Backup Data
```bash
# Backup application data
docker run --rm -v $(pwd):/backup ubuntu tar czf /backup/backup-$(date +%Y%m%d).tar.gz /app
```

## 🔧 Troubleshooting

### Common Issues

1. **Port 80/443 already in use**
   ```bash
   sudo netstat -tlnp | grep :80
   sudo kill -9 <PID>
   ```

2. **Permission issues with SSL certificates**
   ```bash
   sudo chown -R $USER:$USER ssl/
   chmod 600 ssl/*.pem
   ```

3. **Container won't start**
   ```bash
   docker-compose logs
   docker system prune -a  # Clean up
   ```

### Health Checks
- Application: `curl http://localhost/api/hello`
- Nginx: `curl http://localhost/health`

## 📱 Performance Optimization

### 1. Enable Nginx Caching (Optional)
Add to nginx.conf:
```nginx
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=STATIC:10m inactive=7d use_temp_path=off;
```

### 2. CDN Integration
Consider using a CDN like CloudFlare for better global performance.

### 3. Database Optimization
If using a database, ensure proper indexing and connection pooling.

## 🛡 Security Best Practices

1. **Regular Updates**: Keep Docker images updated
2. **Firewall**: Only open necessary ports
3. **SSL**: Always use HTTPS in production
4. **Secrets**: Never commit sensitive data to git
5. **Monitoring**: Set up log monitoring and alerts

## 📞 Support

For technical issues, check:
1. Application logs: `docker-compose logs nextjs-app`
2. Nginx logs: `docker-compose logs nginx`
3. System resources: `docker stats`

---

**🏢 Dhanam Investment and Finance Pvt. Ltd.**  
Professional NBFC Website Solution