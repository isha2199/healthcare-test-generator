# System Architecture

## Overview

The Healthcare Test Case Generator is a full-stack web application with a modular, scalable architecture designed to handle healthcare software testing requirements.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  React Frontend (Port 3000)                              │   │
│  │  ├─ Login/Register Pages                                │   │
│  │  ├─ Dashboard                                           │   │
│  │  ├─ Requirement Upload                                 │   │
│  │  ├─ Test Case Generator                                │   │
│  │  ├─ Compliance Checker                                 │   │
│  │  ├─ ALM Integration                                    │   │
│  │  └─ Reports                                            │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTPS
┌─────────────────────────────────────────────────────────────────┐
│                      API GATEWAY LAYER                           │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Express.js Server (Port 5000)                           │   │
│  │  ├─ CORS & Security Headers                             │   │
│  │  ├─ Request Logging (Morgan)                            │   │
│  │  ├─ Error Handling                                      │   │
│  │  └─ Rate Limiting (Ready)                               │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Routes & Controllers                                    │   │
│  │  ├─ /api/auth                                           │   │
│  │  ├─ /api/requirements                                   │   │
│  │  ├─ /api/testcases                                      │   │
│  │  ├─ /api/compliance                                     │   │
│  │  └─ /api/integrations                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Services                                                │   │
│  │  ├─ AI Service (Gemini)                                 │   │
│  │  ├─ Document Parser                                     │   │
│  │  ├─ Compliance Validator                                │   │
│  │  └─ ALM Integration                                     │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                     DATA ACCESS LAYER                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Mongoose Models                                         │   │
│  │  ├─ User                                                │   │
│  │  ├─ Requirement                                         │   │
│  │  ├─ TestCase                                            │   │
│  │  └─ ComplianceReport                                    │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    PERSISTENCE LAYER                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  MongoDB Database                                        │   │
│  │  ├─ Collections                                          │   │
│  │  ├─ Indexes                                              │   │
│  │  └─ Replication (Optional)                               │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘

                    EXTERNAL INTEGRATIONS
                              ↓
    ┌──────────────────────────┬──────────────────────────┐
    ↓                          ↓                          ↓
┌─────────────┐        ┌──────────────┐        ┌──────────────┐
│ Google      │        │ Jira         │        │ Polarion     │
│ Gemini API  │        │ REST API     │        │ REST API     │
└─────────────┘        └──────────────┘        └──────────────┘
                              ↓
                    ┌──────────────────┐
                    │ Azure DevOps     │
                    │ REST API         │
                    └──────────────────┘
```

---

## Component Architecture

### Frontend Architecture

```
React Application
├── App.js (Root Component)
│   ├── Router Configuration
│   ├── Theme Provider (Material-UI)
│   └── Authentication Context
│
├── Pages (Full-page components)
│   ├── Login.js
│   ├── Dashboard.js
│   ├── UploadRequirements.js
│   ├── TestCaseGenerator.js
│   ├── ComplianceChecker.js
│   ├── ALMIntegration.js
│   └── Reports.js
│
├── Components (Reusable UI)
│   ├── Navbar.js
│   ├── DocumentUploader.js
│   ├── TestCaseViewer.js
│   ├── ComplianceMatrix.js
│   └── ALMConnector.js
│
└── Services
    └── api.js (Axios configuration)
```

### Backend Architecture

```
Express Application
├── server.js (Entry point)
│
├── Routes
│   ├── auth.js
│   ├── requirements.js
│   ├── testCases.js
│   ├── compliance.js
│   └── integrations.js
│
├── Controllers
│   ├── authController.js
│   ├── requirementController.js
│   ├── testCaseController.js
│   └── complianceController.js
│
├── Services
│   ├── aiService.js
│   ├── documentParser.js
│   ├── complianceValidator.js
│   └── almIntegration.js
│
├── Models
│   ├── User.js
│   ├── Requirement.js
│   ├── TestCase.js
│   └── ComplianceReport.js
│
└── Middleware
    ├── auth.js
    └── errorHandler.js
```

---

## Data Flow Architecture

### Request-Response Flow

```
Client Request
    ↓
Express Middleware (CORS, Logging)
    ↓
Route Handler
    ↓
Authentication Middleware (JWT Verification)
    ↓
Controller Function
    ↓
Service Layer (Business Logic)
    ↓
Database Query (Mongoose)
    ↓
MongoDB
    ↓
Response Data
    ↓
Client Response
```

### Test Case Generation Flow

```
User Uploads Requirement
    ↓
DocumentParser.parseDocument()
    ├─ Detect file type
    ├─ Parse content
    └─ Extract text
    ↓
Requirement Model.save()
    ↓
User Requests Test Case Generation
    ↓
AIService.generateTestCases()
    ├─ Build prompt with requirement
    ├─ Call Google Gemini API
    └─ Parse AI response
    ↓
TestCase Model.save() (Multiple)
    ↓
Return Generated Test Cases
```

### Compliance Validation Flow

```
User Selects Requirements & Standards
    ↓
ComplianceValidator.generateComplianceReport()
    ├─ Validate Requirements
    ├─ Validate Test Cases
    ├─ Calculate Coverage
    ├─ Identify Gaps
    └─ Generate Findings
    ↓
ComplianceReport Model.save()
    ↓
Return Compliance Report
```

### ALM Integration Flow

```
User Selects Test Cases & Platform
    ↓
ALMIntegration Service
    ├─ Authenticate with ALM
    ├─ Prepare test case data
    └─ Map to ALM format
    ↓
ALM API Call
    ├─ Create Issue/Test Case
    └─ Get ID
    ↓
Update TestCase.almIntegration
    ↓
Return Sync Results
```

---

## Database Schema Architecture

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (indexed, unique),
  password: String (hashed),
  organization: String,
  role: String,
  createdAt: Date
}
```

### Requirement Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  documentType: String,
  category: String,
  standards: [String],
  priority: String,
  status: String,
  userId: ObjectId (indexed),
  organizationId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### TestCase Collection
```javascript
{
  _id: ObjectId,
  testCaseId: String (indexed, unique),
  title: String,
  description: String,
  requirementId: ObjectId (indexed),
  preconditions: [String],
  steps: [{stepNumber, action, expectedResult}],
  postconditions: [String],
  testData: Mixed,
  expectedOutcome: String,
  priority: String,
  status: String,
  complianceStandards: [String],
  traceability: {requirementId, requirementTitle, linkedTestCases},
  almIntegration: {jiraKey, polarionId, azureDevOpsId, syncStatus},
  userId: ObjectId (indexed),
  createdAt: Date,
  updatedAt: Date
}
```

### ComplianceReport Collection
```javascript
{
  _id: ObjectId,
  reportId: String (indexed, unique),
  title: String,
  standard: String,
  requirementIds: [ObjectId],
  testCaseIds: [ObjectId],
  complianceStatus: String,
  coverage: {totalRequirements, coveredRequirements, coveragePercentage},
  findings: [{findingId, severity, description, recommendation, status}],
  riskAssessment: {riskLevel, mitigationStrategies},
  userId: ObjectId (indexed),
  generatedAt: Date,
  updatedAt: Date
}
```

---

## API Architecture

### REST Endpoints Structure

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── GET /me
│
├── /requirements
│   ├── POST /upload
│   ├── GET /
│   ├── GET /:id
│   ├── PUT /:id
│   └── DELETE /:id
│
├── /testcases
│   ├── POST /generate
│   ├── GET /
│   ├── GET /:id
│   ├── PUT /:id
│   ├── DELETE /:id
│   └── GET /requirement/:requirementId
│
├── /compliance
│   ├── POST /validate
│   ├── POST /report
│   ├── GET /
│   ├── GET /:id
│   └── GET /standards/list
│
└── /integrations
    ├── POST /jira/sync
    ├── POST /polarion/sync
    ├── POST /azure/sync
    └── GET /status/:testCaseId
```

---

## Security Architecture

### Authentication Flow

```
User Login
    ↓
Verify Credentials
    ↓
Generate JWT Token
    ↓
Return Token to Client
    ↓
Client Stores Token (localStorage)
    ↓
Subsequent Requests
    ├─ Include Token in Header
    ├─ Verify Token Signature
    ├─ Check Token Expiration
    └─ Verify User Permissions
```

### Data Protection

- **Passwords**: bcrypt hashing with salt rounds
- **Sensitive Data**: Encrypted at rest
- **API Keys**: Environment variables (not in code)
- **File Uploads**: Validated and sanitized
- **Database**: Connection pooling with authentication

### API Security

- **CORS**: Configured for trusted domains
- **Headers**: Helmet.js for security headers
- **Rate Limiting**: Ready for implementation
- **Input Validation**: Express validator
- **Error Handling**: No sensitive data in errors

---

## Scalability Architecture

### Horizontal Scaling

```
Load Balancer
    ├─ Server 1
    ├─ Server 2
    ├─ Server 3
    └─ Server N
    
All connected to:
    └─ MongoDB Replica Set
```

### Vertical Scaling

- Increase server resources (CPU, RAM)
- Database indexing optimization
- Connection pooling
- Caching layer (Redis - future)

### Performance Optimization

- Database indexes on frequently queried fields
- Pagination for large datasets
- Lazy loading in frontend
- Code splitting in React
- Async operations in backend

---

## Deployment Architecture

### Development Environment

```
Local Machine
├─ Backend (localhost:5000)
├─ Frontend (localhost:3000)
└─ MongoDB (local or Atlas)
```

### Production Environment

```
Cloud Provider (AWS/GCP/Azure)
├─ Frontend
│   ├─ Static hosting (S3/Cloud Storage)
│   └─ CDN (CloudFront/Cloud CDN)
│
├─ Backend
│   ├─ Container (Docker)
│   ├─ Orchestration (Kubernetes)
│   └─ Load Balancer
│
├─ Database
│   ├─ MongoDB Atlas
│   ├─ Automated backups
│   └─ Replication
│
└─ External Services
    ├─ Google Gemini API
    ├─ Jira/Polarion/Azure APIs
    └─ Monitoring & Logging
```

---

## Integration Architecture

### Google Gemini Integration

```
Request
    ↓
AIService.generateTestCases()
    ├─ Build prompt
    ├─ Call Gemini API
    ├─ Parse response
    └─ Validate output
    ↓
Response
```

### ALM Integration

```
Test Cases
    ↓
ALMIntegration Service
    ├─ Authenticate
    ├─ Format data
    ├─ Create issues/cases
    └─ Update sync status
    ↓
ALM Platform
```

---

## Error Handling Architecture

### Error Flow

```
Error Occurs
    ↓
Catch Block
    ├─ Log error
    ├─ Format error message
    └─ Determine HTTP status
    ↓
Error Middleware
    ├─ Add context
    └─ Send response
    ↓
Client Receives Error
    ├─ Display user-friendly message
    └─ Log for debugging
```

---

## Monitoring & Logging Architecture

### Logging Strategy

- **HTTP Requests**: Morgan middleware
- **Errors**: Console and file logging
- **Database**: Query logging
- **API Calls**: Request/response logging
- **Audit Trail**: User actions logging

### Monitoring Points

- Server health
- Database connection
- API response times
- Error rates
- User activity
- Resource usage

---

## Future Architecture Enhancements

### Phase 2

- **Caching Layer**: Redis for frequently accessed data
- **Message Queue**: RabbitMQ for async operations
- **Search Engine**: Elasticsearch for advanced search
- **Analytics**: BigQuery integration

### Phase 3

- **Microservices**: Separate services for different domains
- **API Gateway**: Kong or similar
- **Service Mesh**: Istio for service communication
- **Advanced Monitoring**: Prometheus + Grafana

### Phase 4

- **Machine Learning**: TensorFlow for test optimization
- **Real-time Collaboration**: WebSocket integration
- **Mobile Backend**: API optimization for mobile
- **Advanced Security**: OAuth 2.0, SAML support

---

## Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | React, Material-UI, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| AI | Google Gemini API |
| File Processing | pdf-parse, mammoth, xml2js |
| ALM Integration | Jira, Polarion, Azure DevOps APIs |
| Security | Helmet, CORS, bcrypt |
| Logging | Morgan |
| File Upload | Multer |

---

## Conclusion

The Healthcare Test Case Generator architecture is designed to be:

- **Scalable**: Horizontal and vertical scaling capabilities
- **Secure**: Multiple layers of security
- **Maintainable**: Clear separation of concerns
- **Extensible**: Easy to add new features
- **Reliable**: Error handling and logging
- **Performant**: Optimized queries and caching

This architecture supports the current requirements and provides a foundation for future enhancements.
