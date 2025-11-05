const mongoose = require('mongoose');

const requirementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  documentType: {
    type: String,
    enum: ['PDF', 'Word', 'XML', 'Markup', 'Text'],
    required: true,
  },
  fileUrl: {
    type: String,
  },
  rawContent: {
    type: String,
  },
  category: {
    type: String,
    enum: ['Functional', 'Non-Functional', 'Security', 'Compliance', 'Performance'],
    default: 'Functional',
  },
  standards: [{
    type: String,
    enum: ['FDA', 'IEC62304', 'ISO9001', 'ISO13485', 'ISO27001', 'GDPR'],
  }],
  priority: {
    type: String,
    enum: ['Critical', 'High', 'Medium', 'Low'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['Draft', 'Approved', 'In Review', 'Archived'],
    default: 'Draft',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  organizationId: {
    type: String,
    required: true,
  },
  metadata: {
    version: String,
    author: String,
    department: String,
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

module.exports = mongoose.model('Requirement', requirementSchema);
