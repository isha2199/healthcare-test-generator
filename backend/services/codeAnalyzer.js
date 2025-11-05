const fs = require('fs');

class CodeAnalyzer {
  /**
   * Analyze JavaScript/TypeScript code and extract functions, classes, and logic
   */
  analyzeCode(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return this.extractCodeStructure(content);
    } catch (err) {
      throw new Error(`Failed to analyze code file: ${err.message}`);
    }
  }

  /**
   * Extract functions, classes, and methods from code
   */
  extractCodeStructure(code) {
    const structure = {
      functions: [],
      classes: [],
      imports: [],
      exports: [],
      complexity: this.calculateComplexity(code),
    };

    // Extract imports
    const importRegex = /import\s+(?:{[^}]*}|[^;]*)\s+from\s+['"]([^'"]+)['"]/g;
    let match;
    while ((match = importRegex.exec(code)) !== null) {
      structure.imports.push(match[1]);
    }

    // Extract exports
    const exportRegex = /export\s+(?:default\s+)?(?:function|class|const|let|var)\s+(\w+)/g;
    while ((match = exportRegex.exec(code)) !== null) {
      structure.exports.push(match[1]);
    }

    // Extract functions
    const functionRegex = /(?:async\s+)?(?:function\s+)?(\w+)\s*\([^)]*\)\s*(?::\s*\w+)?\s*{/g;
    while ((match = functionRegex.exec(code)) !== null) {
      const funcName = match[1];
      if (!['if', 'for', 'while', 'switch'].includes(funcName)) {
        structure.functions.push({
          name: funcName,
          type: code.includes(`async ${funcName}`) ? 'async' : 'sync',
        });
      }
    }

    // Extract classes
    const classRegex = /class\s+(\w+)(?:\s+extends\s+(\w+))?\s*{/g;
    while ((match = classRegex.exec(code)) !== null) {
      structure.classes.push({
        name: match[1],
        extends: match[2] || null,
      });
    }

    return structure;
  }

  /**
   * Calculate code complexity metrics
   */
  calculateComplexity(code) {
    const lines = code.split('\n').length;
    const conditionals = (code.match(/if\s*\(|else|switch|case/g) || []).length;
    const loops = (code.match(/for\s*\(|while\s*\(|forEach|map|filter/g) || []).length;
    const asyncAwait = (code.match(/async|await/g) || []).length;
    const errorHandling = (code.match(/try|catch|throw/g) || []).length;

    return {
      lines,
      conditionals,
      loops,
      asyncAwait,
      errorHandling,
      cyclomatic: Math.max(1, conditionals + loops),
    };
  }

  /**
   * Generate test case suggestions based on code analysis
   */
  generateTestSuggestions(codeStructure) {
    const suggestions = [];

    // Test each function
    for (const func of codeStructure.functions) {
      suggestions.push({
        type: 'Function Test',
        target: func.name,
        description: `Test ${func.type} function: ${func.name}()`,
        testCases: [
          {
            name: `Test ${func.name} with valid inputs`,
            description: `Verify ${func.name} works correctly with valid parameters`,
          },
          {
            name: `Test ${func.name} with invalid inputs`,
            description: `Verify ${func.name} handles invalid parameters gracefully`,
          },
          {
            name: `Test ${func.name} error handling`,
            description: `Verify ${func.name} throws appropriate errors`,
          },
        ],
      });

      // Add async-specific tests
      if (func.type === 'async') {
        suggestions.push({
          type: 'Async Test',
          target: func.name,
          description: `Test async behavior of ${func.name}`,
          testCases: [
            {
              name: `Test ${func.name} resolves correctly`,
              description: `Verify ${func.name} promise resolves with expected value`,
            },
            {
              name: `Test ${func.name} rejects on error`,
              description: `Verify ${func.name} promise rejects on error`,
            },
          ],
        });
      }
    }

    // Test each class
    for (const cls of codeStructure.classes) {
      suggestions.push({
        type: 'Class Test',
        target: cls.name,
        description: `Test class: ${cls.name}`,
        testCases: [
          {
            name: `Test ${cls.name} instantiation`,
            description: `Verify ${cls.name} can be instantiated correctly`,
          },
          {
            name: `Test ${cls.name} methods`,
            description: `Verify all ${cls.name} methods work as expected`,
          },
          {
            name: `Test ${cls.name} properties`,
            description: `Verify ${cls.name} properties are set correctly`,
          },
        ],
      });
    }

    return suggestions;
  }

  /**
   * Generate comprehensive test requirements from code
   */
  generateTestRequirements(code, fileName) {
    const structure = this.extractCodeStructure(code);
    const suggestions = this.generateTestSuggestions(structure);

    return {
      fileName,
      fileSize: code.length,
      codeStructure: structure,
      testSuggestions: suggestions,
      coverage: {
        functions: structure.functions.length,
        classes: structure.classes.length,
        estimatedTestCases: suggestions.length * 3,
      },
      recommendations: this.getRecommendations(structure),
    };
  }

  /**
   * Get testing recommendations based on code analysis
   */
  getRecommendations(structure) {
    const recommendations = [];

    if (structure.complexity.cyclomatic > 10) {
      recommendations.push({
        priority: 'High',
        message: 'High cyclomatic complexity detected. Consider breaking down functions into smaller units.',
      });
    }

    if (structure.complexity.asyncAwait > 5) {
      recommendations.push({
        priority: 'High',
        message: 'Multiple async operations detected. Ensure proper error handling and promise management.',
      });
    }

    if (structure.complexity.errorHandling === 0) {
      recommendations.push({
        priority: 'Medium',
        message: 'No error handling found. Add try-catch blocks and error scenarios to test cases.',
      });
    }

    if (structure.functions.length > 20) {
      recommendations.push({
        priority: 'Medium',
        message: 'Large number of functions. Consider organizing code into modules or classes.',
      });
    }

    if (structure.imports.length > 10) {
      recommendations.push({
        priority: 'Low',
        message: 'Many dependencies detected. Ensure all external dependencies are properly tested.',
      });
    }

    return recommendations;
  }
}

module.exports = new CodeAnalyzer();
