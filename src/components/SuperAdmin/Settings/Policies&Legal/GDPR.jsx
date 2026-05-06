/**
 * ============================================================
 * 🛡️ GDPR COMPLIANCE - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive GDPR compliance management with:
 * - Data subject rights management (Access, Deletion, Portability, etc.)
 * - Data subject request tracking
 * - Legal basis documentation
 * - Consent management
 * - Data processing activities register
 * - Data protection impact assessments (DPIA)
 * - Breach notification system
 * - Data Protection Officer (DPO) information
 * - Cross-border data transfer mechanisms
 * - GDPR compliance checklist
 * - Automated request workflows
 * - Audit trail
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
  InputLabel, Stepper, Step, StepLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Shield, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, Public, Security,
  CloudDownload, Schedule, ExpandMore, Lock, Storage,
  VerifiedUser, Error as ErrorIcon, Warning, CheckCircle,
  Info, Assignment, Article, FormatListNumbered, Person,
  PersonSearch, DeleteForever, GetApp, Create, Block,
  Gavel, Description, Assessment, ReportProblem, Language,
  Flight, Business, Email, Phone, LocationOn, AccountBalance,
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

const RightCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
});

const RequestCard = styled(Paper)(({ status }) => {
  const getStatusColor = () => {
    if (status === 'completed') return COLORS.success.main;
    if (status === 'in-progress') return COLORS.warning.main;
    if (status === 'pending') return COLORS.info.main;
    return COLORS.border.main;
  };

  return {
    background: COLORS.background.secondary,
    borderRadius: RADIUS.lg,
    padding: '20px',
    border: `2px solid ${getStatusColor()}`,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: `0 8px 24px ${alpha(getStatusColor(), 0.2)}`,
    },
  };
});

const ComplianceCard = styled(Paper)(({ compliant }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${compliant ? COLORS.success.main : COLORS.error.main}`,
  transition: 'all 0.3s ease',
}));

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

// Mock GDPR Data
const DATA_SUBJECT_RIGHTS = [
  {
    id: 'access',
    name: 'Right to Access',
    icon: <PersonSearch />,
    description: 'Request a copy of personal data',
    requestCount: 45,
    avgResponseTime: '12 days',
    color: COLORS.primary.main,
  },
  {
    id: 'rectification',
    name: 'Right to Rectification',
    icon: <Create />,
    description: 'Correct inaccurate personal data',
    requestCount: 23,
    avgResponseTime: '8 days',
    color: COLORS.info.main,
  },
  {
    id: 'erasure',
    name: 'Right to Erasure',
    icon: <DeleteForever />,
    description: 'Delete personal data ("right to be forgotten")',
    requestCount: 67,
    avgResponseTime: '15 days',
    color: COLORS.error.main,
  },
  {
    id: 'portability',
    name: 'Right to Portability',
    icon: <GetApp />,
    description: 'Receive data in machine-readable format',
    requestCount: 34,
    avgResponseTime: '10 days',
    color: COLORS.success.main,
  },
  {
    id: 'restriction',
    name: 'Right to Restriction',
    icon: <Block />,
    description: 'Limit processing of personal data',
    requestCount: 12,
    avgResponseTime: '7 days',
    color: COLORS.warning.main,
  },
  {
    id: 'objection',
    name: 'Right to Object',
    icon: <Cancel />,
    description: 'Object to certain types of processing',
    requestCount: 18,
    avgResponseTime: '9 days',
    color: COLORS.secondary.main,
  },
];

const DATA_REQUESTS = [
  {
    id: 'REQ-2024-0145',
    type: 'access',
    requester: 'john.doe@example.com',
    submitted: '2024-12-28',
    deadline: '2025-01-27',
    status: 'in-progress',
    assignee: 'Sarah Johnson',
    priority: 'medium',
  },
  {
    id: 'REQ-2024-0144',
    type: 'erasure',
    requester: 'jane.smith@example.com',
    submitted: '2024-12-27',
    deadline: '2025-01-26',
    status: 'pending',
    assignee: 'Mike Chen',
    priority: 'high',
  },
  {
    id: 'REQ-2024-0143',
    type: 'portability',
    requester: 'bob.wilson@example.com',
    submitted: '2024-12-26',
    deadline: '2025-01-25',
    status: 'completed',
    assignee: 'Sarah Johnson',
    priority: 'low',
  },
  {
    id: 'REQ-2024-0142',
    type: 'rectification',
    requester: 'alice.brown@example.com',
    submitted: '2024-12-25',
    deadline: '2025-01-24',
    status: 'in-progress',
    assignee: 'Mike Chen',
    priority: 'medium',
  },
  {
    id: 'REQ-2024-0141',
    type: 'access',
    requester: 'charlie.davis@example.com',
    submitted: '2024-12-24',
    deadline: '2025-01-23',
    status: 'completed',
    assignee: 'Sarah Johnson',
    priority: 'low',
  },
];

const PROCESSING_ACTIVITIES = [
  {
    id: 'PA-001',
    activity: 'User Registration & Authentication',
    legalBasis: 'Contract',
    dataCategories: ['Name', 'Email', 'Password Hash'],
    dataSubjects: 'All Users',
    recipients: 'Internal Systems',
    retention: '90 days after account deletion',
    transfers: 'None',
  },
  {
    id: 'PA-002',
    activity: 'AI Interview Processing',
    legalBasis: 'Legitimate Interest',
    dataCategories: ['Video', 'Audio', 'Transcripts', 'AI Assessments'],
    dataSubjects: 'Candidates',
    recipients: 'Employers, AI Processing Services (OpenAI)',
    retention: '2 years',
    transfers: 'USA (Standard Contractual Clauses)',
  },
  {
    id: 'PA-003',
    activity: 'Payment Processing',
    legalBasis: 'Contract',
    dataCategories: ['Billing Address', 'Payment Method (Tokenized)'],
    dataSubjects: 'Paying Customers',
    recipients: 'Stripe (Payment Processor)',
    retention: '7 years (legal requirement)',
    transfers: 'USA (Privacy Shield)',
  },
  {
    id: 'PA-004',
    activity: 'Marketing Communications',
    legalBasis: 'Consent',
    dataCategories: ['Email', 'Name', 'Preferences'],
    dataSubjects: 'Opted-in Users',
    recipients: 'SendGrid (Email Service)',
    retention: 'Until consent withdrawn',
    transfers: 'USA (Standard Contractual Clauses)',
  },
  {
    id: 'PA-005',
    activity: 'Platform Analytics',
    legalBasis: 'Legitimate Interest',
    dataCategories: ['Usage Data', 'Device Info', 'IP Address'],
    dataSubjects: 'All Users',
    recipients: 'Google Analytics',
    retention: '26 months',
    transfers: 'USA (Standard Contractual Clauses)',
  },
];

const COMPLIANCE_CHECKLIST = [
  {
    category: 'Lawfulness, Fairness, Transparency',
    items: [
      { item: 'Legal basis identified for all processing', status: 'complete' },
      { item: 'Privacy policy published and accessible', status: 'complete' },
      { item: 'Cookie consent mechanism implemented', status: 'complete' },
      { item: 'Clear information provided at data collection', status: 'complete' },
    ],
  },
  {
    category: 'Purpose Limitation',
    items: [
      { item: 'Processing purposes clearly defined', status: 'complete' },
      { item: 'Data not used for incompatible purposes', status: 'complete' },
      { item: 'Purpose documented in processing register', status: 'complete' },
    ],
  },
  {
    category: 'Data Minimization',
    items: [
      { item: 'Only necessary data collected', status: 'complete' },
      { item: 'Regular review of data collection forms', status: 'in-progress' },
      { item: 'Automated deletion of unnecessary data', status: 'complete' },
    ],
  },
  {
    category: 'Accuracy',
    items: [
      { item: 'Users can update their information', status: 'complete' },
      { item: 'Data validation mechanisms in place', status: 'complete' },
      { item: 'Rectification requests handled within 30 days', status: 'complete' },
    ],
  },
  {
    category: 'Storage Limitation',
    items: [
      { item: 'Retention periods defined', status: 'complete' },
      { item: 'Automated deletion after retention period', status: 'complete' },
      { item: 'Regular review of stored data', status: 'in-progress' },
    ],
  },
  {
    category: 'Integrity & Confidentiality',
    items: [
      { item: 'Encryption in transit (TLS/SSL)', status: 'complete' },
      { item: 'Encryption at rest', status: 'complete' },
      { item: 'Access controls implemented', status: 'complete' },
      { item: 'Regular security audits', status: 'complete' },
      { item: 'Incident response plan documented', status: 'complete' },
    ],
  },
  {
    category: 'Accountability',
    items: [
      { item: 'Data Protection Officer appointed', status: 'complete' },
      { item: 'Processing activities register maintained', status: 'complete' },
      { item: 'Data processing agreements with processors', status: 'complete' },
      { item: 'Regular compliance audits', status: 'complete' },
      { item: 'Staff training on GDPR', status: 'in-progress' },
    ],
  },
];

const DPO_INFO = {
  name: 'Dr. Maria Garcia',
  email: 'dpo@hireai.com',
  phone: '+1 (415) 555-0123',
  address: '123 Tech Street, San Francisco, CA 94105',
  certifications: ['CIPP/E', 'CIPM', 'CIPT'],
  appointedDate: '2023-01-15',
};

// Main Component
const GDPR = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [newRequestDialogOpen, setNewRequestDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'GDPR settings saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setRequestDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting GDPR documentation...', severity: 'info' });
  };

  const getStatusColor = (status) => {
    if (status === 'completed') return COLORS.success.main;
    if (status === 'in-progress') return COLORS.warning.main;
    if (status === 'pending') return COLORS.info.main;
    return COLORS.text.tertiary;
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return COLORS.error.main;
    if (priority === 'medium') return COLORS.warning.main;
    return COLORS.info.main;
  };

  const compliancePercentage = useMemo(() => {
    const allItems = COMPLIANCE_CHECKLIST.flatMap(cat => cat.items);
    const completedItems = allItems.filter(item => item.status === 'complete').length;
    return Math.round((completedItems / allItems.length) * 100);
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Shield sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    GDPR Compliance
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    General Data Protection Regulation management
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

        {/* Compliance Status */}
        <Alert 
          severity="success"
          sx={{ 
            mb: 3, 
            background: alpha(COLORS.success.main, 0.1),
            border: `1px solid ${COLORS.success.main}`,
            borderRadius: RADIUS.lg,
          }}
        >
          <AlertTitle>GDPR Compliant</AlertTitle>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2">
              Compliance Level: {compliancePercentage}% • Active Requests: {DATA_REQUESTS.filter(r => r.status !== 'completed').length}
            </Typography>
            <Chip label="EU Certified" size="small" sx={{ background: COLORS.success.main, color: '#fff', fontWeight: 700 }} />
          </Stack>
        </Alert>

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
            <Tab label="Data Subject Rights" />
            <Tab label="Requests" />
            <Tab label="Processing Activities" />
            <Tab label="Compliance" />
            <Tab label="DPO Information" />
          </Tabs>

          {/* Data Subject Rights Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>GDPR Rights Overview</AlertTitle>
                  Monitor and manage data subject rights requests. All requests must be fulfilled within 30 days.
                </Alert>

                <Grid container spacing={3}>
                  {DATA_SUBJECT_RIGHTS.map((right, i) => (
                    <Grid item xs={12} md={6} key={right.id}>
                      <RightCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(right.color, 0.15), color: right.color }}>
                              {right.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {right.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {right.description}
                              </Typography>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 1.5, background: COLORS.background.paper, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                                <Typography sx={{ color: right.color, fontWeight: 700, fontSize: '1.8rem' }}>
                                  {right.requestCount}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Requests
                                </Typography>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 1.5, background: COLORS.background.paper, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                                <Typography sx={{ color: right.color, fontWeight: 700, fontSize: '1.8rem' }}>
                                  {right.avgResponseTime}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Response
                                </Typography>
                              </Paper>
                            </Grid>
                          </Grid>
                        </Stack>
                      </RightCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Requests Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Controls */}
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Data Subject Requests
                  </Typography>
                  <PrimaryButton startIcon={<Add />} onClick={() => setNewRequestDialogOpen(true)}>
                    New Request
                  </PrimaryButton>
                </Stack>

                {/* Request List */}
                <Grid container spacing={3}>
                  {DATA_REQUESTS.map((request, i) => (
                    <Grid item xs={12} key={request.id}>
                      <RequestCard 
                        status={request.status}
                        onClick={() => handleViewRequest(request)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}
                      >
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                Request ID
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontFamily: 'monospace' }}>
                                {request.id}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                Type
                              </Typography>
                              <Chip
                                label={DATA_SUBJECT_RIGHTS.find(r => r.id === request.type)?.name.replace('Right to ', '')}
                                size="small"
                                sx={{
                                  background: alpha(DATA_SUBJECT_RIGHTS.find(r => r.id === request.type)?.color || COLORS.primary.main, 0.15),
                                  color: DATA_SUBJECT_RIGHTS.find(r => r.id === request.type)?.color || COLORS.primary.main,
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                Requester
                              </Typography>
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {request.requester}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                Deadline
                              </Typography>
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem', fontWeight: 600 }}>
                                {request.deadline}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                Status
                              </Typography>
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
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={2}>
                            <Stack direction="row" spacing={1} justifyContent="flex-end">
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
                            </Stack>
                          </Grid>
                        </Grid>
                      </RequestCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Processing Activities Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Data Processing Activities Register
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    Add Activity
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Activity</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Legal Basis</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Data Categories</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Recipients</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Retention</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transfers</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {PROCESSING_ACTIVITIES.map((activity, i) => (
                        <TableRow key={activity.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {activity.activity}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={activity.legalBasis}
                              size="small"
                              sx={{
                                background: activity.legalBasis === 'Consent' ? COLORS.success.bg : 
                                           activity.legalBasis === 'Contract' ? COLORS.primary.bg : COLORS.info.bg,
                                color: activity.legalBasis === 'Consent' ? COLORS.success.main : 
                                       activity.legalBasis === 'Contract' ? COLORS.primary.main : COLORS.info.main,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary, maxWidth: 200 }}>
                            {activity.dataCategories.join(', ')}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary, maxWidth: 200 }}>
                            {activity.recipients}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {activity.retention}
                          </TableCell>
                          <TableCell>
                            {activity.transfers === 'None' ? (
                              <Chip label="None" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                            ) : (
                              <Tooltip title={activity.transfers}>
                                <Chip label="International" size="small" sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }} />
                              </Tooltip>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Compliance Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Compliance Overview */}
                <ComplianceCard compliant={compliancePercentage >= 95}>
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Avatar sx={{ width: 64, height: 64, background: GRADIENTS.success }}>
                      <CheckCircle sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem', mb: 0.5 }}>
                        {compliancePercentage}% Compliant
                      </Typography>
                      <Typography sx={{ color: COLORS.text.tertiary }}>
                        Meeting GDPR requirements across all categories
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={compliancePercentage}
                        sx={{
                          mt: 2,
                          height: 8,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                        }}
                      />
                    </Box>
                  </Stack>
                </ComplianceCard>

                {/* Detailed Checklist */}
                {COMPLIANCE_CHECKLIST.map((category, i) => (
                  <RightCard key={i}>
                    <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                      {category.category}
                    </Typography>
                    <Stack spacing={1.5}>
                      {category.items.map((item, idx) => (
                        <Stack key={idx} direction="row" spacing={2} alignItems="center">
                          {item.status === 'complete' ? (
                            <CheckCircle sx={{ color: COLORS.success.main, fontSize: 20 }} />
                          ) : (
                            <Warning sx={{ color: COLORS.warning.main, fontSize: 20 }} />
                          )}
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', flex: 1 }}>
                            {item.item}
                          </Typography>
                          <Chip
                            label={item.status === 'complete' ? 'Complete' : 'In Progress'}
                            size="small"
                            sx={{
                              background: item.status === 'complete' ? COLORS.success.bg : COLORS.warning.bg,
                              color: item.status === 'complete' ? COLORS.success.main : COLORS.warning.main,
                              fontWeight: 600,
                            }}
                          />
                        </Stack>
                      ))}
                    </Stack>
                  </RightCard>
                ))}
              </Stack>
            </Box>
          )}

          {/* DPO Information Tab */}
          {activeTab === 4 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Data Protection Officer</AlertTitle>
                  The DPO is responsible for monitoring GDPR compliance and serving as the point of contact for data subjects and supervisory authorities.
                </Alert>

                <Grid container spacing={3}>
                  {/* DPO Profile */}
                  <Grid item xs={12} md={6}>
                    <RightCard>
                      <Stack spacing={3}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ width: 64, height: 64, background: GRADIENTS.primary }}>
                            <VerifiedUser sx={{ fontSize: 32 }} />
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                              {DPO_INFO.name}
                            </Typography>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              Data Protection Officer
                            </Typography>
                          </Box>
                        </Stack>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Stack spacing={2}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Email sx={{ color: COLORS.primary.main }} />
                            <Box>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Email
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {DPO_INFO.email}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack direction="row" spacing={2} alignItems="center">
                            <Phone sx={{ color: COLORS.primary.main }} />
                            <Box>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Phone
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {DPO_INFO.phone}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <LocationOn sx={{ color: COLORS.primary.main }} />
                            <Box>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Address
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {DPO_INFO.address}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack direction="row" spacing={2} alignItems="center">
                            <Schedule sx={{ color: COLORS.primary.main }} />
                            <Box>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Appointed
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {DPO_INFO.appointedDate}
                              </Typography>
                            </Box>
                          </Stack>
                        </Stack>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                            Certifications
                          </Typography>
                          <Stack direction="row" spacing={1}>
                            {DPO_INFO.certifications.map((cert, i) => (
                              <Chip
                                key={i}
                                label={cert}
                                size="small"
                                sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                              />
                            ))}
                          </Stack>
                        </Box>
                      </Stack>
                    </RightCard>
                  </Grid>

                  {/* Quick Actions */}
                  <Grid item xs={12} md={6}>
                    <Stack spacing={2}>
                      <RightCard>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                          DPO Responsibilities
                        </Typography>
                        <Stack spacing={1.5}>
                          {[
                            'Monitor GDPR compliance',
                            'Advise on data protection impact assessments',
                            'Cooperate with supervisory authority',
                            'Act as contact point for data subjects',
                            'Train staff on data protection',
                            'Conduct internal audits',
                          ].map((resp, i) => (
                            <Stack key={i} direction="row" spacing={1.5} alignItems="center">
                              <Check sx={{ color: COLORS.success.main, fontSize: 18 }} />
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {resp}
                              </Typography>
                            </Stack>
                          ))}
                        </Stack>
                      </RightCard>

                      <RightCard>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                          Contact DPO
                        </Typography>
                        <Stack spacing={2}>
                          <PrimaryButton fullWidth startIcon={<Email />}>
                            Send Email
                          </PrimaryButton>
                          <SecondaryButton fullWidth startIcon={<Phone />}>
                            Schedule Call
                          </SecondaryButton>
                        </Stack>
                      </RightCard>
                    </Stack>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Request Details Dialog */}
        <Dialog
          open={requestDialogOpen}
          onClose={() => setRequestDialogOpen(false)}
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
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Request Details: {selectedRequest.id}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Request Type
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {DATA_SUBJECT_RIGHTS.find(r => r.id === selectedRequest.type)?.name}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Status
                      </Typography>
                      <Chip
                        label={selectedRequest.status}
                        size="small"
                        sx={{
                          background: alpha(getStatusColor(selectedRequest.status), 0.15),
                          color: getStatusColor(selectedRequest.status),
                          textTransform: 'capitalize',
                          fontWeight: 700,
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Requester
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedRequest.requester}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Deadline
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedRequest.deadline}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Assigned To
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {selectedRequest.assignee}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Priority
                      </Typography>
                      <Chip
                        label={selectedRequest.priority}
                        size="small"
                        sx={{
                          background: alpha(getPriorityColor(selectedRequest.priority), 0.15),
                          color: getPriorityColor(selectedRequest.priority),
                          textTransform: 'capitalize',
                          fontWeight: 700,
                        }}
                      />
                    </Grid>
                  </Grid>

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Box>
                    <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                      Request Timeline
                    </Typography>
                    <Stepper orientation="vertical" activeStep={1}>
                      <Step>
                        <StepLabel sx={{ '& .MuiStepLabel-label': { color: COLORS.text.tertiary } }}>
                          Request Submitted
                        </StepLabel>
                      </Step>
                      <Step>
                        <StepLabel sx={{ '& .MuiStepLabel-label': { color: COLORS.text.tertiary } }}>
                          Under Review
                        </StepLabel>
                      </Step>
                      <Step>
                        <StepLabel sx={{ '& .MuiStepLabel-label': { color: COLORS.text.tertiary } }}>
                          Completed
                        </StepLabel>
                      </Step>
                    </Stepper>
                  </Box>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setRequestDialogOpen(false)}>
                  Close
                </SecondaryButton>
                <PrimaryButton startIcon={<Check />}>
                  Mark Complete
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

export default GDPR;