/**
 * ============================================================
 * 🧪 BETA FEATURES - SUPER ADMIN FEATURE MANAGEMENT
 * ============================================================
 * Comprehensive beta features management system with:
 * - Beta program management
 * - Early access controls
 * - User enrollment & selection
 * - Feedback collection
 * - Stability metrics
 * - Feature maturity tracking
 * - Graduation criteria
 * - Rollout percentage controls
 * - User group targeting
 * - Performance monitoring
 * - Bug tracking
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
  InputAdornment, LinearProgress, Rating, Slider,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Science, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Flag, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  People, Person, Group, Groups, BugReport, Feedback,
  Stars, ThumbUp, ThumbDown, Comment, Timeline,
  Publish, Schedule, PersonAdd, RemoveCircle,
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

const BetaCard = styled(Paper)(({ status }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${status === 'active' ? COLORS.warning.main : status === 'graduating' ? COLORS.success.main : COLORS.border.main}`,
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

// Mock Beta Features Data
const BETA_FEATURES = [
  {
    id: 'ai-interview-v2',
    name: 'AI Interview 2.0',
    description: 'Next-generation AI interview system with enhanced natural language processing',
    status: 'active',
    maturity: 75,
    enrolledUsers: 234,
    targetUsers: 500,
    startDate: '2024-11-15',
    feedback: { positive: 187, negative: 47, average: 4.2 },
    bugs: { critical: 2, high: 5, medium: 12, low: 23 },
    stability: 94.5,
    performance: 89.2,
    adoption: 46.8,
    graduationCriteria: {
      minMaturity: 90,
      minStability: 95,
      minUsers: 500,
      minFeedback: 4.0,
    },
  },
  {
    id: 'smart-matching',
    name: 'Smart Candidate Matching',
    description: 'AI-powered candidate-job matching with skill analysis',
    status: 'active',
    maturity: 82,
    enrolledUsers: 456,
    targetUsers: 600,
    startDate: '2024-10-01',
    feedback: { positive: 398, negative: 58, average: 4.5 },
    bugs: { critical: 0, high: 3, medium: 8, low: 15 },
    stability: 97.2,
    performance: 92.8,
    adoption: 76.0,
    graduationCriteria: {
      minMaturity: 90,
      minStability: 95,
      minUsers: 600,
      minFeedback: 4.0,
    },
  },
  {
    id: 'video-analytics',
    name: 'Video Interview Analytics',
    description: 'Advanced video analysis with emotion detection and engagement metrics',
    status: 'active',
    maturity: 68,
    enrolledUsers: 167,
    targetUsers: 400,
    startDate: '2024-12-01',
    feedback: { positive: 124, negative: 43, average: 3.9 },
    bugs: { critical: 4, high: 8, medium: 18, low: 32 },
    stability: 89.7,
    performance: 85.3,
    adoption: 41.8,
    graduationCriteria: {
      minMaturity: 90,
      minStability: 95,
      minUsers: 400,
      minFeedback: 4.0,
    },
  },
  {
    id: 'collaborative-hiring',
    name: 'Collaborative Hiring Suite',
    description: 'Real-time collaboration tools for hiring teams',
    status: 'graduating',
    maturity: 93,
    enrolledUsers: 789,
    targetUsers: 800,
    startDate: '2024-08-15',
    feedback: { positive: 721, negative: 68, average: 4.6 },
    bugs: { critical: 0, high: 1, medium: 3, low: 8 },
    stability: 98.5,
    performance: 95.7,
    adoption: 98.6,
    graduationCriteria: {
      minMaturity: 90,
      minStability: 95,
      minUsers: 800,
      minFeedback: 4.0,
    },
  },
  {
    id: 'mobile-app-v3',
    name: 'Mobile App 3.0',
    description: 'Redesigned mobile experience with offline support',
    status: 'planning',
    maturity: 0,
    enrolledUsers: 0,
    targetUsers: 300,
    startDate: '2025-01-15',
    feedback: { positive: 0, negative: 0, average: 0 },
    bugs: { critical: 0, high: 0, medium: 0, low: 0 },
    stability: 0,
    performance: 0,
    adoption: 0,
    graduationCriteria: {
      minMaturity: 90,
      minStability: 95,
      minUsers: 300,
      minFeedback: 4.0,
    },
  },
];

const USER_FEEDBACK = [
  {
    id: 'fb-1',
    feature: 'AI Interview 2.0',
    user: 'Sarah Johnson',
    rating: 5,
    comment: 'Amazing improvements! The natural language understanding is much better.',
    sentiment: 'positive',
    timestamp: '2024-12-28 14:30',
  },
  {
    id: 'fb-2',
    feature: 'Smart Candidate Matching',
    user: 'Mike Chen',
    rating: 4,
    comment: 'Great feature, but needs better filtering options.',
    sentiment: 'positive',
    timestamp: '2024-12-28 13:45',
  },
  {
    id: 'fb-3',
    feature: 'Video Interview Analytics',
    user: 'Emma Wilson',
    rating: 3,
    comment: 'Interesting concept, but emotion detection seems inaccurate sometimes.',
    sentiment: 'neutral',
    timestamp: '2024-12-28 12:20',
  },
  {
    id: 'fb-4',
    feature: 'Collaborative Hiring Suite',
    user: 'David Brown',
    rating: 5,
    comment: 'This is exactly what we needed for our hiring process!',
    sentiment: 'positive',
    timestamp: '2024-12-28 11:15',
  },
  {
    id: 'fb-5',
    feature: 'AI Interview 2.0',
    user: 'Lisa Anderson',
    rating: 2,
    comment: 'Still experiencing some bugs with the response analysis.',
    sentiment: 'negative',
    timestamp: '2024-12-28 10:30',
  },
];

const ENROLLED_USERS = [
  { id: 'user-1', name: 'John Smith', email: 'john.smith@company.com', feature: 'AI Interview 2.0', enrolled: '2024-11-20', feedback: true, rating: 5 },
  { id: 'user-2', name: 'Jane Doe', email: 'jane.doe@company.com', feature: 'Smart Candidate Matching', enrolled: '2024-10-15', feedback: true, rating: 4 },
  { id: 'user-3', name: 'Bob Wilson', email: 'bob.wilson@company.com', feature: 'Video Interview Analytics', enrolled: '2024-12-05', feedback: false, rating: 0 },
  { id: 'user-4', name: 'Alice Johnson', email: 'alice.johnson@company.com', feature: 'Collaborative Hiring Suite', enrolled: '2024-09-10', feedback: true, rating: 5 },
  { id: 'user-5', name: 'Charlie Brown', email: 'charlie.brown@company.com', feature: 'AI Interview 2.0', enrolled: '2024-11-25', feedback: true, rating: 3 },
];

const OVERALL_METRICS = {
  activeBetas: 3,
  totalEnrolled: 1646,
  avgFeedbackRating: 4.3,
  avgStability: 93.3,
  graduatingFeatures: 1,
  totalFeedback: 1491,
};

// Main Component
const BetaFeatures = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [rolloutDialogOpen, setRolloutDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Beta configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleViewDetails = (feature) => {
    setSelectedFeature(feature);
    setDetailsDialogOpen(true);
  };

  const handleEnrollUsers = (feature) => {
    setSelectedFeature(feature);
    setEnrollDialogOpen(true);
  };

  const handleAdjustRollout = (feature) => {
    setSelectedFeature(feature);
    setRolloutDialogOpen(true);
  };

  const handleGraduate = (feature) => {
    setSnackbar({ open: true, message: `${feature.name} graduated to production!`, severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting beta analytics...', severity: 'info' });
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
                    Beta Features
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage early access programs and feature testing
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
                  Active Betas
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeBetas}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Enrolled Users
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalEnrolled.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Rating
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgFeedbackRating}/5
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Stability
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgStability}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Graduating
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.graduatingFeatures}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Feedback
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalFeedback.toLocaleString()}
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
            <Tab label="Active Betas" />
            <Tab label="User Feedback" />
            <Tab label="Enrolled Users" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Active Betas Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Beta Program Features
                  </Typography>
                  <PrimaryButton startIcon={<Add />}>
                    New Beta Feature
                  </PrimaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Beta Testing Guidelines</AlertTitle>
                  Monitor stability, collect feedback, and ensure features meet graduation criteria before releasing to production.
                </Alert>

                <Grid container spacing={3}>
                  {BETA_FEATURES.map((feature, i) => (
                    <Grid item xs={12} md={6} key={feature.id}>
                      <BetaCard 
                        status={feature.status}
                        onClick={() => handleViewDetails(feature)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.warning.bg }}>
                              <Science sx={{ color: COLORS.warning.main, fontSize: 28 }} />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                                {feature.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {feature.description}
                              </Typography>
                            </Box>
                            <Chip
                              label={feature.status}
                              sx={{
                                background: feature.status === 'active' ? COLORS.warning.bg : 
                                           feature.status === 'graduating' ? COLORS.success.bg : COLORS.info.bg,
                                color: feature.status === 'active' ? COLORS.warning.main : 
                                       feature.status === 'graduating' ? COLORS.success.main : COLORS.info.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Maturity Progress */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Feature Maturity
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {feature.maturity}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={feature.maturity}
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
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Enrolled Users
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <People sx={{ color: COLORS.primary.main, fontSize: 18 }} />
                                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                    {feature.enrolledUsers}/{feature.targetUsers}
                                  </Typography>
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Feedback Rating
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Stars sx={{ color: COLORS.warning.main, fontSize: 18 }} />
                                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                    {feature.feedback.average}/5
                                  </Typography>
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Stability
                                </Typography>
                                <Typography sx={{ color: feature.stability >= 95 ? COLORS.success.main : feature.stability >= 90 ? COLORS.warning.main : COLORS.error.main, fontWeight: 700 }}>
                                  {feature.stability}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Adoption
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {feature.adoption}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Bug Summary */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Open Bugs
                            </Typography>
                            <Grid container spacing={1}>
                              <Grid item xs={3}>
                                <Stack alignItems="center">
                                  <Chip
                                    label={feature.bugs.critical}
                                    size="small"
                                    sx={{ 
                                      background: COLORS.error.bg, 
                                      color: COLORS.error.main,
                                      fontWeight: 700,
                                      minWidth: 40,
                                    }}
                                  />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 0.5 }}>
                                    Critical
                                  </Typography>
                                </Stack>
                              </Grid>
                              <Grid item xs={3}>
                                <Stack alignItems="center">
                                  <Chip
                                    label={feature.bugs.high}
                                    size="small"
                                    sx={{ 
                                      background: COLORS.warning.bg, 
                                      color: COLORS.warning.main,
                                      fontWeight: 700,
                                      minWidth: 40,
                                    }}
                                  />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 0.5 }}>
                                    High
                                  </Typography>
                                </Stack>
                              </Grid>
                              <Grid item xs={3}>
                                <Stack alignItems="center">
                                  <Chip
                                    label={feature.bugs.medium}
                                    size="small"
                                    sx={{ 
                                      background: COLORS.info.bg, 
                                      color: COLORS.info.main,
                                      fontWeight: 700,
                                      minWidth: 40,
                                    }}
                                  />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 0.5 }}>
                                    Medium
                                  </Typography>
                                </Stack>
                              </Grid>
                              <Grid item xs={3}>
                                <Stack alignItems="center">
                                  <Chip
                                    label={feature.bugs.low}
                                    size="small"
                                    sx={{ 
                                      background: COLORS.success.bg, 
                                      color: COLORS.success.main,
                                      fontWeight: 700,
                                      minWidth: 40,
                                    }}
                                  />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 0.5 }}>
                                    Low
                                  </Typography>
                                </Stack>
                              </Grid>
                            </Grid>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            {feature.status === 'graduating' ? (
                              <Button
                                fullWidth
                                variant="outlined"
                                startIcon={<Publish />}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleGraduate(feature);
                                }}
                                sx={{
                                  color: COLORS.success.main,
                                  borderColor: COLORS.success.main,
                                  '&:hover': { borderColor: COLORS.success.main, background: COLORS.success.bg },
                                }}
                              >
                                Graduate
                              </Button>
                            ) : feature.status === 'active' && (
                              <>
                                <Button
                                  fullWidth
                                  variant="outlined"
                                  startIcon={<PersonAdd />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEnrollUsers(feature);
                                  }}
                                  sx={{
                                    color: COLORS.primary.main,
                                    borderColor: COLORS.primary.main,
                                    '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                                  }}
                                >
                                  Enroll
                                </Button>
                                <Button
                                  fullWidth
                                  variant="outlined"
                                  startIcon={<Timeline />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAdjustRollout(feature);
                                  }}
                                  sx={{
                                    color: COLORS.info.main,
                                    borderColor: COLORS.info.main,
                                    '&:hover': { borderColor: COLORS.info.main, background: COLORS.info.bg },
                                  }}
                                >
                                  Rollout
                                </Button>
                              </>
                            )}
                          </Stack>
                        </Stack>
                      </BetaCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* User Feedback Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    User Feedback
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                  </Stack>
                </Stack>

                <Grid container spacing={2}>
                  {USER_FEEDBACK.map((feedback, i) => (
                    <Grid item xs={12} key={feedback.id}>
                      <CategoryCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ background: COLORS.primary.bg }}>
                              <Person sx={{ color: COLORS.primary.main }} />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {feedback.user}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {feedback.timestamp}
                              </Typography>
                            </Box>
                            <Chip
                              label={feedback.feature}
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                            <Rating value={feedback.rating} readOnly size="small" />
                          </Stack>
                          <Typography sx={{ color: '#fff' }}>
                            {feedback.comment}
                          </Typography>
                          <Stack direction="row" spacing={1}>
                            <Chip
                              icon={feedback.sentiment === 'positive' ? <ThumbUp /> : feedback.sentiment === 'negative' ? <ThumbDown /> : <Comment />}
                              label={feedback.sentiment}
                              size="small"
                              sx={{
                                background: feedback.sentiment === 'positive' ? COLORS.success.bg : 
                                           feedback.sentiment === 'negative' ? COLORS.error.bg : COLORS.warning.bg,
                                color: feedback.sentiment === 'positive' ? COLORS.success.main : 
                                       feedback.sentiment === 'negative' ? COLORS.error.main : COLORS.warning.main,
                                textTransform: 'capitalize',
                              }}
                            />
                          </Stack>
                        </Stack>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Enrolled Users Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Beta Program Participants
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Users
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Name</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Email</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feature</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Enrolled</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feedback</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rating</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {ENROLLED_USERS.map((user, i) => (
                        <TableRow 
                          key={user.id}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: '#fff' }}>
                            {user.name}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {user.email}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={user.feature}
                              size="small"
                              sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {user.enrolled}
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={user.feedback ? <CheckCircle /> : <Warning />}
                              label={user.feedback ? 'Provided' : 'Pending'}
                              size="small"
                              sx={{
                                background: user.feedback ? COLORS.success.bg : COLORS.warning.bg,
                                color: user.feedback ? COLORS.success.main : COLORS.warning.main,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            {user.rating > 0 ? (
                              <Rating value={user.rating} readOnly size="small" />
                            ) : (
                              <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                            )}
                          </TableCell>
                          <TableCell>
                            <Tooltip title="Remove from Beta">
                              <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                <RemoveCircle sx={{ fontSize: 18 }} />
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
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Beta Program Analytics
                </Typography>

                <Grid container spacing={3}>
                  {/* Graduation Progress */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Graduation Readiness
                      </Typography>
                      <Stack spacing={2}>
                        {BETA_FEATURES.filter(f => f.status === 'active' || f.status === 'graduating').map((feature, i) => (
                          <Box key={i}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {feature.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {feature.maturity}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={feature.maturity}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { 
                                  background: feature.maturity >= 90 ? COLORS.success.main : 
                                             feature.maturity >= 70 ? COLORS.warning.main : COLORS.error.main 
                                },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* User Satisfaction */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        User Satisfaction
                      </Typography>
                      <Stack spacing={2}>
                        {BETA_FEATURES.filter(f => f.status === 'active' || f.status === 'graduating').map((feature, i) => (
                          <Stack key={i} direction="row" justifyContent="space-between" alignItems="center">
                            <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                              {feature.name}
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Rating value={feature.feedback.average} readOnly size="small" precision={0.1} />
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {feature.feedback.average}
                              </Typography>
                            </Stack>
                          </Stack>
                        ))}
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Stability Metrics */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Stability Metrics
                      </Typography>
                      <Stack spacing={2}>
                        {BETA_FEATURES.filter(f => f.status === 'active' || f.status === 'graduating').map((feature, i) => (
                          <Box key={i}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {feature.name}
                              </Typography>
                              <Typography sx={{ 
                                color: feature.stability >= 95 ? COLORS.success.main : 
                                       feature.stability >= 90 ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700 
                              }}>
                                {feature.stability}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={feature.stability}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { 
                                  background: feature.stability >= 95 ? COLORS.success.main : 
                                             feature.stability >= 90 ? COLORS.warning.main : COLORS.error.main 
                                },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Adoption Rates */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Adoption Rates
                      </Typography>
                      <Stack spacing={2}>
                        {BETA_FEATURES.filter(f => f.status === 'active' || f.status === 'graduating').map((feature, i) => (
                          <Box key={i}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                {feature.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                {feature.adoption}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={feature.adoption}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>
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

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                    Graduation Criteria
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Maturity Target
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedFeature.graduationCriteria.minMaturity}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={(selectedFeature.maturity / selectedFeature.graduationCriteria.minMaturity) * 100}
                          sx={{
                            height: 6,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.secondary,
                            '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                          }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Stability Target
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedFeature.graduationCriteria.minStability}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={(selectedFeature.stability / selectedFeature.graduationCriteria.minStability) * 100}
                          sx={{
                            height: 6,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.secondary,
                            '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                          }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          User Target
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedFeature.graduationCriteria.minUsers}
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={(selectedFeature.enrolledUsers / selectedFeature.graduationCriteria.minUsers) * 100}
                          sx={{
                            height: 6,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.secondary,
                            '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                          }}
                        />
                      </Stack>
                    </Grid>
                    <Grid item xs={6}>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Rating Target
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedFeature.graduationCriteria.minFeedback}/5
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={(selectedFeature.feedback.average / selectedFeature.graduationCriteria.minFeedback) * 100}
                          sx={{
                            height: 6,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.secondary,
                            '& .MuiLinearProgress-bar': { background: COLORS.warning.main },
                          }}
                        />
                      </Stack>
                    </Grid>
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

        {/* Enroll Users Dialog */}
        <Dialog
          open={enrollDialogOpen}
          onClose={() => setEnrollDialogOpen(false)}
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
          {selectedFeature && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Enroll Users: {selectedFeature.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Number of Users"
                    type="number"
                    defaultValue={50}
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
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>User Group</InputLabel>
                    <Select
                      defaultValue="random"
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="random">Random Selection</MenuItem>
                      <MenuItem value="power-users">Power Users</MenuItem>
                      <MenuItem value="new-users">New Users</MenuItem>
                      <MenuItem value="enterprise">Enterprise Accounts</MenuItem>
                    </Select>
                  </FormControl>

                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                    Selected users will receive an invitation to join the beta program.
                  </Alert>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setEnrollDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<PersonAdd />}
                  onClick={() => {
                    setEnrollDialogOpen(false);
                    setSnackbar({ open: true, message: 'Users enrolled successfully', severity: 'success' });
                  }}
                >
                  Enroll Users
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Adjust Rollout Dialog */}
        <Dialog
          open={rolloutDialogOpen}
          onClose={() => setRolloutDialogOpen(false)}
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
          {selectedFeature && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Adjust Rollout: {selectedFeature.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Box>
                    <Typography sx={{ color: '#fff', mb: 2 }}>
                      Rollout Percentage: {selectedFeature.adoption}%
                    </Typography>
                    <Slider
                      defaultValue={selectedFeature.adoption}
                      marks={[
                        { value: 0, label: '0%' },
                        { value: 25, label: '25%' },
                        { value: 50, label: '50%' },
                        { value: 75, label: '75%' },
                        { value: 100, label: '100%' },
                      ]}
                      sx={{
                        color: COLORS.primary.main,
                        '& .MuiSlider-markLabel': { color: COLORS.text.tertiary },
                      }}
                    />
                  </Box>

                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    <AlertTitle>Gradual Rollout Recommended</AlertTitle>
                    Increase rollout percentage gradually to monitor stability and user feedback.
                  </Alert>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setRolloutDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Timeline />}
                  onClick={() => {
                    setRolloutDialogOpen(false);
                    setSnackbar({ open: true, message: 'Rollout percentage updated', severity: 'success' });
                  }}
                >
                  Update Rollout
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

export default BetaFeatures;