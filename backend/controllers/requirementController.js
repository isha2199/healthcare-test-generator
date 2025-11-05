const Requirement = require('../models/Requirement');
const documentParser = require('../services/documentParser');

exports.uploadRequirement = async (req, res) => {
  try {
    const { title, category, standards, priority, organizationId } = req.body;

    if (!title || !req.file) {
      return res.status(400).json({ error: 'Title and file required' });
    }

    const documentType = req.file.originalname.split('.').pop().toUpperCase();
    
    const parsedContent = await documentParser.parseDocument(
      req.file.path,
      documentType
    );

    const requirement = new Requirement({
      title,
      description: parsedContent.text || JSON.stringify(parsedContent.data),
      documentType,
      fileUrl: req.file.path,
      rawContent: parsedContent.text || JSON.stringify(parsedContent.data),
      category: category || 'Functional',
      standards: standards ? standards.split(',') : [],
      priority: priority || 'Medium',
      userId: req.userId,
      organizationId: organizationId || 'default',
    });

    await requirement.save();

    res.status(201).json({
      message: 'Requirement uploaded successfully',
      requirement,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllRequirements = async (req, res) => {
  try {
    const requirements = await Requirement.find({ userId: req.userId });
    res.json(requirements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRequirementById = async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id);
    if (!requirement) {
      return res.status(404).json({ error: 'Requirement not found' });
    }
    res.json(requirement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRequirement = async (req, res) => {
  try {
    const requirement = await Requirement.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(requirement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteRequirement = async (req, res) => {
  try {
    await Requirement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Requirement deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
