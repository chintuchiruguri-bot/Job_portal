/**
 * ============================================================
 * 💸 REFUND REQUESTS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive refund request management with:
 * - Pending refund requests
 * - Refund approval workflow
 * - Partial/full refund options
 * - Refund reason tracking
 * - Customer communication
 * - Processing timeline
 * - Refund history
 * - Automatic refund rules
 * - Refund analytics
 * - Dispute resolution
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
  Stepper, Step, StepLabel, Slider,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Undo, CheckCircle, Cancel, HourglassEmpty, AccountBalance,
  AttachMoney, People, TrendingUp, TrendingDown, Warning, Info,
  Visibility, ThumbUp, ThumbDown, Schedule, History, Assessment,
  MonetizationOn, Business, Receipt, Send, NotificationsActive,
  CloudDownload, Refresh, Search, FilterList, DateRange,
  CreditCard, Error as ErrorIcon, Help, QuestionAnswer,
  ChatBubble, Email, Sms, Phone, CompareArrows, PriorityHigh,
  LocalOffer, Percent, SaveAlt, Description, Gavel,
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
    background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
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

const RefundRow = styled(TableRow)({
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

// Mock Refund Data
const REFUND_METRICS = {
  pendingRequests: { value: 18, change: -25.0, trend: 'down' },
  totalRefundAmount: { value: 2850000, change: -15.3, trend: 'down' },
  avgProcessingTime: { value: 2.5, change: -18.2, trend: 'down' }, // days
  approvalRate: { value: 87.5, change: 3.2, trend: 'up' },
};

const REFUND_REQUESTS = [
  {
    id: 'ref-001',
    requestId: 'REF-2024-1245',
    transactionId: 'TXN-2024-062340',
    company: 'Tech Mahindra',
    contactPerson: 'Vikram Singh',
    email: 'vikram.singh@techmahindra.com',
    phone: '+91 98765 43210',
    originalAmount: 250000,
    refundAmount: 250000,
    refundType: 'full',
    reason: 'Service Not Satisfactory',
    reasonDetails: 'Customer experienced multiple technical issues during trial period',
    requestedDate: '2024-12-29T10:30:00',
    status: 'pending',
    priority: 'high',
    plan: 'Enterprise Pro',
    subscriptionDate: '2024-12-15T00:00:00',
    paymentMethod: 'Credit Card',
    cardLast4: '8765',
    daysUsed: 14,
    supportTickets: 5,
    lastActivity: '2024-12-28T16:45:00',
  },
  {
    id: 'ref-002',
    requestId: 'REF-2024-1246',
    transactionId: 'TXN-2024-062335',
    company: 'Infosys Limited',
    contactPerson: 'Priya Sharma',
    email: 'priya.sharma@infosys.com',
    phone: '+91 98765 43211',
    originalAmount: 180000,
    refundAmount: 180000,
    refundType: 'full',
    reason: 'Duplicate Payment',
    reasonDetails: 'Payment was processed twice due to technical error',
    requestedDate: '2024-12-29T09:15:00',
    status: 'processing',
    priority: 'high',
    plan: 'Premium Plus',
    subscriptionDate: '2024-12-20T00:00:00',
    paymentMethod: 'Bank Transfer',
    daysUsed: 9,
    supportTickets: 1,
    lastActivity: '2024-12-29T11:00:00',
  },
  {
    id: 'ref-003',
    requestId: 'REF-2024-1247',
    transactionId: 'TXN-2024-062330',
    company: 'Wipro Technologies',
    contactPerson: 'Amit Patel',
    email: 'amit.patel@wipro.com',
    phone: '+91 98765 43212',
    originalAmount: 120000,
    refundAmount: 60000,
    refundType: 'partial',
    reason: 'Partial Cancellation',
    reasonDetails: 'Customer wants to downgrade to lower tier plan',
    requestedDate: '2024-12-28T14:20:00',
    status: 'pending',
    priority: 'medium',
    plan: 'Business',
    subscriptionDate: '2024-11-28T00:00:00',
    paymentMethod: 'UPI',
    upiId: 'wipro@okaxis',
    daysUsed: 31,
    supportTickets: 2,
    lastActivity: '2024-12-28T15:30:00',
  },
  {
    id: 'ref-004',
    requestId: 'REF-2024-1248',
    transactionId: 'TXN-2024-062325',
    company: 'HCL Technologies',
    contactPerson: 'Sunita Reddy',
    email: 'sunita.reddy@hcl.com',
    phone: '+91 98765 43213',
    originalAmount: 85000,
    refundAmount: 85000,
    refundType: 'full',
    reason: 'Technical Issues',
    reasonDetails: 'Platform integration not working as expected',
    requestedDate: '2024-12-28T11:45:00',
    status: 'approved',
    priority: 'medium',
    plan: 'Business',
    subscriptionDate: '2024-12-10T00:00:00',
    paymentMethod: 'Credit Card',
    cardLast4: '4532',
    daysUsed: 18,
    supportTickets: 8,
    lastActivity: '2024-12-29T10:00:00',
    processedBy: 'Admin: Sarah Johnson',
    processedDate: '2024-12-29T10:00:00',
    processingNotes: 'Valid technical issues confirmed by support team',
  },
  {
    id: 'ref-005',
    requestId: 'REF-2024-1249',
    transactionId: 'TXN-2024-062320',
    company: 'Digital Agency Ltd',
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@digitalagency.com',
    phone: '+91 98765 43214',
    originalAmount: 50000,
    refundAmount: 50000,
    refundType: 'full',
    reason: 'Billing Error',
    reasonDetails: 'Charged for wrong plan tier',
    requestedDate: '2024-12-27T16:30:00',
    status: 'rejected',
    priority: 'low',
    plan: 'Standard',
    subscriptionDate: '2024-12-05T00:00:00',
    paymentMethod: 'Credit Card',
    cardLast4: '9876',
    daysUsed: 24,
    supportTickets: 1,
    lastActivity: '2024-12-28T09:00:00',
    processedBy: 'Admin: Mike Chen',
    processedDate: '2024-12-28T09:00:00',
    rejectionReason: 'Customer selected correct plan during signup. No billing error found.',
  },
];

const REFUND_REASONS = [
  { reason: 'Service Not Satisfactory', count: 78, percentage: 31.8, avgAmount: 145000 },
  { reason: 'Duplicate Payment', count: 52, percentage: 21.2, avgAmount: 180000 },
  { reason: 'Technical Issues', count: 45, percentage: 18.4, avgAmount: 95000 },
  { reason: 'Billing Error', count: 34, percentage: 13.9, avgAmount: 65000 },
  { reason: 'Partial Cancellation', count: 23, percentage: 9.4, avgAmount: 75000 },
  { reason: 'Others', count: 13, percentage: 5.3, avgAmount: 55000 },
];

const REFUND_HISTORY = [
  {
    id: 'hist-001',
    requestId: 'REF-2024-1244',
    company: 'Cognizant',
    amount: 150000,
    status: 'approved',
    processedBy: 'Admin: Sarah Johnson',
    processedDate: '2024-12-28T15:30:00',
    processingTime: 2.5, // days
    reason: 'Service Not Satisfactory',
  },
  {
    id: 'hist-002',
    requestId: 'REF-2024-1243',
    company: 'Accenture',
    amount: 95000,
    status: 'approved',
    processedBy: 'Admin: Mike Chen',
    processedDate: '2024-12-27T11:20:00',
    processingTime: 3.2,
    reason: 'Technical Issues',
  },
  {
    id: 'hist-003',
    requestId: 'REF-2024-1242',
    company: 'Suspicious Inc',
    amount: 120000,
    status: 'rejected',
    processedBy: 'Admin: Sarah Johnson',
    processedDate: '2024-12-26T14:45:00',
    processingTime: 1.8,
    reason: 'Service Not Satisfactory',
    rejectionReason: 'Customer used service extensively for 45 days',
  },
  {
    id: 'hist-004',
    requestId: 'REF-2024-1241',
    company: 'IBM India',
    amount: 200000,
    status: 'approved',
    processedBy: 'Admin: Mike Chen',
    processedDate: '2024-12-25T10:15:00',
    processingTime: 2.1,
    reason: 'Duplicate Payment',
  },
];

const REFUND_STATISTICS = [
  { period: 'Today', pending: 18, approved: 4, rejected: 1, total: 23, avgTime: 2.5 },
  { period: 'Yesterday', pending: 0, approved: 8, rejected: 2, total: 10, avgTime: 3.1 },
  { period: 'This Week', pending: 18, approved: 34, rejected: 5, total: 57, avgTime: 2.8 },
  { period: 'Last Week', pending: 0, approved: 42, rejected: 6, total: 48, avgTime: 3.5 },
  { period: 'This Month', pending: 18, approved: 178, rejected: 25, total: 221, avgTime: 3.2 },
  { period: 'Last Month', pending: 0, approved: 165, rejected: 28, total: 193, avgTime: 4.1 },
];

// Main Component
const RefundRequests = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reasonFilter, setReasonFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);

  const [refundType, setRefundType] = useState('full');
  const [refundAmount, setRefundAmount] = useState(0);
  const [approvalNotes, setApprovalNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredRequests = useMemo(() => {
    return REFUND_REQUESTS.filter(request => {
      const matchesSearch = 
        request.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.requestId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
      const matchesReason = reasonFilter === 'all' || request.reason === reasonFilter;

      return matchesSearch && matchesStatus && matchesReason;
    });
  }, [searchQuery, statusFilter, reasonFilter]);

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setRefundAmount(request.refundAmount);
    setRefundType(request.refundType);
    setDetailsDialogOpen(true);
  };

  const handleApprove = () => {
    setSnackbar({ open: true, message: 'Refund approved successfully', severity: 'success' });
    setApproveDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleReject = () => {
    setSnackbar({ open: true, message: 'Refund request rejected', severity: 'info' });
    setRejectDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting refund data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Refund data refreshed', severity: 'success' });
  };

  const getStatusColor = (status) => {
    if (status === 'approved') return COLORS.success.main;
    if (status === 'pending') return COLORS.warning.main;
    if (status === 'processing') return COLORS.info.main;
    if (status === 'rejected') return COLORS.error.main;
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.info }}>
                  <Undo sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Refund Requests
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Process and manage customer refund requests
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
              label: 'Pending Requests', 
              data: REFUND_METRICS.pendingRequests, 
              icon: <HourglassEmpty />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Total Refund Amount', 
              data: REFUND_METRICS.totalRefundAmount, 
              icon: <MonetizationOn />, 
              color: COLORS.error.main,
              format: 'currency',
            },
            { 
              label: 'Avg Processing Time', 
              data: REFUND_METRICS.avgProcessingTime, 
              icon: <Schedule />, 
              color: COLORS.info.main,
              suffix: ' days',
            },
            { 
              label: 'Approval Rate', 
              data: REFUND_METRICS.approvalRate, 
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` :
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
            <Tab label="Pending Requests" />
            <Tab label="Refund History" />
            <Tab label="Refund Analysis" />
          </Tabs>

          {/* Pending Requests Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by company or request ID..."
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
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="processing">Processing</MenuItem>
                      <MenuItem value="approved">Approved</MenuItem>
                      <MenuItem value="rejected">Rejected</MenuItem>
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
                      <MenuItem value="Service Not Satisfactory">Service Not Satisfactory</MenuItem>
                      <MenuItem value="Duplicate Payment">Duplicate Payment</MenuItem>
                      <MenuItem value="Technical Issues">Technical Issues</MenuItem>
                      <MenuItem value="Billing Error">Billing Error</MenuItem>
                      <MenuItem value="Partial Cancellation">Partial Cancellation</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport} fullWidth sx={{ height: '40px' }}>
                    Export
                  </PrimaryButton>
                </Grid>
              </Grid>

              {/* Requests Table */}
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox sx={{ color: COLORS.text.tertiary }} />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Request ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Original Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Refund Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Requested</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredRequests.map((request, i) => (
                      <RefundRow key={request.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox sx={{ color: COLORS.text.tertiary }} />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {request.requestId}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {request.transactionId}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Business sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                {request.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {request.contactPerson}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            ₹{request.originalAmount.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {request.plan}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1rem' }}>
                            ₹{request.refundAmount.toLocaleString()}
                          </Typography>
                          {request.refundType === 'partial' && (
                            <Typography variant="caption" sx={{ color: COLORS.warning.main }}>
                              {((request.refundAmount / request.originalAmount) * 100).toFixed(0)}% of original
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={request.refundType}
                            size="small"
                            sx={{ 
                              background: request.refundType === 'full' ? COLORS.error.bg : COLORS.warning.bg,
                              color: request.refundType === 'full' ? COLORS.error.main : COLORS.warning.main,
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {request.reason}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={request.priority}
                            size="small"
                            sx={{ 
                              background: alpha(getPriorityColor(request.priority), 0.15),
                              color: getPriorityColor(request.priority),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={request.status}
                            size="small"
                            sx={{ 
                              background: alpha(getStatusColor(request.status), 0.15),
                              color: getStatusColor(request.status),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                            {new Date(request.requestedDate).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {Math.floor((new Date() - new Date(request.requestedDate)) / (1000 * 60 * 60 * 24))} days ago
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="View Details">
                              <IconButton 
                                size="small"
                                onClick={() => handleViewDetails(request)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <Visibility sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            {(request.status === 'pending' || request.status === 'processing') && (
                              <>
                                <Tooltip title="Approve">
                                  <IconButton 
                                    size="small"
                                    onClick={() => {
                                      setSelectedRequest(request);
                                      setRefundAmount(request.refundAmount);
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
                                      setSelectedRequest(request);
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
                      </RefundRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Refund History Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Recent Refund History
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Request ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Processed By</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Processing Time</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {REFUND_HISTORY.map((item, i) => (
                      <TableRow key={item.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {item.requestId}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {item.company}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                          ₹{item.amount.toLocaleString()}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary }}>
                          {item.reason}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            icon={item.status === 'approved' ? <CheckCircle /> : <Cancel />}
                            label={item.status}
                            size="small"
                            sx={{ 
                              background: item.status === 'approved' ? COLORS.success.bg : COLORS.error.bg,
                              color: item.status === 'approved' ? COLORS.success.main : COLORS.error.main,
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary }}>
                          {item.processedBy}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          {item.processingTime} days
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                            {new Date(item.processedDate).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {new Date(item.processedDate).toLocaleTimeString()}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Refund Analysis Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Refund Reasons Analysis */}
                <Grid item xs={12}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                    Refund Reasons Analysis
                  </Typography>
                  <Stack spacing={2.5}>
                    {REFUND_REASONS.map((reason, i) => (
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
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar sx={{ 
                                width: 48, 
                                height: 48, 
                                background: alpha(COLORS.error.main, 0.15), 
                                color: COLORS.error.main,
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
                                    {reason.count} requests
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                                    Avg: ₹{(reason.avgAmount / 1000).toFixed(0)}K
                                  </Typography>
                                </Stack>
                              </Box>
                            </Stack>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.2rem' }}>
                              {reason.percentage}%
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={reason.percentage * 2.5}
                            sx={{ 
                              height: 12, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.default,
                              '& .MuiLinearProgress-bar': { background: GRADIENTS.error },
                            }}
                          />
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                </Grid>

                {/* Statistics Summary */}
                <Grid item xs={12}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3, mt: 2 }}>
                    Refund Statistics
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
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time (days)</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {REFUND_STATISTICS.map((stat, i) => {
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
                                  <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                    {approvalRate}%
                                  </Typography>
                                  <Box sx={{ width: 60 }}>
                                    <LinearProgress 
                                      variant="determinate" 
                                      value={parseFloat(approvalRate)}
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
                              <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                                {stat.avgTime}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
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
          {selectedRequest && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      {selectedRequest.requestId}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {selectedRequest.company}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      label={selectedRequest.priority}
                      sx={{ 
                        background: alpha(getPriorityColor(selectedRequest.priority), 0.15),
                        color: getPriorityColor(selectedRequest.priority),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                    <Chip 
                      label={selectedRequest.status}
                      sx={{ 
                        background: alpha(getStatusColor(selectedRequest.status), 0.15),
                        color: getStatusColor(selectedRequest.status),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {/* Refund Details */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Refund Details
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Original Amount
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                          ₹{selectedRequest.originalAmount.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Refund Amount
                        </Typography>
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          ₹{selectedRequest.refundAmount.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Refund Type
                        </Typography>
                        <Chip 
                          label={selectedRequest.refundType}
                          size="small"
                          sx={{ 
                            background: selectedRequest.refundType === 'full' ? COLORS.error.bg : COLORS.warning.bg,
                            color: selectedRequest.refundType === 'full' ? COLORS.error.main : COLORS.warning.main,
                            textTransform: 'capitalize',
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Plan
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.plan}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Refund Reason */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Refund Reason
                    </Typography>
                    <Typography sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                      {selectedRequest.reason}
                    </Typography>
                    <Typography sx={{ color: COLORS.text.tertiary }}>
                      {selectedRequest.reasonDetails}
                    </Typography>
                  </Paper>

                  {/* Customer Information */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Customer Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Contact Person
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.contactPerson}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Email
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                          {selectedRequest.email}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Phone
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.phone}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Subscription Date
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {new Date(selectedRequest.subscriptionDate).toLocaleDateString()}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Usage Statistics */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Usage Statistics
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Days Used
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          {selectedRequest.daysUsed}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Support Tickets
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          {selectedRequest.supportTickets}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Payment Method
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.paymentMethod}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Processing Info (if approved/rejected) */}
                  {(selectedRequest.status === 'approved' || selectedRequest.status === 'rejected') && (
                    <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                      <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                        Processing Information
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            Processed By
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {selectedRequest.processedBy}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            Processed Date
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {new Date(selectedRequest.processedDate).toLocaleString()}
                          </Typography>
                        </Grid>
                        {selectedRequest.processingNotes && (
                          <Grid item xs={12}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              Notes
                            </Typography>
                            <Typography sx={{ color: '#fff' }}>
                              {selectedRequest.processingNotes}
                            </Typography>
                          </Grid>
                        )}
                        {selectedRequest.rejectionReason && (
                          <Grid item xs={12}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              Rejection Reason
                            </Typography>
                            <Typography sx={{ color: COLORS.error.main }}>
                              {selectedRequest.rejectionReason}
                            </Typography>
                          </Grid>
                        )}
                      </Grid>
                    </Paper>
                  )}
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
                {(selectedRequest.status === 'pending' || selectedRequest.status === 'processing') && (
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
            Approve Refund Request
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                Review and approve the refund details
              </Alert>
              
              {selectedRequest && (
                <>
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Request ID
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.requestId}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Company
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.company}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  <FormControl fullWidth>
                    <FormLabel sx={{ color: COLORS.text.tertiary, mb: 1 }}>Refund Type</FormLabel>
                    <RadioGroup
                      value={refundType}
                      onChange={(e) => setRefundType(e.target.value)}
                    >
                      <FormControlLabel 
                        value="full" 
                        control={<Radio sx={{ color: COLORS.primary.main }} />} 
                        label={`Full Refund (₹${selectedRequest.originalAmount.toLocaleString()})`}
                        sx={{ color: '#fff' }}
                      />
                      <FormControlLabel 
                        value="partial" 
                        control={<Radio sx={{ color: COLORS.primary.main }} />} 
                        label="Partial Refund"
                        sx={{ color: '#fff' }}
                      />
                    </RadioGroup>
                  </FormControl>

                  {refundType === 'partial' && (
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                        Refund Amount: ₹{refundAmount.toLocaleString()} ({((refundAmount / selectedRequest.originalAmount) * 100).toFixed(0)}%)
                      </Typography>
                      <Slider
                        value={refundAmount}
                        onChange={(e, v) => setRefundAmount(v)}
                        min={0}
                        max={selectedRequest.originalAmount}
                        step={1000}
                        valueLabelDisplay="auto"
                        valueLabelFormat={(value) => `₹${value.toLocaleString()}`}
                        sx={{
                          color: COLORS.success.main,
                          '& .MuiSlider-thumb': { width: 20, height: 20 },
                        }}
                      />
                    </Box>
                  )}

                  <TextField
                    label="Approval Notes"
                    value={approvalNotes}
                    onChange={(e) => setApprovalNotes(e.target.value)}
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
                    label="Send refund confirmation email"
                    sx={{ color: '#fff' }}
                  />
                </>
              )}
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setApproveDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <ApproveButton startIcon={<CheckCircle />} onClick={handleApprove}>
              Approve Refund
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
            Reject Refund Request
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                Please provide a clear reason for rejecting this refund request
              </Alert>
              
              <TextField
                label="Rejection Reason"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                multiline
                rows={4}
                fullWidth
                required
                helperText="This will be shared with the customer"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                  '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                }}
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
              Reject Request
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

export default RefundRequests;