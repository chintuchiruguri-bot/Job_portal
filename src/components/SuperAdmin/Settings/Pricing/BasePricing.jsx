/**
 * ============================================================
 * 💰 BASE PRICING - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive base pricing management with:
 * - Subscription plan management (Free, Pro, Enterprise)
 * - Pricing tier configuration
 * - Feature inclusions per plan
 * - Billing cycle options (monthly, annual)
 * - Trial period settings
 * - Currency management
 * - Plan comparison matrix
 * - Popular plan indicators
 * - Custom enterprise pricing
 * - Add-on pricing
 * - Promotional pricing
 * - Plan migration rules
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Select, MenuItem, FormControl, InputLabel,
  InputAdornment, ToggleButton, ToggleButtonGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  AttachMoney, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, Star, TrendingUp,
  CloudDownload, Schedule, ExpandMore, Lock, CheckCircle,
  Error as ErrorIcon, Warning, Info, Assignment, Public,
  Business, Person, Groups, Percent, CalendarToday,
  CreditCard, AccountBalance, Euro, CurrencyPound, CurrencyYen,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;

const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', bg: 'rgba(6,182,212,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8' },
  background: { default: '#0a0a0f', paper: '#1a1a2e', secondary: '#16162a' },
  border: { main: 'rgba(255,255,255,0.1)', light: 'rgba(255,255,255,0.05)' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
  gold: 'linear-gradient(135deg, #f59e0b 0%, #eab308 100%)',
};

const RADIUS = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 };

// Styled Components
const PageContainer = styled(Box)({
  minHeight: '100vh',
  background: COLORS.background.default,
  padding: '24px 0',
});

const PageHeader = styled(Box)({
  background: `linear-gradient(135deg, ${COLORS.background.paper} 0%, ${COLORS.background.secondary} 100%)`,
  borderRadius: RADIUS.xl,
  padding: '32px',
  marginBottom: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const PlanCard = styled(Paper)(({ featured }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '32px',
  border: `2px solid ${featured ? COLORS.primary.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: `0 12px 32px ${alpha(featured ? COLORS.primary.main : COLORS.border.main, 0.3)}`,
  },
}));

const FeatureCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const PrimaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.primary,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.primary.main, 0.3)}` },
});

const SecondaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  color: '#fff',
  border: `2px solid ${COLORS.border.main}`,
  '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
});

// Mock Pricing Data
const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfect for trying out our platform',
    icon: <Person />,
    color: COLORS.text.tertiary,
    featured: false,
    monthlyPrice: 0,
    annualPrice: 0,
    annualDiscount: 0,
    currency: 'USD',
    trialDays: 0,
    maxUsers: 1,
    maxInterviews: 5,
    features: [
      { name: 'Basic AI Interviews', included: true },
      { name: '5 Interviews/month', included: true },
      { name: 'Standard Support', included: true },
      { name: 'Basic Analytics', included: true },
      { name: 'Advanced AI Features', included: false },
      { name: 'Custom Branding', included: false },
      { name: 'API Access', included: false },
      { name: 'Priority Support', included: false },
    ],
    limits: {
      interviews: 5,
      candidates: 10,
      jobPostings: 1,
      storage: '500 MB',
      support: 'Email (48h)',
    },
    currentSubscribers: 15234,
    monthlyRevenue: 0,
  },
  {
    id: 'pro',
    name: 'Professional',
    description: 'For growing teams and businesses',
    icon: <Business />,
    color: COLORS.primary.main,
    featured: true,
    monthlyPrice: 99,
    annualPrice: 990,
    annualDiscount: 17,
    currency: 'USD',
    trialDays: 14,
    maxUsers: 10,
    maxInterviews: 100,
    features: [
      { name: 'Advanced AI Interviews', included: true },
      { name: '100 Interviews/month', included: true },
      { name: 'Priority Support', included: true },
      { name: 'Advanced Analytics', included: true },
      { name: 'Custom Branding', included: true },
      { name: 'API Access', included: true },
      { name: 'Team Collaboration', included: true },
      { name: 'Dedicated Account Manager', included: false },
    ],
    limits: {
      interviews: 100,
      candidates: 500,
      jobPostings: 20,
      storage: '50 GB',
      support: 'Email & Chat (4h)',
    },
    currentSubscribers: 4567,
    monthlyRevenue: 452133,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large organizations with custom needs',
    icon: <Groups />,
    color: COLORS.warning.main,
    featured: false,
    monthlyPrice: 499,
    annualPrice: 4990,
    annualDiscount: 17,
    currency: 'USD',
    trialDays: 30,
    maxUsers: -1, // Unlimited
    maxInterviews: -1, // Unlimited
    features: [
      { name: 'Unlimited AI Interviews', included: true },
      { name: 'Dedicated Account Manager', included: true },
      { name: 'Custom Integrations', included: true },
      { name: 'White-label Solution', included: true },
      { name: 'Advanced Security', included: true },
      { name: 'SLA Guarantees', included: true },
      { name: 'Custom AI Training', included: true },
      { name: 'On-premise Deployment', included: true },
    ],
    limits: {
      interviews: 'Unlimited',
      candidates: 'Unlimited',
      jobPostings: 'Unlimited',
      storage: 'Unlimited',
      support: '24/7 Phone & Email (1h)',
    },
    currentSubscribers: 234,
    monthlyRevenue: 116766,
  },
];

const ADD_ONS = [
  {
    id: 'extra-interviews',
    name: 'Additional Interviews',
    description: 'Add 50 extra interviews per month',
    price: 29,
    unit: 'per month',
    category: 'capacity',
  },
  {
    id: 'extra-storage',
    name: 'Additional Storage',
    description: 'Add 25GB of storage',
    price: 15,
    unit: 'per month',
    category: 'capacity',
  },
  {
    id: 'priority-support',
    name: 'Priority Support Upgrade',
    description: 'Upgrade to 1-hour response time',
    price: 49,
    unit: 'per month',
    category: 'support',
  },
  {
    id: 'custom-branding',
    name: 'Custom Branding',
    description: 'Add custom branding to interview pages',
    price: 99,
    unit: 'one-time',
    category: 'customization',
  },
  {
    id: 'api-access',
    name: 'API Access',
    description: 'Full API access with extended rate limits',
    price: 149,
    unit: 'per month',
    category: 'integration',
  },
];

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
];

const BILLING_CYCLES = [
  { id: 'monthly', label: 'Monthly', discount: 0 },
  { id: 'annual', label: 'Annual', discount: 17 },
];

const PRICING_METRICS = {
  totalSubscribers: 20035,
  totalMRR: 568899,
  averageRevenuePerUser: 28.41,
  conversionRate: 12.3,
  churnRate: 3.2,
  lifetimeValue: 892,
};

// Main Component
const BasePricing = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Pricing configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditPlan = (plan) => {
    setSelectedPlan(plan);
    setEditDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting pricing data...', severity: 'info' });
  };

  const getPrice = (plan) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice / 12;
  };

  const formatCurrency = (amount) => {
    const currency = CURRENCIES.find(c => c.code === selectedCurrency);
    return `${currency.symbol}${amount.toFixed(2)}`;
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <AttachMoney sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Base Pricing
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage subscription plans and pricing tiers
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                  Export
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Pricing Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={2}>
            <FeatureCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Subscribers
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {PRICING_METRICS.totalSubscribers.toLocaleString()}
                </Typography>
              </Stack>
            </FeatureCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <FeatureCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total MRR
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {formatCurrency(PRICING_METRICS.totalMRR)}
                </Typography>
              </Stack>
            </FeatureCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <FeatureCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  ARPU
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {formatCurrency(PRICING_METRICS.averageRevenuePerUser)}
                </Typography>
              </Stack>
            </FeatureCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <FeatureCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Conversion Rate
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {PRICING_METRICS.conversionRate}%
                </Typography>
              </Stack>
            </FeatureCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <FeatureCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Churn Rate
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {PRICING_METRICS.churnRate}%
                </Typography>
              </Stack>
            </FeatureCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <FeatureCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  LTV
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {formatCurrency(PRICING_METRICS.lifetimeValue)}
                </Typography>
              </Stack>
            </FeatureCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <GlassCard sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              borderBottom: `1px solid ${COLORS.border.main}`,
              '& .MuiTab-root': { color: COLORS.text.tertiary, textTransform: 'none', fontWeight: 600 },
              '& .Mui-selected': { color: COLORS.primary.main },
            }}
          >
            <Tab label="Subscription Plans" />
            <Tab label="Add-ons" />
            <Tab label="Plan Comparison" />
            <Tab label="Settings" />
          </Tabs>

          {/* Subscription Plans Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Controls */}
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <FormControl size="small" sx={{ minWidth: 120 }}>
                      <Select
                        value={selectedCurrency}
                        onChange={(e) => setSelectedCurrency(e.target.value)}
                        sx={{
                          color: '#fff',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                          '& .MuiSvgIcon-root': { color: '#fff' },
                        }}
                      >
                        {CURRENCIES.map((curr) => (
                          <MenuItem key={curr.code} value={curr.code}>
                            {curr.code}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    <ToggleButtonGroup
                      value={billingCycle}
                      exclusive
                      onChange={(e, v) => v && setBillingCycle(v)}
                      size="small"
                      sx={{
                        '& .MuiToggleButton-root': {
                          color: COLORS.text.tertiary,
                          borderColor: COLORS.border.main,
                          '&.Mui-selected': {
                            background: COLORS.primary.main,
                            color: '#fff',
                          },
                        },
                      }}
                    >
                      <ToggleButton value="monthly">Monthly</ToggleButton>
                      <ToggleButton value="annual">
                        Annual <Chip label="Save 17%" size="small" sx={{ ml: 1, background: COLORS.success.main, color: '#fff', height: 20 }} />
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Stack>

                  <SecondaryButton startIcon={<Add />}>
                    New Plan
                  </SecondaryButton>
                </Stack>

                {/* Plan Cards */}
                <Grid container spacing={3}>
                  {SUBSCRIPTION_PLANS.map((plan, i) => (
                    <Grid item xs={12} md={4} key={plan.id}>
                      <PlanCard 
                        featured={plan.featured}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        {plan.featured && (
                          <Chip
                            icon={<Star />}
                            label="Most Popular"
                            sx={{
                              position: 'absolute',
                              top: 16,
                              right: 16,
                              background: GRADIENTS.gold,
                              color: '#fff',
                              fontWeight: 700,
                            }}
                          />
                        )}

                        <Stack spacing={3}>
                          {/* Plan Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: alpha(plan.color, 0.15), color: plan.color }}>
                              {plan.icon}
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                {plan.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {plan.description}
                              </Typography>
                            </Box>
                          </Stack>

                          {/* Pricing */}
                          <Box>
                            <Stack direction="row" alignItems="baseline" spacing={0.5}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '3rem' }}>
                                {formatCurrency(getPrice(plan))}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary }}>
                                /month
                              </Typography>
                            </Stack>
                            {billingCycle === 'annual' && plan.annualDiscount > 0 && (
                              <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                                Save {plan.annualDiscount}% with annual billing
                              </Typography>
                            )}
                            {plan.trialDays > 0 && (
                              <Chip
                                label={`${plan.trialDays}-day free trial`}
                                size="small"
                                sx={{ mt: 1, background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                            )}
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Features */}
                          <Stack spacing={1.5}>
                            {plan.features.map((feature, idx) => (
                              <Stack key={idx} direction="row" spacing={1.5} alignItems="center">
                                {feature.included ? (
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 20 }} />
                                ) : (
                                  <Cancel sx={{ color: COLORS.text.tertiary, fontSize: 20 }} />
                                )}
                                <Typography sx={{ 
                                  color: feature.included ? '#fff' : COLORS.text.tertiary, 
                                  fontSize: '0.875rem',
                                  textDecoration: feature.included ? 'none' : 'line-through',
                                }}>
                                  {feature.name}
                                </Typography>
                              </Stack>
                            ))}
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Limits */}
                          <Stack spacing={1}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, fontWeight: 600 }}>
                              PLAN LIMITS
                            </Typography>
                            {Object.entries(plan.limits).map(([key, value]) => (
                              <Stack key={key} direction="row" justifyContent="space-between">
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                                  {key}:
                                </Typography>
                                <Typography sx={{ color: '#fff', fontSize: '0.875rem', fontWeight: 600 }}>
                                  {value}
                                </Typography>
                              </Stack>
                            ))}
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Stats */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Subscribers
                                </Typography>
                                <Typography sx={{ color: plan.color, fontWeight: 700 }}>
                                  {plan.currentSubscribers.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Monthly Revenue
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {formatCurrency(plan.monthlyRevenue)}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Edit />}
                              onClick={() => handleEditPlan(plan)}
                              sx={{
                                color: plan.color,
                                borderColor: plan.color,
                                '&:hover': { borderColor: plan.color, background: alpha(plan.color, 0.1) },
                              }}
                            >
                              Edit Plan
                            </Button>
                            <Tooltip title="Delete Plan">
                              <IconButton sx={{ color: COLORS.error.main }}>
                                <Delete />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      </PlanCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Add-ons Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Available Add-ons
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    New Add-on
                  </SecondaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {ADD_ONS.map((addon, i) => (
                    <Grid item xs={12} md={6} key={addon.id}>
                      <FeatureCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {addon.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {addon.description}
                              </Typography>
                            </Box>
                            <Chip
                              label={addon.category}
                              size="small"
                              sx={{
                                background: COLORS.primary.bg,
                                color: COLORS.primary.main,
                                textTransform: 'capitalize',
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box>
                              <Stack direction="row" alignItems="baseline" spacing={0.5}>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                                  {formatCurrency(addon.price)}
                                </Typography>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {addon.unit}
                                </Typography>
                              </Stack>
                            </Box>
                            <Stack direction="row" spacing={1}>
                              <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                <Edit sx={{ fontSize: 18 }} />
                              </IconButton>
                              <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                <Delete sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Stack>
                          </Stack>
                        </Stack>
                      </FeatureCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Plan Comparison Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Plan Comparison Matrix
                </Typography>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feature</TableCell>
                        {SUBSCRIPTION_PLANS.map((plan) => (
                          <TableCell key={plan.id} sx={{ color: '#fff', fontWeight: 700, textAlign: 'center' }}>
                            {plan.name}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {/* Pricing Row */}
                      <TableRow>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>Monthly Price</TableCell>
                        {SUBSCRIPTION_PLANS.map((plan) => (
                          <TableCell key={plan.id} sx={{ textAlign: 'center' }}>
                            <Typography sx={{ color: plan.color, fontWeight: 700, fontSize: '1.2rem' }}>
                              {formatCurrency(plan.monthlyPrice)}
                            </Typography>
                          </TableCell>
                        ))}
                      </TableRow>

                      {/* Features */}
                      {SUBSCRIPTION_PLANS[0].features.map((_, idx) => (
                        <TableRow key={idx}>
                          <TableCell sx={{ color: '#fff' }}>
                            {SUBSCRIPTION_PLANS[0].features[idx].name}
                          </TableCell>
                          {SUBSCRIPTION_PLANS.map((plan) => (
                            <TableCell key={plan.id} sx={{ textAlign: 'center' }}>
                              {plan.features[idx].included ? (
                                <CheckCircle sx={{ color: COLORS.success.main }} />
                              ) : (
                                <Cancel sx={{ color: COLORS.text.tertiary }} />
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Settings Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Pricing Settings
                </Typography>

                <Grid container spacing={3}>
                  {/* Currency Settings */}
                  <Grid item xs={12} md={6}>
                    <FeatureCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Currency Settings
                      </Typography>
                      <Stack spacing={2}>
                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Base Currency</InputLabel>
                          <Select
                            defaultValue="USD"
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            {CURRENCIES.map((curr) => (
                              <MenuItem key={curr.code} value={curr.code}>
                                {curr.symbol} {curr.name} ({curr.code})
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Enable Multi-Currency</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Auto-convert Prices</Typography>}
                        />
                      </Stack>
                    </FeatureCard>
                  </Grid>

                  {/* Trial Settings */}
                  <Grid item xs={12} md={6}>
                    <FeatureCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Trial Period Settings
                      </Typography>
                      <Stack spacing={2}>
                        <TextField
                          label="Default Trial Days"
                          type="number"
                          defaultValue={14}
                          fullWidth
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Require Credit Card for Trial</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Auto-charge After Trial</Typography>}
                        />
                      </Stack>
                    </FeatureCard>
                  </Grid>

                  {/* Billing Settings */}
                  <Grid item xs={12} md={6}>
                    <FeatureCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Billing Settings
                      </Typography>
                      <Stack spacing={2}>
                        <TextField
                          label="Annual Discount (%)"
                          type="number"
                          defaultValue={17}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">%</InputAdornment>,
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Prorate on Plan Changes</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Send Payment Reminders</Typography>}
                        />
                      </Stack>
                    </FeatureCard>
                  </Grid>

                  {/* Plan Migration */}
                  <Grid item xs={12} md={6}>
                    <FeatureCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Plan Migration Rules
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Allow Downgrades</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Immediate Upgrades</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked={false}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Require Approval for Enterprise</Typography>}
                        />
                      </Stack>
                    </FeatureCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Plan Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          {selectedPlan && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Plan: {selectedPlan.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Monthly Price"
                        type="number"
                        defaultValue={selectedPlan.monthlyPrice}
                        fullWidth
                        InputProps={{
                          startAdornment: <InputAdornment position="start">$</InputAdornment>,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="Annual Price"
                        type="number"
                        defaultValue={selectedPlan.annualPrice}
                        fullWidth
                        InputProps={{
                          startAdornment: <InputAdornment position="start">$</InputAdornment>,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    label="Plan Name"
                    defaultValue={selectedPlan.name}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Description"
                    defaultValue={selectedPlan.description}
                    multiline
                    rows={3}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Trial Days"
                        type="number"
                        defaultValue={selectedPlan.trialDays}
                        fullWidth
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="Max Interviews"
                        type="number"
                        defaultValue={selectedPlan.maxInterviews}
                        fullWidth
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                  </Grid>

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedPlan.featured}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Featured Plan</Typography>}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setEditDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Plan updated successfully', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default BasePricing;