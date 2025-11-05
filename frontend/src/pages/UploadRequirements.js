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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormGroup,
  FormControlLabel,
} from '@mui/material';
import Navbar from '../components/Navbar';
import { requirementsAPI } from '../services/api';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

function UploadRequirements() {
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Functional',
    priority: 'Medium',
    standards: [],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const standards = ['FDA', 'IEC62304', 'ISO9001', 'ISO13485', 'ISO27001', 'GDPR'];

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleStandardChange = (standard) => {
    setFormData((prev) => ({
      ...prev,
      standards: prev.standards.includes(standard)
        ? prev.standards.filter((s) => s !== standard)
        : [...prev.standards, standard],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!file || !formData.title) {
      setError('Please provide a file and title');
      return;
    }

    setLoading(true);

    try {
      const uploadData = new FormData();
      uploadData.append('file', file);
      uploadData.append('title', formData.title);
      uploadData.append('category', formData.category);
      uploadData.append('priority', formData.priority);
      uploadData.append('standards', formData.standards.join(','));

      const response = await requirementsAPI.upload(uploadData);
      setMessage('Requirement uploaded successfully!');
      setFile(null);
      setFormData({
        title: '',
        category: 'Functional',
        priority: 'Medium',
        standards: [],
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
          Upload Requirements
        </Typography>

        <Card>
          <CardContent>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Requirement Title"
                margin="normal"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />

              <FormControl fullWidth margin="normal">
                <InputLabel>Category</InputLabel>
                <Select
                  value={formData.category}
                  label="Category"
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <MenuItem value="Functional">Functional</MenuItem>
                  <MenuItem value="Non-Functional">Non-Functional</MenuItem>
                  <MenuItem value="Security">Security</MenuItem>
                  <MenuItem value="Compliance">Compliance</MenuItem>
                  <MenuItem value="Performance">Performance</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth margin="normal">
                <InputLabel>Priority</InputLabel>
                <Select
                  value={formData.priority}
                  label="Priority"
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                >
                  <MenuItem value="Critical">Critical</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="Low">Low</MenuItem>
                </Select>
              </FormControl>

              <Typography variant="subtitle1" sx={{ mt: 3, mb: 2, fontWeight: 'bold' }}>
                Applicable Standards
              </Typography>
              <FormGroup>
                {standards.map((standard) => (
                  <FormControlLabel
                    key={standard}
                    control={
                      <Checkbox
                        checked={formData.standards.includes(standard)}
                        onChange={() => handleStandardChange(standard)}
                      />
                    }
                    label={standard}
                  />
                ))}
              </FormGroup>

              <Box sx={{ mt: 3, mb: 2 }}>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUploadIcon />}
                  fullWidth
                >
                  Choose File
                  <input
                    type="file"
                    hidden
                    accept=".pdf,.docx,.xml,.md,.txt"
                    onChange={handleFileChange}
                  />
                </Button>
                {file && (
                  <Typography variant="body2" sx={{ mt: 1, color: 'green' }}>
                    ✓ {file.name}
                  </Typography>
                )}
              </Box>

              <Button
                fullWidth
                variant="contained"
                type="submit"
                disabled={loading}
                sx={{ mt: 2 }}
              >
                {loading ? <CircularProgress size={24} /> : 'Upload Requirement'}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default UploadRequirements;
