# Healthcare Test Case Generator

An AI-powered system that automatically converts healthcare software requirements into compliant, traceable test cases integrated with enterprise toolchains.

## Overview

This solution autonomously generates test cases from requirements and specifications, reducing manual testing effort while ensuring compliance with healthcare regulations (FDA, IEC 62304, ISO 9001, ISO 13485, ISO 27001).

## Key Features

- **Automated Test Case Generation**: Convert natural language and structured specifications into test cases across multiple formats (PDF, Word, XML, Markup)
- **Healthcare-Specific Understanding**: Accurately interpret healthcare regulations and domain-heavy specifications
- **Enterprise Integration**: Seamlessly connect with ALM platforms (Jira, Polarion, Azure DevOps)
- **Compliance & Traceability**: Support FDA, IEC 62304, ISO 9001, ISO 13485, and ISO 27001 standards
- **GDPR-Compliant**: Ready for GDPR-compliant Proof of Concepts (PoCs)
- **Multi-Format Support**: Handle PDF, Word, XML, and Markup documents

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React + Material-UI
- **AI Engine**: Google Gemini API (with Vertex AI ready)
- **Database**: MongoDB
- **ALM Integration**: Jira, Polarion, Azure DevOps APIs
- **Document Processing**: pdf-parse, mammoth (Word), xml2js
- **Authentication**: JWT

## Project Structure

```
healthcare-test-generator/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── routes/
│   │   ├── auth.js
│   │   ├── requirements.js
│   │   ├── testCases.js
│   │   ├── compliance.js
│   │   └── integrations.js
│   ├── controllers/
│   │   ├── requirementController.js
│   │   ├── testCaseController.js
│   │   ├── complianceController.js
│   │   └── integrationController.js
│   ├── services/
│   │   ├── aiService.js
│   │   ├── documentParser.js
│   │   ├── complianceValidator.js
│   │   └── almIntegration.js
│   ├── models/
│   │   ├── Requirement.js
│   │   ├── TestCase.js
│   │   ├── ComplianceReport.js
│   │   └── User.js
│   └── middleware/
│       ├── auth.js
│       └── errorHandler.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.js
│   │   │   ├── UploadRequirements.js
│   │   │   ├── TestCaseGenerator.js
│   │   │   ├── ComplianceChecker.js
│   │   │   ├── ALMIntegration.js
│   │   │   └── Reports.js
│   │   ├── components/
│   │   │   ├── DocumentUploader.js
│   │   │   ├── TestCaseViewer.js
│   │   │   ├── ComplianceMatrix.js
│   │   │   └── ALMConnector.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── docs/
    ├── API_DOCUMENTATION.md
    ├── COMPLIANCE_STANDARDS.md
    └── INTEGRATION_GUIDE.md
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB
- Google Cloud Project with Gemini API enabled
- Jira/Polarion/Azure DevOps account (for ALM integration)

### Installation

1. **Clone and navigate to the project**
   ```bash
   cd healthcare-test-generator
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update .env with your credentials
   npm run server
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Environment Variables

Create a `.env` file in the backend directory:

```
MONGO_URI=mongodb://localhost:27017/healthcare-test-generator
GEMINI_API_KEY=your_google_gemini_api_key
JWT_SECRET=your_jwt_secret_key
JIRA_URL=https://your-jira-instance.atlassian.net
JIRA_API_TOKEN=your_jira_api_token
JIRA_USERNAME=your_jira_username
POLARION_URL=your_polarion_url
POLARION_API_KEY=your_polarion_api_key
AZURE_DEVOPS_URL=https://dev.azure.com/your_org
AZURE_DEVOPS_PAT=your_personal_access_token
NODE_ENV=development
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Requirements Management
- `POST /api/requirements/upload` - Upload requirement document
- `GET /api/requirements` - List all requirements
- `GET /api/requirements/:id` - Get specific requirement
- `DELETE /api/requirements/:id` - Delete requirement

### Test Case Generation
- `POST /api/testcases/generate` - Generate test cases from requirements
- `GET /api/testcases` - List all test cases
- `GET /api/testcases/:id` - Get specific test case
- `PUT /api/testcases/:id` - Update test case

### Compliance
- `POST /api/compliance/validate` - Validate compliance
- `GET /api/compliance/report` - Get compliance report
- `GET /api/compliance/standards` - List supported standards

### ALM Integration
- `POST /api/integrations/jira/sync` - Sync with Jira
- `POST /api/integrations/polarion/sync` - Sync with Polarion
- `POST /api/integrations/azure/sync` - Sync with Azure DevOps

## Compliance Standards Supported

- **FDA**: 21 CFR Part 11
- **IEC 62304**: Medical device software lifecycle processes
- **ISO 9001**: Quality management systems
- **ISO 13485**: Medical devices quality management
- **ISO 27001**: Information security management
- **GDPR**: General Data Protection Regulation

## Usage Workflow

1. **Upload Requirements**: Upload requirement documents (PDF, Word, XML)
2. **AI Analysis**: System analyzes requirements using Google Gemini
3. **Test Case Generation**: Automatically generates test cases with traceability
4. **Compliance Validation**: Validates against selected standards
5. **ALM Integration**: Sync test cases with Jira, Polarion, or Azure DevOps
6. **Generate Reports**: Create compliance and traceability reports

## Contributing

Please follow the existing code structure and add tests for new features.

## License

Proprietary - Healthcare Software

## Support

For issues or questions, contact the development team.
