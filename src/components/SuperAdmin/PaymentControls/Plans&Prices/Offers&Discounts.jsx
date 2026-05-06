/**
 * ============================================================
 * 🎁 OFFERS & DISCOUNTS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive discount management with:
 * - Promotional offers
 * - Discount codes/coupons
 * - Usage tracking
 * - Campaign management
 * - Redemption analytics
 * - Bulk code generation
 * - Expiration management
 * - Target audience
 * - Performance metrics
 * - A/B testing
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TextField, InputAdornment, Switch, FormControlLabel, Dialog,
  DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemIcon, ListItemText, Checkbox, Radio, RadioGroup, FormLabel,
  Stepper, Step, StepLabel, Badge,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  LocalOffer, Add, Edit, Delete, ContentCopy, CheckCircle, Cancel,
  TrendingUp, TrendingDown, Percent, AttachMoney, People, Timeline,
  CalendarToday, Visibility, VisibilityOff, Code, Campaign, Settings,
  Refresh, CloudDownload, Search, FilterList, Star, EmojiEvents,
  CardGiftcard, Redeem, Schedule, Info, Warning, Error as ErrorIcon,
  MonetizationOn, Assessment, BarChart, PieChart, ShowChart, Psychology,
  Group, Business, Public, LocationOn, DateRange, AccessTime,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;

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
  warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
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
    background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: color,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
  },
}));

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const OfferCard = styled(Paper)(({ featured }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: featured ? `2px solid ${COLORS.warning.main}` : `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(COLORS.primary.main, 0.2)}`,
  },
}));

const DiscountRow = styled(TableRow)({
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: COLORS.background.secondary,
  },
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

// Mock Discount Data
const DISCOUNT_METRICS = {
  activeOffers: { value: 12, change: 15.4, trend: 'up' },
  totalRedemptions: { value: 2847, change: 28.5, trend: 'up' },
  discountRevenue: { value: 3456780, change: -12.3, trend: 'down' },
  conversionRate: { value: 18.7, change: 5.2, trend: 'up' },
};

const DISCOUNT_OFFERS = [
  {
    id: 'offer-001',
    code: 'NEWYEAR2025',
    name: 'New Year Special',
    description: 'Celebrate 2025 with 30% off all plans',
    type: 'percentage',
    value: 30,
    status: 'active',
    featured: true,
    startDate: '2025-01-01T00:00:00',
    endDate: '2025-01-31T23:59:59',
    usageLimit: 1000,
    usageCount: 456,
    redemptions: 456,
    revenue: 2345678,
    applicablePlans: ['All Plans'],
    targetAudience: 'All Users',
    createdBy: 'Admin: Sarah Johnson',
    createdAt: '2024-12-20T10:30:00',
  },
  {
    id: 'offer-002',
    code: 'SAVE50',
    name: '₹50K Off Enterprise',
    description: 'Massive savings on Enterprise Pro plan',
    type: 'fixed',
    value: 50000,
    status: 'active',
    featured: false,
    startDate: '2024-12-15T00:00:00',
    endDate: '2025-03-31T23:59:59',
    usageLimit: 50,
    usageCount: 23,
    redemptions: 23,
    revenue: 1150000,
    applicablePlans: ['Enterprise Pro'],
    targetAudience: 'New Customers',
    createdBy: 'Admin: Mike Chen',
    createdAt: '2024-12-15T14:20:00',
  },
  {
    id: 'offer-003',
    code: 'FIRST20',
    name: 'First-Time Customer',
    description: '20% off for new customers',
    type: 'percentage',
    value: 20,
    status: 'active',
    featured: false,
    startDate: '2024-11-01T00:00:00',
    endDate: '2025-12-31T23:59:59',
    usageLimit: -1, // unlimited
    usageCount: 1234,
    redemptions: 1234,
    revenue: 4567890,
    applicablePlans: ['Standard', 'Business'],
    targetAudience: 'New Customers',
    createdBy: 'Admin: Sarah Johnson',
    createdAt: '2024-11-01T09:00:00',
  },
  {
    id: 'offer-004',
    code: 'UPGRADE15',
    name: 'Upgrade Incentive',
    description: '15% off when upgrading plans',
    type: 'percentage',
    value: 15,
    status: 'active',
    featured: false,
    startDate: '2024-12-01T00:00:00',
    endDate: '2025-02-28T23:59:59',
    usageLimit: 500,
    usageCount: 189,
    redemptions: 189,
    revenue: 945000,
    applicablePlans: ['Premium Plus', 'Enterprise Pro'],
    targetAudience: 'Existing Customers',
    createdBy: 'Admin: Mike Chen',
    createdAt: '2024-12-01T11:15:00',
  },
  {
    id: 'offer-005',
    code: 'SUMMER2024',
    name: 'Summer Sale',
    description: 'Hot summer deals',
    type: 'percentage',
    value: 25,
    status: 'expired',
    featured: false,
    startDate: '2024-06-01T00:00:00',
    endDate: '2024-08-31T23:59:59',
    usageLimit: 2000,
    usageCount: 1876,
    redemptions: 1876,
    revenue: 8765432,
    applicablePlans: ['All Plans'],
    targetAudience: 'All Users',
    createdBy: 'Admin: Sarah Johnson',
    createdAt: '2024-05-25T16:45:00',
  },
  {
    id: 'offer-006',
    code: 'PARTNER50',
    name: 'Partner Exclusive',
    description: 'Special discount for partners',
    type: 'percentage',
    value: 50,
    status: 'paused',
    featured: false,
    startDate: '2024-10-01T00:00:00',
    endDate: '2025-12-31T23:59:59',
    usageLimit: 100,
    usageCount: 45,
    redemptions: 45,
    revenue: 1125000,
    applicablePlans: ['All Plans'],
    targetAudience: 'Partners',
    createdBy: 'Admin: Mike Chen',
    createdAt: '2024-09-28T13:30:00',
  },
];

const REDEMPTION_TIMELINE = [
  { date: '2024-12-23', redemptions: 234, revenue: 456789 },
  { date: '2024-12-24', redemptions: 189, revenue: 378234 },
  { date: '2024-12-25', redemptions: 156, revenue: 312456 },
  { date: '2024-12-26', redemptions: 267, revenue: 534567 },
  { date: '2024-12-27', redemptions: 298, revenue: 596234 },
  { date: '2024-12-28', redemptions: 312, revenue: 624567 },
  { date: '2024-12-29', redemptions: 345, revenue: 690123 },
];

const TOP_PERFORMING_OFFERS = [
  { code: 'FIRST20', redemptions: 1234, revenue: 4567890, conversionRate: 24.5 },
  { code: 'SUMMER2024', redemptions: 1876, revenue: 8765432, conversionRate: 22.8 },
  { code: 'NEWYEAR2025', redemptions: 456, revenue: 2345678, conversionRate: 19.3 },
  { code: 'UPGRADE15', redemptions: 189, revenue: 945000, conversionRate: 18.7 },
  { code: 'PARTNER50', redemptions: 45, revenue: 1125000, conversionRate: 15.2 },
];

const OFFER_CATEGORIES = [
  { id: 'seasonal', name: 'Seasonal', icon: <CalendarToday />, count: 4 },
  { id: 'welcome', name: 'Welcome', icon: <CardGiftcard />, count: 3 },
  { id: 'loyalty', name: 'Loyalty', icon: <EmojiEvents />, count: 2 },
  { id: 'partner', name: 'Partner', icon: <Business />, count: 2 },
  { id: 'limited', name: 'Limited Time', icon: <AccessTime />, count: 5 },
];

// Main Component
const OffersDiscounts = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Form state
  const [offerForm, setOfferForm] = useState({
    code: '',
    name: '',
    description: '',
    type: 'percentage',
    value: '',
    startDate: '',
    endDate: '',
    usageLimit: '',
    applicablePlans: [],
    targetAudience: 'all',
  });

  const filteredOffers = useMemo(() => {
    return DISCOUNT_OFFERS.filter(offer => {
      const matchesSearch = 
        offer.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        offer.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || offer.status === statusFilter;
      const matchesType = typeFilter === 'all' || offer.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [searchQuery, statusFilter, typeFilter]);

  const handleCreateOffer = () => {
    setOfferForm({
      code: '',
      name: '',
      description: '',
      type: 'percentage',
      value: '',
      startDate: '',
      endDate: '',
      usageLimit: '',
      applicablePlans: [],
      targetAudience: 'all',
    });
    setActiveStep(0);
    setCreateDialogOpen(true);
  };

  const handleSaveOffer = () => {
    setSnackbar({ open: true, message: 'Offer created successfully', severity: 'success' });
    setCreateDialogOpen(false);
  };

  const handleViewDetails = (offer) => {
    setSelectedOffer(offer);
    setDetailsDialogOpen(true);
  };

  const handleToggleStatus = (offer) => {
    const newStatus = offer.status === 'active' ? 'paused' : 'active';
    setSnackbar({ open: true, message: `Offer ${newStatus}`, severity: 'success' });
  };

  const handleDeleteOffer = (offer) => {
    setSnackbar({ open: true, message: `Offer "${offer.code}" deleted`, severity: 'success' });
  };

  const handleCloneOffer = (offer) => {
    setSnackbar({ open: true, message: `Offer "${offer.code}" cloned`, severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting offers data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Offers data refreshed', severity: 'success' });
  };

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const steps = ['Basic Info', 'Discount Details', 'Restrictions', 'Review'];

  const getStatusColor = (status) => {
    if (status === 'active') return COLORS.success.main;
    if (status === 'paused') return COLORS.warning.main;
    if (status === 'expired') return COLORS.error.main;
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.warning }}>
                  <LocalOffer sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Offers & Discounts
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Create and manage promotional offers and discount codes
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />} onClick={handleCreateOffer}>
                  Create Offer
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Active Offers', 
              data: DISCOUNT_METRICS.activeOffers, 
              icon: <LocalOffer />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Total Redemptions', 
              data: DISCOUNT_METRICS.totalRedemptions, 
              icon: <Redeem />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Discount Revenue', 
              data: DISCOUNT_METRICS.discountRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.warning.main,
              format: 'currency',
            },
            { 
              label: 'Conversion Rate', 
              data: DISCOUNT_METRICS.conversionRate, 
              icon: <Assessment />, 
              color: COLORS.info.main,
              format: 'percentage',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <Chip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                    size="small"
                    sx={{ 
                      background: metric.data.trend === 'up' ? COLORS.success.bg : COLORS.error.bg,
                      color: metric.data.trend === 'up' ? COLORS.success.main : COLORS.error.main,
                      fontWeight: 700,
                    }}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` :
                   metric.format === 'percentage' ? `${metric.data.value}%` :
                   metric.data.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {metric.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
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
            <Tab label="All Offers" />
            <Tab label="Active" />
            <Tab label="Performance" />
          </Tabs>

          {/* All Offers / Active Tab */}
          {(activeTab === 0 || activeTab === 1) && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by code or name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search sx={{ color: COLORS.text.tertiary }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      sx={{
                        color: '#fff',
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="all">All Status</MenuItem>
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="paused">Paused</MenuItem>
                      <MenuItem value="expired">Expired</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      sx={{
                        color: '#fff',
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="all">All Types</MenuItem>
                      <MenuItem value="percentage">Percentage</MenuItem>
                      <MenuItem value="fixed">Fixed Amount</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport} fullWidth sx={{ height: '40px' }}>
                    Export
                  </PrimaryButton>
                </Grid>
              </Grid>

              {/* Offers Table */}
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox sx={{ color: COLORS.text.tertiary }} />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Code</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Discount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Usage</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Valid Period</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue Impact</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredOffers
                      .filter(offer => activeTab === 0 ? true : offer.status === 'active')
                      .map((offer, i) => (
                        <DiscountRow key={offer.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                          <TableCell padding="checkbox">
                            <Checkbox sx={{ color: COLORS.text.tertiary }} />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              {offer.featured && (
                                <Star sx={{ fontSize: 18, color: COLORS.warning.main }} />
                              )}
                              <Box>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontFamily: 'monospace' }}>
                                  {offer.code}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {offer.name}
                                </Typography>
                              </Box>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              icon={offer.type === 'percentage' ? <Percent sx={{ fontSize: 16 }} /> : <AttachMoney sx={{ fontSize: 16 }} />}
                              label={offer.type === 'percentage' ? `${offer.value}% OFF` : `₹${(offer.value / 1000).toFixed(0)}K OFF`}
                              sx={{ 
                                background: offer.type === 'percentage' ? COLORS.primary.bg : COLORS.success.bg,
                                color: offer.type === 'percentage' ? COLORS.primary.main : COLORS.success.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip 
                                label={offer.status}
                                size="small"
                                sx={{ 
                                  background: alpha(getStatusColor(offer.status), 0.15),
                                  color: getStatusColor(offer.status),
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                              {offer.status !== 'expired' && (
                                <Switch 
                                  checked={offer.status === 'active'}
                                  onChange={() => handleToggleStatus(offer)}
                                  size="small"
                                  sx={{
                                    '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: COLORS.success.main },
                                  }}
                                />
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {offer.usageCount}/{offer.usageLimit === -1 ? '∞' : offer.usageLimit}
                              </Typography>
                              <LinearProgress 
                                variant="determinate" 
                                value={offer.usageLimit === -1 ? 0 : (offer.usageCount / offer.usageLimit) * 100}
                                sx={{ 
                                  height: 6, 
                                  borderRadius: RADIUS.xs,
                                  mt: 0.5,
                                  background: COLORS.background.secondary,
                                  '& .MuiLinearProgress-bar': { 
                                    background: (offer.usageCount / offer.usageLimit) * 100 > 80 ? COLORS.error.main : COLORS.success.main 
                                  },
                                }}
                              />
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Box>
                              <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                                {new Date(offer.startDate).toLocaleDateString()}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                to {new Date(offer.endDate).toLocaleDateString()}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              ₹{(offer.revenue / 1000000).toFixed(2)}M
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {offer.redemptions} redemptions
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="View Details">
                                <IconButton 
                                  size="small"
                                  onClick={() => handleViewDetails(offer)}
                                  sx={{ color: COLORS.primary.main }}
                                >
                                  <Visibility sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Clone">
                                <IconButton 
                                  size="small"
                                  onClick={() => handleCloneOffer(offer)}
                                  sx={{ color: COLORS.info.main }}
                                >
                                  <ContentCopy sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton 
                                  size="small"
                                  onClick={() => handleDeleteOffer(offer)}
                                  sx={{ color: COLORS.error.main }}
                                >
                                  <Delete sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </DiscountRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Performance Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Top Performing Offers */}
                <Grid item xs={12} md={6}>
                  <GlassCard sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Top Performing Offers
                    </Typography>
                    <Stack spacing={2}>
                      {TOP_PERFORMING_OFFERS.map((offer, i) => (
                        <Paper 
                          key={i}
                          sx={{ 
                            p: 2, 
                            background: COLORS.background.secondary, 
                            border: `1px solid ${COLORS.border.main}`,
                            borderRadius: RADIUS.lg,
                          }}
                        >
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar sx={{ 
                                width: 40, 
                                height: 40, 
                                background: i === 0 ? GRADIENTS.gold : alpha(COLORS.primary.main, 0.15), 
                                color: i === 0 ? '#fff' : COLORS.primary.main,
                                fontWeight: 700,
                              }}>
                                {i + 1}
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontFamily: 'monospace' }}>
                                  {offer.code}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {offer.redemptions} redemptions • {offer.conversionRate}% conversion
                                </Typography>
                              </Box>
                            </Stack>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              ₹{(offer.revenue / 1000000).toFixed(1)}M
                            </Typography>
                          </Stack>
                        </Paper>
                      ))}
                    </Stack>
                  </GlassCard>
                </Grid>

                {/* Redemption Timeline */}
                <Grid item xs={12} md={6}>
                  <GlassCard sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      7-Day Redemption Timeline
                    </Typography>
                    <Stack spacing={1.5}>
                      {REDEMPTION_TIMELINE.map((day, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Typography variant="caption" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                                {day.redemptions} redemptions
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                ₹{(day.revenue / 1000).toFixed(0)}K
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={(day.redemptions / 400) * 100}
                            sx={{ 
                              height: 24, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { background: GRADIENTS.primary },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </GlassCard>
                </Grid>

                {/* Offer Categories */}
                <Grid item xs={12}>
                  <GlassCard sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Offer Categories
                    </Typography>
                    <Grid container spacing={2}>
                      {OFFER_CATEGORIES.map((category, i) => (
                        <Grid item xs={6} md={2.4} key={i}>
                          <Paper 
                            sx={{ 
                              p: 3, 
                              background: COLORS.background.secondary, 
                              border: `1px solid ${COLORS.border.main}`,
                              borderRadius: RADIUS.lg,
                              textAlign: 'center',
                              cursor: 'pointer',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                borderColor: COLORS.primary.main,
                              },
                            }}
                          >
                            <Avatar sx={{ 
                              width: 56, 
                              height: 56, 
                              background: alpha(COLORS.primary.main, 0.15), 
                              color: COLORS.primary.main,
                              margin: '0 auto',
                              mb: 2,
                            }}>
                              {category.icon}
                            </Avatar>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                              {category.name}
                            </Typography>
                            <Chip 
                              label={`${category.count} offers`}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                            />
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </GlassCard>
                </Grid>
              </Grid>
            </Box>
          )}
        </GlassCard>

        {/* Create Offer Dialog */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
            Create New Offer
          </DialogTitle>
          <DialogContent sx={{ mt: 3 }}>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    sx={{
                      '& .MuiStepLabel-label': { color: COLORS.text.tertiary },
                      '& .MuiStepLabel-label.Mui-active': { color: COLORS.primary.main },
                      '& .MuiStepLabel-label.Mui-completed': { color: COLORS.success.main },
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* Step 1: Basic Info */}
            {activeStep === 0 && (
              <Stack spacing={3}>
                <TextField
                  label="Offer Code"
                  value={offerForm.code}
                  onChange={(e) => setOfferForm({...offerForm, code: e.target.value.toUpperCase()})}
                  placeholder="e.g., SAVE20"
                  fullWidth
                  helperText="Use uppercase letters and numbers"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />
                <TextField
                  label="Offer Name"
                  value={offerForm.name}
                  onChange={(e) => setOfferForm({...offerForm, name: e.target.value})}
                  placeholder="e.g., Spring Sale 2025"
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
                  value={offerForm.description}
                  onChange={(e) => setOfferForm({...offerForm, description: e.target.value})}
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
              </Stack>
            )}

            {/* Step 2: Discount Details */}
            {activeStep === 1 && (
              <Stack spacing={3}>
                <FormControl fullWidth>
                  <FormLabel sx={{ color: COLORS.text.tertiary, mb: 1 }}>Discount Type</FormLabel>
                  <RadioGroup
                    value={offerForm.type}
                    onChange={(e) => setOfferForm({...offerForm, type: e.target.value})}
                  >
                    <FormControlLabel 
                      value="percentage" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="Percentage Discount"
                      sx={{ color: '#fff' }}
                    />
                    <FormControlLabel 
                      value="fixed" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="Fixed Amount Discount"
                      sx={{ color: '#fff' }}
                    />
                  </RadioGroup>
                </FormControl>
                <TextField
                  label={offerForm.type === 'percentage' ? 'Discount Percentage (%)' : 'Discount Amount (₹)'}
                  type="number"
                  value={offerForm.value}
                  onChange={(e) => setOfferForm({...offerForm, value: e.target.value})}
                  fullWidth
                  InputProps={{
                    startAdornment: <InputAdornment position="start">{offerForm.type === 'percentage' ? '%' : '₹'}</InputAdornment>,
                  }}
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
                      label="Start Date"
                      type="date"
                      value={offerForm.startDate}
                      onChange={(e) => setOfferForm({...offerForm, startDate: e.target.value})}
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
                      value={offerForm.endDate}
                      onChange={(e) => setOfferForm({...offerForm, endDate: e.target.value})}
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
              </Stack>
            )}

            {/* Step 3: Restrictions */}
            {activeStep === 2 && (
              <Stack spacing={3}>
                <TextField
                  label="Usage Limit"
                  type="number"
                  value={offerForm.usageLimit}
                  onChange={(e) => setOfferForm({...offerForm, usageLimit: e.target.value})}
                  fullWidth
                  helperText="Leave empty or use -1 for unlimited"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />
                <FormControl fullWidth>
                  <FormLabel sx={{ color: COLORS.text.tertiary, mb: 1 }}>Applicable Plans</FormLabel>
                  <Stack spacing={1}>
                    {['Standard', 'Business', 'Premium Plus', 'Enterprise Pro'].map((plan) => (
                      <FormControlLabel
                        key={plan}
                        control={<Checkbox sx={{ color: COLORS.primary.main }} />}
                        label={plan}
                        sx={{ color: '#fff' }}
                      />
                    ))}
                  </Stack>
                </FormControl>
                <FormControl fullWidth>
                  <FormLabel sx={{ color: COLORS.text.tertiary, mb: 1 }}>Target Audience</FormLabel>
                  <RadioGroup
                    value={offerForm.targetAudience}
                    onChange={(e) => setOfferForm({...offerForm, targetAudience: e.target.value})}
                  >
                    <FormControlLabel 
                      value="all" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="All Users"
                      sx={{ color: '#fff' }}
                    />
                    <FormControlLabel 
                      value="new" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="New Customers Only"
                      sx={{ color: '#fff' }}
                    />
                    <FormControlLabel 
                      value="existing" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="Existing Customers Only"
                      sx={{ color: '#fff' }}
                    />
                  </RadioGroup>
                </FormControl>
              </Stack>
            )}

            {/* Step 4: Review */}
            {activeStep === 3 && (
              <Stack spacing={3}>
                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Review your offer</AlertTitle>
                  Please verify all details before creating the offer
                </Alert>
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Code
                      </Typography>
                      <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontFamily: 'monospace' }}>
                        {offerForm.code || 'Not set'}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Discount
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        {offerForm.type === 'percentage' ? `${offerForm.value}% OFF` : `₹${offerForm.value} OFF`}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Name
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {offerForm.name || 'Not set'}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Valid Period
                      </Typography>
                      <Typography sx={{ color: '#fff' }}>
                        {offerForm.startDate || 'Not set'} to {offerForm.endDate || 'Not set'}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
            <SecondaryButton onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            {activeStep > 0 && (
              <SecondaryButton onClick={handleBack}>
                Back
              </SecondaryButton>
            )}
            {activeStep < steps.length - 1 ? (
              <PrimaryButton onClick={handleNext}>
                Next
              </PrimaryButton>
            ) : (
              <PrimaryButton onClick={handleSaveOffer}>
                Create Offer
              </PrimaryButton>
            )}
          </DialogActions>
        </Dialog>

        {/* Offer Details Dialog */}
        <Dialog
          open={detailsDialogOpen}
          onClose={() => setDetailsDialogOpen(false)}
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
          {selectedOffer && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      {selectedOffer.code}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {selectedOffer.name}
                    </Typography>
                  </Box>
                  <Chip 
                    label={selectedOffer.status}
                    sx={{ 
                      background: alpha(getStatusColor(selectedOffer.status), 0.15),
                      color: getStatusColor(selectedOffer.status),
                      textTransform: 'capitalize',
                      fontWeight: 700,
                    }}
                  />
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Discount Details
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Type
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600, textTransform: 'capitalize' }}>
                          {selectedOffer.type}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Value
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          {selectedOffer.type === 'percentage' ? `${selectedOffer.value}% OFF` : `₹${(selectedOffer.value / 1000).toFixed(0)}K OFF`}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Description
                        </Typography>
                        <Typography sx={{ color: '#fff' }}>
                          {selectedOffer.description}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Performance Metrics
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Redemptions
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          {selectedOffer.redemptions}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Revenue Impact
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          ₹{(selectedOffer.revenue / 1000000).toFixed(1)}M
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Usage Rate
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          {selectedOffer.usageLimit === -1 ? 'N/A' : `${((selectedOffer.usageCount / selectedOffer.usageLimit) * 100).toFixed(0)}%`}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Restrictions
                    </Typography>
                    <Stack spacing={1.5}>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Applicable Plans
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                          {selectedOffer.applicablePlans.map((plan, i) => (
                            <Chip 
                              key={i}
                              label={plan}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                            />
                          ))}
                        </Stack>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Target Audience
                        </Typography>
                        <Chip 
                          label={selectedOffer.targetAudience}
                          size="small"
                          sx={{ background: COLORS.info.bg, color: COLORS.info.main, mt: 0.5 }}
                        />
                      </Box>
                    </Stack>
                  </Paper>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
                <PrimaryButton startIcon={<Edit />}>
                  Edit Offer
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

export default OffersDiscounts;