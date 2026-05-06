// ================================================================
// STEP 7: BENEFITS & PERKS - JOB POST FORM
// Comprehensive benefits package
// Features: Insurance, Retirement, PTO, Wellness, Development, Perks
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
  InputAdornment,
  FormHelperText,
  Divider,
  Alert,
  IconButton,
  Tooltip,
  Card,
  CardContent,
  Button,
  Switch,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  ToggleButton,
  ToggleButtonGroup,
  Avatar,
} from '@mui/material';
import {
  LocalHospital as HealthIcon,
  Visibility as VisionIcon,
  Favorite as HeartIcon,
  Savings as RetirementIcon,
  Flight as VacationIcon,
  ChildCare as ParentalIcon,
  FitnessCenter as WellnessIcon,
  School as EducationIcon,
  AttachMoney as MoneyIcon,
  Home as RemoteIcon,
  Restaurant as FoodIcon,
  DirectionsCar as TransportIcon,
  Smartphone as PhoneIcon,
  Computer as TechIcon,
  EmojiEvents as BonusIcon,
  AccountBalance as FinanceIcon,
  Schedule as FlexIcon,
  SelfImprovement as MentalIcon,
  Spa as SpaIcon,
  LocalLibrary as LibraryIcon,
  CardGiftcard as GiftIcon,
  Celebration as EventIcon,
  Info as InfoIcon,
  ExpandMore as ExpandIcon,
  CheckCircle as CheckIcon,
  Star as StarIcon,
  Add as AddIcon,
  Close as CloseIcon,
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

const BenefitCard = styled(Paper)(({ theme, selected }) => ({
  padding: theme.spacing(2),
  borderRadius: 12,
  border: `2px solid ${selected ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
  backgroundColor: selected ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
}));

const CategoryHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(2),
  paddingBottom: theme.spacing(1),
  borderBottom: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
}));

// Mock Data - Comprehensive Benefits
const benefitCategories = {
  health: {
    title: 'Health & Insurance',
    icon: <HealthIcon />,
    color: '#ef4444',
    benefits: [
      { id: 'health-insurance', name: 'Medical Insurance', icon: <HealthIcon />, popular: true },
      { id: 'dental', name: 'Dental Insurance', icon: <VisionIcon /> },
      { id: 'vision', name: 'Vision Insurance', icon: <VisionIcon /> },
      { id: 'life-insurance', name: 'Life Insurance', icon: <HeartIcon />, popular: true },
      { id: 'disability-short', name: 'Short-term Disability', icon: <HeartIcon /> },
      { id: 'disability-long', name: 'Long-term Disability', icon: <HeartIcon /> },
      { id: 'hsa', name: 'Health Savings Account', icon: <MoneyIcon /> },
      { id: 'fsa', name: 'Flexible Spending Account', icon: <MoneyIcon /> },
    ],
  },
  retirement: {
    title: 'Retirement & Savings',
    icon: <RetirementIcon />,
    color: '#10b981',
    benefits: [
      { id: '401k', name: '401(k) Plan', icon: <RetirementIcon />, popular: true },
      { id: 'pf', name: 'Provident Fund', icon: <RetirementIcon /> },
      { id: 'pension', name: 'Pension Plan', icon: <FinanceIcon /> },
      { id: 'employer-match', name: 'Employer Match', icon: <MoneyIcon />, popular: true },
      { id: 'esop', name: 'Stock Options (ESOP)', icon: <BonusIcon /> },
      { id: 'rsu', name: 'Restricted Stock Units', icon: <BonusIcon /> },
    ],
  },
  timeOff: {
    title: 'Time Off & Leave',
    icon: <VacationIcon />,
    color: '#3b82f6',
    benefits: [
      { id: 'pto', name: 'Paid Time Off', icon: <VacationIcon />, popular: true },
      { id: 'sick-leave', name: 'Sick Leave', icon: <HealthIcon /> },
      { id: 'maternity', name: 'Maternity Leave', icon: <ParentalIcon />, popular: true },
      { id: 'paternity', name: 'Paternity Leave', icon: <ParentalIcon />, popular: true },
      { id: 'parental', name: 'Parental Leave', icon: <ParentalIcon /> },
      { id: 'sabbatical', name: 'Sabbatical Leave', icon: <VacationIcon /> },
      { id: 'bereavement', name: 'Bereavement Leave', icon: <HeartIcon /> },
      { id: 'volunteer', name: 'Volunteer Time Off', icon: <HeartIcon /> },
    ],
  },
  wellness: {
    title: 'Wellness & Health',
    icon: <WellnessIcon />,
    color: '#f59e0b',
    benefits: [
      { id: 'gym', name: 'Gym Membership', icon: <WellnessIcon />, popular: true },
      { id: 'mental-health', name: 'Mental Health Support', icon: <MentalIcon />, popular: true },
      { id: 'wellness-program', name: 'Wellness Programs', icon: <SpaIcon /> },
      { id: 'meditation', name: 'Meditation/Yoga Classes', icon: <MentalIcon /> },
      { id: 'health-checkup', name: 'Annual Health Checkup', icon: <HealthIcon /> },
      { id: 'ergonomic', name: 'Ergonomic Equipment', icon: <TechIcon /> },
    ],
  },
  development: {
    title: 'Professional Development',
    icon: <EducationIcon />,
    color: '#8b5cf6',
    benefits: [
      { id: 'learning-budget', name: 'Learning & Development Budget', icon: <EducationIcon />, popular: true },
      { id: 'courses', name: 'Online Courses', icon: <LibraryIcon />, popular: true },
      { id: 'conferences', name: 'Conference Attendance', icon: <EventIcon /> },
      { id: 'certifications', name: 'Certification Reimbursement', icon: <StarIcon /> },
      { id: 'mentorship', name: 'Mentorship Programs', icon: <EducationIcon /> },
      { id: 'tuition', name: 'Tuition Reimbursement', icon: <EducationIcon /> },
    ],
  },
  workLife: {
    title: 'Work-Life Balance',
    icon: <FlexIcon />,
    color: '#06b6d4',
    benefits: [
      { id: 'remote-work', name: 'Remote Work', icon: <RemoteIcon />, popular: true },
      { id: 'flexible-hours', name: 'Flexible Hours', icon: <FlexIcon />, popular: true },
      { id: 'hybrid', name: 'Hybrid Work Model', icon: <RemoteIcon />, popular: true },
      { id: 'compressed-week', name: '4-Day Work Week', icon: <FlexIcon /> },
      { id: 'unlimited-pto', name: 'Unlimited PTO', icon: <VacationIcon /> },
      { id: 'early-fridays', name: 'Early Friday Finish', icon: <FlexIcon /> },
    ],
  },
  financial: {
    title: 'Financial Benefits',
    icon: <MoneyIcon />,
    color: '#eab308',
    benefits: [
      { id: 'bonus', name: 'Performance Bonus', icon: <BonusIcon />, popular: true },
      { id: 'relocation', name: 'Relocation Assistance', icon: <RemoteIcon /> },
      { id: 'commute', name: 'Commuter Benefits', icon: <TransportIcon /> },
      { id: 'phone-allowance', name: 'Phone Allowance', icon: <PhoneIcon /> },
      { id: 'internet', name: 'Internet Reimbursement', icon: <TechIcon /> },
      { id: 'home-office', name: 'Home Office Stipend', icon: <RemoteIcon /> },
      { id: 'loan', name: 'Employee Loans', icon: <FinanceIcon /> },
      { id: 'referral', name: 'Referral Bonuses', icon: <GiftIcon /> },
    ],
  },
  perks: {
    title: 'Office & Perks',
    icon: <GiftIcon />,
    color: '#ec4899',
    benefits: [
      { id: 'free-lunch', name: 'Free Lunch/Snacks', icon: <FoodIcon />, popular: true },
      { id: 'coffee', name: 'Unlimited Coffee/Tea', icon: <FoodIcon /> },
      { id: 'parking', name: 'Free Parking', icon: <TransportIcon /> },
      { id: 'game-room', name: 'Game Room', icon: <EventIcon /> },
      { id: 'team-events', name: 'Team Events/Outings', icon: <EventIcon />, popular: true },
      { id: 'birthday', name: 'Birthday Celebrations', icon: <EventIcon /> },
      { id: 'pet-friendly', name: 'Pet-Friendly Office', icon: <HeartIcon /> },
      { id: 'childcare', name: 'Childcare Support', icon: <ParentalIcon /> },
    ],
  },
};

const Step7Benefits = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    selectedBenefits: formData.selectedBenefits || [],
    
    // Health Insurance Details
    healthInsuranceCoverage: formData.healthInsuranceCoverage || '',
    healthInsuranceFamily: formData.healthInsuranceFamily || false,
    
    // Retirement Details
    retirementPlan: formData.retirementPlan || '',
    employerMatch: formData.employerMatch || '',
    
    // PTO Details
    ptoYearly: formData.ptoYearly || 15,
    sickLeaveYearly: formData.sickLeaveYearly || 10,
    maternityDays: formData.maternityDays || 180,
    paternityDays: formData.paternityDays || 15,
    
    // Learning Budget
    learningBudget: formData.learningBudget || '',
    
    // Custom Benefits
    customBenefits: formData.customBenefits || [],
    
    // Benefits Summary
    benefitsSummary: formData.benefitsSummary || '',
    
    ...formData,
  });

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const handleBenefitToggle = (benefitId) => {
    const benefits = localData.selectedBenefits || [];
    if (benefits.includes(benefitId)) {
      handleChange('selectedBenefits', benefits.filter(b => b !== benefitId));
    } else {
      handleChange('selectedBenefits', [...benefits, benefitId]);
    }
  };

  const isBenefitSelected = (benefitId) => {
    return localData.selectedBenefits?.includes(benefitId);
  };

  const getSelectedCount = (category) => {
    const categoryBenefits = benefitCategories[category].benefits;
    return categoryBenefits.filter(b => isBenefitSelected(b.id)).length;
  };

  const handleAddCustomBenefit = () => {
    const newBenefit = {
      id: Date.now(),
      name: '',
      description: '',
    };
    handleChange('customBenefits', [...localData.customBenefits, newBenefit]);
  };

  const handleUpdateCustomBenefit = (benefitId, field, value) => {
    const updated = localData.customBenefits.map(b =>
      b.id === benefitId ? { ...b, [field]: value } : b
    );
    handleChange('customBenefits', updated);
  };

  const handleDeleteCustomBenefit = (benefitId) => {
    const updated = localData.customBenefits.filter(b => b.id !== benefitId);
    handleChange('customBenefits', updated);
  };

  const totalSelectedBenefits = localData.selectedBenefits?.length || 0;
  const totalCustomBenefits = localData.customBenefits?.length || 0;

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="success" icon={<StarIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 7 of 7: Benefits & Perks
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Final step! Showcase your complete benefits package
          </Typography>
        </Alert>

        {/* Summary Card */}
        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.info.main} 100%)`,
            color: 'white',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Stack spacing={1}>
              <Typography variant="h5" fontWeight={900}>
                {totalSelectedBenefits + totalCustomBenefits} Benefits
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Selected for this position
              </Typography>
            </Stack>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" fontWeight={700}>
                  {Object.keys(benefitCategories).filter(cat => getSelectedCount(cat) > 0).length}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  Categories
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" fontWeight={700}>
                  {totalSelectedBenefits}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  Standard
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" fontWeight={700}>
                  {totalCustomBenefits}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  Custom
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Paper>

        {/* Benefit Categories */}
        {Object.entries(benefitCategories).map(([categoryKey, category]) => (
          <Accordion
            key={categoryKey}
            defaultExpanded={getSelectedCount(categoryKey) > 0}
            sx={{ mb: 2, borderRadius: '16px !important', '&:before': { display: 'none' } }}
          >
            <AccordionSummary
              expandIcon={<ExpandIcon />}
              sx={{
                borderRadius: 2,
                '&.Mui-expanded': {
                  minHeight: 48,
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} sx={{ width: '100%', pr: 2 }}>
                <Avatar sx={{ bgcolor: category.color, width: 40, height: 40 }}>
                  {category.icon}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {category.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {category.benefits.length} benefits available
                  </Typography>
                </Box>
                {getSelectedCount(categoryKey) > 0 && (
                  <Chip
                    label={`${getSelectedCount(categoryKey)} selected`}
                    color="primary"
                    size="small"
                  />
                )}
              </Stack>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 3 }}>
              <Grid container spacing={2}>
                {category.benefits.map((benefit) => {
                  const selected = isBenefitSelected(benefit.id);
                  return (
                    <Grid item xs={6} sm={4} md={3} key={benefit.id}>
                      <BenefitCard
                        selected={selected}
                        onClick={() => handleBenefitToggle(benefit.id)}
                      >
                        <Box sx={{ color: selected ? 'primary.main' : 'action.active', mb: 1 }}>
                          {benefit.icon}
                        </Box>
                        <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                          {benefit.name}
                        </Typography>
                        {benefit.popular && (
                          <Chip label="Popular" size="small" color="warning" sx={{ height: 20 }} />
                        )}
                        {selected && (
                          <CheckIcon
                            color="primary"
                            sx={{ position: 'absolute', top: 8, right: 8, fontSize: 20 }}
                          />
                        )}
                      </BenefitCard>
                    </Grid>
                  );
                })}
              </Grid>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Detailed Configuration for Selected Benefits */}
        {(isBenefitSelected('health-insurance') ||
          isBenefitSelected('401k') ||
          isBenefitSelected('pf') ||
          isBenefitSelected('pto') ||
          isBenefitSelected('learning-budget')) && (
          <SectionCard>
            <SectionHeader>
              <Stack direction="row" alignItems="center" spacing={1}>
                <InfoIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Benefit Details
                </Typography>
              </Stack>
            </SectionHeader>
            <CardContent sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Health Insurance Details */}
                {isBenefitSelected('health-insurance') && (
                  <>
                    <Grid item xs={12}>
                      <CategoryHeader>
                        <HealthIcon color="error" />
                        <Typography variant="subtitle1" fontWeight={700}>
                          Health Insurance Details
                        </Typography>
                      </CategoryHeader>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Coverage Amount"
                        placeholder="e.g., 500000"
                        value={localData.healthInsuranceCoverage}
                        onChange={(e) => handleChange('healthInsuranceCoverage', e.target.value)}
                        InputProps={{
                          startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                        }}
                        helperText="Annual coverage limit"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={localData.healthInsuranceFamily}
                            onChange={(e) => handleChange('healthInsuranceFamily', e.target.checked)}
                          />
                        }
                        label="Family coverage included"
                      />
                    </Grid>
                  </>
                )}

                {/* Retirement Plan Details */}
                {(isBenefitSelected('401k') || isBenefitSelected('pf')) && (
                  <>
                    <Grid item xs={12}>
                      <CategoryHeader>
                        <RetirementIcon color="success" />
                        <Typography variant="subtitle1" fontWeight={700}>
                          Retirement Plan Details
                        </Typography>
                      </CategoryHeader>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Plan Type</InputLabel>
                        <Select
                          value={localData.retirementPlan}
                          onChange={(e) => handleChange('retirementPlan', e.target.value)}
                          label="Plan Type"
                          sx={{ borderRadius: 3 }}
                        >
                          <MenuItem value="401k">401(k)</MenuItem>
                          <MenuItem value="pf">Provident Fund</MenuItem>
                          <MenuItem value="pension">Pension Plan</MenuItem>
                          <MenuItem value="nps">National Pension Scheme</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Employer Match (%)"
                        placeholder="e.g., 5"
                        value={localData.employerMatch}
                        onChange={(e) => handleChange('employerMatch', e.target.value)}
                        InputProps={{
                          endAdornment: <InputAdornment position="end">%</InputAdornment>,
                        }}
                        helperText="Employer contribution percentage"
                      />
                    </Grid>
                  </>
                )}

                {/* PTO Details */}
                {isBenefitSelected('pto') && (
                  <>
                    <Grid item xs={12}>
                      <CategoryHeader>
                        <VacationIcon color="info" />
                        <Typography variant="subtitle1" fontWeight={700}>
                          Paid Time Off Details
                        </Typography>
                      </CategoryHeader>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="PTO Days/Year"
                        value={localData.ptoYearly}
                        onChange={(e) => handleChange('ptoYearly', e.target.value)}
                        InputProps={{
                          inputProps: { min: 0, max: 365 },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Sick Leave Days"
                        value={localData.sickLeaveYearly}
                        onChange={(e) => handleChange('sickLeaveYearly', e.target.value)}
                        InputProps={{
                          inputProps: { min: 0, max: 365 },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Maternity Leave"
                        value={localData.maternityDays}
                        onChange={(e) => handleChange('maternityDays', e.target.value)}
                        InputProps={{
                          inputProps: { min: 0, max: 365 },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Paternity Leave"
                        value={localData.paternityDays}
                        onChange={(e) => handleChange('paternityDays', e.target.value)}
                        InputProps={{
                          inputProps: { min: 0, max: 365 },
                        }}
                      />
                    </Grid>
                  </>
                )}

                {/* Learning Budget */}
                {isBenefitSelected('learning-budget') && (
                  <>
                    <Grid item xs={12}>
                      <CategoryHeader>
                        <EducationIcon color="secondary" />
                        <Typography variant="subtitle1" fontWeight={700}>
                          Learning & Development Budget
                        </Typography>
                      </CategoryHeader>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        type="number"
                        label="Annual Learning Budget"
                        placeholder="e.g., 50000"
                        value={localData.learningBudget}
                        onChange={(e) => handleChange('learningBudget', e.target.value)}
                        InputProps={{
                          startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                        }}
                        helperText="Per employee per year"
                      />
                    </Grid>
                  </>
                )}
              </Grid>
            </CardContent>
          </SectionCard>
        )}

        {/* Custom Benefits */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <GiftIcon color="primary" />
                <Typography variant="h6" fontWeight={700}>
                  Custom Benefits
                </Typography>
              </Stack>
              <Button size="small" startIcon={<AddIcon />} onClick={handleAddCustomBenefit}>
                Add Custom Benefit
              </Button>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            {localData.customBenefits.length === 0 ? (
              <Alert severity="info">
                Add any unique benefits not listed above that make your company special.
              </Alert>
            ) : (
              <Stack spacing={2}>
                {localData.customBenefits.map((benefit, index) => (
                  <Paper
                    key={benefit.id}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        Custom Benefit {index + 1}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteCustomBenefit(benefit.id)}
                      >
                        <CloseIcon />
                      </IconButton>
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Benefit Name"
                          placeholder="e.g., Pet Insurance"
                          value={benefit.name}
                          onChange={(e) => handleUpdateCustomBenefit(benefit.id, 'name', e.target.value)}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Description"
                          placeholder="Brief description"
                          value={benefit.description}
                          onChange={(e) =>
                            handleUpdateCustomBenefit(benefit.id, 'description', e.target.value)
                          }
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            )}
          </CardContent>
        </SectionCard>

        {/* Benefits Summary */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <InfoIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Benefits Summary
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <StyledTextField
              fullWidth
              multiline
              rows={4}
              label="Overall Benefits Package Summary"
              placeholder="Provide a compelling overview of your complete benefits package..."
              value={localData.benefitsSummary}
              onChange={(e) => handleChange('benefitsSummary', e.target.value)}
              helperText="This summary will be shown to candidates. Highlight what makes your benefits special."
            />
          </CardContent>
        </SectionCard>

        {/* Final Summary */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Complete Benefits Package
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Total Benefits:</strong> {totalSelectedBenefits + totalCustomBenefits}
              </Typography>
              {Object.entries(benefitCategories).map(([key, category]) => {
                const count = getSelectedCount(key);
                if (count > 0) {
                  return (
                    <Typography key={key} variant="body2" color="text.secondary">
                      • {category.title}: {count} benefits
                    </Typography>
                  );
                }
                return null;
              })}
            </Grid>
            <Grid item xs={12} sm={6}>
              {localData.customBenefits.length > 0 && (
                <>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Custom Benefits:</strong>
                  </Typography>
                  {localData.customBenefits.map((benefit) => (
                    <Typography key={benefit.id} variant="body2" color="text.secondary">
                      • {benefit.name || 'Untitled'}
                    </Typography>
                  ))}
                </>
              )}
            </Grid>
          </Grid>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step7Benefits;