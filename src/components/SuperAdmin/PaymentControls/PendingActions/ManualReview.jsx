/**
 * ============================================================
 * 🔍 MANUAL REVIEW - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive manual review system with:
 * - Flagged transaction review
 * - Anomaly detection
 * - Risk scoring
 * - Pattern analysis
 * - Fraud prevention
 * - Verification workflows
 * - Review history
 * - Automated flagging rules
 * - Investigation tools
 * - Decision tracking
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
  ListItemIcon, ListItemText, Checkbox, Badge, Stepper, Step, StepLabel,
  CircularProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Search as SearchIcon, Visibility, CheckCircle, Cancel, Flag,
  Warning, Security, Psychology, Shield, Speed, Assessment,
  TrendingUp, TrendingDown, AttachMoney, People, Business,
  LocationOn, DateRange, Schedule, History, Info, Error as ErrorIcon,
  CloudDownload, Refresh, FilterList, PriorityHigh, LocalOffer,
  CreditCard, AccountBalance, MonetizationOn, BarChart, Timeline,
  FiberManualRecord, Fingerprint, VpnKey, Lock, LockOpen,
  ThumbUp, ThumbDown, Report, QuestionMark, RemoveRedEye,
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

const ReviewRow = styled(TableRow)({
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

const ApproveButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '8px 20px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.success,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.success.main, 0.3)}` },
});

const RejectButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '8px 20px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.error,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.error.main, 0.3)}` },
});

// Mock Review Data
const REVIEW_METRICS = {
  pendingReviews: { value: 24, change: -18.5, trend: 'down' },
  highRiskFlags: { value: 8, change: -25.0, trend: 'down' },
  avgReviewTime: { value: 4.5, change: -15.3, trend: 'down' }, // hours
  approvalRate: { value: 82.3, change: 3.8, trend: 'up' },
};

const FLAGGED_TRANSACTIONS = [
  {
    id: 'rev-001',
    reviewId: 'REV-2024-3456',
    transactionId: 'TXN-2024-062350',
    company: 'NewTech Startup',
    contactEmail: 'founder@newtech.com',
    amount: 150000,
    plan: 'Enterprise Pro',
    flaggedDate: '2024-12-29T11:30:00',
    flagReason: 'First-time high-value transaction',
    riskScore: 72,
    riskLevel: 'high',
    priority: 'high',
    status: 'pending_review',
    ipAddress: '203.0.113.42',
    location: 'Mumbai, Maharashtra, IN',
    deviceFingerprint: 'fp_d8f7e6c5b4a3',
    paymentMethod: 'Credit Card',
    cardBrand: 'Visa',
    cardLast4: '9876',
    cardCountry: 'IN',
    velocity: {
      transactionsLast24h: 1,
      transactionsLast7d: 1,
      totalSpent24h: 150000,
      totalSpent7d: 150000,
    },
    accountAge: 2, // days
    previousTransactions: 0,
    emailVerified: true,
    phoneVerified: false,
    anomalyFlags: [
      'New customer with high-value transaction',
      'Account created less than 7 days ago',
      'Phone verification pending',
    ],
  },
  {
    id: 'rev-002',
    reviewId: 'REV-2024-3457',
    transactionId: 'TXN-2024-062351',
    company: 'Digital Solutions Inc',
    contactEmail: 'payments@digitalsol.com',
    amount: 95000,
    plan: 'Premium Plus',
    flaggedDate: '2024-12-29T10:15:00',
    flagReason: 'Unusual payment pattern',
    riskScore: 58,
    riskLevel: 'medium',
    priority: 'medium',
    status: 'under_review',
    ipAddress: '198.51.100.89',
    location: 'Bangalore, Karnataka, IN',
    deviceFingerprint: 'fp_a9b8c7d6e5f4',
    paymentMethod: 'Credit Card',
    cardBrand: 'Mastercard',
    cardLast4: '4321',
    cardCountry: 'IN',
    velocity: {
      transactionsLast24h: 3,
      transactionsLast7d: 5,
      totalSpent24h: 285000,
      totalSpent7d: 475000,
    },
    accountAge: 45,
    previousTransactions: 4,
    emailVerified: true,
    phoneVerified: true,
    anomalyFlags: [
      'Multiple transactions in short time period',
      'Higher than typical transaction amount',
    ],
    reviewedBy: 'Admin: Sarah Johnson',
    reviewStarted: '2024-12-29T10:30:00',
  },
  {
    id: 'rev-003',
    reviewId: 'REV-2024-3458',
    transactionId: 'TXN-2024-062352',
    company: 'Global Enterprises',
    contactEmail: 'billing@globalent.com',
    amount: 200000,
    plan: 'Enterprise Pro',
    flaggedDate: '2024-12-29T09:45:00',
    flagReason: 'Geographic anomaly',
    riskScore: 65,
    riskLevel: 'medium',
    priority: 'high',
    status: 'pending_review',
    ipAddress: '192.0.2.123',
    location: 'Singapore',
    deviceFingerprint: 'fp_z1y2x3w4v5u6',
    paymentMethod: 'Credit Card',
    cardBrand: 'American Express',
    cardLast4: '8765',
    cardCountry: 'US',
    velocity: {
      transactionsLast24h: 1,
      transactionsLast7d: 1,
      totalSpent24h: 200000,
      totalSpent7d: 200000,
    },
    accountAge: 120,
    previousTransactions: 8,
    emailVerified: true,
    phoneVerified: true,
    anomalyFlags: [
      'Transaction from new geographic location',
      'Card country differs from user location',
      'International card usage',
    ],
  },
  {
    id: 'rev-004',
    reviewId: 'REV-2024-3459',
    transactionId: 'TXN-2024-062353',
    company: 'QuickStart LLC',
    contactEmail: 'admin@quickstart.com',
    amount: 75000,
    plan: 'Business',
    flaggedDate: '2024-12-29T08:20:00',
    flagReason: 'Device fingerprint mismatch',
    riskScore: 48,
    riskLevel: 'low',
    priority: 'medium',
    status: 'pending_review',
    ipAddress: '203.0.113.78',
    location: 'Delhi, Delhi, IN',
    deviceFingerprint: 'fp_n7m8o9p0q1r2',
    paymentMethod: 'UPI',
    upiId: 'quickstart@okaxis',
    velocity: {
      transactionsLast24h: 1,
      transactionsLast7d: 2,
      totalSpent24h: 75000,
      totalSpent7d: 150000,
    },
    accountAge: 180,
    previousTransactions: 15,
    emailVerified: true,
    phoneVerified: true,
    anomalyFlags: [
      'Payment from new device',
      'Device fingerprint not recognized',
    ],
  },
  {
    id: 'rev-005',
    reviewId: 'REV-2024-3460',
    transactionId: 'TXN-2024-062354',
    company: 'Secure Systems',
    contactEmail: 'finance@securesys.com',
    amount: 120000,
    plan: 'Premium Plus',
    flaggedDate: '2024-12-28T16:30:00',
    flagReason: 'Velocity check triggered',
    riskScore: 42,
    riskLevel: 'low',
    priority: 'low',
    status: 'approved',
    ipAddress: '198.51.100.45',
    location: 'Hyderabad, Telangana, IN',
    deviceFingerprint: 'fp_s3t4u5v6w7x8',
    paymentMethod: 'Credit Card',
    cardBrand: 'Visa',
    cardLast4: '5432',
    cardCountry: 'IN',
    velocity: {
      transactionsLast24h: 2,
      transactionsLast7d: 4,
      totalSpent24h: 240000,
      totalSpent7d: 480000,
    },
    accountAge: 250,
    previousTransactions: 22,
    emailVerified: true,
    phoneVerified: true,
    anomalyFlags: [
      'Multiple transactions within 24 hours',
    ],
    reviewedBy: 'Admin: Mike Chen',
    reviewCompleted: '2024-12-29T09:00:00',
    reviewDecision: 'approved',
    reviewNotes: 'Legitimate business activity, customer verified via phone',
  },
];

const FLAG_REASONS = [
  { reason: 'First-time high-value transaction', count: 45, approvalRate: 78, avgRiskScore: 68 },
  { reason: 'Unusual payment pattern', count: 38, approvalRate: 82, avgRiskScore: 55 },
  { reason: 'Geographic anomaly', count: 32, approvalRate: 85, avgRiskScore: 62 },
  { reason: 'Device fingerprint mismatch', count: 28, approvalRate: 88, avgRiskScore: 48 },
  { reason: 'Velocity check triggered', count: 22, approvalRate: 92, avgRiskScore: 42 },
  { reason: 'Card verification failed', count: 18, approvalRate: 65, avgRiskScore: 75 },
];

const REVIEW_STATISTICS = [
  { period: 'Today', pending: 24, approved: 15, rejected: 3, total: 42, avgTime: 4.5 },
  { period: 'Yesterday', pending: 0, approved: 28, rejected: 5, total: 33, avgTime: 5.2 },
  { period: 'This Week', pending: 24, approved: 112, rejected: 18, total: 154, avgTime: 4.8 },
  { period: 'Last Week', pending: 0, approved: 98, rejected: 22, total: 120, avgTime: 5.6 },
  { period: 'This Month', pending: 24, approved: 456, rejected: 68, total: 548, avgTime: 5.1 },
  { period: 'Last Month', pending: 0, approved: 423, rejected: 71, total: 494, avgTime: 6.2 },
];

const RISK_INDICATORS = [
  { indicator: 'High-value new customer', count: 12, severity: 'high' },
  { indicator: 'Multiple failed attempts', count: 8, severity: 'critical' },
  { indicator: 'Geographic mismatch', count: 15, severity: 'medium' },
  { indicator: 'Rapid succession payments', count: 10, severity: 'medium' },
  { indicator: 'Unverified contact info', count: 6, severity: 'low' },
];

// Main Component
const ManualReview = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

  const [reviewNotes, setReviewNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredReviews = useMemo(() => {
    return FLAGGED_TRANSACTIONS.filter(review => {
      const matchesSearch = 
        review.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.reviewId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
      const matchesRisk = riskFilter === 'all' || review.riskLevel === riskFilter;

      return matchesSearch && matchesStatus && matchesRisk;
    });
  }, [searchQuery, statusFilter, riskFilter]);

  const handleViewDetails = (review) => {
    setSelectedReview(review);
    setDetailsDialogOpen(true);
  };

  const handleApprove = () => {
    setSnackbar({ open: true, message: 'Transaction approved', severity: 'success' });
    setApproveDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleReject = () => {
    setSnackbar({ open: true, message: 'Transaction rejected', severity: 'info' });
    setRejectDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting review data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Review data refreshed', severity: 'success' });
  };

  const getRiskColor = (level) => {
    if (level === 'critical' || level === 'high') return COLORS.error.main;
    if (level === 'medium') return COLORS.warning.main;
    if (level === 'low') return COLORS.success.main;
    return COLORS.text.tertiary;
  };

  const getStatusColor = (status) => {
    if (status === 'approved') return COLORS.success.main;
    if (status === 'rejected') return COLORS.error.main;
    if (status === 'pending_review') return COLORS.warning.main;
    if (status === 'under_review') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return COLORS.error.main;
    if (priority === 'medium') return COLORS.warning.main;
    if (priority === 'low') return COLORS.info.main;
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
                  <Psychology sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Manual Review
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Review flagged transactions and anomalies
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
              label: 'Pending Reviews', 
              data: REVIEW_METRICS.pendingReviews, 
              icon: <Flag />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'High Risk Flags', 
              data: REVIEW_METRICS.highRiskFlags, 
              icon: <Warning />, 
              color: COLORS.error.main,
            },
            { 
              label: 'Avg Review Time', 
              data: REVIEW_METRICS.avgReviewTime, 
              icon: <Speed />, 
              color: COLORS.info.main,
              suffix: ' hrs',
            },
            { 
              label: 'Approval Rate', 
              data: REVIEW_METRICS.approvalRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              suffix: '%',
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
                  {`${metric.data.value}${metric.suffix || ''}`}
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
            <Tab label="Review Queue" />
            <Tab label="Risk Analysis" />
            <Tab label="Statistics" />
          </Tabs>

          {/* Review Queue Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by company or review ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: COLORS.text.tertiary }} />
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
                      <MenuItem value="pending_review">Pending Review</MenuItem>
                      <MenuItem value="under_review">Under Review</MenuItem>
                      <MenuItem value="approved">Approved</MenuItem>
                      <MenuItem value="rejected">Rejected</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={riskFilter}
                      onChange={(e) => setRiskFilter(e.target.value)}
                      sx={{
                        color: '#fff',
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="all">All Risk Levels</MenuItem>
                      <MenuItem value="high">High Risk</MenuItem>
                      <MenuItem value="medium">Medium Risk</MenuItem>
                      <MenuItem value="low">Low Risk</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport} fullWidth sx={{ height: '40px' }}>
                    Export
                  </PrimaryButton>
                </Grid>
              </Grid>

              {/* Review Table */}
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox sx={{ color: COLORS.text.tertiary }} />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Review ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Risk Score</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Flag Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Flagged</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredReviews.map((review, i) => (
                      <ReviewRow key={review.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox sx={{ color: COLORS.text.tertiary }} />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {review.reviewId}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {review.transactionId}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Business sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                {review.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {review.location}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1rem' }}>
                            ₹{review.amount.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {review.plan}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                              <CircularProgress 
                                variant="determinate" 
                                value={review.riskScore}
                                size={40}
                                sx={{ 
                                  color: getRiskColor(review.riskLevel),
                                  '& .MuiCircularProgress-circle': {
                                    strokeLinecap: 'round',
                                  },
                                }}
                              />
                              <Box
                                sx={{
                                  top: 0,
                                  left: 0,
                                  bottom: 0,
                                  right: 0,
                                  position: 'absolute',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <Typography variant="caption" sx={{ color: getRiskColor(review.riskLevel), fontWeight: 700 }}>
                                  {review.riskScore}
                                </Typography>
                              </Box>
                            </Box>
                            <Chip 
                              label={review.riskLevel}
                              size="small"
                              sx={{ 
                                background: alpha(getRiskColor(review.riskLevel), 0.15),
                                color: getRiskColor(review.riskLevel),
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {review.flagReason}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {review.anomalyFlags.length} anomalies detected
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={review.priority}
                            size="small"
                            sx={{ 
                              background: alpha(getPriorityColor(review.priority), 0.15),
                              color: getPriorityColor(review.priority),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={review.status.replace('_', ' ')}
                            size="small"
                            sx={{ 
                              background: alpha(getStatusColor(review.status), 0.15),
                              color: getStatusColor(review.status),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                            {new Date(review.flaggedDate).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {Math.floor((new Date() - new Date(review.flaggedDate)) / (1000 * 60 * 60))} hours ago
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="View Details">
                              <IconButton 
                                size="small"
                                onClick={() => handleViewDetails(review)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <RemoveRedEye sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            {(review.status === 'pending_review' || review.status === 'under_review') && (
                              <>
                                <Tooltip title="Approve">
                                  <IconButton 
                                    size="small"
                                    onClick={() => {
                                      setSelectedReview(review);
                                      setApproveDialogOpen(true);
                                    }}
                                    sx={{ color: COLORS.success.main }}
                                  >
                                    <CheckCircle sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Reject">
                                  <IconButton 
                                    size="small"
                                    onClick={() => {
                                      setSelectedReview(review);
                                      setRejectDialogOpen(true);
                                    }}
                                    sx={{ color: COLORS.error.main }}
                                  >
                                    <Cancel sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              </>
                            )}
                          </Stack>
                        </TableCell>
                      </ReviewRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Risk Indicators */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                  Common Risk Indicators
                </Typography>
                <Grid container spacing={2}>
                  {RISK_INDICATORS.map((risk, i) => (
                    <Grid item xs={6} md={2.4} key={i}>
                      <Paper sx={{ 
                        p: 2, 
                        background: COLORS.background.secondary, 
                        border: `1px solid ${COLORS.border.main}`,
                        borderRadius: RADIUS.lg,
                        textAlign: 'center',
                      }}>
                        <Badge 
                          badgeContent={risk.count} 
                          color="error"
                          sx={{
                            '& .MuiBadge-badge': {
                              background: getRiskColor(risk.severity),
                            },
                          }}
                        >
                          <Avatar sx={{ 
                            width: 40, 
                            height: 40, 
                            background: alpha(getRiskColor(risk.severity), 0.15), 
                            color: getRiskColor(risk.severity),
                            margin: '0 auto',
                          }}>
                            <Shield />
                          </Avatar>
                        </Badge>
                        <Typography sx={{ color: '#fff', fontWeight: 600, mt: 1, fontSize: '0.875rem' }}>
                          {risk.indicator}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Box>
          )}

          {/* Risk Analysis Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Flag Reason Analysis
              </Typography>
              <Stack spacing={2.5}>
                {FLAG_REASONS.map((reason, i) => (
                  <Paper 
                    key={i}
                    sx={{ 
                      p: 3, 
                      background: COLORS.background.secondary, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.lg,
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <Grid container spacing={3} alignItems="center">
                      <Grid item xs={12} md={5}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ 
                            width: 48, 
                            height: 48, 
                            background: alpha(COLORS.warning.main, 0.15), 
                            color: COLORS.warning.main,
                            fontWeight: 700,
                          }}>
                            {reason.count}
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                              {reason.reason}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Avg Risk Score: {reason.avgRiskScore}
                            </Typography>
                          </Box>
                        </Stack>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            Approval Rate
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                            {reason.approvalRate}%
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Success Rate
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {reason.approvalRate}%
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={reason.approvalRate}
                            sx={{ 
                              height: 12, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.default,
                              '& .MuiLinearProgress-bar': { 
                                background: reason.approvalRate >= 85 ? COLORS.success.main : 
                                           reason.approvalRate >= 75 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            </Box>
          )}

          {/* Statistics Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Review Statistics
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Period</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Pending</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Approved</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rejected</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Approval Rate</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time (hrs)</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {REVIEW_STATISTICS.map((stat, i) => {
                      const approvalRate = stat.total > 0 ? ((stat.approved / (stat.approved + stat.rejected)) * 100).toFixed(1) : 0;
                      
                      return (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {stat.period}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={stat.pending}
                              size="small"
                              sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={stat.approved}
                              size="small"
                              sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={stat.rejected}
                              size="small"
                              sx={{ background: COLORS.error.bg, color: COLORS.error.main, fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            {stat.total}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ 
                                color: approvalRate >= 85 ? COLORS.success.main : 
                                       approvalRate >= 75 ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700,
                              }}>
                                {approvalRate}%
                              </Typography>
                              <Box sx={{ width: 80 }}>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={parseFloat(approvalRate)}
                                  sx={{ 
                                    height: 6, 
                                    borderRadius: RADIUS.xs,
                                    background: COLORS.background.secondary,
                                    '& .MuiLinearProgress-bar': { 
                                      background: approvalRate >= 85 ? COLORS.success.main : 
                                                 approvalRate >= 75 ? COLORS.warning.main : COLORS.error.main 
                                    },
                                  }}
                                />
                              </Box>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            {stat.avgTime}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </GlassCard>

        {/* Details Dialog */}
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
          {selectedReview && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      {selectedReview.reviewId}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {selectedReview.company}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      label={selectedReview.priority}
                      sx={{ 
                        background: alpha(getPriorityColor(selectedReview.priority), 0.15),
                        color: getPriorityColor(selectedReview.priority),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                    <Chip 
                      label={`Risk: ${selectedReview.riskScore}`}
                      sx={{ 
                        background: alpha(getRiskColor(selectedReview.riskLevel), 0.15),
                        color: getRiskColor(selectedReview.riskLevel),
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {/* Transaction Details */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Transaction Details
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Amount
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.5rem' }}>
                          ₹{selectedReview.amount.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Plan
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '1.1rem' }}>
                          {selectedReview.plan}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Transaction ID
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                          {selectedReview.transactionId}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Risk Assessment */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Risk Assessment
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Risk Score
                        </Typography>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Typography sx={{ color: getRiskColor(selectedReview.riskLevel), fontWeight: 700, fontSize: '1.5rem' }}>
                            {selectedReview.riskScore}
                          </Typography>
                          <LinearProgress 
                            variant="determinate" 
                            value={selectedReview.riskScore}
                            sx={{ 
                              flex: 1,
                              height: 8, 
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.default,
                              '& .MuiLinearProgress-bar': { background: getRiskColor(selectedReview.riskLevel) },
                            }}
                          />
                        </Stack>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Risk Level
                        </Typography>
                        <Chip 
                          label={selectedReview.riskLevel}
                          size="small"
                          sx={{ 
                            background: alpha(getRiskColor(selectedReview.riskLevel), 0.15),
                            color: getRiskColor(selectedReview.riskLevel),
                            textTransform: 'capitalize',
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                          Detected Anomalies
                        </Typography>
                        <Stack spacing={1}>
                          {selectedReview.anomalyFlags.map((flag, idx) => (
                            <Alert 
                              key={idx}
                              severity="warning" 
                              icon={<Warning />}
                              sx={{ 
                                background: alpha(COLORS.warning.main, 0.1),
                                '& .MuiAlert-icon': { color: COLORS.warning.main },
                              }}
                            >
                              {flag}
                            </Alert>
                          ))}
                        </Stack>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Payment Information */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Payment Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Payment Method
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedReview.paymentMethod}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Card Details
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedReview.cardBrand} •••• {selectedReview.cardLast4}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Card Country
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedReview.cardCountry}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Location
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedReview.location}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Customer Information */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Customer Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Account Age
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                          {selectedReview.accountAge} days
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Previous Transactions
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {selectedReview.previousTransactions}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Email Verified
                        </Typography>
                        <Chip 
                          icon={selectedReview.emailVerified ? <CheckCircle /> : <Cancel />}
                          label={selectedReview.emailVerified ? 'Yes' : 'No'}
                          size="small"
                          sx={{ 
                            background: selectedReview.emailVerified ? COLORS.success.bg : COLORS.error.bg,
                            color: selectedReview.emailVerified ? COLORS.success.main : COLORS.error.main,
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Phone Verified
                        </Typography>
                        <Chip 
                          icon={selectedReview.phoneVerified ? <CheckCircle /> : <Cancel />}
                          label={selectedReview.phoneVerified ? 'Yes' : 'No'}
                          size="small"
                          sx={{ 
                            background: selectedReview.phoneVerified ? COLORS.success.bg : COLORS.error.bg,
                            color: selectedReview.phoneVerified ? COLORS.success.main : COLORS.error.main,
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Velocity Checks */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Velocity Analysis
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Transactions (24h)
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          {selectedReview.velocity.transactionsLast24h}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Total Spent (24h)
                        </Typography>
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          ₹{(selectedReview.velocity.totalSpent24h / 1000).toFixed(0)}K
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Transactions (7d)
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          {selectedReview.velocity.transactionsLast7d}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Total Spent (7d)
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          ₹{(selectedReview.velocity.totalSpent7d / 1000).toFixed(0)}K
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
                {(selectedReview.status === 'pending_review' || selectedReview.status === 'under_review') && (
                  <>
                    <RejectButton 
                      startIcon={<Cancel />}
                      onClick={() => {
                        setRejectDialogOpen(true);
                        setDetailsDialogOpen(false);
                      }}
                    >
                      Reject
                    </RejectButton>
                    <ApproveButton 
                      startIcon={<CheckCircle />}
                      onClick={() => {
                        setApproveDialogOpen(true);
                        setDetailsDialogOpen(false);
                      }}
                    >
                      Approve
                    </ApproveButton>
                  </>
                )}
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Approve Dialog */}
        <Dialog
          open={approveDialogOpen}
          onClose={() => setApproveDialogOpen(false)}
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
            Approve Transaction
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                You are approving this flagged transaction
              </Alert>
              
              <TextField
                label="Review Notes"
                value={reviewNotes}
                onChange={(e) => setReviewNotes(e.target.value)}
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

              <FormControlLabel
                control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />}
                label="Whitelist this customer for future transactions"
                sx={{ color: '#fff' }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setApproveDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <ApproveButton startIcon={<CheckCircle />} onClick={handleApprove}>
              Approve Transaction
            </ApproveButton>
          </DialogActions>
        </Dialog>

        {/* Reject Dialog */}
        <Dialog
          open={rejectDialogOpen}
          onClose={() => setRejectDialogOpen(false)}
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
            Reject Transaction
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                Please provide a reason for rejecting this transaction
              </Alert>
              
              <TextField
                label="Rejection Reason"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                multiline
                rows={4}
                fullWidth
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <FormControlLabel
                control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />}
                label="Blacklist this customer"
                sx={{ color: '#fff' }}
              />

              <FormControlLabel
                control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />}
                label="Notify customer about rejection"
                sx={{ color: '#fff' }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setRejectDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <RejectButton startIcon={<Cancel />} onClick={handleReject}>
              Reject Transaction
            </RejectButton>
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

export default ManualReview;