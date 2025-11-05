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
  TextField,
  Alert,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { testCasesAPI, integrationsAPI } from '../services/api';

function ALMIntegration() {
  const [testCases, setTestCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [selectedTestCases, setSelectedTestCases] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [almType, setAlmType] = useState('jira');
  const [almConfig, setAlmConfig] = useState({
    projectKey: '',
    projectId: '',
    projectName: '',
  });
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState(0);

  useEffect(() => {
    fetchTestCases();
  }, []);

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

  const handleSync = async () => {
    if (selectedTestCases.length === 0) {
      setMessage('Please select at least one test case');
      return;
    }

    setSyncing(true);
    setMessage('');

    try {
      let response;
      const payload = { testCaseIds: selectedTestCases };

      if (almType === 'jira') {
        payload.projectKey = almConfig.projectKey;
        response = await integrationsAPI.syncJira(payload);
      } else if (almType === 'polarion') {
        payload.projectId = almConfig.projectId;
        response = await integrationsAPI.syncPolarion(payload);
      } else if (almType === 'azure') {
        payload.projectName = almConfig.projectName;
        response = await integrationsAPI.syncAzure(payload);
      }

      setMessage(`Sync completed: ${response.data.results.filter(r => r.status === 'Success').length} successful`);
      setOpenDialog(false);
      setSelectedTestCases([]);
      fetchTestCases();
    } catch (err) {
      setMessage(err.response?.data?.error || 'Sync failed');
    } finally {
      setSyncing(false);
    }
  };

  const handleTestCaseToggle = (testCaseId) => {
    setSelectedTestCases((prev) =>
      prev.includes(testCaseId)
        ? prev.filter((id) => id !== testCaseId)
        : [...prev, testCaseId]
    );
  };

  const getSyncStatusColor = (status) => {
    switch (status) {
      case 'Synced':
        return 'success';
      case 'Out of Sync':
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
          ALM Integration
        </Typography>

        {message && (
          <Alert severity={message.includes('failed') ? 'error' : 'success'} sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Supported ALM Platforms
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 2 }}>
              {[
                { name: 'Jira', icon: '🔗', desc: 'Atlassian Jira' },
                { name: 'Polarion', icon: '📋', desc: 'Siemens Polarion' },
                { name: 'Azure DevOps', icon: '☁️', desc: 'Microsoft Azure' },
              ].map((alm) => (
                <Card key={alm.name} sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h3" sx={{ mb: 1 }}>
                    {alm.icon}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    {alm.name}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {alm.desc}
                  </Typography>
                </Card>
              ))}
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Test Cases ({testCases.length})
              </Typography>
              <Button
                variant="contained"
                onClick={() => setOpenDialog(true)}
                disabled={selectedTestCases.length === 0}
              >
                Sync Selected ({selectedTestCases.length})
              </Button>
            </Box>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : testCases.length === 0 ? (
              <Typography color="textSecondary">No test cases available</Typography>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell padding="checkbox">
                        <input
                          type="checkbox"
                          checked={selectedTestCases.length === testCases.length}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedTestCases(testCases.map((tc) => tc._id));
                            } else {
                              setSelectedTestCases([]);
                            }
                          }}
                        />
                      </TableCell>
                      <TableCell><strong>Test Case ID</strong></TableCell>
                      <TableCell><strong>Title</strong></TableCell>
                      <TableCell><strong>Jira</strong></TableCell>
                      <TableCell><strong>Polarion</strong></TableCell>
                      <TableCell><strong>Azure DevOps</strong></TableCell>
                      <TableCell><strong>Sync Status</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {testCases.map((tc) => (
                      <TableRow key={tc._id}>
                        <TableCell padding="checkbox">
                          <input
                            type="checkbox"
                            checked={selectedTestCases.includes(tc._id)}
                            onChange={() => handleTestCaseToggle(tc._id)}
                          />
                        </TableCell>
                        <TableCell>{tc.testCaseId}</TableCell>
                        <TableCell>{tc.title}</TableCell>
                        <TableCell>{tc.almIntegration?.jiraKey || '-'}</TableCell>
                        <TableCell>{tc.almIntegration?.polarionId || '-'}</TableCell>
                        <TableCell>{tc.almIntegration?.azureDevOpsId || '-'}</TableCell>
                        <TableCell>
                          <Chip
                            label={tc.almIntegration?.syncStatus || 'Not Synced'}
                            color={getSyncStatusColor(tc.almIntegration?.syncStatus)}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>

        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Sync to ALM Platform</DialogTitle>
          <DialogContent>
            <Box sx={{ mt: 2 }}>
              <Tabs value={tab} onChange={(e, newValue) => setTab(newValue)} sx={{ mb: 2 }}>
                <Tab label="Jira" onClick={() => setAlmType('jira')} />
                <Tab label="Polarion" onClick={() => setAlmType('polarion')} />
                <Tab label="Azure DevOps" onClick={() => setAlmType('azure')} />
              </Tabs>

              {almType === 'jira' && (
                <TextField
                  fullWidth
                  label="Jira Project Key"
                  placeholder="e.g., PROJ"
                  value={almConfig.projectKey}
                  onChange={(e) => setAlmConfig({ ...almConfig, projectKey: e.target.value })}
                  margin="normal"
                />
              )}

              {almType === 'polarion' && (
                <TextField
                  fullWidth
                  label="Polarion Project ID"
                  placeholder="e.g., proj123"
                  value={almConfig.projectId}
                  onChange={(e) => setAlmConfig({ ...almConfig, projectId: e.target.value })}
                  margin="normal"
                />
              )}

              {almType === 'azure' && (
                <TextField
                  fullWidth
                  label="Azure DevOps Project Name"
                  placeholder="e.g., MyProject"
                  value={almConfig.projectName}
                  onChange={(e) => setAlmConfig({ ...almConfig, projectName: e.target.value })}
                  margin="normal"
                />
              )}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleSync}
              disabled={syncing}
            >
              {syncing ? <CircularProgress size={24} /> : 'Sync'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}

export default ALMIntegration;
