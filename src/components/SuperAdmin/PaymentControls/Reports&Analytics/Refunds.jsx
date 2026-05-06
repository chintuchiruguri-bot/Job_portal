/**
 * ============================================================
 * 💸 REFUND MANAGEMENT - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive refund tracking with:
 * - Refund request management
 * - Approval/rejection workflow
 * - Refund status tracking
 * - Refund reasons analysis
 * - Processing time metrics
 * - Amount reconciliation
 * - Bulk refund operations
 * - Refund history
 * - Customer communication
 * - Financial reporting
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
  Radio, RadioGroup, FormControlLabel, FormLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Undo, TrendingUp, TrendingDown, CheckCircle, Cancel, Pending,
  Schedule, AttachMoney, MonetizationOn, Search, FilterList,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, Business,
  Receipt, Visibility, Check, Close, Warning, Info, Error as ErrorIcon,
  HourglassEmpty, History, AccessTime, Comment, Description,
  Assessment, PieChart, BarChart, Timeline, CompareArrows,
  ThumbUp, ThumbDown, Send, VerifiedUser, Block, FlagOutlined,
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

const RefundRow = styled(TableRow)({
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

// Mock Refund Data
const REFUND_METRICS = {
  totalRefunds: { value: 245, change: -12.5, trend: 'down' },
  totalAmount: { value: 2845600, change: -15.3, trend: 'down' },
  pendingRefunds: { value: 18, change: -25.0, trend: 'down' },
  avgProcessingTime: { value: 2.5, change: -18.2, trend: 'down', unit: 'days' },
};

const REFUND_REQUESTS = [
  {
    id: 'REF-2024-0245',
    transactionId: 'TXN-2024-062340',
    requestDate: '2024-12-29T14:30:00',
    company: 'TCS',
    companyEmail: 'payments@tcs.com',
    plan: 'Enterprise Pro',
    originalAmount: 25000,
    refundAmount: 25000,
    reason: 'Service Not Satisfactory',
    reasonDetails: 'The AI interview system did not meet our expectations for technical assessment accuracy.',
    status: 'pending',
    priority: 'high',
    requestedBy: 'Rajesh Kumar',
    assignedTo: 'Admin Team',
    processingDays: 0,
  },
  {
    id: 'REF-2024-0244',
    transactionId: 'TXN-2024-062315',
    requestDate: '2024-12-28T16:20:00',
    processedDate: '2024-12-29T10:15:00',
    company: 'Infosys',
    companyEmail: 'billing@infosys.com',
    plan: 'Premium Plus',
    originalAmount: 12000,
    refundAmount: 12000,
    reason: 'Duplicate Payment',
    reasonDetails: 'Payment was processed twice due to technical error on our end.',
    status: 'approved',
    priority: 'medium',
    requestedBy: 'Priya Sharma',
    processedBy: 'Admin: Sarah Johnson',
    processingDays: 1,
    approvalNotes: 'Verified duplicate payment. Full refund approved.',
  },
  {
    id: 'REF-2024-0243',
    transactionId: 'TXN-2024-062298',
    requestDate: '2024-12-27T11:45:00',
    processedDate: '2024-12-28T14:30:00',
    company: 'Wipro',
    companyEmail: 'accounts@wipro.com',
    plan: 'Business',
    originalAmount: 5000,
    refundAmount: 2500,
    reason: 'Partial Service Cancellation',
    reasonDetails: 'Used service for 15 days only, requesting pro-rated refund.',
    status: 'approved',
    priority: 'low',
    requestedBy: 'Amit Patel',
    processedBy: 'Admin: Mike Chen',
    processingDays: 1,
    approvalNotes: 'Pro-rated refund approved for unused period.',
  },
  {
    id: 'REF-2024-0242',
    transactionId: 'TXN-2024-062276',
    requestDate: '2024-12-26T09:15:00',
    processedDate: '2024-12-26T15:45:00',
    company: 'HCL',
    companyEmail: 'finance@hcl.com',
    plan: 'Standard',
    originalAmount: 2700,
    refundAmount: 0,
    reason: 'Changed Mind',
    reasonDetails: 'No longer need the service.',
    status: 'rejected',
    priority: 'low',
    requestedBy: 'Neha Singh',
    processedBy: 'Admin: Sarah Johnson',
    processingDays: 0,
    rejectionReason: 'Refund request submitted after 7-day refund window has expired.',
  },
  {
    id: 'REF-2024-0241',
    transactionId: 'TXN-2024-062254',
    requestDate: '2024-12-25T13:30:00',
    company: 'Tech Mahindra',
    companyEmail: 'payments@techmahindra.com',
    plan: 'Enterprise Pro',
    originalAmount: 25000,
    refundAmount: 25000,
    reason: 'Technical Issues',
    reasonDetails: 'System downtime prevented us from conducting scheduled interviews.',
    status: 'pending',
    priority: 'high',
    requestedBy: 'Vikram Reddy',
    assignedTo: 'Technical Team',
    processingDays: 4,
  },
  {
    id: 'REF-2024-0240',
    transactionId: 'TXN-2024-062201',
    requestDate: '2024-12-24T10:20:00',
    processedDate: '2024-12-25T11:30:00',
    company: 'Accenture',
    companyEmail: 'billing@accenture.com',
    plan: 'Premium',
    originalAmount: 8500,
    refundAmount: 8500,
    reason: 'Billing Error',
    reasonDetails: 'Incorrect plan charged. Should have been Basic plan.',
    status: 'processing',
    priority: 'high',
    requestedBy: 'Lisa Anderson',
    processedBy: 'Admin: Mike Chen',
    processingDays: 5,
  },
];

const REFUND_REASONS = [
  { reason: 'Service Not Satisfactory', count: 78, percentage: 31.8, trend: 'up' },
  { reason: 'Duplicate Payment', count: 52, percentage: 21.2, trend: 'down' },
  { reason: 'Technical Issues', count: 45, percentage: 18.4, trend: 'up' },
  { reason: 'Billing Error', count: 34, percentage: 13.9, trend: 'flat' },
  { reason: 'Partial Service Cancellation', count: 23, percentage: 9.4, trend: 'down' },
  { reason: 'Others', count: 13, percentage: 5.3, trend: 'flat' },
];

const REFUND_TIMELINE = [
  { month: 'Jun', total: 198, approved: 156, rejected: 28, pending: 14, amount: 2234500 },
  { month: 'Jul', total: 213, approved: 178, rejected: 25, pending: 10, amount: 2456700 },
  { month: 'Aug', total: 187, approved: 145, rejected: 32, pending: 10, amount: 2123400 },
  { month: 'Sep', total: 234, approved: 189, rejected: 34, pending: 11, amount: 2678900 },
  { month: 'Oct', total: 256, approved: 201, rejected: 38, pending: 17, amount: 2934600 },
  { month: 'Nov', total: 289, approved: 234, rejected: 42, pending: 13, amount: 3312400 },
  { month: 'Dec', total: 245, approved: 189, rejected: 38, pending: 18, amount: 2845600 },
];

// Main Component
const RefundManagement = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedRefund, setSelectedRefund] = useState(null);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState('');
  const [actionNotes, setActionNotes] = useState('');
  const [refundAmount, setRefundAmount] = useState('');

  const filteredRefunds = useMemo(() => {
    return REFUND_REQUESTS.filter(refund => {
      const matchesSearch = 
        refund.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        refund.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        refund.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || refund.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || refund.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [searchQuery, statusFilter, priorityFilter]);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting refund data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Refund data refreshed', severity: 'success' });
  };

  const handleViewDetails = (refund) => {
    setSelectedRefund(refund);
    setRefundAmount(refund.refundAmount.toString());
    setDetailsDrawerOpen(true);
  };

  const handleAction = (type) => {
    setActionType(type);
    setActionDialogOpen(true);
  };

  const handleConfirmAction = () => {
    const actionMessages = {
      approve: 'Refund approved successfully',
      reject: 'Refund rejected',
      process: 'Refund processing initiated',
    };
    setSnackbar({ open: true, message: actionMessages[actionType], severity: 'success' });
    setActionDialogOpen(false);
    setDetailsDrawerOpen(false);
    setActionNotes('');
  };

  const getStatusColor = (status) => {
    if (status === 'approved') return COLORS.success.main;
    if (status === 'pending') return COLORS.warning.main;
    if (status === 'rejected') return COLORS.error.main;
    if (status === 'processing') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const getStatusIcon = (status) => {
    if (status === 'approved') return <CheckCircle />;
    if (status === 'pending') return <Schedule />;
    if (status === 'rejected') return <Cancel />;
    if (status === 'processing') return <HourglassEmpty />;
    return <Info />;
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.warning }}>
                  <Undo sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Refund Management
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Process and track refund requests with approval workflow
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
              label: 'Total Refunds', 
              data: REFUND_METRICS.totalRefunds, 
              icon: <Undo />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Total Amount', 
              data: REFUND_METRICS.totalAmount, 
              icon: <MonetizationOn />, 
              color: COLORS.error.main,
              format: 'currency',
            },
            { 
              label: 'Pending Requests', 
              data: REFUND_METRICS.pendingRefunds, 
              icon: <Schedule />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Avg Processing Time', 
              data: REFUND_METRICS.avgProcessingTime, 
              icon: <AccessTime />, 
              color: COLORS.info.main,
              format: 'days',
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(2)}M` :
                   metric.format === 'days' ? `${metric.data.value} days` :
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
            <Tab label="Refund Requests" />
            <Tab label="Refund Reasons" />
            <Tab label="Timeline Analysis" />
          </Tabs>

          {/* Refund Requests Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by ID, company, or transaction..."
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
                <Grid item xs={12} md={4}>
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
                <Grid item xs={12} md={4}>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      sx={{
                        color: '#fff',
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="all">All Priority</MenuItem>
                      <MenuItem value="high">High Priority</MenuItem>
                      <MenuItem value="medium">Medium Priority</MenuItem>
                      <MenuItem value="low">Low Priority</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Refunds Table */}
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox sx={{ color: COLORS.text.tertiary }} />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Refund ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Request Date</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredRefunds.map((refund, i) => (
                      <RefundRow key={refund.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox sx={{ color: COLORS.text.tertiary }} />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.warning.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {refund.id}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {refund.transactionId}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {new Date(refund.requestDate).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {refund.processingDays} days ago
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Business sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                {refund.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {refund.requestedBy}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                            ₹{refund.refundAmount.toLocaleString()}
                          </Typography>
                          {refund.refundAmount !== refund.originalAmount && (
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              of ₹{refund.originalAmount.toLocaleString()}
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {refund.reason}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={refund.priority}
                            size="small"
                            sx={{
                              background: alpha(getPriorityColor(refund.priority), 0.15),
                              color: getPriorityColor(refund.priority),
                              border: `1px solid ${getPriorityColor(refund.priority)}`,
                              fontWeight: 700,
                              textTransform: 'capitalize',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={getStatusIcon(refund.status)}
                            label={refund.status}
                            size="small"
                            sx={{
                              background: alpha(getStatusColor(refund.status), 0.15),
                              color: getStatusColor(refund.status),
                              border: `1px solid ${getStatusColor(refund.status)}`,
                              fontWeight: 700,
                              textTransform: 'capitalize',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton
                            size="small"
                            onClick={() => handleViewDetails(refund)}
                            sx={{ color: COLORS.primary.main }}
                          >
                            <Visibility />
                          </IconButton>
                        </TableCell>
                      </RefundRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Refund Reasons Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Refund Reasons Analysis
              </Typography>
              <Stack spacing={2.5}>
                {REFUND_REASONS.map((reason, i) => (
                  <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                          {reason.reason}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {reason.count} refund requests
                        </Typography>
                      </Box>
                      <Stack alignItems="flex-end">
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          {reason.percentage}%
                        </Typography>
                        <TrendChip 
                          label={reason.trend === 'up' ? '+12%' : reason.trend === 'down' ? '-8%' : '0%'}
                          trend={reason.trend}
                          size="small"
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={reason.percentage}
                      sx={{ 
                        height: 12, 
                        borderRadius: RADIUS.sm,
                        background: COLORS.background.secondary,
                        '& .MuiLinearProgress-bar': { background: GRADIENTS.warning },
                      }}
                    />
                  </ChartCard>
                ))}
              </Stack>

              <Alert severity="info" icon={<Info />} sx={{ mt: 3, background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Key Insights</AlertTitle>
                'Service Not Satisfactory' is the leading refund reason at 31.8%. Consider implementing quality improvement measures.
              </Alert>
            </Box>
          )}

          {/* Timeline Analysis Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                7-Month Refund Timeline
              </Typography>
              <ChartCard>
                <Stack spacing={1.5}>
                  {REFUND_TIMELINE.map((month, i) => (
                    <Box key={i}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                          {month.month}
                        </Typography>
                        <Stack direction="row" spacing={2}>
                          <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                            Approved: {month.approved}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                            Rejected: {month.rejected}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                            Pending: {month.pending}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Total: {month.total}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                            ₹{(month.amount / 1000000).toFixed(2)}M
                          </Typography>
                        </Stack>
                      </Stack>
                      <Stack direction="row" spacing={0.5} sx={{ height: 32 }}>
                        <Tooltip title={`Approved: ${month.approved}`}>
                          <Box sx={{ 
                            width: `${(month.approved / month.total) * 100}%`, 
                            background: GRADIENTS.success, 
                            borderRadius: `${RADIUS.xs}px 0 0 ${RADIUS.xs}px`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {((month.approved / month.total) * 100).toFixed(0)}%
                            </Typography>
                          </Box>
                        </Tooltip>
                        <Tooltip title={`Rejected: ${month.rejected}`}>
                          <Box sx={{ 
                            width: `${(month.rejected / month.total) * 100}%`, 
                            background: GRADIENTS.error,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {((month.rejected / month.total) * 100).toFixed(0)}%
                            </Typography>
                          </Box>
                        </Tooltip>
                        <Tooltip title={`Pending: ${month.pending}`}>
                          <Box sx={{ 
                            width: `${(month.pending / month.total) * 100}%`, 
                            background: GRADIENTS.warning, 
                            borderRadius: `0 ${RADIUS.xs}px ${RADIUS.xs}px 0`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {((month.pending / month.total) * 100).toFixed(0)}%
                            </Typography>
                          </Box>
                        </Tooltip>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </ChartCard>
            </Box>
          )}
        </GlassCard>

        {/* Refund Details Drawer */}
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
          {selectedRefund && (
            <Box sx={{ p: 3 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Refund Request Details
                </Typography>
                <IconButton onClick={() => setDetailsDrawerOpen(false)} sx={{ color: COLORS.text.tertiary }}>
                  <Close />
                </IconButton>
              </Stack>

              <Stack spacing={3}>
                {/* Status Badge */}
                <Paper sx={{ p: 3, background: alpha(getStatusColor(selectedRefund.status), 0.1), border: `1px solid ${getStatusColor(selectedRefund.status)}`, borderRadius: RADIUS.lg }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ width: 56, height: 56, background: alpha(getStatusColor(selectedRefund.status), 0.2), color: getStatusColor(selectedRefund.status) }}>
                      {getStatusIcon(selectedRefund.status)}
                    </Avatar>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', mb: 0.5, textTransform: 'capitalize' }}>
                        {selectedRefund.status}
                      </Typography>
                      <Chip 
                        label={`${selectedRefund.priority} priority`}
                        size="small"
                        sx={{ 
                          background: getPriorityColor(selectedRefund.priority),
                          color: '#fff',
                          textTransform: 'capitalize',
                        }}
                      />
                    </Box>
                  </Stack>
                </Paper>

                {/* Refund Info */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Refund ID
                      </Typography>
                      <Typography sx={{ color: COLORS.warning.main, fontWeight: 600, fontFamily: 'monospace' }}>
                        {selectedRefund.id}
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Transaction ID
                      </Typography>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                        {selectedRefund.transactionId}
                      </Typography>
                    </Box>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Original Amount
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          ₹{selectedRefund.originalAmount.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Refund Amount
                        </Typography>
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                          ₹{selectedRefund.refundAmount.toLocaleString()}
                        </Typography>
                      </Grid>
                    </Grid>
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
                        {selectedRefund.company}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Email
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedRefund.companyEmail}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Requested By
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedRefund.requestedBy}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                {/* Refund Reason */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Refund Reason
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Reason Category
                      </Typography>
                      <Chip 
                        label={selectedRefund.reason}
                        sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                      />
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                        Details
                      </Typography>
                      <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                        {selectedRefund.reasonDetails}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                {/* Processing Info */}
                {selectedRefund.processedBy && (
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Processing Information
                    </Typography>
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                          Processed By
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRefund.processedBy}
                        </Typography>
                      </Box>
                      {selectedRefund.approvalNotes && (
                        <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                          {selectedRefund.approvalNotes}
                        </Alert>
                      )}
                      {selectedRefund.rejectionReason && (
                        <Alert severity="error" sx={{ background: alpha(COLORS.error.main, 0.1) }}>
                          {selectedRefund.rejectionReason}
                        </Alert>
                      )}
                    </Stack>
                  </Paper>
                )}

                {/* Actions */}
                {selectedRefund.status === 'pending' && (
                  <Stack spacing={2}>
                    <Button
                      variant="contained"
                      startIcon={<ThumbUp />}
                      onClick={() => handleAction('approve')}
                      sx={{
                        background: GRADIENTS.success,
                        color: '#fff',
                        borderRadius: RADIUS.md,
                        textTransform: 'none',
                        fontWeight: 600,
                      }}
                      fullWidth
                    >
                      Approve Refund
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<ThumbDown />}
                      onClick={() => handleAction('reject')}
                      sx={{
                        borderColor: COLORS.error.main,
                        color: COLORS.error.main,
                        borderRadius: RADIUS.md,
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': { background: alpha(COLORS.error.main, 0.1), borderColor: COLORS.error.main },
                      }}
                      fullWidth
                    >
                      Reject Request
                    </Button>
                  </Stack>
                )}
              </Stack>
            </Box>
          )}
        </Drawer>

        {/* Action Dialog */}
        <Dialog
          open={actionDialogOpen}
          onClose={() => setActionDialogOpen(false)}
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
            {actionType === 'approve' ? 'Approve Refund Request' : 'Reject Refund Request'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              {actionType === 'approve' && (
                <TextField
                  label="Refund Amount"
                  type="number"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  fullWidth
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                  }}
                />
              )}
              <TextField
                label={actionType === 'approve' ? 'Approval Notes' : 'Rejection Reason'}
                multiline
                rows={4}
                value={actionNotes}
                onChange={(e) => setActionNotes(e.target.value)}
                placeholder={actionType === 'approve' ? 'Enter approval notes...' : 'Enter reason for rejection...'}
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
            <SecondaryButton onClick={() => setActionDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              onClick={handleConfirmAction}
              sx={{ background: actionType === 'approve' ? GRADIENTS.success : GRADIENTS.error }}
            >
              {actionType === 'approve' ? 'Approve' : 'Reject'}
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

export default RefundManagement;