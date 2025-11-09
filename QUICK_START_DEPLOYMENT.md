# StudyHub - Quick Start Deployment (5 Minutes)

Follow these simple steps to deploy StudyHub live in 5 minutes.

## Prerequisites (Get These First - 5 min)

### 1. MongoDB Atlas (Database)
- Visit: https://www.mongodb.com/cloud/atlas
- Sign up (free account)
- Create a free M0 cluster
- When ready, click "Connect" → "Drivers" → "Node.js"
- Copy your connection string
- Replace `<password>` with your database password
- **Save this string** - you'll need it soon

### 2. OpenAI API Key
- Visit: https://platform.openai.com/api-keys
- Create a new API key
- **Save this key** - you'll need it soon

### 3. GitHub Account
- Visit: https://github.com
- Sign up (if you don't have account)
- **Remember your username**

### 4. Vercel Account
- Visit: https://vercel.com
- Sign up with GitHub
- **You're now ready to deploy!**

## Deployment Steps (2 minutes)

### Step 1: Push Code to GitHub
\`\`\`bash
git add .
git commit -m "Deploy StudyHub"
git remote add origin https://github.com/YOUR_USERNAME/studyhub.git
git branch -M main
git push -u origin main
\`\`\`

### Step 2: Deploy on Vercel
1. Go to https://vercel.com/new
2. Select your `studyhub` repository
3. Click "Import"
4. Under "Environment Variables", add:
   - **Key:** `MONGODB_URI` **Value:** [Your MongoDB connection string]
   - **Key:** `OPENAI_API_KEY` **Value:** [Your OpenAI API key]
5. Click "Deploy"
6. Wait 2-3 minutes for deployment ✓

### Step 3: Your Site is Live!
- You'll get a URL like: `https://studyhub-xxx.vercel.app`
- Click the link and start using StudyHub!

## What You Just Did

You deployed a full-stack application that:
- Stores user accounts securely
- Allows file uploads
- Uses AI to summarize documents
- Generates personalized study schedules
- All running on professional cloud infrastructure

## Next (Optional)

- **Custom Domain:** Add your own domain in Vercel settings
- **Database Backups:** Enabled automatically on MongoDB Atlas
- **SSL Certificate:** Automatic on Vercel
- **Monitoring:** Vercel Analytics included

## Troubleshooting

**Deploy failed?**
- Check Vercel build logs for error messages
- Verify environment variables are correct
- Try deploying again

**Can't upload files?**
- Check MongoDB connection string is correct
- Wait a few minutes for database to initialize

**Summarization not working?**
- Verify OpenAI API key is active
- Check you have API credits

## Support

- Vercel Help: https://vercel.com/help
- MongoDB Help: https://docs.mongodb.com
- OpenAI Help: https://platform.openai.com/docs

---

**Congratulations! Your StudyHub is now live online!** 🚀
