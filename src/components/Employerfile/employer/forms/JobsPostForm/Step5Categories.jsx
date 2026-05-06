// ================================================================
// STEP 5: CATEGORIES & TAGS - JOB POST FORM
// Job classification and categorization
// Features: Categories, Industries, Functions, Tags, Keywords, Visibility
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Autocomplete,
  Divider,
  Alert,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Button,
  Switch,
  FormControlLabel,
  ToggleButton,
  ToggleButtonGroup,
  Radio,
  RadioGroup,
} from '@mui/material';
import {
  Category as CategoryIcon,
  Business as IndustryIcon,
  Work as FunctionIcon,
  Label as TagIcon,
  Search as KeywordIcon,
  Visibility as VisibilityIcon,
  Public as PublicIcon,
  Lock as PrivateIcon,
  Group as InternalIcon,
  Star as FeaturedIcon,
  TrendingUp as PriorityIcon,
  Schedule as ScheduleIcon,
  Info as InfoIcon,
  Add as AddIcon,
  Close as CloseIcon,
  CheckCircle as CheckIcon,
  LocalOffer as OfferIcon,
  Bookmark as BookmarkIcon,
  Language as LanguageIcon,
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
const primaryCategories = [
  'Software Development',
  'Product Management',
  'Design (UI/UX)',
  'Marketing & Communications',
  'Sales & Business Development',
  'Data Science & Analytics',
  'DevOps & Infrastructure',
  'Quality Assurance',
  'Human Resources',
  'Finance & Accounting',
  'Customer Support',
  'Operations',
];

const subCategories = {
  'Software Development': [
    'Frontend Development',
    'Backend Development',
    'Full-Stack Development',
    'Mobile Development',
    'Game Development',
    'Embedded Systems',
  ],
  'Product Management': [
    'Product Manager',
    'Technical Product Manager',
    'Product Owner',
    'Product Marketing',
  ],
  'Design (UI/UX)': [
    'UI Design',
    'UX Design',
    'Product Design',
    'Graphic Design',
    'Motion Design',
  ],
  'Marketing & Communications': [
    'Digital Marketing',
    'Content Marketing',
    'SEO/SEM',
    'Social Media',
    'Brand Management',
    'Public Relations',
  ],
  'Sales & Business Development': [
    'Inside Sales',
    'Field Sales',
    'Account Management',
    'Business Development',
    'Sales Operations',
  ],
  'Data Science & Analytics': [
    'Data Scientist',
    'Data Engineer',
    'Data Analyst',
    'Machine Learning Engineer',
    'AI Research',
  ],
};

const industries = [
  'Technology & Software',
  'Financial Services',
  'Healthcare & Pharmaceuticals',
  'E-commerce & Retail',
  'Education & EdTech',
  'Telecommunications',
  'Manufacturing',
  'Real Estate',
  'Media & Entertainment',
  'Consulting',
  'Transportation & Logistics',
  'Energy & Utilities',
];

const jobFunctions = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Operations',
  'Finance',
  'HR',
  'Legal',
  'Administration',
];

const popularTags = [
  'Remote',
  'Hybrid',
  'Startup',
  'Flexible Hours',
  'Fast Growing',
  'Enterprise',
  'B2B',
  'B2C',
  'SaaS',
  'FinTech',
  'HealthTech',
  'EdTech',
  'AI/ML',
  'Blockchain',
  'Mobile First',
  'Cloud Native',
  'Agile',
  'International',
];

const Step5Categories = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    primaryCategory: formData.primaryCategory || '',
    subCategory: formData.subCategory || '',
    industry: formData.industry || '',
    jobFunction: formData.jobFunction || '',
    tags: formData.tags || [],
    keywords: formData.keywords || [],
    
    // Visibility Settings
    visibility: formData.visibility || 'public',
    featured: formData.featured || false,
    urgent: formData.urgent || false,
    confidential: formData.confidential || false,
    
    // Job Board Settings
    postToJobBoards: formData.postToJobBoards || [],
    internalOnly: formData.internalOnly || false,
    
    // Scheduling
    publishImmediately: formData.publishImmediately || true,
    scheduledDate: formData.scheduledDate || '',
    expiryDate: formData.expiryDate || '',
    
    // SEO
    metaTitle: formData.metaTitle || '',
    metaDescription: formData.metaDescription || '',
    
    ...formData,
  });

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    
    // Reset subcategory if primary category changes
    if (field === 'primaryCategory') {
      newData.subCategory = '';
    }
    
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const jobBoards = [
    { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
    { id: 'indeed', name: 'Indeed', icon: '🔍' },
    { id: 'glassdoor', name: 'Glassdoor', icon: '🏢' },
    { id: 'naukri', name: 'Naukri.com', icon: '🇮🇳' },
    { id: 'monster', name: 'Monster', icon: '👹' },
  ];

  const handleJobBoardToggle = (boardId) => {
    const boards = localData.postToJobBoards || [];
    if (boards.includes(boardId)) {
      handleChange('postToJobBoards', boards.filter(b => b !== boardId));
    } else {
      handleChange('postToJobBoards', [...boards, boardId]);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="success" icon={<CheckIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 5 of 5: Categories & Publishing
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Final step! Categorize your job and set publishing preferences
          </Typography>
        </Alert>

        {/* Categories Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <CategoryIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Categories
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Primary Category */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required error={!!errors.primaryCategory}>
                  <InputLabel>Primary Category</InputLabel>
                  <Select
                    value={localData.primaryCategory}
                    onChange={(e) => handleChange('primaryCategory', e.target.value)}
                    label="Primary Category"
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="">
                      <em>Select Primary Category</em>
                    </MenuItem>
                    {primaryCategories.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {errors.primaryCategory || 'Main category for this position'}
                  </FormHelperText>
                </FormControl>
              </Grid>

              {/* Sub Category */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth disabled={!localData.primaryCategory}>
                  <InputLabel>Sub Category</InputLabel>
                  <Select
                    value={localData.subCategory}
                    onChange={(e) => handleChange('subCategory', e.target.value)}
                    label="Sub Category"
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="">
                      <em>Select Sub Category</em>
                    </MenuItem>
                    {localData.primaryCategory &&
                      subCategories[localData.primaryCategory]?.map((subCat) => (
                        <MenuItem key={subCat} value={subCat}>
                          {subCat}
                        </MenuItem>
                      ))}
                  </Select>
                  <FormHelperText>
                    {localData.primaryCategory
                      ? 'Specific area within the category'
                      : 'Select primary category first'}
                  </FormHelperText>
                </FormControl>
              </Grid>

              {/* Industry */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required error={!!errors.industry}>
                  <InputLabel>Industry</InputLabel>
                  <Select
                    value={localData.industry}
                    onChange={(e) => handleChange('industry', e.target.value)}
                    label="Industry"
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="">
                      <em>Select Industry</em>
                    </MenuItem>
                    {industries.map((ind) => (
                      <MenuItem key={ind} value={ind}>
                        {ind}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {errors.industry || 'Industry sector'}
                  </FormHelperText>
                </FormControl>
              </Grid>

              {/* Job Function */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Job Function</InputLabel>
                  <Select
                    value={localData.jobFunction}
                    onChange={(e) => handleChange('jobFunction', e.target.value)}
                    label="Job Function"
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="">
                      <em>Select Job Function</em>
                    </MenuItem>
                    {jobFunctions.map((func) => (
                      <MenuItem key={func} value={func}>
                        {func}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>Functional area of the role</FormHelperText>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Tags & Keywords Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <TagIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Tags & Keywords
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Tags */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Job Tags
                </Typography>
                <Autocomplete
                  multiple
                  freeSolo
                  options={popularTags}
                  value={localData.tags}
                  onChange={(e, newValue) => handleChange('tags', newValue)}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      placeholder="Add tags (e.g., Remote, Startup, Fast-growing)"
                      helperText="Tags help candidates find your job. Add 5-10 relevant tags."
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        key={index}
                        label={option}
                        {...getTagProps({ index })}
                        color="primary"
                        variant="filled"
                      />
                    ))
                  }
                />
              </Grid>

              {/* Keywords */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  SEO Keywords
                </Typography>
                <Autocomplete
                  multiple
                  freeSolo
                  options={[]}
                  value={localData.keywords}
                  onChange={(e, newValue) => handleChange('keywords', newValue)}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      placeholder="Add keywords for search engines"
                      helperText="Keywords improve search engine visibility. Add relevant technical terms and skills."
                    />
                  )}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        key={index}
                        label={option}
                        {...getTagProps({ index })}
                        color="secondary"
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

        {/* Job Board Distribution */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PublicIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Job Board Distribution
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Post to External Job Boards
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {jobBoards.map((board) => {
                const isSelected = localData.postToJobBoards?.includes(board.id);
                return (
                  <Grid item xs={12} sm={6} md={4} key={board.id}>
                    <Paper
                      onClick={() => handleJobBoardToggle(board.id)}
                      sx={{
                        p: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        cursor: 'pointer',
                        border: `2px solid ${
                          isSelected ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)
                        }`,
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
                      <Typography variant="h5">{board.icon}</Typography>
                      <Typography variant="body2" fontWeight={600} sx={{ flex: 1 }}>
                        {board.name}
                      </Typography>
                      {isSelected && <CheckIcon color="primary" fontSize="small" />}
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>

            <FormControlLabel
              control={
                <Switch
                  checked={localData.internalOnly}
                  onChange={(e) => handleChange('internalOnly', e.target.checked)}
                />
              }
              label="Internal posting only (not visible on external job boards)"
            />
          </CardContent>
        </SectionCard>

        {/* Visibility & Settings Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <VisibilityIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Visibility & Settings
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Visibility */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Job Visibility
                </Typography>
                <RadioGroup
                  value={localData.visibility}
                  onChange={(e) => handleChange('visibility', e.target.value)}
                >
                  <Stack spacing={1}>
                    <Paper sx={{ p: 2, borderRadius: 2 }}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Radio value="public" />
                        <PublicIcon color="success" />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" fontWeight={600}>
                            Public
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Visible to everyone and searchable
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>

                    <Paper sx={{ p: 2, borderRadius: 2 }}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Radio value="internal" />
                        <InternalIcon color="info" />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" fontWeight={600}>
                            Internal Only
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Only visible to logged-in users
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>

                    <Paper sx={{ p: 2, borderRadius: 2 }}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Radio value="private" />
                        <PrivateIcon color="warning" />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" fontWeight={600}>
                            Private/Draft
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Only visible to you and admins
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  </Stack>
                </RadioGroup>
              </Grid>

              <Grid item xs={12}>
                <Divider />
              </Grid>

              {/* Special Settings */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Special Settings
                </Typography>
                <Stack spacing={2}>
                  <Paper
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: `1px solid ${
                        localData.featured ? theme.palette.warning.main : alpha(theme.palette.divider, 0.1)
                      }`,
                      bgcolor: localData.featured ? alpha(theme.palette.warning.main, 0.05) : 'transparent',
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <FeaturedIcon color={localData.featured ? 'warning' : 'action'} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" fontWeight={600}>
                          Featured Job
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Highlight this job at the top of listings
                        </Typography>
                      </Box>
                      <Switch
                        checked={localData.featured}
                        onChange={(e) => handleChange('featured', e.target.checked)}
                      />
                    </Stack>
                  </Paper>

                  <Paper
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: `1px solid ${
                        localData.urgent ? theme.palette.error.main : alpha(theme.palette.divider, 0.1)
                      }`,
                      bgcolor: localData.urgent ? alpha(theme.palette.error.main, 0.05) : 'transparent',
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <PriorityIcon color={localData.urgent ? 'error' : 'action'} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" fontWeight={600}>
                          Urgent Hiring
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Mark as urgent to attract immediate attention
                        </Typography>
                      </Box>
                      <Switch
                        checked={localData.urgent}
                        onChange={(e) => handleChange('urgent', e.target.checked)}
                      />
                    </Stack>
                  </Paper>

                  <Paper
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: `1px solid ${
                        localData.confidential ? theme.palette.secondary.main : alpha(theme.palette.divider, 0.1)
                      }`,
                      bgcolor: localData.confidential ? alpha(theme.palette.secondary.main, 0.05) : 'transparent',
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <PrivateIcon color={localData.confidential ? 'secondary' : 'action'} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" fontWeight={600}>
                          Confidential
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Hide company name from public view
                        </Typography>
                      </Box>
                      <Switch
                        checked={localData.confidential}
                        onChange={(e) => handleChange('confidential', e.target.checked)}
                      />
                    </Stack>
                  </Paper>
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Publishing Schedule */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <ScheduleIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Publishing Schedule
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.publishImmediately}
                      onChange={(e) => handleChange('publishImmediately', e.target.checked)}
                    />
                  }
                  label="Publish immediately"
                />
              </Grid>

              {!localData.publishImmediately && (
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    type="datetime-local"
                    label="Schedule Publication"
                    value={localData.scheduledDate}
                    onChange={(e) => handleChange('scheduledDate', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    helperText="Job will be published at this date and time"
                  />
                </Grid>
              )}

              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  type="date"
                  label="Expiry Date (Optional)"
                  value={localData.expiryDate}
                  onChange={(e) => handleChange('expiryDate', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  helperText="Job posting will automatically close after this date"
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* SEO Settings */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <LanguageIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                SEO Settings
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  label="Meta Title"
                  placeholder="Job title for search engines (auto-generated if left empty)"
                  value={localData.metaTitle}
                  onChange={(e) => handleChange('metaTitle', e.target.value)}
                  helperText={`${localData.metaTitle?.length || 0}/60 characters • Optimal: 50-60`}
                  inputProps={{ maxLength: 60 }}
                />
              </Grid>

              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Meta Description"
                  placeholder="Brief description for search engine results"
                  value={localData.metaDescription}
                  onChange={(e) => handleChange('metaDescription', e.target.value)}
                  helperText={`${localData.metaDescription?.length || 0}/160 characters • Optimal: 150-160`}
                  inputProps={{ maxLength: 160 }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Summary */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Categorization Summary
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Category:</strong> {localData.primaryCategory || 'Not selected'}
                {localData.subCategory && ` → ${localData.subCategory}`}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Industry:</strong> {localData.industry || 'Not selected'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Tags:</strong> {localData.tags?.length || 0} tags added
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Visibility:</strong> {localData.visibility.charAt(0).toUpperCase() + localData.visibility.slice(1)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Job Boards:</strong> {localData.postToJobBoards?.length || 0} selected
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Special:</strong>{' '}
                {[
                  localData.featured && 'Featured',
                  localData.urgent && 'Urgent',
                  localData.confidential && 'Confidential',
                ]
                  .filter(Boolean)
                  .join(', ') || 'None'}
              </Typography>
            </Grid>
          </Grid>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step5Categories;