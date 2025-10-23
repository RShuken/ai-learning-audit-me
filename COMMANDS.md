# 🎯 Quick Reference Commands

## Development Commands

### Start Development Server
```bash
npm run dev
```
Opens at http://localhost:3000

### Build for Production
```bash
npm run build
```

### Start Production Server (locally)
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## Deployment Commands

### Deploy to Vercel (Quick)
```bash
# First time setup
npm i -g vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Deploy to Vercel (from Git)
```bash
# Vercel auto-deploys on git push
git push origin main
```

## Git Commands (If Using Version Control)

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit"
```

### Connect to GitHub
```bash
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### Update Remote
```bash
git add .
git commit -m "Your update message"
git push
```

## Maintenance Commands

### Update All Dependencies
```bash
npm update
```

### Check for Outdated Packages
```bash
npm outdated
```

### Clean Install (if issues)
```bash
rm -rf node_modules .next
npm install
```

### Clear Next.js Cache
```bash
rm -rf .next
npm run dev
```

## Vercel CLI Commands

### List Deployments
```bash
vercel ls
```

### View Logs
```bash
vercel logs YOUR_DEPLOYMENT_URL
```

### Remove Deployment
```bash
vercel rm YOUR_DEPLOYMENT_URL
```

### Set Environment Variable
```bash
vercel env add ANTHROPIC_API_KEY
```

### Pull Environment Variables
```bash
vercel env pull .env.local
```

## Useful NPM Commands

### Install New Package
```bash
npm install package-name
```

### Install Dev Dependency
```bash
npm install -D package-name
```

### Uninstall Package
```bash
npm uninstall package-name
```

### Check npm Version
```bash
npm --version
```

### Check Node Version
```bash
node --version
```

## Testing Commands

### Test API Endpoint (using curl)
```bash
# Test chat endpoint
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages": []}'

# Test audit endpoint
curl -X POST http://localhost:3000/api/generate-audit \
  -H "Content-Type: application/json" \
  -d '{"messages": [{"role":"user","content":"test"}]}'
```

## Environment Management

### View Current Environment
```bash
cat .env.local
```

### Edit Environment Variables
```bash
# Use your editor
code .env.local  # VS Code
nano .env.local  # Terminal editor
```

### Copy Environment Template
```bash
cp .env.local .env.example
# Then remove sensitive values from .env.example
```

## Troubleshooting Commands

### Port Already in Use?
```bash
# Find process on port 3000
lsof -i :3000

# Kill process
kill -9 PID_NUMBER
```

### Check TypeScript Errors
```bash
npx tsc --noEmit
```

### Format Code
```bash
# If you install Prettier
npx prettier --write .
```

## Project Information

### List All Scripts
```bash
npm run
```

### View Dependencies
```bash
npm list --depth=0
```

### Check Package Info
```bash
npm info package-name
```

## Quick Fixes

### Reset Everything
```bash
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

### Update Next.js
```bash
npm install next@latest react@latest react-dom@latest
```

### Check for Security Issues
```bash
npm audit
npm audit fix
```

## Keyboard Shortcuts (Development)

While dev server is running:

- `Ctrl+C` - Stop dev server
- `r` - Restart dev server (in some setups)
- `o` - Open browser (in some setups)

## Browser DevTools

### Open DevTools
- `F12` or `Ctrl+Shift+I` (Windows/Linux)
- `Cmd+Option+I` (Mac)

### Useful Tabs
- **Console** - See errors and logs
- **Network** - Monitor API calls
- **Application** - Check localStorage, cookies
- **Sources** - Debug with breakpoints

## Useful File Paths

### Logs
```bash
# Vercel logs (if deployed)
vercel logs

# Local development logs
# Check your terminal where 'npm run dev' is running
```

### Build Output
```bash
.next/          # Build cache
out/            # Static export (if configured)
```

## Environment Debugging

### Check if API Key is Loaded
Add to any API route temporarily:
```typescript
console.log('API Key exists:', !!process.env.ANTHROPIC_API_KEY);
```

### Test Environment Variables
```bash
node -e "console.log(process.env.ANTHROPIC_API_KEY)" 
```

## Performance Commands

### Analyze Bundle Size
```bash
npm run build
# Check .next/server and .next/static sizes
```

### Build and Analyze
```bash
ANALYZE=true npm run build
```

## Common Workflows

### Making Changes Locally
```bash
# 1. Edit files in Windsurf
# 2. Save (Ctrl+S)
# 3. Browser auto-reloads
# 4. Test changes
```

### Deploying Updates
```bash
# If using Vercel CLI
vercel --prod

# If using Git + Vercel
git add .
git commit -m "Update message"
git push
# Vercel auto-deploys
```

### Sharing with Team
```bash
# Deploy to preview URL
vercel

# Share the preview URL
# Example: your-project-abc123.vercel.app
```

## Help Commands

### Next.js Help
```bash
npx next --help
```

### Vercel Help
```bash
vercel --help
```

### npm Help
```bash
npm help
npm help install  # Help for specific command
```

---

## 💡 Pro Tips

1. **Keep terminal open** - Watch for errors in real-time
2. **Use `npm run dev`** - Hot reload saves time
3. **Check console** - Browser console shows client errors
4. **Save often** - Auto-reload keeps you in flow
5. **Git commit frequently** - Easy to roll back changes

## 🆘 Emergency Commands

### Site Down?
```bash
# Check if dev server is running
ps aux | grep next

# Restart it
npm run dev
```

### Build Failed?
```bash
# Clean everything
rm -rf node_modules .next package-lock.json
npm install
npm run build
```

### API Not Working?
```bash
# Check environment variable
echo $ANTHROPIC_API_KEY

# Check API key in file
cat .env.local
```

---

**Bookmark this file for quick reference!** 📌
