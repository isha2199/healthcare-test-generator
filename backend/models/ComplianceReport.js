const mongoose = require('mongoose');

const complianceReportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    unique: true,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  standard: {
    type: String,
    enum: ['FDA', 'IEC62304', 'ISO9001', 'ISO13485', 'ISO27001', 'GDPR'],
    required: true,
  },
  requirementIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Requirement',
  }],
  testCaseIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TestCase',
  }],
  complianceStatus: {
    type: String,
    enum: ['Compliant', 'Non-Compliant', 'Partial', 'Under Review'],
    default: 'Under Review',
  },
  coverage: {
    totalRequirements: Number,
    coveredRequirements: Number,
    coveragePercentage: Number,
  },
  findings: [{
    findingId: String,
    severity: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
    },
    description: String,
    recommendation: String,
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved'],
      default: 'Open',
    },
  }],
  traceabilityMatrix: {
    type: mongoose.Schema.Types.Mixed,
  },
  riskAssessment: {
    riskLevel: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
    },
    mitigationStrategies: [String],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  generatedAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('ComplianceReport', complianceReportSchema);
