import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, IconButton, Typography, Container, Paper } from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Close from '@mui/icons-material/Close';
import AIInterviewScheduler from './AiInterviewSchedule';

// Styled Components
const FullscreenContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  height: '100vh',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#f8fafc',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '40vh',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
}));

const HeaderBar = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  borderRadius: 0,
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  position: 'sticky',
  top: 0,
  zIndex: 1100,
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'auto',
  position: 'relative',
  zIndex: 1,
}));

const AiInterviewSchedulePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};

  const selectedCandidates = state.selectedCandidates || [];
  const jobTitle = state.jobTitle || '';

  const handleClose = () => {
    navigate(-1);
  };

  const handleScheduleComplete = (result) => {
    navigate(-1);
  };

  return (
    <FullscreenContainer>
      {/* Header Bar */}
      <HeaderBar elevation={0}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton 
            onClick={handleClose}
            sx={{ 
              '&:hover': { 
                bgcolor: alpha('#667eea', 0.1),
                color: '#667eea',
              } 
            }}
          >
            <ArrowBack />
          </IconButton>
          <Box>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Schedule AI Interview
            </Typography>
            {jobTitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {jobTitle} • {selectedCandidates.length} candidate{selectedCandidates.length !== 1 ? 's' : ''} selected
              </Typography>
            )}
          </Box>
        </Box>
        <IconButton 
          onClick={handleClose}
          sx={{ 
            '&:hover': { 
              bgcolor: alpha('#f44336', 0.1),
              color: '#f44336',
            } 
          }}
        >
          <Close />
        </IconButton>
      </HeaderBar>

      {/* Main Content */}
      <ContentWrapper>
        <Container 
          maxWidth="xl" 
          sx={{ 
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            py: 3,
          }}
        >
          <AIInterviewScheduler
            open={true}
            onClose={handleClose}
            selectedCandidates={selectedCandidates}
            jobTitle={jobTitle}
            onScheduleComplete={handleScheduleComplete}
          />
        </Container>
      </ContentWrapper>
    </FullscreenContainer>
  );
};

export default AiInterviewSchedulePage;