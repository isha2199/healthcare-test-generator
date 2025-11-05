# ALM Integration Guide

## Overview

The Healthcare Test Case Generator integrates with three major ALM (Application Lifecycle Management) platforms:

1. **Jira** (Atlassian)
2. **Polarion** (Siemens)
3. **Azure DevOps** (Microsoft)

This guide provides step-by-step instructions for integrating with each platform.

---

## Jira Integration

### Prerequisites

- Jira Cloud or Server instance
- Jira API token
- Jira project with appropriate permissions

### Setup Instructions

#### Step 1: Generate Jira API Token

1. Log in to your Jira account
2. Go to **Settings** → **Security** → **API tokens**
3. Click **Create API token**
4. Copy the generated token

#### Step 2: Configure Environment Variables

Update your `.env` file:

```
JIRA_URL=https://your-instance.atlassian.net
JIRA_USERNAME=your-email@example.com
JIRA_API_TOKEN=your-generated-api-token
```

#### Step 3: Create Jira Project

1. Create a new Jira project or use an existing one
2. Note the **Project Key** (e.g., `PROJ`)

#### Step 4: Sync Test Cases

1. In the Healthcare Test Generator, go to **ALM Integration**
2. Select test cases to sync
3. Click **Sync Selected**
4. Choose **Jira** tab
5. Enter your **Project Key**
6. Click **Sync**

### Jira Custom Fields

The system creates/uses the following custom fields:

- **Test Steps**: Stores test case steps
- **Preconditions**: Test case preconditions
- **Expected Outcome**: Expected result
- **Compliance Standards**: Associated standards

### Troubleshooting

**Issue**: "Invalid credentials"
- **Solution**: Verify API token and username are correct

**Issue**: "Project not found"
- **Solution**: Ensure project key is correct and user has access

**Issue**: "Custom field not found"
- **Solution**: Create custom fields in Jira or contact Jira administrator

---

## Polarion Integration

### Prerequisites

- Polarion ALM instance
- Polarion API key
- Polarion project access

### Setup Instructions

#### Step 1: Generate Polarion API Key

1. Log in to Polarion
2. Go to **Administration** → **Users**
3. Select your user
4. Generate API key in **Security** section
5. Copy the API key

#### Step 2: Configure Environment Variables

Update your `.env` file:

```
POLARION_URL=https://your-polarion-instance.com
POLARION_API_KEY=your-generated-api-key
```

#### Step 3: Create Polarion Project

1. Create a new Polarion project or use an existing one
2. Note the **Project ID**

#### Step 4: Sync Test Cases

1. In the Healthcare Test Generator, go to **ALM Integration**
2. Select test cases to sync
3. Click **Sync Selected**
4. Choose **Polarion** tab
5. Enter your **Project ID**
6. Click **Sync**

### Polarion Test Case Mapping

The system maps to Polarion's test case structure:

- **Title** → Test case name
- **Description** → Test case description
- **Steps** → Test case steps
- **Preconditions** → Test case preconditions
- **Expected Outcome** → Expected result

### Troubleshooting

**Issue**: "Authentication failed"
- **Solution**: Verify API key and Polarion URL are correct

**Issue**: "Project not accessible"
- **Solution**: Ensure user has project access in Polarion

**Issue**: "Test case creation failed"
- **Solution**: Check Polarion project permissions and quota

---

## Azure DevOps Integration

### Prerequisites

- Azure DevOps organization
- Personal Access Token (PAT)
- Azure DevOps project

### Setup Instructions

#### Step 1: Generate Personal Access Token

1. Log in to Azure DevOps
2. Go to **User Settings** → **Personal access tokens**
3. Click **New Token**
4. Configure scopes:
   - **Work Items**: Read & Write
   - **Test Management**: Read & Write
5. Copy the generated token

#### Step 2: Configure Environment Variables

Update your `.env` file:

```
AZURE_DEVOPS_URL=https://dev.azure.com/your-organization
AZURE_DEVOPS_PAT=your-personal-access-token
```

#### Step 3: Create Azure DevOps Project

1. Create a new Azure DevOps project or use an existing one
2. Note the **Project Name**

#### Step 4: Sync Test Cases

1. In the Healthcare Test Generator, go to **ALM Integration**
2. Select test cases to sync
3. Click **Sync Selected**
4. Choose **Azure DevOps** tab
5. Enter your **Project Name**
6. Click **Sync**

### Azure DevOps Test Case Mapping

The system maps to Azure DevOps work items:

- **Title** → Work item title
- **Description** → Work item description
- **Steps** → Test steps field
- **Preconditions** → Preconditions field
- **Expected Outcome** → Expected result field

### Troubleshooting

**Issue**: "Invalid PAT"
- **Solution**: Verify PAT is valid and hasn't expired

**Issue**: "Project not found"
- **Solution**: Ensure project name is correct and user has access

**Issue**: "Work item creation failed"
- **Solution**: Check Azure DevOps project settings and permissions

---

## Multi-Platform Sync

### Sync to Multiple Platforms

You can sync the same test cases to multiple ALM platforms:

1. Select test cases
2. Click **Sync Selected**
3. Sync to Jira (creates Jira issues)
4. Sync to Polarion (creates Polarion test cases)
5. Sync to Azure DevOps (creates Azure work items)

### Sync Status Tracking

Each test case displays sync status:

- **Not Synced**: Test case hasn't been synced
- **Synced**: Test case is synchronized
- **Out of Sync**: Test case has been modified locally

### Updating Synced Test Cases

When you update a test case:

1. The local version is updated
2. Status changes to **Out of Sync**
3. You can re-sync to update the ALM platform

---

## Best Practices

### Before Syncing

- Review test cases for completeness
- Ensure all required fields are filled
- Verify compliance standards are assigned
- Check test case priorities

### During Sync

- Start with a small batch of test cases
- Monitor sync progress
- Check for errors in sync results

### After Sync

- Verify test cases appear in ALM platform
- Check that all fields were mapped correctly
- Update test cases in ALM if needed
- Keep local and ALM versions in sync

---

## Troubleshooting Common Issues

### Connection Issues

**Problem**: Cannot connect to ALM platform

**Solutions**:
1. Verify URL is correct
2. Check internet connectivity
3. Verify firewall/proxy settings
4. Ensure credentials are valid

### Authentication Issues

**Problem**: Authentication fails

**Solutions**:
1. Verify API token/PAT is valid
2. Check token hasn't expired
3. Verify user has necessary permissions
4. Regenerate token if needed

### Sync Issues

**Problem**: Test cases fail to sync

**Solutions**:
1. Check test case has all required fields
2. Verify project exists and is accessible
3. Check ALM platform quota/limits
4. Review error messages for details

### Mapping Issues

**Problem**: Fields not mapped correctly

**Solutions**:
1. Verify field names in ALM platform
2. Check custom field configuration
3. Ensure field types match
4. Contact ALM administrator if needed

---

## Security Considerations

### API Keys and Tokens

- Store credentials in `.env` file (never commit to git)
- Rotate tokens regularly
- Use minimal required permissions
- Monitor token usage

### Data Protection

- Ensure HTTPS is used for all connections
- Validate all input data
- Sanitize test case content
- Comply with data protection regulations

### Audit Trail

- Log all sync operations
- Track who synced what and when
- Maintain audit trail for compliance
- Review logs regularly

---

## Support and Resources

### Jira Resources
- [Jira API Documentation](https://developer.atlassian.com/cloud/jira/rest/v3/)
- [Jira Cloud Support](https://support.atlassian.com/jira-cloud/)

### Polarion Resources
- [Polarion API Documentation](https://polarion.plm.automation.siemens.com/wiki/display/POLHELP)
- [Polarion Support](https://support.sw.siemens.com/)

### Azure DevOps Resources
- [Azure DevOps API Documentation](https://docs.microsoft.com/en-us/rest/api/azure/devops/)
- [Azure DevOps Support](https://dev.azure.com/support)

---

## Contact Support

For integration issues or questions, contact the development team or submit an issue in the project repository.
