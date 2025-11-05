const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const xml2js = require('xml2js');
const fs = require('fs');

class DocumentParser {
  async parsePDF(filePath) {
    try {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      return {
        text: data.text,
        pages: data.numpages,
        metadata: data.info,
      };
    } catch (err) {
      throw new Error(`Failed to parse PDF: ${err.message}`);
    }
  }

  async parseWord(filePath) {
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      return {
        text: result.value,
        warnings: result.warnings,
      };
    } catch (err) {
      throw new Error(`Failed to parse Word document: ${err.message}`);
    }
  }

  async parseXML(filePath) {
    try {
      const xmlData = fs.readFileSync(filePath, 'utf8');
      const parser = new xml2js.Parser();
      const result = await parser.parseStringPromise(xmlData);
      return {
        data: result,
        raw: xmlData,
      };
    } catch (err) {
      throw new Error(`Failed to parse XML: ${err.message}`);
    }
  }

  async parseMarkup(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return {
        text: content,
        format: 'markdown',
      };
    } catch (err) {
      throw new Error(`Failed to parse Markup: ${err.message}`);
    }
  }

  async parseText(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return {
        text: content,
        format: 'plain text',
      };
    } catch (err) {
      throw new Error(`Failed to parse Text file: ${err.message}`);
    }
  }

  async parseDocument(filePath, documentType) {
    try {
      const type = documentType.toUpperCase();
      
      // Handle code files
      if (['JS', 'TS', 'JSX', 'TSX'].includes(type)) {
        return await this.parseCodeFile(filePath);
      }

      switch (type) {
        case 'PDF':
          return await this.parsePDF(filePath);
        case 'DOCX':
        case 'WORD':
          return await this.parseWord(filePath);
        case 'XML':
          return await this.parseXML(filePath);
        case 'MD':
        case 'MARKDOWN':
        case 'MARKUP':
          return await this.parseMarkup(filePath);
        case 'TXT':
        case 'TEXT':
          return await this.parseText(filePath);
        default:
          throw new Error(`Unsupported document type: ${documentType}`);
      }
    } catch (err) {
      throw err;
    }
  }

  async parseCodeFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return {
        text: content,
        format: 'code',
        language: this.detectLanguage(filePath),
      };
    } catch (err) {
      throw new Error(`Failed to parse code file: ${err.message}`);
    }
  }

  detectLanguage(filePath) {
    const ext = filePath.split('.').pop().toLowerCase();
    const languageMap = {
      'js': 'javascript',
      'ts': 'typescript',
      'jsx': 'jsx',
      'tsx': 'tsx',
    };
    return languageMap[ext] || 'javascript';
  }

  extractRequirements(parsedContent) {
    // Simple extraction logic - can be enhanced with NLP
    const text = parsedContent.text || JSON.stringify(parsedContent.data);
    const lines = text.split('\n');
    
    const requirements = [];
    let currentReq = null;

    for (const line of lines) {
      if (line.match(/^(REQ|Requirement|FR|NFR|SR)/i)) {
        if (currentReq) requirements.push(currentReq);
        currentReq = {
          title: line.trim(),
          description: '',
          category: line.includes('NFR') ? 'Non-Functional' : 'Functional',
        };
      } else if (currentReq && line.trim()) {
        currentReq.description += ' ' + line.trim();
      }
    }

    if (currentReq) requirements.push(currentReq);
    return requirements;
  }
}

module.exports = new DocumentParser();
