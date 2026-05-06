// ================================================================
// STEP 1: BASIC INFO - JOB POST FORM
// Comprehensive job basic information form
// Features: Job title, Company, Location, Type, Salary, Experience
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Stack,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  InputAdornment,
  FormHelperText,
  Autocomplete,
  ToggleButton,
  ToggleButtonGroup,
  Divider,
  Alert,
  IconButton,
  Tooltip,
  Card,
  CardContent,
} from '@mui/material';
import {
  Work as JobIcon,
  Business as CompanyIcon,
  LocationOn as LocationIcon,
  AttachMoney as SalaryIcon,
  Schedule as ScheduleIcon,
  TrendingUp as ExperienceIcon,
  Category as CategoryIcon,
  Language as LanguageIcon,
  Info as InfoIcon,
  Add as AddIcon,
  Close as CloseIcon,
  Home as RemoteIcon,
  LocationCity as OnsiteIcon,
  MergeType as HybridIcon,
  AccessTime as FullTimeIcon,
  WorkOutline as ContractIcon,
  CurrencyRupee as RupeeIcon,
  
} from '@mui/icons-material';
// Reuse some icons as aliases to avoid duplicate imports
const PartTimeIcon = ScheduleIcon;
const DollarIcon = SalaryIcon;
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
const jobCategories = [
  'Software Development',
  'Product Management',
  'Design (UI/UX)',
  'Marketing',
  'Sales',
  'Data Science',
  'DevOps',
  'Quality Assurance',
  'Business Development',
  'Human Resources',
  'Finance',
  'Customer Support',
];

const experienceLevels = [
  'Internship',
  'Entry Level (0-2 years)',
  'Mid Level (2-5 years)',
  'Senior Level (5-10 years)',
  'Lead/Principal (10+ years)',
  'Executive/C-Level',
];

const employmentTypes = [
  { value: 'full-time', label: 'Full-time', icon: <FullTimeIcon /> },
  { value: 'part-time', label: 'Part-time', icon: <PartTimeIcon /> },
  { value: 'contract', label: 'Contract', icon: <ContractIcon /> },
  { value: 'internship', label: 'Internship', icon: <JobIcon /> },
];

const workModes = [
  { value: 'remote', label: 'Remote', icon: <RemoteIcon />, color: '#10b981' },
  { value: 'onsite', label: 'On-site', icon: <OnsiteIcon />, color: '#3b82f6' },
  { value: 'hybrid', label: 'Hybrid', icon: <HybridIcon />, color: '#f59e0b' },
];

const currencies = [
  { value: 'INR', label: '₹ INR', icon: <RupeeIcon /> },
  { value: 'USD', label: '$ USD', icon: <DollarIcon /> },
  { value: 'EUR', label: '€ EUR', icon: <DollarIcon /> },
];

const popularCities = [
  'Bangalore',
  'Mumbai',
  'Delhi',
  'Hyderabad',
  'Pune',
  'Chennai',
  'Kolkata',
  'Gurgaon',
  'Noida',
  'Remote',
];

const Step1BasicInfo = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    jobTitle: formData.jobTitle || '',
    company: formData.company || '',
    department: formData.department || '',
    category: formData.category || '',
    location: formData.location || [],
    workMode: formData.workMode || 'hybrid',
    employmentType: formData.employmentType || 'full-time',
    experienceLevel: formData.experienceLevel || '',
    minExperience: formData.minExperience || '',
    maxExperience: formData.maxExperience || '',
    currency: formData.currency || 'INR',
    salaryMin: formData.salaryMin || '',
    salaryMax: formData.salaryMax || '',
    hideSalary: formData.hideSalary || false,
    positions: formData.positions || 1,
    ...formData,
  });

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const handleLocationAdd = (event, newValue) => {
    handleChange('location', newValue);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 1 of 4: Basic Information
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Let's start with the essential details about the position
          </Typography>
        </Alert>

        {/* Job Details Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <JobIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Details
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Job Title */}
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  required
                  label="Job Title"
                  placeholder="e.g., Senior Full-Stack Developer"
                  value={localData.jobTitle}
                  onChange={(e) => handleChange('jobTitle', e.target.value)}
                  error={!!errors.jobTitle}
                  helperText={errors.jobTitle || 'Enter a clear and specific job title'}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <JobIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Company Name */}
              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  required
                  label="Company Name"
                  placeholder="e.g., Tech Innovations Inc."
                  value={localData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  error={!!errors.company}
                  helperText={errors.company}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CompanyIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Department */}
              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  label="Department"
                  placeholder="e.g., Engineering"
                  value={localData.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                  error={!!errors.department}
                  helperText={errors.department || 'Optional'}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CategoryIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Job Category */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required error={!!errors.category}>
                  <InputLabel>Job Category</InputLabel>
                  <Select
                    value={localData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    label="Job Category"
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="">
                      <em>Select Category</em>
                    </MenuItem>
                    {jobCategories.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>{errors.category || 'Choose the primary category'}</FormHelperText>
                </FormControl>
              </Grid>

              {/* Number of Positions */}
              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Number of Positions"
                  value={localData.positions}
                  onChange={(e) => handleChange('positions', parseInt(e.target.value) || 1)}
                  error={!!errors.positions}
                  helperText={errors.positions || 'How many openings?'}
                  InputProps={{
                    inputProps: { min: 1, max: 100 },
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Location & Work Mode Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <LocationIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Location & Work Mode
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Location */}
              <Grid item xs={12}>
                <Autocomplete
                  multiple
                  freeSolo
                  options={popularCities}
                  value={localData.location}
                  onChange={handleLocationAdd}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      label="Location(s)"
                      placeholder="Add location(s)"
                      helperText="Add one or more locations. Type and press Enter for custom locations."
                      error={!!errors.location}
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <>
                            <InputAdornment position="start">
                              <LocationIcon color="action" />
                            </InputAdornment>
                            {params.InputProps.startAdornment}
                          </>
                        ),
                      }}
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
                      />
                    ))
                  }
                />
              </Grid>

              {/* Work Mode */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Work Mode *
                </Typography>
                <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                  {workModes.map((mode) => (
                    <Chip
                      key={mode.value}
                      icon={mode.icon}
                      label={mode.label}
                      onClick={() => handleChange('workMode', mode.value)}
                      variant={localData.workMode === mode.value ? 'filled' : 'outlined'}
                      color={localData.workMode === mode.value ? 'primary' : 'default'}
                      sx={{
                        px: 2,
                        py: 2.5,
                        height: 'auto',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        borderWidth: 2,
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: `0 4px 12px ${alpha(mode.color, 0.3)}`,
                        },
                      }}
                    />
                  ))}
                </Stack>
                {errors.workMode && (
                  <FormHelperText error>{errors.workMode}</FormHelperText>
                )}
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Employment Details Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <ScheduleIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Employment Details
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Employment Type */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Employment Type *
                </Typography>
                <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                  {employmentTypes.map((type) => (
                    <Chip
                      key={type.value}
                      icon={type.icon}
                      label={type.label}
                      onClick={() => handleChange('employmentType', type.value)}
                      variant={localData.employmentType === type.value ? 'filled' : 'outlined'}
                      color={localData.employmentType === type.value ? 'primary' : 'default'}
                      sx={{
                        px: 2,
                        py: 2.5,
                        height: 'auto',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        borderWidth: 2,
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                        },
                      }}
                    />
                  ))}
                </Stack>
                {errors.employmentType && (
                  <FormHelperText error>{errors.employmentType}</FormHelperText>
                )}
              </Grid>

              {/* Experience Level */}
              <Grid item xs={12}>
                <FormControl fullWidth required error={!!errors.experienceLevel}>
                  <InputLabel>Experience Level</InputLabel>
                  <Select
                    value={localData.experienceLevel}
                    onChange={(e) => handleChange('experienceLevel', e.target.value)}
                    label="Experience Level"
                    startAdornment={
                      <InputAdornment position="start">
                        <ExperienceIcon color="action" />
                      </InputAdornment>
                    }
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="">
                      <em>Select Experience Level</em>
                    </MenuItem>
                    {experienceLevels.map((level) => (
                      <MenuItem key={level} value={level}>
                        {level}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {errors.experienceLevel || 'Choose the required experience level'}
                  </FormHelperText>
                </FormControl>
              </Grid>

              {/* Experience Range */}
              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Minimum Experience (years)"
                  value={localData.minExperience}
                  onChange={(e) => handleChange('minExperience', e.target.value)}
                  error={!!errors.minExperience}
                  helperText={errors.minExperience || 'Minimum years required'}
                  InputProps={{
                    inputProps: { min: 0, max: 50 },
                    startAdornment: (
                      <InputAdornment position="start">
                        <ExperienceIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Maximum Experience (years)"
                  value={localData.maxExperience}
                  onChange={(e) => handleChange('maxExperience', e.target.value)}
                  error={!!errors.maxExperience}
                  helperText={errors.maxExperience || 'Maximum years (optional)'}
                  InputProps={{
                    inputProps: { min: 0, max: 50 },
                    startAdornment: (
                      <InputAdornment position="start">
                        <ExperienceIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Compensation Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <SalaryIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Compensation
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Currency */}
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Currency</InputLabel>
                  <Select
                    value={localData.currency}
                    onChange={(e) => handleChange('currency', e.target.value)}
                    label="Currency"
                    sx={{ borderRadius: 3 }}
                  >
                    {currencies.map((curr) => (
                      <MenuItem key={curr.value} value={curr.value}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          {curr.icon}
                          <Typography>{curr.label}</Typography>
                        </Stack>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Salary Range */}
              <Grid item xs={12} md={4}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Minimum Salary"
                  placeholder="e.g., 800000"
                  value={localData.salaryMin}
                  onChange={(e) => handleChange('salaryMin', e.target.value)}
                  error={!!errors.salaryMin}
                  helperText={errors.salaryMin || 'Per annum'}
                  InputProps={{
                    inputProps: { min: 0 },
                    startAdornment: (
                      <InputAdornment position="start">
                        {localData.currency === 'INR' ? '₹' : '$'}
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Maximum Salary"
                  placeholder="e.g., 1500000"
                  value={localData.salaryMax}
                  onChange={(e) => handleChange('salaryMax', e.target.value)}
                  error={!!errors.salaryMax}
                  helperText={errors.salaryMax || 'Per annum'}
                  InputProps={{
                    inputProps: { min: 0 },
                    startAdornment: (
                      <InputAdornment position="start">
                        {localData.currency === 'INR' ? '₹' : '$'}
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Hide Salary Option */}
              <Grid item xs={12}>
                <FormControl>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="body2" color="text.secondary">
                      Hide salary range from public view
                    </Typography>
                    <Chip
                      label={localData.hideSalary ? 'Hidden' : 'Visible'}
                      size="small"
                      color={localData.hideSalary ? 'warning' : 'success'}
                      onClick={() => handleChange('hideSalary', !localData.hideSalary)}
                      sx={{ cursor: 'pointer' }}
                    />
                  </Stack>
                  <FormHelperText>
                    {localData.hideSalary
                      ? 'Salary will not be displayed on the job listing'
                      : 'Salary range will be visible to candidates'}
                  </FormHelperText>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Summary Card */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Quick Summary
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {localData.jobTitle || 'Job Title'} at {localData.company || 'Company Name'} •{' '}
            {localData.location.length > 0 ? localData.location.join(', ') : 'Location(s)'} •{' '}
            {localData.workMode ? workModes.find(m => m.value === localData.workMode)?.label : 'Work Mode'} •{' '}
            {localData.employmentType ? employmentTypes.find(t => t.value === localData.employmentType)?.label : 'Employment Type'}
            {localData.salaryMin && localData.salaryMax && !localData.hideSalary && (
              <> • {localData.currency === 'INR' ? '₹' : '$'}{parseInt(localData.salaryMin).toLocaleString()} - {parseInt(localData.salaryMax).toLocaleString()} per annum</>
            )}
          </Typography>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step1BasicInfo;