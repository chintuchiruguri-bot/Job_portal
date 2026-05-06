/**
 * ============================================================
 * 🔌 THIRD-PARTY APIs - SUPER ADMIN INTEGRATIONS
 * ============================================================
 * Comprehensive API management system with:
 * - Multi-provider API configuration
 * - Authentication management
 * - Rate limiting controls
 * - Usage tracking and analytics
 * - Health monitoring
 * - API key management
 * - Webhook endpoints
 * - Request/response logging
 * - Error tracking
 * - Version management
 * - Performance metrics
 * - Security settings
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
  InputAdornment, LinearProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Extension, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Key, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  CompareArrows, Timeline, Functions, IntegrationInstructions,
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

const APICard = styled(Paper)(({ status }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${status === 'active' ? COLORS.success.main : status === 'error' ? COLORS.error.main : COLORS.border.main}`,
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

// Mock API Data
const API_INTEGRATIONS = [
  {
    id: 'openai',
    name: 'OpenAI',
    logo: '🤖',
    description: 'AI model integration for interviews',
    category: 'AI/ML',
    status: 'active',
    health: 99.8,
    apiVersion: 'v1',
    authType: 'API Key',
    endpoint: 'https://api.openai.com/v1',
    requestsToday: 45678,
    requestsMonth: 1234567,
    avgLatency: 234,
    errorRate: 0.2,
    lastSync: '2024-12-28 14:30',
    rateLimit: { limit: 100000, used: 45678, reset: '2024-12-29 00:00' },
    cost: 1234.56,
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    logo: '🧠',
    description: 'Claude AI for advanced processing',
    category: 'AI/ML',
    status: 'active',
    health: 99.9,
    apiVersion: 'v1',
    authType: 'API Key',
    endpoint: 'https://api.anthropic.com/v1',
    requestsToday: 23456,
    requestsMonth: 678901,
    avgLatency: 189,
    errorRate: 0.1,
    lastSync: '2024-12-28 14:25',
    rateLimit: { limit: 50000, used: 23456, reset: '2024-12-29 00:00' },
    cost: 876.43,
  },
  {
    id: 'sendgrid',
    name: 'SendGrid',
    logo: '📧',
    description: 'Email delivery service',
    category: 'Communication',
    status: 'active',
    health: 99.5,
    apiVersion: 'v3',
    authType: 'API Key',
    endpoint: 'https://api.sendgrid.com/v3',
    requestsToday: 8234,
    requestsMonth: 234567,
    avgLatency: 145,
    errorRate: 0.5,
    lastSync: '2024-12-28 14:20',
    rateLimit: { limit: 100000, used: 8234, reset: '2024-12-29 00:00' },
    cost: 234.12,
  },
  {
    id: 'twilio',
    name: 'Twilio',
    logo: '📱',
    description: 'SMS and voice notifications',
    category: 'Communication',
    status: 'active',
    health: 99.7,
    apiVersion: 'v2',
    authType: 'OAuth 2.0',
    endpoint: 'https://api.twilio.com/2010-04-01',
    requestsToday: 3456,
    requestsMonth: 98765,
    avgLatency: 178,
    errorRate: 0.3,
    lastSync: '2024-12-28 14:15',
    rateLimit: { limit: 10000, used: 3456, reset: '2024-12-29 00:00' },
    cost: 567.89,
  },
  {
    id: 'stripe',
    name: 'Stripe',
    logo: '💳',
    description: 'Payment processing',
    category: 'Payment',
    status: 'active',
    health: 99.9,
    apiVersion: 'v1',
    authType: 'API Key',
    endpoint: 'https://api.stripe.com/v1',
    requestsToday: 12345,
    requestsMonth: 345678,
    avgLatency: 167,
    errorRate: 0.1,
    lastSync: '2024-12-28 14:28',
    rateLimit: { limit: 100000, used: 12345, reset: '2024-12-29 00:00' },
    cost: 0,
  },
  {
    id: 'aws-s3',
    name: 'AWS S3',
    logo: '☁️',
    description: 'File storage and CDN',
    category: 'Storage',
    status: 'active',
    health: 99.99,
    apiVersion: 'v4',
    authType: 'AWS Signature',
    endpoint: 'https://s3.amazonaws.com',
    requestsToday: 56789,
    requestsMonth: 1567890,
    avgLatency: 89,
    errorRate: 0.01,
    lastSync: '2024-12-28 14:32',
    rateLimit: { limit: 1000000, used: 56789, reset: '2024-12-29 00:00' },
    cost: 345.67,
  },
];

const API_KEYS = [
  {
    id: 'key-1',
    name: 'Production Key',
    service: 'OpenAI',
    key: 'sk-proj-...xYz9',
    created: '2024-01-15',
    lastUsed: '2024-12-28 14:30',
    expiresAt: '2025-12-31',
    permissions: ['read', 'write'],
    status: 'active',
    usageCount: 1234567,
  },
  {
    id: 'key-2',
    name: 'Staging Key',
    service: 'Anthropic',
    key: 'sk-ant-...aB7c',
    created: '2024-02-20',
    lastUsed: '2024-12-28 14:25',
    expiresAt: '2025-12-31',
    permissions: ['read', 'write'],
    status: 'active',
    usageCount: 678901,
  },
  {
    id: 'key-3',
    name: 'Email Service',
    service: 'SendGrid',
    key: 'SG.x...eFg',
    created: '2024-03-10',
    lastUsed: '2024-12-28 14:20',
    expiresAt: 'Never',
    permissions: ['send'],
    status: 'active',
    usageCount: 234567,
  },
  {
    id: 'key-4',
    name: 'Payment Processing',
    service: 'Stripe',
    key: 'sk_live_...HIJ',
    created: '2024-04-05',
    lastUsed: '2024-12-28 14:28',
    expiresAt: 'Never',
    permissions: ['read', 'write', 'delete'],
    status: 'active',
    usageCount: 345678,
  },
];

const OVERALL_METRICS = {
  totalAPIs: 6,
  activeAPIs: 6,
  totalRequests: 149958,
  monthlyRequests: 4159368,
  avgLatency: 167,
  uptime: 99.78,
  totalCost: 3258.67,
  errorRate: 0.22,
};

const REQUEST_LOGS = [
  {
    timestamp: '2024-12-28 14:32:15',
    service: 'OpenAI',
    endpoint: '/v1/chat/completions',
    method: 'POST',
    status: 200,
    latency: 234,
    size: '1.2 KB',
  },
  {
    timestamp: '2024-12-28 14:32:10',
    service: 'Anthropic',
    endpoint: '/v1/messages',
    method: 'POST',
    status: 200,
    latency: 189,
    size: '2.5 KB',
  },
  {
    timestamp: '2024-12-28 14:32:05',
    service: 'SendGrid',
    endpoint: '/v3/mail/send',
    method: 'POST',
    status: 202,
    latency: 145,
    size: '0.8 KB',
  },
  {
    timestamp: '2024-12-28 14:32:00',
    service: 'Stripe',
    endpoint: '/v1/payment_intents',
    method: 'POST',
    status: 200,
    latency: 167,
    size: '1.5 KB',
  },
  {
    timestamp: '2024-12-28 14:31:55',
    service: 'AWS S3',
    endpoint: '/bucket/upload',
    method: 'PUT',
    status: 200,
    latency: 89,
    size: '5.2 MB',
  },
];

// Main Component
const ThirdPartyAPIs = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedAPI, setSelectedAPI] = useState(null);
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [keyDialogOpen, setKeyDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'API configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleConfigureAPI = (api) => {
    setSelectedAPI(api);
    setConfigDialogOpen(true);
  };

  const handleTestConnection = (api) => {
    setSnackbar({ open: true, message: `Testing connection to ${api.name}...`, severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: `${api.name} connection successful`, severity: 'success' });
    }, 1500);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting API analytics...', severity: 'info' });
  };

  const handleRefreshAll = () => {
    setSnackbar({ open: true, message: 'Refreshing all API connections...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'All APIs refreshed successfully', severity: 'success' });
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
                  <Extension sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Third-Party APIs
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage external API integrations and configurations
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefreshAll}>
                  Refresh All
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
          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active APIs
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeAPIs}/{OVERALL_METRICS.totalAPIs}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Requests Today
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalRequests.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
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

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Uptime
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.uptime}%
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
            <Tab label="Connected APIs" />
            <Tab label="API Keys" />
            <Tab label="Request Logs" />
            <Tab label="Settings" />
          </Tabs>

          {/* Connected APIs Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    API Integrations
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <PrimaryButton startIcon={<Add />}>
                      Add API
                    </PrimaryButton>
                  </Stack>
                </Stack>

                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>All Systems Operational</AlertTitle>
                  All API integrations are running normally with excellent uptime.
                </Alert>

                <Grid container spacing={3}>
                  {API_INTEGRATIONS.map((api, i) => (
                    <Grid item xs={12} md={6} key={api.id}>
                      <APICard 
                        status={api.status}
                        onClick={() => handleConfigureAPI(api)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg, fontSize: '2rem' }}>
                              {api.logo}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {api.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {api.description}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                icon={<CheckCircle />}
                                label={api.status}
                                sx={{
                                  background: COLORS.success.bg,
                                  color: COLORS.success.main,
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                              <Chip
                                label={api.category}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Health
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                    {api.health}%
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
                                  {api.avgLatency}ms
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Requests Today
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {api.requestsToday.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Error Rate
                                </Typography>
                                <Typography sx={{ color: api.errorRate < 0.5 ? COLORS.success.main : COLORS.warning.main, fontWeight: 700 }}>
                                  {api.errorRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Rate Limit */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Rate Limit Usage
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                                {((api.rateLimit.used / api.rateLimit.limit) * 100).toFixed(1)}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(api.rateLimit.used / api.rateLimit.limit) * 100}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                              }}
                            />
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mt: 0.5 }}>
                              {api.rateLimit.used.toLocaleString()} / {api.rateLimit.limit.toLocaleString()} requests
                            </Typography>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Settings />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleConfigureAPI(api);
                              }}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              Configure
                            </Button>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Refresh />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTestConnection(api);
                              }}
                              sx={{
                                color: COLORS.success.main,
                                borderColor: COLORS.success.main,
                                '&:hover': { borderColor: COLORS.success.main, background: COLORS.success.bg },
                              }}
                            >
                              Test
                            </Button>
                          </Stack>
                        </Stack>
                      </APICard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* API Keys Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    API Keys Management
                  </Typography>
                  <PrimaryButton startIcon={<Add />} onClick={() => setKeyDialogOpen(true)}>
                    Generate Key
                  </PrimaryButton>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Security Notice</AlertTitle>
                  Keep your API keys secure. Never share them publicly or commit them to version control.
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Name</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Service</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Key</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Created</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Last Used</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Expires</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {API_KEYS.map((key, i) => (
                        <TableRow 
                          key={key.id}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {key.name}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={key.service}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: COLORS.text.tertiary, fontFamily: 'monospace' }}>
                                {key.key}
                              </Typography>
                              <Tooltip title="Copy">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <VpnKey sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {key.created}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {key.lastUsed}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {key.expiresAt}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={key.status}
                              size="small"
                              sx={{
                                background: COLORS.success.bg,
                                color: COLORS.success.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Edit">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                  <Delete sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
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

          {/* Request Logs Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Recent API Requests
                  </Typography>
                  <SecondaryButton startIcon={<Download />}>
                    Export Logs
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Timestamp</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Service</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Endpoint</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Method</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Latency</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Size</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {REQUEST_LOGS.map((log, i) => (
                        <TableRow 
                          key={i}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {log.timestamp}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={log.service}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                            {log.endpoint}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={log.method}
                              size="small"
                              sx={{ 
                                background: log.method === 'GET' ? COLORS.info.bg : 
                                           log.method === 'POST' ? COLORS.primary.bg : 
                                           log.method === 'PUT' ? COLORS.warning.bg : COLORS.error.bg,
                                color: log.method === 'GET' ? COLORS.info.main : 
                                       log.method === 'POST' ? COLORS.primary.main : 
                                       log.method === 'PUT' ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={log.status}
                              size="small"
                              sx={{
                                background: log.status < 300 ? COLORS.success.bg : 
                                           log.status < 400 ? COLORS.info.bg : 
                                           log.status < 500 ? COLORS.warning.bg : COLORS.error.bg,
                                color: log.status < 300 ? COLORS.success.main : 
                                       log.status < 400 ? COLORS.info.main : 
                                       log.status < 500 ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                            {log.latency}ms
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {log.size}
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
                  API Configuration Settings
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
                          label={<Typography sx={{ color: '#fff' }}>Require SSL/TLS for all connections</Typography>}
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
                          label={<Typography sx={{ color: '#fff' }}>Enable request signing</Typography>}
                        />

                        <TextField
                          label="API Key Rotation Period"
                          type="number"
                          defaultValue={90}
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
                          label={<Typography sx={{ color: '#fff' }}>Log all API requests</Typography>}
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
                          label={<Typography sx={{ color: '#fff' }}>Log request/response bodies</Typography>}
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

                  {/* Rate Limiting */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Rate Limiting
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
                          label={<Typography sx={{ color: '#fff' }}>Enable rate limiting</Typography>}
                        />

                        <TextField
                          label="Requests per Minute"
                          type="number"
                          defaultValue={1000}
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

                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Rate Limit Strategy</InputLabel>
                          <Select
                            defaultValue="sliding-window"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="fixed-window">Fixed Window</MenuItem>
                            <MenuItem value="sliding-window">Sliding Window</MenuItem>
                            <MenuItem value="token-bucket">Token Bucket</MenuItem>
                          </Select>
                        </FormControl>
                      </Stack>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Configure API Dialog */}
        <Dialog
          open={configDialogOpen}
          onClose={() => setConfigDialogOpen(false)}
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
          {selectedAPI && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Configure: {selectedAPI.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="API Endpoint"
                    defaultValue={selectedAPI.endpoint}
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

                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Authentication Type</InputLabel>
                    <Select
                      defaultValue={selectedAPI.authType}
                      onChange={() => setHasChanges(true)}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="API Key">API Key</MenuItem>
                      <MenuItem value="OAuth 2.0">OAuth 2.0</MenuItem>
                      <MenuItem value="JWT">JWT</MenuItem>
                      <MenuItem value="AWS Signature">AWS Signature</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    label="API Key"
                    type="password"
                    defaultValue="••••••••••••••••"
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
                    label="Timeout"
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
                    label={<Typography sx={{ color: '#fff' }}>Enable this integration</Typography>}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setConfigDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setConfigDialogOpen(false);
                    setSnackbar({ open: true, message: 'API configuration updated', severity: 'success' });
                  }}
                >
                  Save Configuration
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Generate API Key Dialog */}
        <Dialog
          open={keyDialogOpen}
          onClose={() => setKeyDialogOpen(false)}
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
            Generate New API Key
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Key Name"
                fullWidth
                placeholder="e.g., Production Key"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Service</InputLabel>
                <Select
                  defaultValue=""
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  {API_INTEGRATIONS.map((api) => (
                    <MenuItem key={api.id} value={api.name}>
                      {api.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Expiration Days"
                type="number"
                defaultValue={365}
                fullWidth
                helperText="Set to 0 for never expires"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                  '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                }}
              />

              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Security Notice</AlertTitle>
                Save the generated key securely. It will only be shown once.
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setKeyDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              startIcon={<Key />}
              onClick={() => {
                setKeyDialogOpen(false);
                setSnackbar({ open: true, message: 'API key generated successfully', severity: 'success' });
              }}
            >
              Generate Key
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

export default ThirdPartyAPIs;