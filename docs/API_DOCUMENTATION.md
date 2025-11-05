# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require JWT authentication.

**Header Format**:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User

**POST** `/auth/register`

Create a new user account.

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "organization": "Acme Healthcare"
}
```

**Response**:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "qa_engineer"
  }
}
```

---

### Login

**POST** `/auth/login`

Authenticate and get JWT token.

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response**:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "qa_engineer"
  }
}
```

---

### Get Current User

**GET** `/auth/me`

Get authenticated user details.

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "organization": "Acme Healthcare",
  "role": "qa_engineer"
}
```

---

## Requirements Endpoints

### Upload Requirement

**POST** `/requirements/upload`

Upload a requirement document.

**Request**: Form Data
- `file`: Document file (PDF, DOCX, XML, MD, TXT)
- `title`: Requirement title
- `category`: Functional, Non-Functional, Security, Compliance, Performance
- `priority`: Critical, High, Medium, Low
- `standards`: Comma-separated standards (FDA, IEC62304, ISO9001, ISO13485, ISO27001, GDPR)

**Response**:
```json
{
  "message": "Requirement uploaded successfully",
  "requirement": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "User Authentication",
    "description": "System shall authenticate users...",
    "documentType": "PDF",
    "category": "Security",
    "standards": ["FDA", "ISO27001"],
    "priority": "Critical"
  }
}
```

---

### Get All Requirements

**GET** `/requirements`

Retrieve all requirements for the authenticated user.

**Response**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "User Authentication",
    "description": "System shall authenticate users...",
    "category": "Security",
    "priority": "Critical"
  }
]
```

---

### Get Specific Requirement

**GET** `/requirements/:id`

Retrieve a specific requirement by ID.

---

### Update Requirement

**PUT** `/requirements/:id`

Update requirement details.

**Request Body**:
```json
{
  "title": "Updated Title",
  "status": "Approved"
}
```

---

### Delete Requirement

**DELETE** `/requirements/:id`

Delete a requirement.

---

## Test Cases Endpoints

### Generate Test Cases

**POST** `/testcases/generate`

Generate test cases from a requirement using AI.

**Request Body**:
```json
{
  "requirementId": "507f1f77bcf86cd799439011",
  "standards": ["FDA", "ISO27001"]
}
```

**Response**:
```json
{
  "message": "Test cases generated successfully",
  "testCases": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "testCaseId": "TC-1699000000-0",
      "title": "Valid User Login",
      "description": "Test successful user login with valid credentials",
      "preconditions": ["User account exists", "System is running"],
      "steps": [
        {
          "stepNumber": 1,
          "action": "Enter valid username",
          "expectedResult": "Username field accepts input"
        }
      ],
      "priority": "High",
      "status": "Draft"
    }
  ]
}
```

---

### Get All Test Cases

**GET** `/testcases`

Retrieve all test cases for the authenticated user.

---

### Get Specific Test Case

**GET** `/testcases/:id`

Retrieve a specific test case by ID.

---

### Update Test Case

**PUT** `/testcases/:id`

Update test case details.

**Request Body**:
```json
{
  "status": "Ready",
  "priority": "Critical"
}
```

---

### Delete Test Case

**DELETE** `/testcases/:id`

Delete a test case.

---

### Get Test Cases by Requirement

**GET** `/testcases/requirement/:requirementId`

Retrieve all test cases for a specific requirement.

---

## Compliance Endpoints

### Validate Compliance

**POST** `/compliance/validate`

Validate compliance against selected standards.

**Request Body**:
```json
{
  "requirementIds": ["507f1f77bcf86cd799439011"],
  "testCaseIds": ["507f1f77bcf86cd799439012"],
  "standards": ["FDA", "ISO27001"]
}
```

**Response**:
```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "standards": [
    {
      "standard": "FDA",
      "requirementCoverage": 85,
      "testCaseCompliance": 90,
      "findings": []
    }
  ],
  "overallCompliance": 87,
  "findings": [],
  "recommendations": []
}
```

---

### Save Compliance Report

**POST** `/compliance/report`

Save a compliance report.

**Request Body**:
```json
{
  "title": "FDA Compliance Report",
  "standard": "FDA",
  "requirementIds": ["507f1f77bcf86cd799439011"],
  "testCaseIds": ["507f1f77bcf86cd799439012"],
  "findings": [],
  "riskAssessment": {
    "riskLevel": "Low",
    "mitigationStrategies": []
  }
}
```

---

### Get All Compliance Reports

**GET** `/compliance`

Retrieve all compliance reports for the authenticated user.

---

### Get Specific Compliance Report

**GET** `/compliance/:id`

Retrieve a specific compliance report by ID.

---

### Get Supported Standards

**GET** `/compliance/standards/list`

Get list of supported compliance standards.

**Response**:
```json
[
  {
    "code": "FDA",
    "name": "FDA 21 CFR Part 11",
    "description": "Electronic Records; Electronic Signatures"
  }
]
```

---

## ALM Integration Endpoints

### Sync to Jira

**POST** `/integrations/jira/sync`

Sync test cases to Jira.

**Request Body**:
```json
{
  "testCaseIds": ["507f1f77bcf86cd799439012"],
  "projectKey": "PROJ"
}
```

**Response**:
```json
{
  "message": "Jira sync completed",
  "results": [
    {
      "testCaseId": "507f1f77bcf86cd799439012",
      "jiraKey": "PROJ-123",
      "status": "Success"
    }
  ]
}
```

---

### Sync to Polarion

**POST** `/integrations/polarion/sync`

Sync test cases to Polarion.

**Request Body**:
```json
{
  "testCaseIds": ["507f1f77bcf86cd799439012"],
  "projectId": "proj123"
}
```

---

### Sync to Azure DevOps

**POST** `/integrations/azure/sync`

Sync test cases to Azure DevOps.

**Request Body**:
```json
{
  "testCaseIds": ["507f1f77bcf86cd799439012"],
  "projectName": "MyProject"
}
```

---

### Get Integration Status

**GET** `/integrations/status/:testCaseId`

Get ALM integration status for a test case.

**Response**:
```json
{
  "testCaseId": "507f1f77bcf86cd799439012",
  "almIntegration": {
    "jiraKey": "PROJ-123",
    "polarionId": "POL-123",
    "azureDevOpsId": "456",
    "syncStatus": "Synced"
  }
}
```

---

## Error Responses

### 400 Bad Request

```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized

```json
{
  "error": "Invalid token"
}
```

### 404 Not Found

```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error

```json
{
  "error": "Internal Server Error",
  "message": "Detailed error message"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. Production deployment should include rate limiting.

---

## Pagination

Pagination will be added in future versions for large datasets.
