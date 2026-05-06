// ================================================================
// STEP 4: COMPENSATION & BENEFITS - JOB POST FORM
// Comprehensive compensation and benefits package
// Features: Salary, Bonuses, Equity, Benefits, Allowances, Calculator
// ================================================================

import React, { useState, useEffect } from 'react';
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
  Slider,
  LinearProgress,
} from '@mui/material';
import {
  AttachMoney as MoneyIcon,
  TrendingUp as BonusIcon,
  ShowChart as EquityIcon,
  LocalHospital as HealthIcon,
  Savings as RetirementIcon,
  Flight as VacationIcon,
  Home as HousingIcon,
  DirectionsCar as TransportIcon,
  Restaurant as MealIcon,
  FitnessCenter as WellnessIcon,
  School as EducationIcon,
  Phone as PhoneIcon,
  Calculate as CalculatorIcon,
  Info as InfoIcon,
  CheckCircle as CheckIcon,
  Star as StarIcon,
  EmojiEvents as BenefitIcon,
  Percent as PercentIcon,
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

const CalculatorCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.info.main} 100%)`,
  color: 'white',
  marginBottom: theme.spacing(3),
}));

// Mock Data
const currencies = [
  { value: 'INR', symbol: '₹', label: 'Indian Rupee' },
  { value: 'USD', symbol: '$', label: 'US Dollar' },
  { value: 'EUR', symbol: '€', label: 'Euro' },
];

const salaryComponents = [
  { id: 'base', label: 'Base Salary', icon: <MoneyIcon />, required: true },
  { id: 'hra', label: 'House Rent Allowance', icon: <HousingIcon />, percentage: true },
  { id: 'transport', label: 'Transport Allowance', icon: <TransportIcon /> },
  { id: 'meal', label: 'Meal Allowance', icon: <MealIcon /> },
  { id: 'phone', label: 'Phone Allowance', icon: <PhoneIcon /> },
];

const bonusTypes = [
  'Performance Bonus',
  'Joining Bonus',
  'Retention Bonus',
  'Quarterly Bonus',
  'Annual Bonus',
  'Project Completion Bonus',
];

const Step4Compensation = ({ formData, setFormData, errors = {} }) => {
  const [localData, setLocalData] = useState({
    currency: formData.currency || 'INR',
    baseSalary: formData.baseSalary || '',
    hra: formData.hra || '',
    hraPercentage: formData.hraPercentage || 40,
    transport: formData.transport || '',
    meal: formData.meal || '',
    phone: formData.phone || '',
    
    // Bonuses
    hasPerformanceBonus: formData.hasPerformanceBonus || false,
    performanceBonusType: formData.performanceBonusType || '',
    performanceBonusAmount: formData.performanceBonusAmount || '',
    hasJoiningBonus: formData.hasJoiningBonus || false,
    joiningBonusAmount: formData.joiningBonusAmount || '',
    
    // Equity
    hasEquity: formData.hasEquity || false,
    equityType: formData.equityType || 'Stock Options',
    equityAmount: formData.equityAmount || '',
    vestingPeriod: formData.vestingPeriod || 4,
    
    // Benefits
    healthInsurance: formData.healthInsurance || false,
    healthInsuranceCoverage: formData.healthInsuranceCoverage || '',
    dentalVision: formData.dentalVision || false,
    lifeInsurance: formData.lifeInsurance || false,
    
    // Retirement
    hasRetirement: formData.hasRetirement || false,
    retirementType: formData.retirementType || '401(k)',
    employerMatch: formData.employerMatch || '',
    
    // Time Off
    paidTimeOff: formData.paidTimeOff || 15,
    sickLeave: formData.sickLeave || 10,
    maternityLeave: formData.maternityLeave || 180,
    paternityLeave: formData.paternityLeave || 15,
    
    // Perks
    remoteWork: formData.remoteWork || false,
    flexibleHours: formData.flexibleHours || false,
    gymMembership: formData.gymMembership || false,
    learningBudget: formData.learningBudget || '',
    
    ...formData,
  });

  const [totalCompensation, setTotalCompensation] = useState(0);

  // Calculate total compensation
  useEffect(() => {
    const base = parseFloat(localData.baseSalary) || 0;
    const hra = parseFloat(localData.hra) || 0;
    const transport = parseFloat(localData.transport) || 0;
    const meal = parseFloat(localData.meal) || 0;
    const phone = parseFloat(localData.phone) || 0;
    const performanceBonus = localData.hasPerformanceBonus ? (parseFloat(localData.performanceBonusAmount) || 0) : 0;
    const joiningBonus = localData.hasJoiningBonus ? (parseFloat(localData.joiningBonusAmount) || 0) : 0;
    
    const total = base + hra + transport + meal + phone + performanceBonus + joiningBonus;
    setTotalCompensation(total);
  }, [localData]);

  const handleChange = (field, value) => {
    const newData = { ...localData, [field]: value };
    
    // Auto-calculate HRA if percentage is used
    if (field === 'baseSalary' || field === 'hraPercentage') {
      const base = field === 'baseSalary' ? parseFloat(value) : parseFloat(newData.baseSalary);
      const percentage = field === 'hraPercentage' ? value : newData.hraPercentage;
      if (base && percentage) {
        newData.hra = ((base * percentage) / 100).toString();
      }
    }
    
    setLocalData(newData);
    if (setFormData) setFormData(newData);
  };

  const formatCurrency = (amount) => {
    const symbol = currencies.find(c => c.value === localData.currency)?.symbol || '$';
    return `${symbol} ${parseFloat(amount || 0).toLocaleString()}`;
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Progress Indicator */}
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 3, borderRadius: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Step 4 of 4: Compensation & Benefits
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Define the complete compensation package for this position
          </Typography>
        </Alert>

        {/* Total Compensation Calculator */}
        <CalculatorCard elevation={3}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack spacing={1}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <CalculatorIcon sx={{ fontSize: 32 }} />
                <Typography variant="h4" fontWeight={900}>
                  {formatCurrency(totalCompensation)}
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Total Annual Compensation (CTC)
              </Typography>
            </Stack>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h6" fontWeight={700}>
                {formatCurrency(totalCompensation / 12)}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                Per Month
              </Typography>
            </Box>
          </Stack>
        </CalculatorCard>

        {/* Base Salary Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <MoneyIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Base Salary & Allowances
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Currency Selection */}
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
                        {curr.symbol} {curr.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Base Salary */}
              <Grid item xs={12} md={8}>
                <StyledTextField
                  fullWidth
                  required
                  type="number"
                  label="Base Salary (Annual)"
                  placeholder="e.g., 1200000"
                  value={localData.baseSalary}
                  onChange={(e) => handleChange('baseSalary', e.target.value)}
                  error={!!errors.baseSalary}
                  helperText={errors.baseSalary || 'Fixed annual salary'}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {currencies.find(c => c.value === localData.currency)?.symbol}
                      </InputAdornment>
                    ),
                    inputProps: { min: 0 },
                  }}
                />
              </Grid>

              {/* HRA */}
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" gutterBottom>
                  House Rent Allowance: {localData.hraPercentage}% of Base
                </Typography>
                <Slider
                  value={localData.hraPercentage}
                  onChange={(e, v) => handleChange('hraPercentage', v)}
                  min={0}
                  max={50}
                  step={5}
                  marks={[
                    { value: 0, label: '0%' },
                    { value: 25, label: '25%' },
                    { value: 50, label: '50%' },
                  ]}
                  valueLabelDisplay="auto"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="HRA Amount"
                  value={localData.hra}
                  onChange={(e) => handleChange('hra', e.target.value)}
                  helperText="Calculated automatically or enter manually"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {currencies.find(c => c.value === localData.currency)?.symbol}
                      </InputAdornment>
                    ),
                    inputProps: { min: 0 },
                  }}
                />
              </Grid>

              {/* Other Allowances */}
              <Grid item xs={12} md={4}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Transport Allowance"
                  placeholder="Monthly"
                  value={localData.transport}
                  onChange={(e) => handleChange('transport', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <TransportIcon color="action" />
                      </InputAdornment>
                    ),
                    inputProps: { min: 0 },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Meal Allowance"
                  placeholder="Monthly"
                  value={localData.meal}
                  onChange={(e) => handleChange('meal', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MealIcon color="action" />
                      </InputAdornment>
                    ),
                    inputProps: { min: 0 },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Phone Allowance"
                  placeholder="Monthly"
                  value={localData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon color="action" />
                      </InputAdornment>
                    ),
                    inputProps: { min: 0 },
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Bonuses Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <BonusIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Bonuses & Incentives
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Performance Bonus */}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.hasPerformanceBonus}
                      onChange={(e) => handleChange('hasPerformanceBonus', e.target.checked)}
                    />
                  }
                  label="Performance Bonus"
                />
              </Grid>

              {localData.hasPerformanceBonus && (
                <>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Bonus Type</InputLabel>
                      <Select
                        value={localData.performanceBonusType}
                        onChange={(e) => handleChange('performanceBonusType', e.target.value)}
                        label="Bonus Type"
                        sx={{ borderRadius: 3 }}
                      >
                        {bonusTypes.map((type) => (
                          <MenuItem key={type} value={type}>
                            {type}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <StyledTextField
                      fullWidth
                      type="number"
                      label="Bonus Amount (Annual)"
                      placeholder="e.g., 200000"
                      value={localData.performanceBonusAmount}
                      onChange={(e) => handleChange('performanceBonusAmount', e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            {currencies.find(c => c.value === localData.currency)?.symbol}
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                </>
              )}

              {/* Joining Bonus */}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.hasJoiningBonus}
                      onChange={(e) => handleChange('hasJoiningBonus', e.target.checked)}
                    />
                  }
                  label="Joining Bonus"
                />
              </Grid>

              {localData.hasJoiningBonus && (
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    fullWidth
                    type="number"
                    label="Joining Bonus Amount"
                    placeholder="One-time bonus"
                    value={localData.joiningBonusAmount}
                    onChange={(e) => handleChange('joiningBonusAmount', e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          {currencies.find(c => c.value === localData.currency)?.symbol}
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Equity Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <EquityIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Equity & Stock Options
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.hasEquity}
                      onChange={(e) => handleChange('hasEquity', e.target.checked)}
                    />
                  }
                  label="Offer Equity/Stock Options"
                />
              </Grid>

              {localData.hasEquity && (
                <>
                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth>
                      <InputLabel>Equity Type</InputLabel>
                      <Select
                        value={localData.equityType}
                        onChange={(e) => handleChange('equityType', e.target.value)}
                        label="Equity Type"
                        sx={{ borderRadius: 3 }}
                      >
                        <MenuItem value="Stock Options">Stock Options (ESOPs)</MenuItem>
                        <MenuItem value="RSU">Restricted Stock Units (RSU)</MenuItem>
                        <MenuItem value="Phantom Shares">Phantom Shares</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <StyledTextField
                      fullWidth
                      type="number"
                      label="Number of Units"
                      placeholder="e.g., 1000"
                      value={localData.equityAmount}
                      onChange={(e) => handleChange('equityAmount', e.target.value)}
                      InputProps={{
                        inputProps: { min: 0 },
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <StyledTextField
                      fullWidth
                      type="number"
                      label="Vesting Period (years)"
                      value={localData.vestingPeriod}
                      onChange={(e) => handleChange('vestingPeriod', e.target.value)}
                      InputProps={{
                        inputProps: { min: 1, max: 10 },
                      }}
                    />
                  </Grid>
                </>
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Health & Insurance Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <HealthIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Health & Insurance Benefits
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.healthInsurance}
                      onChange={(e) => handleChange('healthInsurance', e.target.checked)}
                    />
                  }
                  label="Health Insurance"
                />
                {localData.healthInsurance && (
                  <StyledTextField
                    fullWidth
                    sx={{ mt: 2 }}
                    type="number"
                    label="Coverage Amount"
                    placeholder="e.g., 500000"
                    value={localData.healthInsuranceCoverage}
                    onChange={(e) => handleChange('healthInsuranceCoverage', e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          {currencies.find(c => c.value === localData.currency)?.symbol}
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.dentalVision}
                      onChange={(e) => handleChange('dentalVision', e.target.checked)}
                    />
                  }
                  label="Dental & Vision Insurance"
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.lifeInsurance}
                      onChange={(e) => handleChange('lifeInsurance', e.target.checked)}
                    />
                  }
                  label="Life Insurance"
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Retirement Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <RetirementIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Retirement Plans
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.hasRetirement}
                      onChange={(e) => handleChange('hasRetirement', e.target.checked)}
                    />
                  }
                  label="Retirement Plan"
                />
              </Grid>

              {localData.hasRetirement && (
                <>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Plan Type</InputLabel>
                      <Select
                        value={localData.retirementType}
                        onChange={(e) => handleChange('retirementType', e.target.value)}
                        label="Plan Type"
                        sx={{ borderRadius: 3 }}
                      >
                        <MenuItem value="401(k)">401(k)</MenuItem>
                        <MenuItem value="PF">Provident Fund (PF)</MenuItem>
                        <MenuItem value="Pension">Pension Plan</MenuItem>
                        <MenuItem value="NPS">National Pension Scheme</MenuItem>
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
                        inputProps: { min: 0, max: 100 },
                      }}
                    />
                  </Grid>
                </>
              )}
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Time Off Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <VacationIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Paid Time Off
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Paid Time Off (days/year)"
                  value={localData.paidTimeOff}
                  onChange={(e) => handleChange('paidTimeOff', e.target.value)}
                  InputProps={{
                    inputProps: { min: 0, max: 365 },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Sick Leave (days/year)"
                  value={localData.sickLeave}
                  onChange={(e) => handleChange('sickLeave', e.target.value)}
                  InputProps={{
                    inputProps: { min: 0, max: 365 },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Maternity Leave (days)"
                  value={localData.maternityLeave}
                  onChange={(e) => handleChange('maternityLeave', e.target.value)}
                  InputProps={{
                    inputProps: { min: 0, max: 365 },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Paternity Leave (days)"
                  value={localData.paternityLeave}
                  onChange={(e) => handleChange('paternityLeave', e.target.value)}
                  InputProps={{
                    inputProps: { min: 0, max: 365 },
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Perks Section */}
        <SectionCard>
          <SectionHeader>
            <Stack direction="row" alignItems="center" spacing={1}>
              <BenefitIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Additional Perks
              </Typography>
            </Stack>
          </SectionHeader>
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.remoteWork}
                      onChange={(e) => handleChange('remoteWork', e.target.checked)}
                    />
                  }
                  label="Remote Work Option"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.flexibleHours}
                      onChange={(e) => handleChange('flexibleHours', e.target.checked)}
                    />
                  }
                  label="Flexible Hours"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={localData.gymMembership}
                      onChange={(e) => handleChange('gymMembership', e.target.checked)}
                    />
                  }
                  label="Gym Membership"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <StyledTextField
                  fullWidth
                  type="number"
                  label="Learning/Education Budget"
                  placeholder="Annual budget"
                  value={localData.learningBudget}
                  onChange={(e) => handleChange('learningBudget', e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EducationIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </SectionCard>

        {/* Summary */}
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} gutterBottom>
            Compensation Package Summary
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Base Salary:</strong> {formatCurrency(localData.baseSalary)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Allowances:</strong> {formatCurrency(
                  (parseFloat(localData.hra) || 0) +
                  (parseFloat(localData.transport) || 0) * 12 +
                  (parseFloat(localData.meal) || 0) * 12 +
                  (parseFloat(localData.phone) || 0) * 12
                )}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Bonuses:</strong> {formatCurrency(
                  (localData.hasPerformanceBonus ? parseFloat(localData.performanceBonusAmount) || 0 : 0) +
                  (localData.hasJoiningBonus ? parseFloat(localData.joiningBonusAmount) || 0 : 0)
                )}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Health Insurance:</strong> {localData.healthInsurance ? 'Yes' : 'No'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Retirement Plan:</strong> {localData.hasRetirement ? localData.retirementType : 'No'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Equity:</strong> {localData.hasEquity ? `${localData.equityAmount} ${localData.equityType}` : 'No'}
              </Typography>
            </Grid>
          </Grid>
        </Alert>
      </Box>
    </ThemeProvider>
  );
};

export default Step4Compensation;