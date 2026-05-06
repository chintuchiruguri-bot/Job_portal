// ================================================================
// STEP 2: JOB DETAILS - JOB POST FORM
// Comprehensive job description and requirements
// Features: Description, Responsibilities, Requirements, Skills, Benefits
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Stack,
  Grid,
  Chip,
  InputAdornment,
  FormHelperText,
  Autocomplete,
  Divider,
  Alert,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
} from '@mui/material';
import {
  Description as DescriptionIcon,
  CheckCircle as CheckIcon,
  Assignment as TaskIcon,
  School as EducationIcon,
  EmojiObjects as SkillIcon,
  CardGiftcard as BenefitIcon,
  Info as InfoIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Star as StarIcon,
  WorkspacePremium as PremiumIcon,
  LocalHospital as HealthIcon,
  Flight as VacationIcon,
  FitnessCenter as GymIcon,
  Restaurant as FoodIcon,
  DirectionsBus as TransportIcon,
  Computer as DeviceIcon,
  MenuBook as LearningIcon,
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
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    transition: 'all 0.2s ease',
    '&:hover': {
      boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
    },
    '&.Mui-focused': {
      boxShadow: `0 4px 16px ${alpha(theme.palette.primary.main, 0.2)}`,
    },
  },
}));

// Mock Data
const popularSkills = [
  'React', 'Node.js', 'JavaScript', 'TypeScript', 'Python', 'Java',
  'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Redis',
  'Git', 'Agile', 'REST API', 'GraphQL', 'CI/CD', 'Testing',
  'System Design', 'Microservices', 'DevOps', 'Machine Learning',
];

const educationLevels = [
  "Bachelor's Degree",
  "Master's Degree",
  "PhD",
  "Diploma",
  "Certification",
  "No specific requirement",
];

const commonBenefits = [
  { label: 'Health Insurance', icon: <HealthIcon />, category: 'health' },
  { label: 'Paid Time Off', icon: <VacationIcon />, category: 'time-off' },
  { label: 'Gym Membership', icon: <GymIcon />, category: 'wellness' },
  { label: 'Free Meals', icon: <FoodIcon />, category: 'food' },
  { label: 'Transport Allowance', icon: <TransportIcon />, category: 'transport' },
    { label: 'Work From Home', icon: <DeviceIcon />, category: 'flexibility' },
  { label: 'Learning Budget', icon: <LearningIcon />, category: 'learning' },
  { label: 'Stock Options', icon: <PremiumIcon />, category: 'financial' },
];

const Step2JobDetails = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    description: formData.description || '',
    responsibilities: formData.responsibilities || [''],
    requirements: formData.requirements || [''],
    qualifications: formData.qualifications || [],
    skillsRequired: formData.skillsRequired || [],
    skillsPreferred: formData.skillsPreferred || [],
    benefits: formData.benefits || [],
    customBenefits: formData.customBenefits || [''],
    ...formData,
  });

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const handleArrayChange = (field, index, value) => {
    const newArray = [...localData[field]];
    newArray[index] = value;
    handleChange(field, newArray);
  };

  const handleArrayAdd = (field) => {
    const newArray = [...localData[field], ''];
    handleChange(field, newArray);
  };

  const handleArrayRemove = (field, index) => {
    const newArray = localData[field].filter((_, i) => i !== index);
    handleChange(field, newArray.length > 0 ? newArray : ['']);
  };

  const handleBenefitToggle = (benefit) => {
    const benefits = localData.benefits || [];
    const exists = benefits.find(b => b === benefit.label);
    
    if (exists) {
      handleChange('benefits', benefits.filter(b => b !== benefit.label));
    } else {
      handleChange('benefits', [...benefits, benefit.label]);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 2 of 4: Job Details
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Provide detailed information about the role and requirements
          </Typography>
        </Alert>

        {/* Job Description Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <DescriptionIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Description
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <StyledTextField
              fullWidth
              required
              multiline
              rows={8}
              label="Job Description"
              placeholder="Provide a comprehensive description of the role, including what the candidate will be working on, the team structure, and growth opportunities..."
              value={localData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              error={!!errors.description}
              helperText={
                errors.description || 
                `${localData.description.length} characters • Be detailed and engaging`
              }
            />
          </CardContent>
        </SectionCard>

        {/* Responsibilities Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <TaskIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Key Responsibilities
                </Typography>
              </Stack>
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={() => handleArrayAdd('responsibilities')}
              >
                Add Responsibility
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Stack spacing={2}>
              {localData.responsibilities.map((resp, index) => (
                <Stack key={index} direction="row" spacing={1} alignItems="flex-start">
                  <Box sx={{ pt: 2 }}>
                    <CheckIcon color="success" fontSize="small" />
                  </Box>
                  <StyledTextField
                    fullWidth
                    placeholder={`Responsibility ${index + 1}`}
                    value={resp}
                    onChange={(e) => handleArrayChange('responsibilities', index, e.target.value)}
                    error={!!errors[`responsibilities${index}`]}
                    helperText={errors[`responsibilities${index}`]}
                  />
                  {localData.responsibilities.length > 1 && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleArrayRemove('responsibilities', index)}
                      sx={{ mt: 1 }}
                    >
                      <CloseIcon />
                    </IconButton>
                  )}
                </Stack>
              ))}
            </Stack>
            <FormHelperText sx={{ mt: 1 }}>
              List the main responsibilities and day-to-day tasks
            </FormHelperText>
          </CardContent>
        </SectionCard>

        {/* Requirements Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <StarIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Requirements
                </Typography>
              </Stack>
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={() => handleArrayAdd('requirements')}
              >
                Add Requirement
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Stack spacing={2}>
              {localData.requirements.map((req, index) => (
                <Stack key={index} direction="row" spacing={1} alignItems="flex-start">
                  <Box sx={{ pt: 2 }}>
                    <StarIcon color="warning" fontSize="small" />
                  </Box>
                  <StyledTextField
                    fullWidth
                    placeholder={`Requirement ${index + 1}`}
                    value={req}
                    onChange={(e) => handleArrayChange('requirements', index, e.target.value)}
                    error={!!errors[`requirements${index}`]}
                    helperText={errors[`requirements${index}`]}
                  />
                  {localData.requirements.length > 1 && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleArrayRemove('requirements', index)}
                      sx={{ mt: 1 }}
                    >
                      <CloseIcon />
                    </IconButton>
                  )}
                </Stack>
              ))}
            </Stack>
            <FormHelperText sx={{ mt: 1 }}>
              List must-have qualifications, experience, or skills
            </FormHelperText>
          </CardContent>
        </SectionCard>

        {/* Education & Qualifications Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <EducationIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Education & Qualifications
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Autocomplete
              multiple
              options={educationLevels}
              value={localData.qualifications}
              onChange={(e, newValue) => handleChange('qualifications', newValue)}
              renderInput={(params) => (
                <StyledTextField
                  {...params}
                  label="Educational Qualifications"
                  placeholder="Select required qualifications"
                  helperText="Select one or more educational requirements"
                  error={!!errors.qualifications}
                />
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    key={index}
                    label={option}
                    {...getTagProps({ index })}
                    color="primary"
                    variant="outlined"
                    icon={<EducationIcon />}
                  />
                ))
              }
            />
          </CardContent>
        </SectionCard>

        {/* Skills Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <SkillIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Skills & Technologies
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Required Skills */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Required Skills *
                </Typography>
                <Autocomplete
                  multiple
                  freeSolo
                  options={popularSkills}
                  value={localData.skillsRequired}
                  onChange={(e, newValue) => handleChange('skillsRequired', newValue)}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      placeholder="Add required skills"
                      helperText="Must-have technical skills and technologies"
                      error={!!errors.skillsRequired}
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        key={index}
                        label={option}
                        {...getTagProps({ index })}
                        color="error"
                        variant="filled"
                        size="small"
                      />
                    ))
                  }
                />
              </Grid>

              {/* Preferred Skills */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Preferred Skills
                </Typography>
                <Autocomplete
                  multiple
                  freeSolo
                  options={popularSkills}
                  value={localData.skillsPreferred}
                  onChange={(e, newValue) => handleChange('skillsPreferred', newValue)}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      placeholder="Add preferred skills"
                      helperText="Nice-to-have skills that would be a plus"
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        key={index}
                        label={option}
                        {...getTagProps({ index })}
                        color="success"
                        variant="outlined"
                        size="small"
                      />
                    ))
                  }
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Benefits & Perks Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <BenefitIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Benefits & Perks
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Common Benefits
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {commonBenefits.map((benefit, index) => {
                const isSelected = localData.benefits?.includes(benefit.label);
                return (
                  <Grid item xs={6} sm={4} md={3} key={index}>
                    <Paper
                      onClick={() => handleBenefitToggle(benefit)}
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        cursor: 'pointer',
                        border: `2px solid ${isSelected ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
                        bgcolor: isSelected ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                        borderRadius: 3,
                        transition: 'all 0.2s',
                        '&:hover': {
                          borderColor: theme.palette.primary.main,
                          transform: 'translateY(-2px)',
                          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
                        },
                      }}
                    >
                      <Box sx={{ color: isSelected ? 'primary.main' : 'action.active', mb: 1 }}>
                        {benefit.icon}
                      </Box>
                      <Typography variant="caption" fontWeight={600} display="block">
                        {benefit.label}
                      </Typography>
                      {isSelected && (
                        <CheckIcon 
                          sx={{ 
                            fontSize: 16, 
                            color: 'primary.main',
                            mt: 0.5,
                          }} 
                        />
                      )}
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Additional Benefits
            </Typography>
            <Stack spacing={2}>
              {localData.customBenefits.map((benefit, index) => (
                <Stack key={index} direction="row" spacing={1} alignItems="flex-start">
                  <Box sx={{ pt: 2 }}>
                    <BenefitIcon color="success" fontSize="small" />
                  </Box>
                  <StyledTextField
                    fullWidth
                    placeholder={`Additional benefit ${index + 1}`}
                    value={benefit}
                    onChange={(e) => handleArrayChange('customBenefits', index, e.target.value)}
                  />
                  {localData.customBenefits.length > 1 && (
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleArrayRemove('customBenefits', index)}
                      sx={{ mt: 1 }}
                    >
                      <CloseIcon />
                    </IconButton>
                  )}
                </Stack>
              ))}
              <Button
                size="small"
                startIcon={<AddIcon />}
                onClick={() => handleArrayAdd('customBenefits')}
                sx={{ alignSelf: 'flex-start' }}
              >
                Add Custom Benefit
              </Button>
            </Stack>
          </CardContent>
        </SectionCard>

        {/* Summary */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Details Summary
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              • Description: {localData.description.length} characters
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Responsibilities: {localData.responsibilities.filter(r => r.trim()).length} items
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Requirements: {localData.requirements.filter(r => r.trim()).length} items
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Required Skills: {localData.skillsRequired.length} skills
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Preferred Skills: {localData.skillsPreferred.length} skills
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Benefits: {(localData.benefits?.length || 0) + localData.customBenefits.filter(b => b.trim()).length} total
            </Typography>
          </Stack>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step2JobDetails;