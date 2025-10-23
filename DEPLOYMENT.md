# 🚀 Deployment Guide

## Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy your Next.js app. Here's how:

### Method 1: Vercel CLI (Fastest)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Set up and deploy? **Y**
   - Which scope? Choose your account
   - Link to existing project? **N**
   - What's your project's name? **ai-learning-audit-me** (or your choice)
   - In which directory is your code located? **./** (press Enter)
   - Want to override the settings? **N**

4. **Add Environment Variable**
   
   After first deploy, go to your Vercel dashboard:
   - Click on your project
   - Go to Settings → Environment Variables
   - Add: `ANTHROPIC_API_KEY` = `your-api-key`
   - Redeploy: `vercel --prod`

5. **Done!** Your app is live at the URL Vercel provides! 🎉

### Method 2: Vercel Dashboard (Most Visual)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-github-repo-url
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings ✅

3. **Add Environment Variable**
   - Before deploying, click "Environment Variables"
   - Add `ANTHROPIC_API_KEY` with your key
   - Click "Deploy"

4. **Done!** Vercel builds and deploys automatically! 🚀

## Alternative: Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build your app**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

## Alternative: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Add `ANTHROPIC_API_KEY` in Variables
6. Deploy!

## Custom Domain (Optional)

After deploying to Vercel:

1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS setup instructions
5. Done! Your app is at your-domain.com 🌐

## Environment Variables Checklist

Make sure to set these in your deployment platform:

- ✅ `ANTHROPIC_API_KEY` - Your Anthropic API key (required)

## Troubleshooting

### Build fails?
- Check that all dependencies are in `package.json`
- Make sure Node version is 18+ (check with `node --version`)

### API errors?
- Verify `ANTHROPIC_API_KEY` is set correctly in environment variables
- Make sure there are no extra spaces in the key

### App loads but chat doesn't work?
- Check browser console for errors
- Verify API routes are accessible at `/api/chat` and `/api/generate-audit`

## Performance Tips

For production:
- Vercel automatically optimizes your Next.js app
- Images are auto-optimized
- Routes are edge-cached
- No additional config needed! 🎉

## Monitoring

Vercel provides:
- Analytics dashboard
- Function logs
- Error tracking
- Performance metrics

Access these in your Vercel project dashboard.

---

Need help? Check [Vercel's Next.js deployment docs](https://vercel.com/docs/frameworks/nextjs)
