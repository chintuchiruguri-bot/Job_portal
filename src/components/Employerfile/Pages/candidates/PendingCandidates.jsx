import React from 'react';
import { Box, Typography, Container } from '@mui/material';

export default function PendingCandidates() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Pending Candidates
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This is a placeholder page for candidates pending review.
          Implement the full UI here based on your data model.
        </Typography>
      </Box>
    </Container>
  );
}
