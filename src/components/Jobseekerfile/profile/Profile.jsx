import React from 'react';
import { Box, Container } from '@mui/material';
import ProfileForm from './ProfileForm';

export default function Profile() {
  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 } }}>
      <Container maxWidth="lg">
        <ProfileForm />
      </Container>
    </Box>
  );
}