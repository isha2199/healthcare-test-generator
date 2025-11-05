import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { requirementsAPI, testCasesAPI, complianceAPI } from '../services/api';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import TestIcon from '@mui/icons-material/Assignment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DescriptionIcon from '@mui/icons-material/Description';

function Dashboard() {
  const [stats, setStats] = useState({
    requirements: 0,
    testCases: 0,
    reports: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [reqRes, tcRes, repRes] = await Promise.all([
        requirementsAPI.getAll(),
        testCasesAPI.getAll(),
        complianceAPI.getReports(),
      ]);

      setStats({
        requirements: reqRes.data.length,
        testCases: tcRes.data.length,
        reports: repRes.data.length,
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Icon sx={{ fontSize: 40, color }} />
          <Box>
            <Typography color="textSecondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              {value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
          Dashboard
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  icon={UploadFileIcon}
                  title="Requirements"
                  value={stats.requirements}
                  color="#1976d2"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  icon={TestIcon}
                  title="Test Cases"
                  value={stats.testCases}
                  color="#4caf50"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  icon={DescriptionIcon}
                  title="Reports"
                  value={stats.reports}
                  color="#ff9800"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  icon={CheckCircleIcon}
                  title="Compliance"
                  value="Ready"
                  color="#dc004e"
                />
              </Grid>
            </Grid>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Quick Actions
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Button
                        variant="contained"
                        fullWidth
                        href="/upload-requirements"
                      >
                        Upload Requirements
                      </Button>
                      <Button
                        variant="contained"
                        fullWidth
                        href="/generate-testcases"
                      >
                        Generate Test Cases
                      </Button>
                      <Button
                        variant="contained"
                        fullWidth
                        href="/compliance"
                      >
                        Check Compliance
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Supported Standards
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {['FDA 21 CFR Part 11', 'IEC 62304', 'ISO 9001', 'ISO 13485', 'ISO 27001', 'GDPR'].map(
                        (standard) => (
                          <Typography key={standard} variant="body2">
                            ✓ {standard}
                          </Typography>
                        )
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </>
        )}
      </Container>
    </>
  );
}

export default Dashboard;
