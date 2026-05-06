/**
 * ============================================================
 * 🎯 CUSTOM PLANS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive custom/enterprise plan management with:
 * - Custom plan requests
 * - Negotiated pricing
 * - Tailored feature sets
 * - Contract management
 * - Approval workflow
 * - Client-specific configurations
 * - Special terms & conditions
 * - White-label options
 * - Enterprise agreements
 * - Custom billing cycles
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
  TextareaAutosize, Badge,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  BusinessCenter, Add, Edit, Delete, CheckCircle, Cancel, Pending,
  TrendingUp, TrendingDown, AttachMoney, People, Description,
  Visibility, Handshake, Assignment, Schedule, Info, Warning,
  MonetizationOn, Assessment, Star, EmojiEvents, Settings,
  Refresh, CloudDownload, Search, FilterList, Send, FileDownload,
  ThumbUp, ThumbDown, RateReview, NoteAdd, SaveAlt, History,
  Business, ContactMail, Phone, Email, LocationOn, DateRange,
  Speed, Storage, Psychology, Extension, Security, Support,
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

const CustomPlanRow = styled(TableRow)({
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

// Mock Custom Plans Data
const CUSTOM_PLAN_METRICS = {
  totalRequests: { value: 34, change: 21.4, trend: 'up' },
  pendingApproval: { value: 8, change: 14.3, trend: 'up' },
  activeCustomPlans: { value: 18, change: 12.5, trend: 'up' },
  customPlanRevenue: { value: 45678900, change: 28.7, trend: 'up' },
};

const CUSTOM_PLAN_REQUESTS = [
  {
    id: 'custom-001',
    requestId: 'REQ-2024-1234',
    company: 'Tata Consultancy Services',
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh.kumar@tcs.com',
    phone: '+91 98765 43210',
    requestedDate: '2024-12-28T10:30:00',
    status: 'pending',
    priority: 'high',
    planType: 'Enterprise Custom',
    estimatedUsers: 500,
    requestedPrice: 150000,
    negotiatedPrice: null,
    billingCycle: 'annual',
    contractDuration: 36, // months
    requirements: {
      interviews: 10000,
      storage: 50000,
      users: 500,
      customBranding: true,
      dedicatedSupport: true,
      sla: '99.9%',
      customIntegration: true,
      whiteLabel: true,
    },
    specialRequests: [
      'Custom API endpoints',
      'Dedicated server infrastructure',
      'On-premise deployment option',
      'Custom reporting dashboard',
    ],
    assignedTo: 'Admin: Sarah Johnson',
    notes: 'Large enterprise client with specific compliance requirements',
  },
  {
    id: 'custom-002',
    requestId: 'REQ-2024-1235',
    company: 'Infosys Limited',
    contactPerson: 'Priya Sharma',
    email: 'priya.sharma@infosys.com',
    phone: '+91 98765 43211',
    requestedDate: '2024-12-27T14:15:00',
    status: 'under_review',
    priority: 'high',
    planType: 'Enterprise Plus',
    estimatedUsers: 300,
    requestedPrice: 100000,
    negotiatedPrice: 95000,
    billingCycle: 'annual',
    contractDuration: 24,
    requirements: {
      interviews: 5000,
      storage: 30000,
      users: 300,
      customBranding: true,
      dedicatedSupport: true,
      sla: '99.5%',
      customIntegration: false,
      whiteLabel: false,
    },
    specialRequests: [
      'Multi-region support',
      'Custom authentication integration',
      'Priority feature requests',
    ],
    assignedTo: 'Admin: Mike Chen',
    notes: 'Existing customer requesting upgrade to custom plan',
  },
  {
    id: 'custom-003',
    requestId: 'REQ-2024-1236',
    company: 'Wipro Technologies',
    contactPerson: 'Amit Patel',
    email: 'amit.patel@wipro.com',
    phone: '+91 98765 43212',
    requestedDate: '2024-12-26T09:45:00',
    status: 'approved',
    priority: 'medium',
    planType: 'Custom Professional',
    estimatedUsers: 150,
    requestedPrice: 60000,
    negotiatedPrice: 55000,
    billingCycle: 'annual',
    contractDuration: 12,
    requirements: {
      interviews: 3000,
      storage: 15000,
      users: 150,
      customBranding: true,
      dedicatedSupport: false,
      sla: '99.0%',
      customIntegration: false,
      whiteLabel: false,
    },
    specialRequests: [
      'Quarterly business reviews',
      'Custom email templates',
    ],
    assignedTo: 'Admin: Sarah Johnson',
    notes: 'Fast-growing company with expansion plans',
    approvedDate: '2024-12-28T11:00:00',
    approvedBy: 'Admin: Sarah Johnson',
  },
  {
    id: 'custom-004',
    requestId: 'REQ-2024-1237',
    company: 'HCL Technologies',
    contactPerson: 'Sunita Reddy',
    email: 'sunita.reddy@hcl.com',
    phone: '+91 98765 43213',
    requestedDate: '2024-12-25T16:20:00',
    status: 'rejected',
    priority: 'low',
    planType: 'Custom Basic',
    estimatedUsers: 50,
    requestedPrice: 25000,
    negotiatedPrice: null,
    billingCycle: 'monthly',
    contractDuration: 6,
    requirements: {
      interviews: 500,
      storage: 5000,
      users: 50,
      customBranding: false,
      dedicatedSupport: false,
      sla: '95.0%',
      customIntegration: false,
      whiteLabel: false,
    },
    specialRequests: [],
    assignedTo: 'Admin: Mike Chen',
    notes: 'Requirements can be met with standard Business plan',
    rejectedDate: '2024-12-27T10:00:00',
    rejectedBy: 'Admin: Mike Chen',
    rejectionReason: 'Standard plan is more suitable for requirements',
  },
  {
    id: 'custom-005',
    requestId: 'REQ-2024-1238',
    company: 'Tech Mahindra',
    contactPerson: 'Vikram Singh',
    email: 'vikram.singh@techmahindra.com',
    phone: '+91 98765 43214',
    requestedDate: '2024-12-29T11:30:00',
    status: 'pending',
    priority: 'high',
    planType: 'Enterprise Ultimate',
    estimatedUsers: 800,
    requestedPrice: 200000,
    negotiatedPrice: null,
    billingCycle: 'annual',
    contractDuration: 48,
    requirements: {
      interviews: -1, // unlimited
      storage: -1, // unlimited
      users: 800,
      customBranding: true,
      dedicatedSupport: true,
      sla: '99.99%',
      customIntegration: true,
      whiteLabel: true,
    },
    specialRequests: [
      'Dedicated account team',
      'Custom SLA with penalties',
      'Priority support 24/7',
      'Quarterly training sessions',
      'Custom feature development',
    ],
    assignedTo: 'Admin: Sarah Johnson',
    notes: 'Largest custom plan request to date',
  },
];

const ACTIVE_CUSTOM_PLANS = [
  {
    id: 'plan-custom-001',
    company: 'Reliance Industries',
    planName: 'Reliance Enterprise',
    activatedDate: '2024-01-15T00:00:00',
    monthlyRevenue: 180000,
    contractEnd: '2027-01-14T23:59:59',
    users: 600,
    status: 'active',
    renewalDate: '2026-12-15T00:00:00',
    accountManager: 'Sarah Johnson',
  },
  {
    id: 'plan-custom-002',
    company: 'Accenture India',
    planName: 'Accenture Premium',
    activatedDate: '2024-03-20T00:00:00',
    monthlyRevenue: 120000,
    contractEnd: '2026-03-19T23:59:59',
    users: 400,
    status: 'active',
    renewalDate: '2026-02-20T00:00:00',
    accountManager: 'Mike Chen',
  },
  {
    id: 'plan-custom-003',
    company: 'Cognizant',
    planName: 'Cognizant Professional',
    activatedDate: '2024-06-10T00:00:00',
    monthlyRevenue: 85000,
    contractEnd: '2025-06-09T23:59:59',
    users: 250,
    status: 'renewal_due',
    renewalDate: '2025-05-10T00:00:00',
    accountManager: 'Sarah Johnson',
  },
];

const NEGOTIATION_HISTORY = [
  {
    id: 'neg-001',
    timestamp: '2024-12-28T11:00:00',
    action: 'Price Proposed',
    actor: 'Admin: Sarah Johnson',
    details: 'Proposed ₹95,000/month (down from ₹100,000)',
    status: 'accepted',
  },
  {
    id: 'neg-002',
    timestamp: '2024-12-27T16:30:00',
    action: 'Counter Offer',
    actor: 'Client: Priya Sharma',
    details: 'Requested ₹90,000/month',
    status: 'countered',
  },
  {
    id: 'neg-003',
    timestamp: '2024-12-27T14:15:00',
    action: 'Initial Request',
    actor: 'Client: Priya Sharma',
    details: 'Requested custom plan with ₹100,000 budget',
    status: 'pending',
  },
];

// Main Component
const CustomPlans = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  
  const [approvalForm, setApprovalForm] = useState({
    negotiatedPrice: '',
    contractDuration: '',
    notes: '',
  });

  const [rejectionForm, setRejectionForm] = useState({
    reason: '',
    alternativeSuggestion: '',
  });

  const filteredRequests = useMemo(() => {
    return CUSTOM_PLAN_REQUESTS.filter(request => {
      const matchesSearch = 
        request.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        request.requestId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [searchQuery, statusFilter, priorityFilter]);

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setDetailsDialogOpen(true);
  };

  const handleApprove = () => {
    setSnackbar({ open: true, message: 'Custom plan approved successfully', severity: 'success' });
    setApproveDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleReject = () => {
    setSnackbar({ open: true, message: 'Custom plan request rejected', severity: 'info' });
    setRejectDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting custom plans data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Custom plans data refreshed', severity: 'success' });
  };

  const getStatusColor = (status) => {
    if (status === 'pending') return COLORS.warning.main;
    if (status === 'under_review') return COLORS.info.main;
    if (status === 'approved') return COLORS.success.main;
    if (status === 'rejected') return COLORS.error.main;
    if (status === 'active') return COLORS.success.main;
    if (status === 'renewal_due') return COLORS.warning.main;
    return COLORS.text.tertiary;
  };

  const getStatusLabel = (status) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return COLORS.error.main;
    if (priority === 'medium') return COLORS.warning.main;
    if (priority === 'low') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const steps = ['Client Info', 'Requirements', 'Pricing', 'Contract Terms', 'Review'];

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <BusinessCenter sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Custom Plans
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage custom and enterprise plan requests
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />} onClick={() => setCreateDialogOpen(true)}>
                  New Request
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total Requests', 
              data: CUSTOM_PLAN_METRICS.totalRequests, 
              icon: <Assignment />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Pending Approval', 
              data: CUSTOM_PLAN_METRICS.pendingApproval, 
              icon: <Pending />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Active Custom Plans', 
              data: CUSTOM_PLAN_METRICS.activeCustomPlans, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Custom Plan Revenue', 
              data: CUSTOM_PLAN_METRICS.customPlanRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.info.main,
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` : metric.data.value}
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
            <Tab label="All Requests" />
            <Tab label="Pending" />
            <Tab label="Active Plans" />
          </Tabs>

          {/* All Requests / Pending Tab */}
          {(activeTab === 0 || activeTab === 1) && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by company or ID..."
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
                      <MenuItem value="under_review">Under Review</MenuItem>
                      <MenuItem value="approved">Approved</MenuItem>
                      <MenuItem value="rejected">Rejected</MenuItem>
                    </Select>
                  </FormControl>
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
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan Type</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Users</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Requested Price</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Assigned To</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredRequests
                      .filter(request => activeTab === 0 ? true : request.status === 'pending')
                      .map((request, i) => (
                        <CustomPlanRow key={request.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                          <TableCell padding="checkbox">
                            <Checkbox sx={{ color: COLORS.text.tertiary }} />
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                              {request.requestId}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {new Date(request.requestedDate).toLocaleDateString()}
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
                              {request.planType}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {request.contractDuration} months
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                              {request.estimatedUsers}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              ₹{(request.requestedPrice / 1000).toFixed(0)}K
                            </Typography>
                            {request.negotiatedPrice && (
                              <Typography variant="caption" sx={{ color: COLORS.warning.main, display: 'block' }}>
                                Neg: ₹{(request.negotiatedPrice / 1000).toFixed(0)}K
                              </Typography>
                            )}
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
                              label={getStatusLabel(request.status)}
                              size="small"
                              sx={{ 
                                background: alpha(getStatusColor(request.status), 0.15),
                                color: getStatusColor(request.status),
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {request.assignedTo}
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
                              {request.status === 'pending' && (
                                <>
                                  <Tooltip title="Approve">
                                    <IconButton 
                                      size="small"
                                      onClick={() => {
                                        setSelectedRequest(request);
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
                        </CustomPlanRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Active Plans Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {ACTIVE_CUSTOM_PLANS.map((plan, i) => (
                  <Grid item xs={12} md={4} key={plan.id}>
                    <GlassCard sx={{ p: 3, animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={2.5}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <EmojiEvents />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {plan.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {plan.planName}
                              </Typography>
                            </Box>
                          </Stack>
                          <Chip 
                            label={getStatusLabel(plan.status)}
                            size="small"
                            sx={{ 
                              background: alpha(getStatusColor(plan.status), 0.15),
                              color: getStatusColor(plan.status),
                              fontWeight: 700,
                            }}
                          />
                        </Stack>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Monthly Revenue
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.2rem' }}>
                              ₹{(plan.monthlyRevenue / 1000).toFixed(0)}K
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Users
                            </Typography>
                            <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.2rem' }}>
                              {plan.users}
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Contract Ends
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {new Date(plan.contractEnd).toLocaleDateString()}
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Account Manager
                            </Typography>
                            <Chip 
                              label={plan.accountManager}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </Grid>
                        </Grid>

                        <Stack direction="row" spacing={1}>
                          <SecondaryButton size="small" fullWidth startIcon={<Visibility />}>
                            Details
                          </SecondaryButton>
                          {plan.status === 'renewal_due' && (
                            <PrimaryButton size="small" fullWidth startIcon={<Handshake />}>
                              Renew
                            </PrimaryButton>
                          )}
                        </Stack>
                      </Stack>
                    </GlassCard>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </GlassCard>

        {/* Request Details Dialog */}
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
                      label={getStatusLabel(selectedRequest.status)}
                      sx={{ 
                        background: alpha(getStatusColor(selectedRequest.status), 0.15),
                        color: getStatusColor(selectedRequest.status),
                        fontWeight: 700,
                      }}
                    />
                    <Chip 
                      label={selectedRequest.priority}
                      sx={{ 
                        background: alpha(getPriorityColor(selectedRequest.priority), 0.15),
                        color: getPriorityColor(selectedRequest.priority),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {/* Contact Information */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Contact Information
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
                          Assigned To
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.assignedTo}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Plan Requirements */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Plan Requirements
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Estimated Users
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          {selectedRequest.estimatedUsers}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Interviews/Month
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.2rem' }}>
                          {selectedRequest.requirements.interviews === -1 ? 'Unlimited' : selectedRequest.requirements.interviews}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Storage
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.requirements.storage === -1 ? 'Unlimited' : selectedRequest.requirements.storage}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          SLA
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          {selectedRequest.requirements.sla}
                        </Typography>
                      </Grid>
                    </Grid>
                    
                    <Divider sx={{ my: 2, borderColor: COLORS.border.main }} />
                    
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                      Additional Features
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                      {selectedRequest.requirements.customBranding && (
                        <Chip label="Custom Branding" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                      )}
                      {selectedRequest.requirements.dedicatedSupport && (
                        <Chip label="Dedicated Support" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                      )}
                      {selectedRequest.requirements.customIntegration && (
                        <Chip label="Custom Integration" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                      )}
                      {selectedRequest.requirements.whiteLabel && (
                        <Chip label="White Label" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                      )}
                    </Stack>
                  </Paper>

                  {/* Pricing */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Pricing Details
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Requested Price
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          ₹{selectedRequest.requestedPrice.toLocaleString()}
                        </Typography>
                      </Grid>
                      {selectedRequest.negotiatedPrice && (
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            Negotiated Price
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                            ₹{selectedRequest.negotiatedPrice.toLocaleString()}
                          </Typography>
                        </Grid>
                      )}
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Billing Cycle
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600, textTransform: 'capitalize' }}>
                          {selectedRequest.billingCycle}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Contract Duration
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedRequest.contractDuration} months
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Special Requests */}
                  {selectedRequest.specialRequests.length > 0 && (
                    <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                      <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                        Special Requests
                      </Typography>
                      <List dense>
                        {selectedRequest.specialRequests.map((request, idx) => (
                          <ListItem key={idx} sx={{ px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <Star sx={{ fontSize: 16, color: COLORS.warning.main }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={request}
                              primaryTypographyProps={{ color: '#fff', fontSize: '0.875rem' }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </Paper>
                  )}

                  {/* Notes */}
                  {selectedRequest.notes && (
                    <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                      <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 1 }}>
                        Notes
                      </Typography>
                      <Typography sx={{ color: '#fff' }}>
                        {selectedRequest.notes}
                      </Typography>
                    </Paper>
                  )}
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
                {selectedRequest.status === 'pending' && (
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
            Approve Custom Plan Request
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                Review the details and confirm approval of this custom plan request
              </Alert>
              
              <TextField
                label="Negotiated Price (₹)"
                type="number"
                value={approvalForm.negotiatedPrice}
                onChange={(e) => setApprovalForm({...approvalForm, negotiatedPrice: e.target.value})}
                fullWidth
                placeholder={selectedRequest?.requestedPrice?.toString()}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <TextField
                label="Contract Duration (months)"
                type="number"
                value={approvalForm.contractDuration}
                onChange={(e) => setApprovalForm({...approvalForm, contractDuration: e.target.value})}
                fullWidth
                placeholder={selectedRequest?.contractDuration?.toString()}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <TextField
                label="Approval Notes"
                value={approvalForm.notes}
                onChange={(e) => setApprovalForm({...approvalForm, notes: e.target.value})}
                multiline
                rows={4}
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
            <SecondaryButton onClick={() => setApproveDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <ApproveButton startIcon={<CheckCircle />} onClick={handleApprove}>
              Approve Request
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
            Reject Custom Plan Request
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                Please provide a reason for rejecting this custom plan request
              </Alert>
              
              <TextField
                label="Rejection Reason"
                value={rejectionForm.reason}
                onChange={(e) => setRejectionForm({...rejectionForm, reason: e.target.value})}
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

              <TextField
                label="Alternative Suggestion"
                value={rejectionForm.alternativeSuggestion}
                onChange={(e) => setRejectionForm({...rejectionForm, alternativeSuggestion: e.target.value})}
                multiline
                rows={3}
                fullWidth
                placeholder="Suggest a standard plan or modified requirements..."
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

export default CustomPlans;