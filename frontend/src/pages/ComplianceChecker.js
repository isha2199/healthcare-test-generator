import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormGroup,
  FormControlLabel,
  Alert,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { requirementsAPI, testCasesAPI, complianceAPI } from '../services/api';

function ComplianceChecker() {
  const [requirements, setRequirements] = useState([]);
  const [testCases, setTestCases] = useState([]);
  const [standards, setStandards] = useState([]);
  const [selectedStandards, setSelectedStandards] = useState([]);
  const [selectedRequirements, setSelectedRequirements] = useState([]);
  const [selectedTestCases, setSelectedTestCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [validating, setValidating] = useState(false);
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reqRes, tcRes, stdRes] = await Promise.all([
        requirementsAPI.getAll(),
        testCasesAPI.getAll(),
        complianceAPI.getStandards(),
      ]);

      setRequirements(reqRes.data);
      setTestCases(tcRes.data);
      setStandards(stdRes.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setLoading(false);
    }
  };

  const handleValidate = async () => {
    if (selectedStandards.length === 0) {
      alert('Please select at least one standard');
      return;
    }

    setValidating(true);

    try {
      const response = await complianceAPI.validate({
        requirementIds: selectedRequirements,
        testCaseIds: selectedTestCases,
        standards: selectedStandards,
      });

      setReport(response.data);
    } catch (err) {
      console.error('Error validating compliance:', err);
    } finally {
      setValidating(false);
    }
  };

  const handleStandardToggle = (standard) => {
    setSelectedStandards((prev) =>
      prev.includes(standard)
        ? prev.filter((s) => s !== standard)
        : [...prev, standard]
    );
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
          Compliance Checker
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Select Compliance Standards
                </Typography>

                <FormGroup sx={{ mb: 3 }}>
                  {standards.map((std) => (
                    <FormControlLabel
                      key={std.code}
                      control={
                        <Checkbox
                          checked={selectedStandards.includes(std.code)}
                          onChange={() => handleStandardToggle(std.code)}
                        />
                      }
                      label={`${std.code} - ${std.name}`}
                    />
                  ))}
                </FormGroup>

                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                  Select Requirements & Test Cases
                </Typography>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      Requirements ({selectedRequirements.length})
                    </Typography>
                    <FormGroup sx={{ maxHeight: 300, overflow: 'auto' }}>
                      {requirements.map((req) => (
                        <FormControlLabel
                          key={req._id}
                          control={
                            <Checkbox
                              checked={selectedRequirements.includes(req._id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedRequirements([...selectedRequirements, req._id]);
                                } else {
                                  setSelectedRequirements(
                                    selectedRequirements.filter((id) => id !== req._id)
                                  );
                                }
                              }}
                            />
                          }
                          label={req.title}
                        />
                      ))}
                    </FormGroup>
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      Test Cases ({selectedTestCases.length})
                    </Typography>
                    <FormGroup sx={{ maxHeight: 300, overflow: 'auto' }}>
                      {testCases.map((tc) => (
                        <FormControlLabel
                          key={tc._id}
                          control={
                            <Checkbox
                              checked={selectedTestCases.includes(tc._id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedTestCases([...selectedTestCases, tc._id]);
                                } else {
                                  setSelectedTestCases(
                                    selectedTestCases.filter((id) => id !== tc._id)
                                  );
                                }
                              }}
                            />
                          }
                          label={tc.title}
                        />
                      ))}
                    </FormGroup>
                  </Box>
                </Box>

                <Button
                  variant="contained"
                  onClick={handleValidate}
                  disabled={validating || selectedStandards.length === 0}
                  fullWidth
                >
                  {validating ? <CircularProgress size={24} /> : 'Validate Compliance'}
                </Button>
              </CardContent>
            </Card>

            {report && (
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                    Compliance Report
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      Overall Compliance Score
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={report.overallCompliance}
                          sx={{ height: 10, borderRadius: 5 }}
                        />
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {report.overallCompliance}%
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Standards Coverage
                  </Typography>

                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                          <TableCell><strong>Standard</strong></TableCell>
                          <TableCell><strong>Requirement Coverage</strong></TableCell>
                          <TableCell><strong>Test Case Compliance</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {report.standards?.map((std) => (
                          <TableRow key={std.standard}>
                            <TableCell>{std.standard}</TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={std.requirementCoverage}
                                  sx={{ flex: 1, height: 8 }}
                                />
                                <Typography variant="body2">{std.requirementCoverage}%</Typography>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={std.testCaseCompliance}
                                  sx={{ flex: 1, height: 8 }}
                                />
                                <Typography variant="body2">{std.testCaseCompliance}%</Typography>
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {report.findings?.length > 0 && (
                    <Box sx={{ mt: 3 }}>
                      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold' }}>
                        Findings
                      </Typography>
                      {report.findings.map((finding, idx) => (
                        <Alert
                          key={idx}
                          severity={
                            finding.severity === 'Critical'
                              ? 'error'
                              : finding.severity === 'High'
                              ? 'warning'
                              : 'info'
                          }
                          sx={{ mb: 1 }}
                        >
                          <strong>{finding.description}</strong>
                        </Alert>
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            )}
          </>
        )}
      </Container>
    </>
  );
}

export default ComplianceChecker;
