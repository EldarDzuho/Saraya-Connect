# PM2 Process Management Guide

This guide shows how to manage the Explore-Sarajevo services using PM2.

## Prerequisites

Install PM2 globally if not already installed:
```bash
npm install -g pm2
```

## Starting All Services

From the project root directory:

```bash
# Start all services defined in ecosystem.config.js
pm2 start ecosystem.config.js

# Or start individual services:
pm2 start ecosystem.config.js --only explore-client
pm2 start ecosystem.config.js --only explore-server
pm2 start ecosystem.config.js --only explore-cms
```

## Managing Services

### View Status
```bash
# List all running processes
pm2 list

# Monitor in real-time
pm2 monit

# View detailed info
pm2 show explore-client
pm2 show explore-server
pm2 show explore-cms
```

### View Logs
```bash
# View all logs
pm2 logs

# View specific service logs
pm2 logs explore-client
pm2 logs explore-server
pm2 logs explore-cms

# View last 100 lines
pm2 logs --lines 100

# Clear logs
pm2 flush
```

### Restart Services
```bash
# Restart all
pm2 restart all

# Restart specific service
pm2 restart explore-client
pm2 restart explore-server
pm2 restart explore-cms

# Restart after code changes
pm2 restart ecosystem.config.js
```

### Stop Services
```bash
# Stop all
pm2 stop all

# Stop specific service
pm2 stop explore-client
pm2 stop explore-server
pm2 stop explore-cms
```

### Delete Services
```bash
# Delete all from PM2
pm2 delete all

# Delete specific service
pm2 delete explore-client
```

### Reload (Zero-downtime restart)
```bash
# Reload all
pm2 reload all

# Reload specific
pm2 reload explore-server
```

## Auto-Start on Server Reboot

Save the current PM2 configuration and enable startup:

```bash
# Save current process list
pm2 save

# Generate startup script (run once)
pm2 startup

# This will output a command to run with sudo - execute that command
# For example: sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u youruser --hp /home/youruser
```

After running the startup command, your services will automatically start when the server reboots.

## Before Starting Production

### 1. Build the Client
```bash
cd /www/wwwroot/Explore-Sarajevo/client-side
npm run build
```

### 2. Build the CMS (if needed for preview)
```bash
cd /www/wwwroot/Explore-Sarajevo/server-side
npm run build
```

### 3. Start with PM2
```bash
cd /www/wwwroot/Explore-Sarajevo
pm2 start ecosystem.config.js
pm2 save
```

## Service Configuration

| Service | Port | Auto-restart | Max Memory | Log Location |
|---------|------|--------------|------------|--------------|
| explore-client | 3002 | ✅ Yes | 1GB | client-side/logs/ |
| explore-server | 3003 | ✅ Yes | 1GB | server-side/logs/ |
| explore-cms | 5173 | ✅ Yes | 512MB | server-side/logs/ |

## Troubleshooting

### Service won't start
```bash
# Check logs for errors
pm2 logs explore-client --err

# Delete and restart
pm2 delete explore-client
pm2 start ecosystem.config.js --only explore-client
```

### High memory usage
```bash
# Check memory usage
pm2 monit

# Services will auto-restart if memory exceeds max_memory_restart limit
```

### Check port conflicts
```bash
# See what's using the ports
lsof -i :3002
lsof -i :3003
lsof -i :5173

# Or
netstat -tlnp | grep -E '3002|3003|5173'
```

## Update Deployment Workflow

1. Pull latest code
2. Install dependencies if needed
3. Build applications
4. Reload PM2 processes

```bash
# Example deployment script
cd /www/wwwroot/Explore-Sarajevo

# Update code
git pull

# Update client
cd client-side
npm install
npm run build
cd ..

# Update server
cd server-side
npm install
npm run build
cd ..

# Reload services (zero-downtime)
pm2 reload ecosystem.config.js

# Or restart (brief downtime)
pm2 restart ecosystem.config.js
```
