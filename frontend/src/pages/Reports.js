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
  LinearProgress,
  Chip,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { complianceAPI } from '../services/api';
import DownloadIcon from '@mui/icons-material/Download';

function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await complianceAPI.getReports();
      setReports(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching reports:', err);
      setLoading(false);
    }
  };

  const handleViewDetails = (report) => {
    setSelectedReport(report);
    setOpenDialog(true);
  };

  const handleDownloadReport = (report) => {
    const reportData = JSON.stringify(report, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportData));
    element.setAttribute('download', `${report.reportId}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getComplianceColor = (status) => {
    switch (status) {
      case 'Compliant':
        return 'success';
      case 'Non-Compliant':
        return 'error';
      case 'Partial':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
          Compliance Reports
        </Typography>

        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Generated Reports ({reports.length})
            </Typography>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : reports.length === 0 ? (
              <Typography color="textSecondary">No reports generated yet</Typography>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell><strong>Report ID</strong></TableCell>
                      <TableCell><strong>Title</strong></TableCell>
                      <TableCell><strong>Standard</strong></TableCell>
                      <TableCell><strong>Status</strong></TableCell>
                      <TableCell><strong>Generated</strong></TableCell>
                      <TableCell><strong>Action</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report._id}>
                        <TableCell>{report.reportId}</TableCell>
                        <TableCell>{report.title}</TableCell>
                        <TableCell>{report.standard}</TableCell>
                        <TableCell>
                          <Chip
                            label={report.complianceStatus}
                            color={getComplianceColor(report.complianceStatus)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          {new Date(report.generatedAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => handleViewDetails(report)}
                            sx={{ mr: 1 }}
                          >
                            View
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DownloadIcon />}
                            onClick={() => handleDownloadReport(report)}
                          >
                            Download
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

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle>{selectedReport?.title}</DialogTitle>
          <DialogContent>
            {selectedReport && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Report ID: {selectedReport.reportId}
                </Typography>

                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, mt: 2 }}>
                  Compliance Status
                </Typography>
                <Chip
                  label={selectedReport.complianceStatus}
                  color={getComplianceColor(selectedReport.complianceStatus)}
                  sx={{ mb: 2 }}
                />

                {selectedReport.coverage && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Coverage
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={selectedReport.coverage.coveragePercentage || 0}
                          sx={{ height: 10, borderRadius: 5 }}
                        />
                      </Box>
                      <Typography variant="body2">
                        {selectedReport.coverage.coveredRequirements}/{selectedReport.coverage.totalRequirements}
                      </Typography>
                    </Box>
                  </Box>
                )}

                {selectedReport.findings && selectedReport.findings.length > 0 && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Findings ({selectedReport.findings.length})
                    </Typography>
                    {selectedReport.findings.map((finding, idx) => (
                      <Card key={idx} sx={{ mb: 1, p: 1.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              {finding.description}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {finding.recommendation}
                            </Typography>
                          </Box>
                          <Chip
                            label={finding.status}
                            size="small"
                            color={finding.status === 'Resolved' ? 'success' : 'default'}
                          />
                        </Box>
                      </Card>
                    ))}
                  </Box>
                )}

                {selectedReport.riskAssessment && (
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                      Risk Assessment
                    </Typography>
                    <Chip
                      label={selectedReport.riskAssessment.riskLevel}
                      color={
                        selectedReport.riskAssessment.riskLevel === 'Critical'
                          ? 'error'
                          : 'warning'
                      }
                      sx={{ mb: 1 }}
                    />
                  </Box>
                )}
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Close</Button>
            {selectedReport && (
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                onClick={() => {
                  handleDownloadReport(selectedReport);
                  setOpenDialog(false);
                }}
              >
                Download
              </Button>
            )}
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}

export default Reports;
