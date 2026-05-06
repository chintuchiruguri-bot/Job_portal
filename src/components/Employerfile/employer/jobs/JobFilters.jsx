// ================================================================
// JOB FILTERS COMPONENT
// Advanced job search filtering system
// Features: Multiple filters, Range sliders, Autocomplete, Reset
// ================================================================

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControl,
  FormControlLabel,
  FormGroup,
  Checkbox,
  Radio,
  RadioGroup,
  Slider,
  Autocomplete,
  Divider,
  IconButton,
  Badge,
  Tooltip,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Collapse,
} from '@mui/material';
import {
  ExpandMore as ExpandIcon,
  FilterList as FilterIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
  Work as WorkIcon,
  Business as BusinessIcon,
  Schedule as ScheduleIcon,
  Star as StarIcon,
  TrendingUp as TrendingIcon,
  VerifiedUser as VerifiedIcon,
  Refresh as RefreshIcon,
  Check as CheckIcon,
  Home as HomeIcon,
  Flight as FlightIcon,
  LocalHospital as HealthIcon,
  School as EducationIcon,
  FitnessCenter as FitnessIcon,
  ChildCare as ChildCareIcon,
  EmojiTransportation as TransportIcon,
  AccountBalance as FinanceIcon,
  Calculate as CalculateIcon,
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
      light: '#9c6fc4',
      dark: '#5a3880',
    },
    success: {
      main: '#10b981',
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
const FilterPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  position: 'sticky',
  top: 20,
  maxHeight: 'calc(100vh - 40px)',
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: 6,
  },
  '&::-webkit-scrollbar-track': {
    background: alpha(theme.palette.divider, 0.05),
    borderRadius: 3,
  },
  '&::-webkit-scrollbar-thumb': {
    background: alpha(theme.palette.primary.main, 0.3),
    borderRadius: 3,
    '&:hover': {
      background: alpha(theme.palette.primary.main, 0.5),
    },
  },
}));

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  boxShadow: 'none',
  border: 'none',
  '&:before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    margin: 0,
  },
}));

const FilterChip = styled(Chip)(({ theme }) => ({
  borderRadius: 8,
  fontWeight: 600,
  '&:hover': {
    transform: 'translateY(-2px)',
    transition: 'transform 0.2s ease',
  },
}));

// Mock Data
const locations = [
  'San Francisco, CA',
  'New York, NY',
  'Seattle, WA',
  'Austin, TX',
  'Boston, MA',
  'Denver, CO',
  'Los Angeles, CA',
  'Chicago, IL',
  'Miami, FL',
  'Portland, OR',
];

const companies = [
  'Google',
  'Microsoft',
  'Amazon',
  'Apple',
  'Meta',
  'Netflix',
  'Tesla',
  'Adobe',
  'Salesforce',
  'Oracle',
];

const skills = [
  'React',
  'JavaScript',
  'Python',
  'Java',
  'Node.js',
  'AWS',
  'Docker',
  'TypeScript',
  'SQL',
  'MongoDB',
];

const industries = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'E-commerce',
  'Marketing',
  'Manufacturing',
  'Consulting',
  'Real Estate',
  'Entertainment',
];

const JobFilters = ({ onFiltersChange, activeFiltersCount = 0 }) => {
  // State for all filters
  const [filters, setFilters] = useState({
    keywords: '',
    location: null,
    remoteOptions: [],
    jobTypes: [],
    experienceLevels: [],
    salaryRange: [0, 300000],
    companies: [],
    skills: [],
    industries: [],
    companySize: [],
    benefits: [],
    postedWithin: '',
    verified: false,
    featured: false,
  });

  const [expanded, setExpanded] = useState({
    location: true,
    jobType: true,
    salary: true,
    experience: false,
    company: false,
    skills: false,
    benefits: false,
    advanced: false,
  });

  // Handle accordion expansion
  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(prev => ({ ...prev, [panel]: isExpanded }));
  };

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters, [filterName]: value };
    setFilters(newFilters);
    if (onFiltersChange) {
      onFiltersChange(newFilters);
    }
  };

  // Handle array filter toggle (checkboxes)
  const handleArrayFilterToggle = (filterName, value) => {
    const currentArray = filters[filterName];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    handleFilterChange(filterName, newArray);
  };

  // Handle reset filters
  const handleResetFilters = () => {
    const resetFilters = {
      keywords: '',
      location: null,
      remoteOptions: [],
      jobTypes: [],
      experienceLevels: [],
      salaryRange: [0, 300000],
      companies: [],
      skills: [],
      industries: [],
      companySize: [],
      benefits: [],
      postedWithin: '',
      verified: false,
      featured: false,
    };
    setFilters(resetFilters);
    if (onFiltersChange) {
      onFiltersChange(resetFilters);
    }
  };

  // Format salary
  const formatSalary = (value) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`;
    }
    return `$${value}`;
  };

  // Count active filters
  const countActiveFilters = () => {
    let count = 0;
    if (filters.keywords) count++;
    if (filters.location) count++;
    if (filters.remoteOptions.length > 0) count++;
    if (filters.jobTypes.length > 0) count++;
    if (filters.experienceLevels.length > 0) count++;
    if (filters.salaryRange[0] > 0 || filters.salaryRange[1] < 300000) count++;
    if (filters.companies.length > 0) count++;
    if (filters.skills.length > 0) count++;
    if (filters.industries.length > 0) count++;
    if (filters.companySize.length > 0) count++;
    if (filters.benefits.length > 0) count++;
    if (filters.postedWithin) count++;
    if (filters.verified) count++;
    if (filters.featured) count++;
    return count;
  };

  return (
    <ThemeProvider theme={theme}>
      <FilterPaper>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <FilterIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Filters
              </Typography>
              {countActiveFilters() > 0 && (
                <Badge
                  badgeContent={countActiveFilters()}
                  color="primary"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontWeight: 700,
                    },
                  }}
                />
              )}
            </Stack>
            <Tooltip title="Reset All Filters">
              <IconButton
                size="small"
                onClick={handleResetFilters}
                disabled={countActiveFilters() === 0}
              >
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          </Stack>

          {/* Keywords Search */}
          <TextField
            fullWidth
            size="small"
            placeholder="Search keywords..."
            value={filters.keywords}
            onChange={(e) => handleFilterChange('keywords', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: filters.keywords && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => handleFilterChange('keywords', '')}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                bgcolor: alpha(theme.palette.primary.main, 0.02),
              },
            }}
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Location Filter */}
        <StyledAccordion
          expanded={expanded.location}
          onChange={handleAccordionChange('location')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <LocationIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              <Typography fontWeight={600}>Location</Typography>
              {filters.location && (
                <Chip
                  label="1"
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <Autocomplete
                size="small"
                options={locations}
                value={filters.location}
                onChange={(e, newValue) => handleFilterChange('location', newValue)}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Select location" />
                )}
              />
              
              <FormGroup>
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1 }}>
                  Remote Options:
                </Typography>
                {['Remote', 'Hybrid', 'On-site'].map((option) => (
                  <FormControlLabel
                    key={option}
                    control={
                      <Checkbox
                        size="small"
                        checked={filters.remoteOptions.includes(option)}
                        onChange={() => handleArrayFilterToggle('remoteOptions', option)}
                      />
                    }
                    label={option}
                  />
                ))}
              </FormGroup>
            </Stack>
          </AccordionDetails>
        </StyledAccordion>

        {/* Job Type Filter */}
        <StyledAccordion
          expanded={expanded.jobType}
          onChange={handleAccordionChange('jobType')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <WorkIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              <Typography fontWeight={600}>Job Type</Typography>
              {filters.jobTypes.length > 0 && (
                <Chip
                  label={filters.jobTypes.length}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <FormGroup>
              {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Temporary'].map((type) => (
                <FormControlLabel
                  key={type}
                  control={
                    <Checkbox
                      size="small"
                      checked={filters.jobTypes.includes(type)}
                      onChange={() => handleArrayFilterToggle('jobTypes', type)}
                    />
                  }
                  label={type}
                />
              ))}
            </FormGroup>
          </AccordionDetails>
        </StyledAccordion>

        {/* Salary Range Filter */}
        <StyledAccordion
          expanded={expanded.salary}
          onChange={handleAccordionChange('salary')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <MoneyIcon sx={{ fontSize: 20, color: 'success.main' }} />
              <Typography fontWeight={600}>Salary Range</Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <Box sx={{ px: 1 }}>
                <Slider
                  value={filters.salaryRange}
                  onChange={(e, newValue) => handleFilterChange('salaryRange', newValue)}
                  valueLabelDisplay="auto"
                  valueLabelFormat={formatSalary}
                  min={0}
                  max={300000}
                  step={5000}
                  marks={[
                    { value: 0, label: '$0' },
                    { value: 150000, label: '$150k' },
                    { value: 300000, label: '$300k+' },
                  ]}
                  sx={{
                    '& .MuiSlider-thumb': {
                      width: 20,
                      height: 20,
                    },
                  }}
                />
              </Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <TextField
                  size="small"
                  label="Min"
                  value={formatSalary(filters.salaryRange[0])}
                  InputProps={{ readOnly: true }}
                  sx={{ width: '48%' }}
                />
                <Typography color="text.secondary">-</Typography>
                <TextField
                  size="small"
                  label="Max"
                  value={formatSalary(filters.salaryRange[1])}
                  InputProps={{ readOnly: true }}
                  sx={{ width: '48%' }}
                />
              </Stack>
            </Stack>
          </AccordionDetails>
        </StyledAccordion>

        {/* Experience Level Filter */}
        <StyledAccordion
          expanded={expanded.experience}
          onChange={handleAccordionChange('experience')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <TrendingIcon sx={{ fontSize: 20, color: 'info.main' }} />
              <Typography fontWeight={600}>Experience Level</Typography>
              {filters.experienceLevels.length > 0 && (
                <Chip
                  label={filters.experienceLevels.length}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <FormGroup>
              {['Entry Level', 'Mid Level', 'Senior Level', 'Lead', 'Executive'].map((level) => (
                <FormControlLabel
                  key={level}
                  control={
                    <Checkbox
                      size="small"
                      checked={filters.experienceLevels.includes(level)}
                      onChange={() => handleArrayFilterToggle('experienceLevels', level)}
                    />
                  }
                  label={level}
                />
              ))}
            </FormGroup>
          </AccordionDetails>
        </StyledAccordion>

        {/* Company Filter */}
        <StyledAccordion
          expanded={expanded.company}
          onChange={handleAccordionChange('company')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <BusinessIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              <Typography fontWeight={600}>Company</Typography>
              {filters.companies.length > 0 && (
                <Chip
                  label={filters.companies.length}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <Autocomplete
                multiple
                size="small"
                options={companies}
                value={filters.companies}
                onChange={(e, newValue) => handleFilterChange('companies', newValue)}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Select companies" />
                )}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      label={option}
                      size="small"
                      {...getTagProps({ index })}
                    />
                  ))
                }
              />

              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
                  Company Size:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {['1-10', '11-50', '51-200', '201-500', '500+'].map((size) => (
                    <FilterChip
                      key={size}
                      label={size}
                      size="small"
                      onClick={() => handleArrayFilterToggle('companySize', size)}
                      color={filters.companySize.includes(size) ? 'primary' : 'default'}
                      variant={filters.companySize.includes(size) ? 'filled' : 'outlined'}
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </AccordionDetails>
        </StyledAccordion>

        {/* Skills Filter */}
        <StyledAccordion
          expanded={expanded.skills}
          onChange={handleAccordionChange('skills')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <StarIcon sx={{ fontSize: 20, color: 'warning.main' }} />
              <Typography fontWeight={600}>Skills</Typography>
              {filters.skills.length > 0 && (
                <Chip
                  label={filters.skills.length}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <Autocomplete
                multiple
                size="small"
                options={skills}
                value={filters.skills}
                onChange={(e, newValue) => handleFilterChange('skills', newValue)}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Select skills" />
                )}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      label={option}
                      size="small"
                      color="primary"
                      {...getTagProps({ index })}
                    />
                  ))
                }
              />

              <Box>
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
                  Industry:
                </Typography>
                <Autocomplete
                  multiple
                  size="small"
                  options={industries}
                  value={filters.industries}
                  onChange={(e, newValue) => handleFilterChange('industries', newValue)}
                  renderInput={(params) => (
                    <TextField {...params} placeholder="Select industries" />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        label={option}
                        size="small"
                        {...getTagProps({ index })}
                      />
                    ))
                  }
                />
              </Box>
            </Stack>
          </AccordionDetails>
        </StyledAccordion>

        {/* Benefits Filter */}
        <StyledAccordion
          expanded={expanded.benefits}
          onChange={handleAccordionChange('benefits')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <HealthIcon sx={{ fontSize: 20, color: 'success.main' }} />
              <Typography fontWeight={600}>Benefits</Typography>
              {filters.benefits.length > 0 && (
                <Chip
                  label={filters.benefits.length}
                  size="small"
                  color="primary"
                  sx={{ height: 20, fontSize: '0.7rem' }}
                />
              )}
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <FormGroup>
              {[
                { label: 'Health Insurance', icon: <HealthIcon /> },
                { label: '401(k)', icon: <FinanceIcon /> },
                { label: 'Remote Work', icon: <HomeIcon /> },
                { label: 'Flexible Hours', icon: <ScheduleIcon /> },
                { label: 'Paid Time Off', icon: <FlightIcon /> },
                { label: 'Professional Development', icon: <EducationIcon /> },
                { label: 'Gym Membership', icon: <FitnessIcon /> },
                { label: 'Child Care', icon: <ChildCareIcon /> },
                { label: 'Transportation', icon: <TransportIcon /> },
                { label: 'Stock Options', icon: <TrendingIcon /> },
              ].map((benefit) => (
                <FormControlLabel
                  key={benefit.label}
                  control={
                    <Checkbox
                      size="small"
                      checked={filters.benefits.includes(benefit.label)}
                      onChange={() => handleArrayFilterToggle('benefits', benefit.label)}
                    />
                  }
                  label={
                    <Stack direction="row" alignItems="center" spacing={1}>
                      {React.cloneElement(benefit.icon, { sx: { fontSize: 16, color: 'text.secondary' } })}
                      <Typography variant="body2">{benefit.label}</Typography>
                    </Stack>
                  }
                />
              ))}
            </FormGroup>
          </AccordionDetails>
        </StyledAccordion>

        {/* Advanced Filters */}
        <StyledAccordion
          expanded={expanded.advanced}
          onChange={handleAccordionChange('advanced')}
        >
          <AccordionSummary expandIcon={<ExpandIcon />}>
            <Typography fontWeight={600}>Advanced Filters</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Stack spacing={2}>
              <FormControl component="fieldset">
                <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1 }}>
                  Posted Within:
                </Typography>
                <RadioGroup
                  value={filters.postedWithin}
                  onChange={(e) => handleFilterChange('postedWithin', e.target.value)}
                >
                  <FormControlLabel value="24h" control={<Radio size="small" />} label="Last 24 hours" />
                  <FormControlLabel value="7d" control={<Radio size="small" />} label="Last 7 days" />
                  <FormControlLabel value="30d" control={<Radio size="small" />} label="Last 30 days" />
                  <FormControlLabel value="any" control={<Radio size="small" />} label="Any time" />
                </RadioGroup>
              </FormControl>

              <Divider />

              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={filters.verified}
                      onChange={(e) => handleFilterChange('verified', e.target.checked)}
                    />
                  }
                  label={
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <VerifiedIcon sx={{ fontSize: 18, color: 'info.main' }} />
                      <Typography variant="body2">Verified Companies Only</Typography>
                    </Stack>
                  }
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={filters.featured}
                      onChange={(e) => handleFilterChange('featured', e.target.checked)}
                    />
                  }
                  label={
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <StarIcon sx={{ fontSize: 18, color: 'warning.main' }} />
                      <Typography variant="body2">Featured Jobs Only</Typography>
                    </Stack>
                  }
                />
              </FormGroup>
            </Stack>
          </AccordionDetails>
        </StyledAccordion>

        {/* Apply/Reset Buttons */}
        <Box sx={{ mt: 3 }}>
          <Stack spacing={2}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<CheckIcon />}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 700,
                py: 1.5,
                borderRadius: 3,
              }}
            >
              Apply Filters
            </Button>
            <Button
              fullWidth
              variant="outlined"
              size="large"
              startIcon={<RefreshIcon />}
              onClick={handleResetFilters}
              disabled={countActiveFilters() === 0}
              sx={{
                fontWeight: 600,
                py: 1.5,
                borderRadius: 3,
              }}
            >
              Reset All
            </Button>
          </Stack>
        </Box>

        {/* Active Filters Summary */}
        {countActiveFilters() > 0 && (
          <Box sx={{ mt: 3, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
            <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ mb: 1, display: 'block' }}>
              Active Filters ({countActiveFilters()}):
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {filters.keywords && (
                <Chip
                  label={`Keyword: ${filters.keywords}`}
                  size="small"
                  onDelete={() => handleFilterChange('keywords', '')}
                  color="primary"
                  variant="filled"
                />
              )}
              {filters.location && (
                <Chip
                  label={filters.location}
                  size="small"
                  onDelete={() => handleFilterChange('location', null)}
                  color="primary"
                  variant="filled"
                />
              )}
              {filters.remoteOptions.map((option) => (
                <Chip
                  key={option}
                  label={option}
                  size="small"
                  onDelete={() => handleArrayFilterToggle('remoteOptions', option)}
                  color="primary"
                  variant="filled"
                />
              ))}
              {filters.jobTypes.map((type) => (
                <Chip
                  key={type}
                  label={type}
                  size="small"
                  onDelete={() => handleArrayFilterToggle('jobTypes', type)}
                  color="primary"
                  variant="filled"
                />
              ))}
            </Stack>
          </Box>
        )}
      </FilterPaper>
    </ThemeProvider>
  );
};

export default JobFilters;