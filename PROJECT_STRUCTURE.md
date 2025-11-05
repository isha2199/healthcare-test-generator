# Project Structure

## Directory Layout

```
healthcare-test-generator/
├── backend/
│   ├── controllers/
│   │   ├── authController.js          # Authentication logic
│   │   ├── requirementController.js   # Requirement management
│   │   ├── testCaseController.js      # Test case generation
│   │   └── complianceController.js    # Compliance validation
│   ├── models/
│   │   ├── User.js                    # User schema
│   │   ├── Requirement.js             # Requirement schema
│   │   ├── TestCase.js                # Test case schema
│   │   └── ComplianceReport.js        # Compliance report schema
│   ├── routes/
│   │   ├── auth.js                    # Auth endpoints
│   │   ├── requirements.js            # Requirement endpoints
│   │   ├── testCases.js               # Test case endpoints
│   │   ├── compliance.js              # Compliance endpoints
│   │   └── integrations.js            # ALM integration endpoints
│   ├── services/
│   │   ├── aiService.js               # Google Gemini AI integration
│   │   ├── documentParser.js          # Document parsing (PDF, Word, XML)
│   │   ├── complianceValidator.js     # Compliance validation logic
│   │   └── almIntegration.js          # ALM platform integration
│   ├── middleware/
│   │   ├── auth.js                    # JWT authentication middleware
│   │   └── errorHandler.js            # Error handling middleware
│   ├── server.js                      # Express server entry point
│   ├── package.json                   # Backend dependencies
│   ├── .env.example                   # Environment variables template
│   └── uploads/                       # Uploaded documents directory
│
├── frontend/
│   ├── public/
│   │   └── index.html                 # HTML template
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js               # Login/Register page
│   │   │   ├── Dashboard.js           # Main dashboard
│   │   │   ├── UploadRequirements.js  # Requirement upload
│   │   │   ├── TestCaseGenerator.js   # Test case generation UI
│   │   │   ├── ComplianceChecker.js   # Compliance validation UI
│   │   │   ├── ALMIntegration.js      # ALM sync UI
│   │   │   └── Reports.js             # Compliance reports
│   │   ├── components/
│   │   │   ├── Navbar.js              # Navigation bar
│   │   │   ├── DocumentUploader.js    # File upload component
│   │   │   ├── TestCaseViewer.js      # Test case display
│   │   │   ├── ComplianceMatrix.js    # Compliance matrix display
│   │   │   └── ALMConnector.js        # ALM connection UI
│   │   ├── services/
│   │   │   └── api.js                 # API client (axios)
│   │   ├── App.js                     # Main app component
│   │   ├── index.js                   # React entry point
│   │   ├── index.css                  # Global styles
│   │   └── package.json               # Frontend dependencies
│   └── public/
│       └── index.html                 # HTML entry point
│
├── docs/
│   ├── API_DOCUMENTATION.md           # Complete API reference
│   ├── COMPLIANCE_STANDARDS.md        # Standards documentation
│   └── INTEGRATION_GUIDE.md           # ALM integration guide
│
├── README.md                          # Project overview
├── SETUP_GUIDE.md                     # Installation guide
├── SOLUTION_SUMMARY.md                # Solution summary
├── PROJECT_STRUCTURE.md               # This file
├── .gitignore                         # Git ignore rules
└── ARCHITECTURE.md                    # System architecture

```

---

## File Descriptions

### Backend Files

#### Controllers (`backend/controllers/`)

**authController.js**
- `register()` - User registration
- `login()` - User authentication
- `getCurrentUser()` - Get authenticated user info

**requirementController.js**
- `uploadRequirement()` - Upload and parse requirement documents
- `getAllRequirements()` - Fetch all requirements
- `getRequirementById()` - Fetch specific requirement
- `updateRequirement()` - Update requirement details
- `deleteRequirement()` - Delete requirement

**testCaseController.js**
- `generateTestCases()` - Generate test cases using AI
- `getAllTestCases()` - Fetch all test cases
- `getTestCaseById()` - Fetch specific test case
- `updateTestCase()` - Update test case
- `deleteTestCase()` - Delete test case
- `getTestCasesByRequirement()` - Get test cases for a requirement

**complianceController.js**
- `validateCompliance()` - Validate compliance against standards
- `saveComplianceReport()` - Save compliance report
- `getAllReports()` - Fetch all compliance reports
- `getReportById()` - Fetch specific report
- `getStandards()` - List supported standards

#### Models (`backend/models/`)

**User.js**
- User authentication and profile
- Password hashing with bcrypt
- Role-based access control

**Requirement.js**
- Requirement document storage
- Support for multiple document types
- Standard and priority mapping

**TestCase.js**
- Test case structure and metadata
- Traceability to requirements
- ALM integration tracking

**ComplianceReport.js**
- Compliance validation results
- Findings and recommendations
- Risk assessment data

#### Services (`backend/services/`)

**aiService.js**
- Google Gemini API integration
- Test case generation
- Compliance validation
- Traceability matrix generation

**documentParser.js**
- PDF parsing
- Word document parsing
- XML parsing
- Markdown/Text parsing
- Requirement extraction

**complianceValidator.js**
- FDA compliance validation
- IEC 62304 validation
- ISO 9001/13485/27001 validation
- GDPR compliance validation
- Compliance report generation

**almIntegration.js**
- Jira API integration
- Polarion API integration
- Azure DevOps API integration

#### Routes (`backend/routes/`)

**auth.js**
- POST `/auth/register` - Register user
- POST `/auth/login` - Login user
- GET `/auth/me` - Get current user

**requirements.js**
- POST `/requirements/upload` - Upload requirement
- GET `/requirements` - List requirements
- GET `/requirements/:id` - Get requirement
- PUT `/requirements/:id` - Update requirement
- DELETE `/requirements/:id` - Delete requirement

**testCases.js**
- POST `/testcases/generate` - Generate test cases
- GET `/testcases` - List test cases
- GET `/testcases/:id` - Get test case
- PUT `/testcases/:id` - Update test case
- DELETE `/testcases/:id` - Delete test case
- GET `/testcases/requirement/:requirementId` - Get by requirement

**compliance.js**
- POST `/compliance/validate` - Validate compliance
- POST `/compliance/report` - Save report
- GET `/compliance` - List reports
- GET `/compliance/:id` - Get report
- GET `/compliance/standards/list` - List standards

**integrations.js**
- POST `/integrations/jira/sync` - Sync to Jira
- POST `/integrations/polarion/sync` - Sync to Polarion
- POST `/integrations/azure/sync` - Sync to Azure DevOps
- GET `/integrations/status/:testCaseId` - Get sync status

#### Middleware (`backend/middleware/`)

**auth.js**
- JWT token verification
- User authentication
- Role-based access control

**errorHandler.js**
- Global error handling
- Error logging
- Error response formatting

#### Main Files

**server.js**
- Express app initialization
- Database connection
- Route registration
- Error handling setup
- Server startup

**package.json**
- Dependencies list
- Scripts (start, server, dev)
- Project metadata

**.env.example**
- Template for environment variables
- Configuration examples
- API key placeholders

---

### Frontend Files

#### Pages (`frontend/src/pages/`)

**Login.js**
- User registration form
- User login form
- Tab-based UI
- Token storage

**Dashboard.js**
- Statistics display
- Quick action buttons
- Supported standards list
- Recent activity

**UploadRequirements.js**
- File upload form
- Document type selection
- Category and priority selection
- Standard selection
- Upload progress

**TestCaseGenerator.js**
- Requirement selection
- Test case generation
- Test case list display
- Test case details modal
- Priority and status display

**ComplianceChecker.js**
- Standard selection
- Requirement selection
- Test case selection
- Compliance validation
- Report display
- Coverage visualization

**ALMIntegration.js**
- Test case selection
- ALM platform selection
- Platform credential input
- Sync status tracking
- Sync history

**Reports.js**
- Compliance report list
- Report details modal
- Report download
- Compliance status display
- Finding details

#### Components (`frontend/src/components/`)

**Navbar.js**
- Navigation menu
- User logout
- Responsive design
- Mobile menu

**DocumentUploader.js**
- File input component
- File validation
- Progress indicator
- Error handling

**TestCaseViewer.js**
- Test case display
- Step-by-step view
- Preconditions/postconditions
- Compliance standards display

**ComplianceMatrix.js**
- Traceability matrix display
- Coverage visualization
- Gap identification
- Interactive filtering

**ALMConnector.js**
- ALM platform connection
- Credential management
- Sync configuration
- Status monitoring

#### Services (`frontend/src/services/`)

**api.js**
- Axios instance configuration
- API endpoint definitions
- Request/response interceptors
- Token management
- Error handling

#### Main Files

**App.js**
- Route configuration
- Theme setup
- Authentication state
- Protected routes

**index.js**
- React app entry point
- Root component rendering

**index.css**
- Global styles
- CSS variables
- Base styling

**package.json**
- React dependencies
- Material-UI dependencies
- Build scripts
- Proxy configuration

---

### Documentation Files

**README.md**
- Project overview
- Features list
- Tech stack
- Getting started
- API endpoints
- Compliance standards

**SETUP_GUIDE.md**
- Prerequisites
- Installation steps
- Environment configuration
- Database setup
- First-time usage
- Troubleshooting

**SOLUTION_SUMMARY.md**
- Problem statement
- Solution architecture
- Key features
- User workflows
- Database schema
- Performance metrics
- Security features
- Future enhancements

**API_DOCUMENTATION.md**
- Base URL and authentication
- Complete endpoint documentation
- Request/response examples
- Error responses
- Rate limiting info

**COMPLIANCE_STANDARDS.md**
- Standard descriptions
- Requirements per standard
- Test case focus areas
- Compliance mapping
- Best practices
- References

**INTEGRATION_GUIDE.md**
- Jira integration setup
- Polarion integration setup
- Azure DevOps integration setup
- Multi-platform sync
- Troubleshooting
- Security considerations

**PROJECT_STRUCTURE.md**
- This file
- Directory layout
- File descriptions
- Code organization

---

## Code Organization Principles

### Backend Organization

1. **Separation of Concerns**
   - Controllers handle HTTP requests
   - Services contain business logic
   - Models define data structure
   - Routes define endpoints

2. **Middleware Stack**
   - Authentication middleware
   - Error handling middleware
   - CORS and security headers

3. **Service Layer**
   - AI service for test generation
   - Document parsing service
   - Compliance validation service
   - ALM integration service

### Frontend Organization

1. **Component Structure**
   - Pages for full-page components
   - Components for reusable UI elements
   - Services for API communication

2. **State Management**
   - Local state with useState
   - API calls with axios
   - Token storage in localStorage

3. **Routing**
   - React Router for navigation
   - Protected routes for authenticated pages
   - Redirect on auth state change

---

## Data Flow

### Test Case Generation Flow

```
User Upload Requirement
    ↓
DocumentParser (Parse file)
    ↓
Requirement Model (Store in DB)
    ↓
User Select Requirement
    ↓
AIService (Generate test cases)
    ↓
TestCase Model (Store in DB)
    ↓
Display to User
```

### Compliance Validation Flow

```
User Select Requirements & Standards
    ↓
ComplianceValidator (Analyze)
    ↓
Generate Report
    ↓
ComplianceReport Model (Store)
    ↓
Display Report to User
```

### ALM Integration Flow

```
User Select Test Cases & Platform
    ↓
ALMIntegration Service (Connect)
    ↓
Sync Test Cases
    ↓
Update Sync Status
    ↓
Display Results
```

---

## Dependencies

### Backend
- Express.js - Web framework
- Mongoose - MongoDB ODM
- JWT - Authentication
- bcryptjs - Password hashing
- Multer - File uploads
- google-generative-ai - Gemini API
- pdf-parse - PDF parsing
- mammoth - Word parsing
- xml2js - XML parsing
- axios - HTTP client
- Helmet - Security headers
- Morgan - Logging

### Frontend
- React - UI library
- React Router - Navigation
- Material-UI - Component library
- Axios - HTTP client
- Emotion - CSS-in-JS

---

## Configuration Files

### .env (Backend)
```
MONGO_URI=mongodb://...
GEMINI_API_KEY=...
JWT_SECRET=...
JIRA_URL=...
JIRA_API_TOKEN=...
JIRA_USERNAME=...
POLARION_URL=...
POLARION_API_KEY=...
AZURE_DEVOPS_URL=...
AZURE_DEVOPS_PAT=...
PORT=5000
NODE_ENV=development
```

### package.json (Frontend)
```json
{
  "proxy": "http://localhost:5000"
}
```

---

## Build and Deployment

### Development
- Backend: `npm run server` (with nodemon)
- Frontend: `npm start` (with hot reload)

### Production
- Backend: `npm start`
- Frontend: `npm run build`

---

## Testing Strategy

### Unit Tests
- Controller functions
- Service functions
- Utility functions

### Integration Tests
- API endpoints
- Database operations
- ALM integrations

### E2E Tests
- User workflows
- Complete feature flows
- Error scenarios

---

## Performance Considerations

### Backend
- Database indexing on frequently queried fields
- Connection pooling for MongoDB
- Caching for compliance standards
- Async operations for file processing

### Frontend
- Code splitting with React.lazy
- Image optimization
- Bundle size optimization
- Virtual scrolling for large lists

---

## Security Measures

- JWT token-based authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation and sanitization
- Secure headers with Helmet
- Environment variable protection
- File upload validation
- SQL injection prevention (MongoDB)
- XSS protection

---

## Monitoring and Logging

- Morgan for HTTP request logging
- Console logging for errors
- Database query logging
- API response logging
- Error stack traces
- Audit trail for compliance

---

## Future Expansion Points

- Additional ALM platform support
- Advanced analytics dashboard
- Machine learning for test optimization
- Real-time collaboration features
- Mobile application
- Advanced reporting with visualizations
- Webhook integrations
- Custom compliance standards
