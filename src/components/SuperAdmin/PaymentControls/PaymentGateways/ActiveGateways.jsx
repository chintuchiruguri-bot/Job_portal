/**
 * ============================================================
 * ⚙️ GATEWAY SETTINGS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive gateway settings management with:
 * - Active gateway monitoring
 * - Real-time status tracking
 * - Gateway health checks
 * - Configuration management
 * - Transaction limits
 * - Security settings
 * - Notification preferences
 * - Maintenance mode
 * - Failover configuration
 * - Rate limiting
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  TextField, InputAdornment, Switch, FormControlLabel, Slider,
  Dialog, DialogTitle, DialogContent, DialogActions,
  List, ListItem, ListItemIcon, ListItemText, ListItemSecondaryAction,
  Radio, RadioGroup, FormLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Settings, CheckCircle, Cancel, Warning, Info, Security,
  Notifications, Schedule, Speed, Shield, Lock, VpnKey,
  Sync, CloudOff, CloudQueue, PowerSettingsNew, Edit,
  Save, Refresh, CloudDownload, HealthAndSafety, Bolt,
  Timer, AttachMoney, Payment, CreditCard, Public,
  Router, SwapHoriz, ErrorOutline, NotificationsActive,
  Email, Sms, Webhook, Api, Key, Visibility, VisibilityOff,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%{transform:scale(1)}50%{transform:scale(1.05)}100%{transform:scale(1)}`;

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

const ActiveGatewayCard = styled(Paper)(({ isActive }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `2px solid ${isActive ? COLORS.success.main : COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    background: isActive ? GRADIENTS.success : COLORS.border.main,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(isActive ? COLORS.success.main : COLORS.primary.main, 0.2)}`,
  },
}));

const StatusIndicator = styled(Box)(({ status }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  background: status === 'active' ? COLORS.success.main :
              status === 'inactive' ? COLORS.error.main :
              status === 'maintenance' ? COLORS.warning.main : COLORS.text.tertiary,
  animation: status === 'active' ? `${pulse} 2s ease-in-out infinite` : 'none',
  boxShadow: status === 'active' ? `0 0 12px ${alpha(COLORS.success.main, 0.6)}` : 'none',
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

// Mock Active Gateway Data
const ACTIVE_GATEWAYS = [
  {
    id: 'stripe',
    name: 'Stripe',
    logo: '💳',
    status: 'active',
    mode: 'live',
    health: 'healthy',
    uptime: 99.98,
    lastHealthCheck: '2024-12-29T14:55:00',
    responseTime: 1.8,
    transactionsToday: 1245,
    enabled: true,
    priority: 1,
    limits: {
      minAmount: 100,
      maxAmount: 10000000,
      dailyLimit: 50000000,
      currentUsage: 28450000,
    },
    failover: {
      enabled: true,
      fallbackGateway: 'Razorpay',
      maxRetries: 3,
    },
    rateLimit: {
      enabled: true,
      requestsPerMinute: 100,
      currentLoad: 45,
    },
  },
  {
    id: 'razorpay',
    name: 'Razorpay',
    logo: '⚡',
    status: 'active',
    mode: 'live',
    health: 'healthy',
    uptime: 99.95,
    lastHealthCheck: '2024-12-29T14:54:00',
    responseTime: 2.1,
    transactionsToday: 2156,
    enabled: true,
    priority: 2,
    limits: {
      minAmount: 100,
      maxAmount: 10000000,
      dailyLimit: 100000000,
      currentUsage: 52340000,
    },
    failover: {
      enabled: true,
      fallbackGateway: 'Paytm',
      maxRetries: 3,
    },
    rateLimit: {
      enabled: true,
      requestsPerMinute: 150,
      currentLoad: 78,
    },
  },
  {
    id: 'paytm',
    name: 'Paytm',
    logo: '💰',
    status: 'maintenance',
    mode: 'live',
    health: 'warning',
    uptime: 99.87,
    lastHealthCheck: '2024-12-29T14:50:00',
    responseTime: 3.2,
    transactionsToday: 892,
    enabled: true,
    priority: 3,
    limits: {
      minAmount: 100,
      maxAmount: 5000000,
      dailyLimit: 50000000,
      currentUsage: 18920000,
    },
    failover: {
      enabled: false,
      fallbackGateway: null,
      maxRetries: 3,
    },
    rateLimit: {
      enabled: true,
      requestsPerMinute: 80,
      currentLoad: 32,
    },
    maintenanceMessage: 'Scheduled maintenance: 3:00 PM - 4:00 PM',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    logo: '🅿️',
    status: 'inactive',
    mode: 'test',
    health: 'inactive',
    uptime: 0,
    lastHealthCheck: '2024-12-29T12:00:00',
    responseTime: 0,
    transactionsToday: 0,
    enabled: false,
    priority: 4,
    limits: {
      minAmount: 100,
      maxAmount: 5000000,
      dailyLimit: 20000000,
      currentUsage: 0,
    },
    failover: {
      enabled: false,
      fallbackGateway: null,
      maxRetries: 3,
    },
    rateLimit: {
      enabled: false,
      requestsPerMinute: 60,
      currentLoad: 0,
    },
  },
];

const NOTIFICATION_SETTINGS = [
  {
    type: 'Gateway Down',
    email: true,
    sms: true,
    webhook: true,
    severity: 'critical',
  },
  {
    type: 'High Failure Rate',
    email: true,
    sms: false,
    webhook: true,
    severity: 'high',
  },
  {
    type: 'Slow Response Time',
    email: true,
    sms: false,
    webhook: false,
    severity: 'medium',
  },
  {
    type: 'Daily Limit Approaching',
    email: true,
    sms: false,
    webhook: true,
    severity: 'medium',
  },
  {
    type: 'Configuration Changed',
    email: true,
    sms: false,
    webhook: false,
    severity: 'low',
  },
];

const SECURITY_SETTINGS = {
  twoFactorAuth: true,
  ipWhitelist: ['203.0.113.0/24', '198.51.100.0/24'],
  apiKeyRotation: 90, // days
  webhookSignatureValidation: true,
  encryptionLevel: 'AES-256',
  sslCertificate: 'Valid until 2025-12-29',
};

// Main Component
const GatewaySettings = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedGateway, setSelectedGateway] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [maintenanceDialogOpen, setMaintenanceDialogOpen] = useState(false);

  const [gatewaySettings, setGatewaySettings] = useState({
    enabled: true,
    priority: 1,
    minAmount: 100,
    maxAmount: 10000000,
    dailyLimit: 50000000,
  });

  const handleToggleGateway = (gatewayId, enabled) => {
    setSnackbar({ 
      open: true, 
      message: `Gateway ${enabled ? 'enabled' : 'disabled'} successfully`, 
      severity: 'success' 
    });
  };

  const handleEditGateway = (gateway) => {
    setSelectedGateway(gateway);
    setGatewaySettings({
      enabled: gateway.enabled,
      priority: gateway.priority,
      minAmount: gateway.limits.minAmount,
      maxAmount: gateway.limits.maxAmount,
      dailyLimit: gateway.limits.dailyLimit,
    });
    setEditDialogOpen(true);
  };

  const handleSaveSettings = () => {
    setSnackbar({ open: true, message: 'Gateway settings updated successfully', severity: 'success' });
    setEditDialogOpen(false);
  };

  const handleMaintenanceMode = (gateway) => {
    setSelectedGateway(gateway);
    setMaintenanceDialogOpen(true);
  };

  const handleHealthCheck = (gatewayId) => {
    setSnackbar({ open: true, message: 'Running health check...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Health check completed', severity: 'success' });
    }, 2000);
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Settings refreshed', severity: 'success' });
  };

  const getStatusColor = (status) => {
    if (status === 'active') return COLORS.success.main;
    if (status === 'inactive') return COLORS.error.main;
    if (status === 'maintenance') return COLORS.warning.main;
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
                  <Settings sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Gateway Settings
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage active gateways and system settings
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />}>
                  Save All
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* System Status Alert */}
        <Alert 
          severity="info" 
          icon={<Info />}
          sx={{ 
            mb: 3, 
            background: alpha(COLORS.info.main, 0.1),
            border: `1px solid ${COLORS.info.main}`,
            borderRadius: RADIUS.lg,
          }}
        >
          <AlertTitle>System Status: All Systems Operational</AlertTitle>
          <Typography variant="body2">
            3 of 4 gateways are active and healthy. 1 gateway in maintenance mode.
          </Typography>
        </Alert>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Active Gateways', 
              value: '3/4', 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Avg Uptime', 
              value: '99.93%', 
              icon: <CloudQueue />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Avg Response Time', 
              value: '2.37s', 
              icon: <Speed />, 
              color: COLORS.info.main,
            },
            { 
              label: 'Transactions Today', 
              value: '4,293', 
              icon: <Payment />, 
              color: COLORS.warning.main,
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                      {metric.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {metric.label}
                    </Typography>
                  </Box>
                </Stack>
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
            <Tab label="Active Gateways" />
            <Tab label="Notifications" />
            <Tab label="Security" />
            <Tab label="Advanced" />
          </Tabs>

          {/* Active Gateways Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {ACTIVE_GATEWAYS.map((gateway, i) => (
                  <Grid item xs={12} md={6} key={gateway.id}>
                    <ActiveGatewayCard 
                      isActive={gateway.status === 'active'}
                      sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                    >
                      <Stack spacing={2.5}>
                        {/* Header */}
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, fontSize: '2rem', background: alpha(COLORS.primary.main, 0.15) }}>
                              {gateway.logo}
                            </Avatar>
                            <Box>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                                  {gateway.name}
                                </Typography>
                                <StatusIndicator status={gateway.status} />
                              </Stack>
                              <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                                <Chip 
                                  label={gateway.status}
                                  size="small"
                                  sx={{ 
                                    background: alpha(getStatusColor(gateway.status), 0.15),
                                    color: getStatusColor(gateway.status),
                                    textTransform: 'capitalize',
                                    fontWeight: 700,
                                    fontSize: '0.7rem',
                                    height: 20,
                                  }}
                                />
                                <Chip 
                                  label={gateway.mode}
                                  size="small"
                                  sx={{ 
                                    background: gateway.mode === 'live' ? COLORS.success.bg : COLORS.warning.bg,
                                    color: gateway.mode === 'live' ? COLORS.success.main : COLORS.warning.main,
                                    textTransform: 'capitalize',
                                    fontWeight: 700,
                                    fontSize: '0.7rem',
                                    height: 20,
                                  }}
                                />
                              </Stack>
                            </Box>
                          </Stack>
                          <Switch
                            checked={gateway.enabled}
                            onChange={(e) => handleToggleGateway(gateway.id, e.target.checked)}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                            }}
                          />
                        </Stack>

                        {/* Maintenance Message */}
                        {gateway.status === 'maintenance' && (
                          <Alert 
                            severity="warning" 
                            sx={{ background: alpha(COLORS.warning.main, 0.1) }}
                          >
                            {gateway.maintenanceMessage}
                          </Alert>
                        )}

                        {/* Metrics */}
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Uptime
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                {gateway.uptime}%
                              </Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Response
                              </Typography>
                              <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                {gateway.responseTime}s
                              </Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Today
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {gateway.transactionsToday}
                              </Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                Priority
                              </Typography>
                              <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                #{gateway.priority}
                              </Typography>
                            </Paper>
                          </Grid>
                        </Grid>

                        {/* Daily Limit Usage */}
                        <Box>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Daily Limit Usage
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                              ₹{(gateway.limits.currentUsage / 10000000).toFixed(1)}Cr / ₹{(gateway.limits.dailyLimit / 10000000).toFixed(0)}Cr
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={(gateway.limits.currentUsage / gateway.limits.dailyLimit) * 100}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': {
                                background: (gateway.limits.currentUsage / gateway.limits.dailyLimit) * 100 > 80 ? 
                                  COLORS.error.main : (gateway.limits.currentUsage / gateway.limits.dailyLimit) * 100 > 60 ?
                                  COLORS.warning.main : COLORS.success.main,
                              },
                            }}
                          />
                        </Box>

                        {/* Rate Limit */}
                        {gateway.rateLimit.enabled && (
                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Rate Limit Load
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                                {gateway.rateLimit.currentLoad}/{gateway.rateLimit.requestsPerMinute} req/min
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(gateway.rateLimit.currentLoad / gateway.rateLimit.requestsPerMinute) * 100}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.secondary,
                                '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                              }}
                            />
                          </Box>
                        )}

                        {/* Failover Info */}
                        {gateway.failover.enabled && (
                          <Alert 
                            severity="info" 
                            icon={<SwapHoriz />}
                            sx={{ background: alpha(COLORS.info.main, 0.1) }}
                          >
                            <Typography variant="caption">
                              Failover to {gateway.failover.fallbackGateway} (max {gateway.failover.maxRetries} retries)
                            </Typography>
                          </Alert>
                        )}

                        {/* Actions */}
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            startIcon={<Edit />}
                            onClick={() => handleEditGateway(gateway)}
                            sx={{ flex: 1, color: COLORS.primary.main, borderColor: COLORS.primary.main }}
                            variant="outlined"
                          >
                            Edit
                          </Button>
                          <Button
                            size="small"
                            startIcon={<HealthAndSafety />}
                            onClick={() => handleHealthCheck(gateway.id)}
                            sx={{ flex: 1, color: COLORS.success.main, borderColor: COLORS.success.main }}
                            variant="outlined"
                          >
                            Health Check
                          </Button>
                          {gateway.status !== 'maintenance' && (
                            <Button
                              size="small"
                              startIcon={<Schedule />}
                              onClick={() => handleMaintenanceMode(gateway)}
                              sx={{ flex: 1, color: COLORS.warning.main, borderColor: COLORS.warning.main }}
                              variant="outlined"
                            >
                              Maintenance
                            </Button>
                          )}
                        </Stack>
                      </Stack>
                    </ActiveGatewayCard>
                  </Grid>
                ))}
              </Grid>

              {/* Last Health Check */}
              <Box sx={{ mt: 3 }}>
                <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 40, height: 40, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                        <HealthAndSafety />
                      </Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          Last System Health Check
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          2024-12-29 at 2:55 PM
                        </Typography>
                      </Box>
                    </Stack>
                    <PrimaryButton size="small" startIcon={<Sync />}>
                      Run Check Now
                    </PrimaryButton>
                  </Stack>
                </Paper>
              </Box>
            </Box>
          )}

          {/* Notifications Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Notification Preferences
                </Typography>

                {NOTIFICATION_SETTINGS.map((setting, i) => (
                  <Paper 
                    key={i}
                    sx={{ 
                      p: 3, 
                      background: COLORS.background.secondary, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.lg,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            {setting.type}
                          </Typography>
                          <Chip
                            label={setting.severity}
                            size="small"
                            sx={{
                              background: setting.severity === 'critical' ? COLORS.error.bg :
                                         setting.severity === 'high' ? COLORS.warning.bg :
                                         setting.severity === 'medium' ? COLORS.info.bg : COLORS.success.bg,
                              color: setting.severity === 'critical' ? COLORS.error.main :
                                     setting.severity === 'high' ? COLORS.warning.main :
                                     setting.severity === 'medium' ? COLORS.info.main : COLORS.success.main,
                              textTransform: 'uppercase',
                              fontWeight: 700,
                              fontSize: '0.65rem',
                              height: 20,
                            }}
                          />
                        </Stack>
                      </Box>
                      <Stack direction="row" spacing={3}>
                        <FormControlLabel
                          control={<Switch checked={setting.email} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main } }} />}
                          label={
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Email sx={{ fontSize: 18, color: COLORS.text.tertiary }} />
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>Email</Typography>
                            </Stack>
                          }
                        />
                        <FormControlLabel
                          control={<Switch checked={setting.sms} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main } }} />}
                          label={
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Sms sx={{ fontSize: 18, color: COLORS.text.tertiary }} />
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>SMS</Typography>
                            </Stack>
                          }
                        />
                        <FormControlLabel
                          control={<Switch checked={setting.webhook} sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main } }} />}
                          label={
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Webhook sx={{ fontSize: 18, color: COLORS.text.tertiary }} />
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>Webhook</Typography>
                            </Stack>
                          }
                        />
                      </Stack>
                    </Stack>
                  </Paper>
                ))}

                {/* Notification Channels */}
                <Box sx={{ mt: 2 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Notification Channels
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Email sx={{ color: COLORS.primary.main }} />
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              Email
                            </Typography>
                          </Stack>
                          <TextField
                            size="small"
                            defaultValue="admin@platform.com"
                            fullWidth
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                color: '#fff',
                                '& fieldset': { borderColor: COLORS.border.main },
                              },
                            }}
                          />
                        </Stack>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Sms sx={{ color: COLORS.warning.main }} />
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              SMS
                            </Typography>
                          </Stack>
                          <TextField
                            size="small"
                            defaultValue="+91 98765 43210"
                            fullWidth
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                color: '#fff',
                                '& fieldset': { borderColor: COLORS.border.main },
                              },
                            }}
                          />
                        </Stack>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Webhook sx={{ color: COLORS.success.main }} />
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              Webhook
                            </Typography>
                          </Stack>
                          <TextField
                            size="small"
                            defaultValue="https://api.platform.com/webhooks"
                            fullWidth
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                color: '#fff',
                                '& fieldset': { borderColor: COLORS.border.main },
                              },
                            }}
                          />
                        </Stack>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Security Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Security Settings
                </Typography>

                {/* Two-Factor Authentication */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                        <Shield />
                      </Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          Two-Factor Authentication
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Require 2FA for all admin actions
                        </Typography>
                      </Box>
                    </Stack>
                    <Switch
                      checked={SECURITY_SETTINGS.twoFactorAuth}
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                      }}
                    />
                  </Stack>
                </Paper>

                {/* IP Whitelist */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                        <Public />
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          IP Whitelist
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Restrict access to whitelisted IPs only
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack spacing={1}>
                      {SECURITY_SETTINGS.ipWhitelist.map((ip, i) => (
                        <Chip
                          key={i}
                          label={ip}
                          onDelete={() => {}}
                          deleteIcon={<Cancel />}
                          sx={{
                            background: COLORS.background.paper,
                            color: '#fff',
                            fontFamily: 'monospace',
                            justifyContent: 'space-between',
                          }}
                        />
                      ))}
                    </Stack>
                    <Button
                      size="small"
                      startIcon={<Add />}
                      sx={{ color: COLORS.primary.main, alignSelf: 'flex-start' }}
                    >
                      Add IP Range
                    </Button>
                  </Stack>
                </Paper>

                {/* API Key Rotation */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                        <VpnKey />
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          API Key Rotation
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Automatically rotate API keys every {SECURITY_SETTINGS.apiKeyRotation} days
                        </Typography>
                      </Box>
                    </Stack>
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                        Rotation Interval (days)
                      </Typography>
                      <Slider
                        defaultValue={90}
                        min={30}
                        max={365}
                        step={30}
                        marks
                        valueLabelDisplay="auto"
                        sx={{
                          color: COLORS.warning.main,
                          '& .MuiSlider-thumb': { background: COLORS.warning.main },
                          '& .MuiSlider-track': { background: COLORS.warning.main },
                        }}
                      />
                    </Box>
                  </Stack>
                </Paper>

                {/* Encryption & SSL */}
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                      <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Lock sx={{ color: COLORS.success.main }} />
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            Encryption Level
                          </Typography>
                        </Stack>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                          {SECURITY_SETTINGS.encryptionLevel}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          All data encrypted at rest and in transit
                        </Typography>
                      </Stack>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                      <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Security sx={{ color: COLORS.info.main }} />
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            SSL Certificate
                          </Typography>
                        </Stack>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          Active
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {SECURITY_SETTINGS.sslCertificate}
                        </Typography>
                      </Stack>
                    </Paper>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Advanced Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Advanced Configuration
                </Typography>

                {/* Smart Routing */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                          <Router />
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            Smart Routing
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Automatically route transactions to best performing gateway
                          </Typography>
                        </Box>
                      </Stack>
                      <Switch
                        defaultChecked
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    </Stack>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                        Routing Strategy
                      </Typography>
                      <RadioGroup defaultValue="success_rate">
                        <FormControlLabel 
                          value="success_rate" 
                          control={<Radio sx={{ color: COLORS.primary.main }} />} 
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Highest Success Rate</Typography>}
                        />
                        <FormControlLabel 
                          value="lowest_cost" 
                          control={<Radio sx={{ color: COLORS.primary.main }} />} 
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Lowest Cost</Typography>}
                        />
                        <FormControlLabel 
                          value="fastest" 
                          control={<Radio sx={{ color: COLORS.primary.main }} />} 
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Fastest Response Time</Typography>}
                        />
                      </RadioGroup>
                    </Box>
                  </Stack>
                </Paper>

                {/* Automatic Failover */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                        <SwapHoriz />
                      </Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          Automatic Failover
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Switch to backup gateway on failure
                        </Typography>
                      </Box>
                    </Stack>
                    <Switch
                      defaultChecked
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.warning.main },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.warning.main },
                      }}
                    />
                  </Stack>
                </Paper>

                {/* Rate Limiting */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                          <Timer />
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            Global Rate Limiting
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Limit total requests per minute across all gateways
                          </Typography>
                        </Box>
                      </Stack>
                      <Switch
                        defaultChecked
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.info.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.info.main },
                        }}
                      />
                    </Stack>
                    <TextField
                      size="small"
                      label="Max Requests Per Minute"
                      defaultValue="500"
                      type="number"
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
                </Paper>

                {/* Retry Logic */}
                <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                        <Sync />
                      </Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          Retry Configuration
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Configure automatic retry behavior for failed transactions
                        </Typography>
                      </Box>
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          size="small"
                          label="Max Retries"
                          defaultValue="3"
                          type="number"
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
                        <TextField
                          size="small"
                          label="Retry Delay (seconds)"
                          defaultValue="5"
                          type="number"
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
                    </Grid>
                  </Stack>
                </Paper>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Gateway Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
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
          {selectedGateway && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Gateway Settings - {selectedGateway.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={gatewaySettings.enabled}
                        onChange={(e) => setGatewaySettings({ ...gatewaySettings, enabled: e.target.checked })}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable Gateway</Typography>}
                  />

                  <TextField
                    label="Priority"
                    type="number"
                    value={gatewaySettings.priority}
                    onChange={(e) => setGatewaySettings({ ...gatewaySettings, priority: parseInt(e.target.value) })}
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
                    label="Minimum Amount (₹)"
                    type="number"
                    value={gatewaySettings.minAmount}
                    onChange={(e) => setGatewaySettings({ ...gatewaySettings, minAmount: parseInt(e.target.value) })}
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
                    label="Maximum Amount (₹)"
                    type="number"
                    value={gatewaySettings.maxAmount}
                    onChange={(e) => setGatewaySettings({ ...gatewaySettings, maxAmount: parseInt(e.target.value) })}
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
                    label="Daily Limit (₹)"
                    type="number"
                    value={gatewaySettings.dailyLimit}
                    onChange={(e) => setGatewaySettings({ ...gatewaySettings, dailyLimit: parseInt(e.target.value) })}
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
                <SecondaryButton onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSaveSettings}>
                  Save Settings
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Maintenance Dialog */}
        <Dialog
          open={maintenanceDialogOpen}
          onClose={() => setMaintenanceDialogOpen(false)}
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
          {selectedGateway && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Schedule Maintenance - {selectedGateway.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    <AlertTitle>Maintenance Mode</AlertTitle>
                    This gateway will be temporarily disabled for all new transactions. Existing transactions will continue to be processed.
                  </Alert>

                  <TextField
                    label="Start Time"
                    type="datetime-local"
                    defaultValue="2024-12-29T15:00"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="End Time"
                    type="datetime-local"
                    defaultValue="2024-12-29T16:00"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Maintenance Message"
                    multiline
                    rows={3}
                    placeholder="Enter message to display to users..."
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
                    control={<Switch defaultChecked sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main } }} />}
                    label={<Typography sx={{ color: '#fff' }}>Notify customers via email</Typography>}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setMaintenanceDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton startIcon={<Schedule />}>
                  Schedule Maintenance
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

export default GatewaySettings;