// ================================================================
// STEP 8: REVIEW & SUBMIT - JOB POST FORM
// Final review and submission
// Features: Complete preview, Edit links, Validation, Submit
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  Grid,
  Chip,
  Divider,
  Alert,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
  Edit as EditIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Work as JobIcon,
  Business as CompanyIcon,
  AttachMoney as MoneyIcon,
  Category as CategoryIcon,
  Security as SecurityIcon,
  CardGiftcard as BenefitIcon,
  Send as SendIcon,
  Save as SaveIcon,
  Visibility as PreviewIcon,
  Description as DescriptionIcon,
  Assignment as TaskIcon,
  Star as StarIcon,
  Language as LanguageIcon,
  Flight as TravelIcon,
  Schedule as ScheduleIcon,
  Public as PublicIcon,
  EmojiEvents as AwardIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha } from '@mui/material/styles';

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
});

// Styled Components
const SectionCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

const ReviewRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  padding: theme.spacing(1.5, 0),
  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.05)}`,
  '&:last-child': {
    borderBottom: 'none',
  },
}));

const Step8Review = ({ formData, onEdit, onSubmit, onSaveDraft }) => {
  const [submitting, setSubmitting] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [validationIssues, setValidationIssues] = useState([]);

  // Calculate completion percentage
  const calculateCompletion = () => {
    const steps = [
      { name: 'Basic Info', fields: ['jobTitle', 'company', 'location', 'employmentType'] },
      { name: 'Job Details', fields: ['description', 'responsibilities', 'requirements'] },
      { name: 'Requirements', fields: ['screeningQuestions', 'requiredDocuments'] },
      { name: 'Compensation', fields: ['baseSalary', 'currency'] },
      { name: 'Categories', fields: ['primaryCategory', 'industry'] },
      { name: 'Additional Req', fields: ['workAuthRequired'] },
      { name: 'Benefits', fields: ['selectedBenefits'] },
    ];

    let completed = 0;
    let total = steps.length;

    steps.forEach((step) => {
      const hasData = step.fields.some((field) => {
        const value = formData[field];
        if (Array.isArray(value)) return value.length > 0;
        return value && value !== '';
      });
      if (hasData) completed++;
    });

    return Math.round((completed / total) * 100);
  };

  const completionPercentage = calculateCompletion();

  // Validate form
  const validateForm = () => {
    const issues = [];

    // Required fields validation
    if (!formData.jobTitle) issues.push('Job title is required');
    if (!formData.company) issues.push('Company name is required');
    if (!formData.location) issues.push('Location is required');
    if (!formData.employmentType) issues.push('Employment type is required');
    if (!formData.description || formData.description.length < 50)
      issues.push('Job description must be at least 50 characters');
    if (!formData.baseSalary) issues.push('Base salary is required');
    if (!formData.primaryCategory) issues.push('Primary category is required');
    if (!formData.industry) issues.push('Industry is required');

    setValidationIssues(issues);
    return issues.length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveDraft = async () => {
    if (onSaveDraft) {
      await onSaveDraft(formData);
    }
  };

  const formatCurrency = (amount) => {
    const symbol = formData.currency === 'USD' ? '$' : formData.currency === 'EUR' ? '€' : '₹';
    return `${symbol} ${parseFloat(amount || 0).toLocaleString()}`;
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="success" icon={<CheckIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 8 of 8: Review & Submit
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Review all details before publishing your job posting
          </Typography>
        </Alert>

        {/* Completion Status */}
        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            color: 'white',
          }}
        >
          <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h5" fontWeight={900}>
                {completionPercentage}% Complete
              </Typography>
              <AwardIcon sx={{ fontSize: 40 }} />
            </Stack>
            <LinearProgress
              variant="determinate"
              value={completionPercentage}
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
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {completionPercentage === 100
                ? 'Your job posting is complete and ready to publish!'
                : 'Complete all required fields to publish'}
            </Typography>
          </Stack>
        </Paper>

        {/* Validation Issues */}
        {validationIssues.length > 0 && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
            <Typography variant="subtitle2" fontWeight={700} gutterBottom>
              Please fix the following issues:
            </Typography>
            <List dense>
              {validationIssues.map((issue, index) => (
                <ListItem key={index} sx={{ py: 0 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <WarningIcon color="error" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={issue} />
                </ListItem>
              ))}
            </List>
          </Alert>
        )}

        {/* Step 1: Basic Information */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <JobIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Basic Information
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(0)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Job Title:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.jobTitle || 'Not specified'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Company:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.company || 'Not specified'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Location:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.location || 'Not specified'}
                  </Typography>
                </ReviewRow>
              </Grid>
              <Grid item xs={12} md={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Employment Type:
                  </Typography>
                  <Chip
                    label={formData.employmentType || 'Not specified'}
                    size="small"
                    color="primary"
                  />
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Experience:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.experienceMin || 0} - {formData.experienceMax || 0} years
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Openings:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.numberOfOpenings || 1}
                  </Typography>
                </ReviewRow>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Step 2: Job Details */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <DescriptionIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Details
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(1)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Description
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-line' }}>
                  {formData.description?.substring(0, 300) || 'Not provided'}
                  {formData.description?.length > 300 && '...'}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Key Responsibilities ({formData.responsibilities?.filter((r) => r.trim()).length || 0})
                </Typography>
                <List dense>
                  {formData.responsibilities?.slice(0, 3).map((resp, index) =>
                    resp.trim() ? (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckIcon color="success" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText
                          primary={resp}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    ) : null
                  )}
                  {formData.responsibilities?.filter((r) => r.trim()).length > 3 && (
                    <Typography variant="caption" color="text.secondary" sx={{ pl: 5 }}>
                      +{formData.responsibilities.filter((r) => r.trim()).length - 3} more
                    </Typography>
                  )}
                </List>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Requirements ({formData.requirements?.filter((r) => r.trim()).length || 0})
                </Typography>
                <List dense>
                  {formData.requirements?.slice(0, 3).map((req, index) =>
                    req.trim() ? (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <StarIcon color="warning" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={req} primaryTypographyProps={{ variant: 'body2' }} />
                      </ListItem>
                    ) : null
                  )}
                  {formData.requirements?.filter((r) => r.trim()).length > 3 && (
                    <Typography variant="caption" color="text.secondary" sx={{ pl: 5 }}>
                      +{formData.requirements.filter((r) => r.trim()).length - 3} more
                    </Typography>
                  )}
                </List>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Skills
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {formData.skillsRequired?.slice(0, 8).map((skill, index) => (
                    <Chip key={index} label={skill} size="small" color="error" />
                  ))}
                  {formData.skillsRequired?.length > 8 && (
                    <Chip label={`+${formData.skillsRequired.length - 8}`} size="small" />
                  )}
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Step 3: Requirements & Screening */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <TaskIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Requirements & Screening
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(2)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Screening Questions:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.screeningQuestions?.length || 0} questions
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Required Documents:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.requiredDocuments?.length || 0} documents
                  </Typography>
                </ReviewRow>
              </Grid>
              <Grid item xs={12} sm={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Assessment Tests:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.assessmentTests?.length || 0} tests
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Interview Rounds:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.interviewProcess?.length || 0} rounds
                  </Typography>
                </ReviewRow>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Step 4: Compensation */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <MoneyIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Compensation & Benefits
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(3)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Base Salary:
                  </Typography>
                  <Typography variant="body2" fontWeight={700} sx={{ color: 'success.main' }}>
                    {formatCurrency(formData.baseSalary)}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    HRA:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formatCurrency(formData.hra)}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Performance Bonus:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.hasPerformanceBonus ? formatCurrency(formData.performanceBonusAmount) : 'No'}
                  </Typography>
                </ReviewRow>
              </Grid>
              <Grid item xs={12} md={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Equity:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.hasEquity
                      ? `${formData.equityAmount} ${formData.equityType}`
                      : 'No'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Health Insurance:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.healthInsurance ? 'Yes' : 'No'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    PTO:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.paidTimeOff || 0} days/year
                  </Typography>
                </ReviewRow>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Step 5: Categories */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <CategoryIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Categories & Publishing
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(4)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Category:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.primaryCategory || 'Not specified'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Industry:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.industry || 'Not specified'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Tags:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.tags?.length || 0} tags
                  </Typography>
                </ReviewRow>
              </Grid>
              <Grid item xs={12} sm={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Visibility:
                  </Typography>
                  <Chip
                    label={formData.visibility || 'Public'}
                    size="small"
                    color="primary"
                    icon={<PublicIcon />}
                  />
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Job Boards:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.postToJobBoards?.length || 0} selected
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Special:
                  </Typography>
                  <Stack direction="row" spacing={0.5}>
                    {formData.featured && <Chip label="Featured" size="small" color="warning" />}
                    {formData.urgent && <Chip label="Urgent" size="small" color="error" />}
                    {!formData.featured && !formData.urgent && (
                      <Typography variant="body2">None</Typography>
                    )}
                  </Stack>
                </ReviewRow>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Step 6: Additional Requirements */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <SecurityIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Additional Requirements
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(5)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Work Authorization:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.workAuthRequired ? 'Required' : 'Not required'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Background Check:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.backgroundCheck ? 'Yes' : 'No'}
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Travel:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.travelRequired ? `${formData.travelPercentage}%` : 'No'}
                  </Typography>
                </ReviewRow>
              </Grid>
              <Grid item xs={12} sm={6}>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Languages:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.languageRequirements?.length || 0} required
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Certifications:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.certificationsRequired?.length || 0} required
                  </Typography>
                </ReviewRow>
                <ReviewRow>
                  <Typography variant="body2" color="text.secondary" sx={{ width: 150 }}>
                    Work Environment:
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formData.workEnvironment || 'Office'}
                  </Typography>
                </ReviewRow>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Step 7: Benefits */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <BenefitIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Benefits & Perks
              </Typography>
            </Stack>
            <Button size="small" startIcon={<EditIcon />} onClick={() => onEdit(6)}>
              Edit
            </Button>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Total Benefits: {(formData.selectedBenefits?.length || 0) + (formData.customBenefits?.length || 0)}
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
              {formData.selectedBenefits?.slice(0, 10).map((benefit, index) => (
                <Chip key={index} label={benefit.replace(/-/g, ' ')} size="small" color="success" />
              ))}
              {formData.selectedBenefits?.length > 10 && (
                <Chip
                  label={`+${formData.selectedBenefits.length - 10} more`}
                  size="small"
                  variant="outlined"
                />
              )}
            </Stack>
          </CardContent>
        </SectionCard>

        {/* Action Buttons */}
        <Paper sx={{ p: 3, borderRadius: 3, position: 'sticky', bottom: 16, zIndex: 10 }}>
          <Stack direction="row" spacing={2} justifyContent="space-between" flexWrap="wrap">
            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                startIcon={<SaveIcon />}
                onClick={handleSaveDraft}
                size="large"
              >
                Save Draft
              </Button>
              <Button
                variant="outlined"
                startIcon={<PreviewIcon />}
                onClick={() => setPreviewOpen(true)}
                size="large"
              >
                Preview
              </Button>
            </Stack>
            <Button
              variant="contained"
              size="large"
              startIcon={submitting ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
              onClick={handleSubmit}
              disabled={submitting || completionPercentage < 100}
              sx={{
                minWidth: 200,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              }}
            >
              {submitting ? 'Publishing...' : 'Publish Job'}
            </Button>
          </Stack>
        </Paper>

        {/* Preview Dialog */}
        <Dialog
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PreviewIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Posting Preview
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h5" fontWeight={900} gutterBottom>
                  {formData.jobTitle || 'Job Title'}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip icon={<CompanyIcon />} label={formData.company} size="small" />
                  <Chip icon={<InfoIcon />} label={formData.location} size="small" />
                  <Chip label={formData.employmentType} size="small" color="primary" />
                  {formData.featured && <Chip label="Featured" size="small" color="warning" />}
                  {formData.urgent && <Chip label="Urgent" size="small" color="error" />}
                </Stack>
              </Box>

              <Divider />

              <Box>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  About the Role
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-line' }}>
                  {formData.description || 'No description provided'}
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Compensation
                </Typography>
                <Typography variant="h5" fontWeight={900} sx={{ color: 'success.main' }}>
                  {formatCurrency(formData.baseSalary)} / year
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Key Benefits
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {formData.selectedBenefits?.slice(0, 6).map((benefit, index) => (
                    <Chip key={index} label={benefit.replace(/-/g, ' ')} size="small" />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPreviewOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default Step8Review;