import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { requirementsAPI, testCasesAPI } from '../services/api';

function TestCaseGenerator() {
  const [requirements, setRequirements] = useState([]);
  const [testCases, setTestCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [selectedRequirement, setSelectedRequirement] = useState('');
  const [selectedStandards, setSelectedStandards] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTestCase, setSelectedTestCase] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchRequirements();
    fetchTestCases();
  }, []);

  const fetchRequirements = async () => {
    try {
      const response = await requirementsAPI.getAll();
      setRequirements(response.data);
    } catch (err) {
      console.error('Error fetching requirements:', err);
    }
  };

  const fetchTestCases = async () => {
    try {
      const response = await testCasesAPI.getAll();
      setTestCases(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching test cases:', err);
      setLoading(false);
    }
  };

  const handleGenerateTestCases = async () => {
    if (!selectedRequirement) {
      setMessage('Please select a requirement');
      return;
    }

    setGenerating(true);
    setMessage('');

    try {
      const response = await testCasesAPI.generate({
        requirementId: selectedRequirement,
        standards: selectedStandards,
      });

      setTestCases([...testCases, ...response.data.testCases]);
      setMessage('Test cases generated successfully!');
      setSelectedRequirement('');
      setSelectedStandards([]);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Failed to generate test cases');
    } finally {
      setGenerating(false);
    }
  };

  const handleViewDetails = (testCase) => {
    setSelectedTestCase(testCase);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedTestCase(null);
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
          Test Case Generator
        </Typography>

        {message && (
          <Alert severity={message.includes('successfully') ? 'success' : 'info'} sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Generate Test Cases
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Select Requirement</InputLabel>
                <Select
                  value={selectedRequirement}
                  label="Select Requirement"
                  onChange={(e) => setSelectedRequirement(e.target.value)}
                >
                  {requirements.map((req) => (
                    <MenuItem key={req._id} value={req._id}>
                      {req.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Standards</InputLabel>
                <Select
                  multiple
                  value={selectedStandards}
                  label="Standards"
                  onChange={(e) => setSelectedStandards(e.target.value)}
                >
                  {['FDA', 'IEC62304', 'ISO9001', 'ISO13485', 'ISO27001', 'GDPR'].map((std) => (
                    <MenuItem key={std} value={std}>
                      {std}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            <Button
              variant="contained"
              onClick={handleGenerateTestCases}
              disabled={generating || !selectedRequirement}
              fullWidth
            >
              {generating ? <CircularProgress size={24} /> : 'Generate Test Cases'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Generated Test Cases ({testCases.length})
            </Typography>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : testCases.length === 0 ? (
              <Typography color="textSecondary">No test cases yet. Generate some to get started.</Typography>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell><strong>Test Case ID</strong></TableCell>
                      <TableCell><strong>Title</strong></TableCell>
                      <TableCell><strong>Priority</strong></TableCell>
                      <TableCell><strong>Status</strong></TableCell>
                      <TableCell><strong>Action</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {testCases.map((tc) => (
                      <TableRow key={tc._id}>
                        <TableCell>{tc.testCaseId}</TableCell>
                        <TableCell>{tc.title}</TableCell>
                        <TableCell>
                          <Chip
                            label={tc.priority}
                            color={tc.priority === 'Critical' ? 'error' : 'default'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip label={tc.status} size="small" />
                        </TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => handleViewDetails(tc)}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>{selectedTestCase?.title}</DialogTitle>
          <DialogContent>
            {selectedTestCase && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Description
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {selectedTestCase.description}
                </Typography>

                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Preconditions
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {selectedTestCase.preconditions?.join(', ') || 'None'}
                </Typography>

                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Steps
                </Typography>
                {selectedTestCase.steps?.map((step, idx) => (
                  <Typography key={idx} variant="body2" sx={{ mb: 1 }}>
                    {step.stepNumber}. {step.action} → {step.expectedResult}
                  </Typography>
                ))}

                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, mt: 2 }}>
                  Compliance Standards
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {selectedTestCase.complianceStandards?.map((std) => (
                    <Chip key={std} label={std} size="small" />
                  ))}
                </Box>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}

export default TestCaseGenerator;
