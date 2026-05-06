/**
 * ============================================================
 * 🗄️ DATA RETENTION - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive data retention management with:
 * - Retention policies by data category
 * - Automated deletion schedules
 * - Legal hold management
 * - Archive configuration
 * - Compliance monitoring
 * - Data lifecycle visualization
 * - Retention reports and analytics
 * - Audit trail
 * - Exception handling
 * - Regulatory compliance (GDPR, CCPA, SOX, HIPAA)
 * - Backup retention
 * - Soft delete vs hard delete
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, LinearProgress, Select, MenuItem, FormControl,
  InputLabel, Slider,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Storage, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, Schedule, DeleteForever,
  CloudDownload, Archive, ExpandMore, Lock, History,
  VerifiedUser, Error as ErrorIcon, Warning, CheckCircle,
  Info, Assignment, Article, FormatListNumbered, Restore,
  Timer, Event, CalendarToday, AutoDelete, Backup,
  Folder, FolderSpecial, ReportProblem, BarChart, PieChart,
  Timeline, TrendingUp, DataUsage, Assessment, Description,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;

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

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const PolicyCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-2px)',
  },
});

const CategoryCard = styled(Paper)(({ categoryColor }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${categoryColor || COLORS.border.main}`,
  transition: 'all 0.3s ease',
}));

const LegalHoldCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${COLORS.warning.main}`,
  transition: 'all 0.3s ease',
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

// Mock Data Retention Data
const RETENTION_POLICIES = [
  {
    id: 'user-accounts',
    category: 'User Accounts',
    icon: <Assignment />,
    color: COLORS.primary.main,
    dataTypes: ['Account Information', 'Profile Data', 'Preferences'],
    retentionPeriod: 90,
    retentionUnit: 'days',
    triggerEvent: 'Account deletion',
    softDelete: true,
    autoDelete: true,
    totalRecords: 125487,
    scheduledDeletion: 3421,
    legalBasis: 'GDPR Article 17',
    lastReview: '2024-12-15',
  },
  {
    id: 'interview-data',
    category: 'Interview Data',
    icon: <DataUsage />,
    color: COLORS.info.main,
    dataTypes: ['Video Recordings', 'Audio Transcripts', 'AI Assessments', 'Interview Metadata'],
    retentionPeriod: 2,
    retentionUnit: 'years',
    triggerEvent: 'Interview completion',
    softDelete: true,
    autoDelete: true,
    totalRecords: 45678,
    scheduledDeletion: 892,
    legalBasis: 'Legitimate Interest',
    lastReview: '2024-12-10',
  },
  {
    id: 'payment-records',
    category: 'Payment Records',
    icon: <Assessment />,
    color: COLORS.success.main,
    dataTypes: ['Invoices', 'Transaction History', 'Payment Methods', 'Billing Addresses'],
    retentionPeriod: 7,
    retentionUnit: 'years',
    triggerEvent: 'Transaction date',
    softDelete: false,
    autoDelete: false,
    totalRecords: 89234,
    scheduledDeletion: 0,
    legalBasis: 'Tax Law / SOX',
    lastReview: '2024-12-08',
  },
  {
    id: 'analytics-logs',
    category: 'Analytics & Logs',
    icon: <BarChart />,
    color: COLORS.warning.main,
    dataTypes: ['Usage Logs', 'Analytics Data', 'Performance Metrics', 'Error Logs'],
    retentionPeriod: 26,
    retentionUnit: 'months',
    triggerEvent: 'Log creation',
    softDelete: false,
    autoDelete: true,
    totalRecords: 5678912,
    scheduledDeletion: 234567,
    legalBasis: 'Legitimate Interest',
    lastReview: '2024-12-05',
  },
  {
    id: 'backup-data',
    category: 'Backup & Archives',
    icon: <Backup />,
    color: COLORS.secondary.main,
    dataTypes: ['System Backups', 'Archived Data', 'Historical Records'],
    retentionPeriod: 5,
    retentionUnit: 'years',
    triggerEvent: 'Backup creation',
    softDelete: false,
    autoDelete: false,
    totalRecords: 234567,
    scheduledDeletion: 0,
    legalBasis: 'Business Continuity',
    lastReview: '2024-12-01',
  },
  {
    id: 'communication-history',
    category: 'Communications',
    icon: <Description />,
    color: COLORS.error.main,
    dataTypes: ['Emails', 'Notifications', 'Messages', 'Support Tickets'],
    retentionPeriod: 1,
    retentionUnit: 'year',
    triggerEvent: 'Communication sent',
    softDelete: true,
    autoDelete: true,
    totalRecords: 456789,
    scheduledDeletion: 12345,
    legalBasis: 'Legitimate Interest',
    lastReview: '2024-11-28',
  },
];

const LEGAL_HOLDS = [
  {
    id: 'LH-2024-001',
    title: 'Employment Litigation - Case #45678',
    category: 'Legal Proceeding',
    appliedTo: ['interview-data', 'communication-history'],
    startDate: '2024-11-15',
    estimatedEnd: '2025-05-15',
    status: 'active',
    recordsAffected: 2345,
    requestedBy: 'Legal Department',
    reason: 'Pending employment discrimination lawsuit',
  },
  {
    id: 'LH-2024-002',
    title: 'Regulatory Audit - Data Protection',
    category: 'Regulatory Investigation',
    appliedTo: ['user-accounts', 'analytics-logs'],
    startDate: '2024-12-01',
    estimatedEnd: '2025-02-01',
    status: 'active',
    recordsAffected: 5678,
    requestedBy: 'Compliance Officer',
    reason: 'GDPR compliance audit by supervisory authority',
  },
  {
    id: 'LH-2023-015',
    title: 'Contract Dispute Resolution',
    category: 'Legal Proceeding',
    appliedTo: ['payment-records'],
    startDate: '2023-08-20',
    estimatedEnd: '2024-12-20',
    status: 'completed',
    recordsAffected: 234,
    requestedBy: 'Legal Department',
    reason: 'Vendor contract dispute',
  },
];

const DELETION_SCHEDULE = [
  {
    category: 'User Accounts',
    scheduledDate: '2025-01-10',
    recordCount: 1247,
    estimatedSize: '245 MB',
    status: 'scheduled',
  },
  {
    category: 'Interview Data',
    scheduledDate: '2025-01-15',
    recordCount: 892,
    estimatedSize: '18.5 GB',
    status: 'scheduled',
  },
  {
    category: 'Analytics & Logs',
    scheduledDate: '2025-01-05',
    recordCount: 234567,
    estimatedSize: '3.2 GB',
    status: 'in-progress',
  },
  {
    category: 'Communications',
    scheduledDate: '2025-01-08',
    recordCount: 12345,
    estimatedSize: '890 MB',
    status: 'scheduled',
  },
];

const RETENTION_STATISTICS = {
  totalDataSize: '2.4 TB',
  activeRecords: 7124567,
  scheduledForDeletion: 249025,
  underLegalHold: 8023,
  archivedRecords: 234567,
  deletedLastMonth: 189234,
  storageUsed: 68,
};

const COMPLIANCE_REGULATIONS = [
  { name: 'GDPR', requirement: '30 days response time', status: 'compliant' },
  { name: 'CCPA', requirement: 'Delete within 45 days', status: 'compliant' },
  { name: 'SOX', requirement: '7 years financial records', status: 'compliant' },
  { name: 'HIPAA', requirement: 'N/A', status: 'not-applicable' },
];

// Main Component
const DataRetention = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [legalHoldDialogOpen, setLegalHoldDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Retention policies saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditPolicy = (policy) => {
    setSelectedPolicy(policy);
    setEditDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting retention report...', severity: 'info' });
  };

  const handleRunDeletion = () => {
    setSnackbar({ open: true, message: 'Deletion job started', severity: 'success' });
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
                  <Storage sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Data Retention
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage data lifecycle and retention policies
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                  Export Report
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics Overview */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <PolicyCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Data Size
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                  {RETENTION_STATISTICS.totalDataSize}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={RETENTION_STATISTICS.storageUsed}
                  sx={{
                    height: 6,
                    borderRadius: RADIUS.xs,
                    background: COLORS.background.paper,
                    '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                  }}
                />
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {RETENTION_STATISTICS.storageUsed}% storage used
                </Typography>
              </Stack>
            </PolicyCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <PolicyCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Records
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '2rem' }}>
                  {RETENTION_STATISTICS.activeRecords.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  Currently stored
                </Typography>
              </Stack>
            </PolicyCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <PolicyCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Scheduled Deletion
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '2rem' }}>
                  {RETENTION_STATISTICS.scheduledForDeletion.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  Pending removal
                </Typography>
              </Stack>
            </PolicyCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <PolicyCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Legal Hold
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '2rem' }}>
                  {RETENTION_STATISTICS.underLegalHold.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  Protected records
                </Typography>
              </Stack>
            </PolicyCard>
          </Grid>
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
            <Tab label="Retention Policies" />
            <Tab label="Deletion Schedule" />
            <Tab label="Legal Holds" />
            <Tab label="Compliance" />
            <Tab label="Audit Log" />
          </Tabs>

          {/* Retention Policies Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Data Retention Policies
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    Add Policy
                  </SecondaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {RETENTION_POLICIES.map((policy, i) => (
                    <Grid item xs={12} md={6} key={policy.id}>
                      <CategoryCard 
                        categoryColor={policy.color}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(policy.color, 0.15), color: policy.color }}>
                              {policy.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {policy.category}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {policy.dataTypes.slice(0, 2).join(', ')}
                                {policy.dataTypes.length > 2 && ` +${policy.dataTypes.length - 2} more`}
                              </Typography>
                            </Box>
                            <IconButton 
                              size="small" 
                              onClick={() => handleEditPolicy(policy)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              <Edit sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Retention Details */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Retention Period
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Timer sx={{ fontSize: 16, color: policy.color }} />
                                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                    {policy.retentionPeriod} {policy.retentionUnit}
                                  </Typography>
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Trigger Event
                                </Typography>
                                <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                  {policy.triggerEvent}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Records
                                </Typography>
                                <Typography sx={{ color: policy.color, fontWeight: 700 }}>
                                  {policy.totalRecords.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Scheduled Deletion
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  {policy.scheduledDeletion.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Settings */}
                          <Stack spacing={1}>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                              {policy.softDelete && (
                                <Chip 
                                  label="Soft Delete" 
                                  size="small" 
                                  sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                                />
                              )}
                              {policy.autoDelete && (
                                <Chip 
                                  label="Auto Delete" 
                                  size="small" 
                                  sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                                />
                              )}
                              <Chip 
                                label={policy.legalBasis} 
                                size="small" 
                                sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                              />
                            </Stack>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Last reviewed: {policy.lastReview}
                            </Typography>
                          </Stack>
                        </Stack>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Deletion Schedule Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Upcoming Deletions
                  </Typography>
                  <PrimaryButton startIcon={<AutoDelete />} onClick={handleRunDeletion}>
                    Run Deletion Now
                  </PrimaryButton>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Automated Deletion Schedule</AlertTitle>
                  Records are automatically deleted based on retention policies. Legal holds will prevent deletion.
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Category</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Scheduled Date</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Record Count</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Estimated Size</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {DELETION_SCHEDULE.map((schedule, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {schedule.category}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <CalendarToday sx={{ fontSize: 16, color: COLORS.primary.main }} />
                              <Typography sx={{ color: '#fff' }}>
                                {schedule.scheduledDate}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {schedule.recordCount.toLocaleString()}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {schedule.estimatedSize}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={schedule.status}
                              size="small"
                              sx={{
                                background: schedule.status === 'in-progress' ? COLORS.warning.bg : COLORS.info.bg,
                                color: schedule.status === 'in-progress' ? COLORS.warning.main : COLORS.info.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="View Details">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Visibility sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Cancel">
                                <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                  <Cancel sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Deletion History */}
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Deletion History
                  </Typography>
                  <PolicyCard>
                    <Grid container spacing={3}>
                      <Grid item xs={6} md={3}>
                        <Stack spacing={0.5} sx={{ textAlign: 'center' }}>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '2rem' }}>
                            {RETENTION_STATISTICS.deletedLastMonth.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Deleted Last Month
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Stack spacing={0.5} sx={{ textAlign: 'center' }}>
                          <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '2rem' }}>
                            94.2%
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Success Rate
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Stack spacing={0.5} sx={{ textAlign: 'center' }}>
                          <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '2rem' }}>
                            12.5 TB
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Space Freed
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Stack spacing={0.5} sx={{ textAlign: 'center' }}>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                            0
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Failed Jobs
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                  </PolicyCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Legal Holds Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Legal Holds & Preservation
                  </Typography>
                  <PrimaryButton startIcon={<Add />} onClick={() => setLegalHoldDialogOpen(true)}>
                    New Legal Hold
                  </PrimaryButton>
                </Stack>

                <Alert severity="error" sx={{ background: alpha(COLORS.error.main, 0.1) }}>
                  <AlertTitle>Active Legal Holds</AlertTitle>
                  {LEGAL_HOLDS.filter(h => h.status === 'active').length} active legal holds preventing automatic deletion of {RETENTION_STATISTICS.underLegalHold.toLocaleString()} records.
                </Alert>

                <Grid container spacing={3}>
                  {LEGAL_HOLDS.map((hold, i) => (
                    <Grid item xs={12} key={hold.id}>
                      <LegalHoldCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={4}>
                            <Stack spacing={1}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Lock sx={{ color: COLORS.warning.main, fontSize: 20 }} />
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {hold.title}
                                </Typography>
                              </Stack>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {hold.id} • {hold.category}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={3}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Duration
                              </Typography>
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {hold.startDate} → {hold.estimatedEnd}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Records Affected
                              </Typography>
                              <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                {hold.recordsAffected.toLocaleString()}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Chip
                              label={hold.status}
                              sx={{
                                background: hold.status === 'active' ? COLORS.error.bg : COLORS.success.bg,
                                color: hold.status === 'active' ? COLORS.error.main : COLORS.success.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Grid>

                          <Grid item xs={12} md={1}>
                            <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                              <Tooltip title="View Details">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Visibility sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              {hold.status === 'active' && (
                                <Tooltip title="Release Hold">
                                  <IconButton size="small" sx={{ color: COLORS.success.main }}>
                                    <Check sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Stack>
                          </Grid>
                        </Grid>

                        <Divider sx={{ borderColor: COLORS.border.main, my: 2 }} />

                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Requested By
                            </Typography>
                            <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                              {hold.requestedBy}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Reason
                            </Typography>
                            <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                              {hold.reason}
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Applied To
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                              {hold.appliedTo.map((categoryId, idx) => {
                                const policy = RETENTION_POLICIES.find(p => p.id === categoryId);
                                return policy ? (
                                  <Chip
                                    key={idx}
                                    label={policy.category}
                                    size="small"
                                    sx={{
                                      background: alpha(policy.color, 0.15),
                                      color: policy.color,
                                      fontWeight: 600,
                                    }}
                                  />
                                ) : null;
                              })}
                            </Stack>
                          </Grid>
                        </Grid>
                      </LegalHoldCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Compliance Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Regulatory Compliance
                </Typography>

                <Grid container spacing={3}>
                  {COMPLIANCE_REGULATIONS.map((regulation, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <PolicyCard>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ 
                            width: 48, 
                            height: 48, 
                            background: regulation.status === 'compliant' ? COLORS.success.bg : 
                                       regulation.status === 'not-applicable' ? COLORS.text.tertiary + '20' : COLORS.error.bg,
                            color: regulation.status === 'compliant' ? COLORS.success.main : 
                                  regulation.status === 'not-applicable' ? COLORS.text.tertiary : COLORS.error.main,
                          }}>
                            {regulation.status === 'compliant' ? <CheckCircle /> : 
                             regulation.status === 'not-applicable' ? <Info /> : <Warning />}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                              {regulation.name}
                            </Typography>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {regulation.requirement}
                            </Typography>
                          </Box>
                          <Chip
                            label={regulation.status === 'compliant' ? 'Compliant' : 
                                  regulation.status === 'not-applicable' ? 'N/A' : 'Non-Compliant'}
                            sx={{
                              background: regulation.status === 'compliant' ? COLORS.success.bg : 
                                         regulation.status === 'not-applicable' ? COLORS.text.tertiary + '20' : COLORS.error.bg,
                              color: regulation.status === 'compliant' ? COLORS.success.main : 
                                    regulation.status === 'not-applicable' ? COLORS.text.tertiary : COLORS.error.main,
                              fontWeight: 700,
                            }}
                          />
                        </Stack>
                      </PolicyCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Retention Policy Summary */}
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Retention Policy Summary
                  </Typography>
                  <PolicyCard>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Category</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Retention Period</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Legal Basis</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Compliance</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {RETENTION_POLICIES.map((policy) => (
                            <TableRow key={policy.id}>
                              <TableCell sx={{ color: '#fff' }}>{policy.category}</TableCell>
                              <TableCell sx={{ color: COLORS.text.tertiary }}>
                                {policy.retentionPeriod} {policy.retentionUnit}
                              </TableCell>
                              <TableCell sx={{ color: COLORS.text.tertiary }}>{policy.legalBasis}</TableCell>
                              <TableCell>
                                <CheckCircle sx={{ color: COLORS.success.main, fontSize: 20 }} />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </PolicyCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Audit Log Tab */}
          {activeTab === 4 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Retention Audit Log
                  </Typography>
                  <SecondaryButton startIcon={<Download />}>
                    Export Audit Log
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Timestamp</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Category</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Records Affected</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>User</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Details</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {[
                        { timestamp: '2024-12-28 14:32:15', action: 'Deleted', category: 'User Accounts', records: 1247, user: 'System (Automated)', details: 'Retention policy triggered' },
                        { timestamp: '2024-12-28 10:15:42', action: 'Legal Hold Applied', category: 'Interview Data', records: 892, user: 'sarah.johnson@hireai.com', details: 'Case #LH-2024-001' },
                        { timestamp: '2024-12-27 23:45:18', action: 'Policy Updated', category: 'Payment Records', records: 0, user: 'mike.chen@hireai.com', details: 'Extended retention to 7 years' },
                        { timestamp: '2024-12-27 16:20:33', action: 'Archived', category: 'Analytics & Logs', records: 234567, user: 'System (Automated)', details: 'Moved to cold storage' },
                        { timestamp: '2024-12-27 09:10:55', action: 'Deleted', category: 'Communications', records: 12345, user: 'System (Automated)', details: 'Retention policy triggered' },
                      ].map((log, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell sx={{ color: COLORS.text.tertiary, fontFamily: 'monospace', fontSize: '0.875rem' }}>
                            {log.timestamp}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={log.action}
                              size="small"
                              sx={{
                                background: log.action === 'Deleted' ? COLORS.error.bg :
                                           log.action === 'Legal Hold Applied' ? COLORS.warning.bg :
                                           log.action === 'Archived' ? COLORS.info.bg : COLORS.primary.bg,
                                color: log.action === 'Deleted' ? COLORS.error.main :
                                       log.action === 'Legal Hold Applied' ? COLORS.warning.main :
                                       log.action === 'Archived' ? COLORS.info.main : COLORS.primary.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: '#fff' }}>{log.category}</TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>{log.records.toLocaleString()}</TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>{log.user}</TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>{log.details}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Policy Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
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
          {selectedPolicy && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Retention Policy: {selectedPolicy.category}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Retention Period"
                        type="number"
                        defaultValue={selectedPolicy.retentionPeriod}
                        fullWidth
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth>
                        <InputLabel sx={{ color: COLORS.text.tertiary }}>Unit</InputLabel>
                        <Select
                          defaultValue={selectedPolicy.retentionUnit}
                          sx={{
                            color: '#fff',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                            '& .MuiSvgIcon-root': { color: '#fff' },
                          }}
                        >
                          <MenuItem value="days">Days</MenuItem>
                          <MenuItem value="months">Months</MenuItem>
                          <MenuItem value="years">Years</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>

                  <TextField
                    label="Trigger Event"
                    defaultValue={selectedPolicy.triggerEvent}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Legal Basis"
                    defaultValue={selectedPolicy.legalBasis}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <Stack spacing={2}>
                    <FormControlLabel
                      control={
                        <Switch
                          defaultChecked={selectedPolicy.softDelete}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                          }}
                        />
                      }
                      label={<Typography sx={{ color: '#fff' }}>Soft Delete (30-day recovery period)</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          defaultChecked={selectedPolicy.autoDelete}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                          }}
                        />
                      }
                      label={<Typography sx={{ color: '#fff' }}>Automated Deletion</Typography>}
                    />
                  </Stack>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setEditDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Retention policy updated', severity: 'success' });
                  }}
                >
                  Save Changes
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

export default DataRetention;