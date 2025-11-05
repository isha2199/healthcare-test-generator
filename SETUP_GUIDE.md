# Healthcare Test Case Generator - Setup Guide

## Quick Start

### Prerequisites

- Node.js (v14+)
- npm or yarn
- MongoDB (local or Atlas)
- Google Gemini API key
- (Optional) Jira, Polarion, or Azure DevOps account

### Installation Steps

#### 1. Clone and Navigate

```bash
cd healthcare-test-generator
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# MONGO_URI=mongodb://localhost:27017/healthcare-test-generator
# GEMINI_API_KEY=your_google_gemini_api_key
# JWT_SECRET=your_jwt_secret_key

# Start backend server
npm run server
```

Backend will run on `http://localhost:5000`

#### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start frontend
npm start
```

Frontend will run on `http://localhost:3000`

---

## Environment Configuration

### Backend .env File

```env
# Database
MONGO_URI=mongodb://localhost:27017/healthcare-test-generator

# Google AI
GEMINI_API_KEY=your_google_gemini_api_key
GOOGLE_PROJECT_ID=your_google_project_id

# JWT
JWT_SECRET=your_jwt_secret_key_change_this_in_production

# Jira Integration
JIRA_URL=https://your-jira-instance.atlassian.net
JIRA_API_TOKEN=your_jira_api_token
JIRA_USERNAME=your_jira_username

# Polarion Integration
POLARION_URL=https://your-polarion-url
POLARION_API_KEY=your_polarion_api_key

# Azure DevOps Integration
AZURE_DEVOPS_URL=https://dev.azure.com/your_org
AZURE_DEVOPS_PAT=your_personal_access_token

# Server
PORT=5000
NODE_ENV=development

# File Upload
MAX_FILE_SIZE=52428800
UPLOAD_DIR=./uploads
```

---

## Database Setup

### Option 1: Local MongoDB

```bash
# Install MongoDB (macOS with Homebrew)
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify connection
mongosh
```

### Option 2: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get connection string
5. Update `MONGO_URI` in `.env`

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/healthcare-test-generator
```

---

## Google Gemini API Setup

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Generative AI API

### Step 2: Create API Key

1. Go to **Credentials**
2. Click **Create Credentials** → **API Key**
3. Copy the API key
4. Add to `.env`:

```env
GEMINI_API_KEY=your_api_key_here
```

### Step 3: Test Connection

```bash
# In backend directory
node -e "
const { GoogleGenerativeAI } = require('google-generative-ai');
const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
console.log('API connection successful');
"
```

---

## Running the Application

### Development Mode

**Terminal 1 - Backend**:
```bash
cd backend
npm run server
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm start
```

### Production Mode

**Backend**:
```bash
cd backend
npm start
```

**Frontend**:
```bash
cd frontend
npm run build
# Serve build folder with a static server
```

---

## First Time Usage

### 1. Register Account

1. Open `http://localhost:3000`
2. Click **Register**
3. Fill in details:
   - Name
   - Email
   - Organization
   - Password
4. Click **Register**

### 2. Upload Requirements

1. Go to **Upload Requirements**
2. Select a document (PDF, Word, XML, Markdown, or Text)
3. Fill in:
   - Title
   - Category
   - Priority
   - Applicable Standards
4. Click **Upload Requirement**

### 3. Generate Test Cases

1. Go to **Generate Test Cases**
2. Select a requirement
3. Select applicable standards
4. Click **Generate Test Cases**
5. Review generated test cases

### 4. Validate Compliance

1. Go to **Compliance Checker**
2. Select standards to validate
3. Select requirements and test cases
4. Click **Validate Compliance**
5. Review compliance report

### 5. Integrate with ALM

1. Go to **ALM Integration**
2. Select test cases
3. Click **Sync Selected**
4. Choose platform (Jira, Polarion, or Azure DevOps)
5. Enter platform credentials
6. Click **Sync**

### 6. Generate Reports

1. Go to **Reports**
2. View all compliance reports
3. Click **View** for details
4. Click **Download** to export report

---

## Troubleshooting

### MongoDB Connection Error

**Error**: `MongooseError: Cannot connect to MongoDB`

**Solutions**:
1. Verify MongoDB is running: `brew services list`
2. Check connection string in `.env`
3. Verify database name is correct
4. Check firewall/network settings

### Gemini API Error

**Error**: `Error: Invalid API key`

**Solutions**:
1. Verify API key is correct
2. Check API key hasn't expired
3. Verify Generative AI API is enabled
4. Regenerate API key if needed

### Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions**:
1. Kill process on port: `lsof -ti:5000 | xargs kill -9`
2. Change port in `.env`: `PORT=5001`
3. Restart terminal

### CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solutions**:
1. Verify backend is running on port 5000
2. Check proxy setting in `frontend/package.json`
3. Verify `CORS` is enabled in backend

### File Upload Error

**Error**: `File upload failed`

**Solutions**:
1. Check file size (max 50MB)
2. Verify file format is supported
3. Check upload directory permissions
4. Verify `UPLOAD_DIR` exists

---

## Development Tips

### Enable Debug Logging

Add to backend `.env`:
```env
DEBUG=*
```

### Hot Reload

Backend uses **nodemon** for auto-reload on file changes.

Frontend uses **React Scripts** for hot reload.

### Testing API Endpoints

Use **Postman** or **curl**:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "organization": "Test Org"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## Performance Optimization

### Backend

- Use connection pooling for MongoDB
- Implement caching for frequently accessed data
- Add pagination for large datasets
- Use async/await for non-blocking operations

### Frontend

- Lazy load components
- Optimize bundle size
- Use React.memo for expensive components
- Implement virtual scrolling for large lists

---

## Security Checklist

- [ ] Change `JWT_SECRET` in production
- [ ] Use HTTPS in production
- [ ] Enable CORS only for trusted domains
- [ ] Validate all user inputs
- [ ] Sanitize file uploads
- [ ] Use environment variables for secrets
- [ ] Implement rate limiting
- [ ] Enable CSRF protection
- [ ] Use secure headers (Helmet.js)
- [ ] Regular security audits

---

## Deployment

### Deploy Backend (Heroku Example)

```bash
cd backend

# Create Heroku app
heroku create healthcare-test-gen-backend

# Set environment variables
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set GEMINI_API_KEY=your_api_key
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

### Deploy Frontend (Vercel Example)

```bash
cd frontend

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## Support

For issues or questions:

1. Check the troubleshooting section
2. Review API documentation
3. Check compliance standards guide
4. Contact development team

---

## Next Steps

- [ ] Complete setup
- [ ] Test with sample requirements
- [ ] Configure ALM integration
- [ ] Set up compliance standards
- [ ] Generate first compliance report
- [ ] Deploy to production

---

## Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Google Gemini API](https://ai.google.dev/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Material-UI Components](https://mui.com/)
