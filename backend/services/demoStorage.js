// Shared in-memory storage for demo mode (when MongoDB is not available)
const demoStorage = {
  users: {},
  requirements: {},
  testCases: {},
  complianceReports: {},
};

module.exports = demoStorage;
