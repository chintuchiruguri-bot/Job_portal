/**
 * ============================================================
 * 📜 TRANSACTION HISTORY - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive transaction tracking with:
 * - Complete transaction records
 * - Advanced filtering system
 * - Multi-criteria search
 * - Date range selection
 * - Status-based filtering
 * - Payment method filters
 * - Amount range filters
 * - Company/customer search
 * - Bulk export operations
 * - Transaction details view
 * - Real-time updates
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
  Menu, ListItemIcon, ListItemText,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  History, TrendingUp, TrendingDown, CheckCircle, Cancel, Pending,
  Schedule, CreditCard, Smartphone, AccountBalance, Search, FilterList,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, AttachMoney,
  Business, Person, Receipt, DateRange, CalendarToday, MoreVert,
  Visibility, GetApp, Print, ContentCopy, Info, Description,
  VerifiedUser, Block, HourglassEmpty, Payment, MonetizationOn,
  SwapHoriz, TrendingFlat, Close, Sort, KeyboardArrowDown,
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
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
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

const FilterChip = styled(Chip)({
  background: COLORS.background.paper,
  border: `1px solid ${COLORS.border.main}`,
  color: '#fff',
  '&:hover': {
    background: COLORS.primary.bg,
    borderColor: COLORS.primary.main,
  },
});

const TransactionRow = styled(TableRow)({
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

// Mock Transaction Data
const TRANSACTION_SUMMARY = {
  totalTransactions: { value: 62340, change: 18.5, trend: 'up' },
  totalAmount: { value: 124567800, change: 24.8, trend: 'up' },
  successfulTransactions: { value: 58912, percentage: 94.5, change: 2.3, trend: 'up' },
  failedTransactions: { value: 3428, percentage: 5.5, change: -18.5, trend: 'down' },
};

const TRANSACTIONS = [
  {
    id: 'TXN-2024-062340',
    timestamp: '2024-12-29T15:45:23',
    company: 'TCS',
    companyEmail: 'payments@tcs.com',
    plan: 'Enterprise Pro',
    amount: 25000,
    method: 'Credit Card',
    cardLast4: '4242',
    status: 'success',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQqK9p8qXPrR',
    processingTime: 2.1,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062339',
    timestamp: '2024-12-29T15:42:18',
    company: 'Infosys',
    companyEmail: 'billing@infosys.com',
    plan: 'Premium Plus',
    amount: 12000,
    method: 'UPI',
    upiId: 'infosys@paytm',
    status: 'success',
    gateway: 'Stripe',
    gatewayTxnId: 'ch_3QKLmxBsF4JHhz32',
    processingTime: 1.8,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062338',
    timestamp: '2024-12-29T15:38:45',
    company: 'Wipro',
    companyEmail: 'accounts@wipro.com',
    plan: 'Business',
    amount: 5000,
    method: 'Net Banking',
    bankName: 'HDFC Bank',
    status: 'pending',
    gateway: 'PayU',
    gatewayTxnId: 'PAYU_2024_8756432',
    processingTime: null,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062337',
    timestamp: '2024-12-29T15:35:12',
    company: 'HCL',
    companyEmail: 'finance@hcl.com',
    plan: 'Standard',
    amount: 2700,
    method: 'Debit Card',
    cardLast4: '5678',
    status: 'success',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQpH8o7wYOqQ',
    processingTime: 2.3,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062336',
    timestamp: '2024-12-29T15:32:08',
    company: 'Tech Mahindra',
    companyEmail: 'payments@techmahindra.com',
    plan: 'Enterprise Pro',
    amount: 25000,
    method: 'Credit Card',
    cardLast4: '9012',
    status: 'failed',
    gateway: 'Stripe',
    gatewayTxnId: 'ch_3QKLmxBsF4JHhz31',
    failureReason: 'Insufficient Funds',
    processingTime: 1.9,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062335',
    timestamp: '2024-12-29T15:28:55',
    company: 'Accenture',
    companyEmail: 'billing@accenture.com',
    plan: 'Premium',
    amount: 8500,
    method: 'UPI',
    upiId: 'accenture@okaxis',
    status: 'success',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQoG7n6vXNpP',
    processingTime: 1.7,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062334',
    timestamp: '2024-12-29T15:25:33',
    company: 'Cognizant',
    companyEmail: 'accounts@cognizant.com',
    plan: 'Business Plus',
    amount: 6500,
    method: 'Credit Card',
    cardLast4: '3456',
    status: 'success',
    gateway: 'PayU',
    gatewayTxnId: 'PAYU_2024_8756431',
    processingTime: 2.5,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062333',
    timestamp: '2024-12-29T15:22:19',
    company: 'Capgemini',
    companyEmail: 'finance@capgemini.com',
    plan: 'Standard',
    amount: 2700,
    method: 'Debit Card',
    cardLast4: '7890',
    status: 'success',
    gateway: 'Stripe',
    gatewayTxnId: 'ch_3QKLmxBsF4JHhz30',
    processingTime: 2.0,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062332',
    timestamp: '2024-12-29T15:18:45',
    company: 'IBM',
    companyEmail: 'payments@ibm.com',
    plan: 'Enterprise',
    amount: 18000,
    method: 'Net Banking',
    bankName: 'ICICI Bank',
    status: 'failed',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQnF6m5uWMoO',
    failureReason: 'Card Declined',
    processingTime: 2.8,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062331',
    timestamp: '2024-12-29T15:15:12',
    company: 'Oracle',
    companyEmail: 'billing@oracle.com',
    plan: 'Premium Plus',
    amount: 12000,
    method: 'UPI',
    upiId: 'oracle@ybl',
    status: 'success',
    gateway: 'PayU',
    gatewayTxnId: 'PAYU_2024_8756430',
    processingTime: 1.6,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062330',
    timestamp: '2024-12-29T15:12:08',
    company: 'SAP',
    companyEmail: 'accounts@sap.com',
    plan: 'Business',
    amount: 5000,
    method: 'Credit Card',
    cardLast4: '2345',
    status: 'success',
    gateway: 'Stripe',
    gatewayTxnId: 'ch_3QKLmxBsF4JHhz29',
    processingTime: 1.9,
    currency: 'INR',
  },
  {
    id: 'TXN-2024-062329',
    timestamp: '2024-12-29T15:08:45',
    company: 'Microsoft',
    companyEmail: 'finance@microsoft.com',
    plan: 'Enterprise Pro',
    amount: 25000,
    method: 'Net Banking',
    bankName: 'SBI',
    status: 'pending',
    gateway: 'Razorpay',
    gatewayTxnId: 'pay_NjkQmE5l4tVLnN',
    processingTime: null,
    currency: 'INR',
  },
];

// Main Component
const TransactionHistory = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [gatewayFilter, setGatewayFilter] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  const filteredTransactions = useMemo(() => {
    return TRANSACTIONS.filter(txn => {
      const matchesSearch = 
        txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.companyEmail.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || txn.status === statusFilter;
      const matchesMethod = methodFilter === 'all' || txn.method === methodFilter;
      const matchesGateway = gatewayFilter === 'all' || txn.gateway === gatewayFilter;

      return matchesSearch && matchesStatus && matchesMethod && matchesGateway;
    });
  }, [searchQuery, statusFilter, methodFilter, gatewayFilter]);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting transaction history...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Transaction data refreshed', severity: 'success' });
  };

  const handleViewDetails = (transaction) => {
    setSelectedTransaction(transaction);
    setDetailsDrawerOpen(true);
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

  const getMethodIcon = (method) => {
    if (method === 'Credit Card' || method === 'Debit Card') return <CreditCard />;
    if (method === 'UPI') return <Smartphone />;
    if (method === 'Net Banking') return <AccountBalance />;
    return <Payment />;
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
                  <History sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Transaction History
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Complete transaction records with advanced filtering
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

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total Transactions', 
              data: TRANSACTION_SUMMARY.totalTransactions, 
              icon: <Receipt />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Total Amount', 
              data: TRANSACTION_SUMMARY.totalAmount, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
              format: 'currency',
            },
            { 
              label: 'Successful', 
              data: TRANSACTION_SUMMARY.successfulTransactions, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              showPercentage: true,
            },
            { 
              label: 'Failed', 
              data: TRANSACTION_SUMMARY.failedTransactions, 
              icon: <Cancel />, 
              color: COLORS.error.main,
              showPercentage: true,
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` : metric.data.value.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                      {metric.label}
                      {metric.showPercentage && ` (${metric.data.percentage}%)`}
                    </Typography>
                    {metric.data.change && (
                      <Chip 
                        label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                        size="small"
                        sx={{ 
                          background: metric.data.trend === 'up' ? COLORS.success.bg : COLORS.error.bg,
                          color: metric.data.trend === 'up' ? COLORS.success.main : COLORS.error.main,
                          height: 20,
                          fontWeight: 700,
                        }}
                      />
                    )}
                  </Box>
                  <Avatar sx={{ width: 56, height: 56, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                </Stack>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Filters Section */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search by ID, company, or email..."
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

            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <Select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    displayEmpty
                    sx={{
                      color: '#fff',
                      borderRadius: RADIUS.md,
                      background: COLORS.background.secondary,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="all">All Status</MenuItem>
                    <MenuItem value="success">Success</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="failed">Failed</MenuItem>
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <Select
                    value={methodFilter}
                    onChange={(e) => setMethodFilter(e.target.value)}
                    displayEmpty
                    sx={{
                      color: '#fff',
                      borderRadius: RADIUS.md,
                      background: COLORS.background.secondary,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="all">All Methods</MenuItem>
                    <MenuItem value="Credit Card">Credit Card</MenuItem>
                    <MenuItem value="Debit Card">Debit Card</MenuItem>
                    <MenuItem value="UPI">UPI</MenuItem>
                    <MenuItem value="Net Banking">Net Banking</MenuItem>
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <Select
                    value={gatewayFilter}
                    onChange={(e) => setGatewayFilter(e.target.value)}
                    displayEmpty
                    sx={{
                      color: '#fff',
                      borderRadius: RADIUS.md,
                      background: COLORS.background.secondary,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="all">All Gateways</MenuItem>
                    <MenuItem value="Razorpay">Razorpay</MenuItem>
                    <MenuItem value="Stripe">Stripe</MenuItem>
                    <MenuItem value="PayU">PayU</MenuItem>
                    <MenuItem value="Paytm">Paytm</MenuItem>
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <Select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    displayEmpty
                    sx={{
                      color: '#fff',
                      borderRadius: RADIUS.md,
                      background: COLORS.background.secondary,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="today">Today</MenuItem>
                    <MenuItem value="week">This Week</MenuItem>
                    <MenuItem value="month">This Month</MenuItem>
                    <MenuItem value="quarter">This Quarter</MenuItem>
                    <MenuItem value="year">This Year</MenuItem>
                    <MenuItem value="custom">Custom Range</MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </Grid>
          </Grid>

          {/* Active Filters */}
          {(statusFilter !== 'all' || methodFilter !== 'all' || gatewayFilter !== 'all' || searchQuery) && (
            <Box sx={{ mt: 2 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, lineHeight: '32px' }}>
                  Active Filters:
                </Typography>
                {searchQuery && (
                  <FilterChip
                    label={`Search: "${searchQuery}"`}
                    onDelete={() => setSearchQuery('')}
                    size="small"
                  />
                )}
                {statusFilter !== 'all' && (
                  <FilterChip
                    label={`Status: ${statusFilter}`}
                    onDelete={() => setStatusFilter('all')}
                    size="small"
                  />
                )}
                {methodFilter !== 'all' && (
                  <FilterChip
                    label={`Method: ${methodFilter}`}
                    onDelete={() => setMethodFilter('all')}
                    size="small"
                  />
                )}
                {gatewayFilter !== 'all' && (
                  <FilterChip
                    label={`Gateway: ${gatewayFilter}`}
                    onDelete={() => setGatewayFilter('all')}
                    size="small"
                  />
                )}
                <Button
                  size="small"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                    setMethodFilter('all');
                    setGatewayFilter('all');
                  }}
                  sx={{ color: COLORS.error.main, textTransform: 'none' }}
                >
                  Clear All
                </Button>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Transactions Table */}
        <GlassCard>
          <Box sx={{ p: 3, borderBottom: `1px solid ${COLORS.border.main}` }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Transactions ({filteredTransactions.length})
              </Typography>
              <Stack direction="row" spacing={2}>
                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    sx={{
                      color: '#fff',
                      borderRadius: RADIUS.md,
                      background: COLORS.background.secondary,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="newest">Newest First</MenuItem>
                    <MenuItem value="oldest">Oldest First</MenuItem>
                    <MenuItem value="amount-high">Amount: High to Low</MenuItem>
                    <MenuItem value="amount-low">Amount: Low to High</MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            </Stack>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell padding="checkbox">
                    <Checkbox sx={{ color: COLORS.text.tertiary }} />
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transaction ID</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date & Time</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Method</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Gateway</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTransactions.map((txn, i) => (
                  <TransactionRow key={txn.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                    <TableCell padding="checkbox">
                      <Checkbox sx={{ color: COLORS.text.tertiary }} />
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                        {txn.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                        {new Date(txn.timestamp).toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        {new Date(txn.timestamp).toLocaleTimeString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                          <Business sx={{ fontSize: 16 }} />
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                            {txn.company}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {txn.companyEmail}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={txn.plan}
                        size="small"
                        sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1rem' }}>
                        ₹{txn.amount.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 28, height: 28, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                          {getMethodIcon(txn.method)}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {txn.method}
                          </Typography>
                          {txn.cardLast4 && (
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              ****{txn.cardLast4}
                            </Typography>
                          )}
                          {txn.upiId && (
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {txn.upiId}
                            </Typography>
                          )}
                          {txn.bankName && (
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {txn.bankName}
                            </Typography>
                          )}
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        {txn.gateway}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getStatusIcon(txn.status)}
                        label={txn.status}
                        size="small"
                        sx={{
                          background: alpha(getStatusColor(txn.status), 0.15),
                          color: getStatusColor(txn.status),
                          border: `1px solid ${getStatusColor(txn.status)}`,
                          fontWeight: 700,
                          textTransform: 'capitalize',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleViewDetails(txn)}
                        sx={{ color: COLORS.primary.main }}
                      >
                        <Visibility />
                      </IconButton>
                    </TableCell>
                  </TransactionRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredTransactions.length === 0 && (
            <Box sx={{ p: 8, textAlign: 'center' }}>
              <Avatar sx={{ width: 80, height: 80, background: alpha(COLORS.text.tertiary, 0.1), color: COLORS.text.tertiary, margin: '0 auto', mb: 2 }}>
                <Receipt sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                No Transactions Found
              </Typography>
              <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                Try adjusting your filters or search criteria
              </Typography>
            </Box>
          )}
        </GlassCard>

        {/* Transaction Details Drawer */}
        <Drawer
          anchor="right"
          open={detailsDrawerOpen}
          onClose={() => setDetailsDrawerOpen(false)}
          PaperProps={{
            sx: {
              width: 500,
              background: COLORS.background.paper,
              borderLeft: `1px solid ${COLORS.border.main}`,
            },
          }}
        >
          {selectedTransaction && (
            <Box sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Transaction Details
                </Typography>
                <IconButton onClick={() => setDetailsDrawerOpen(false)} sx={{ color: COLORS.text.tertiary }}>
                  <Close />
                </IconButton>
              </Stack>

              <Stack spacing={3}>
                {/* Status Badge */}
                <Paper sx={{ p: 3, background: alpha(getStatusColor(selectedTransaction.status), 0.1), border: `1px solid ${getStatusColor(selectedTransaction.status)}`, borderRadius: RADIUS.lg }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ width: 56, height: 56, background: alpha(getStatusColor(selectedTransaction.status), 0.2), color: getStatusColor(selectedTransaction.status) }}>
                      {getStatusIcon(selectedTransaction.status)}
                    </Avatar>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', mb: 0.5, textTransform: 'capitalize' }}>
                        {selectedTransaction.status}
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Transaction Status
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                {/* Transaction Info */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Transaction ID
                      </Typography>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                        {selectedTransaction.id}
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Amount
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                        ₹{selectedTransaction.amount.toLocaleString()}
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Date & Time
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {new Date(selectedTransaction.timestamp).toLocaleString()}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                {/* Company Info */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Company Information
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Company Name
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedTransaction.company}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Email
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedTransaction.companyEmail}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Plan
                      </Typography>
                      <Chip 
                        label={selectedTransaction.plan}
                        size="small"
                        sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                      />
                    </Box>
                  </Stack>
                </Paper>

                {/* Payment Info */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Payment Information
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Payment Method
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedTransaction.method}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Gateway
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedTransaction.gateway}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Gateway Transaction ID
                      </Typography>
                      <Typography sx={{ color: COLORS.info.main, fontWeight: 600, fontFamily: 'monospace', fontSize: '0.875rem' }}>
                        {selectedTransaction.gatewayTxnId}
                      </Typography>
                    </Box>
                    {selectedTransaction.processingTime && (
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Processing Time
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedTransaction.processingTime}s
                        </Typography>
                      </Box>
                    )}
                    {selectedTransaction.failureReason && (
                      <Box>
                        <Alert severity="error" sx={{ background: alpha(COLORS.error.main, 0.1) }}>
                          <AlertTitle>Failure Reason</AlertTitle>
                          {selectedTransaction.failureReason}
                        </Alert>
                      </Box>
                    )}
                  </Stack>
                </Paper>

                {/* Actions */}
                <Stack spacing={2}>
                  <PrimaryButton startIcon={<Print />} fullWidth>
                    Print Receipt
                  </PrimaryButton>
                  <SecondaryButton startIcon={<GetApp />} fullWidth>
                    Download Invoice
                  </SecondaryButton>
                  <SecondaryButton startIcon={<ContentCopy />} fullWidth>
                    Copy Transaction ID
                  </SecondaryButton>
                </Stack>
              </Stack>
            </Box>
          )}
        </Drawer>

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

export default TransactionHistory;