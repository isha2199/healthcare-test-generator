const ComplianceReport = require('../models/ComplianceReport');
const Requirement = require('../models/Requirement');
const TestCase = require('../models/TestCase');
const complianceValidator = require('../services/complianceValidator');

exports.validateCompliance = async (req, res) => {
  try {
    const { requirementIds, testCaseIds, standards } = req.body;

    if (!standards || standards.length === 0) {
      return res.status(400).json({ error: 'At least one standard required' });
    }

    const requirements = await Requirement.find({
      _id: { $in: requirementIds || [] },
      userId: req.userId,
    });

    const testCases = await TestCase.find({
      _id: { $in: testCaseIds || [] },
      userId: req.userId,
    });

    const report = complianceValidator.generateComplianceReport(
      requirements,
      testCases,
      standards
    );

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.saveComplianceReport = async (req, res) => {
  try {
    const {
      title,
      standard,
      requirementIds,
      testCaseIds,
      findings,
      riskAssessment,
    } = req.body;

    const complianceReport = new ComplianceReport({
      reportId: `CR-${Date.now()}`,
      title,
      standard,
      requirementIds,
      testCaseIds,
      findings,
      riskAssessment,
      userId: req.userId,
    });

    await complianceReport.save();

    res.status(201).json({
      message: 'Compliance report saved',
      report: complianceReport,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllReports = async (req, res) => {
  try {
    const reports = await ComplianceReport.find({ userId: req.userId })
      .populate('requirementIds')
      .populate('testCaseIds');
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getReportById = async (req, res) => {
  try {
    const report = await ComplianceReport.findById(req.params.id)
      .populate('requirementIds')
      .populate('testCaseIds');
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStandards = (req, res) => {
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
};
