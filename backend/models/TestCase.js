const mongoose = require('mongoose');

const testCaseSchema = new mongoose.Schema({
  testCaseId: {
    type: String,
    unique: true,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirementId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Requirement',
    required: true,
  },
  preconditions: [{
    type: String,
  }],
  steps: [{
    stepNumber: Number,
    action: String,
    expectedResult: String,
  }],
  postconditions: [{
    type: String,
  }],
  testData: {
    type: mongoose.Schema.Types.Mixed,
  },
  expectedOutcome: {
    type: String,
  },
  priority: {
    type: String,
    enum: ['Critical', 'High', 'Medium', 'Low'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['Draft', 'Ready', 'In Execution', 'Passed', 'Failed', 'Blocked'],
    default: 'Draft',
  },
  complianceStandards: [{
    type: String,
    enum: ['FDA', 'IEC62304', 'ISO9001', 'ISO13485', 'ISO27001', 'GDPR'],
  }],
  traceability: {
    requirementId: mongoose.Schema.Types.ObjectId,
    requirementTitle: String,
    linkedTestCases: [mongoose.Schema.Types.ObjectId],
  },
  automationStatus: {
    type: String,
    enum: ['Manual', 'Automated', 'Partially Automated'],
    default: 'Manual',
  },
  automationScript: {
    type: String,
  },
  estimatedEffort: {
    type: Number, // in hours
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  almIntegration: {
    jiraKey: String,
    polarionId: String,
    azureDevOpsId: String,
    syncStatus: {
      type: String,
      enum: ['Not Synced', 'Synced', 'Out of Sync'],
      default: 'Not Synced',
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('TestCase', testCaseSchema);
