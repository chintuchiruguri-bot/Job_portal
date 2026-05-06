// ================================================================
// STEP 6: ADDITIONAL REQUIREMENTS - JOB POST FORM
// Special requirements and conditions
// Features: Work auth, Background checks, Travel, Physical, Language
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
  Slider,
  RadioGroup,
  Radio,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Flight as TravelIcon,
  FitnessCenter as PhysicalIcon,
  Language as LanguageIcon,
  School as CertificationIcon,
  Accessibility as AccessibilityIcon,
  Schedule as ShiftIcon,
  Place as LocationIcon,
  Info as InfoIcon,
  Add as AddIcon,
  Close as CloseIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Business as VisaIcon,
  LocalPolice as BackgroundIcon,
  Science as DrugTestIcon,
  Shield as ClearanceIcon,
  Work as WorkIcon,
  Weekend as WeekendIcon,
  NightsStay as NightIcon,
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

const RequirementCard = styled(Paper)(({ theme, active }) => ({
  padding: theme.spacing(2.5),
  borderRadius: 12,
  border: `2px solid ${active ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
  backgroundColor: active ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
}));

// Mock Data
const languages = [
  'English',
  'Spanish',
  'French',
  'German',
  'Chinese (Mandarin)',
  'Japanese',
  'Korean',
  'Arabic',
  'Portuguese',
  'Russian',
  'Hindi',
  'Italian',
];

const proficiencyLevels = [
  'Basic',
  'Conversational',
  'Professional Working',
  'Full Professional',
  'Native/Bilingual',
];

const certificationTypes = [
  'PMP (Project Management)',
  'AWS Certified',
  'Azure Certified',
  'Google Cloud Certified',
  'Scrum Master',
  'Six Sigma',
  'CISSP (Security)',
  'CPA (Accounting)',
  'CFA (Finance)',
  'Medical License',
  'Teaching License',
  'Driver\'s License',
];

const Step6AdditionalReq = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    // Work Authorization
    workAuthRequired: formData.workAuthRequired || true,
    visaSponsorship: formData.visaSponsorship || false,
    eligibleCountries: formData.eligibleCountries || [],
    
    // Background & Verification
    backgroundCheck: formData.backgroundCheck || false,
    backgroundCheckType: formData.backgroundCheckType || 'standard',
    drugTest: formData.drugTest || false,
    drugTestType: formData.drugTestType || 'pre-employment',
    securityClearance: formData.securityClearance || false,
    clearanceLevel: formData.clearanceLevel || '',
    
    // Travel Requirements
    travelRequired: formData.travelRequired || false,
    travelPercentage: formData.travelPercentage || 0,
    travelFrequency: formData.travelFrequency || '',
    travelScope: formData.travelScope || 'local',
    
    // Physical Requirements
    physicalRequirements: formData.physicalRequirements || false,
    physicalDetails: formData.physicalDetails || [],
    liftingRequired: formData.liftingRequired || false,
    liftingWeight: formData.liftingWeight || 0,
    
    // Work Environment
    workEnvironment: formData.workEnvironment || 'office',
    shiftWork: formData.shiftWork || false,
    shiftTypes: formData.shiftTypes || [],
    weekendWork: formData.weekendWork || false,
    onCall: formData.onCall || false,
    
    // Language Requirements
    languageRequirements: formData.languageRequirements || [],
    
    // Certifications
    certificationsRequired: formData.certificationsRequired || [],
    certificationsPreferred: formData.certificationsPreferred || [],
    
    // Additional Notes
    additionalRequirements: formData.additionalRequirements || '',
    accommodations: formData.accommodations || true,
    
    ...formData,
  });

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const handleAddLanguage = () => {
    const newLang = {
      id: Date.now(),
      language: '',
      proficiency: 'Professional Working',
      required: true,
    };
    handleChange('languageRequirements', [...localData.languageRequirements, newLang]);
  };

  const handleUpdateLanguage = (langId, field, value) => {
    const updated = localData.languageRequirements.map(lang =>
      lang.id === langId ? { ...lang, [field]: value } : lang
    );
    handleChange('languageRequirements', updated);
  };

  const handleDeleteLanguage = (langId) => {
    const updated = localData.languageRequirements.filter(lang => lang.id !== langId);
    handleChange('languageRequirements', updated);
  };

  const handlePhysicalDetailToggle = (detail) => {
    const details = localData.physicalDetails || [];
    if (details.includes(detail)) {
      handleChange('physicalDetails', details.filter(d => d !== detail));
    } else {
      handleChange('physicalDetails', [...details, detail]);
    }
  };

  const physicalDetailOptions = [
    'Standing for extended periods',
    'Walking/Moving frequently',
    'Sitting for extended periods',
    'Using hands/fingers for typing',
    'Reaching/Stretching',
    'Bending/Stooping',
    'Climbing stairs/ladders',
    'Working at heights',
  ];

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 6 of 6: Additional Requirements
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Final details! Specify any special requirements or conditions
          </Typography>
        </Alert>

        {/* Work Authorization Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <VisaIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Work Authorization
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.workAuthRequired}
                      onChange={(e) => handleChange('workAuthRequired', e.target.checked)}
                    />
                  }
                  label="Work authorization required to work in the job location"
                />
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.visaSponsorship}
                      onChange={(e) => handleChange('visaSponsorship', e.target.checked)}
                    />
                  }
                  label="Company provides visa sponsorship"
                />
              </Grid>

              {localData.workAuthRequired && (
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    freeSolo
                    options={['United States', 'Canada', 'United Kingdom', 'India', 'Australia', 'Germany']}
                    value={localData.eligibleCountries}
                    onChange={(e, newValue) => handleChange('eligibleCountries', newValue)}
                    renderInput={(params) => (
                      <StyledTextField
                        {...params}
                        label="Eligible Countries"
                        placeholder="Add countries where candidates must be eligible to work"
                        helperText="Leave empty if no specific restrictions"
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
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Background Verification Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <SecurityIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Background & Verification
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Background Check */}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.backgroundCheck}
                      onChange={(e) => handleChange('backgroundCheck', e.target.checked)}
                    />
                  }
                  label="Background check required"
                />
              </Grid>

              {localData.backgroundCheck && (
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Background Check Type</InputLabel>
                    <Select
                      value={localData.backgroundCheckType}
                      onChange={(e) => handleChange('backgroundCheckType', e.target.value)}
                      label="Background Check Type"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="standard">Standard</MenuItem>
                      <MenuItem value="comprehensive">Comprehensive</MenuItem>
                      <MenuItem value="criminal-only">Criminal Only</MenuItem>
                      <MenuItem value="credit-check">Credit Check</MenuItem>
                      <MenuItem value="employment-verification">Employment Verification</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              )}

              {/* Drug Test */}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.drugTest}
                      onChange={(e) => handleChange('drugTest', e.target.checked)}
                    />
                  }
                  label="Drug test required"
                />
              </Grid>

              {localData.drugTest && (
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Drug Test Type</InputLabel>
                    <Select
                      value={localData.drugTestType}
                      onChange={(e) => handleChange('drugTestType', e.target.value)}
                      label="Drug Test Type"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="pre-employment">Pre-Employment</MenuItem>
                      <MenuItem value="random">Random</MenuItem>
                      <MenuItem value="post-incident">Post-Incident</MenuItem>
                      <MenuItem value="periodic">Periodic</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              )}

              {/* Security Clearance */}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.securityClearance}
                      onChange={(e) => handleChange('securityClearance', e.target.checked)}
                    />
                  }
                  label="Security clearance required"
                />
              </Grid>

              {localData.securityClearance && (
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Clearance Level</InputLabel>
                    <Select
                      value={localData.clearanceLevel}
                      onChange={(e) => handleChange('clearanceLevel', e.target.value)}
                      label="Clearance Level"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="confidential">Confidential</MenuItem>
                      <MenuItem value="secret">Secret</MenuItem>
                      <MenuItem value="top-secret">Top Secret</MenuItem>
                      <MenuItem value="public-trust">Public Trust</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Travel Requirements Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <TravelIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Travel Requirements
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.travelRequired}
                      onChange={(e) => handleChange('travelRequired', e.target.checked)}
                    />
                  }
                  label="Travel required for this position"
                />
              </Grid>

              {localData.travelRequired && (
                <>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" gutterBottom>
                      Travel Percentage: {localData.travelPercentage}%
                    </Typography>
                    <Slider
                      value={localData.travelPercentage}
                      onChange={(e, v) => handleChange('travelPercentage', v)}
                      min={0}
                      max={100}
                      step={5}
                      marks={[
                        { value: 0, label: '0%' },
                        { value: 25, label: '25%' },
                        { value: 50, label: '50%' },
                        { value: 75, label: '75%' },
                        { value: 100, label: '100%' },
                      ]}
                      valueLabelDisplay="auto"
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Travel Frequency</InputLabel>
                      <Select
                        value={localData.travelFrequency}
                        onChange={(e) => handleChange('travelFrequency', e.target.value)}
                        label="Travel Frequency"
                        sx={{ borderRadius: 3 }}
                      >
                        <MenuItem value="rarely">Rarely (Few times a year)</MenuItem>
                        <MenuItem value="monthly">Monthly</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>
                        <MenuItem value="constant">Constant (Majority of time)</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Travel Scope</InputLabel>
                      <Select
                        value={localData.travelScope}
                        onChange={(e) => handleChange('travelScope', e.target.value)}
                        label="Travel Scope"
                        sx={{ borderRadius: 3 }}
                      >
                        <MenuItem value="local">Local (Same city)</MenuItem>
                        <MenuItem value="regional">Regional (Same state/region)</MenuItem>
                        <MenuItem value="national">National</MenuItem>
                        <MenuItem value="international">International</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </>
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Physical Requirements Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PhysicalIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Physical Requirements
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.physicalRequirements}
                      onChange={(e) => handleChange('physicalRequirements', e.target.checked)}
                    />
                  }
                  label="This position has physical requirements"
                />
              </Grid>

              {localData.physicalRequirements && (
                <>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                      Select Physical Activities Required
                    </Typography>
                    <Grid container spacing={1}>
                      {physicalDetailOptions.map((detail, index) => (
                        <Grid item xs={12} sm={6} key={index}>
                          <RequirementCard
                            active={localData.physicalDetails?.includes(detail)}
                            onClick={() => handlePhysicalDetailToggle(detail)}
                          >
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <CheckIcon
                                color={localData.physicalDetails?.includes(detail) ? 'primary' : 'disabled'}
                                fontSize="small"
                              />
                              <Typography variant="body2" fontWeight={600}>
                                {detail}
                              </Typography>
                            </Stack>
                          </RequirementCard>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={localData.liftingRequired}
                          onChange={(e) => handleChange('liftingRequired', e.target.checked)}
                        />
                      }
                      label="Lifting/carrying heavy objects required"
                    />
                  </Grid>

                  {localData.liftingRequired && (
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Maximum Weight (lbs)"
                        value={localData.liftingWeight}
                        onChange={(e) => handleChange('liftingWeight', parseInt(e.target.value))}
                        InputProps={{
                          inputProps: { min: 0, max: 200 },
                        }}
                        helperText="Maximum weight that needs to be lifted"
                      />
                    </Grid>
                  )}
                </>
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Work Environment & Schedule Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <WorkIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Work Environment & Schedule
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Work Environment */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Work Environment</InputLabel>
                  <Select
                    value={localData.workEnvironment}
                    onChange={(e) => handleChange('workEnvironment', e.target.value)}
                    label="Work Environment"
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="office">Office</MenuItem>
                    <MenuItem value="remote">Remote</MenuItem>
                    <MenuItem value="hybrid">Hybrid</MenuItem>
                    <MenuItem value="warehouse">Warehouse</MenuItem>
                    <MenuItem value="retail">Retail Store</MenuItem>
                    <MenuItem value="outdoor">Outdoor</MenuItem>
                    <MenuItem value="laboratory">Laboratory</MenuItem>
                    <MenuItem value="manufacturing">Manufacturing Floor</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Shift Work */}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.shiftWork}
                      onChange={(e) => handleChange('shiftWork', e.target.checked)}
                    />
                  }
                  label="Shift work (non-standard hours)"
                />
              </Grid>

              {localData.shiftWork && (
                <Grid item xs={12}>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    Shift Types
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {['Morning', 'Evening', 'Night', 'Rotating', 'Split'].map((shift) => {
                      const isSelected = localData.shiftTypes?.includes(shift);
                      return (
                        <Chip
                          key={shift}
                          label={shift}
                          onClick={() => {
                            const shifts = localData.shiftTypes || [];
                            if (isSelected) {
                              handleChange('shiftTypes', shifts.filter(s => s !== shift));
                            } else {
                              handleChange('shiftTypes', [...shifts, shift]);
                            }
                          }}
                          color={isSelected ? 'primary' : 'default'}
                          variant={isSelected ? 'filled' : 'outlined'}
                          sx={{ cursor: 'pointer' }}
                        />
                      );
                    })}
                  </Stack>
                </Grid>
              )}

              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.weekendWork}
                      onChange={(e) => handleChange('weekendWork', e.target.checked)}
                    />
                  }
                  label="Weekend work required"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.onCall}
                      onChange={(e) => handleChange('onCall', e.target.checked)}
                    />
                  }
                  label="On-call availability required"
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Language Requirements Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <LanguageIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Language Requirements
                </Typography>
              </Stack>
              <Button size="small" startIcon={<AddIcon />} onClick={handleAddLanguage}>
                Add Language
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            {localData.languageRequirements.length === 0 ? (
              <Alert severity="info">
                No specific language requirements. Click "Add Language" to specify required languages.
              </Alert>
            ) : (
              <Stack spacing={2}>
                {localData.languageRequirements.map((lang, index) => (
                  <Paper key={lang.id} sx={{ p: 2, borderRadius: 2, border: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} sm={5}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Language</InputLabel>
                          <Select
                            value={lang.language}
                            onChange={(e) => handleUpdateLanguage(lang.id, 'language', e.target.value)}
                            label="Language"
                            sx={{ borderRadius: 2 }}
                          >
                            {languages.map((l) => (
                              <MenuItem key={l} value={l}>
                                {l}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={5}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Proficiency</InputLabel>
                          <Select
                            value={lang.proficiency}
                            onChange={(e) => handleUpdateLanguage(lang.id, 'proficiency', e.target.value)}
                            label="Proficiency"
                            sx={{ borderRadius: 2 }}
                          >
                            {proficiencyLevels.map((level) => (
                              <MenuItem key={level} value={level}>
                                {level}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={2}>
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <Chip
                            label={lang.required ? 'Required' : 'Preferred'}
                            size="small"
                            color={lang.required ? 'error' : 'success'}
                            onClick={() => handleUpdateLanguage(lang.id, 'required', !lang.required)}
                            sx={{ cursor: 'pointer' }}
                          />
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteLanguage(lang.id)}
                          >
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
          </CardContent>
        </SectionCard>

        {/* Certifications Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <CertificationIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Professional Certifications
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Required Certifications
                </Typography>
                <Autocomplete
                  multiple
                  freeSolo
                  options={certificationTypes}
                  value={localData.certificationsRequired}
                  onChange={(e, newValue) => handleChange('certificationsRequired', newValue)}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      placeholder="Add required certifications"
                      helperText="Certifications that candidates must have"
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
                      />
                    ))
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Preferred Certifications
                </Typography>
                <Autocomplete
                  multiple
                  freeSolo
                  options={certificationTypes}
                  value={localData.certificationsPreferred}
                  onChange={(e, newValue) => handleChange('certificationsPreferred', newValue)}
                  renderInput={(params) => (
                    <StyledTextField
                      {...params}
                      placeholder="Add preferred certifications"
                      helperText="Nice-to-have certifications"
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
                      />
                    ))
                  }
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Additional Notes Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <InfoIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Additional Information
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <StyledTextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Additional Requirements or Notes"
                  placeholder="Any other special requirements, conditions, or important information..."
                  value={localData.additionalRequirements}
                  onChange={(e) => handleChange('additionalRequirements', e.target.value)}
                  helperText="Optional: Specify any other requirements not covered above"
                />
              </Grid>

              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.accommodations}
                      onChange={(e) => handleChange('accommodations', e.target.checked)}
                    />
                  }
                  label="Reasonable accommodations available for qualified individuals with disabilities"
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Summary */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Additional Requirements Summary
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Work Auth:</strong> {localData.workAuthRequired ? 'Required' : 'Not required'}
                {localData.visaSponsorship && ' (Sponsorship available)'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Checks:</strong>{' '}
                {[
                  localData.backgroundCheck && 'Background',
                  localData.drugTest && 'Drug Test',
                  localData.securityClearance && 'Clearance',
                ]
                  .filter(Boolean)
                  .join(', ') || 'None'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Travel:</strong> {localData.travelRequired ? `${localData.travelPercentage}%` : 'Not required'}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Languages:</strong> {localData.languageRequirements.length} required
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Certifications:</strong> {localData.certificationsRequired.length} required,{' '}
                {localData.certificationsPreferred.length} preferred
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Schedule:</strong>{' '}
                {[
                  localData.shiftWork && 'Shift Work',
                  localData.weekendWork && 'Weekends',
                  localData.onCall && 'On-Call',
                ]
                  .filter(Boolean)
                  .join(', ') || 'Standard hours'}
              </Typography>
            </Grid>
          </Grid>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step6AdditionalReq;