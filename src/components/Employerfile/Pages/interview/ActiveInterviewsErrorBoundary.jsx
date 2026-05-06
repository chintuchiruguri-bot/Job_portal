import React from 'react';
import { Box, Container, Paper, Typography, Button, Stack, Alert } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

class ActiveInterviewsErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ActiveInterviews Error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#fafbfc' }}>
          <Container maxWidth="sm">
            <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
              <ErrorOutline sx={{ fontSize: 64, color: '#ef4444', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>Error Loading Interviews</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                An error occurred while loading the interview calendar. Please try refreshing the page.
              </Typography>
              <Alert severity="error" sx={{ mb: 3, textAlign: 'left' }}>
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  {this.state.error?.message || 'Unknown error occurred'}
                </Typography>
              </Alert>
              <Stack direction="row" spacing={2} justifyContent="center">
                <Button variant="contained" startIcon={<Refresh />} onClick={this.handleReset}>
                  Refresh Page
                </Button>
                <Button variant="outlined" onClick={() => window.history.back()}>
                  Go Back
                </Button>
              </Stack>
            </Paper>
          </Container>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ActiveInterviewsErrorBoundary;
