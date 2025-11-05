# Quick Deploy to AWS - 5 Minutes

## Prerequisites
- AWS Account (free tier)
- GitHub Account
- Project pushed to GitHub

## Step-by-Step (AWS Amplify - Easiest)

### 1. Push to GitHub (2 minutes)

```bash
cd /Users/isha.isha/Desktop/in.co.chat-random/CascadeProjects/windsurf-project/healthcare-test-generator

# Initialize git if not already done
git init
git add .
git commit -m "Healthcare Test Generator - Ready for deployment"
git branch -M main

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/healthcare-test-generator.git
git push -u origin main
```

### 2. Deploy with AWS Amplify (3 minutes)

1. Go to: **https://console.aws.amazon.com/amplify/**
2. Click **"Create app"**
3. Select **"GitHub"** → Authorize
4. Select your **healthcare-test-generator** repo
5. Select **main** branch
6. Click **"Next"** → **"Save and deploy"**

### 3. Add Environment Variables

1. In Amplify console, go to **Environment variables**
2. Add these variables:
   ```
   GEMINI_API_KEY = your_api_key_here
   JWT_SECRET = your_secret_key_here
   MONGO_URI = mongodb+srv://user:pass@cluster.mongodb.net/healthcare-test-generator
   NODE_ENV = production
   ```
3. Click **"Save"** → Redeploy

### 4. Get Your Shareable Link

After deployment completes (5-10 minutes):
```
https://main.xxxxxxxxxxxxx.amplifyapp.com
```

**Share this link with anyone!** ✅

---

## Alternative: Deploy to Heroku (Even Faster)

### 1. Install Heroku CLI
```bash
brew install heroku/brew/heroku
heroku login
```

### 2. Deploy
```bash
cd healthcare-test-generator
heroku create healthcare-test-generator
git push heroku main
```

### 3. Add Environment Variables
```bash
heroku config:set GEMINI_API_KEY=your_api_key
heroku config:set JWT_SECRET=your_secret_key
heroku config:set MONGO_URI=your_mongodb_uri
```

### 4. Get Link
```bash
heroku open
```

Your app will be at: `https://healthcare-test-generator.herokuapp.com`

---

## Troubleshooting

### Build fails
- Check logs: `amplify console` → Deployments
- Ensure all dependencies in `package.json`
- Check `.env` variables are set

### App crashes after deploy
- Check backend logs
- Verify MongoDB connection
- Check API key is valid

### Can't access from link
- Wait 5-10 minutes for DNS propagation
- Clear browser cache
- Check security groups allow traffic

---

## Next Steps

1. **Share the link** with your team
2. **Test the app** - Upload a requirement, generate test cases
3. **Monitor** - Check Amplify/Heroku dashboard for errors
4. **Scale** - Upgrade instance if needed

---

## Cost

- **AWS Amplify**: Free tier covers most usage
- **Heroku**: $7-50/month depending on dyno type
- **MongoDB Atlas**: Free tier (512MB)

**Total**: $0-50/month for production-ready app

---

## Support

- AWS Amplify Docs: https://docs.amplify.aws/
- Heroku Docs: https://devcenter.heroku.com/
- GitHub Actions: https://github.com/features/actions
