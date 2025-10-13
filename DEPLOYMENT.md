# Deployment Guide for 10cls Web App

## Vercel Deployment Steps

### 1. Prerequisites
- Node.js installed locally
- Vercel CLI installed: `npm i -g vercel`
- Git repository with your code

### 2. Build the Project
```bash
npm run build
```

### 3. Deploy to Vercel
```bash
# Login to Vercel (if not already logged in)
vercel login

# Deploy the project
vercel

# For production deployment
vercel --prod
```

### 4. Environment Variables (if needed)
Set these in your Vercel dashboard:
- `NODE_ENV=production`
- `PORT=5000` (optional, Vercel handles this)

### 5. Verify Deployment
- Check that your app shows the UI, not the server code
- Test API endpoints at `/api/contact`
- Ensure static assets are loading correctly

## Troubleshooting

### If you see server code instead of UI:
1. Make sure you've run `npm run build` before deploying
2. Check that `vercel.json` is in your project root
3. Verify the build output in `dist/` directory
4. Redeploy with `vercel --prod`

### If API routes don't work:
1. Check that routes in `vercel.json` are correct
2. Ensure server code is in `dist/index.js`
3. Verify static files are in `dist/public/`

## File Structure After Build
```
dist/
├── index.js          # Server bundle
└── public/           # Client build
    ├── index.html
    └── assets/
        ├── index-*.js
        └── index-*.css
```
