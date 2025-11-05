const express = require('express');
const multer = require('multer');
const path = require('path');
const Requirement = require('../models/Requirement');
const authMiddleware = require('../middleware/auth');
const documentParser = require('../services/documentParser');
const codeAnalyzer = require('../services/codeAnalyzer');
const demoStorage = require('../services/demoStorage');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 52428800 }, // 50MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.docx', '.xml', '.md', '.txt', '.js', '.ts', '.jsx', '.tsx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: PDF, Word, XML, Markdown, Text, JS, TS, JSX, TSX'));
    }
  },
});

// Upload requirement document
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    const { title, category, standards, priority } = req.body;

    if (!title || !req.file) {
      return res.status(400).json({ error: 'Title and file required' });
    }

    const documentType = req.file.originalname.split('.').pop().toUpperCase();
    
    // Parse document
    const parsedContent = await documentParser.parseDocument(
      req.file.path,
      documentType
    );

    const requirementId = `req_${Date.now()}`;
    const requirement = {
      _id: requirementId,
      title,
      description: parsedContent.text || JSON.stringify(parsedContent.data),
      documentType,
      fileUrl: req.file.path,
      rawContent: parsedContent.text || JSON.stringify(parsedContent.data),
      category: category || 'Functional',
      standards: standards ? standards.split(',') : [],
      priority: priority || 'Medium',
      userId: req.userId,
      organizationId: req.body.organizationId || 'default',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Store in demo storage
    demoStorage.requirements[requirementId] = requirement;

    res.status(201).json({
      message: 'Requirement uploaded successfully',
      requirement,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all requirements
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userRequirements = Object.values(demoStorage.requirements).filter(
      (r) => r.userId === req.userId
    );
    res.json(userRequirements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific requirement
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const requirement = demoStorage.requirements[req.params.id];
    if (!requirement) {
      return res.status(404).json({ error: 'Requirement not found' });
    }
    res.json(requirement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update requirement
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (!demoStorage.requirements[req.params.id]) {
      return res.status(404).json({ error: 'Requirement not found' });
    }
    demoStorage.requirements[req.params.id] = {
      ...demoStorage.requirements[req.params.id],
      ...req.body,
      updatedAt: Date.now(),
    };
    res.json(demoStorage.requirements[req.params.id]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete requirement
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    delete demoStorage.requirements[req.params.id];
    res.json({ message: 'Requirement deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Analyze code file for test generation
router.post('/analyze-code', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Code file required' });
    }

    const fileExt = path.extname(req.file.originalname).toLowerCase().substring(1);
    
    if (!['js', 'ts', 'jsx', 'tsx'].includes(fileExt)) {
      return res.status(400).json({ error: 'Only JS, TS, JSX, TSX files are supported' });
    }

    // Analyze the code file
    const analysis = codeAnalyzer.analyzeCode(req.file.path);
    const requirements = codeAnalyzer.generateTestRequirements(
      require('fs').readFileSync(req.file.path, 'utf8'),
      req.file.originalname
    );

    res.json({
      message: 'Code analysis completed',
      fileName: req.file.originalname,
      fileType: fileExt,
      analysis,
      requirements,
      testSuggestions: requirements.testSuggestions,
      recommendations: requirements.recommendations,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
