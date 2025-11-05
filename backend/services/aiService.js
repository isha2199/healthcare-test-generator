const { GoogleGenerativeAI } = require('@google/generative-ai');

class AIService {
  constructor() {
    this.client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Try gemini-pro-vision first, fallback to gemini-pro if not available
    this.model = this.client.getGenerativeModel({ model: 'gemini-pro-vision' });
  }

  async generateTestCases(requirement, standards = []) {
    try {
      // Check if API key is set
      if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not set in environment variables');
      }

      const prompt = `
You are an expert healthcare QA engineer specializing in test case generation for medical device software.

Requirement:
${requirement.description}

Applicable Standards: ${standards.join(', ') || 'General'}
Priority: ${requirement.priority || 'Medium'}
Category: ${requirement.category || 'Functional'}

Generate comprehensive test cases that:
1. Cover all aspects of the requirement
2. Include preconditions, steps, and expected results
3. Consider edge cases and error scenarios
4. Ensure compliance with healthcare standards
5. Include test data for healthcare scenarios

Return ONLY a valid JSON array with this exact structure (no markdown, no extra text):
[
  {
    "title": "Test case title",
    "description": "Detailed description",
    "preconditions": ["condition1", "condition2"],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Action description",
        "expectedResult": "Expected result"
      }
    ],
    "postconditions": ["cleanup1", "cleanup2"],
    "testData": { "key": "value" },
    "expectedOutcome": "Overall expected outcome",
    "priority": "High|Medium|Low",
    "complianceStandards": ["FDA", "IEC62304"]
  }
]

Generate 3 comprehensive test cases.`;

      console.log('Calling Gemini API with prompt...');
      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();
      
      console.log('Gemini response received:', responseText.substring(0, 200));
      
      // Parse JSON from response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        console.log('Successfully parsed test cases:', parsed.length);
        return parsed;
      }
      
      console.warn('No JSON array found in response');
      return [];
    } catch (err) {
      console.error('AI Service Error - Full Details:', {
        message: err.message,
        code: err.code,
        status: err.status,
        stack: err.stack
      });
      throw new Error(`Failed to generate test cases: ${err.message}`);
    }
  }

  async validateCompliance(testCases, standard) {
    try {
      const prompt = `
You are a healthcare compliance expert.

Analyze these test cases for compliance with ${standard} standard:

${JSON.stringify(testCases, null, 2)}

Return a JSON object with:
{
  "isCompliant": boolean,
  "complianceScore": number (0-100),
  "gaps": ["gap1", "gap2"],
  "recommendations": ["rec1", "rec2"],
  "findings": [
    {
      "severity": "Critical|High|Medium|Low",
      "description": "Finding description",
      "recommendation": "How to fix"
    }
  ]
}`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return { isCompliant: false, complianceScore: 0, gaps: [], recommendations: [] };
    } catch (err) {
      console.error('Compliance Validation Error:', err);
      throw new Error('Failed to validate compliance');
    }
  }

  async generateTraceabilityMatrix(requirements, testCases) {
    try {
      const prompt = `
You are a test management expert.

Create a traceability matrix linking these requirements to test cases:

Requirements:
${JSON.stringify(requirements, null, 2)}

Test Cases:
${JSON.stringify(testCases, null, 2)}

Return a JSON object showing which test cases cover which requirements:
{
  "matrix": [
    {
      "requirementId": "id",
      "requirementTitle": "title",
      "linkedTestCases": ["tc1", "tc2"],
      "coverage": "percentage"
    }
  ],
  "overallCoverage": number,
  "uncoveredRequirements": ["id1", "id2"]
}`;

      const result = await this.model.generateContent(prompt);
      const responseText = result.response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return { matrix: [], overallCoverage: 0, uncoveredRequirements: [] };
    } catch (err) {
      console.error('Traceability Error:', err);
      throw new Error('Failed to generate traceability matrix');
    }
  }
}

module.exports = new AIService();
