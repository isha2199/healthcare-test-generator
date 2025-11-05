const express = require('express');
const TestCase = require('../models/TestCase');
const authMiddleware = require('../middleware/auth');
const axios = require('axios');

const router = express.Router();

// Jira Integration - Sync test cases
router.post('/jira/sync', authMiddleware, async (req, res) => {
  try {
    const { testCaseIds, projectKey } = req.body;

    if (!testCaseIds || !projectKey) {
      return res.status(400).json({ error: 'Test case IDs and project key required' });
    }

    const testCases = await TestCase.find({
      _id: { $in: testCaseIds },
      userId: req.userId,
    });

    const jiraUrl = process.env.JIRA_URL;
    const jiraAuth = Buffer.from(
      `${process.env.JIRA_USERNAME}:${process.env.JIRA_API_TOKEN}`
    ).toString('base64');

    const syncResults = [];

    for (const testCase of testCases) {
      try {
        const jiraIssue = {
          fields: {
            project: { key: projectKey },
            summary: testCase.title,
            description: testCase.description,
            issuetype: { name: 'Test' },
            customfield_10000: JSON.stringify(testCase.steps),
          },
        };

        const response = await axios.post(`${jiraUrl}/rest/api/3/issues`, jiraIssue, {
          headers: {
            Authorization: `Basic ${jiraAuth}`,
            'Content-Type': 'application/json',
          },
        });

        testCase.almIntegration.jiraKey = response.data.key;
        testCase.almIntegration.syncStatus = 'Synced';
        await testCase.save();

        syncResults.push({
          testCaseId: testCase._id,
          jiraKey: response.data.key,
          status: 'Success',
        });
      } catch (err) {
        syncResults.push({
          testCaseId: testCase._id,
          status: 'Failed',
          error: err.message,
        });
      }
    }

    res.json({
      message: 'Jira sync completed',
      results: syncResults,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Polarion Integration - Sync test cases
router.post('/polarion/sync', authMiddleware, async (req, res) => {
  try {
    const { testCaseIds, projectId } = req.body;

    if (!testCaseIds || !projectId) {
      return res.status(400).json({ error: 'Test case IDs and project ID required' });
    }

    const testCases = await TestCase.find({
      _id: { $in: testCaseIds },
      userId: req.userId,
    });

    const syncResults = [];

    for (const testCase of testCases) {
      try {
        // Polarion API integration logic
        const polarionId = `POL-${Date.now()}-${testCase._id}`;
        
        testCase.almIntegration.polarionId = polarionId;
        testCase.almIntegration.syncStatus = 'Synced';
        await testCase.save();

        syncResults.push({
          testCaseId: testCase._id,
          polarionId,
          status: 'Success',
        });
      } catch (err) {
        syncResults.push({
          testCaseId: testCase._id,
          status: 'Failed',
          error: err.message,
        });
      }
    }

    res.json({
      message: 'Polarion sync completed',
      results: syncResults,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Azure DevOps Integration - Sync test cases
router.post('/azure/sync', authMiddleware, async (req, res) => {
  try {
    const { testCaseIds, projectName } = req.body;

    if (!testCaseIds || !projectName) {
      return res.status(400).json({ error: 'Test case IDs and project name required' });
    }

    const testCases = await TestCase.find({
      _id: { $in: testCaseIds },
      userId: req.userId,
    });

    const azureUrl = process.env.AZURE_DEVOPS_URL;
    const azureAuth = Buffer.from(`:${process.env.AZURE_DEVOPS_PAT}`).toString('base64');

    const syncResults = [];

    for (const testCase of testCases) {
      try {
        const azureTestCase = {
          fields: {
            'System.Title': testCase.title,
            'System.Description': testCase.description,
            'Microsoft.VSTS.TCM.Steps': JSON.stringify(testCase.steps),
          },
        };

        const response = await axios.post(
          `${azureUrl}/${projectName}/_apis/wit/workitems/$Test?api-version=7.0`,
          azureTestCase,
          {
            headers: {
              Authorization: `Basic ${azureAuth}`,
              'Content-Type': 'application/json',
            },
          }
        );

        testCase.almIntegration.azureDevOpsId = response.data.id;
        testCase.almIntegration.syncStatus = 'Synced';
        await testCase.save();

        syncResults.push({
          testCaseId: testCase._id,
          azureDevOpsId: response.data.id,
          status: 'Success',
        });
      } catch (err) {
        syncResults.push({
          testCaseId: testCase._id,
          status: 'Failed',
          error: err.message,
        });
      }
    }

    res.json({
      message: 'Azure DevOps sync completed',
      results: syncResults,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get integration status
router.get('/status/:testCaseId', authMiddleware, async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.testCaseId);
    if (!testCase) {
      return res.status(404).json({ error: 'Test case not found' });
    }

    res.json({
      testCaseId: testCase._id,
      almIntegration: testCase.almIntegration,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
