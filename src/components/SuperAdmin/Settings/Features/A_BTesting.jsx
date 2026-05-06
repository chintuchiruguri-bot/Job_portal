/**
 * ============================================================
 * 🧪 A/B TESTING - SUPER ADMIN FEATURE MANAGEMENT
 * ============================================================
 * Comprehensive A/B testing management system with:
 * - Experiment creation & management
 * - Multi-variant testing (A/B/n)
 * - Statistical significance analysis
 * - Conversion tracking & metrics
 * - Sample size calculations
 * - Winner declaration
 * - User segmentation & targeting
 * - Real-time results monitoring
 * - Confidence intervals
 * - Experiment lifecycle management
 * - Rollout automation
 * - Performance analytics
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
  Science, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Flag, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  EmojiEvents, PlayArrow, Stop, Pause, Schedule,
  Group, Groups, Timeline, Analytics, Functions,
  CompareArrows, Equalizer, TrendingFlat,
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

const ExperimentCard = styled(Paper)(({ status }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${status === 'running' ? COLORS.success.main : status === 'completed' ? COLORS.info.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 32px ${alpha(COLORS.primary.main, 0.3)}`,
  },
}));

const VariantCard = styled(Paper)(({ winner }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${winner ? COLORS.warning.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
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

// Mock A/B Testing Data
const AB_TESTS = [
  {
    id: 'exp-1',
    name: 'New Dashboard Layout',
    description: 'Testing redesigned dashboard vs current layout',
    status: 'running',
    startDate: '2024-12-20',
    endDate: '2025-01-10',
    duration: 21,
    daysRemaining: 5,
    participants: 12456,
    targetSampleSize: 15000,
    confidence: 95,
    significance: 98.7,
    variants: [
      {
        id: 'control',
        name: 'Control (Current)',
        traffic: 50,
        users: 6234,
        conversions: 2867,
        conversionRate: 46.0,
        improvement: 0,
        winner: false,
      },
      {
        id: 'variant-a',
        name: 'Variant A (New Design)',
        traffic: 50,
        users: 6222,
        conversions: 3156,
        conversionRate: 50.7,
        improvement: 10.2,
        winner: true,
      },
    ],
    metric: 'User Engagement',
    hypothesis: 'New dashboard design will increase user engagement by 15%',
    tags: ['UI/UX', 'High-Priority'],
  },
  {
    id: 'exp-2',
    name: 'Interview Scheduling Flow',
    description: 'Simplified vs detailed scheduling flow',
    status: 'running',
    startDate: '2024-12-15',
    endDate: '2025-01-05',
    duration: 21,
    daysRemaining: 0,
    participants: 8934,
    targetSampleSize: 10000,
    confidence: 95,
    significance: 92.3,
    variants: [
      {
        id: 'control',
        name: 'Control (Detailed)',
        traffic: 50,
        users: 4467,
        conversions: 3203,
        conversionRate: 71.7,
        improvement: 0,
        winner: false,
      },
      {
        id: 'variant-a',
        name: 'Variant A (Simplified)',
        traffic: 50,
        users: 4467,
        conversions: 3471,
        conversionRate: 77.7,
        improvement: 8.4,
        winner: true,
      },
    ],
    metric: 'Booking Completion',
    hypothesis: 'Simplified flow will increase booking completion by 10%',
    tags: ['Conversion', 'Critical'],
  },
  {
    id: 'exp-3',
    name: 'AI Recommendations Display',
    description: 'Testing different layouts for AI job recommendations',
    status: 'running',
    startDate: '2024-12-22',
    endDate: '2025-01-12',
    duration: 21,
    daysRemaining: 7,
    participants: 5678,
    targetSampleSize: 12000,
    confidence: 95,
    significance: 67.8,
    variants: [
      {
        id: 'control',
        name: 'Control (List View)',
        traffic: 33,
        users: 1893,
        conversions: 756,
        conversionRate: 39.9,
        improvement: 0,
        winner: false,
      },
      {
        id: 'variant-a',
        name: 'Variant A (Card View)',
        traffic: 33,
        users: 1892,
        conversions: 794,
        conversionRate: 42.0,
        improvement: 5.3,
        winner: false,
      },
      {
        id: 'variant-b',
        name: 'Variant B (Mixed View)',
        traffic: 34,
        users: 1893,
        conversions: 813,
        conversionRate: 43.0,
        improvement: 7.8,
        winner: true,
      },
    ],
    metric: 'Click-through Rate',
    hypothesis: 'Card view will increase CTR by 12%',
    tags: ['AI Features', 'Medium-Priority'],
  },
  {
    id: 'exp-4',
    name: 'Onboarding Tutorial',
    description: 'Interactive vs video-based onboarding',
    status: 'completed',
    startDate: '2024-11-15',
    endDate: '2024-12-15',
    duration: 30,
    daysRemaining: 0,
    participants: 15234,
    targetSampleSize: 15000,
    confidence: 95,
    significance: 99.2,
    variants: [
      {
        id: 'control',
        name: 'Control (Video)',
        traffic: 50,
        users: 7617,
        conversions: 5334,
        conversionRate: 70.0,
        improvement: 0,
        winner: false,
      },
      {
        id: 'variant-a',
        name: 'Variant A (Interactive)',
        traffic: 50,
        users: 7617,
        conversions: 6103,
        conversionRate: 80.1,
        improvement: 14.4,
        winner: true,
      },
    ],
    metric: 'Onboarding Completion',
    hypothesis: 'Interactive tutorial will improve completion by 20%',
    tags: ['Onboarding', 'Completed'],
  },
  {
    id: 'exp-5',
    name: 'Pricing Page CTA',
    description: 'Testing different call-to-action button text',
    status: 'draft',
    startDate: '2025-01-10',
    endDate: '2025-01-31',
    duration: 21,
    daysRemaining: 0,
    participants: 0,
    targetSampleSize: 8000,
    confidence: 95,
    significance: 0,
    variants: [
      {
        id: 'control',
        name: 'Control ("Sign Up")',
        traffic: 50,
        users: 0,
        conversions: 0,
        conversionRate: 0,
        improvement: 0,
        winner: false,
      },
      {
        id: 'variant-a',
        name: 'Variant A ("Get Started")',
        traffic: 50,
        users: 0,
        conversions: 0,
        conversionRate: 0,
        improvement: 0,
        winner: false,
      },
    ],
    metric: 'Sign-up Rate',
    hypothesis: '"Get Started" will increase sign-ups by 8%',
    tags: ['Marketing', 'Scheduled'],
  },
];

const TEST_RESULTS = [
  {
    id: 'res-1',
    experiment: 'New Dashboard Layout',
    winner: 'Variant A (New Design)',
    improvement: 10.2,
    significance: 98.7,
    completedDate: '2025-01-05',
    status: 'rolled-out',
  },
  {
    id: 'res-2',
    experiment: 'Onboarding Tutorial',
    winner: 'Variant A (Interactive)',
    improvement: 14.4,
    significance: 99.2,
    completedDate: '2024-12-15',
    status: 'rolled-out',
  },
  {
    id: 'res-3',
    experiment: 'Mobile App Navigation',
    winner: 'Variant B (Bottom Nav)',
    improvement: 18.7,
    significance: 97.8,
    completedDate: '2024-12-10',
    status: 'rolled-out',
  },
  {
    id: 'res-4',
    experiment: 'Email Template Design',
    winner: 'Control',
    improvement: 0,
    significance: 45.2,
    completedDate: '2024-12-05',
    status: 'no-winner',
  },
];

const OVERALL_METRICS = {
  activeExperiments: 3,
  completedExperiments: 1,
  draftExperiments: 1,
  totalParticipants: 27068,
  avgImprovement: 11.0,
  avgSignificance: 86.3,
};

// Main Component
const ABTesting = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedExperiment, setSelectedExperiment] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [winnerDialogOpen, setWinnerDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'A/B test configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleViewDetails = (experiment) => {
    setSelectedExperiment(experiment);
    setDetailsDialogOpen(true);
  };

  const handleDeclareWinner = (experiment) => {
    setSelectedExperiment(experiment);
    setWinnerDialogOpen(true);
  };

  const handleStopExperiment = (experiment) => {
    setSnackbar({ open: true, message: `Experiment "${experiment.name}" stopped`, severity: 'success' });
  };

  const handleStartExperiment = (experiment) => {
    setSnackbar({ open: true, message: `Experiment "${experiment.name}" started`, severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting experiment results...', severity: 'info' });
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
                  <Science sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    A/B Testing
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage experiments and data-driven decisions
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                  Export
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
                  Active Tests
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeExperiments}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Participants
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalParticipants.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Completed
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.completedExperiments}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Improvement
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.avgImprovement}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Significance
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgSignificance}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  In Draft
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.draftExperiments}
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
            <Tab label="Active Experiments" />
            <Tab label="Results" />
            <Tab label="Analytics" />
            <Tab label="Best Practices" />
          </Tabs>

          {/* Active Experiments Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Running Experiments
                  </Typography>
                  <PrimaryButton startIcon={<Add />} onClick={() => setCreateDialogOpen(true)}>
                    New Experiment
                  </PrimaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Statistical Significance</AlertTitle>
                  Experiments reach statistical significance at 95% confidence. Monitor significance levels before declaring winners.
                </Alert>

                <Grid container spacing={3}>
                  {AB_TESTS.map((experiment, i) => (
                    <Grid item xs={12} key={experiment.id}>
                      <ExperimentCard 
                        status={experiment.status}
                        onClick={() => handleViewDetails(experiment)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg }}>
                              <Science sx={{ color: COLORS.primary.main, fontSize: 28 }} />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {experiment.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {experiment.description}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                icon={experiment.status === 'running' ? <PlayArrow /> : experiment.status === 'completed' ? <CheckCircle /> : <Schedule />}
                                label={experiment.status}
                                sx={{
                                  background: experiment.status === 'running' ? COLORS.success.bg : 
                                             experiment.status === 'completed' ? COLORS.info.bg : COLORS.warning.bg,
                                  color: experiment.status === 'running' ? COLORS.success.main : 
                                         experiment.status === 'completed' ? COLORS.info.main : COLORS.warning.main,
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                              <Stack direction="row" spacing={0.5}>
                                {experiment.tags.map((tag, idx) => (
                                  <Chip
                                    key={idx}
                                    label={tag}
                                    size="small"
                                    sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                                  />
                                ))}
                              </Stack>
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Progress */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Sample Size Progress
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {experiment.participants.toLocaleString()} / {experiment.targetSampleSize.toLocaleString()}
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(experiment.participants / experiment.targetSampleSize) * 100}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                              }}
                            />
                          </Box>

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6} md={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Statistical Significance
                                </Typography>
                                <Typography sx={{ 
                                  color: experiment.significance >= 95 ? COLORS.success.main : 
                                         experiment.significance >= 80 ? COLORS.warning.main : COLORS.error.main,
                                  fontWeight: 700,
                                  fontSize: '1.1rem',
                                }}>
                                  {experiment.significance}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6} md={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Duration
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {experiment.duration} days
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6} md={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Days Remaining
                                </Typography>
                                <Typography sx={{ color: experiment.daysRemaining > 0 ? COLORS.info.main : COLORS.success.main, fontWeight: 700 }}>
                                  {experiment.daysRemaining > 0 ? experiment.daysRemaining : 'Ready'}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6} md={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Primary Metric
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                                  {experiment.metric}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Variants */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 2 }}>
                              Variants Performance
                            </Typography>
                            <Grid container spacing={2}>
                              {experiment.variants.map((variant, idx) => (
                                <Grid item xs={12} md={experiment.variants.length === 2 ? 6 : 4} key={variant.id}>
                                  <VariantCard winner={variant.winner}>
                                    <Stack spacing={1.5}>
                                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                          {variant.name}
                                        </Typography>
                                        {variant.winner && (
                                          <Chip
                                            icon={<EmojiEvents />}
                                            label="Winner"
                                            size="small"
                                            sx={{ 
                                              background: COLORS.warning.bg, 
                                              color: COLORS.warning.main,
                                              fontWeight: 700,
                                            }}
                                          />
                                        )}
                                      </Stack>
                                      <Grid container spacing={1}>
                                        <Grid item xs={6}>
                                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                            Users
                                          </Typography>
                                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                            {variant.users.toLocaleString()}
                                          </Typography>
                                        </Grid>
                                        <Grid item xs={6}>
                                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                            Conversions
                                          </Typography>
                                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                            {variant.conversions.toLocaleString()}
                                          </Typography>
                                        </Grid>
                                        <Grid item xs={6}>
                                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                            Conversion Rate
                                          </Typography>
                                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                            {variant.conversionRate}%
                                          </Typography>
                                        </Grid>
                                        <Grid item xs={6}>
                                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                            Improvement
                                          </Typography>
                                          <Stack direction="row" spacing={0.5} alignItems="center">
                                            <Typography sx={{ 
                                              color: variant.improvement > 0 ? COLORS.success.main : 
                                                     variant.improvement < 0 ? COLORS.error.main : COLORS.text.tertiary,
                                              fontWeight: 700,
                                            }}>
                                              {variant.improvement > 0 ? '+' : ''}{variant.improvement}%
                                            </Typography>
                                            {variant.improvement > 0 && <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />}
                                            {variant.improvement < 0 && <TrendingDown sx={{ color: COLORS.error.main, fontSize: 16 }} />}
                                            {variant.improvement === 0 && <TrendingFlat sx={{ color: COLORS.text.tertiary, fontSize: 16 }} />}
                                          </Stack>
                                        </Grid>
                                      </Grid>
                                    </Stack>
                                  </VariantCard>
                                </Grid>
                              ))}
                            </Grid>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            {experiment.status === 'running' && (
                              <>
                                {experiment.significance >= 95 && (
                                  <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<EmojiEvents />}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeclareWinner(experiment);
                                    }}
                                    sx={{
                                      color: COLORS.warning.main,
                                      borderColor: COLORS.warning.main,
                                      '&:hover': { borderColor: COLORS.warning.main, background: COLORS.warning.bg },
                                    }}
                                  >
                                    Declare Winner
                                  </Button>
                                )}
                                <Button
                                  fullWidth
                                  variant="outlined"
                                  startIcon={<Stop />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStopExperiment(experiment);
                                  }}
                                  sx={{
                                    color: COLORS.error.main,
                                    borderColor: COLORS.error.main,
                                    '&:hover': { borderColor: COLORS.error.main, background: COLORS.error.bg },
                                  }}
                                >
                                  Stop Test
                                </Button>
                              </>
                            )}
                            {experiment.status === 'draft' && (
                              <Button
                                fullWidth
                                variant="outlined"
                                startIcon={<PlayArrow />}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleStartExperiment(experiment);
                                }}
                                sx={{
                                  color: COLORS.success.main,
                                  borderColor: COLORS.success.main,
                                  '&:hover': { borderColor: COLORS.success.main, background: COLORS.success.bg },
                                }}
                              >
                                Start Experiment
                              </Button>
                            )}
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Analytics />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewDetails(experiment);
                              }}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              View Details
                            </Button>
                          </Stack>
                        </Stack>
                      </ExperimentCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Results Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Experiment Results
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Results
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Experiment</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Winner</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Improvement</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Significance</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Completed</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {TEST_RESULTS.map((result, i) => (
                        <TableRow 
                          key={result.id}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {result.experiment}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              {result.winner !== 'Control' && <EmojiEvents sx={{ color: COLORS.warning.main, fontSize: 18 }} />}
                              <Typography sx={{ color: '#fff' }}>
                                {result.winner}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Typography sx={{ 
                                color: result.improvement > 0 ? COLORS.success.main : COLORS.text.tertiary,
                                fontWeight: 700,
                              }}>
                                {result.improvement > 0 ? '+' : ''}{result.improvement}%
                              </Typography>
                              {result.improvement > 0 && <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />}
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ 
                              color: result.significance >= 95 ? COLORS.success.main : 
                                     result.significance >= 80 ? COLORS.warning.main : COLORS.error.main,
                              fontWeight: 700,
                            }}>
                              {result.significance}%
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {result.completedDate}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={result.status.replace('-', ' ')}
                              size="small"
                              sx={{
                                background: result.status === 'rolled-out' ? COLORS.success.bg : COLORS.warning.bg,
                                color: result.status === 'rolled-out' ? COLORS.success.main : COLORS.warning.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Tooltip title="View Details">
                              <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                <Visibility sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Analytics Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  A/B Testing Analytics
                </Typography>

                <Grid container spacing={3}>
                  {/* Success Rate */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Experiment Success Rate
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              Successful (Winner Found)
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              75%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={75}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                            }}
                          />
                        </Box>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              Inconclusive
                            </Typography>
                            <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                              25%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={25}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.warning.main },
                            }}
                          />
                        </Box>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Average Improvements */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Average Improvements by Category
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              UI/UX Changes
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              +12.3%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={82}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                            }}
                          />
                        </Box>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              Conversion Flow
                            </Typography>
                            <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                              +8.7%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={58}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                            }}
                          />
                        </Box>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              Messaging/Copy
                            </Typography>
                            <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                              +6.2%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={41}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                            }}
                          />
                        </Box>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Statistical Power */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Statistical Power Distribution
                      </Typography>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            High Confidence (&gt;95%)
                          </Typography>
                          <Chip
                            label="60%"
                            sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                          />
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Medium Confidence (80-95%)
                          </Typography>
                          <Chip
                            label="30%"
                            sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontWeight: 700 }}
                          />
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Low Confidence (&lt;80%)
                          </Typography>
                          <Chip
                            label="10%"
                            sx={{ background: COLORS.error.bg, color: COLORS.error.main, fontWeight: 700 }}
                          />
                        </Stack>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Testing Velocity */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Testing Velocity (Last 90 Days)
                      </Typography>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Experiments Started
                          </Typography>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.5rem' }}>
                            12
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Experiments Completed
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                            8
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: COLORS.text.tertiary }}>
                            Avg Duration
                          </Typography>
                          <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.5rem' }}>
                            24 days
                          </Typography>
                        </Stack>
                      </Stack>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Best Practices Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  A/B Testing Best Practices
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ background: COLORS.success.bg }}>
                            <CheckCircle sx={{ color: COLORS.success.main }} />
                          </Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            Do's
                          </Typography>
                        </Stack>
                        <List>
                          <ListItem>
                            <ListItemText
                              primary="Test one variable at a time"
                              secondary="Isolate changes to understand what drives results"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                          <ListItem>
                            <ListItemText
                              primary="Run tests for sufficient duration"
                              secondary="Account for day-of-week and time-of-day variations"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                          <ListItem>
                            <ListItemText
                              primary="Wait for statistical significance"
                              secondary="Aim for 95% confidence before declaring winners"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                          <ListItem>
                            <ListItemText
                              primary="Document hypotheses clearly"
                              secondary="Define success metrics and expected outcomes upfront"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                        </List>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ background: COLORS.error.bg }}>
                            <Warning sx={{ color: COLORS.error.main }} />
                          </Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            Don'ts
                          </Typography>
                        </Stack>
                        <List>
                          <ListItem>
                            <ListItemText
                              primary="Don't stop tests early"
                              secondary="Early stopping can lead to false positives"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                          <ListItem>
                            <ListItemText
                              primary="Don't test without proper sample size"
                              secondary="Calculate required sample size before starting"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                          <ListItem>
                            <ListItemText
                              primary="Don't ignore external factors"
                              secondary="Consider seasonality, marketing campaigns, etc."
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                          <ListItem>
                            <ListItemText
                              primary="Don't make changes during tests"
                              secondary="Keep all other variables constant"
                              primaryTypographyProps={{ color: '#fff' }}
                              secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                            />
                          </ListItem>
                        </List>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Sample Size Calculator
                      </Typography>
                      <Typography sx={{ color: COLORS.text.tertiary, mb: 3 }}>
                        Calculate the minimum sample size needed for your A/B test
                      </Typography>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={3}>
                          <TextField
                            label="Baseline Conversion Rate"
                            type="number"
                            defaultValue={10}
                            fullWidth
                            InputProps={{
                              endAdornment: <InputAdornment position="end">%</InputAdornment>,
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                color: '#fff',
                                '& fieldset': { borderColor: COLORS.border.main },
                              },
                              '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <TextField
                            label="Minimum Detectable Effect"
                            type="number"
                            defaultValue={20}
                            fullWidth
                            InputProps={{
                              endAdornment: <InputAdornment position="end">%</InputAdornment>,
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                color: '#fff',
                                '& fieldset': { borderColor: COLORS.border.main },
                              },
                              '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <FormControl fullWidth>
                            <InputLabel sx={{ color: COLORS.text.tertiary }}>Confidence Level</InputLabel>
                            <Select
                              defaultValue={95}
                              sx={{
                                color: '#fff',
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                                '& .MuiSvgIcon-root': { color: '#fff' },
                              }}
                            >
                              <MenuItem value={90}>90%</MenuItem>
                              <MenuItem value={95}>95%</MenuItem>
                              <MenuItem value={99}>99%</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <FormControl fullWidth>
                            <InputLabel sx={{ color: COLORS.text.tertiary }}>Statistical Power</InputLabel>
                            <Select
                              defaultValue={80}
                              sx={{
                                color: '#fff',
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                                '& .MuiSvgIcon-root': { color: '#fff' },
                              }}
                            >
                              <MenuItem value={80}>80%</MenuItem>
                              <MenuItem value={90}>90%</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                          <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                            <AlertTitle>Recommended Sample Size</AlertTitle>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                              ~8,500 users per variant
                            </Typography>
                            <Typography sx={{ color: COLORS.text.tertiary, mt: 1 }}>
                              Run your test for approximately 2-3 weeks to gather sufficient data
                            </Typography>
                          </Alert>
                        </Grid>
                      </Grid>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Experiment Details Dialog */}
        <Dialog
          open={detailsDialogOpen}
          onClose={() => setDetailsDialogOpen(false)}
          maxWidth="lg"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          {selectedExperiment && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                {selectedExperiment.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, mb: 1 }}>
                      Hypothesis
                    </Typography>
                    <Typography sx={{ color: '#fff' }}>
                      {selectedExperiment.hypothesis}
                    </Typography>
                  </Box>

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Status
                        </Typography>
                        <Chip
                          label={selectedExperiment.status}
                          sx={{
                            background: selectedExperiment.status === 'running' ? COLORS.success.bg : COLORS.info.bg,
                            color: selectedExperiment.status === 'running' ? COLORS.success.main : COLORS.info.main,
                            textTransform: 'capitalize',
                            width: 'fit-content',
                          }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Primary Metric
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedExperiment.metric}
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Participants
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedExperiment.participants.toLocaleString()}
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Statistical Significance
                        </Typography>
                        <Typography sx={{ 
                          color: selectedExperiment.significance >= 95 ? COLORS.success.main : COLORS.warning.main,
                          fontWeight: 700,
                        }}>
                          {selectedExperiment.significance}%
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                    Variant Performance
                  </Typography>
                  <Grid container spacing={2}>
                    {selectedExperiment.variants.map((variant) => (
                      <Grid item xs={12} md={selectedExperiment.variants.length === 2 ? 6 : 4} key={variant.id}>
                        <VariantCard winner={variant.winner}>
                          <Stack spacing={2}>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {variant.name}
                            </Typography>
                            <Grid container spacing={1}>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Conversion Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.2rem' }}>
                                  {variant.conversionRate}%
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Improvement
                                </Typography>
                                <Typography sx={{ 
                                  color: variant.improvement > 0 ? COLORS.success.main : COLORS.text.tertiary,
                                  fontWeight: 700,
                                  fontSize: '1.2rem',
                                }}>
                                  {variant.improvement > 0 ? '+' : ''}{variant.improvement}%
                                </Typography>
                              </Grid>
                            </Grid>
                          </Stack>
                        </VariantCard>
                      </Grid>
                    ))}
                  </Grid>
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

        {/* Create Experiment Dialog */}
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
            Create New Experiment
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Experiment Name"
                placeholder="e.g., New Checkout Flow"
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
                label="Hypothesis"
                multiline
                rows={3}
                placeholder="What do you expect to happen?"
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
                label="Primary Metric"
                placeholder="e.g., Conversion Rate"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Start Date"
                    type="date"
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
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Duration"
                    type="number"
                    defaultValue={21}
                    fullWidth
                    InputProps={{
                      endAdornment: <InputAdornment position="end">days</InputAdornment>,
                    }}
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

              <TextField
                label="Target Sample Size"
                type="number"
                defaultValue={10000}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                New experiments start in draft mode. Review settings before launching.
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
                setSnackbar({ open: true, message: 'Experiment created', severity: 'success' });
              }}
            >
              Create Experiment
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* Declare Winner Dialog */}
        <Dialog
          open={winnerDialogOpen}
          onClose={() => setWinnerDialogOpen(false)}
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
          {selectedExperiment && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Declare Winner
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                    <AlertTitle>Statistical Significance Achieved</AlertTitle>
                    This experiment has reached {selectedExperiment.significance}% confidence level.
                  </Alert>

                  <Typography sx={{ color: '#fff' }}>
                    The winning variant will be rolled out to all users. This action cannot be undone.
                  </Typography>

                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, mb: 1 }}>
                      Winner
                    </Typography>
                    <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                      {selectedExperiment.variants.find(v => v.winner)?.name}
                    </Typography>
                  </Box>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setWinnerDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<EmojiEvents />}
                  onClick={() => {
                    setWinnerDialogOpen(false);
                    setSnackbar({ open: true, message: 'Winner declared and rolled out', severity: 'success' });
                  }}
                >
                  Confirm & Rollout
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

export default ABTesting;