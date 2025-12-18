# Port Configuration

This document outlines the consistent port setup for the Explore-Sarajevo project.

## Port Assignments

| Service | Port | Directory | Command |
|---------|------|-----------|---------|
| **Client (Next.js)** | 3002 | `client-side/` | `npm run dev` or `npm start` |
| **Server (Express API)** | 3003 | `server-side/` | `npm run dev:server` or `npm start` |
| **CMS Frontend (Vite)** | 5173 | `server-side/` | `npm run dev:client` or `npm run dev` |

## Environment Variables

### client-side/.env.local
```
NEXT_PUBLIC_API_URL=https://cmsb.halvooo.com
PORT=3002
```

### server-side/.env
```
PORT=3003
VITE_API_BASE_URL=http://46.62.200.141:3003
```

## Nginx Proxy Manager Configuration

Configure your reverse proxy with these ports:

1. **Main Website (Client)**: 
   - Domain: Your client domain
   - Forward to: `localhost:3002`

2. **API Server**:
   - Domain: cmsb.halvooo.com (or your API domain)
   - Forward to: `localhost:3003`

3. **CMS Frontend**:
   - Domain: cmsf.halvooo.com (or your CMS domain)  
   - Forward to: `localhost:5173`

## Starting Services

### Development Mode

```bash
# Terminal 1 - Client (Next.js)
cd /www/wwwroot/Explore-Sarajevo/client-side
npm run dev
# Listens on port 3002

# Terminal 2 - Server (Express API)  
cd /www/wwwroot/Explore-Sarajevo/server-side
npm run dev:server
# Listens on port 3003

# Terminal 3 - CMS Frontend (Vite)
cd /www/wwwroot/Explore-Sarajevo/server-side
npm run dev:client
# Listens on port 5173

# OR run both server and CMS together:
cd /www/wwwroot/Explore-Sarajevo/server-side
npm run dev
# Runs both server (3003) and CMS (5173)
```

### Production Mode

```bash
# Client
cd /www/wwwroot/Explore-Sarajevo/client-side
npm run build
npm start
# Listens on port 3002

# Server
cd /www/wwwroot/Explore-Sarajevo/server-side
npm start
# Listens on port 3003
```

## Verification

After starting the services, verify they're running on the correct ports:

```bash
# Check all listening ports
netstat -tlnp | grep -E '3002|3003|5173'

# Or with lsof
lsof -i :3002
lsof -i :3003
lsof -i :5173
```

## Notes

- The Next.js app (client-side) now explicitly uses port 3002 via the `-p` flag in package.json scripts
- The Express server reads PORT from .env file (defaults to 3003)
- The Vite dev server is configured in vite.config.ts to use port 5173
