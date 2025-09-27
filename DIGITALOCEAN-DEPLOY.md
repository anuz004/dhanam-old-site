# 🌊 DigitalOcean Deployment Guide
**Dhanam Investment and Finance Pvt. Ltd.**

Server IP: `139.59.28.228`

## 🚀 Quick Deployment

### Step 1: Connect to Your Droplet
```bash
ssh root@139.59.28.228
```

### Step 2: Create Project Directory
```bash
mkdir -p /var/www/dhanam-finance
cd /var/www/dhanam-finance
```

### Step 3: Upload Your Project
**From your local machine:**
```bash
# Make sure you're in the project directory
cd /path/to/open-react-template

# Upload files to server (replace with your actual path)
rsync -avz --exclude 'node_modules' --exclude '.next' --exclude '.git' \
      ./ root@139.59.28.228:/var/www/dhanam-finance/
```

### Step 4: Deploy on Server
**On your DigitalOcean droplet:**
```bash
cd /var/www/dhanam-finance
chmod +x production-deploy.sh
./production-deploy.sh
```

Your website will be available at: `http://139.59.28.228`

## 🔒 SSL Setup (Recommended)

### If you have a domain name:

1. **Point your domain to the server:**
   - Go to your domain registrar (GoDaddy, Namecheap, etc.)
   - Create an A record: `your-domain.com` → `139.59.28.228`
   - Create a CNAME record: `www.your-domain.com` → `your-domain.com`

2. **Wait for DNS propagation (5-30 minutes):**
   ```bash
   # Check if DNS is ready
   dig +short your-domain.com
   # Should return: 139.59.28.228
   ```

3. **Setup SSL:**
   ```bash
   chmod +x ssl-setup.sh
   ./ssl-setup.sh your-domain.com
   ```

Your secure website will be available at: `https://your-domain.com`

## 📋 Server Requirements Met ✅

Your DigitalOcean droplet should have:
- ✅ Ubuntu 20.04+ or similar
- ✅ Minimum 1GB RAM
- ✅ 25GB+ disk space
- ✅ Public IP: 139.59.28.228

## 🛠 Manual Step-by-Step Setup

### 1. Initial Server Setup
```bash
# Connect to server
ssh root@139.59.28.228

# Update system
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Setup firewall
ufw allow ssh
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
```

### 2. Deploy Application
```bash
# Create project directory
mkdir -p /var/www/dhanam-finance
cd /var/www/dhanam-finance

# Upload your project files here
# Then:
docker-compose build
docker-compose up -d
```

## 🔧 Management Commands

### View Application Status
```bash
cd /var/www/dhanam-finance

# Check running containers
docker-compose ps

# View logs
docker-compose logs -f

# Restart services
docker-compose restart
```

### Update Application
```bash
# Upload new files, then:
docker-compose build --no-cache
docker-compose up -d
```

### Monitor Resources
```bash
# Check disk space
df -h

# Check memory usage
free -h

# Check running processes
htop
```

## 🌐 Domain Configuration

### DNS Settings for your domain:
```
Type    Name    Value           TTL
A       @       139.59.28.228   3600
CNAME   www     your-domain.com 3600
```

### Popular Domain Registrars Setup:

**GoDaddy:**
1. Go to DNS Management
2. Add A record: @ → 139.59.28.228
3. Add CNAME record: www → your-domain.com

**Namecheap:**
1. Go to Advanced DNS
2. Add A record: @ → 139.59.28.228
3. Add CNAME record: www → your-domain.com

**Cloudflare:**
1. Add A record: your-domain.com → 139.59.28.228
2. Add CNAME record: www → your-domain.com
3. Set SSL/TLS to "Full" or "Full (strict)"

## 🔒 Security Best Practices

### 1. SSH Key Authentication (Recommended)
```bash
# On your local machine, generate SSH key
ssh-keygen -t rsa -b 4096 -C "your-email@example.com"

# Copy public key to server
ssh-copy-id root@139.59.28.228

# Disable password authentication
ssh root@139.59.28.228
nano /etc/ssh/sshd_config
# Set: PasswordAuthentication no
systemctl restart sshd
```

### 2. Create Non-Root User
```bash
# On server
adduser deploy
usermod -aG sudo deploy
usermod -aG docker deploy

# Copy SSH keys
cp -r ~/.ssh /home/deploy/
chown -R deploy:deploy /home/deploy/.ssh
```

### 3. Setup Automatic Security Updates
```bash
apt install unattended-upgrades
dpkg-reconfigure -plow unattended-upgrades
```

## 📊 Monitoring Setup

### Basic Monitoring Script
```bash
# Create monitoring script
cat > /usr/local/bin/check-website.sh << 'EOF'
#!/bin/bash
if ! curl -f http://139.59.28.228 > /dev/null 2>&1; then
    echo "Website is down! Restarting..." | mail -s "Website Alert" admin@your-domain.com
    cd /var/www/dhanam-finance && docker-compose restart
fi
EOF

chmod +x /usr/local/bin/check-website.sh

# Add to crontab (check every 5 minutes)
echo "*/5 * * * * /usr/local/bin/check-website.sh" | crontab -
```

## 🆘 Troubleshooting

### Common Issues:

1. **Can't connect to server:**
   ```bash
   ssh -v root@139.59.28.228  # Verbose output
   ```

2. **Docker not starting:**
   ```bash
   systemctl status docker
   systemctl start docker
   ```

3. **Port 80 already in use:**
   ```bash
   netstat -tlnp | grep :80
   kill -9 <PID>
   ```

4. **SSL certificate issues:**
   ```bash
   certbot certificates
   certbot renew --dry-run
   ```

### Get Help:
- Check logs: `docker-compose logs`
- Check system: `journalctl -xe`
- Test connectivity: `curl -I http://139.59.28.228`

## 📞 Support Commands

```bash
# Full health check
curl -I http://139.59.28.228
docker-compose ps
docker stats --no-stream
df -h
free -h

# Backup before changes
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/dhanam-finance
```

---

**🏢 Your professional NBFC website is ready to serve customers worldwide!**

**Next Steps:**
1. ✅ Deploy to http://139.59.28.228
2. 🔒 Setup domain and SSL
3. 📊 Monitor and maintain
4. 🚀 Scale as needed

**Support:** For technical assistance, check the logs and troubleshooting section above.