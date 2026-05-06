/**
 * ============================================================
 * 📊 VOLUME DISCOUNTS - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive volume discount management with:
 * - Tiered discount structure
 * - Quantity-based pricing
 * - User seat discounts
 * - Interview volume discounts
 * - Custom discount rules
 * - Promotional discount campaigns
 * - Discount approval workflow
 * - Usage threshold management
 * - Discount analytics
 * - Revenue impact analysis
 * - Competitor comparison
 * - Discount history tracking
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
  InputAdornment, Slider, LinearProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Percent, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, AttachMoney, Groups, Assessment, Event,
  Error as ErrorIcon, Warning, CheckCircle, Info, ShowChart,
  BarChart, PieChart, Timeline, LocalOffer, Campaign,
  ShoppingCart, Receipt, AccountBalance, Calculate,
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

const DiscountCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-2px)',
  },
});

const TierCard = styled(Paper)(({ active }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${active ? COLORS.primary.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
}));

const CampaignCard = styled(Paper)(({ status }) => {
  const getStatusColor = () => {
    if (status === 'active') return COLORS.success.main;
    if (status === 'scheduled') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  return {
    background: COLORS.background.secondary,
    borderRadius: RADIUS.lg,
    padding: '20px',
    border: `2px solid ${getStatusColor()}`,
    transition: 'all 0.3s ease',
  };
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

// Mock Volume Discount Data
const DISCOUNT_TIERS = [
  {
    id: 'tier-1',
    name: 'Starter',
    minQuantity: 1,
    maxQuantity: 10,
    discount: 0,
    description: 'Standard pricing',
    icon: <ShoppingCart />,
    color: COLORS.text.tertiary,
    customers: 8234,
    revenue: 246780,
  },
  {
    id: 'tier-2',
    name: 'Growth',
    minQuantity: 11,
    maxQuantity: 50,
    discount: 10,
    description: '10% off for teams',
    icon: <Groups />,
    color: COLORS.info.main,
    customers: 2567,
    revenue: 318456,
  },
  {
    id: 'tier-3',
    name: 'Business',
    minQuantity: 51,
    maxQuantity: 100,
    discount: 15,
    description: '15% off for departments',
    icon: <Assessment />,
    color: COLORS.success.main,
    customers: 892,
    revenue: 267840,
  },
  {
    id: 'tier-4',
    name: 'Enterprise',
    minQuantity: 101,
    maxQuantity: -1, // Unlimited
    discount: 20,
    description: '20% off for organizations',
    icon: <AccountBalance />,
    color: COLORS.warning.main,
    customers: 234,
    revenue: 467600,
  },
];

const DISCOUNT_TYPES = [
  {
    id: 'user-seats',
    name: 'User Seats',
    type: 'Quantity-based',
    description: 'Discount based on number of user seats',
    status: 'active',
    currentDiscount: '10-20%',
    applicableCustomers: 3693,
    revenueImpact: -89234,
    tiers: 4,
  },
  {
    id: 'interview-volume',
    name: 'Interview Volume',
    type: 'Usage-based',
    description: 'Discount for high interview volumes',
    status: 'active',
    currentDiscount: '5-15%',
    applicableCustomers: 1567,
    revenueImpact: -45678,
    tiers: 3,
  },
  {
    id: 'annual-commitment',
    name: 'Annual Commitment',
    type: 'Contract-based',
    description: 'Discount for annual subscriptions',
    status: 'active',
    currentDiscount: '17%',
    applicableCustomers: 4567,
    revenueImpact: -123456,
    tiers: 1,
  },
  {
    id: 'early-adopter',
    name: 'Early Adopter',
    type: 'Promotional',
    description: 'Limited time discount for new customers',
    status: 'scheduled',
    currentDiscount: '25%',
    applicableCustomers: 0,
    revenueImpact: 0,
    tiers: 1,
  },
];

const ACTIVE_CAMPAIGNS = [
  {
    id: 'campaign-1',
    name: 'Black Friday 2024',
    code: 'BLACKFRIDAY24',
    discount: 30,
    type: 'percentage',
    startDate: '2024-11-29',
    endDate: '2024-12-02',
    status: 'expired',
    usageCount: 892,
    revenue: 267840,
    budget: 300000,
  },
  {
    id: 'campaign-2',
    name: 'New Year Special',
    code: 'NEWYEAR2025',
    discount: 20,
    type: 'percentage',
    startDate: '2025-01-01',
    endDate: '2025-01-31',
    status: 'active',
    usageCount: 234,
    revenue: 89234,
    budget: 200000,
  },
  {
    id: 'campaign-3',
    name: 'Enterprise Bundle',
    code: 'ENTERPRISE500',
    discount: 500,
    type: 'fixed',
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    status: 'active',
    usageCount: 45,
    revenue: 112500,
    budget: 150000,
  },
  {
    id: 'campaign-4',
    name: 'Spring Sale 2025',
    code: 'SPRING2025',
    discount: 15,
    type: 'percentage',
    startDate: '2025-03-01',
    endDate: '2025-03-31',
    status: 'scheduled',
    usageCount: 0,
    revenue: 0,
    budget: 250000,
  },
];

const DISCOUNT_ANALYTICS = {
  totalDiscountsGiven: 258162,
  averageDiscountRate: 12.8,
  revenueImpact: -258162,
  customersWithDiscounts: 11927,
  discountPenetration: 59.6,
  topDiscountType: 'Annual Commitment',
};

const INTERVIEW_VOLUME_TIERS = [
  { min: 0, max: 100, discount: 0, basePrice: 99 },
  { min: 101, max: 500, discount: 5, basePrice: 99 },
  { min: 501, max: 1000, discount: 10, basePrice: 99 },
  { min: 1001, max: -1, discount: 15, basePrice: 99 },
];

// Main Component
const VolumeDiscounts = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [editTierDialogOpen, setEditTierDialogOpen] = useState(false);
  const [campaignDialogOpen, setCampaignDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Volume discounts saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditTier = (tier) => {
    setSelectedTier(tier);
    setEditTierDialogOpen(true);
  };

  const handleEditCampaign = (campaign) => {
    setSelectedCampaign(campaign);
    setCampaignDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting discount data...', severity: 'info' });
  };

  const getStatusColor = (status) => {
    if (status === 'active') return COLORS.success.main;
    if (status === 'scheduled') return COLORS.info.main;
    return COLORS.text.tertiary;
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
                  <Percent sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Volume Discounts
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage tiered pricing and discount strategies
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

        {/* Analytics Overview */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={2}>
            <DiscountCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Discounts
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${DISCOUNT_ANALYTICS.totalDiscountsGiven.toLocaleString()}
                </Typography>
              </Stack>
            </DiscountCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <DiscountCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Discount
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {DISCOUNT_ANALYTICS.averageDiscountRate}%
                </Typography>
              </Stack>
            </DiscountCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <DiscountCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Customers
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {DISCOUNT_ANALYTICS.customersWithDiscounts.toLocaleString()}
                </Typography>
              </Stack>
            </DiscountCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <DiscountCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Penetration
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {DISCOUNT_ANALYTICS.discountPenetration}%
                </Typography>
              </Stack>
            </DiscountCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <DiscountCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Revenue Impact
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${Math.abs(DISCOUNT_ANALYTICS.revenueImpact).toLocaleString()}
                </Typography>
              </Stack>
            </DiscountCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <DiscountCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Top Type
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.9rem' }}>
                  {DISCOUNT_ANALYTICS.topDiscountType}
                </Typography>
              </Stack>
            </DiscountCard>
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
            <Tab label="Discount Tiers" />
            <Tab label="Discount Types" />
            <Tab label="Active Campaigns" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Discount Tiers Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Volume Discount Tiers
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    Add Tier
                  </SecondaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Tiered Pricing Structure</AlertTitle>
                  Discounts are automatically applied based on quantity thresholds. Higher volumes unlock better rates.
                </Alert>

                <Grid container spacing={3}>
                  {DISCOUNT_TIERS.map((tier, i) => (
                    <Grid item xs={12} md={6} key={tier.id}>
                      <TierCard 
                        active={false}
                        onClick={() => handleEditTier(tier)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: alpha(tier.color, 0.15), color: tier.color }}>
                              {tier.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {tier.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {tier.description}
                              </Typography>
                            </Box>
                            <Chip
                              label={`${tier.discount}% OFF`}
                              sx={{
                                background: tier.discount > 0 ? GRADIENTS.success : COLORS.text.tertiary + '30',
                                color: tier.discount > 0 ? '#fff' : COLORS.text.tertiary,
                                fontWeight: 700,
                                fontSize: '1rem',
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Range */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Quantity Range
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip
                                label={`${tier.minQuantity}+`}
                                size="small"
                                sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}
                              />
                              <Typography sx={{ color: COLORS.text.tertiary }}>to</Typography>
                              <Chip
                                label={tier.maxQuantity === -1 ? 'Unlimited' : tier.maxQuantity}
                                size="small"
                                sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}
                              />
                            </Stack>
                          </Box>

                          {/* Pricing Example */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Pricing Example (Pro Plan @ $99)
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="baseline">
                              <Box>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', textDecoration: 'line-through' }}>
                                  $99
                                </Typography>
                              </Box>
                              <Typography sx={{ color: '#fff', fontSize: '1.5rem', fontWeight: 700 }}>
                                ${(99 * (1 - tier.discount / 100)).toFixed(2)}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                per user/month
                              </Typography>
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Stats */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Customers
                                </Typography>
                                <Typography sx={{ color: tier.color, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {tier.customers.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Revenue
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                  ${tier.revenue.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>
                        </Stack>
                      </TierCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Interview Volume Tiers */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Interview Volume Discounts
                  </Typography>
                  <DiscountCard>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interviews/Month</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Discount</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Base Price</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Discounted Price</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {INTERVIEW_VOLUME_TIERS.map((tier, i) => (
                            <TableRow key={i}>
                              <TableCell sx={{ color: '#fff' }}>
                                {tier.min} - {tier.max === -1 ? 'Unlimited' : tier.max}
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={`${tier.discount}%`}
                                  size="small"
                                  sx={{
                                    background: tier.discount > 0 ? COLORS.success.bg : COLORS.text.tertiary + '30',
                                    color: tier.discount > 0 ? COLORS.success.main : COLORS.text.tertiary,
                                  }}
                                />
                              </TableCell>
                              <TableCell sx={{ color: COLORS.text.tertiary }}>
                                ${tier.basePrice}
                              </TableCell>
                              <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                ${(tier.basePrice * (1 - tier.discount / 100)).toFixed(2)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </DiscountCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Discount Types Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Discount Programs
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    New Discount Type
                  </SecondaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {DISCOUNT_TYPES.map((discountType, i) => (
                    <Grid item xs={12} key={discountType.id}>
                      <DiscountCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={3}>
                            <Stack spacing={1}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                                {discountType.name}
                              </Typography>
                              <Chip
                                label={discountType.type}
                                size="small"
                                sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, width: 'fit-content' }}
                              />
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {discountType.description}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Status
                              </Typography>
                              <Chip
                                label={discountType.status}
                                sx={{
                                  background: alpha(getStatusColor(discountType.status), 0.15),
                                  color: getStatusColor(discountType.status),
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Discount Range
                              </Typography>
                              <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                {discountType.currentDiscount}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Customers
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {discountType.applicableCustomers.toLocaleString()}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Revenue Impact
                              </Typography>
                              <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                ${Math.abs(discountType.revenueImpact).toLocaleString()}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={1}>
                            <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                              <Tooltip title="Edit">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Analytics">
                                <IconButton size="small" sx={{ color: COLORS.info.main }}>
                                  <ShowChart sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Grid>
                        </Grid>
                      </DiscountCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Active Campaigns Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Promotional Campaigns
                  </Typography>
                  <PrimaryButton startIcon={<Add />}>
                    New Campaign
                  </PrimaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {ACTIVE_CAMPAIGNS.map((campaign, i) => (
                    <Grid item xs={12} md={6} key={campaign.id}>
                      <CampaignCard 
                        status={campaign.status}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: COLORS.warning.bg, color: COLORS.warning.main }}>
                              <Campaign />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                                {campaign.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', fontFamily: 'monospace' }}>
                                {campaign.code}
                              </Typography>
                            </Box>
                            <Chip
                              label={campaign.status}
                              sx={{
                                background: alpha(getStatusColor(campaign.status), 0.15),
                                color: getStatusColor(campaign.status),
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Discount Details */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Discount
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {campaign.type === 'percentage' ? `${campaign.discount}%` : `$${campaign.discount}`}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Type
                                </Typography>
                                <Chip
                                  label={campaign.type}
                                  size="small"
                                  sx={{
                                    background: COLORS.info.bg,
                                    color: COLORS.info.main,
                                    textTransform: 'capitalize',
                                  }}
                                />
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* Duration */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Campaign Duration
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Event sx={{ fontSize: 16, color: COLORS.primary.main }} />
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {campaign.startDate} → {campaign.endDate}
                              </Typography>
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Performance */}
                          <Grid container spacing={2}>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Usage
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                  {campaign.usageCount}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Revenue
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  ${campaign.revenue.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Budget
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  ${campaign.budget.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* Budget Progress */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Budget Used
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                                {((campaign.revenue / campaign.budget) * 100).toFixed(1)}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(campaign.revenue / campaign.budget) * 100}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': {
                                  background: (campaign.revenue / campaign.budget) > 0.8 ? COLORS.warning.main : COLORS.success.main,
                                },
                              }}
                            />
                          </Box>

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              size="small"
                              variant="outlined"
                              startIcon={<Edit />}
                              onClick={() => handleEditCampaign(campaign)}
                              sx={{ color: COLORS.primary.main, borderColor: COLORS.primary.main }}
                            >
                              Edit
                            </Button>
                            {campaign.status === 'active' && (
                              <Button
                                size="small"
                                variant="outlined"
                                sx={{ color: COLORS.error.main, borderColor: COLORS.error.main }}
                              >
                                Pause
                              </Button>
                            )}
                          </Stack>
                        </Stack>
                      </CampaignCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Analytics Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Discount Analytics
                </Typography>

                {/* Revenue Impact */}
                <DiscountCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Revenue Impact by Discount Type
                  </Typography>
                  <Grid container spacing={2}>
                    {DISCOUNT_TYPES.map((type, i) => (
                      <Grid item xs={12} md={6} key={type.id}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {type.name}
                            </Typography>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                              -${Math.abs(type.revenueImpact).toLocaleString()}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={(Math.abs(type.revenueImpact) / 258162) * 100}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.error.main },
                            }}
                          />
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </DiscountCard>

                {/* Customer Distribution */}
                <DiscountCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Customer Distribution by Tier
                  </Typography>
                  <Grid container spacing={2}>
                    {DISCOUNT_TIERS.map((tier) => (
                      <Grid item xs={6} md={3} key={tier.id}>
                        <Stack spacing={1} sx={{ textAlign: 'center' }}>
                          <Avatar sx={{ width: 64, height: 64, background: alpha(tier.color, 0.15), color: tier.color, mx: 'auto' }}>
                            {tier.icon}
                          </Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                            {tier.customers.toLocaleString()}
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {tier.name}
                          </Typography>
                          <Chip
                            label={`${((tier.customers / 11927) * 100).toFixed(1)}%`}
                            size="small"
                            sx={{ background: alpha(tier.color, 0.15), color: tier.color, fontWeight: 700 }}
                          />
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </DiscountCard>

                {/* Key Metrics */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <DiscountCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Discount Effectiveness
                      </Typography>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Conversion Rate Lift
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <TrendingUp sx={{ color: COLORS.success.main, fontSize: 20 }} />
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              +23.4%
                            </Typography>
                          </Stack>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Average Deal Size
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <TrendingUp sx={{ color: COLORS.success.main, fontSize: 20 }} />
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              +18.9%
                            </Typography>
                          </Stack>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Customer Lifetime Value
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <TrendingUp sx={{ color: COLORS.success.main, fontSize: 20 }} />
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              +12.3%
                            </Typography>
                          </Stack>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Churn Rate
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <TrendingDown sx={{ color: COLORS.success.main, fontSize: 20 }} />
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              -8.7%
                            </Typography>
                          </Stack>
                        </Stack>
                      </Stack>
                    </DiscountCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <DiscountCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        ROI Analysis
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                            Total Discount Cost
                          </Typography>
                          <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                            $258,162
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                            Additional Revenue Generated
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                            $645,405
                          </Typography>
                        </Box>
                        <Divider sx={{ borderColor: COLORS.border.main }} />
                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                            Net ROI
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '2.5rem' }}>
                            250%
                          </Typography>
                        </Box>
                      </Stack>
                    </DiscountCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Tier Dialog */}
        <Dialog
          open={editTierDialogOpen}
          onClose={() => setEditTierDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          {selectedTier && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Tier: {selectedTier.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Tier Name"
                    defaultValue={selectedTier.name}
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
                        label="Min Quantity"
                        type="number"
                        defaultValue={selectedTier.minQuantity}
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
                        label="Max Quantity"
                        type="number"
                        defaultValue={selectedTier.maxQuantity}
                        fullWidth
                        helperText="-1 for unlimited"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    label="Discount Percentage"
                    type="number"
                    defaultValue={selectedTier.discount}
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

                  <TextField
                    label="Description"
                    defaultValue={selectedTier.description}
                    multiline
                    rows={2}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setEditTierDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setEditTierDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Tier updated successfully', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Edit Campaign Dialog */}
        <Dialog
          open={campaignDialogOpen}
          onClose={() => setCampaignDialogOpen(false)}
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
          {selectedCampaign && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Campaign: {selectedCampaign.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Campaign Name"
                    defaultValue={selectedCampaign.name}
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
                    label="Discount Code"
                    defaultValue={selectedCampaign.code}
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
                        label="Discount Value"
                        type="number"
                        defaultValue={selectedCampaign.discount}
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
                      <FormControl fullWidth>
                        <InputLabel sx={{ color: COLORS.text.tertiary }}>Type</InputLabel>
                        <Select
                          defaultValue={selectedCampaign.type}
                          sx={{
                            color: '#fff',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                            '& .MuiSvgIcon-root': { color: '#fff' },
                          }}
                        >
                          <MenuItem value="percentage">Percentage</MenuItem>
                          <MenuItem value="fixed">Fixed Amount</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Start Date"
                        type="date"
                        defaultValue={selectedCampaign.startDate}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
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
                        label="End Date"
                        type="date"
                        defaultValue={selectedCampaign.endDate}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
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
                    label="Budget"
                    type="number"
                    defaultValue={selectedCampaign.budget}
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
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setCampaignDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setCampaignDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Campaign updated successfully', severity: 'success' });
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

export default VolumeDiscounts;