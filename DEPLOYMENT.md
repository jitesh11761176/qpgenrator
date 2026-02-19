# Deployment Guide for Vercel

This guide will help you deploy the CBSE Question Paper Generator to Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (sign up at [vercel.com](https://vercel.com))
- A Gemini API key from [Google AI Studio](https://ai.google.dev/)

## Quick Deploy (Recommended)

### Option 1: One-Click Deploy

Click the button below to deploy with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/jitesh11761176/qpgenrator)

After clicking:
1. Connect your GitHub account if you haven't already
2. Vercel will clone the repository to your GitHub account
3. Add the environment variable:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: Your Gemini API key
4. Click "Deploy"

### Option 2: Import from GitHub

1. Push your code to GitHub (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/jitesh11761176/qpgenrator.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)

3. Click "Import Project" and select your GitHub repository

4. Configure the project:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: Leave default (`.npmrc` handles peer dependencies)

5. Add Environment Variable:
   - Click "Environment Variables"
   - Key: `VITE_GEMINI_API_KEY`
   - Value: Your Gemini API key
   - Select all environments (Production, Preview, Development)

6. Click "Deploy"

## Manual Deployment via CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

Navigate to your project directory and run:

```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N** (first time) or **Y** (subsequent deploys)
- What's your project's name? Press enter for default or type a name
- In which directory is your code located? **.**

### Step 4: Add Environment Variables

After deployment, add your environment variable:

```bash
vercel env add VITE_GEMINI_API_KEY
```

Then paste your Gemini API key when prompted.

### Step 5: Redeploy with Environment Variable

```bash
vercel --prod
```

## Environment Variables

The following environment variables are required:

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Your Gemini API key from Google AI Studio | Yes |

### Getting a Gemini API Key

1. Go to [Google AI Studio](https://ai.google.dev/)
2. Sign in with your Google account
3. Click "Get API Key"
4. Create a new API key
5. Copy the key and add it to Vercel

## Vercel Configuration

The project includes the following configuration files:

### vercel.json
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Rewrites**: All routes redirect to `index.html` for SPA routing

### .npmrc
- **Purpose**: Handles React 19 peer dependency conflicts
- **Setting**: `legacy-peer-deps=true`
- **Important**: This file must be committed to git for Vercel deployments to work

## Updating Your Deployment

### Automatic Deployments

Vercel automatically deploys your app when you push to GitHub:
- Push to `main` branch → Production deployment
- Push to other branches → Preview deployment

### Manual Deployments

```bash
vercel --prod
```

## Troubleshooting

### Build Fails

If the build fails, check:
1. All dependencies are listed in `package.json`
2. The `.npmrc` file is committed to your repository
3. Environment variables are set correctly in Vercel dashboard
4. Check deployment logs in Vercel dashboard for specific errors

### App Doesn't Load

If the deployed app doesn't load:
1. Check browser console for errors
2. Verify `VITE_GEMINI_API_KEY` is set in Vercel dashboard
3. Check deployment logs in Vercel dashboard

### Environment Variable Not Working

Make sure:
1. Variable name starts with `VITE_` prefix
2. Variable is set for the correct environment (Production/Preview/Development)
3. You've redeployed after adding the variable

## Custom Domain (Optional)

To add a custom domain:
1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your domain and follow the DNS configuration instructions

## Support

For issues with:
- **Vercel deployment**: Check [Vercel documentation](https://vercel.com/docs)
- **Application code**: Open an issue on [GitHub](https://github.com/jitesh11761176/qpgenrator/issues)
