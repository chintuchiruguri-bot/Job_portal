/**
 * ============================================================
 * ⚖️ DISPUTES - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive payment dispute management with:
 * - Chargeback handling
 * - Dispute tracking
 * - Evidence collection & submission
 * - Dispute resolution workflow
 * - Communication timeline
 * - Win/loss analytics
 * - Dispute categories
 * - Payment provider integration
 * - Automated responses
 * - Historical data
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
} from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineDot, TimelineContent, TimelineOppositeContent,
} from '@mui/lab';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Gavel, Warning, CheckCircle, Cancel, HourglassEmpty, Info,
  AttachMoney, TrendingUp, TrendingDown, Assessment, Business,
  Visibility, Send, CloudUpload, CloudDownload, Refresh, Search,
  FilterList, Description, Receipt, AccountBalance, CreditCard,
  Email, Sms, Phone, Chat, AttachFile, InsertDriveFile,
  Schedule, History, Flag, PriorityHigh, Speed, EmojiEvents,
  ThumbUp, ThumbDown, Balance, MonetizationOn, Error as ErrorIcon,
  Timeline as TimelineIcon, FiberManualRecord, CalendarToday,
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

const DisputeRow = styled(TableRow)({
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

const AcceptButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '8px 20px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.success,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.success.main, 0.3)}` },
});

const ChallengeButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '8px 20px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.warning,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.warning.main, 0.3)}` },
});

// Mock Dispute Data
const DISPUTE_METRICS = {
  openDisputes: { value: 12, change: -16.7, trend: 'down' },
  disputedAmount: { value: 1850000, change: -22.3, trend: 'down' },
  winRate: { value: 78.5, change: 5.2, trend: 'up' },
  avgResolutionTime: { value: 18, change: -12.5, trend: 'down' }, // days
};

const DISPUTES = [
  {
    id: 'disp-001',
    disputeId: 'DSP-2024-5678',
    transactionId: 'TXN-2024-062345',
    company: 'Tech Solutions Inc',
    contactEmail: 'billing@techsolutions.com',
    amount: 180000,
    disputeType: 'chargeback',
    reason: 'Product Not Received',
    reasonCode: 'C08',
    detailedReason: 'Customer claims they did not receive the service as promised',
    filedDate: '2024-12-25T14:30:00',
    dueDate: '2025-01-08T23:59:59',
    status: 'open',
    priority: 'high',
    plan: 'Premium Plus',
    paymentMethod: 'Credit Card',
    cardBrand: 'Visa',
    cardLast4: '4532',
    provider: 'Stripe',
    evidenceSubmitted: false,
    evidenceDueDate: '2025-01-01T23:59:59',
    daysUntilDue: 3,
    customerCommunication: 4,
    supportTickets: 2,
  },
  {
    id: 'disp-002',
    disputeId: 'DSP-2024-5679',
    transactionId: 'TXN-2024-062340',
    company: 'Digital Marketing Ltd',
    contactEmail: 'accounts@digitalmarketing.com',
    amount: 120000,
    disputeType: 'chargeback',
    reason: 'Service Not As Described',
    reasonCode: 'C32',
    detailedReason: 'Customer states the service features were misrepresented',
    filedDate: '2024-12-26T10:15:00',
    dueDate: '2025-01-09T23:59:59',
    status: 'evidence_required',
    priority: 'high',
    plan: 'Business',
    paymentMethod: 'Credit Card',
    cardBrand: 'Mastercard',
    cardLast4: '8765',
    provider: 'Razorpay',
    evidenceSubmitted: false,
    evidenceDueDate: '2025-01-02T23:59:59',
    daysUntilDue: 4,
    customerCommunication: 6,
    supportTickets: 3,
  },
  {
    id: 'disp-003',
    disputeId: 'DSP-2024-5680',
    transactionId: 'TXN-2024-062335',
    company: 'Startup Ventures',
    contactEmail: 'finance@startupventures.com',
    amount: 95000,
    disputeType: 'inquiry',
    reason: 'Duplicate Charge',
    reasonCode: 'D10',
    detailedReason: 'Customer reports being charged twice for the same service',
    filedDate: '2024-12-27T16:45:00',
    dueDate: '2025-01-10T23:59:59',
    status: 'under_review',
    priority: 'medium',
    plan: 'Standard',
    paymentMethod: 'Credit Card',
    cardBrand: 'Visa',
    cardLast4: '9876',
    provider: 'Stripe',
    evidenceSubmitted: true,
    evidenceDueDate: '2025-01-03T23:59:59',
    daysUntilDue: 5,
    customerCommunication: 2,
    supportTickets: 1,
  },
  {
    id: 'disp-004',
    disputeId: 'DSP-2024-5681',
    transactionId: 'TXN-2024-062330',
    company: 'Enterprise Corp',
    contactEmail: 'payments@enterprisecorp.com',
    amount: 250000,
    disputeType: 'chargeback',
    reason: 'Fraudulent Transaction',
    reasonCode: 'F29',
    detailedReason: 'Card not present fraud - customer denies authorizing the transaction',
    filedDate: '2024-12-28T09:30:00',
    dueDate: '2025-01-11T23:59:59',
    status: 'open',
    priority: 'critical',
    plan: 'Enterprise Pro',
    paymentMethod: 'Credit Card',
    cardBrand: 'American Express',
    cardLast4: '1234',
    provider: 'Razorpay',
    evidenceSubmitted: false,
    evidenceDueDate: '2025-01-04T23:59:59',
    daysUntilDue: 6,
    customerCommunication: 1,
    supportTickets: 0,
  },
  {
    id: 'disp-005',
    disputeId: 'DSP-2024-5682',
    transactionId: 'TXN-2024-062325',
    company: 'Global Services',
    contactEmail: 'billing@globalservices.com',
    amount: 85000,
    disputeType: 'retrieval',
    reason: 'Credit Not Processed',
    reasonCode: 'C14',
    detailedReason: 'Customer claims promised credit/refund was not processed',
    filedDate: '2024-12-23T11:20:00',
    dueDate: '2025-01-06T23:59:59',
    status: 'won',
    priority: 'medium',
    plan: 'Business',
    paymentMethod: 'Credit Card',
    cardBrand: 'Visa',
    cardLast4: '5432',
    provider: 'Stripe',
    evidenceSubmitted: true,
    resolvedDate: '2024-12-28T14:30:00',
    resolution: 'won',
    resolutionNotes: 'Provided comprehensive evidence of service delivery and customer usage',
    daysUntilDue: -1,
    customerCommunication: 8,
    supportTickets: 4,
  },
];

const DISPUTE_TIMELINE = [
  {
    id: 'evt-001',
    timestamp: '2024-12-25T14:30:00',
    event: 'Dispute Filed',
    description: 'Chargeback initiated by customer',
    actor: 'Customer',
    type: 'dispute',
  },
  {
    id: 'evt-002',
    timestamp: '2024-12-25T15:45:00',
    event: 'Dispute Received',
    description: 'Notification received from payment provider',
    actor: 'System',
    type: 'system',
  },
  {
    id: 'evt-003',
    timestamp: '2024-12-26T10:00:00',
    event: 'Case Reviewed',
    description: 'Initial review completed by admin team',
    actor: 'Admin: Sarah Johnson',
    type: 'review',
  },
  {
    id: 'evt-004',
    timestamp: '2024-12-27T11:30:00',
    event: 'Evidence Collected',
    description: 'Supporting documentation gathered',
    actor: 'Admin: Mike Chen',
    type: 'evidence',
  },
  {
    id: 'evt-005',
    timestamp: '2024-12-28T14:30:00',
    event: 'Evidence Submitted',
    description: 'Complete evidence package submitted to provider',
    actor: 'Admin: Sarah Johnson',
    type: 'submission',
  },
];

const DISPUTE_REASONS = [
  { reason: 'Product Not Received', code: 'C08', count: 45, winRate: 82, avgAmount: 125000 },
  { reason: 'Service Not As Described', code: 'C32', count: 38, winRate: 75, avgAmount: 95000 },
  { reason: 'Fraudulent Transaction', code: 'F29', count: 28, winRate: 65, avgAmount: 180000 },
  { reason: 'Duplicate Charge', code: 'D10', count: 22, winRate: 90, avgAmount: 75000 },
  { reason: 'Credit Not Processed', code: 'C14', count: 18, winRate: 88, avgAmount: 65000 },
  { reason: 'Others', code: 'OTH', count: 12, winRate: 70, avgAmount: 85000 },
];

const DISPUTE_STATISTICS = [
  { period: 'This Week', open: 12, won: 8, lost: 3, total: 23, winRate: 72.7 },
  { period: 'Last Week', open: 0, won: 12, lost: 2, total: 14, winRate: 85.7 },
  { period: 'This Month', open: 12, won: 34, lost: 9, total: 55, winRate: 79.1 },
  { period: 'Last Month', open: 0, won: 38, lost: 14, total: 52, winRate: 73.1 },
  { period: 'This Quarter', open: 12, won: 98, lost: 27, total: 137, winRate: 78.4 },
  { period: 'Last Quarter', open: 0, won: 92, lost: 31, total: 123, winRate: 74.8 },
];

const EVIDENCE_TEMPLATES = [
  { name: 'Service Delivery Proof', required: true, uploaded: false },
  { name: 'Customer Communication Log', required: true, uploaded: false },
  { name: 'Terms of Service Agreement', required: true, uploaded: false },
  { name: 'Usage Analytics Report', required: false, uploaded: false },
  { name: 'Invoice & Receipt', required: true, uploaded: false },
  { name: 'Cancellation Policy', required: false, uploaded: false },
];

// Main Component
const Disputes = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [evidenceDialogOpen, setEvidenceDialogOpen] = useState(false);
  const [acceptDialogOpen, setAcceptDialogOpen] = useState(false);
  const [challengeDialogOpen, setChallengeDialogOpen] = useState(false);

  const [responseNotes, setResponseNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const filteredDisputes = useMemo(() => {
    return DISPUTES.filter(dispute => {
      const matchesSearch = 
        dispute.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dispute.disputeId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || dispute.status === statusFilter;
      const matchesType = typeFilter === 'all' || dispute.disputeType === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [searchQuery, statusFilter, typeFilter]);

  const handleViewDetails = (dispute) => {
    setSelectedDispute(dispute);
    setDetailsDialogOpen(true);
  };

  const handleAccept = () => {
    setSnackbar({ open: true, message: 'Dispute accepted', severity: 'info' });
    setAcceptDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleChallenge = () => {
    setSnackbar({ open: true, message: 'Dispute challenged - evidence submitted', severity: 'success' });
    setChallengeDialogOpen(false);
    setDetailsDialogOpen(false);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting dispute data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Dispute data refreshed', severity: 'success' });
  };

  const getStatusColor = (status) => {
    if (status === 'won') return COLORS.success.main;
    if (status === 'lost') return COLORS.error.main;
    if (status === 'open') return COLORS.warning.main;
    if (status === 'evidence_required') return COLORS.error.main;
    if (status === 'under_review') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const getPriorityColor = (priority) => {
    if (priority === 'critical') return COLORS.error.main;
    if (priority === 'high') return COLORS.warning.main;
    if (priority === 'medium') return COLORS.info.main;
    if (priority === 'low') return COLORS.success.main;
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.error }}>
                  <Gavel sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Payment Disputes
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage chargebacks and payment disputes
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
              label: 'Open Disputes', 
              data: DISPUTE_METRICS.openDisputes, 
              icon: <HourglassEmpty />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Disputed Amount', 
              data: DISPUTE_METRICS.disputedAmount, 
              icon: <MonetizationOn />, 
              color: COLORS.error.main,
              format: 'currency',
            },
            { 
              label: 'Win Rate', 
              data: DISPUTE_METRICS.winRate, 
              icon: <EmojiEvents />, 
              color: COLORS.success.main,
              suffix: '%',
            },
            { 
              label: 'Avg Resolution Time', 
              data: DISPUTE_METRICS.avgResolutionTime, 
              icon: <Speed />, 
              color: COLORS.info.main,
              suffix: ' days',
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
            <Tab label="Active Disputes" />
            <Tab label="Dispute Analysis" />
            <Tab label="Statistics" />
          </Tabs>

          {/* Active Disputes Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Filters */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search by company or dispute ID..."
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
                      <MenuItem value="open">Open</MenuItem>
                      <MenuItem value="evidence_required">Evidence Required</MenuItem>
                      <MenuItem value="under_review">Under Review</MenuItem>
                      <MenuItem value="won">Won</MenuItem>
                      <MenuItem value="lost">Lost</MenuItem>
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
                      <MenuItem value="chargeback">Chargeback</MenuItem>
                      <MenuItem value="inquiry">Inquiry</MenuItem>
                      <MenuItem value="retrieval">Retrieval</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport} fullWidth sx={{ height: '40px' }}>
                    Export
                  </PrimaryButton>
                </Grid>
              </Grid>

              {/* Disputes Table */}
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell padding="checkbox">
                        <Checkbox sx={{ color: COLORS.text.tertiary }} />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Dispute ID</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Amount</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Reason</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Priority</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Due Date</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredDisputes.map((dispute, i) => (
                      <DisputeRow key={dispute.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox sx={{ color: COLORS.text.tertiary }} />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontFamily: 'monospace' }}>
                            {dispute.disputeId}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {dispute.transactionId}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Business sx={{ fontSize: 16 }} />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                                {dispute.company}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {dispute.cardBrand} •••• {dispute.cardLast4}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1rem' }}>
                            ₹{dispute.amount.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {dispute.plan}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={dispute.disputeType}
                            size="small"
                            sx={{ 
                              background: dispute.disputeType === 'chargeback' ? COLORS.error.bg : 
                                          dispute.disputeType === 'inquiry' ? COLORS.warning.bg : COLORS.info.bg,
                              color: dispute.disputeType === 'chargeback' ? COLORS.error.main : 
                                     dispute.disputeType === 'inquiry' ? COLORS.warning.main : COLORS.info.main,
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                            {dispute.reason}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Code: {dispute.reasonCode}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={dispute.priority}
                            size="small"
                            icon={dispute.priority === 'critical' ? <PriorityHigh /> : undefined}
                            sx={{ 
                              background: alpha(getPriorityColor(dispute.priority), 0.15),
                              color: getPriorityColor(dispute.priority),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={dispute.status.replace('_', ' ')}
                            size="small"
                            sx={{ 
                              background: alpha(getStatusColor(dispute.status), 0.15),
                              color: getStatusColor(dispute.status),
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack spacing={0.5}>
                            <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                              {new Date(dispute.dueDate).toLocaleDateString()}
                            </Typography>
                            {dispute.daysUntilDue > 0 ? (
                              <Chip 
                                label={`${dispute.daysUntilDue} days left`}
                                size="small"
                                sx={{ 
                                  background: dispute.daysUntilDue <= 3 ? COLORS.error.bg : COLORS.warning.bg,
                                  color: dispute.daysUntilDue <= 3 ? COLORS.error.main : COLORS.warning.main,
                                  fontWeight: 700,
                                  height: 20,
                                }}
                              />
                            ) : (
                              <Chip 
                                label="Resolved"
                                size="small"
                                sx={{ 
                                  background: COLORS.success.bg,
                                  color: COLORS.success.main,
                                  fontWeight: 700,
                                  height: 20,
                                }}
                              />
                            )}
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="View Details">
                              <IconButton 
                                size="small"
                                onClick={() => handleViewDetails(dispute)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <Visibility sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            {(dispute.status === 'open' || dispute.status === 'evidence_required') && (
                              <>
                                <Tooltip title="Submit Evidence">
                                  <IconButton 
                                    size="small"
                                    onClick={() => {
                                      setSelectedDispute(dispute);
                                      setEvidenceDialogOpen(true);
                                    }}
                                    sx={{ color: COLORS.warning.main }}
                                  >
                                    <CloudUpload sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              </>
                            )}
                          </Stack>
                        </TableCell>
                      </DisputeRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Dispute Analysis Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Dispute Reasons Analysis
              </Typography>
              <Stack spacing={2.5}>
                {DISPUTE_REASONS.map((reason, i) => (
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
                                Code: {reason.code}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                                Avg: ₹{(reason.avgAmount / 1000).toFixed(0)}K
                              </Typography>
                            </Stack>
                          </Box>
                        </Stack>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            Win Rate
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                            {reason.winRate}%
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
                              {reason.winRate}%
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={reason.winRate}
                            sx={{ 
                              height: 12, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.default,
                              '& .MuiLinearProgress-bar': { 
                                background: reason.winRate >= 80 ? COLORS.success.main : 
                                           reason.winRate >= 70 ? COLORS.warning.main : COLORS.error.main 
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
                Dispute Resolution Statistics
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Period</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Open</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Won</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Lost</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Win Rate</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {DISPUTE_STATISTICS.map((stat, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {stat.period}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={stat.open}
                            size="small"
                            sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontWeight: 700 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={stat.won}
                            size="small"
                            sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={stat.lost}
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
                              color: stat.winRate >= 80 ? COLORS.success.main : 
                                     stat.winRate >= 70 ? COLORS.warning.main : COLORS.error.main,
                              fontWeight: 700,
                            }}>
                              {stat.winRate}%
                            </Typography>
                            <Box sx={{ width: 80 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={stat.winRate}
                                sx={{ 
                                  height: 6, 
                                  borderRadius: RADIUS.xs,
                                  background: COLORS.background.secondary,
                                  '& .MuiLinearProgress-bar': { 
                                    background: stat.winRate >= 80 ? COLORS.success.main : 
                                               stat.winRate >= 70 ? COLORS.warning.main : COLORS.error.main 
                                  },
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
          {selectedDispute && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      {selectedDispute.disputeId}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {selectedDispute.company}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      label={selectedDispute.priority}
                      sx={{ 
                        background: alpha(getPriorityColor(selectedDispute.priority), 0.15),
                        color: getPriorityColor(selectedDispute.priority),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                    <Chip 
                      label={selectedDispute.status.replace('_', ' ')}
                      sx={{ 
                        background: alpha(getStatusColor(selectedDispute.status), 0.15),
                        color: getStatusColor(selectedDispute.status),
                        textTransform: 'capitalize',
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {/* Dispute Details */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Dispute Details
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Amount in Dispute
                        </Typography>
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.5rem' }}>
                          ₹{selectedDispute.amount.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Type
                        </Typography>
                        <Chip 
                          label={selectedDispute.disputeType}
                          size="small"
                          sx={{ 
                            background: selectedDispute.disputeType === 'chargeback' ? COLORS.error.bg : COLORS.warning.bg,
                            color: selectedDispute.disputeType === 'chargeback' ? COLORS.error.main : COLORS.warning.main,
                            textTransform: 'capitalize',
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Reason
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                          {selectedDispute.reason} ({selectedDispute.reasonCode})
                        </Typography>
                        <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                          {selectedDispute.detailedReason}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Timeline */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Dispute Timeline
                    </Typography>
                    <Timeline position="right">
                      {DISPUTE_TIMELINE.map((event, i) => (
                        <TimelineItem key={event.id}>
                          <TimelineOppositeContent sx={{ flex: 0.3, paddingTop: 0 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {new Date(event.timestamp).toLocaleDateString()}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              {new Date(event.timestamp).toLocaleTimeString()}
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                            <TimelineDot sx={{ 
                              background: event.type === 'dispute' ? COLORS.error.main :
                                         event.type === 'submission' ? COLORS.success.main :
                                         event.type === 'evidence' ? COLORS.warning.main : COLORS.info.main 
                            }}>
                              <FiberManualRecord sx={{ fontSize: 12 }} />
                            </TimelineDot>
                            {i < DISPUTE_TIMELINE.length - 1 && <TimelineConnector />}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {event.event}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              {event.description}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.primary.main }}>
                              {event.actor}
                            </Typography>
                          </TimelineContent>
                        </TimelineItem>
                      ))}
                    </Timeline>
                  </Paper>

                  {/* Payment Information */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Payment Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Transaction ID
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedDispute.transactionId}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Plan
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedDispute.plan}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Payment Method
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedDispute.cardBrand} •••• {selectedDispute.cardLast4}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Provider
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedDispute.provider}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* Activity Summary */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Activity Summary
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Customer Communications
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          {selectedDispute.customerCommunication}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Support Tickets
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.3rem' }}>
                          {selectedDispute.supportTickets}
                        </Typography>
                      </Grid>
                      <Grid item xs={4}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Evidence Status
                        </Typography>
                        <Chip 
                          label={selectedDispute.evidenceSubmitted ? 'Submitted' : 'Pending'}
                          size="small"
                          sx={{ 
                            background: selectedDispute.evidenceSubmitted ? COLORS.success.bg : COLORS.error.bg,
                            color: selectedDispute.evidenceSubmitted ? COLORS.success.main : COLORS.error.main,
                            fontWeight: 700,
                            mt: 0.5,
                          }}
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
                {(selectedDispute.status === 'open' || selectedDispute.status === 'evidence_required') && (
                  <>
                    <AcceptButton 
                      startIcon={<ThumbDown />}
                      onClick={() => {
                        setAcceptDialogOpen(true);
                        setDetailsDialogOpen(false);
                      }}
                    >
                      Accept Dispute
                    </AcceptButton>
                    <ChallengeButton 
                      startIcon={<ThumbUp />}
                      onClick={() => {
                        setChallengeDialogOpen(true);
                        setDetailsDialogOpen(false);
                      }}
                    >
                      Challenge Dispute
                    </ChallengeButton>
                  </>
                )}
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Evidence Upload Dialog */}
        <Dialog
          open={evidenceDialogOpen}
          onClose={() => setEvidenceDialogOpen(false)}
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
            Submit Evidence
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                <AlertTitle>Evidence Required</AlertTitle>
                Submit comprehensive evidence to support your case
              </Alert>
              
              <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary }}>
                Required Documents
              </Typography>
              
              <Stack spacing={1.5}>
                {EVIDENCE_TEMPLATES.map((template, i) => (
                  <Paper 
                    key={i}
                    sx={{ 
                      p: 2, 
                      background: COLORS.background.secondary, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Checkbox 
                          checked={template.uploaded}
                          sx={{ color: COLORS.primary.main }}
                        />
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                            {template.name}
                          </Typography>
                          {template.required && (
                            <Chip 
                              label="Required"
                              size="small"
                              sx={{ 
                                background: COLORS.error.bg, 
                                color: COLORS.error.main,
                                height: 18,
                                fontSize: '0.7rem',
                              }}
                            />
                          )}
                        </Box>
                      </Stack>
                      <Button
                        size="small"
                        startIcon={<CloudUpload />}
                        sx={{ color: COLORS.primary.main }}
                      >
                        Upload
                      </Button>
                    </Stack>
                  </Paper>
                ))}
              </Stack>

              <TextField
                label="Additional Notes"
                value={responseNotes}
                onChange={(e) => setResponseNotes(e.target.value)}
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
            <SecondaryButton onClick={() => setEvidenceDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton startIcon={<Send />}>
              Submit Evidence
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* Accept Dispute Dialog */}
        <Dialog
          open={acceptDialogOpen}
          onClose={() => setAcceptDialogOpen(false)}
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
            Accept Dispute
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                <AlertTitle>Confirm Acceptance</AlertTitle>
                Accepting this dispute will result in a refund to the customer
              </Alert>
              
              <TextField
                label="Acceptance Notes"
                value={responseNotes}
                onChange={(e) => setResponseNotes(e.target.value)}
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
                label="Notify customer about acceptance"
                sx={{ color: '#fff' }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setAcceptDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <AcceptButton startIcon={<ThumbDown />} onClick={handleAccept}>
              Accept Dispute
            </AcceptButton>
          </DialogActions>
        </Dialog>

        {/* Challenge Dispute Dialog */}
        <Dialog
          open={challengeDialogOpen}
          onClose={() => setChallengeDialogOpen(false)}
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
            Challenge Dispute
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Submit Your Defense</AlertTitle>
                Provide evidence to challenge this dispute
              </Alert>
              
              <TextField
                label="Response to Customer Claim"
                value={responseNotes}
                onChange={(e) => setResponseNotes(e.target.value)}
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
                label="I have reviewed all evidence before submission"
                sx={{ color: '#fff' }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setChallengeDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <ChallengeButton startIcon={<ThumbUp />} onClick={handleChallenge}>
              Challenge Dispute
            </ChallengeButton>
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

export default Disputes;