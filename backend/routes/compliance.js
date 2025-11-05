const express = require('express');
const ComplianceReport = require('../models/ComplianceReport');
const Requirement = require('../models/Requirement');
const TestCase = require('../models/TestCase');
const authMiddleware = require('../middleware/auth');
const complianceValidator = require('../services/complianceValidator');
const demoStorage = require('../services/demoStorage');

const router = express.Router();

// Validate compliance
router.post('/validate', authMiddleware, async (req, res) => {
  try {
    const { requirementIds, testCaseIds, standards } = req.body;

    if (!standards || standards.length === 0) {
      return res.status(400).json({ error: 'At least one standard required' });
    }

    // Get requirements from demo storage
    const requirements = (requirementIds || [])
      .map(id => demoStorage.requirements[id])
      .filter(r => r && r.userId === req.userId);

    // Get test cases from demo storage
    const testCases = (testCaseIds || [])
      .map(id => demoStorage.testCases[id])
      .filter(tc => tc && tc.userId === req.userId);

    // Generate compliance report
    const report = complianceValidator.generateComplianceReport(
      requirements,
      testCases,
      standards
    );

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save compliance report
router.post('/report', authMiddleware, async (req, res) => {
  try {
    const {
      title,
      standard,
      requirementIds,
      testCaseIds,
      findings,
      riskAssessment,
    } = req.body;

    const reportId = `CR-${Date.now()}`;
    const complianceReport = {
      _id: reportId,
      reportId,
      title,
      standard,
      requirementIds,
      testCaseIds,
      findings,
      riskAssessment,
      userId: req.userId,
      createdAt: new Date(),
    };

    demoStorage.complianceReports[reportId] = complianceReport;

    res.status(201).json({
      message: 'Compliance report saved',
      report: complianceReport,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all compliance reports
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userReports = Object.values(demoStorage.complianceReports).filter(
      (report) => report.userId === req.userId
    );
    res.json(userReports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific compliance report
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const report = demoStorage.complianceReports[req.params.id];
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get supported standards
router.get('/standards/list', (req, res) => {
  const standards = [
    {
      code: 'FDA',
      name: 'FDA 21 CFR Part 11',
      description: 'Electronic Records; Electronic Signatures',
    },
    {
      code: 'IEC62304',
      name: 'IEC 62304',
      description: 'Medical device software lifecycle processes',
    },
    {
      code: 'ISO9001',
      name: 'ISO 9001',
      description: 'Quality management systems',
    },
    {
      code: 'ISO13485',
      name: 'ISO 13485',
      description: 'Medical devices - Quality management systems',
    },
    {
      code: 'ISO27001',
      name: 'ISO 27001',
      description: 'Information security management systems',
    },
    {
      code: 'GDPR',
      name: 'GDPR',
      description: 'General Data Protection Regulation',
    },
  ];

  res.json(standards);
});

module.exports = router;
