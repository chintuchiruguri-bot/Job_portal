/**
 * ============================================================
 * ❌ FAILED PAYMENTS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive failed payment management with:
 * - Failed payment tracking
 * - Failure reason analysis
 * - Retry management system
 * - Recovery rate tracking
 * - Gateway-wise failure analysis
 * - Customer communication
 * - Automatic retry configuration
 * - Manual retry options
 * - Failure pattern detection
 * - Recovery strategies
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, Badge, TextField, InputAdornment,
  Dialog, DialogTitle, DialogContent, DialogActions, Drawer, Checkbox,
  Switch, FormControlLabel, Stepper, Step, StepLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Error as ErrorIcon, TrendingUp, TrendingDown, Cancel, Warning,
  Refresh, Schedule, AttachMoney, MonetizationOn, Search, FilterList,
  CloudDownload, ArrowUpward, ArrowDownward, Business, Receipt,
  Visibility, Replay, Send, CheckCircle, Info, Block, Flag,
  CreditCard, Smartphone, AccountBalance, Assessment, BarChart,
  PieChart, Timeline, TrendingFlat, CompareArrows, Insights,
  Notifications, Email, Sms, Phone, ContactMail, Close,
  PlayArrow, Stop, Settings, AutorenewOutlined, Psychology,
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
    background: 'radial-gradient(circle, rgba(239,68,68,0.15) 0%, transparent 70%)',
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

const ChartCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.light,
  },
});

const TrendChip = styled(Chip)(({ trend }) => ({
  background: trend === 'up' ? alpha(COLORS.success.main, 0.15) : trend === 'down' ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.info.main, 0.15),
  color: trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main,
  border: `1px solid ${trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main}`,
  fontWeight: 700,
}));

const FailedPaymentRow = styled(TableRow)({
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: COLORS.background.secondary,
    transform: 'translateX(4px)',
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

// Mock Failed Payment Data
const FAILED_PAYMENT_METRICS = {
  totalFailed: { value: 3428, change: -18.5, trend: 'down' },
  totalAmount: { value: 6856000, change: -22.3, trend: 'down' },
  failureRate: { value: 5.5, change: -18.5, trend: 'down' },
  recoveryRate: { value: 42.8, change: 15.7, trend: 'up' },
};

const FAILED_PAYMENTS = [
  {
    id: 'TXN-2024-062336',
    failedAt: '2024-12-29T15:32:08',
    company: 'Tech Mahindra',
    companyEmail: 'payments@techmahindra.com',
    plan: 'Enterprise Pro',
    amount: 25000,
    method: 'Credit Card',
    cardLast4: '9012',
    gateway: 'Stripe',
    gatewayTxnId: 'ch_3QKLmxBsF4JHhz31',
    failureReason: 'Insufficient Funds',
    failureCode: 'insufficient_funds',
    retryAttempts: 2,
    lastRetryAt: '2024-12-29T18:00:00',
    nextRetryAt: '2024-12-30T10:00:00',
    status: 'pending_retry',
    communicationSent: true,
  },
  {
    id: 'TXN-2024-062332',
    failedAt: '2024-12-29T15:18:45',
    company: 'IBM',
    companyEmail: 'payments@ibm.com',
    plan: 'Enterprise',
    amount: 18000,
    method: 'Net Banking',
    bankName: 'ICICI Bank',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQnF6m5uWMoO',
    failureReason: 'Card Declined',
    failureCode: 'card_declined',
    retryAttempts: 1,
    lastRetryAt: '2024-12-29T17:00:00',
    nextRetryAt: '2024-12-30T09:00:00',
    status: 'pending_retry',
    communicationSent: true,
  },
  {
    id: 'TXN-2024-062298',
    failedAt: '2024-12-28T14:30:00',
    recoveredAt: '2024-12-29T10:15:00',
    company: 'Oracle',
    companyEmail: 'billing@oracle.com',
    plan: 'Premium Plus',
    amount: 12000,
    method: 'UPI',
    upiId: 'oracle@ybl',
    gateway: 'PayU',
    gatewayTxnId: 'PAYU_2024_8756430',
    failureReason: 'Technical Error',
    failureCode: 'processing_error',
    retryAttempts: 3,
    lastRetryAt: '2024-12-29T10:15:00',
    status: 'recovered',
    communicationSent: true,
  },
  {
    id: 'TXN-2024-062276',
    failedAt: '2024-12-27T11:45:00',
    company: 'SAP',
    companyEmail: 'accounts@sap.com',
    plan: 'Business',
    amount: 5000,
    method: 'Credit Card',
    cardLast4: '2345',
    gateway: 'Stripe',
    gatewayTxnId: 'ch_3QKLmxBsF4JHhz29',
    failureReason: 'Timeout',
    failureCode: 'timeout',
    retryAttempts: 3,
    lastRetryAt: '2024-12-28T16:00:00',
    status: 'max_retries_reached',
    communicationSent: true,
  },
  {
    id: 'TXN-2024-062254',
    failedAt: '2024-12-26T09:15:00',
    company: 'Adobe',
    companyEmail: 'finance@adobe.com',
    plan: 'Standard',
    amount: 2700,
    method: 'Debit Card',
    cardLast4: '5678',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQmE5l4tVLnN',
    failureReason: 'Invalid Card',
    failureCode: 'invalid_card',
    retryAttempts: 0,
    status: 'requires_action',
    communicationSent: false,
  },
];

const FAILURE_REASONS = [
  { 
    reason: 'Insufficient Funds', 
    count: 1234, 
    percentage: 36.0,
    recoveryRate: 65.2,
    avgRetries: 2.3,
    color: COLORS.error.main,
  },
  { 
    reason: 'Card Declined', 
    count: 892, 
    percentage: 26.0,
    recoveryRate: 45.8,
    avgRetries: 2.1,
    color: COLORS.warning.main,
  },
  { 
    reason: 'Technical Error', 
    count: 567, 
    percentage: 16.5,
    recoveryRate: 78.3,
    avgRetries: 1.5,
    color: COLORS.info.main,
  },
  { 
    reason: 'Timeout', 
    count: 445, 
    percentage: 13.0,
    recoveryRate: 52.1,
    avgRetries: 2.8,
    color: COLORS.secondary.main,
  },
  { 
    reason: 'Invalid Card', 
    count: 234, 
    percentage: 6.8,
    recoveryRate: 12.4,
    avgRetries: 0.8,
    color: COLORS.primary.main,
  },
  { 
    reason: 'Others', 
    count: 56, 
    percentage: 1.6,
    recoveryRate: 35.7,
    avgRetries: 1.2,
    color: COLORS.text.tertiary,
  },
];

const GATEWAY_FAILURE_ANALYSIS = [
  {
    gateway: 'Razorpay',
    totalTransactions: 28456,
    failedTransactions: 1198,
    failureRate: 4.2,
    topFailureReason: 'Insufficient Funds',
    avgRetries: 2.1,
    recoveryRate: 45.3,
  },
  {
    gateway: 'Stripe',
    totalTransactions: 18234,
    failedTransactions: 638,
    failureRate: 3.5,
    topFailureReason: 'Card Declined',
    avgRetries: 1.9,
    recoveryRate: 52.8,
  },
  {
    gateway: 'PayU',
    totalTransactions: 12456,
    failedTransactions: 847,
    failureRate: 6.8,
    topFailureReason: 'Technical Error',
    avgRetries: 2.5,
    recoveryRate: 38.2,
  },
  {
    gateway: 'Paytm',
    totalTransactions: 3194,
    failedTransactions: 272,
    failureRate: 8.5,
    topFailureReason: 'Timeout',
    avgRetries: 2.8,
    recoveryRate: 32.4,
  },
];

const RETRY_STRATEGY = {
  autoRetryEnabled: true,
  maxRetryAttempts: 3,
  retryIntervals: [24, 72, 168], // hours
  notificationEnabled: true,
  emailNotification: true,
  smsNotification: false,
};

const RECOVERY_TIMELINE = [
  { day: 'Day 1', recovered: 156, pending: 342, failed: 89 },
  { day: 'Day 2', recovered: 134, pending: 298, failed: 76 },
  { day: 'Day 3', recovered: 98, pending: 245, failed: 65 },
  { day: 'Day 4', recovered: 67, pending: 189, failed: 54 },
  { day: 'Day 5', recovered: 45, pending: 134, failed: 43 },
  { day: 'Day 6', recovered: 32, pending: 89, failed: 38 },
  { day: 'Day 7', recovered: 23, pending: 56, failed: 34 },
];

// Main Component
const FailedPayments = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reasonFilter, setReasonFilter] = useState('all');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [retryDialogOpen, setRetryDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [retryStrategy, setRetryStrategy] = useState(RETRY_STRATEGY);

  const filteredPayments = useMemo(() => {
    return FAILED_PAYMENTS.filter(payment => {
      const matchesSearch = 
        payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.company.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
      const matchesReason = reasonFilter === 'all' || payment.failureReason === reasonFilter;

      return matchesSearch && matchesStatus && matchesReason;
    });
  }, [searchQuery, statusFilter, reasonFilter]);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting failed payments data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Failed payments data refreshed', severity: 'success' });
  };

  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setDetailsDrawerOpen(true);
  };

  const handleRetry = () => {
    setSnackbar({ open: true, message: 'Payment retry initiated', severity: 'success' });
    setRetryDialogOpen(false);
    setDetailsDrawerOpen(false);
  };

  const handleBulkRetry = () => {
    setSnackbar({ open: true, message: 'Bulk retry initiated for selected payments', severity: 'success' });
  };

  const getStatusColor = (status) => {
    if (status === 'recovered') return COLORS.success.main;
    if (status === 'pending_retry') return COLORS.warning.main;
    if (status === 'max_retries_reached') return COLORS.error.main;
    if (status === 'requires_action') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const getStatusIcon = (status) => {
    if (status === 'recovered') return <CheckCircle />;
    if (status === 'pending_retry') return <Schedule />;
    if (status === 'max_retries_reached') return <Block />;
    if (status === 'requires_action') return <Warning />;
    return <Info />;
  };

  const getStatusLabel = (status) => {
    if (status === 'recovered') return 'Recovered';
    if (status === 'pending_retry') return 'Pending Retry';
    if (status === 'max_retries_reached') return 'Max Retries';
    if (status === 'requires_action') return 'Requires Action';
    return status;
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.error }}>
                  <ErrorIcon sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Failed Payments
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track and recover failed payment transactions
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton 
                  startIcon={<Settings />} 
                  onClick={() => setSettingsDialogOpen(true)}
                >
                  Settings
                </SecondaryButton>
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport}>
                  Export
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total Failed', 
              data: FAILED_PAYMENT_METRICS.totalFailed, 
              icon: <ErrorIcon />, 
              color: COLORS.error.main,
            },
            { 
              label: 'Failed Amount', 
              data: FAILED_PAYMENT_METRICS.totalAmount, 
              icon: <MonetizationOn />, 
              color: COLORS.warning.main,
              format: 'currency',
            },
            { 
              label: 'Failure Rate', 
              data: FAILED_PAYMENT_METRICS.failureRate, 
              icon: <TrendingDown />, 
              color: COLORS.error.main,
              format: 'percentage',
            },
            { 
              label: 'Recovery Rate', 
              data: FAILED_PAYMENT_METRICS.recoveryRate, 
              icon: <TrendingUp />, 
              color: COLORS.success.main,
              format: 'percentage',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <TrendChip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                    trend={metric.data.trend}
                    size="small"
                    icon={metric.data.trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : <ArrowDownward sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` :
                   metric.format === 'percentage' ? `${metric.data.value}%` :
                   metric.data.value.toLocaleString()}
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
            <Tab label="Failed Payments" />
            <Tab label="Failure Analysis" />
            <Tab label="Gateway Performance" />
            <Tab label="Recovery Timeline" />
          </Tabs>

          {/* Failed Payments Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by ID or company..."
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
                      <MenuItem value="pending_retry">Pending Retry</MenuItem>
                      <MenuItem value="recovered">Recovered</MenuItem>
                      <MenuItem value="max_retries_reached">Max Retries</MenuItem>
                      <MenuItem value="requires_action">Requires Action</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={reasonFilter}
                      onChange={(e) => setReasonFilter(e.target.value)}
                      sx={{
                        color: '#fff',
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="all">All Reasons</MenuItem>
                      <MenuItem value="Insufficient Funds">Insufficient Funds</MenuItem>
                      <MenuItem value="Card Declined">Card Declined</MenuItem>
                      <MenuItem value="Technical Error">Technical Error</MenuItem>
                      <MenuItem value="Timeout">Timeout</MenuItem>
                      <MenuItem value="Invalid Card">Invalid Card</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <PrimaryButton 
                    startIcon={<Replay />} 
                    onClick={handleBulkRetry}
                    fullWidth
                    sx={{ height: '40px' }}
                  >
                    Bulk Retry
                  </PrimaryButton>
                </Grid>
              </Grid>

              {/* Failed Payments Table */}
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox sx={{ color: COLORS.text.tertiary }} />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transaction ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failed At</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failure Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Retries</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredPayments.map((payment, i) => (
                      <FailedPaymentRow key={payment.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox sx={{ color: COLORS.text.tertiary }} />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.error.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {payment.id}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {payment.gateway}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {new Date(payment.failedAt).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {new Date(payment.failedAt).toLocaleTimeString()}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Business sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                {payment.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {payment.plan}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                            ₹{payment.amount.toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={payment.failureReason}
                            size="small"
                            sx={{ background: COLORS.error.bg, color: COLORS.error.main }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Chip 
                              label={`${payment.retryAttempts}/3`}
                              size="small"
                              sx={{ 
                                background: payment.retryAttempts >= 3 ? COLORS.error.bg : COLORS.warning.bg,
                                color: payment.retryAttempts >= 3 ? COLORS.error.main : COLORS.warning.main,
                                fontWeight: 700,
                              }}
                            />
                            {payment.nextRetryAt && (
                              <Tooltip title={`Next retry: ${new Date(payment.nextRetryAt).toLocaleString()}`}>
                                <Schedule sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                              </Tooltip>
                            )}
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={getStatusIcon(payment.status)}
                            label={getStatusLabel(payment.status)}
                            size="small"
                            sx={{
                              background: alpha(getStatusColor(payment.status), 0.15),
                              color: getStatusColor(payment.status),
                              border: `1px solid ${getStatusColor(payment.status)}`,
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <IconButton
                              size="small"
                              onClick={() => handleViewDetails(payment)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              <Visibility />
                            </IconButton>
                            {payment.status !== 'recovered' && payment.status !== 'max_retries_reached' && (
                              <IconButton
                                size="small"
                                onClick={() => {
                                  setSelectedPayment(payment);
                                  setRetryDialogOpen(true);
                                }}
                                sx={{ color: COLORS.success.main }}
                              >
                                <Replay />
                              </IconButton>
                            )}
                          </Stack>
                        </TableCell>
                      </FailedPaymentRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Failure Analysis Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Failure Reason Analysis
              </Typography>
              <Stack spacing={2.5}>
                {FAILURE_REASONS.map((reason, i) => (
                  <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                    <Stack spacing={2}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ 
                            width: 48, 
                            height: 48, 
                            background: alpha(reason.color, 0.15), 
                            color: reason.color,
                            fontWeight: 700,
                          }}>
                            {reason.count}
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                              {reason.reason}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {reason.count} failures
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                {reason.recoveryRate}% recovery
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                                {reason.avgRetries} avg retries
                              </Typography>
                            </Stack>
                          </Box>
                        </Stack>
                        <Typography sx={{ color: reason.color, fontWeight: 700, fontSize: '1.2rem' }}>
                          {reason.percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress 
                        variant="determinate" 
                        value={reason.percentage * 2.8}
                        sx={{ 
                          height: 12, 
                          borderRadius: RADIUS.sm,
                          background: COLORS.background.secondary,
                          '& .MuiLinearProgress-bar': { background: reason.color },
                        }}
                      />
                    </Stack>
                  </ChartCard>
                ))}
              </Stack>
            </Box>
          )}

          {/* Gateway Performance Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Gateway Failure Analysis
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Gateway</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Transactions</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failed</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failure Rate</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Top Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Retries</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Recovery Rate</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {GATEWAY_FAILURE_ANALYSIS.map((gateway, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {gateway.gateway}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {gateway.totalTransactions.toLocaleString()}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                          {gateway.failedTransactions.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${gateway.failureRate}%`}
                            size="small"
                            sx={{ 
                              background: gateway.failureRate <= 5 ? COLORS.success.bg : gateway.failureRate <= 7 ? COLORS.warning.bg : COLORS.error.bg,
                              color: gateway.failureRate <= 5 ? COLORS.success.main : gateway.failureRate <= 7 ? COLORS.warning.main : COLORS.error.main,
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {gateway.topFailureReason}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          {gateway.avgRetries}
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {gateway.recoveryRate}%
                            </Typography>
                            <Box sx={{ width: 60 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={gateway.recoveryRate}
                                sx={{ 
                                  height: 6, 
                                  borderRadius: RADIUS.xs,
                                  background: COLORS.background.secondary,
                                  '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                                }}
                              />
                            </Box>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Recovery Timeline Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                7-Day Recovery Timeline
              </Typography>
              <ChartCard>
                <Stack spacing={1.5}>
                  {RECOVERY_TIMELINE.map((day, i) => (
                    <Box key={i}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 80 }}>
                          {day.day}
                        </Typography>
                        <Stack direction="row" spacing={2}>
                          <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                            Recovered: {day.recovered}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                            Pending: {day.pending}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                            Failed: {day.failed}
                          </Typography>
                        </Stack>
                      </Stack>
                      <Stack direction="row" spacing={0.5} sx={{ height: 32 }}>
                        <Tooltip title={`Recovered: ${day.recovered}`}>
                          <Box sx={{ 
                            width: `${(day.recovered / (day.recovered + day.pending + day.failed)) * 100}%`, 
                            background: GRADIENTS.success, 
                            borderRadius: `${RADIUS.xs}px 0 0 ${RADIUS.xs}px`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {((day.recovered / (day.recovered + day.pending + day.failed)) * 100).toFixed(0)}%
                            </Typography>
                          </Box>
                        </Tooltip>
                        <Tooltip title={`Pending: ${day.pending}`}>
                          <Box sx={{ 
                            width: `${(day.pending / (day.recovered + day.pending + day.failed)) * 100}%`, 
                            background: GRADIENTS.warning,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {((day.pending / (day.recovered + day.pending + day.failed)) * 100).toFixed(0)}%
                            </Typography>
                          </Box>
                        </Tooltip>
                        <Tooltip title={`Failed: ${day.failed}`}>
                          <Box sx={{ 
                            width: `${(day.failed / (day.recovered + day.pending + day.failed)) * 100}%`, 
                            background: GRADIENTS.error, 
                            borderRadius: `0 ${RADIUS.xs}px ${RADIUS.xs}px 0`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {((day.failed / (day.recovered + day.pending + day.failed)) * 100).toFixed(0)}%
                            </Typography>
                          </Box>
                        </Tooltip>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </ChartCard>

              <Alert severity="success" icon={<Insights />} sx={{ mt: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Recovery Insights</AlertTitle>
                Most recoveries happen within the first 3 days. Day 1 shows the highest recovery rate at 26.5%.
              </Alert>
            </Box>
          )}
        </GlassCard>

        {/* Failed Payment Details Drawer */}
        <Drawer
          anchor="right"
          open={detailsDrawerOpen}
          onClose={() => setDetailsDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: 550,
              background: COLORS.background.paper,
              borderLeft: `1px solid ${COLORS.border.main}`,
            },
          }}
        >
          {selectedPayment && (
            <Box sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Failed Payment Details
                </Typography>
                <IconButton onClick={() => setDetailsDrawerOpen(false)} sx={{ color: COLORS.text.tertiary }}>
                  <Close />
                </IconButton>
              </Stack>

              <Stack spacing={3}>
                {/* Status Badge */}
                <Paper sx={{ p: 3, background: alpha(getStatusColor(selectedPayment.status), 0.1), border: `1px solid ${getStatusColor(selectedPayment.status)}`, borderRadius: RADIUS.lg }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ width: 56, height: 56, background: alpha(getStatusColor(selectedPayment.status), 0.2), color: getStatusColor(selectedPayment.status) }}>
                      {getStatusIcon(selectedPayment.status)}
                    </Avatar>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', mb: 0.5 }}>
                        {getStatusLabel(selectedPayment.status)}
                      </Typography>
                      <Chip 
                        label={`${selectedPayment.retryAttempts}/3 retries`}
                        size="small"
                        sx={{ 
                          background: selectedPayment.retryAttempts >= 3 ? COLORS.error.main : COLORS.warning.main,
                          color: '#fff',
                        }}
                      />
                    </Box>
                  </Stack>
                </Paper>

                {/* Payment Info */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Transaction ID
                      </Typography>
                      <Typography sx={{ color: COLORS.error.main, fontWeight: 600, fontFamily: 'monospace' }}>
                        {selectedPayment.id}
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Amount
                      </Typography>
                      <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.5rem' }}>
                        ₹{selectedPayment.amount.toLocaleString()}
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Failed At
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {new Date(selectedPayment.failedAt).toLocaleString()}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                {/* Failure Details */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Failure Information
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Failure Reason
                      </Typography>
                      <Chip 
                        label={selectedPayment.failureReason}
                        sx={{ background: COLORS.error.bg, color: COLORS.error.main }}
                      />
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Error Code
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600, fontFamily: 'monospace' }}>
                        {selectedPayment.failureCode}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Payment Gateway
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedPayment.gateway}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                {/* Retry Information */}
                {selectedPayment.nextRetryAt && (
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Retry Information
                    </Typography>
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Last Retry
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {new Date(selectedPayment.lastRetryAt).toLocaleString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Next Scheduled Retry
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          {new Date(selectedPayment.nextRetryAt).toLocaleString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Communication Sent
                        </Typography>
                        <Chip 
                          label={selectedPayment.communicationSent ? 'Yes' : 'No'}
                          size="small"
                          sx={{ 
                            background: selectedPayment.communicationSent ? COLORS.success.bg : COLORS.error.bg,
                            color: selectedPayment.communicationSent ? COLORS.success.main : COLORS.error.main,
                          }}
                        />
                      </Box>
                    </Stack>
                  </Paper>
                )}

                {/* Actions */}
                {selectedPayment.status !== 'recovered' && selectedPayment.status !== 'max_retries_reached' && (
                  <Stack spacing={2}>
                    <PrimaryButton
                      startIcon={<Replay />}
                      onClick={() => setRetryDialogOpen(true)}
                      fullWidth
                    >
                      Retry Payment Now
                    </PrimaryButton>
                    <SecondaryButton
                      startIcon={<Send />}
                      fullWidth
                    >
                      Send Reminder
                    </SecondaryButton>
                  </Stack>
                )}
              </Stack>
            </Box>
          )}
        </Drawer>

        {/* Retry Dialog */}
        <Dialog
          open={retryDialogOpen}
          onClose={() => setRetryDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
            Retry Payment
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                This will attempt to process the payment again immediately. Make sure the customer has been notified.
              </Alert>
              
              {selectedPayment && (
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Transaction ID
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedPayment.id}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Amount
                      </Typography>
                      <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                        ₹{selectedPayment.amount.toLocaleString()}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Current Retry Attempts
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedPayment.retryAttempts} / 3
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              )}

              <FormControlLabel
                control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />}
                label="Send notification to customer"
                sx={{ color: '#fff' }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setRetryDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton onClick={handleRetry} sx={{ background: GRADIENTS.success }}>
              Retry Payment
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* Settings Dialog */}
        <Dialog
          open={settingsDialogOpen}
          onClose={() => setSettingsDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
            Retry Strategy Settings
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <FormControlLabel
                control={
                  <Switch 
                    checked={retryStrategy.autoRetryEnabled}
                    onChange={(e) => setRetryStrategy({...retryStrategy, autoRetryEnabled: e.target.checked})}
                    sx={{ 
                      '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: COLORS.success.main },
                    }}
                  />
                }
                label="Enable Automatic Retry"
                sx={{ color: '#fff' }}
              />

              <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                  Retry Configuration
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      Maximum Retry Attempts
                    </Typography>
                    <TextField
                      type="number"
                      value={retryStrategy.maxRetryAttempts}
                      onChange={(e) => setRetryStrategy({...retryStrategy, maxRetryAttempts: parseInt(e.target.value)})}
                      size="small"
                      fullWidth
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                      }}
                    />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      Retry Intervals (hours)
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      {retryStrategy.retryIntervals.map((interval, i) => (
                        <Chip 
                          key={i}
                          label={`${interval}h`}
                          sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                        />
                      ))}
                    </Stack>
                  </Box>
                </Stack>
              </Paper>

              <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                  Notification Settings
                </Typography>
                <Stack spacing={2}>
                  <FormControlLabel
                    control={
                      <Checkbox 
                        checked={retryStrategy.emailNotification}
                        onChange={(e) => setRetryStrategy({...retryStrategy, emailNotification: e.target.checked})}
                        sx={{ color: COLORS.primary.main }}
                      />
                    }
                    label="Email Notifications"
                    sx={{ color: '#fff' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox 
                        checked={retryStrategy.smsNotification}
                        onChange={(e) => setRetryStrategy({...retryStrategy, smsNotification: e.target.checked})}
                        sx={{ color: COLORS.primary.main }}
                      />
                    }
                    label="SMS Notifications"
                    sx={{ color: '#fff' }}
                  />
                </Stack>
              </Paper>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setSettingsDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton onClick={() => {
              setSnackbar({ open: true, message: 'Retry settings saved', severity: 'success' });
              setSettingsDialogOpen(false);
            }}>
              Save Settings
            </PrimaryButton>
          </DialogActions>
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

export default FailedPayments;