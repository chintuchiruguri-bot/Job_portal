/**
 * ============================================================
 * 🚩 FEATURE FLAGS - SUPER ADMIN FEATURE MANAGEMENT
 * ============================================================
 * Comprehensive feature flags management system with:
 * - Dynamic feature toggling
 * - Environment-specific flags
 * - User targeting & segmentation
 * - Percentage-based rollouts
 * - Flag dependencies & rules
 * - Override capabilities
 * - Real-time flag evaluation
 * - Audit logging & history
 * - Emergency kill switches
 * - Remote configuration
 * - Flag lifecycle management
 * - Performance monitoring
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
  InputAdornment, LinearProgress, Collapse, Checkbox,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Flag, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  ToggleOn, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  ExpandMore, ExpandLess, People, Business, Person,
  Schedule, History, Notifications, Group, Groups,
  FilterList, Search, ContentCopy, Power, PowerOff,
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

const FlagCard = styled(Paper)(({ enabled }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${enabled ? COLORS.success.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-2px)',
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

// Mock Feature Flags Data
const FEATURE_FLAGS = [
  {
    id: 'enable-dark-mode',
    key: 'ENABLE_DARK_MODE',
    name: 'Dark Mode',
    description: 'Enable dark theme across the platform',
    enabled: true,
    environments: { production: true, staging: true, development: true },
    targeting: { type: 'all', rules: [] },
    rollout: 100,
    evaluations: 125678,
    lastModified: '2024-12-28 14:30',
    modifiedBy: 'Admin User',
    dependencies: [],
    type: 'release',
    permanent: false,
  },
  {
    id: 'new-dashboard-ui',
    key: 'NEW_DASHBOARD_UI',
    name: 'New Dashboard UI',
    description: 'Redesigned dashboard with improved analytics',
    enabled: true,
    environments: { production: false, staging: true, development: true },
    targeting: { type: 'percentage', rules: [{ attribute: 'rollout', value: 25 }] },
    rollout: 25,
    evaluations: 45234,
    lastModified: '2024-12-27 16:45',
    modifiedBy: 'Admin User',
    dependencies: ['enable-dark-mode'],
    type: 'experiment',
    permanent: false,
  },
  {
    id: 'ai-recommendations',
    key: 'AI_RECOMMENDATIONS',
    name: 'AI Recommendations',
    description: 'AI-powered job and candidate recommendations',
    enabled: true,
    environments: { production: true, staging: true, development: true },
    targeting: { type: 'user-groups', rules: [{ attribute: 'plan', value: ['enterprise', 'premium'] }] },
    rollout: 100,
    evaluations: 89456,
    lastModified: '2024-12-26 11:20',
    modifiedBy: 'System Admin',
    dependencies: [],
    type: 'ops',
    permanent: false,
  },
  {
    id: 'advanced-filters',
    key: 'ADVANCED_FILTERS',
    name: 'Advanced Search Filters',
    description: 'Additional filtering options in search',
    enabled: true,
    environments: { production: true, staging: true, development: true },
    targeting: { type: 'all', rules: [] },
    rollout: 100,
    evaluations: 67890,
    lastModified: '2024-12-25 16:30',
    modifiedBy: 'Admin User',
    dependencies: [],
    type: 'release',
    permanent: false,
  },
  {
    id: 'video-interviews-hd',
    key: 'VIDEO_INTERVIEWS_HD',
    name: 'HD Video Interviews',
    description: 'Enable HD quality for video interviews',
    enabled: true,
    environments: { production: true, staging: true, development: true },
    targeting: { type: 'user-attributes', rules: [{ attribute: 'bandwidth', value: 'high' }] },
    rollout: 80,
    evaluations: 34567,
    lastModified: '2024-12-24 10:15',
    modifiedBy: 'Admin User',
    dependencies: [],
    type: 'release',
    permanent: false,
  },
  {
    id: 'maintenance-mode',
    key: 'MAINTENANCE_MODE',
    name: 'Maintenance Mode',
    description: 'Emergency maintenance mode flag',
    enabled: false,
    environments: { production: false, staging: false, development: false },
    targeting: { type: 'all', rules: [] },
    rollout: 0,
    evaluations: 0,
    lastModified: '2024-12-20 10:00',
    modifiedBy: 'System Admin',
    dependencies: [],
    type: 'kill-switch',
    permanent: true,
  },
  {
    id: 'mobile-push-notifications',
    key: 'MOBILE_PUSH_NOTIFICATIONS',
    name: 'Mobile Push Notifications',
    description: 'Enable push notifications on mobile apps',
    enabled: true,
    environments: { production: true, staging: true, development: true },
    targeting: { type: 'all', rules: [] },
    rollout: 100,
    evaluations: 56789,
    lastModified: '2024-12-23 14:00',
    modifiedBy: 'Admin User',
    dependencies: [],
    type: 'release',
    permanent: false,
  },
  {
    id: 'experimental-ai-scoring',
    key: 'EXPERIMENTAL_AI_SCORING',
    name: 'Experimental AI Scoring',
    description: 'New AI scoring algorithm for interviews',
    enabled: false,
    environments: { production: false, staging: true, development: true },
    targeting: { type: 'percentage', rules: [{ attribute: 'rollout', value: 10 }] },
    rollout: 10,
    evaluations: 12345,
    lastModified: '2024-12-22 09:30',
    modifiedBy: 'System Admin',
    dependencies: [],
    type: 'experiment',
    permanent: false,
  },
];

const FLAG_HISTORY = [
  {
    timestamp: '2024-12-28 14:30:15',
    flag: 'Dark Mode',
    action: 'Enabled',
    user: 'Admin User',
    environment: 'Production',
    changes: 'Enabled in production environment',
  },
  {
    timestamp: '2024-12-27 16:45:30',
    flag: 'New Dashboard UI',
    action: 'Updated',
    user: 'Admin User',
    environment: 'Staging',
    changes: 'Increased rollout to 25%',
  },
  {
    timestamp: '2024-12-26 11:20:45',
    flag: 'AI Recommendations',
    action: 'Targeting Changed',
    user: 'System Admin',
    environment: 'All',
    changes: 'Updated to enterprise and premium plans only',
  },
  {
    timestamp: '2024-12-25 16:30:20',
    flag: 'Advanced Search Filters',
    action: 'Enabled',
    user: 'Admin User',
    environment: 'Production',
    changes: 'Full rollout to all users',
  },
  {
    timestamp: '2024-12-24 10:15:05',
    flag: 'HD Video Interviews',
    action: 'Updated',
    user: 'Admin User',
    environment: 'Production',
    changes: 'Increased rollout to 80%',
  },
];

const OVERALL_METRICS = {
  totalFlags: 8,
  activeFlags: 6,
  totalEvaluations: 431513,
  killSwitches: 1,
  experimentsRunning: 2,
  productionFlags: 6,
};

// Main Component
const FeatureFlags = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [expandedFlag, setExpandedFlag] = useState(null);
  const [flags, setFlags] = useState(FEATURE_FLAGS);
  const [filterEnvironment, setFilterEnvironment] = useState('all');

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Feature flags saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleToggleFlag = (flagId) => {
    setFlags(prev => prev.map(f => 
      f.id === flagId ? { ...f, enabled: !f.enabled } : f
    ));
    setHasChanges(true);
    const flag = flags.find(f => f.id === flagId);
    setSnackbar({ 
      open: true, 
      message: `${flag.name} ${!flag.enabled ? 'enabled' : 'disabled'}`, 
      severity: 'success' 
    });
  };

  const handleViewDetails = (flag) => {
    setSelectedFlag(flag);
    setDetailsDialogOpen(true);
  };

  const handleCopyKey = (key) => {
    navigator.clipboard.writeText(key);
    setSnackbar({ open: true, message: 'Flag key copied to clipboard', severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting flag configuration...', severity: 'info' });
  };

  const filteredFlags = useMemo(() => {
    if (filterEnvironment === 'all') return flags;
    return flags.filter(f => f.environments[filterEnvironment]);
  }, [flags, filterEnvironment]);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Flag sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Feature Flags
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Control feature rollouts and remote configuration
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />}>
                  Sync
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
          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Flags
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeFlags}/{OVERALL_METRICS.totalFlags}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Evaluations
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalEvaluations.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  In Production
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.productionFlags}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Experiments
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.experimentsRunning}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Kill Switches
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.killSwitches}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Flags
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalFlags}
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
            <Tab label="All Flags" />
            <Tab label="By Environment" />
            <Tab label="Change History" />
            <Tab label="Remote Config" />
          </Tabs>

          {/* All Flags Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Feature Flags
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <TextField
                      placeholder="Search flags..."
                      size="small"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search sx={{ color: COLORS.text.tertiary }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        width: 250,
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                      }}
                    />
                    <PrimaryButton startIcon={<Add />} onClick={() => setCreateDialogOpen(true)}>
                      New Flag
                    </PrimaryButton>
                  </Stack>
                </Stack>

                {hasChanges && (
                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    <AlertTitle>Unsaved Changes</AlertTitle>
                    You have unsaved flag changes. Click "Save Changes" to apply them.
                  </Alert>
                )}

                <Grid container spacing={2}>
                  {flags.map((flag, i) => (
                    <Grid item xs={12} key={flag.id}>
                      <FlagCard 
                        enabled={flag.enabled}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar 
                              sx={{ 
                                width: 48, 
                                height: 48, 
                                background: flag.type === 'kill-switch' ? COLORS.error.bg : 
                                           flag.type === 'experiment' ? COLORS.warning.bg : COLORS.success.bg,
                                color: flag.type === 'kill-switch' ? COLORS.error.main : 
                                       flag.type === 'experiment' ? COLORS.warning.main : COLORS.success.main,
                              }}
                            >
                              {flag.type === 'kill-switch' ? <Power /> : <Flag />}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                                  {flag.name}
                                </Typography>
                                <Tooltip title="Copy flag key">
                                  <IconButton 
                                    size="small" 
                                    onClick={() => handleCopyKey(flag.key)}
                                    sx={{ color: COLORS.text.tertiary }}
                                  >
                                    <ContentCopy sx={{ fontSize: 16 }} />
                                  </IconButton>
                                </Tooltip>
                              </Stack>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {flag.description}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', fontFamily: 'monospace', mt: 0.5 }}>
                                Key: {flag.key}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                label={flag.type}
                                size="small"
                                sx={{
                                  background: flag.type === 'kill-switch' ? COLORS.error.bg : 
                                             flag.type === 'experiment' ? COLORS.warning.bg : 
                                             flag.type === 'ops' ? COLORS.info.bg : COLORS.success.bg,
                                  color: flag.type === 'kill-switch' ? COLORS.error.main : 
                                         flag.type === 'experiment' ? COLORS.warning.main : 
                                         flag.type === 'ops' ? COLORS.info.main : COLORS.success.main,
                                  textTransform: 'capitalize',
                                }}
                              />
                              {flag.permanent && (
                                <Chip
                                  icon={<Lock />}
                                  label="Permanent"
                                  size="small"
                                  sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                                />
                              )}
                            </Stack>
                            <Switch
                              checked={flag.enabled}
                              onChange={() => handleToggleFlag(flag.id)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                              }}
                            />
                            <IconButton 
                              size="small" 
                              onClick={() => setExpandedFlag(expandedFlag === flag.id ? null : flag.id)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              {expandedFlag === flag.id ? <ExpandLess /> : <ExpandMore />}
                            </IconButton>
                          </Stack>

                          {/* Expanded Details */}
                          <Collapse in={expandedFlag === flag.id}>
                            <Divider sx={{ borderColor: COLORS.border.main, my: 2 }} />
                            <Grid container spacing={3}>
                              {/* Environments */}
                              <Grid item xs={12} md={6}>
                                <Stack spacing={1}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Environments
                                  </Typography>
                                  <Stack direction="row" spacing={1}>
                                    <Chip
                                      icon={flag.environments.production ? <CheckCircle /> : <Cancel />}
                                      label="Production"
                                      size="small"
                                      sx={{
                                        background: flag.environments.production ? COLORS.success.bg : COLORS.error.bg,
                                        color: flag.environments.production ? COLORS.success.main : COLORS.error.main,
                                      }}
                                    />
                                    <Chip
                                      icon={flag.environments.staging ? <CheckCircle /> : <Cancel />}
                                      label="Staging"
                                      size="small"
                                      sx={{
                                        background: flag.environments.staging ? COLORS.warning.bg : COLORS.error.bg,
                                        color: flag.environments.staging ? COLORS.warning.main : COLORS.error.main,
                                      }}
                                    />
                                    <Chip
                                      icon={flag.environments.development ? <CheckCircle /> : <Cancel />}
                                      label="Development"
                                      size="small"
                                      sx={{
                                        background: flag.environments.development ? COLORS.info.bg : COLORS.error.bg,
                                        color: flag.environments.development ? COLORS.info.main : COLORS.error.main,
                                      }}
                                    />
                                  </Stack>
                                </Stack>
                              </Grid>

                              {/* Rollout */}
                              <Grid item xs={12} md={6}>
                                <Stack spacing={1}>
                                  <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                      Rollout Percentage
                                    </Typography>
                                    <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                      {flag.rollout}%
                                    </Typography>
                                  </Stack>
                                  <LinearProgress
                                    variant="determinate"
                                    value={flag.rollout}
                                    sx={{
                                      height: 8,
                                      borderRadius: RADIUS.xs,
                                      background: COLORS.background.paper,
                                      '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                                    }}
                                  />
                                </Stack>
                              </Grid>

                              {/* Targeting */}
                              <Grid item xs={12} md={6}>
                                <Stack spacing={1}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Targeting Strategy
                                  </Typography>
                                  <Chip
                                    label={flag.targeting.type.replace('-', ' ')}
                                    sx={{ 
                                      background: COLORS.info.bg, 
                                      color: COLORS.info.main,
                                      textTransform: 'capitalize',
                                      width: 'fit-content',
                                    }}
                                  />
                                </Stack>
                              </Grid>

                              {/* Evaluations */}
                              <Grid item xs={12} md={6}>
                                <Stack spacing={1}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Total Evaluations
                                  </Typography>
                                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                    {flag.evaluations.toLocaleString()}
                                  </Typography>
                                </Stack>
                              </Grid>

                              {/* Dependencies */}
                              {flag.dependencies.length > 0 && (
                                <Grid item xs={12}>
                                  <Stack spacing={1}>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                      Dependencies
                                    </Typography>
                                    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                                      {flag.dependencies.map((dep, idx) => (
                                        <Chip
                                          key={idx}
                                          label={dep}
                                          size="small"
                                          sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                                        />
                                      ))}
                                    </Stack>
                                  </Stack>
                                </Grid>
                              )}

                              {/* Last Modified */}
                              <Grid item xs={12}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                  <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                    Last modified by {flag.modifiedBy} on {flag.lastModified}
                                  </Typography>
                                  <Stack direction="row" spacing={1}>
                                    <Button
                                      variant="outlined"
                                      size="small"
                                      startIcon={<Edit />}
                                      onClick={() => handleViewDetails(flag)}
                                      sx={{
                                        color: COLORS.primary.main,
                                        borderColor: COLORS.primary.main,
                                        '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                                      }}
                                    >
                                      Edit
                                    </Button>
                                    <Button
                                      variant="outlined"
                                      size="small"
                                      startIcon={<History />}
                                      sx={{
                                        color: COLORS.info.main,
                                        borderColor: COLORS.info.main,
                                        '&:hover': { borderColor: COLORS.info.main, background: COLORS.info.bg },
                                      }}
                                    >
                                      History
                                    </Button>
                                  </Stack>
                                </Stack>
                              </Grid>
                            </Grid>
                          </Collapse>
                        </Stack>
                      </FlagCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* By Environment Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Flags by Environment
                  </Typography>
                  <FormControl sx={{ minWidth: 200 }}>
                    <Select
                      value={filterEnvironment}
                      onChange={(e) => setFilterEnvironment(e.target.value)}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="all">All Environments</MenuItem>
                      <MenuItem value="production">Production</MenuItem>
                      <MenuItem value="staging">Staging</MenuItem>
                      <MenuItem value="development">Development</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>

                <Grid container spacing={3}>
                  {/* Environment Overview */}
                  <Grid item xs={12} md={4}>
                    <CategoryCard>
                      <Stack spacing={2} alignItems="center">
                        <Avatar sx={{ width: 64, height: 64, background: COLORS.success.bg }}>
                          <CheckCircle sx={{ color: COLORS.success.main, fontSize: 32 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                          Production
                        </Typography>
                        <Typography sx={{ color: COLORS.text.tertiary, textAlign: 'center' }}>
                          Live environment with {flags.filter(f => f.environments.production).length} active flags
                        </Typography>
                        <Chip
                          label={`${flags.filter(f => f.environments.production).length} flags`}
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <CategoryCard>
                      <Stack spacing={2} alignItems="center">
                        <Avatar sx={{ width: 64, height: 64, background: COLORS.warning.bg }}>
                          <Warning sx={{ color: COLORS.warning.main, fontSize: 32 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                          Staging
                        </Typography>
                        <Typography sx={{ color: COLORS.text.tertiary, textAlign: 'center' }}>
                          Testing environment with {flags.filter(f => f.environments.staging).length} active flags
                        </Typography>
                        <Chip
                          label={`${flags.filter(f => f.environments.staging).length} flags`}
                          sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <CategoryCard>
                      <Stack spacing={2} alignItems="center">
                        <Avatar sx={{ width: 64, height: 64, background: COLORS.info.bg }}>
                          <Code sx={{ color: COLORS.info.main, fontSize: 32 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                          Development
                        </Typography>
                        <Typography sx={{ color: COLORS.text.tertiary, textAlign: 'center' }}>
                          Dev environment with {flags.filter(f => f.environments.development).length} active flags
                        </Typography>
                        <Chip
                          label={`${flags.filter(f => f.environments.development).length} flags`}
                          sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>
                </Grid>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                {/* Filtered Flags */}
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  {filterEnvironment === 'all' ? 'All Flags' : `${filterEnvironment.charAt(0).toUpperCase() + filterEnvironment.slice(1)} Flags`}
                </Typography>

                <Grid container spacing={2}>
                  {filteredFlags.map((flag, i) => (
                    <Grid item xs={12} md={6} key={flag.id}>
                      <FlagCard 
                        enabled={flag.enabled}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Flag sx={{ color: flag.enabled ? COLORS.success.main : COLORS.text.tertiary }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {flag.name}
                            </Typography>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {flag.rollout}% rollout • {flag.evaluations.toLocaleString()} evaluations
                            </Typography>
                          </Box>
                          <Switch
                            checked={flag.enabled}
                            onChange={() => handleToggleFlag(flag.id)}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                            }}
                          />
                        </Stack>
                      </FlagCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Change History Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Flag Change History
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export History
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Timestamp</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Flag</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>User</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Environment</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Changes</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {FLAG_HISTORY.map((entry, i) => (
                        <TableRow 
                          key={i}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {entry.timestamp}
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {entry.flag}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={entry.action}
                              size="small"
                              sx={{
                                background: entry.action === 'Enabled' ? COLORS.success.bg : 
                                           entry.action === 'Disabled' ? COLORS.error.bg : COLORS.info.bg,
                                color: entry.action === 'Enabled' ? COLORS.success.main : 
                                       entry.action === 'Disabled' ? COLORS.error.main : COLORS.info.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Person sx={{ color: COLORS.primary.main, fontSize: 18 }} />
                              <Typography sx={{ color: '#fff' }}>
                                {entry.user}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={entry.environment}
                              size="small"
                              sx={{ 
                                background: entry.environment === 'Production' ? COLORS.success.bg : 
                                           entry.environment === 'Staging' ? COLORS.warning.bg : 
                                           entry.environment === 'Development' ? COLORS.info.bg : COLORS.secondary.bg,
                                color: entry.environment === 'Production' ? COLORS.success.main : 
                                       entry.environment === 'Staging' ? COLORS.warning.main : 
                                       entry.environment === 'Development' ? COLORS.info.main : COLORS.secondary.main,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {entry.changes}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Remote Config Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Remote Configuration
                </Typography>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>SDK Integration</AlertTitle>
                  Use these endpoints to integrate feature flags into your applications.
                </Alert>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        API Endpoints
                      </Typography>
                      <Stack spacing={2}>
                        <Box sx={{ 
                          p: 2, 
                          background: COLORS.background.paper, 
                          borderRadius: RADIUS.md,
                          fontFamily: 'monospace',
                        }}>
                          <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem' }}>
                            GET /api/v1/flags
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', mt: 0.5 }}>
                            Retrieve all feature flags
                          </Typography>
                        </Box>
                        <Box sx={{ 
                          p: 2, 
                          background: COLORS.background.paper, 
                          borderRadius: RADIUS.md,
                          fontFamily: 'monospace',
                        }}>
                          <Typography sx={{ color: COLORS.info.main, fontSize: '0.875rem' }}>
                            GET /api/v1/flags/:key
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', mt: 0.5 }}>
                            Get specific flag by key
                          </Typography>
                        </Box>
                        <Box sx={{ 
                          p: 2, 
                          background: COLORS.background.paper, 
                          borderRadius: RADIUS.md,
                          fontFamily: 'monospace',
                        }}>
                          <Typography sx={{ color: COLORS.warning.main, fontSize: '0.875rem' }}>
                            POST /api/v1/flags/evaluate
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', mt: 0.5 }}>
                            Evaluate flags for user context
                          </Typography>
                        </Box>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        SDK Configuration
                      </Typography>
                      <Stack spacing={2}>
                        <Box sx={{ 
                          p: 2, 
                          background: COLORS.background.paper, 
                          borderRadius: RADIUS.md,
                        }}>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem', mb: 1 }}>
                            JavaScript SDK
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', fontFamily: 'monospace' }}>
                            npm install @platform/feature-flags
                          </Typography>
                        </Box>
                        <Box sx={{ 
                          p: 2, 
                          background: COLORS.background.paper, 
                          borderRadius: RADIUS.md,
                        }}>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem', mb: 1 }}>
                            Python SDK
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', fontFamily: 'monospace' }}>
                            pip install platform-feature-flags
                          </Typography>
                        </Box>
                        <Box sx={{ 
                          p: 2, 
                          background: COLORS.background.paper, 
                          borderRadius: RADIUS.md,
                        }}>
                          <Typography sx={{ color: '#fff', fontSize: '0.875rem', mb: 1 }}>
                            React SDK
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem', fontFamily: 'monospace' }}>
                            npm install @platform/react-feature-flags
                          </Typography>
                        </Box>
                      </Stack>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Flag Details Dialog */}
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
          {selectedFlag && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Flag: {selectedFlag.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Flag Name"
                    defaultValue={selectedFlag.name}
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
                    label="Description"
                    defaultValue={selectedFlag.description}
                    multiline
                    rows={3}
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
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Flag Type</InputLabel>
                    <Select
                      defaultValue={selectedFlag.type}
                      onChange={() => setHasChanges(true)}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="release">Release</MenuItem>
                      <MenuItem value="experiment">Experiment</MenuItem>
                      <MenuItem value="ops">Ops</MenuItem>
                      <MenuItem value="kill-switch">Kill Switch</MenuItem>
                    </Select>
                  </FormControl>

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                    Environments
                  </Typography>
                  <Stack spacing={1}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          defaultChecked={selectedFlag.environments.production}
                          onChange={() => setHasChanges(true)}
                          sx={{ color: COLORS.primary.main }}
                        />
                      }
                      label={<Typography sx={{ color: '#fff' }}>Production</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          defaultChecked={selectedFlag.environments.staging}
                          onChange={() => setHasChanges(true)}
                          sx={{ color: COLORS.primary.main }}
                        />
                      }
                      label={<Typography sx={{ color: '#fff' }}>Staging</Typography>}
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          defaultChecked={selectedFlag.environments.development}
                          onChange={() => setHasChanges(true)}
                          sx={{ color: COLORS.primary.main }}
                        />
                      }
                      label={<Typography sx={{ color: '#fff' }}>Development</Typography>}
                    />
                  </Stack>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setDetailsDialogOpen(false);
                    setSnackbar({ open: true, message: 'Flag updated successfully', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Create Flag Dialog */}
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
            Create New Feature Flag
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Flag Name"
                placeholder="e.g., New Dashboard"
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
                label="Flag Key"
                placeholder="e.g., NEW_DASHBOARD"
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
                label="Description"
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

              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Flag Type</InputLabel>
                <Select
                  defaultValue="release"
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  <MenuItem value="release">Release</MenuItem>
                  <MenuItem value="experiment">Experiment</MenuItem>
                  <MenuItem value="ops">Ops</MenuItem>
                  <MenuItem value="kill-switch">Kill Switch</MenuItem>
                </Select>
              </FormControl>

              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                New flags start disabled in all environments by default.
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
                setSnackbar({ open: true, message: 'Feature flag created', severity: 'success' });
              }}
            >
              Create Flag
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

export default FeatureFlags;