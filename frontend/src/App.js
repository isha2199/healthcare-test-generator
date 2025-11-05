import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UploadRequirements from './pages/UploadRequirements';
import TestCaseGenerator from './pages/TestCaseGenerator';
import ComplianceChecker from './pages/ComplianceChecker';
import ALMIntegration from './pages/ALMIntegration';
import Reports from './pages/Reports';
import CodeAnalyzer from './pages/CodeAnalyzer';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    success: {
      main: '#4caf50',
    },
    warning: {
      main: '#ff9800',
    },
    error: {
      main: '#f44336',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
    setLoading(false);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <Login setIsAuthenticated={setIsAuthenticated} />
            }
          />
          <Route
            path="/dashboard"
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/upload-requirements"
            element={isAuthenticated ? <UploadRequirements /> : <Navigate to="/login" />}
          />
          <Route
            path="/generate-testcases"
            element={isAuthenticated ? <TestCaseGenerator /> : <Navigate to="/login" />}
          />
          <Route
            path="/compliance"
            element={isAuthenticated ? <ComplianceChecker /> : <Navigate to="/login" />}
          />
          <Route
            path="/alm-integration"
            element={isAuthenticated ? <ALMIntegration /> : <Navigate to="/login" />}
          />
          <Route
            path="/reports"
            element={isAuthenticated ? <Reports /> : <Navigate to="/login" />}
          />
          <Route
            path="/code-analyzer"
            element={isAuthenticated ? <CodeAnalyzer /> : <Navigate to="/login" />}
          />
          <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
