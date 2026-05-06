import React from 'react';
import { Box, Typography, Container } from '@mui/material';

export default function SelectedCandidates() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Selected Candidates
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This is a placeholder page for shortlisted/selected candidates. Replace
          this with the full implementation as needed.
        </Typography>
      </Box>
    </Container>
  );
}
