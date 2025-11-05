const express = require('express');
const TestCase = require('../models/TestCase');
const Requirement = require('../models/Requirement');
const authMiddleware = require('../middleware/auth');
const aiService = require('../services/aiService');
const demoStorage = require('../services/demoStorage');

const router = express.Router();

// Fallback function to generate basic test cases when AI service fails
function generateFallbackTestCases(requirement) {
  return [
    {
      title: `Test Case 1: Verify ${requirement.title} - Basic Functionality`,
      description: `Verify basic functionality of: ${requirement.title}`,
      preconditions: ['System is running', 'User is logged in', 'Required data is available'],
      steps: [
        { stepNumber: 1, action: 'Navigate to the feature', expectedResult: 'Feature page loads successfully' },
        { stepNumber: 2, action: 'Perform the required action', expectedResult: 'Action completes without errors' },
        { stepNumber: 3, action: 'Verify the result', expectedResult: 'Result matches expected outcome' }
      ],
      postconditions: ['System returns to normal state', 'Data is persisted correctly'],
      testData: { input: 'valid_data', expected: 'success' },
      expectedOutcome: 'Test passes - Feature works as expected',
      priority: 'High',
      complianceStandards: requirement.standards || []
    },
    {
      title: `Test Case 2: Verify ${requirement.title} - Error Handling`,
      description: `Verify error handling for: ${requirement.title}`,
      preconditions: ['System is running', 'User is logged in'],
      steps: [
        { stepNumber: 1, action: 'Attempt to perform action with invalid data', expectedResult: 'System displays error message' },
        { stepNumber: 2, action: 'Verify error message is clear', expectedResult: 'Error message is user-friendly' },
        { stepNumber: 3, action: 'Verify system state is unchanged', expectedResult: 'System remains stable' }
      ],
      postconditions: ['Error is logged', 'System is ready for next action'],
      testData: { input: 'invalid_data', expected: 'error' },
      expectedOutcome: 'Test passes - Error handling works correctly',
      priority: 'Medium',
      complianceStandards: requirement.standards || []
    },
    {
      title: `Test Case 3: Verify ${requirement.title} - Edge Cases`,
      description: `Verify edge cases for: ${requirement.title}`,
      preconditions: ['System is running', 'User is logged in'],
      steps: [
        { stepNumber: 1, action: 'Test with boundary values', expectedResult: 'System handles boundary values' },
        { stepNumber: 2, action: 'Test with empty/null values', expectedResult: 'System handles gracefully' },
        { stepNumber: 3, action: 'Verify compliance standards', expectedResult: 'All standards are met' }
      ],
      postconditions: ['All edge cases handled', 'System remains stable'],
      testData: { input: 'edge_case', expected: 'handled' },
      expectedOutcome: 'Test passes - Edge cases are handled correctly',
      priority: 'Medium',
      complianceStandards: requirement.standards || []
    }
  ];
}

// Generate test cases from requirement
router.post('/generate', authMiddleware, async (req, res) => {
  try {
    const { requirementId, standards } = req.body;

    if (!requirementId) {
      return res.status(400).json({ error: 'Requirement ID required' });
    }

    const requirement = demoStorage.requirements[requirementId];
    if (!requirement) {
      return res.status(404).json({ error: 'Requirement not found' });
    }

    // Generate test cases using AI service with fallback
    let aiGeneratedTestCases = [];
    try {
      aiGeneratedTestCases = await aiService.generateTestCases(requirement, standards || requirement.standards || []);
    } catch (aiError) {
      console.warn('AI service failed, using fallback test cases:', aiError.message);
      // Fallback: generate basic test cases
      aiGeneratedTestCases = generateFallbackTestCases(requirement);
    }
    
    const savedTestCases = [];
    for (let i = 0; i < aiGeneratedTestCases.length; i++) {
      const testCaseId = `TC-${Date.now()}-${i}`;
      const aiTestCase = aiGeneratedTestCases[i];
      
      const testCase = {
        _id: testCaseId,
        testCaseId,
        title: aiTestCase.title || `Test Case ${i + 1}: ${requirement.title}`,
        description: aiTestCase.description || `Automated test for requirement: ${requirement.title}`,
        requirementId,
        preconditions: aiTestCase.preconditions || ['System is running', 'User is logged in'],
        steps: aiTestCase.steps || ['Step 1: Navigate to feature', 'Step 2: Perform action', 'Step 3: Verify result'],
        postconditions: aiTestCase.postconditions || ['System returns to normal state'],
        testData: aiTestCase.testData || { input: 'sample', expected: 'result' },
        expectedOutcome: aiTestCase.expectedOutcome || 'Test passes successfully',
        priority: aiTestCase.priority || 'Medium',
        complianceStandards: aiTestCase.complianceStandards || standards || requirement.standards || [],
        traceability: { requirementId, requirementTitle: requirement.title },
        userId: req.userId,
        createdAt: new Date(),
      };

      demoStorage.testCases[testCaseId] = testCase;
      savedTestCases.push(testCase);
    }

    res.status(201).json({
      message: 'Test cases generated successfully',
      testCases: savedTestCases,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all test cases
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userTestCases = Object.values(demoStorage.testCases).filter(
      (tc) => tc.userId === req.userId
    );
    res.json(userTestCases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific test case
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const testCase = demoStorage.testCases[req.params.id];
    if (!testCase) {
      return res.status(404).json({ error: 'Test case not found' });
    }
    res.json(testCase);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update test case
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (!demoStorage.testCases[req.params.id]) {
      return res.status(404).json({ error: 'Test case not found' });
    }
    demoStorage.testCases[req.params.id] = {
      ...demoStorage.testCases[req.params.id],
      ...req.body,
      updatedAt: Date.now(),
    };
    res.json(demoStorage.testCases[req.params.id]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete test case
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    delete demoStorage.testCases[req.params.id];
    res.json({ message: 'Test case deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get test cases by requirement
router.get('/requirement/:requirementId', authMiddleware, async (req, res) => {
  try {
    const testCases = Object.values(demoStorage.testCases).filter(
      (tc) => tc.requirementId === req.params.requirementId && tc.userId === req.userId
    );
    res.json(testCases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
