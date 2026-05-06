/**
 * ============================================================
 * 🔔 WEBHOOKS - SUPER ADMIN INTEGRATIONS
 * ============================================================
 * Comprehensive webhook management system with:
 * - Endpoint configuration and management
 * - Event subscription settings
 * - Payload customization
 * - Delivery tracking and logs
 * - Automatic retry mechanism
 * - Signature verification
 * - IP whitelisting
 * - Request/response logging
 * - Performance monitoring
 * - Testing tools
 * - Bulk operations
 * - Analytics dashboard
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Select, MenuItem, FormControl, InputLabel,
  InputAdornment, LinearProgress, Checkbox,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Webhook, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Key, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  Send, History, Notifications, PlayArrow, Schedule,
  ContentCopy, VisibilityOff, FilterList, Search,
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

const WebhookCard = styled(Paper)(({ status }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${status === 'active' ? COLORS.success.main : status === 'paused' ? COLORS.warning.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 32px ${alpha(COLORS.primary.main, 0.3)}`,
  },
}));

const MetricCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const CategoryCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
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

// Mock Webhook Data
const WEBHOOKS = [
  {
    id: 'webhook-1',
    name: 'Interview Completed',
    endpoint: 'https://api.client.com/webhooks/interview-completed',
    status: 'active',
    events: ['interview.completed', 'interview.scored'],
    method: 'POST',
    secret: 'whsec_...xYz123',
    created: '2024-01-15',
    lastTriggered: '2024-12-28 14:30',
    successRate: 99.2,
    totalCalls: 45678,
    failedCalls: 365,
    avgLatency: 234,
    retryEnabled: true,
    maxRetries: 3,
  },
  {
    id: 'webhook-2',
    name: 'Candidate Registration',
    endpoint: 'https://api.client.com/webhooks/candidate-registration',
    status: 'active',
    events: ['candidate.registered', 'candidate.verified'],
    method: 'POST',
    secret: 'whsec_...aBC456',
    created: '2024-02-20',
    lastTriggered: '2024-12-28 14:25',
    successRate: 98.7,
    totalCalls: 23456,
    failedCalls: 305,
    avgLatency: 189,
    retryEnabled: true,
    maxRetries: 3,
  },
  {
    id: 'webhook-3',
    name: 'Payment Processed',
    endpoint: 'https://api.client.com/webhooks/payment',
    status: 'active',
    events: ['payment.success', 'payment.failed', 'payment.refunded'],
    method: 'POST',
    secret: 'whsec_...DeF789',
    created: '2024-03-10',
    lastTriggered: '2024-12-28 14:20',
    successRate: 99.8,
    totalCalls: 12345,
    failedCalls: 25,
    avgLatency: 156,
    retryEnabled: true,
    maxRetries: 5,
  },
  {
    id: 'webhook-4',
    name: 'System Alerts',
    endpoint: 'https://monitoring.client.com/alerts',
    status: 'paused',
    events: ['system.error', 'system.warning'],
    method: 'POST',
    secret: 'whsec_...GhI012',
    created: '2024-04-05',
    lastTriggered: '2024-12-20 10:15',
    successRate: 97.5,
    totalCalls: 8234,
    failedCalls: 206,
    avgLatency: 278,
    retryEnabled: true,
    maxRetries: 3,
  },
];

const AVAILABLE_EVENTS = [
  { category: 'Interview', events: ['interview.created', 'interview.started', 'interview.completed', 'interview.scored', 'interview.cancelled'] },
  { category: 'Candidate', events: ['candidate.registered', 'candidate.verified', 'candidate.updated', 'candidate.deleted'] },
  { category: 'Payment', events: ['payment.success', 'payment.failed', 'payment.refunded', 'payment.dispute'] },
  { category: 'System', events: ['system.error', 'system.warning', 'system.info'] },
  { category: 'User', events: ['user.login', 'user.logout', 'user.created', 'user.deleted'] },
];

const DELIVERY_LOGS = [
  {
    id: 'log-1',
    webhook: 'Interview Completed',
    event: 'interview.completed',
    timestamp: '2024-12-28 14:30:15',
    status: 'success',
    statusCode: 200,
    latency: 234,
    attempts: 1,
    payload: '{"event": "interview.completed", "interview_id": "int_123"}',
  },
  {
    id: 'log-2',
    webhook: 'Candidate Registration',
    event: 'candidate.registered',
    timestamp: '2024-12-28 14:25:30',
    status: 'success',
    statusCode: 200,
    latency: 189,
    attempts: 1,
    payload: '{"event": "candidate.registered", "candidate_id": "can_456"}',
  },
  {
    id: 'log-3',
    webhook: 'Payment Processed',
    event: 'payment.success',
    timestamp: '2024-12-28 14:20:45',
    status: 'success',
    statusCode: 200,
    latency: 156,
    attempts: 1,
    payload: '{"event": "payment.success", "amount": 99.99}',
  },
  {
    id: 'log-4',
    webhook: 'Interview Completed',
    event: 'interview.completed',
    timestamp: '2024-12-28 14:15:20',
    status: 'failed',
    statusCode: 500,
    latency: 5000,
    attempts: 3,
    payload: '{"event": "interview.completed", "interview_id": "int_789"}',
  },
  {
    id: 'log-5',
    webhook: 'System Alerts',
    event: 'system.error',
    timestamp: '2024-12-28 14:10:05',
    status: 'retry',
    statusCode: 503,
    latency: 3000,
    attempts: 2,
    payload: '{"event": "system.error", "message": "Database timeout"}',
  },
];

const OVERALL_METRICS = {
  totalWebhooks: 4,
  activeWebhooks: 3,
  totalDeliveries: 89713,
  successRate: 98.9,
  avgLatency: 214,
  failedDeliveries: 901,
};

// Main Component
const Webhooks = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedWebhook, setSelectedWebhook] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [testDialogOpen, setTestDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Webhook configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditWebhook = (webhook) => {
    setSelectedWebhook(webhook);
    setEditDialogOpen(true);
  };

  const handleTestWebhook = (webhook) => {
    setSelectedWebhook(webhook);
    setTestDialogOpen(true);
  };

  const handleDeleteWebhook = (webhook) => {
    setSnackbar({ open: true, message: `Webhook "${webhook.name}" deleted`, severity: 'success' });
  };

  const handleToggleStatus = (webhook) => {
    const newStatus = webhook.status === 'active' ? 'paused' : 'active';
    setSnackbar({ open: true, message: `Webhook ${newStatus}`, severity: 'success' });
  };

  const handleSendTest = () => {
    setSnackbar({ open: true, message: 'Sending test webhook...', severity: 'info' });
    setTimeout(() => {
      setTestDialogOpen(false);
      setSnackbar({ open: true, message: 'Test webhook delivered successfully', severity: 'success' });
    }, 1500);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting webhook logs...', severity: 'info' });
  };

  const handleRetryFailed = () => {
    setSnackbar({ open: true, message: 'Retrying failed webhooks...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Failed webhooks retried successfully', severity: 'success' });
    }, 2000);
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
                  <Webhook sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Webhooks
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage webhook endpoints and event subscriptions
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<History />} onClick={handleRetryFailed}>
                  Retry Failed
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Overall Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={2.4}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Webhooks
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeWebhooks}/{OVERALL_METRICS.totalWebhooks}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2.4}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Deliveries
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalDeliveries.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2.4}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Success Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.successRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2.4}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Latency
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgLatency}ms
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2.4}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Failed
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.failedDeliveries}
                </Typography>
              </Stack>
            </MetricCard>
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
            <Tab label="Endpoints" />
            <Tab label="Event Subscriptions" />
            <Tab label="Delivery Logs" />
            <Tab label="Settings" />
          </Tabs>

          {/* Endpoints Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Webhook Endpoints
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <PrimaryButton startIcon={<Add />} onClick={() => setCreateDialogOpen(true)}>
                      Add Webhook
                    </PrimaryButton>
                  </Stack>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Webhook Security</AlertTitle>
                  All webhooks are signed with a secret key. Verify signatures to ensure authenticity.
                </Alert>

                <Grid container spacing={3}>
                  {WEBHOOKS.map((webhook, i) => (
                    <Grid item xs={12} md={6} key={webhook.id}>
                      <WebhookCard 
                        status={webhook.status}
                        onClick={() => handleEditWebhook(webhook)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg, color: COLORS.primary.main }}>
                              <Webhook sx={{ fontSize: 28 }} />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {webhook.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', fontFamily: 'monospace' }}>
                                {webhook.endpoint.length > 40 ? webhook.endpoint.substring(0, 40) + '...' : webhook.endpoint}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                icon={webhook.status === 'active' ? <CheckCircle /> : <Warning />}
                                label={webhook.status}
                                sx={{
                                  background: webhook.status === 'active' ? COLORS.success.bg : COLORS.warning.bg,
                                  color: webhook.status === 'active' ? COLORS.success.main : COLORS.warning.main,
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                              <Chip
                                label={webhook.method}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontWeight: 700 }}
                              />
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Events */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              SUBSCRIBED EVENTS ({webhook.events.length})
                            </Typography>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                              {webhook.events.map((event, idx) => (
                                <Chip
                                  key={idx}
                                  label={event}
                                  size="small"
                                  sx={{ 
                                    background: COLORS.secondary.bg, 
                                    color: COLORS.secondary.main,
                                    fontFamily: 'monospace',
                                    fontSize: '0.75rem',
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Success Rate
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                    {webhook.successRate}%
                                  </Typography>
                                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Latency
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                  {webhook.avgLatency}ms
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Calls
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {webhook.totalCalls.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Failed
                                </Typography>
                                <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {webhook.failedCalls}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Secret Key */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Signing Secret
                              </Typography>
                              <Tooltip title="Copy">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <ContentCopy sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                            <Typography sx={{ color: COLORS.text.tertiary, fontFamily: 'monospace', fontSize: '0.875rem' }}>
                              {webhook.secret}
                            </Typography>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Edit />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditWebhook(webhook);
                              }}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              Edit
                            </Button>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Send />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTestWebhook(webhook);
                              }}
                              sx={{
                                color: COLORS.success.main,
                                borderColor: COLORS.success.main,
                                '&:hover': { borderColor: COLORS.success.main, background: COLORS.success.bg },
                              }}
                            >
                              Test
                            </Button>
                            <Tooltip title={webhook.status === 'active' ? 'Pause' : 'Activate'}>
                              <IconButton
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleStatus(webhook);
                                }}
                                sx={{ 
                                  color: webhook.status === 'active' ? COLORS.warning.main : COLORS.success.main,
                                  border: `1px solid ${webhook.status === 'active' ? COLORS.warning.main : COLORS.success.main}`,
                                  borderRadius: RADIUS.md,
                                }}
                              >
                                {webhook.status === 'active' ? <Cancel /> : <PlayArrow />}
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      </WebhookCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Event Subscriptions Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Available Events
                </Typography>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Event Management</AlertTitle>
                  Subscribe to specific events to receive webhook notifications when these actions occur.
                </Alert>

                {AVAILABLE_EVENTS.map((category, i) => (
                  <CategoryCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                    <Stack spacing={2}>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                        {category.category} Events
                      </Typography>
                      <Divider sx={{ borderColor: COLORS.border.main }} />
                      <Grid container spacing={2}>
                        {category.events.map((event, idx) => (
                          <Grid item xs={12} md={6} key={idx}>
                            <Stack 
                              direction="row" 
                              spacing={2} 
                              alignItems="center"
                              sx={{
                                p: 2,
                                background: COLORS.background.paper,
                                borderRadius: RADIUS.md,
                                border: `1px solid ${COLORS.border.main}`,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  borderColor: COLORS.primary.main,
                                },
                              }}
                            >
                              <Notifications sx={{ color: COLORS.primary.main }} />
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ color: '#fff', fontWeight: 600, fontFamily: 'monospace' }}>
                                  {event}
                                </Typography>
                              </Box>
                              <Chip
                                label={`${Math.floor(Math.random() * 5) + 1} webhooks`}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                            </Stack>
                          </Grid>
                        ))}
                      </Grid>
                    </Stack>
                  </CategoryCard>
                ))}
              </Stack>
            </Box>
          )}

          {/* Delivery Logs Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Delivery History
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <TextField
                      placeholder="Search logs..."
                      size="small"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search sx={{ color: COLORS.text.tertiary }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                      }}
                    />
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                  </Stack>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Timestamp</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Webhook</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Event</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Code</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Latency</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Attempts</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {DELIVERY_LOGS.map((log, i) => (
                        <TableRow 
                          key={log.id}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {log.timestamp}
                          </TableCell>
                          <TableCell sx={{ color: '#fff' }}>
                            {log.webhook}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={log.event}
                              size="small"
                              sx={{ 
                                background: COLORS.secondary.bg, 
                                color: COLORS.secondary.main,
                                fontFamily: 'monospace',
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={log.status === 'success' ? <CheckCircle /> : log.status === 'failed' ? <ErrorIcon /> : <Schedule />}
                              label={log.status}
                              size="small"
                              sx={{
                                background: log.status === 'success' ? COLORS.success.bg : 
                                           log.status === 'failed' ? COLORS.error.bg : COLORS.warning.bg,
                                color: log.status === 'success' ? COLORS.success.main : 
                                       log.status === 'failed' ? COLORS.error.main : COLORS.warning.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {log.statusCode}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                            {log.latency}ms
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {log.attempts}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="View Payload">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Visibility sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              {log.status === 'failed' && (
                                <Tooltip title="Retry">
                                  <IconButton size="small" sx={{ color: COLORS.warning.main }}>
                                    <Refresh sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Settings Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Webhook Settings
                </Typography>

                <Grid container spacing={3}>
                  {/* Global Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Global Settings
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Enable automatic retry on failure</Typography>}
                        />

                        <TextField
                          label="Default Timeout"
                          type="number"
                          defaultValue={30}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">seconds</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />

                        <TextField
                          label="Max Retry Attempts"
                          type="number"
                          defaultValue={3}
                          fullWidth
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Security Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Security Settings
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Require signature verification</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked={false}
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Enable IP whitelisting</Typography>}
                        />

                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Signature Algorithm</InputLabel>
                          <Select
                            defaultValue="hmac-sha256"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="hmac-sha256">HMAC-SHA256</MenuItem>
                            <MenuItem value="hmac-sha512">HMAC-SHA512</MenuItem>
                          </Select>
                        </FormControl>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Retry Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Retry Configuration
                      </Typography>
                      <Stack spacing={2}>
                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Retry Strategy</InputLabel>
                          <Select
                            defaultValue="exponential"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="linear">Linear Backoff</MenuItem>
                            <MenuItem value="exponential">Exponential Backoff</MenuItem>
                            <MenuItem value="fixed">Fixed Delay</MenuItem>
                          </Select>
                        </FormControl>

                        <TextField
                          label="Initial Retry Delay"
                          type="number"
                          defaultValue={1}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">seconds</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />

                        <TextField
                          label="Max Retry Delay"
                          type="number"
                          defaultValue={300}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">seconds</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Logging Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Logging & Monitoring
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Log all webhook deliveries</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Log payload data</Typography>}
                        />

                        <TextField
                          label="Log Retention Period"
                          type="number"
                          defaultValue={30}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">days</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Create Webhook Dialog */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
            Create New Webhook
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Webhook Name"
                fullWidth
                placeholder="e.g., Interview Completed"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <TextField
                label="Endpoint URL"
                fullWidth
                placeholder="https://api.example.com/webhooks/..."
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>HTTP Method</InputLabel>
                <Select
                  defaultValue="POST"
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  <MenuItem value="POST">POST</MenuItem>
                  <MenuItem value="PUT">PUT</MenuItem>
                  <MenuItem value="PATCH">PATCH</MenuItem>
                </Select>
              </FormControl>

              <Box>
                <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                  Select Events
                </Typography>
                <Stack spacing={1}>
                  {AVAILABLE_EVENTS.slice(0, 2).map((category, i) => (
                    <Box key={i}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 0.5 }}>
                        {category.category}
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {category.events.slice(0, 3).map((event, idx) => (
                          <FormControlLabel
                            key={idx}
                            control={<Checkbox size="small" />}
                            label={
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem', fontFamily: 'monospace' }}>
                                {event}
                              </Typography>
                            }
                          />
                        ))}
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </Box>

              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Signing Secret</AlertTitle>
                A unique signing secret will be generated automatically for request verification.
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              startIcon={<Add />}
              onClick={() => {
                setCreateDialogOpen(false);
                setSnackbar({ open: true, message: 'Webhook created successfully', severity: 'success' });
              }}
            >
              Create Webhook
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* Edit Webhook Dialog */}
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
          {selectedWebhook && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Webhook: {selectedWebhook.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Webhook Name"
                    defaultValue={selectedWebhook.name}
                    fullWidth
                    onChange={() => setHasChanges(true)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Endpoint URL"
                    defaultValue={selectedWebhook.endpoint}
                    fullWidth
                    onChange={() => setHasChanges(true)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Max Retries"
                    type="number"
                    defaultValue={selectedWebhook.maxRetries}
                    fullWidth
                    onChange={() => setHasChanges(true)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedWebhook.retryEnabled}
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable automatic retry</Typography>}
                  />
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
                    setSnackbar({ open: true, message: 'Webhook updated successfully', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Test Webhook Dialog */}
        <Dialog
          open={testDialogOpen}
          onClose={() => setTestDialogOpen(false)}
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
          {selectedWebhook && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Test Webhook: {selectedWebhook.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Select Event</InputLabel>
                    <Select
                      defaultValue={selectedWebhook.events[0]}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      {selectedWebhook.events.map((event, i) => (
                        <MenuItem key={i} value={event}>
                          {event}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                    This will send a test payload to the webhook endpoint with sample data.
                  </Alert>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setTestDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Send />}
                  onClick={handleSendTest}
                >
                  Send Test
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

export default Webhooks;