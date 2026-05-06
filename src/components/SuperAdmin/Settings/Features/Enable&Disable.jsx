/**
 * ============================================================
 * 🎛️ FEATURE TOGGLE - SUPER ADMIN FEATURE MANAGEMENT
 * ============================================================
 * Comprehensive feature management system with:
 * - Platform-wide feature controls
 * - Role-based feature access
 * - Real-time enable/disable
 * - Feature dependencies
 * - Rollout scheduling
 * - Usage analytics
 * - Impact assessment
 * - Rollback capabilities
 * - User group targeting
 * - Feature documentation
 * - Audit logging
 * - Bulk operations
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
  InputAdornment, LinearProgress, Collapse,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ToggleOn, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Flag, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  ExpandMore, ExpandLess, People, Business, Person,
  Schedule, History, Notifications, Group, Groups,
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

const FeatureCard = styled(Paper)(({ enabled }) => ({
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

// Mock Features Data
const FEATURES = [
  {
    id: 'ai-interviews',
    name: 'AI-Powered Interviews',
    description: 'Enable AI-driven interview assessments with real-time scoring',
    category: 'Core Features',
    enabled: true,
    users: 2891,
    usage: 87.3,
    lastModified: '2024-12-28 14:30',
    dependencies: ['video-interviews', 'ai-scoring'],
    impact: 'high',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['all'],
  },
  {
    id: 'video-interviews',
    name: 'Video Interviews',
    description: 'Conduct video-based interviews with recording capabilities',
    category: 'Core Features',
    enabled: true,
    users: 2654,
    usage: 91.8,
    lastModified: '2024-12-28 14:25',
    dependencies: [],
    impact: 'high',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['all'],
  },
  {
    id: 'candidate-portal',
    name: 'Candidate Portal',
    description: 'Self-service portal for candidates to manage applications',
    category: 'Core Features',
    enabled: true,
    users: 3456,
    usage: 95.2,
    lastModified: '2024-12-28 14:20',
    dependencies: [],
    impact: 'high',
    canDisable: false,
    rolloutPercentage: 100,
    targetGroups: ['all'],
  },
  {
    id: 'analytics-dashboard',
    name: 'Analytics Dashboard',
    description: 'Advanced analytics and reporting for hiring insights',
    category: 'Analytics',
    enabled: true,
    users: 1234,
    usage: 68.4,
    lastModified: '2024-12-27 16:45',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['employers', 'admins'],
  },
  {
    id: 'advanced-search',
    name: 'Advanced Search',
    description: 'AI-powered candidate search with intelligent filters',
    category: 'Search & Discovery',
    enabled: true,
    users: 1876,
    usage: 73.6,
    lastModified: '2024-12-27 15:30',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['employers', 'recruiters'],
  },
  {
    id: 'skill-assessments',
    name: 'Skill Assessments',
    description: 'Technical and behavioral skill testing platform',
    category: 'Assessment',
    enabled: true,
    users: 2123,
    usage: 82.1,
    lastModified: '2024-12-27 14:15',
    dependencies: ['ai-scoring'],
    impact: 'high',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['all'],
  },
  {
    id: 'team-collaboration',
    name: 'Team Collaboration',
    description: 'Collaborative hiring with team feedback and notes',
    category: 'Collaboration',
    enabled: true,
    users: 1567,
    usage: 64.3,
    lastModified: '2024-12-26 11:20',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['employers', 'admins'],
  },
  {
    id: 'mobile-app',
    name: 'Mobile Application',
    description: 'Native mobile apps for iOS and Android',
    category: 'Mobile',
    enabled: true,
    users: 1891,
    usage: 58.7,
    lastModified: '2024-12-26 10:00',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['all'],
  },
  {
    id: 'sso-login',
    name: 'Single Sign-On',
    description: 'Enterprise SSO integration for seamless authentication',
    category: 'Security',
    enabled: true,
    users: 892,
    usage: 78.9,
    lastModified: '2024-12-25 16:30',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['enterprise'],
  },
  {
    id: 'api-access',
    name: 'API Access',
    description: 'RESTful API for third-party integrations',
    category: 'Integration',
    enabled: true,
    users: 456,
    usage: 45.2,
    lastModified: '2024-12-25 14:00',
    dependencies: [],
    impact: 'low',
    canDisable: true,
    rolloutPercentage: 100,
    targetGroups: ['enterprise', 'developers'],
  },
  {
    id: 'background-checks',
    name: 'Background Checks',
    description: 'Integrated background verification services',
    category: 'Verification',
    enabled: false,
    users: 0,
    usage: 0,
    lastModified: '2024-12-20 10:00',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 0,
    targetGroups: [],
  },
  {
    id: 'ai-resume-parser',
    name: 'AI Resume Parser',
    description: 'Automatic resume parsing and data extraction',
    category: 'AI Features',
    enabled: false,
    users: 0,
    usage: 0,
    lastModified: '2024-12-18 15:30',
    dependencies: [],
    impact: 'medium',
    canDisable: true,
    rolloutPercentage: 0,
    targetGroups: [],
  },
];

const FEATURE_CATEGORIES = [
  { id: 'all', name: 'All Features', count: 12 },
  { id: 'Core Features', name: 'Core Features', count: 3 },
  { id: 'Analytics', name: 'Analytics', count: 1 },
  { id: 'Assessment', name: 'Assessment', count: 1 },
  { id: 'Collaboration', name: 'Collaboration', count: 1 },
  { id: 'Security', name: 'Security', count: 1 },
  { id: 'Integration', name: 'Integration', count: 1 },
  { id: 'Mobile', name: 'Mobile', count: 1 },
  { id: 'AI Features', name: 'AI Features', count: 1 },
  { id: 'Verification', name: 'Verification', count: 1 },
  { id: 'Search & Discovery', name: 'Search & Discovery', count: 1 },
];

const CHANGE_HISTORY = [
  {
    timestamp: '2024-12-28 14:30:15',
    user: 'Admin User',
    feature: 'AI-Powered Interviews',
    action: 'Enabled',
    target: 'All Users',
    impact: 'High',
  },
  {
    timestamp: '2024-12-27 16:45:30',
    user: 'Admin User',
    feature: 'Analytics Dashboard',
    action: 'Updated',
    target: 'Employers, Admins',
    impact: 'Medium',
  },
  {
    timestamp: '2024-12-26 11:20:45',
    user: 'System Admin',
    feature: 'Team Collaboration',
    action: 'Enabled',
    target: 'Enterprise Users',
    impact: 'Medium',
  },
  {
    timestamp: '2024-12-25 16:30:20',
    user: 'Admin User',
    feature: 'Single Sign-On',
    action: 'Enabled',
    target: 'Enterprise Users',
    impact: 'Medium',
  },
  {
    timestamp: '2024-12-20 10:00:05',
    user: 'System Admin',
    feature: 'Background Checks',
    action: 'Disabled',
    target: 'All Users',
    impact: 'Medium',
  },
];

const OVERALL_METRICS = {
  totalFeatures: 12,
  enabledFeatures: 10,
  activeUsers: 18040,
  avgUsage: 72.8,
  changesThisWeek: 5,
  pendingRollouts: 2,
};

// Main Component
const FeatureToggle = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [expandedFeature, setExpandedFeature] = useState(null);
  const [features, setFeatures] = useState(FEATURES);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Feature settings saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleToggleFeature = (featureId) => {
    setFeatures(prev => prev.map(f => 
      f.id === featureId ? { ...f, enabled: !f.enabled } : f
    ));
    setHasChanges(true);
    const feature = features.find(f => f.id === featureId);
    setSnackbar({ 
      open: true, 
      message: `${feature.name} ${!feature.enabled ? 'enabled' : 'disabled'}`, 
      severity: 'success' 
    });
  };

  const handleViewDetails = (feature) => {
    setSelectedFeature(feature);
    setDetailsDialogOpen(true);
  };

  const handleEnableAll = () => {
    setFeatures(prev => prev.map(f => ({ ...f, enabled: true })));
    setHasChanges(true);
    setSnackbar({ open: true, message: 'All features enabled', severity: 'success' });
  };

  const handleDisableAll = () => {
    setFeatures(prev => prev.map(f => f.canDisable ? { ...f, enabled: false } : f));
    setHasChanges(true);
    setSnackbar({ open: true, message: 'All features disabled (except core)', severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting feature configuration...', severity: 'info' });
  };

  const filteredFeatures = useMemo(() => {
    if (selectedCategory === 'all') return features;
    return features.filter(f => f.category === selectedCategory);
  }, [features, selectedCategory]);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <ToggleOn sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Feature Management
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Enable or disable platform features
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />}>
                  Reset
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
                  Enabled Features
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.enabledFeatures}/{OVERALL_METRICS.totalFeatures}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Users
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeUsers.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Usage
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgUsage}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Changes This Week
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.changesThisWeek}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Pending Rollouts
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.pendingRollouts}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Features
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalFeatures}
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
            <Tab label="All Features" />
            <Tab label="By Category" />
            <Tab label="Change History" />
            <Tab label="Bulk Actions" />
          </Tabs>

          {/* All Features Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Platform Features
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <TextField
                      placeholder="Search features..."
                      size="small"
                      sx={{
                        width: 250,
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                      }}
                    />
                  </Stack>
                </Stack>

                {hasChanges && (
                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    <AlertTitle>Unsaved Changes</AlertTitle>
                    You have unsaved feature changes. Click "Save Changes" to apply them.
                  </Alert>
                )}

                <Grid container spacing={2}>
                  {features.map((feature, i) => (
                    <Grid item xs={12} key={feature.id}>
                      <FeatureCard 
                        enabled={feature.enabled}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar 
                              sx={{ 
                                width: 48, 
                                height: 48, 
                                background: feature.enabled ? COLORS.success.bg : COLORS.border.main,
                                color: feature.enabled ? COLORS.success.main : COLORS.text.tertiary,
                              }}
                            >
                              <Flag />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                                {feature.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {feature.description}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                label={feature.category}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                              <Chip
                                label={`Impact: ${feature.impact}`}
                                size="small"
                                sx={{ 
                                  background: feature.impact === 'high' ? COLORS.error.bg : 
                                             feature.impact === 'medium' ? COLORS.warning.bg : COLORS.success.bg,
                                  color: feature.impact === 'high' ? COLORS.error.main : 
                                         feature.impact === 'medium' ? COLORS.warning.main : COLORS.success.main,
                                  textTransform: 'capitalize',
                                }}
                              />
                            </Stack>
                            <Tooltip title={feature.canDisable ? (feature.enabled ? 'Disable' : 'Enable') : 'Cannot be disabled'}>
                              <span>
                                <Switch
                                  checked={feature.enabled}
                                  onChange={() => handleToggleFeature(feature.id)}
                                  disabled={!feature.canDisable}
                                  sx={{
                                    '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                                  }}
                                />
                              </span>
                            </Tooltip>
                            <IconButton 
                              size="small" 
                              onClick={() => setExpandedFeature(expandedFeature === feature.id ? null : feature.id)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              {expandedFeature === feature.id ? <ExpandLess /> : <ExpandMore />}
                            </IconButton>
                          </Stack>

                          {/* Expanded Details */}
                          <Collapse in={expandedFeature === feature.id}>
                            <Divider sx={{ borderColor: COLORS.border.main, my: 2 }} />
                            <Grid container spacing={3}>
                              <Grid item xs={12} md={4}>
                                <Stack spacing={1}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Active Users
                                  </Typography>
                                  <Stack direction="row" spacing={0.5} alignItems="center">
                                    <People sx={{ color: COLORS.primary.main, fontSize: 18 }} />
                                    <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                      {feature.users.toLocaleString()}
                                    </Typography>
                                  </Stack>
                                </Stack>
                              </Grid>
                              <Grid item xs={12} md={4}>
                                <Stack spacing={1}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Usage Rate
                                  </Typography>
                                  <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                    {feature.usage}%
                                  </Typography>
                                  <LinearProgress
                                    variant="determinate"
                                    value={feature.usage}
                                    sx={{
                                      height: 6,
                                      borderRadius: RADIUS.xs,
                                      background: COLORS.background.paper,
                                      '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                                    }}
                                  />
                                </Stack>
                              </Grid>
                              <Grid item xs={12} md={4}>
                                <Stack spacing={1}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Rollout
                                  </Typography>
                                  <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                    {feature.rolloutPercentage}%
                                  </Typography>
                                  <LinearProgress
                                    variant="determinate"
                                    value={feature.rolloutPercentage}
                                    sx={{
                                      height: 6,
                                      borderRadius: RADIUS.xs,
                                      background: COLORS.background.paper,
                                      '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                                    }}
                                  />
                                </Stack>
                              </Grid>
                              {feature.dependencies.length > 0 && (
                                <Grid item xs={12}>
                                  <Stack spacing={1}>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                      Dependencies
                                    </Typography>
                                    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                                      {feature.dependencies.map((dep, idx) => (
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
                              <Grid item xs={12}>
                                <Stack direction="row" spacing={2}>
                                  <Button
                                    variant="outlined"
                                    size="small"
                                    startIcon={<Visibility />}
                                    onClick={() => handleViewDetails(feature)}
                                    sx={{
                                      color: COLORS.primary.main,
                                      borderColor: COLORS.primary.main,
                                      '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                                    }}
                                  >
                                    View Details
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
                                    View History
                                  </Button>
                                </Stack>
                              </Grid>
                            </Grid>
                          </Collapse>
                        </Stack>
                      </FeatureCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* By Category Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Features by Category
                </Typography>

                <Grid container spacing={2}>
                  {FEATURE_CATEGORIES.map((category, i) => (
                    <Grid item xs={6} md={3} key={category.id}>
                      <CategoryCard
                        onClick={() => setSelectedCategory(category.id)}
                        sx={{
                          cursor: 'pointer',
                          borderColor: selectedCategory === category.id ? COLORS.primary.main : COLORS.border.main,
                          animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                        }}
                      >
                        <Stack spacing={1} alignItems="center">
                          <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg }}>
                            <Flag sx={{ color: COLORS.primary.main }} />
                          </Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 700, textAlign: 'center' }}>
                            {category.name}
                          </Typography>
                          <Chip
                            label={`${category.count} features`}
                            size="small"
                            sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                          />
                        </Stack>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  {selectedCategory === 'all' ? 'All Features' : selectedCategory}
                </Typography>

                <Grid container spacing={2}>
                  {filteredFeatures.map((feature, i) => (
                    <Grid item xs={12} md={6} key={feature.id}>
                      <FeatureCard 
                        enabled={feature.enabled}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Flag sx={{ color: feature.enabled ? COLORS.success.main : COLORS.text.tertiary }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {feature.name}
                            </Typography>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {feature.users.toLocaleString()} users • {feature.usage}% usage
                            </Typography>
                          </Box>
                          <Switch
                            checked={feature.enabled}
                            onChange={() => handleToggleFeature(feature.id)}
                            disabled={!feature.canDisable}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                            }}
                          />
                        </Stack>
                      </FeatureCard>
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
                    Recent Changes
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
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>User</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feature</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Target</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Impact</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {CHANGE_HISTORY.map((change, i) => (
                        <TableRow 
                          key={i}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {change.timestamp}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Person sx={{ color: COLORS.primary.main, fontSize: 18 }} />
                              <Typography sx={{ color: '#fff' }}>
                                {change.user}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {change.feature}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={change.action}
                              size="small"
                              sx={{
                                background: change.action === 'Enabled' ? COLORS.success.bg : 
                                           change.action === 'Disabled' ? COLORS.error.bg : COLORS.info.bg,
                                color: change.action === 'Enabled' ? COLORS.success.main : 
                                       change.action === 'Disabled' ? COLORS.error.main : COLORS.info.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {change.target}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={change.impact}
                              size="small"
                              sx={{
                                background: change.impact === 'High' ? COLORS.error.bg : 
                                           change.impact === 'Medium' ? COLORS.warning.bg : COLORS.success.bg,
                                color: change.impact === 'High' ? COLORS.error.main : 
                                       change.impact === 'Medium' ? COLORS.warning.main : COLORS.success.main,
                                textTransform: 'capitalize',
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Bulk Actions Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Bulk Operations
                </Typography>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Use with Caution</AlertTitle>
                  Bulk actions affect multiple features simultaneously. Review carefully before applying.
                </Alert>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Enable All Features
                      </Typography>
                      <Typography sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                        Enable all platform features for all users. This will activate {features.filter(f => !f.enabled).length} disabled features.
                      </Typography>
                      <PrimaryButton fullWidth onClick={handleEnableAll}>
                        Enable All
                      </PrimaryButton>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Disable Non-Essential Features
                      </Typography>
                      <Typography sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                        Disable all non-core features. Core features that cannot be disabled will remain active.
                      </Typography>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={handleDisableAll}
                        sx={{
                          color: COLORS.error.main,
                          borderColor: COLORS.error.main,
                          '&:hover': { borderColor: COLORS.error.main, background: COLORS.error.bg },
                        }}
                      >
                        Disable All Non-Essential
                      </Button>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Feature Details Dialog */}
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
          {selectedFeature && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                {selectedFeature.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, mb: 1 }}>
                      Description
                    </Typography>
                    <Typography sx={{ color: '#fff' }}>
                      {selectedFeature.description}
                    </Typography>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Category
                        </Typography>
                        <Chip
                          label={selectedFeature.category}
                          sx={{ background: COLORS.info.bg, color: COLORS.info.main, width: 'fit-content' }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Status
                        </Typography>
                        <Chip
                          icon={selectedFeature.enabled ? <CheckCircle /> : <Cancel />}
                          label={selectedFeature.enabled ? 'Enabled' : 'Disabled'}
                          sx={{
                            background: selectedFeature.enabled ? COLORS.success.bg : COLORS.error.bg,
                            color: selectedFeature.enabled ? COLORS.success.main : COLORS.error.main,
                            width: 'fit-content',
                          }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Active Users
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedFeature.users.toLocaleString()}
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Usage Rate
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedFeature.usage}%
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>

                  {selectedFeature.targetGroups.length > 0 && (
                    <Box>
                      <Typography sx={{ color: COLORS.text.tertiary, mb: 1 }}>
                        Target Groups
                      </Typography>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                        {selectedFeature.targetGroups.map((group, idx) => (
                          <Chip
                            key={idx}
                            icon={<Groups />}
                            label={group}
                            size="small"
                            sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main, textTransform: 'capitalize' }}
                          />
                        ))}
                      </Stack>
                    </Box>
                  )}

                  {selectedFeature.dependencies.length > 0 && (
                    <Box>
                      <Typography sx={{ color: COLORS.text.tertiary, mb: 1 }}>
                        Dependencies
                      </Typography>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                        {selectedFeature.dependencies.map((dep, idx) => (
                          <Chip
                            key={idx}
                            label={dep}
                            size="small"
                            sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                          />
                        ))}
                      </Stack>
                    </Box>
                  )}
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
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

export default FeatureToggle;