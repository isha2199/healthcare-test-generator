const TestCase = require('../models/TestCase');
const Requirement = require('../models/Requirement');
const aiService = require('../services/aiService');

exports.generateTestCases = async (req, res) => {
  try {
    const { requirementId, standards } = req.body;

    if (!requirementId) {
      return res.status(400).json({ error: 'Requirement ID required' });
    }

    const requirement = await Requirement.findById(requirementId);
    if (!requirement) {
      return res.status(404).json({ error: 'Requirement not found' });
    }

    const generatedTestCases = await aiService.generateTestCases(
      requirement,
      standards || requirement.standards
    );

    const savedTestCases = [];
    for (let i = 0; i < generatedTestCases.length; i++) {
      const testCaseData = generatedTestCases[i];
      const testCase = new TestCase({
        testCaseId: `TC-${Date.now()}-${i}`,
        title: testCaseData.title,
        description: testCaseData.description,
        requirementId,
        preconditions: testCaseData.preconditions || [],
        steps: testCaseData.steps || [],
        postconditions: testCaseData.postconditions || [],
        testData: testCaseData.testData || {},
        expectedOutcome: testCaseData.expectedOutcome,
        priority: testCaseData.priority || 'Medium',
        complianceStandards: testCaseData.complianceStandards || standards || [],
        traceability: {
          requirementId,
          requirementTitle: requirement.title,
        },
        userId: req.userId,
      });

      await testCase.save();
      savedTestCases.push(testCase);
    }

    res.status(201).json({
      message: 'Test cases generated successfully',
      testCases: savedTestCases,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllTestCases = async (req, res) => {
  try {
    const testCases = await TestCase.find({ userId: req.userId })
      .populate('requirementId');
    res.json(testCases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTestCaseById = async (req, res) => {
  try {
    const testCase = await TestCase.findById(req.params.id)
      .populate('requirementId');
    if (!testCase) {
      return res.status(404).json({ error: 'Test case not found' });
    }
    res.json(testCase);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTestCase = async (req, res) => {
  try {
    const testCase = await TestCase.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(testCase);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTestCase = async (req, res) => {
  try {
    await TestCase.findByIdAndDelete(req.params.id);
    res.json({ message: 'Test case deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTestCasesByRequirement = async (req, res) => {
  try {
    const testCases = await TestCase.find({
      requirementId: req.params.requirementId,
      userId: req.userId,
    });
    res.json(testCases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
