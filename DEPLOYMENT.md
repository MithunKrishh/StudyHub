# StudyHub Deployment Guide

This guide will help you deploy StudyHub to production on Vercel.

## Prerequisites

Before deploying, ensure you have:
- A **GitHub account** (for code hosting)
- A **Vercel account** (free tier available at vercel.com)
- A **MongoDB Atlas account** (free tier available at mongodb.com/cloud/atlas)
- An **OpenAI API key** (from platform.openai.com)

## Step 1: Setup MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up and create a free account
3. Create a new cluster (M0 Free tier is sufficient for testing)
4. Wait for cluster to be deployed (5-10 minutes)
5. Click "Connect" on your cluster
6. Select "Drivers" and choose Node.js
7. Copy the connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority`)
8. Replace `<password>` with your database password
9. Replace `myFirstDatabase` with `studyhub` (or your preferred database name)

Your final connection string should look like:
\`\`\`
mongodb+srv://username:password@cluster-name.mongodb.net/studyhub?retryWrites=true&w=majority
\`\`\`

## Step 2: Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com)
2. Sign up or log in to your account
3. Navigate to API keys section
4. Create a new API key
5. Copy the key (you'll only see it once)
6. Keep this secure - never commit it to GitHub

## Step 3: Push Code to GitHub

1. Go to [GitHub](https://github.com) and sign in
2. Click "New repository"
3. Name it `studyhub` (or preferred name)
4. Choose "Private" (recommended) or "Public"
5. Do NOT initialize with README (you already have one)
6. Click "Create repository"

Then run these commands in your project folder:

\`\`\`bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial StudyHub deployment"

# Add GitHub as remote
git remote add origin https://github.com/YOUR_USERNAME/studyhub.git

# Push to GitHub
git branch -M main
git push -u origin main
\`\`\`

## Step 4: Deploy to Vercel

### Option A: Using Vercel Dashboard (Easiest)

1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New..." → "Project"
4. Select your `studyhub` repository
5. Click "Import"
6. In "Environment Variables", add these:
   - `MONGODB_URI`: Your MongoDB connection string from Step 1
   - `OPENAI_API_KEY`: Your OpenAI API key from Step 2
7. Click "Deploy"
8. Wait for deployment to complete (2-3 minutes)

### Option B: Using Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Follow the prompts:
# - Link to existing project or create new
# - Set MongoDB URI environment variable
# - Set OpenAI API key environment variable
# - Confirm deployment
\`\`\`

## Step 5: Verify Deployment

1. Once deployment is complete, you'll get a URL (e.g., `https://studyhub-xyz.vercel.app`)
2. Visit the URL in your browser
3. You should see the StudyHub login page
4. Try signing up with a test account
5. Test the main features:
   - Create a subject
   - Upload a study material
   - Generate a summary
   - Create a timetable

## Environment Variables Reference

When deploying, you'll need to set these environment variables in Vercel:

| Variable | Value | Required |
|----------|-------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `NODE_ENV` | `production` | No (auto-set by Vercel) |

## Troubleshooting

### "Build failed" error
- Check that all dependencies in `package.json` are correct
- Verify environment variables are set correctly
- Check Vercel build logs for specific errors

### "Cannot connect to MongoDB"
- Verify `MONGODB_URI` is correct
- Ensure MongoDB Atlas IP whitelist includes Vercel's IP (add 0.0.0.0/0 for testing)
- Check that database user has correct password

### "OpenAI API error"
- Verify `OPENAI_API_KEY` is correct and not expired
- Check you have sufficient API credits
- Ensure API key has access to GPT-4o-mini model

### Application runs locally but not on Vercel
- Check for hardcoded localhost URLs
- Verify all environment variables are set in Vercel dashboard
- Check that relative paths are correct

## Production Checklist

Before going live:

- [ ] MongoDB Atlas cluster is running
- [ ] OpenAI API key is valid
- [ ] All environment variables are set in Vercel
- [ ] Test login/signup works
- [ ] Test file upload works
- [ ] Test AI summarization works
- [ ] Test timetable generation works
- [ ] Set up custom domain (optional)
- [ ] Enable Vercel Analytics
- [ ] Set up automated deployments from GitHub

## Next Steps

- Monitor your application on [Vercel Dashboard](https://vercel.com/dashboard)
- Set up error logging and monitoring
- Configure custom domain for professional appearance
- Set up CI/CD for automatic deployments on GitHub pushes

## Support

For Vercel deployment issues: https://vercel.com/help
For MongoDB issues: https://docs.mongodb.com/manual/
For OpenAI issues: https://platform.openai.com/docs/guides/error-handling
