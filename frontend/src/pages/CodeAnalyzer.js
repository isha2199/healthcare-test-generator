import React, { useState } from 'react';
import {
  Container,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { requirementsAPI } from '../services/api';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function CodeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTestCase, setSelectedTestCase] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = React.useRef(null);

  const validateFile = (selectedFile) => {
    if (!selectedFile) return false;
    const ext = selectedFile.name.split('.').pop().toLowerCase();
    if (['js', 'ts', 'jsx', 'tsx'].includes(ext)) {
      setFile(selectedFile);
      setError('');
      return true;
    } else {
      setError('Only .js, .ts, .jsx, .tsx files are supported');
      setFile(null);
      return false;
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    validateFile(selectedFile);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    validateFile(droppedFile);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a code file');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await requirementsAPI.analyzeCode(formData);
      setAnalysis(response.data);
      setMessage('Code analysis completed successfully!');
    } catch (err) {
      setError(err.response?.data?.error || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High':
        return 'error';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
          Code Analyzer - Generate Test Cases from Code
        </Typography>

        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Upload Code File
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

            <Box
              sx={{
                mb: 2,
                p: 3,
                border: '2px dashed',
                borderColor: dragActive ? 'primary.main' : 'grey.300',
                borderRadius: 2,
                backgroundColor: dragActive ? 'action.hover' : 'background.paper',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                id="code-file-input"
                hidden
                onChange={handleFileChange}
              />
              <label htmlFor="code-file-input" style={{ width: '100%', display: 'block', cursor: 'pointer' }}>
                <CloudUploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                  Drag and drop your code file here
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                  or click to browse
                </Typography>
                <Button
                  variant="contained"
                  component="span"
                  startIcon={<CloudUploadIcon />}
                >
                  Choose Code File (.js, .ts, .jsx, .tsx)
                </Button>
              </label>
            </Box>

            {file && (
              <Box sx={{ mb: 2, p: 2, backgroundColor: '#e8f5e9', borderRadius: 1 }}>
                <Typography variant="body2" sx={{ color: 'green', fontWeight: 'bold' }}>
                  ✓ Selected: {file.name}
                </Typography>
                <Typography variant="caption" color="textSecondary">
                  Size: {(file.size / 1024).toFixed(2)} KB
                </Typography>
              </Box>
            )}
            

            <Button
              fullWidth
              variant="contained"
              onClick={handleAnalyze}
              disabled={loading || !file}
              sx={{ mt: 2 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Analyze Code'}
            </Button>
          </CardContent>
        </Card>

        {analysis && (
          <>
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Code Structure Analysis
                </Typography>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 2, mb: 3 }}>
                  <Card sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                      {analysis.analysis.functions.length}
                    </Typography>
                    <Typography variant="body2">Functions</Typography>
                  </Card>
                  <Card sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                      {analysis.analysis.classes.length}
                    </Typography>
                    <Typography variant="body2">Classes</Typography>
                  </Card>
                  <Card sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#ff9800' }}>
                      {analysis.analysis.complexity.cyclomatic}
                    </Typography>
                    <Typography variant="body2">Complexity</Typography>
                  </Card>
                </Box>

                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Complexity Metrics
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
                  <Typography variant="body2">
                    Lines of Code: <strong>{analysis.analysis.complexity.lines}</strong>
                  </Typography>
                  <Typography variant="body2">
                    Conditionals: <strong>{analysis.analysis.complexity.conditionals}</strong>
                  </Typography>
                  <Typography variant="body2">
                    Loops: <strong>{analysis.analysis.complexity.loops}</strong>
                  </Typography>
                  <Typography variant="body2">
                    Async/Await: <strong>{analysis.analysis.complexity.asyncAwait}</strong>
                  </Typography>
                  <Typography variant="body2">
                    Error Handling: <strong>{analysis.analysis.complexity.errorHandling}</strong>
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {analysis.recommendations && analysis.recommendations.length > 0 && (
              <Card sx={{ mb: 4 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Testing Recommendations
                  </Typography>
                  {analysis.recommendations.map((rec, idx) => (
                    <Alert
                      key={idx}
                      severity={getSeverityColor(rec.priority)}
                      sx={{ mb: 1 }}
                    >
                      <strong>{rec.priority}:</strong> {rec.message}
                    </Alert>
                  ))}
                </CardContent>
              </Card>
            )}

            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Generated Test Suggestions ({analysis.testSuggestions.length})
                </Typography>

                {analysis.testSuggestions.map((suggestion, idx) => (
                  <Accordion key={idx} sx={{ mb: 1 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                        <Chip label={suggestion.type} size="small" />
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {suggestion.target}
                        </Typography>
                        <Typography variant="caption" color="textSecondary" sx={{ ml: 'auto' }}>
                          {suggestion.testCases.length} test cases
                        </Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                              <TableCell><strong>Test Case</strong></TableCell>
                              <TableCell><strong>Description</strong></TableCell>
                              <TableCell><strong>Action</strong></TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {suggestion.testCases.map((tc, tcIdx) => (
                              <TableRow key={tcIdx}>
                                <TableCell>{tc.name}</TableCell>
                                <TableCell>{tc.description}</TableCell>
                                <TableCell>
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={() => {
                                      setSelectedTestCase(tc);
                                      setOpenDialog(true);
                                    }}
                                  >
                                    View
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Code Structure Details
                </Typography>

                {analysis.analysis.functions.length > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Functions ({analysis.analysis.functions.length})
                    </Typography>
                    {analysis.analysis.functions.map((func, idx) => (
                      <Chip
                        key={idx}
                        label={`${func.name} (${func.type})`}
                        size="small"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>
                )}

                {analysis.analysis.classes.length > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Classes ({analysis.analysis.classes.length})
                    </Typography>
                    {analysis.analysis.classes.map((cls, idx) => (
                      <Chip
                        key={idx}
                        label={cls.extends ? `${cls.name} extends ${cls.extends}` : cls.name}
                        size="small"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>
                )}

                {analysis.analysis.imports.length > 0 && (
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Dependencies ({analysis.analysis.imports.length})
                    </Typography>
                    {analysis.analysis.imports.map((imp, idx) => (
                      <Chip
                        key={idx}
                        label={imp}
                        size="small"
                        variant="outlined"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          </>
        )}

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedTestCase?.name}</DialogTitle>
          <DialogContent>
            {selectedTestCase && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2">{selectedTestCase.description}</Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}

export default CodeAnalyzer;
