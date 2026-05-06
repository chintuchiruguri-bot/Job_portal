/**
 * ============================================================
 * ⚙️ GATEWAY CONFIGURATION - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive payment gateway configuration with:
 * - Multi-gateway management
 * - API key configuration
 * - Gateway activation/deactivation
 * - Test mode settings
 * - Currency support
 * - Transaction limits
 * - Fee configuration
 * - Regional settings
 * - Webhook URLs
 * - Security settings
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
  ListItemIcon, ListItemText, Checkbox, Stepper, Step, StepLabel,
  OutlinedInput, InputLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Settings, CheckCircle, Cancel, Warning, Info, Security,
  AttachMoney, CreditCard, AccountBalance, Payment, Paid,
  Visibility, VisibilityOff, Edit, Delete, Add, Save,
  CloudDownload, Refresh, Search, FilterList, VpnKey,
  Public, Language, MonetizationOn, Speed, Assessment,
  BarChart, TrendingUp, TrendingDown, Flag, Link,
  Code, WebhookOutlined, IntegrationInstructions,
  LockOpen, Lock, ContentCopy, ApiOutlined,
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
  stripe: 'linear-gradient(135deg, #635bff 0%, #0a2540 100%)',
  razorpay: 'linear-gradient(135deg, #3395ff 0%, #072654 100%)',
  paytm: 'linear-gradient(135deg, #00baf2 0%, #002e6e 100%)',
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
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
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

const GatewayCard = styled(Paper)(({ gradient = GRADIENTS.primary }) => ({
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
    width: '100%',
    height: '4px',
    background: gradient,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(COLORS.primary.main, 0.2)}`,
  },
}));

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

// Mock Gateway Data
const GATEWAY_METRICS = {
  activeGateways: { value: 5, change: 0, trend: 'stable' },
  totalTransactions: { value: 12450, change: 18.3, trend: 'up' },
  successRate: { value: 97.8, change: 1.2, trend: 'up' },
  avgProcessingTime: { value: 2.3, change: -8.5, trend: 'down' }, // seconds
};

const PAYMENT_GATEWAYS = [
  {
    id: 'stripe',
    name: 'Stripe',
    logo: '💳',
    description: 'Global payment processing platform',
    status: 'active',
    mode: 'live',
    health: 'healthy',
    gradient: GRADIENTS.stripe,
    apiVersion: 'v2023-10-16',
    lastSync: '2024-12-29T14:30:00',
    transactionsToday: 1245,
    successRate: 98.5,
    avgResponseTime: 1.8, // seconds
    supportedCurrencies: ['INR', 'USD', 'EUR', 'GBP'],
    supportedMethods: ['card', 'upi', 'netbanking', 'wallet'],
    features: ['3D Secure', 'Recurring', 'Refunds', 'Disputes'],
    credentials: {
      publishableKey: 'pk_live_51H*********************xyz',
      secretKey: 'sk_live_51H*********************abc',
      webhookSecret: 'whsec_*********************def',
    },
    webhookUrl: 'https://api.yourplatform.com/webhooks/stripe',
    limits: {
      minAmount: 100,
      maxAmount: 10000000,
      dailyLimit: 50000000,
    },
    fees: {
      domestic: 2.9,
      international: 3.9,
      currency: 'percentage',
    },
  },
  {
    id: 'razorpay',
    name: 'Razorpay',
    logo: '⚡',
    description: 'India\'s leading payment gateway',
    status: 'active',
    mode: 'live',
    health: 'healthy',
    gradient: GRADIENTS.razorpay,
    apiVersion: 'v1',
    lastSync: '2024-12-29T14:28:00',
    transactionsToday: 2156,
    successRate: 97.2,
    avgResponseTime: 2.1,
    supportedCurrencies: ['INR'],
    supportedMethods: ['card', 'upi', 'netbanking', 'wallet', 'emi'],
    features: ['Smart Routing', 'Auto Refunds', 'QR Code', 'Subscriptions'],
    credentials: {
      keyId: 'rzp_live_*********************xyz',
      keySecret: 'rzp_secret_*********************abc',
      webhookSecret: 'whsec_*********************def',
    },
    webhookUrl: 'https://api.yourplatform.com/webhooks/razorpay',
    limits: {
      minAmount: 100,
      maxAmount: 10000000,
      dailyLimit: 100000000,
    },
    fees: {
      domestic: 2.0,
      international: 3.0,
      currency: 'percentage',
    },
  },
  {
    id: 'paytm',
    name: 'Paytm',
    logo: '💰',
    description: 'Comprehensive payment solutions',
    status: 'active',
    mode: 'live',
    health: 'warning',
    gradient: GRADIENTS.paytm,
    apiVersion: 'v2',
    lastSync: '2024-12-29T14:25:00',
    transactionsToday: 892,
    successRate: 95.8,
    avgResponseTime: 3.2,
    supportedCurrencies: ['INR'],
    supportedMethods: ['card', 'upi', 'wallet', 'netbanking'],
    features: ['QR Payments', 'POS Integration', 'Loyalty Points'],
    credentials: {
      merchantId: 'PAYTM_*********************xyz',
      merchantKey: 'PAYTM_KEY_*********************abc',
      websiteKey: 'WEBSITE_*********************def',
    },
    webhookUrl: 'https://api.yourplatform.com/webhooks/paytm',
    limits: {
      minAmount: 100,
      maxAmount: 5000000,
      dailyLimit: 50000000,
    },
    fees: {
      domestic: 1.99,
      international: 0,
      currency: 'percentage',
    },
  },
  {
    id: 'paypal',
    name: 'PayPal',
    logo: '🅿️',
    description: 'International payment processor',
    status: 'active',
    mode: 'test',
    health: 'healthy',
    gradient: GRADIENTS.primary,
    apiVersion: 'v2',
    lastSync: '2024-12-29T14:20:00',
    transactionsToday: 156,
    successRate: 98.8,
    avgResponseTime: 2.5,
    supportedCurrencies: ['USD', 'EUR', 'GBP', 'AUD'],
    supportedMethods: ['paypal', 'card'],
    features: ['Buyer Protection', 'Invoicing', 'Subscriptions'],
    credentials: {
      clientId: 'sb_*********************xyz',
      clientSecret: 'EP_*********************abc',
    },
    webhookUrl: 'https://api.yourplatform.com/webhooks/paypal',
    limits: {
      minAmount: 100,
      maxAmount: 5000000,
      dailyLimit: 20000000,
    },
    fees: {
      domestic: 2.9,
      international: 4.4,
      currency: 'percentage',
    },
  },
  {
    id: 'phonepe',
    name: 'PhonePe',
    logo: '📱',
    description: 'UPI and digital payments',
    status: 'inactive',
    mode: 'test',
    health: 'inactive',
    gradient: GRADIENTS.success,
    apiVersion: 'v1',
    lastSync: '2024-12-20T10:15:00',
    transactionsToday: 0,
    successRate: 0,
    avgResponseTime: 0,
    supportedCurrencies: ['INR'],
    supportedMethods: ['upi', 'card', 'wallet'],
    features: ['UPI AutoPay', 'QR Code', 'Split Payments'],
    credentials: {
      merchantId: 'PHONEPE_*********************xyz',
      saltKey: 'SALT_*********************abc',
      saltIndex: '1',
    },
    webhookUrl: 'https://api.yourplatform.com/webhooks/phonepe',
    limits: {
      minAmount: 100,
      maxAmount: 1000000,
      dailyLimit: 10000000,
    },
    fees: {
      domestic: 1.5,
      international: 0,
      currency: 'percentage',
    },
  },
];

const CURRENCY_SUPPORT = [
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', gateways: 5 },
  { code: 'USD', name: 'US Dollar', symbol: '$', gateways: 3 },
  { code: 'EUR', name: 'Euro', symbol: '€', gateways: 2 },
  { code: 'GBP', name: 'British Pound', symbol: '£', gateways: 2 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', gateways: 1 },
];

// Main Component
const GatewayConfiguration = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedGateway, setSelectedGateway] = useState(null);
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [testDialogOpen, setTestDialogOpen] = useState(false);
  const [showSecrets, setShowSecrets] = useState({});

  const [editMode, setEditMode] = useState(false);
  const [gatewayConfig, setGatewayConfig] = useState({});

  const filteredGateways = useMemo(() => {
    return PAYMENT_GATEWAYS.filter(gateway => {
      const matchesSearch = gateway.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || gateway.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const handleConfigure = (gateway) => {
    setSelectedGateway(gateway);
    setGatewayConfig(gateway.credentials);
    setConfigDialogOpen(true);
  };

  const handleSaveConfig = () => {
    setSnackbar({ open: true, message: 'Gateway configuration saved successfully', severity: 'success' });
    setConfigDialogOpen(false);
  };

  const handleTestConnection = (gateway) => {
    setSelectedGateway(gateway);
    setTestDialogOpen(true);
  };

  const handleToggleStatus = (gatewayId) => {
    setSnackbar({ open: true, message: 'Gateway status updated', severity: 'success' });
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setSnackbar({ open: true, message: 'Copied to clipboard', severity: 'info' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting gateway configuration...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Gateway data refreshed', severity: 'success' });
  };

  const getHealthColor = (health) => {
    if (health === 'healthy') return COLORS.success.main;
    if (health === 'warning') return COLORS.warning.main;
    if (health === 'error') return COLORS.error.main;
    if (health === 'inactive') return COLORS.text.tertiary;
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
                  <Settings sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Gateway Configuration
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage payment gateway integrations and settings
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />}>
                  Add Gateway
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Active Gateways', 
              data: GATEWAY_METRICS.activeGateways, 
              icon: <Payment />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Total Transactions', 
              data: GATEWAY_METRICS.totalTransactions, 
              icon: <BarChart />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Success Rate', 
              data: GATEWAY_METRICS.successRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              suffix: '%',
            },
            { 
              label: 'Avg Processing Time', 
              data: GATEWAY_METRICS.avgProcessingTime, 
              icon: <Speed />, 
              color: COLORS.info.main,
              suffix: 's',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  {metric.data.change !== 0 && (
                    <Chip 
                      label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                      size="small"
                      sx={{ 
                        background: metric.data.trend === 'up' ? COLORS.success.bg : COLORS.error.bg,
                        color: metric.data.trend === 'up' ? COLORS.success.main : COLORS.error.main,
                        fontWeight: 700,
                      }}
                    />
                  )}
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'number' ? metric.data.value.toLocaleString() : 
                   `${metric.data.value}${metric.suffix || ''}`}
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
            <Tab label="All Gateways" />
            <Tab label="Currency Support" />
            <Tab label="Routing Rules" />
          </Tabs>

          {/* All Gateways Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search gateways..."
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
                      <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport} fullWidth sx={{ height: '40px' }}>
                    Export Config
                  </PrimaryButton>
                </Grid>
              </Grid>

              {/* Gateway Cards */}
              <Grid container spacing={3}>
                {filteredGateways.map((gateway, i) => (
                  <Grid item xs={12} md={6} key={gateway.id}>
                    <GatewayCard gradient={gateway.gradient} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={3}>
                        {/* Header */}
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, fontSize: '2rem', background: alpha(COLORS.primary.main, 0.15) }}>
                              {gateway.logo}
                            </Avatar>
                            <Box>
                              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                                {gateway.name}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {gateway.description}
                              </Typography>
                            </Box>
                          </Stack>
                          <Stack direction="row" spacing={1}>
                            <Chip 
                              label={gateway.status}
                              size="small"
                              sx={{ 
                                background: gateway.status === 'active' ? COLORS.success.bg : COLORS.error.bg,
                                color: gateway.status === 'active' ? COLORS.success.main : COLORS.error.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                            <Chip 
                              label={gateway.mode}
                              size="small"
                              sx={{ 
                                background: gateway.mode === 'live' ? COLORS.primary.bg : COLORS.warning.bg,
                                color: gateway.mode === 'live' ? COLORS.primary.main : COLORS.warning.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Stack>
                        </Stack>

                        {/* Metrics */}
                        <Grid container spacing={2}>
                          <Grid item xs={3}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Today
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {gateway.transactionsToday}
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={3}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Success
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                {gateway.successRate}%
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={3}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Speed
                              </Typography>
                              <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                {gateway.avgResponseTime}s
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={3}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Health
                              </Typography>
                              <Box sx={{ 
                                width: 12, 
                                height: 12, 
                                borderRadius: '50%', 
                                background: getHealthColor(gateway.health),
                                margin: '0 auto',
                                mt: 0.5,
                              }} />
                            </Box>
                          </Grid>
                        </Grid>

                        {/* Features */}
                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                            Supported Methods
                          </Typography>
                          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                            {gateway.supportedMethods.map((method, idx) => (
                              <Chip 
                                key={idx}
                                label={method}
                                size="small"
                                sx={{ 
                                  background: COLORS.background.secondary,
                                  color: COLORS.text.tertiary,
                                  textTransform: 'capitalize',
                                  fontSize: '0.7rem',
                                }}
                              />
                            ))}
                          </Stack>
                        </Box>

                        {/* Actions */}
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            startIcon={<Settings />}
                            onClick={() => handleConfigure(gateway)}
                            sx={{ 
                              flex: 1,
                              color: COLORS.primary.main,
                              borderColor: COLORS.primary.main,
                              '&:hover': { background: COLORS.primary.bg },
                            }}
                            variant="outlined"
                          >
                            Configure
                          </Button>
                          <Button
                            size="small"
                            startIcon={<IntegrationInstructions />}
                            onClick={() => handleTestConnection(gateway)}
                            sx={{ 
                              flex: 1,
                              color: COLORS.success.main,
                              borderColor: COLORS.success.main,
                              '&:hover': { background: COLORS.success.bg },
                            }}
                            variant="outlined"
                          >
                            Test
                          </Button>
                          <IconButton
                            size="small"
                            onClick={() => handleToggleStatus(gateway.id)}
                            sx={{ color: gateway.status === 'active' ? COLORS.error.main : COLORS.success.main }}
                          >
                            {gateway.status === 'active' ? <Cancel /> : <CheckCircle />}
                          </IconButton>
                        </Stack>
                      </Stack>
                    </GatewayCard>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Currency Support Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Supported Currencies
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Currency Code</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Currency Name</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Symbol</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Supported Gateways</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {CURRENCY_SUPPORT.map((currency, i) => (
                      <TableRow key={currency.code} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontFamily: 'monospace' }}>
                            {currency.code}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {currency.name}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.2rem' }}>
                            {currency.symbol}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${currency.gateways} gateways`}
                            size="small"
                            sx={{ 
                              background: COLORS.success.bg,
                              color: COLORS.success.main,
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label="Active"
                            size="small"
                            sx={{ 
                              background: COLORS.success.bg,
                              color: COLORS.success.main,
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Routing Rules Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Payment Routing Rules
                  </Typography>
                  <PrimaryButton startIcon={<Add />}>
                    Add Rule
                  </PrimaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Smart Routing</AlertTitle>
                  Configure rules to automatically route payments to the best gateway based on criteria like currency, amount, region, and success rates.
                </Alert>

                <Grid container spacing={2}>
                  {[
                    {
                      name: 'High-Value Transactions',
                      condition: 'Amount > ₹100,000',
                      gateway: 'Stripe',
                      priority: 1,
                      active: true,
                    },
                    {
                      name: 'UPI Payments',
                      condition: 'Method = UPI',
                      gateway: 'Razorpay',
                      priority: 2,
                      active: true,
                    },
                    {
                      name: 'International Cards',
                      condition: 'Card Country ≠ IN',
                      gateway: 'Stripe',
                      priority: 3,
                      active: true,
                    },
                    {
                      name: 'Wallet Payments',
                      condition: 'Method = Wallet',
                      gateway: 'Paytm',
                      priority: 4,
                      active: false,
                    },
                  ].map((rule, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <Paper sx={{ 
                        p: 3, 
                        background: COLORS.background.secondary, 
                        border: `1px solid ${COLORS.border.main}`,
                        borderRadius: RADIUS.lg,
                      }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                              {rule.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Priority: {rule.priority}
                            </Typography>
                          </Box>
                          <Switch 
                            checked={rule.active}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                            }}
                          />
                        </Stack>
                        <Stack spacing={1.5}>
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              Condition
                            </Typography>
                            <Chip 
                              label={rule.condition}
                              size="small"
                              sx={{ 
                                background: COLORS.warning.bg,
                                color: COLORS.warning.main,
                                fontWeight: 600,
                                mt: 0.5,
                              }}
                            />
                          </Box>
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              Route To
                            </Typography>
                            <Chip 
                              label={rule.gateway}
                              size="small"
                              sx={{ 
                                background: COLORS.primary.bg,
                                color: COLORS.primary.main,
                                fontWeight: 700,
                                mt: 0.5,
                              }}
                            />
                          </Box>
                        </Stack>
                        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                          <Button size="small" startIcon={<Edit />} sx={{ color: COLORS.primary.main }}>
                            Edit
                          </Button>
                          <Button size="small" startIcon={<Delete />} sx={{ color: COLORS.error.main }}>
                            Delete
                          </Button>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Configuration Dialog */}
        <Dialog
          open={configDialogOpen}
          onClose={() => setConfigDialogOpen(false)}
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
          {selectedGateway && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ width: 48, height: 48, fontSize: '1.5rem' }}>
                      {selectedGateway.logo}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                        {selectedGateway.name} Configuration
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        API Version: {selectedGateway.apiVersion}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    <AlertTitle>Security Notice</AlertTitle>
                    Keep your API credentials secure. Never share them publicly or commit them to version control.
                  </Alert>

                  {/* API Credentials */}
                  {Object.entries(selectedGateway.credentials).map(([key, value], idx) => (
                    <Box key={idx}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                        {key.replace(/([A-Z])/g, ' $1').trim().replace(/^./, str => str.toUpperCase())}
                      </Typography>
                      <TextField
                        fullWidth
                        size="small"
                        type={showSecrets[key] ? 'text' : 'password'}
                        value={value}
                        onChange={(e) => setGatewayConfig({ ...gatewayConfig, [key]: e.target.value })}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                size="small"
                                onClick={() => setShowSecrets({ ...showSecrets, [key]: !showSecrets[key] })}
                                sx={{ color: COLORS.text.tertiary }}
                              >
                                {showSecrets[key] ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                              <IconButton
                                size="small"
                                onClick={() => handleCopyToClipboard(value)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <ContentCopy />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            fontFamily: 'monospace',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                        }}
                      />
                    </Box>
                  ))}

                  {/* Webhook URL */}
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                      Webhook URL
                    </Typography>
                    <TextField
                      fullWidth
                      size="small"
                      value={selectedGateway.webhookUrl}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              size="small"
                              onClick={() => handleCopyToClipboard(selectedGateway.webhookUrl)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              <ContentCopy />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                      }}
                    />
                  </Box>

                  {/* Mode Selection */}
                  <FormControl fullWidth>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                      Mode
                    </Typography>
                    <Select
                      value={selectedGateway.mode}
                      size="small"
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="test">Test Mode</MenuItem>
                      <MenuItem value="live">Live Mode</MenuItem>
                    </Select>
                  </FormControl>

                  {/* Transaction Limits */}
                  <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Transaction Limits
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Min Amount
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{selectedGateway.limits.minAmount}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Max Amount
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          ₹{(selectedGateway.limits.maxAmount / 1000).toFixed(0)}K
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Daily Limit
                        </Typography>
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                          ₹{(selectedGateway.limits.dailyLimit / 1000000).toFixed(0)}M
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
                <SecondaryButton onClick={() => setConfigDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSaveConfig}>
                  Save Configuration
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Test Connection Dialog */}
        <Dialog
          open={testDialogOpen}
          onClose={() => setTestDialogOpen(false)}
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
          {selectedGateway && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Test {selectedGateway.name} Connection
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                    This will perform a test transaction to verify the gateway connection
                  </Alert>

                  <List>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: COLORS.success.main }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="API Authentication"
                        secondary="Credentials validated"
                        sx={{ 
                          '& .MuiListItemText-primary': { color: '#fff' },
                          '& .MuiListItemText-secondary': { color: COLORS.text.tertiary },
                        }}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: COLORS.success.main }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Webhook Endpoint"
                        secondary="Reachable and responding"
                        sx={{ 
                          '& .MuiListItemText-primary': { color: '#fff' },
                          '& .MuiListItemText-secondary': { color: COLORS.text.tertiary },
                        }}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: COLORS.success.main }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Payment Methods"
                        secondary="All methods available"
                        sx={{ 
                          '& .MuiListItemText-primary': { color: '#fff' },
                          '& .MuiListItemText-secondary': { color: COLORS.text.tertiary },
                        }}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: COLORS.success.main }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Response Time"
                        secondary={`${selectedGateway.avgResponseTime}s average`}
                        sx={{ 
                          '& .MuiListItemText-primary': { color: '#fff' },
                          '& .MuiListItemText-secondary': { color: COLORS.text.tertiary },
                        }}
                      />
                    </ListItem>
                  </List>

                  <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                    <AlertTitle>Connection Successful</AlertTitle>
                    {selectedGateway.name} is properly configured and ready to process payments
                  </Alert>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setTestDialogOpen(false)}>
                  Close
                </SecondaryButton>
                <PrimaryButton startIcon={<IntegrationInstructions />}>
                  Run Test Transaction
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

export default GatewayConfiguration;