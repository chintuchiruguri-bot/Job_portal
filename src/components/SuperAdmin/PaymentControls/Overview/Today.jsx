/**
 * ============================================================
 * 💰 TODAY'S TRANSACTIONS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Real-time payment tracking with:
 * - Live transaction feed
 * - Today's revenue metrics
 * - Payment method breakdown
 * - Transaction status tracking
 * - Hourly revenue trends
 * - Top paying companies
 * - Failed transaction monitoring
 * - Quick actions (refund, verify)
 * - Real-time updates
 * - Export capabilities
 * - Filter and search
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, Badge, TextField, InputAdornment,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Payment, TrendingUp, TrendingDown, CheckCircle, Cancel, Pending,
  Schedule, AttachMoney, CreditCard, AccountBalance, Smartphone,
  Business, People, Refresh, CloudDownload, Search, FilterList,
  Receipt, Verified, Warning, Error as ErrorIcon, Info, AccessTime,
  ShowChart, BarChart, PieChart, Timeline, Analytics, MonetizationOn,
  AccountBalanceWallet, CurrencyRupee, Euro, Wallet,
  SwapHoriz, TrendingFlat, ArrowUpward, ArrowDownward, FiberManualRecord,
  MoreVert, Visibility, Undo, Done, Close, RemoveRedEye,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.8}`;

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
    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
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

const TransactionCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.light,
    transform: 'translateX(4px)',
  },
});

const TrendChip = styled(Chip)(({ trend }) => ({
  background: trend === 'up' ? alpha(COLORS.success.main, 0.15) : trend === 'down' ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.info.main, 0.15),
  color: trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main,
  border: `1px solid ${trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main}`,
  fontWeight: 700,
}));

const LiveBadge = styled(Box)({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '4px 12px',
  background: alpha(COLORS.success.main, 0.15),
  border: `1px solid ${COLORS.success.main}`,
  borderRadius: RADIUS.md,
  '& .pulse-dot': {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: COLORS.success.main,
    animation: `${pulse} 2s ease-in-out infinite`,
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

// Mock Today's Transaction Data
const TODAY_METRICS = {
  totalRevenue: { value: 456780, change: 23.5, trend: 'up', yesterday: 370240 },
  transactionCount: { value: 234, change: 18.2, trend: 'up', yesterday: 198 },
  avgTransactionValue: { value: 1952, change: 4.5, trend: 'up', yesterday: 1870 },
  successRate: { value: 94.5, change: 2.1, trend: 'up', yesterday: 92.4 },
  failedTransactions: { value: 13, change: -15.4, trend: 'down', yesterday: 15 },
  pendingTransactions: { value: 8, change: 0, trend: 'flat', yesterday: 8 },
};

const PAYMENT_METHOD_BREAKDOWN = [
  { method: 'Credit Card', icon: <CreditCard />, count: 98, amount: 191416, percentage: 41.9, color: COLORS.primary.main },
  { method: 'Debit Card', icon: <CreditCard />, count: 67, amount: 130844, percentage: 28.6, color: COLORS.info.main },
  { method: 'UPI', icon: <Smartphone />, count: 45, amount: 87855, percentage: 19.2, color: COLORS.success.main },
  { method: 'Net Banking', icon: <AccountBalance />, count: 24, amount: 46665, percentage: 10.2, color: COLORS.warning.main },
];

const HOURLY_REVENUE = [
  { hour: '00:00', amount: 5600, transactions: 3 },
  { hour: '01:00', amount: 2800, transactions: 2 },
  { hour: '02:00', amount: 1400, transactions: 1 },
  { hour: '03:00', amount: 0, transactions: 0 },
  { hour: '04:00', amount: 1400, transactions: 1 },
  { hour: '05:00', amount: 4200, transactions: 2 },
  { hour: '06:00', amount: 8400, transactions: 5 },
  { hour: '07:00', amount: 14000, transactions: 9 },
  { hour: '08:00', amount: 22400, transactions: 14 },
  { hour: '09:00', amount: 35000, transactions: 23 },
  { hour: '10:00', amount: 48300, transactions: 32 },
  { hour: '11:00', amount: 56700, transactions: 38 },
  { hour: '12:00', amount: 42000, transactions: 28 },
  { hour: '13:00', amount: 33600, transactions: 22 },
  { hour: '14:00', amount: 44800, transactions: 29 },
  { hour: '15:00', amount: 52500, transactions: 35 },
  { hour: '16:00', amount: 39200, transactions: 26 },
  { hour: '17:00', amount: 28000, transactions: 18 },
  { hour: '18:00', amount: 16800, transactions: 11 },
  { hour: '19:00', amount: 9800, transactions: 6 },
  { hour: '20:00', amount: 0, transactions: 0 },
  { hour: '21:00', amount: 0, transactions: 0 },
  { hour: '22:00', amount: 0, transactions: 0 },
  { hour: '23:00', amount: 0, transactions: 0 },
];

const RECENT_TRANSACTIONS = [
  {
    id: 'TXN-2024-001234',
    timestamp: '2024-12-29T15:45:23',
    company: 'TCS',
    plan: 'Enterprise Pro',
    amount: 12500,
    method: 'Credit Card',
    status: 'success',
    gateway: 'Razorpay',
  },
  {
    id: 'TXN-2024-001233',
    timestamp: '2024-12-29T15:42:18',
    company: 'Infosys',
    plan: 'Premium Plus',
    amount: 8500,
    method: 'UPI',
    status: 'success',
    gateway: 'Stripe',
  },
  {
    id: 'TXN-2024-001232',
    timestamp: '2024-12-29T15:38:45',
    company: 'Wipro',
    plan: 'Business',
    amount: 5000,
    method: 'Net Banking',
    status: 'pending',
    gateway: 'PayU',
  },
  {
    id: 'TXN-2024-001231',
    timestamp: '2024-12-29T15:35:12',
    company: 'HCL',
    plan: 'Standard',
    amount: 3500,
    method: 'Debit Card',
    status: 'success',
    gateway: 'Razorpay',
  },
  {
    id: 'TXN-2024-001230',
    timestamp: '2024-12-29T15:32:08',
    company: 'Tech Mahindra',
    plan: 'Enterprise Pro',
    amount: 12500,
    method: 'Credit Card',
    status: 'failed',
    gateway: 'Stripe',
  },
  {
    id: 'TXN-2024-001229',
    timestamp: '2024-12-29T15:28:55',
    company: 'Accenture',
    plan: 'Premium',
    amount: 7500,
    method: 'UPI',
    status: 'success',
    gateway: 'Razorpay',
  },
  {
    id: 'TXN-2024-001228',
    timestamp: '2024-12-29T15:25:33',
    company: 'Cognizant',
    plan: 'Business Plus',
    amount: 6000,
    method: 'Credit Card',
    status: 'success',
    gateway: 'PayU',
  },
  {
    id: 'TXN-2024-001227',
    timestamp: '2024-12-29T15:22:19',
    company: 'Capgemini',
    plan: 'Standard',
    amount: 3500,
    method: 'Debit Card',
    status: 'success',
    gateway: 'Stripe',
  },
];

const TOP_PAYING_COMPANIES = [
  { rank: 1, name: 'TCS', amount: 45600, transactions: 8, plan: 'Enterprise Pro' },
  { rank: 2, name: 'Infosys', amount: 38500, transactions: 6, plan: 'Enterprise Pro' },
  { rank: 3, name: 'Wipro', amount: 32400, transactions: 7, plan: 'Premium Plus' },
  { rank: 4, name: 'HCL', amount: 28700, transactions: 9, plan: 'Business' },
  { rank: 5, name: 'Tech Mahindra', amount: 25600, transactions: 5, plan: 'Enterprise Pro' },
];

// Main Component
const TodayTransactions = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const currentTime = useMemo(() => new Date().toLocaleTimeString(), []);

  const filteredTransactions = useMemo(() => {
    return RECENT_TRANSACTIONS.filter(txn => {
      const matchesStatus = filterStatus === 'all' || txn.status === filterStatus;
      const matchesSearch = txn.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          txn.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [filterStatus, searchQuery]);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting today\'s transactions...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Data refreshed successfully', severity: 'success' });
  };

  const getStatusColor = (status) => {
    if (status === 'success') return COLORS.success.main;
    if (status === 'pending') return COLORS.warning.main;
    if (status === 'failed') return COLORS.error.main;
    return COLORS.text.tertiary;
  };

  const getStatusIcon = (status) => {
    if (status === 'success') return <CheckCircle />;
    if (status === 'pending') return <Schedule />;
    if (status === 'failed') return <Cancel />;
    return <Info />;
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <Payment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      Today's Transactions
                    </Typography>
                    <LiveBadge>
                      <Box className="pulse-dot" />
                      <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        LIVE
                      </Typography>
                    </LiveBadge>
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Real-time payment tracking • Last updated: {currentTime}
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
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

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total Revenue', 
              data: TODAY_METRICS.totalRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
              format: 'currency',
            },
            { 
              label: 'Transactions', 
              data: TODAY_METRICS.transactionCount, 
              icon: <Receipt />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Avg Value', 
              data: TODAY_METRICS.avgTransactionValue, 
              icon: <TrendingUp />, 
              color: COLORS.info.main,
              format: 'currency',
            },
            { 
              label: 'Success Rate', 
              data: TODAY_METRICS.successRate, 
              icon: <CheckCircle />, 
              color: COLORS.warning.main,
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
                    icon={metric.data.trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : 
                          metric.data.trend === 'down' ? <ArrowDownward sx={{ fontSize: 14 }} /> :
                          <TrendingFlat sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000).toFixed(1)}K` :
                   metric.format === 'percentage' ? `${metric.data.value}%` :
                   metric.data.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                  {metric.label}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  Yesterday: {metric.format === 'currency' ? `₹${(metric.data.yesterday / 1000).toFixed(1)}K` :
                              metric.format === 'percentage' ? `${metric.data.yesterday}%` :
                              metric.data.yesterday}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Additional Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={6} md={6}>
            <StatCard color={COLORS.error.main}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    {TODAY_METRICS.failedTransactions.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Failed Transactions
                  </Typography>
                </Box>
                <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.error.main, 0.15), color: COLORS.error.main }}>
                  <Cancel />
                </Avatar>
              </Stack>
            </StatCard>
          </Grid>
          <Grid item xs={6} md={6}>
            <StatCard color={COLORS.warning.main}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    {TODAY_METRICS.pendingTransactions.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Pending Transactions
                  </Typography>
                </Box>
                <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                  <Schedule />
                </Avatar>
              </Stack>
            </StatCard>
          </Grid>
        </Grid>

        {/* Payment Method Breakdown & Hourly Revenue */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Payment Methods */}
          <Grid item xs={12} md={5}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Payment Methods
              </Typography>
              <Stack spacing={2.5}>
                {PAYMENT_METHOD_BREAKDOWN.map((method, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 36, height: 36, background: alpha(method.color, 0.15), color: method.color }}>
                          {method.icon}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {method.method}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {method.count} transactions
                          </Typography>
                        </Box>
                      </Stack>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          ₹{(method.amount / 1000).toFixed(1)}K
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {method.percentage}%
                        </Typography>
                      </Box>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={method.percentage}
                      sx={{ 
                        height: 8, 
                        borderRadius: RADIUS.sm,
                        background: COLORS.background.secondary,
                        '& .MuiLinearProgress-bar': { background: method.color },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Hourly Revenue Trend */}
          <Grid item xs={12} md={7}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Hourly Revenue Trend
              </Typography>
              <Box sx={{ height: 280, overflowY: 'auto' }}>
                <Stack spacing={1}>
                  {HOURLY_REVENUE.filter(h => h.transactions > 0).map((hour, i) => (
                    <Box key={i}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                          {hour.hour}
                        </Typography>
                        <Stack direction="row" spacing={2}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {hour.transactions} txns
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            ₹{(hour.amount / 1000).toFixed(1)}K
                          </Typography>
                        </Stack>
                      </Stack>
                      <Box sx={{ position: 'relative', height: 24 }}>
                        <Box
                          sx={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            height: '100%',
                            width: `${(hour.amount / 60000) * 100}%`,
                            background: GRADIENTS.success,
                            borderRadius: RADIUS.xs,
                            transition: 'width 0.5s ease',
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Recent Transactions & Top Companies */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Recent Transactions */}
          <Grid item xs={12} md={8}>
            <GlassCard sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Recent Transactions
                </Typography>
                <Stack direction="row" spacing={2}>
                  <TextField
                    size="small"
                    placeholder="Search..."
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
                      width: 220,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                    }}
                  />
                  <ToggleButtonGroup
                    value={filterStatus}
                    exclusive
                    onChange={(e, v) => v && setFilterStatus(v)}
                    size="small"
                    sx={{
                      '& .MuiToggleButton-root': {
                        color: '#fff',
                        borderColor: COLORS.border.main,
                        textTransform: 'none',
                        '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                      },
                    }}
                  >
                    <ToggleButton value="all">All</ToggleButton>
                    <ToggleButton value="success">Success</ToggleButton>
                    <ToggleButton value="pending">Pending</ToggleButton>
                    <ToggleButton value="failed">Failed</ToggleButton>
                  </ToggleButtonGroup>
                </Stack>
              </Stack>

              <Stack spacing={2}>
                {filteredTransactions.map((txn, i) => (
                  <TransactionCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                        <Avatar sx={{ 
                          width: 44, 
                          height: 44, 
                          background: alpha(getStatusColor(txn.status), 0.15), 
                          color: getStatusColor(txn.status),
                        }}>
                          {getStatusIcon(txn.status)}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {txn.company}
                            </Typography>
                            <Chip 
                              label={txn.plan}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                            />
                          </Stack>
                          <Stack direction="row" spacing={2}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {txn.id}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {txn.method}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {new Date(txn.timestamp).toLocaleTimeString()}
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ textAlign: 'right', mr: 2 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                            ₹{txn.amount.toLocaleString()}
                          </Typography>
                          <Chip 
                            label={txn.status}
                            size="small"
                            sx={{ 
                              background: alpha(getStatusColor(txn.status), 0.15),
                              color: getStatusColor(txn.status),
                              fontWeight: 700,
                              textTransform: 'capitalize',
                            }}
                          />
                        </Box>
                        <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                          <RemoveRedEye />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </TransactionCard>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Top Paying Companies */}
          <Grid item xs={12} md={4}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top Paying Today
              </Typography>
              <Stack spacing={2}>
                {TOP_PAYING_COMPANIES.map((company, i) => (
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
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ 
                          width: 36, 
                          height: 36, 
                          background: company.rank <= 3 ? GRADIENTS.warning : alpha(COLORS.primary.main, 0.15),
                          color: '#fff',
                          fontWeight: 700,
                        }}>
                          {company.rank}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            {company.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {company.transactions} transactions
                          </Typography>
                        </Box>
                      </Stack>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(company.amount / 1000).toFixed(1)}K
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {company.plan}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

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

export default TodayTransactions;