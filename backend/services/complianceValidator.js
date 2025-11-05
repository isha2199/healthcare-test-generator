class ComplianceValidator {
  constructor() {
    this.standards = {
      FDA: {
        name: 'FDA 21 CFR Part 11',
        requirements: [
          'Audit trails for all system activities',
          'User authentication and authorization',
          'Data integrity and validation',
          'System validation and verification',
          'Change management procedures',
        ],
      },
      IEC62304: {
        name: 'IEC 62304 - Medical Device Software Lifecycle',
        requirements: [
          'Software development planning',
          'Requirements analysis',
          'Architectural design',
          'Detailed design',
          'Unit implementation and verification',
          'Integration and integration testing',
          'System testing',
          'Software release',
        ],
      },
      ISO9001: {
        name: 'ISO 9001 - Quality Management',
        requirements: [
          'Quality management system documentation',
          'Management responsibility',
          'Resource management',
          'Product realization',
          'Measurement, analysis, and improvement',
        ],
      },
      ISO13485: {
        name: 'ISO 13485 - Medical Device Quality Management',
        requirements: [
          'Risk management',
          'Design and development controls',
          'Supplier management',
          'Production and process controls',
          'Complaint handling',
          'Corrective and preventive actions',
        ],
      },
      ISO27001: {
        name: 'ISO 27001 - Information Security Management',
        requirements: [
          'Access control',
          'Cryptography',
          'Physical and environmental security',
          'Operations security',
          'Communications security',
          'System acquisition, development, and maintenance',
        ],
      },
      GDPR: {
        name: 'GDPR - General Data Protection Regulation',
        requirements: [
          'Data subject rights',
          'Lawful basis for processing',
          'Data protection by design',
          'Data breach notification',
          'Data processing agreements',
          'Privacy impact assessments',
        ],
      },
    };
  }

  validateRequirements(requirements, standard) {
    if (!this.standards[standard]) {
      throw new Error(`Unknown standard: ${standard}`);
    }

    const standardRequirements = this.standards[standard].requirements;
    const coverage = [];
    const gaps = [];

    for (const stdReq of standardRequirements) {
      const isCovered = requirements.some(req =>
        req.description.toLowerCase().includes(stdReq.toLowerCase())
      );
      
      if (isCovered) {
        coverage.push(stdReq);
      } else {
        gaps.push(stdReq);
      }
    }

    return {
      standard,
      totalRequirements: standardRequirements.length,
      coveredRequirements: coverage.length,
      coveragePercentage: Math.round((coverage.length / standardRequirements.length) * 100),
      coverage,
      gaps,
    };
  }

  validateTestCases(testCases, standard) {
    if (!this.standards[standard]) {
      throw new Error(`Unknown standard: ${standard}`);
    }

    const findings = [];
    let complianceScore = 100;

    // Check for traceability
    const hasTraceability = testCases.every(tc => tc.traceability?.requirementId);
    if (!hasTraceability) {
      findings.push({
        severity: 'High',
        description: 'Not all test cases have requirement traceability',
        recommendation: 'Link all test cases to their corresponding requirements',
      });
      complianceScore -= 15;
    }

    // Check for documentation
    const hasDocumentation = testCases.every(tc => tc.description && tc.preconditions && tc.steps);
    if (!hasDocumentation) {
      findings.push({
        severity: 'High',
        description: 'Test cases lack proper documentation',
        recommendation: 'Ensure all test cases have descriptions, preconditions, and steps',
      });
      complianceScore -= 15;
    }

    // Check for compliance standards
    const hasComplianceStandards = testCases.every(tc => tc.complianceStandards?.length > 0);
    if (!hasComplianceStandards) {
      findings.push({
        severity: 'Medium',
        description: 'Some test cases are not tagged with compliance standards',
        recommendation: 'Tag all test cases with applicable compliance standards',
      });
      complianceScore -= 10;
    }

    // Check for priority
    const hasPriority = testCases.every(tc => tc.priority);
    if (!hasPriority) {
      findings.push({
        severity: 'Low',
        description: 'Some test cases lack priority assignment',
        recommendation: 'Assign priority levels to all test cases',
      });
      complianceScore -= 5;
    }

    return {
      isCompliant: complianceScore >= 80,
      complianceScore: Math.max(0, complianceScore),
      findings,
      recommendations: this.getRecommendations(standard),
    };
  }

  getRecommendations(standard) {
    const recommendations = {
      FDA: [
        'Implement comprehensive audit logging',
        'Establish user role-based access control',
        'Perform regular security assessments',
        'Document all system changes',
      ],
      IEC62304: [
        'Follow structured software development lifecycle',
        'Maintain traceability throughout development',
        'Perform thorough system testing',
        'Document all design decisions',
      ],
      ISO9001: [
        'Establish quality management procedures',
        'Implement document control',
        'Conduct management reviews',
        'Measure and monitor processes',
      ],
      ISO13485: [
        'Implement risk management procedures',
        'Establish design controls',
        'Implement supplier management',
        'Establish complaint handling procedures',
      ],
      ISO27001: [
        'Implement access control policies',
        'Use encryption for sensitive data',
        'Conduct security awareness training',
        'Perform regular security audits',
      ],
      GDPR: [
        'Implement data minimization principles',
        'Establish data subject rights procedures',
        'Implement privacy by design',
        'Establish breach notification procedures',
      ],
    };

    return recommendations[standard] || [];
  }

  generateComplianceReport(requirements, testCases, standards) {
    const report = {
      timestamp: new Date(),
      standards: [],
      overallCompliance: 0,
      findings: [],
      recommendations: [],
    };

    let totalScore = 0;

    for (const standard of standards) {
      const reqValidation = this.validateRequirements(requirements, standard);
      const tcValidation = this.validateTestCases(testCases, standard);

      report.standards.push({
        standard,
        requirementCoverage: reqValidation.coveragePercentage,
        testCaseCompliance: tcValidation.complianceScore,
        findings: tcValidation.findings,
      });

      totalScore += (reqValidation.coveragePercentage + tcValidation.complianceScore) / 2;
      report.findings.push(...tcValidation.findings);
      report.recommendations.push(...tcValidation.recommendations);
    }

    report.overallCompliance = Math.round(totalScore / standards.length);
    return report;
  }
}

module.exports = new ComplianceValidator();
