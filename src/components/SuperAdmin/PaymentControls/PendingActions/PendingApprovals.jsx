/**
 * ============================================================
 * ✅ APPROVALS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive payment approval management with:
 * - Pending payment approvals
 * - High-value transaction reviews
 * - Bulk approval workflows
 * - Approval history tracking
 * - Multi-level authorization
 * - Risk assessment integration
 * - Approval delegation
 * - Auto-approval rules
 * - Notification system
 * - Audit trail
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
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  CheckCircle, Cancel, Pending, HourglassEmpty, Gavel, Security,
  Warning, Info, TrendingUp, TrendingDown, AttachMoney, People,
  Visibility, ThumbUp, ThumbDown, Schedule, History, Assessment,
  MonetizationOn, Business, Receipt, Send, NotificationsActive,
  VerifiedUser, Shield, Policy, Rule, Speed, CloudDownload,
  Refresh, Search, FilterList, ArrowUpward, ArrowDownward,
  AccountBalance, CreditCard, CompareArrows, Flag, PriorityHigh,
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

const ApprovalRow = styled(TableRow)({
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

// Mock Approval Data
const APPROVAL_METRICS = {
  pendingApprovals: { value: 28, change: -12.5, trend: 'down' },
  avgApprovalTime: { value: 3.2, change: -18.3, trend: 'down' }, // hours
  approvalRate: { value: 94.8, change: 2.1, trend: 'up' },
  highValuePending: { value: 8456700, change: -8.7, trend: 'down' },
};

const PENDING_APPROVALS = [
  {
    id: 'appr-001',
    transactionId: 'TXN-2024-062345',
    company: 'Tata Consultancy Services',
    companyEmail: 'payments@tcs.com',
    amount: 250000,
    plan: 'Enterprise Pro',
    billingCycle: 'annual',
    requestedAt: '2024-12-29T14:30:00',
    priority: 'high',
    riskLevel: 'low',
    riskScore: 12,
    reason: 'High-value transaction',
    previousTransactions: 5,
    customerSince: '2023-06-15',
    paymentMethod: 'Bank Transfer',
    requiresApproval: 'Amount exceeds ₹200,000',
    verificationStatus: 'verified',
    notes: 'Long-term customer with excellent payment history',
  },
  {
    id: 'appr-002',
    transactionId: 'TXN-2024-062346',
    company: 'Infosys Limited',
    companyEmail: 'billing@infosys.com',
    amount: 180000,
    plan: 'Premium Plus',
    billingCycle: 'annual',
    requestedAt: '2024-12-29T13:45:00',
    priority: 'high',
    riskLevel: 'low',
    riskScore: 8,
    reason: 'High-value transaction',
    previousTransactions: 12,
    customerSince: '2022-03-20',
    paymentMethod: 'Credit Card',
    requiresApproval: 'Amount exceeds ₹150,000',
    verificationStatus: 'verified',
    notes: 'Regular customer, upgraded from Business plan',
  },
  {
    id: 'appr-003',
    transactionId: 'TXN-2024-062347',
    company: 'Tech Startup Pvt Ltd',
    companyEmail: 'founder@techstartup.com',
    amount: 120000,
    plan: 'Business',
    billingCycle: 'annual',
    requestedAt: '2024-12-29T12:20:00',
    priority: 'medium',
    riskLevel: 'medium',
    riskScore: 45,
    reason: 'New customer',
    previousTransactions: 0,
    customerSince: '2024-12-29',
    paymentMethod: 'Credit Card',
    requiresApproval: 'First-time large payment',
    verificationStatus: 'pending',
    notes: 'New customer requiring additional verification',
  },
  {
    id: 'appr-004',
    transactionId: 'TXN-2024-062348',
    company: 'Global Solutions Inc',
    companyEmail: 'accounts@globalsolutions.com',
    amount: 95000,
    plan: 'Premium Plus',
    billingCycle: 'annual',
    requestedAt: '2024-12-29T11:15:00',
    priority: 'medium',
    riskLevel: 'medium',
    riskScore: 38,
    reason: 'Payment from new location',
    previousTransactions: 3,
    customerSince: '2024-01-10',
    paymentMethod: 'International Card',
    requiresApproval: 'Unusual payment pattern detected',
    verificationStatus: 'in_review',
    notes: 'Payment initiated from different country than usual',
  },
  {
    id: 'appr-005',
    transactionId: 'TXN-2024-062349',
    company: 'Digital Agency Ltd',
    companyEmail: 'finance@digitalagency.com',
    amount: 85000,
    plan: 'Business',
    billingCycle: 'annual',
    requestedAt: '2024-12-29T10:30:00',
    priority: 'low',
    riskLevel: 'low',
    riskScore: 15,
    reason: 'Standard high-value approval',
    previousTransactions: 8,
    customerSince: '2023-09-12',
    paymentMethod: 'Bank Transfer',
    requiresApproval: 'Routine high-value check',
    verificationStatus: 'verified',
    notes: 'Reliable customer with consistent payment history',
  },
];

const APPROVAL_HISTORY = [
  {
    id: 'hist-001',
    transactionId: 'TXN-2024-062340',
    company: 'Wipro Technologies',
    amount: 220000,
    status: 'approved',
    approvedBy: 'Admin: Sarah Johnson',
    approvedAt: '2024-12-29T09:15:00',
    processingTime: 2.5, // hours
    notes: 'Verified through banking confirmation',
  },
  {
    id: 'hist-002',
    transactionId: 'TXN-2024-062335',
    company: 'HCL Technologies',
    amount: 150000,
    status: 'approved',
    approvedBy: 'Admin: Mike Chen',
    approvedAt: '2024-12-28T16:45:00',
    processingTime: 4.2,
    notes: 'Standard approval process completed',
  },
  {
    id: 'hist-003',
    transactionId: 'TXN-2024-062330',
    company: 'Suspicious Corp',
    amount: 95000,
    status: 'rejected',
    rejectedBy: 'Admin: Sarah Johnson',
    rejectedAt: '2024-12-28T14:20:00',
    processingTime: 1.8,
    notes: 'Failed verification checks',
    rejectionReason: 'Unable to verify company details',
  },
  {
    id: 'hist-004',
    transactionId: 'TXN-2024-062325',
    company: 'Cognizant',
    amount: 180000,
    status: 'approved',
    approvedBy: 'Admin: Mike Chen',
    approvedAt: '2024-12-27T11:30:00',
    processingTime: 3.7,
    notes: 'Approved after additional documentation',
  },
];

const APPROVAL_STATISTICS = [
  { period: 'Today', pending: 28, approved: 12, rejected: 2, avgTime: 3.2 },
  { period: 'Yesterday', pending: 0, approved: 18, rejected: 3, avgTime: 4.1 },
  { period: 'This Week', pending: 28, approved: 87, rejected: 8, avgTime: 3.8 },
  { period: 'Last Week', pending: 0, approved: 92, rejected: 6, avgTime: 4.5 },
  { period: 'This Month', pending: 28, approved: 345, rejected: 28, avgTime: 4.2 },
  { period: 'Last Month', pending: 0, approved: 312, rejected: 31, avgTime: 5.1 },
];

const RISK_INDICATORS = [
  { indicator: 'New Customer', count: 8, level: 'medium' },
  { indicator: 'High Amount', count: 12, level: 'high' },
  { indicator: 'Unusual Location', count: 3, level: 'high' },
  { indicator: 'Payment Method Change', count: 5, level: 'medium' },
  { indicator: 'Rapid Succession', count: 2, level: 'low' },
];

// Main Component
const Approvals = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selectedApproval, setSelectedApproval] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedApprovals, setSelectedApprovals] = useState([]);

  const [approvalNotes, setApprovalNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredApprovals = useMemo(() => {
    return PENDING_APPROVALS.filter(approval => {
      const matchesSearch = 
        approval.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        approval.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPriority = priorityFilter === 'all' || approval.priority === priorityFilter;
      const matchesRisk = riskFilter === 'all' || approval.riskLevel === riskFilter;

      return matchesSearch && matchesPriority && matchesRisk;
    });
  }, [searchQuery, priorityFilter, riskFilter]);

  const handleViewDetails = (approval) => {
    setSelectedApproval(approval);
    setDetailsDialogOpen(true);
  };

  const handleApprove = () => {
    setSnackbar({ open: true, message: 'Payment approved successfully', severity: 'success' });
    setApproveDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleReject = () => {
    setSnackbar({ open: true, message: 'Payment rejected', severity: 'info' });
    setRejectDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleBulkApprove = () => {
    setSnackbar({ open: true, message: `${selectedApprovals.length} payments approved`, severity: 'success' });
    setSelectedApprovals([]);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting approvals data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Approvals data refreshed', severity: 'success' });
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return COLORS.error.main;
    if (priority === 'medium') return COLORS.warning.main;
    if (priority === 'low') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const getRiskColor = (level) => {
    if (level === 'high') return COLORS.error.main;
    if (level === 'medium') return COLORS.warning.main;
    if (level === 'low') return COLORS.success.main;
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
                  <Gavel sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Payment Approvals
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Review and approve pending high-value transactions
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                {selectedApprovals.length > 0 && (
                  <ApproveButton startIcon={<CheckCircle />} onClick={handleBulkApprove}>
                    Approve ({selectedApprovals.length})
                  </ApproveButton>
                )}
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Pending Approvals', 
              data: APPROVAL_METRICS.pendingApprovals, 
              icon: <HourglassEmpty />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Avg Approval Time', 
              data: APPROVAL_METRICS.avgApprovalTime, 
              icon: <Speed />, 
              color: COLORS.info.main,
              suffix: 'hrs',
            },
            { 
              label: 'Approval Rate', 
              data: APPROVAL_METRICS.approvalRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              suffix: '%',
            },
            { 
              label: 'High Value Pending', 
              data: APPROVAL_METRICS.highValuePending, 
              icon: <MonetizationOn />, 
              color: COLORS.error.main,
              format: 'currency',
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
            <Tab label="Pending Approvals" />
            <Tab label="Approval History" />
            <Tab label="Statistics" />
          </Tabs>

          {/* Pending Approvals Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by company or transaction ID..."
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
                      <MenuItem value="high">High</MenuItem>
                      <MenuItem value="medium">Medium</MenuItem>
                      <MenuItem value="low">Low</MenuItem>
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

              {/* Approvals Table */}
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox 
                          sx={{ color: COLORS.text.tertiary }}
                          checked={selectedApprovals.length === filteredApprovals.length}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedApprovals(filteredApprovals.map(a => a.id));
                            } else {
                              setSelectedApprovals([]);
                            }
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transaction ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Risk Level</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Requested</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredApprovals.map((approval, i) => (
                      <ApprovalRow key={approval.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox 
                            sx={{ color: COLORS.text.tertiary }}
                            checked={selectedApprovals.includes(approval.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedApprovals([...selectedApprovals, approval.id]);
                              } else {
                                setSelectedApprovals(selectedApprovals.filter(id => id !== approval.id));
                              }
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {approval.transactionId}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {approval.reason}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Business sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                {approval.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Customer since {new Date(approval.customerSince).toLocaleDateString()}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1rem' }}>
                            ₹{approval.amount.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {approval.paymentMethod}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {approval.plan}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, textTransform: 'capitalize' }}>
                            {approval.billingCycle}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={approval.priority}
                            size="small"
                            sx={{ 
                              background: alpha(getPriorityColor(approval.priority), 0.15),
                              color: getPriorityColor(approval.priority),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Chip 
                              label={approval.riskLevel}
                              size="small"
                              sx={{ 
                                background: alpha(getRiskColor(approval.riskLevel), 0.15),
                                color: getRiskColor(approval.riskLevel),
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                            <Tooltip title={`Risk Score: ${approval.riskScore}`}>
                              <Chip 
                                label={approval.riskScore}
                                size="small"
                                sx={{ 
                                  background: COLORS.background.secondary,
                                  color: COLORS.text.tertiary,
                                  minWidth: 40,
                                }}
                              />
                            </Tooltip>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                            {new Date(approval.requestedAt).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {new Date(approval.requestedAt).toLocaleTimeString()}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="View Details">
                              <IconButton 
                                size="small"
                                onClick={() => handleViewDetails(approval)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <Visibility sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Approve">
                              <IconButton 
                                size="small"
                                onClick={() => {
                                  setSelectedApproval(approval);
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
                                  setSelectedApproval(approval);
                                  setRejectDialogOpen(true);
                                }}
                                sx={{ color: COLORS.error.main }}
                              >
                                <Cancel sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </ApprovalRow>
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
                              background: getRiskColor(risk.level),
                            },
                          }}
                        >
                          <Avatar sx={{ 
                            width: 40, 
                            height: 40, 
                            background: alpha(getRiskColor(risk.level), 0.15), 
                            color: getRiskColor(risk.level),
                            margin: '0 auto',
                          }}>
                            <Warning />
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

          {/* Approval History Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Recent Approval History
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transaction ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Processed By</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Processing Time</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {APPROVAL_HISTORY.map((item, i) => (
                      <TableRow key={item.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {item.transactionId}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {item.company}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          ₹{item.amount.toLocaleString()}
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
                          {item.approvedBy || item.rejectedBy}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          {item.processingTime}h
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                            {new Date(item.approvedAt || item.rejectedAt).toLocaleDateString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {new Date(item.approvedAt || item.rejectedAt).toLocaleTimeString()}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Statistics Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Approval Statistics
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
                    {APPROVAL_STATISTICS.map((stat, i) => {
                      const total = stat.pending + stat.approved + stat.rejected;
                      const approvalRate = total > 0 ? ((stat.approved / (stat.approved + stat.rejected)) * 100).toFixed(1) : 0;
                      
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
                            {total}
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
          {selectedApproval && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      {selectedApproval.transactionId}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {selectedApproval.company}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      label={selectedApproval.priority}
                      sx={{ 
                        background: alpha(getPriorityColor(selectedApproval.priority), 0.15),
                        color: getPriorityColor(selectedApproval.priority),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                    <Chip 
                      label={`${selectedApproval.riskLevel} risk`}
                      sx={{ 
                        background: alpha(getRiskColor(selectedApproval.riskLevel), 0.15),
                        color: getRiskColor(selectedApproval.riskLevel),
                        textTransform: 'capitalize',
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
                          ₹{selectedApproval.amount.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Plan
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '1.1rem' }}>
                          {selectedApproval.plan}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, textTransform: 'capitalize' }}>
                          {selectedApproval.billingCycle}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Payment Method
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedApproval.paymentMethod}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Requested At
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {new Date(selectedApproval.requestedAt).toLocaleString()}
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
                          <Typography sx={{ color: getRiskColor(selectedApproval.riskLevel), fontWeight: 700, fontSize: '1.5rem' }}>
                            {selectedApproval.riskScore}
                          </Typography>
                          <LinearProgress 
                            variant="determinate" 
                            value={selectedApproval.riskScore}
                            sx={{ 
                              flex: 1,
                              height: 8, 
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.default,
                              '& .MuiLinearProgress-bar': { background: getRiskColor(selectedApproval.riskLevel) },
                            }}
                          />
                        </Stack>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Verification Status
                        </Typography>
                        <Chip 
                          label={selectedApproval.verificationStatus}
                          size="small"
                          sx={{ 
                            background: selectedApproval.verificationStatus === 'verified' ? COLORS.success.bg : COLORS.warning.bg,
                            color: selectedApproval.verificationStatus === 'verified' ? COLORS.success.main : COLORS.warning.main,
                            textTransform: 'capitalize',
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Reason for Approval
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedApproval.requiresApproval}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Customer History */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Customer History
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Customer Since
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {new Date(selectedApproval.customerSince).toLocaleDateString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Previous Transactions
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {selectedApproval.previousTransactions}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Notes
                        </Typography>
                        <Typography sx={{ color: '#fff' }}>
                          {selectedApproval.notes}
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
            Approve Payment
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                You are about to approve this payment transaction
              </Alert>
              
              {selectedApproval && (
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Transaction ID
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedApproval.transactionId}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Amount
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        ₹{selectedApproval.amount.toLocaleString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Company
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedApproval.company}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              )}

              <TextField
                label="Approval Notes (Optional)"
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
                label="Send confirmation email to customer"
                sx={{ color: '#fff' }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setApproveDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <ApproveButton startIcon={<CheckCircle />} onClick={handleApprove}>
              Approve Payment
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
            Reject Payment
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                Please provide a reason for rejecting this payment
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
              Reject Payment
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

export default Approvals;