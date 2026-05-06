// ================================================================
// FORM STEPPER - JOB POST FORM
// Main orchestrator for multi-step job posting form
// Features: Step navigation, Data management, Validation, Submission
// ================================================================

import React, { useState, useEffect } from 'react';
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Paper,
  Container,
  Typography,
  Stack,
  IconButton,
  LinearProgress,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  NavigateNext as NextIcon,
  NavigateBefore as BackIcon,
  Save as SaveIcon,
  Close as CloseIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha } from '@mui/material/styles';

// Import all step components (folder is `JobsPostForm` — filenames use slightly different names)
import Step1BasicInfo from './JobsPostForm/Step1BasicInfo';
import Step2JobDetails from './JobsPostForm/Step2JobDetail';
import Step3Requirements from './JobsPostForm/Step3Requirement';
import Step4Compensation from './JobsPostForm/Step4Compensation';
import Step5Categories from './JobsPostForm/Step5Categories';
import Step6AdditionalReq from './JobsPostForm/Step6AdditionalReq';
import Step7Benefits from './JobsPostForm/Step7Benefits';
import Step8Review from './JobsPostForm/Step8Review';

// Professional Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8c9eff',
      dark: '#5568d3',
    },
    secondary: {
      main: '#764ba2',
    },
    success: {
      main: '#10b981',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ef4444',
    },
    info: {
      main: '#3b82f6',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiStepIcon: {
      styleOverrides: {
        root: {
          '&.Mui-completed': {
            color: '#10b981',
          },
          '&.Mui-active': {
            color: '#667eea',
          },
        },
      },
    },
  },
});

// Styled Components
const StepperContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
  position: 'sticky',
  top: 16,
  zIndex: 100,
  backgroundColor: 'white',
}));

const FormContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 16,
  marginBottom: theme.spacing(3),
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
}));

const NavigationBar = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  borderRadius: 16,
  position: 'sticky',
  bottom: 16,
  zIndex: 100,
  backgroundColor: 'white',
  boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.1)',
}));

// Step configuration
const steps = [
  {
    label: 'Basic Info',
    description: 'Job title, company, location',
    component: Step1BasicInfo,
    requiredFields: ['jobTitle', 'company', 'location', 'employmentType'],
  },
  {
    label: 'Job Details',
    description: 'Description, responsibilities',
    component: Step2JobDetails,
    requiredFields: ['description', 'responsibilities', 'requirements'],
  },
  {
    label: 'Requirements',
    description: 'Screening & documents',
    component: Step3Requirements,
    requiredFields: [],
  },
  {
    label: 'Compensation',
    description: 'Salary & benefits',
    component: Step4Compensation,
    requiredFields: ['baseSalary', 'currency'],
  },
  {
    label: 'Categories',
    description: 'Tags & publishing',
    component: Step5Categories,
    requiredFields: ['primaryCategory', 'industry'],
  },
  {
    label: 'Additional Req',
    description: 'Special requirements',
    component: Step6AdditionalReq,
    requiredFields: [],
  },
  {
    label: 'Benefits',
    description: 'Perks & benefits',
    component: Step7Benefits,
    requiredFields: [],
  },
  {
    label: 'Review',
    description: 'Review & submit',
    component: Step8Review,
    requiredFields: [],
  },
];

const FormStepper = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // State Management
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [exitDialog, setExitDialog] = useState(false);
  const [saving, setSaving] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('jobPostDraft');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed.formData || {});
        setActiveStep(parsed.activeStep || 0);
        setCompletedSteps(new Set(parsed.completedSteps || []));
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  // Save draft to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (Object.keys(formData).length > 0) {
        localStorage.setItem(
          'jobPostDraft',
          JSON.stringify({
            formData,
            activeStep,
            completedSteps: Array.from(completedSteps),
            savedAt: new Date().toISOString(),
          })
        );
      }
    }, 1000); // Debounce 1 second

    return () => clearTimeout(timeoutId);
  }, [formData, activeStep, completedSteps]);

  // Validate current step
  const validateStep = (stepIndex) => {
    const step = steps[stepIndex];
    const newErrors = {};
    let isValid = true;

    step.requiredFields.forEach((field) => {
      const value = formData[field];
      
      if (!value || (Array.isArray(value) && value.length === 0) || value === '') {
        newErrors[field] = 'This field is required';
        isValid = false;
      }
    });

    // Additional validations
    if (stepIndex === 0) {
      if (formData.experienceMin && formData.experienceMax) {
        if (parseInt(formData.experienceMin) > parseInt(formData.experienceMax)) {
          newErrors.experienceMax = 'Max experience must be greater than min';
          isValid = false;
        }
      }
    }

    if (stepIndex === 1) {
      if (formData.description && formData.description.length < 50) {
        newErrors.description = 'Description must be at least 50 characters';
        isValid = false;
      }
      
      const validResponsibilities = formData.responsibilities?.filter(r => r.trim()).length || 0;
      if (validResponsibilities === 0) {
        newErrors.responsibilities = 'At least one responsibility is required';
        isValid = false;
      }

      const validRequirements = formData.requirements?.filter(r => r.trim()).length || 0;
      if (validRequirements === 0) {
        newErrors.requirements = 'At least one requirement is required';
        isValid = false;
      }
    }

    if (stepIndex === 3) {
      if (formData.baseSalary && parseFloat(formData.baseSalary) <= 0) {
        newErrors.baseSalary = 'Base salary must be greater than 0';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle next step
  const handleNext = () => {
    if (validateStep(activeStep)) {
      // Mark current step as completed
      setCompletedSteps(new Set([...completedSteps, activeStep]));
      
      // Move to next step
      setActiveStep((prevStep) => prevStep + 1);
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Clear errors
      setErrors({});
    } else {
      showSnackbar('Please fill in all required fields', 'error');
      
      // Scroll to first error
      setTimeout(() => {
        const firstError = document.querySelector('.Mui-error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  // Handle back step
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setErrors({});
  };

  // Handle step click
  const handleStepClick = (stepIndex) => {
    // Allow navigation to completed steps or next step
    if (completedSteps.has(stepIndex) || stepIndex === activeStep || stepIndex === activeStep + 1) {
      setActiveStep(stepIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setErrors({});
    }
  };

  // Handle edit from review
  const handleEdit = (stepIndex) => {
    setActiveStep(stepIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Save draft
  const handleSaveDraft = async () => {
    setSaving(true);
    
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Save to localStorage (already done by useEffect, but this is explicit)
      localStorage.setItem(
        'jobPostDraft',
        JSON.stringify({
          formData,
          activeStep,
          completedSteps: Array.from(completedSteps),
          savedAt: new Date().toISOString(),
        })
      );
      
      showSnackbar('Draft saved successfully!', 'success');
    } catch (error) {
      showSnackbar('Failed to save draft', 'error');
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  // Submit form
  const handleSubmit = async (data) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      console.log('Submitting job posting:', data);
      
      // Clear draft
      localStorage.removeItem('jobPostDraft');
      
      showSnackbar('Job posted successfully!', 'success');
      
      // Redirect or reset form
      setTimeout(() => {
        // window.location.href = '/jobs';
        handleReset();
      }, 2000);
    } catch (error) {
      showSnackbar('Failed to post job', 'error');
      console.error('Submit error:', error);
      throw error;
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({});
    setActiveStep(0);
    setCompletedSteps(new Set());
    setErrors({});
    localStorage.removeItem('jobPostDraft');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show snackbar
  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Handle exit
  const handleExit = () => {
    if (Object.keys(formData).length > 0) {
      setExitDialog(true);
    } else {
      window.history.back();
    }
  };

  // Confirm exit
  const confirmExit = (save) => {
    if (save) {
      handleSaveDraft();
    } else {
      localStorage.removeItem('jobPostDraft');
    }
    setExitDialog(false);
    // window.history.back();
  };

  // Get current step component
  const CurrentStepComponent = steps[activeStep].component;

  // Calculate overall progress
  const overallProgress = ((completedSteps.size + (activeStep > completedSteps.size ? 1 : 0)) / steps.length) * 100;

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
        <Container maxWidth="lg">
          {/* Header */}
          <Paper
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              color: 'white',
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h4" fontWeight={900} gutterBottom>
                  Post a New Job
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Step {activeStep + 1} of {steps.length}: {steps[activeStep].description}
                </Typography>
              </Box>
              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  startIcon={<SaveIcon />}
                  onClick={handleSaveDraft}
                  disabled={saving}
                  sx={{
                    color: 'white',
                    borderColor: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      bgcolor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  {saving ? 'Saving...' : 'Save Draft'}
                </Button>
                <IconButton
                  onClick={handleExit}
                  sx={{
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Stack>
            </Stack>
            
            {/* Progress Bar */}
            <Box sx={{ mt: 2 }}>
              <LinearProgress
                variant="determinate"
                value={overallProgress}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,0.3)',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: 'white',
                    borderRadius: 4,
                  },
                }}
              />
              <Typography variant="caption" sx={{ mt: 0.5, display: 'block', opacity: 0.9 }}>
                {Math.round(overallProgress)}% Complete
              </Typography>
            </Box>
          </Paper>

          {/* Stepper */}
          <StepperContainer>
            <Stepper
              activeStep={activeStep}
              alternativeLabel={!isMobile}
              orientation={isMobile ? 'vertical' : 'horizontal'}
            >
              {steps.map((step, index) => (
                <Step
                  key={step.label}
                  completed={completedSteps.has(index)}
                  onClick={() => handleStepClick(index)}
                  sx={{
                    cursor: completedSteps.has(index) || index === activeStep || index === activeStep + 1
                      ? 'pointer'
                      : 'default',
                  }}
                >
                  <StepLabel>
                    <Typography variant="body2" fontWeight={index === activeStep ? 700 : 400}>
                      {step.label}
                    </Typography>
                    {!isMobile && (
                      <Typography variant="caption" color="text.secondary">
                        {step.description}
                      </Typography>
                    )}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </StepperContainer>

          {/* Form Content */}
          <FormContainer>
            {activeStep === steps.length - 1 ? (
              // Review Step
              <CurrentStepComponent
                formData={formData}
                onEdit={handleEdit}
                onSubmit={handleSubmit}
                onSaveDraft={handleSaveDraft}
              />
            ) : (
              // All Other Steps
              <CurrentStepComponent
                formData={formData}
                setFormData={setFormData}
                errors={errors}
              />
            )}
          </FormContainer>

          {/* Navigation */}
          {activeStep !== steps.length - 1 && (
            <NavigationBar>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Button
                  onClick={handleBack}
                  disabled={activeStep === 0}
                  startIcon={<BackIcon />}
                  size="large"
                >
                  Back
                </Button>

                <Stack direction="row" alignItems="center" spacing={2}>
                  <Typography variant="body2" color="text.secondary">
                    Step {activeStep + 1} of {steps.length}
                  </Typography>
                  
                  {activeStep === steps.length - 2 ? (
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      endIcon={<CheckIcon />}
                      size="large"
                      sx={{
                        minWidth: 160,
                        background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.info.main} 100%)`,
                      }}
                    >
                      Review
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      endIcon={<NextIcon />}
                      size="large"
                      sx={{
                        minWidth: 160,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      }}
                    >
                      Next
                    </Button>
                  )}
                </Stack>
              </Stack>
            </NavigationBar>
          )}
        </Container>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            sx={{ width: '100%', borderRadius: 2 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Exit Dialog */}
        <Dialog open={exitDialog} onClose={() => setExitDialog(false)}>
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <WarningIcon color="warning" />
              <Typography variant="h6" fontWeight={700}>
                Save Your Progress?
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary">
              You have unsaved changes. Would you like to save your progress as a draft before
              leaving?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => confirmExit(false)} color="error">
              Discard Changes
            </Button>
            <Button onClick={() => setExitDialog(false)}>Cancel</Button>
            <Button onClick={() => confirmExit(true)} variant="contained">
              Save & Exit
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default FormStepper;