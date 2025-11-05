# AWS Deployment Guide - Healthcare Test Generator

## Overview
This guide walks you through deploying the Healthcare Test Generator to AWS with a shareable link.

## Deployment Options

### Option 1: AWS Amplify (Easiest - Recommended)
Perfect for full-stack apps with automatic CI/CD.

#### Steps:

1. **Push to GitHub**
   ```bash
   cd /Users/isha.isha/Desktop/in.co.chat-random/CascadeProjects/windsurf-project/healthcare-test-generator
   git init
   git add .
   git commit -m "Initial commit: Healthcare Test Generator"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/healthcare-test-generator.git
   git push -u origin main
   ```

2. **Create AWS Amplify App**
   - Go to: https://console.aws.amazon.com/amplify/
   - Click "Create app"
   - Select "GitHub" as source
   - Authorize and select your repository
   - Select branch: `main`
   - Click "Next"

3. **Configure Build Settings**
   - Amplify auto-detects your setup
   - For backend: Select `backend` directory
   - For frontend: Select `frontend` directory
   - Click "Save and deploy"

4. **Set Environment Variables**
   - Go to App settings → Environment variables
   - Add:
     ```
     GEMINI_API_KEY=your_api_key
     JWT_SECRET=your_secret_key
     MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/healthcare-test-generator
     NODE_ENV=production
     ```

5. **Get Shareable Link**
   - After deployment completes, you'll get a URL like:
   ```
   https://main.xxxxx.amplifyapp.com
   ```

---

### Option 2: AWS EC2 + S3 (More Control)

#### Backend Deployment (EC2):

1. **Create EC2 Instance**
   - Go to: https://console.aws.amazon.com/ec2/
   - Click "Launch Instance"
   - Select: Ubuntu 22.04 LTS
   - Instance type: t3.micro (free tier eligible)
   - Create security group with ports: 22 (SSH), 5000 (Backend)
   - Launch and download key pair

2. **Connect to Instance**
   ```bash
   chmod 400 your-key.pem
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install nodejs npm mongodb -y
   ```

4. **Deploy Backend**
   ```bash
   git clone https://github.com/YOUR_USERNAME/healthcare-test-generator.git
   cd healthcare-test-generator/backend
   npm install
   
   # Create .env file
   nano .env
   # Add your environment variables
   
   # Start with PM2 (process manager)
   sudo npm install -g pm2
   pm2 start server.js --name "healthcare-backend"
   pm2 startup
   pm2 save
   ```

5. **Get Backend URL**
   - Your backend will be at: `http://your-instance-ip:5000`

#### Frontend Deployment (S3 + CloudFront):

1. **Build Frontend**
   ```bash
   cd healthcare-test-generator/frontend
   npm install
   npm run build
   ```

2. **Create S3 Bucket**
   - Go to: https://console.aws.amazon.com/s3/
   - Click "Create bucket"
   - Name: `healthcare-test-generator-frontend`
   - Uncheck "Block public access"
   - Create bucket

3. **Upload Build Files**
   ```bash
   aws s3 sync build/ s3://healthcare-test-generator-frontend/ --delete
   ```

4. **Enable Static Website Hosting**
   - Go to bucket → Properties
   - Enable "Static website hosting"
   - Index document: `index.html`
   - Error document: `index.html`

5. **Create CloudFront Distribution**
   - Go to: https://console.aws.amazon.com/cloudfront/
   - Click "Create distribution"
   - Origin: Your S3 bucket
   - Default root object: `index.html`
   - Create distribution

6. **Get Shareable Link**
   - CloudFront domain: `https://dxxxxx.cloudfront.net`

---

### Option 3: AWS Elastic Beanstalk (Balanced)

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize Elastic Beanstalk**
   ```bash
   cd healthcare-test-generator
   eb init -p "Node.js 18 running on 64bit Amazon Linux 2" --region us-east-1
   ```

3. **Create Environment**
   ```bash
   eb create healthcare-test-generator-env
   ```

4. **Set Environment Variables**
   ```bash
   eb setenv GEMINI_API_KEY=your_api_key JWT_SECRET=your_secret_key
   ```

5. **Deploy**
   ```bash
   eb deploy
   ```

6. **Get URL**
   ```bash
   eb open
   ```

---

## Database Setup

### Option A: MongoDB Atlas (Cloud - Recommended)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Add to `.env`:
   ```
   MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/healthcare-test-generator
   ```

### Option B: AWS DocumentDB

1. Go to: https://console.aws.amazon.com/docdb/
2. Create cluster
3. Get connection string
4. Add to `.env`

---

## Post-Deployment Checklist

- [ ] Environment variables set correctly
- [ ] GEMINI_API_KEY is valid
- [ ] JWT_SECRET is strong
- [ ] Database connection working
- [ ] Frontend can reach backend
- [ ] CORS configured properly
- [ ] SSL/HTTPS enabled
- [ ] Backup strategy in place

---

## Troubleshooting

### Backend not responding
```bash
# Check logs
eb logs
# or
pm2 logs
```

### Frontend can't reach backend
- Check CORS in backend
- Verify backend URL in frontend `.env`
- Check security groups/firewall

### Database connection failed
- Verify MONGO_URI
- Check IP whitelist in MongoDB Atlas
- Test connection locally first

---

## Cost Estimation (Monthly)

| Service | Free Tier | Paid |
|---------|-----------|------|
| Amplify | $0.015/build hour | ~$5-20 |
| EC2 | t3.micro free | ~$10-20 |
| S3 | 5GB free | ~$1-5 |
| CloudFront | 1TB free | ~$0.085/GB |
| MongoDB Atlas | 512MB free | ~$10-50 |

**Total Estimated Cost**: $0-50/month

---

## Recommended Setup for Demo

**Use AWS Amplify** - It's the easiest and most cost-effective:
1. Push to GitHub
2. Connect to Amplify
3. Get shareable link in 5 minutes
4. No server management needed

---

## Getting Help

- AWS Documentation: https://docs.aws.amazon.com/
- Amplify Docs: https://docs.amplify.aws/
- MongoDB Atlas: https://docs.atlas.mongodb.com/
