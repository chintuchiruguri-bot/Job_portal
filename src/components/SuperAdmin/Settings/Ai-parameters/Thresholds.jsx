/**
 * ============================================================
 * 📊 CONFIDENCE THRESHOLDS - SUPER ADMIN AI PARAMETERS
 * ============================================================
 * Comprehensive confidence threshold management with:
 * - Multi-category threshold configuration
 * - Pass/fail criteria settings
 * - Score calibration tools
 * - Performance analytics
 * - Threshold optimization
 * - Category-specific adjustments
 * - Historical trend analysis
 * - Recommendation engine
 * - A/B testing support
 * - Real-time validation
 * - Alert configuration
 * - Reporting dashboards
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
  InputAdornment, Slider, LinearProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Timer, Warning, CheckCircle, Error as ErrorIcon,
  Info, BarChart, ShowChart, PieChart, Timeline, TuneRounded,
  Psychology, Code, BusinessCenter, RecordVoiceOver, Group,
  Lightbulb, Star, Science, Calculate, CompareArrows,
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

const ThresholdCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
});

const MetricCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const CategoryCard = styled(Paper)(({ level }) => {
  const getColor = () => {
    if (level === 'high') return COLORS.success.main;
    if (level === 'medium') return COLORS.warning.main;
    return COLORS.error.main;
  };

  return {
    background: COLORS.background.secondary,
    borderRadius: RADIUS.xl,
    padding: '24px',
    border: `2px solid ${getColor()}`,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: `0 12px 32px ${alpha(getColor(), 0.3)}`,
    },
  };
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

// Mock Threshold Data
const THRESHOLD_CATEGORIES = [
  {
    id: 'technical',
    name: 'Technical Skills',
    icon: <Code />,
    description: 'Code quality, problem-solving, algorithms',
    color: COLORS.primary.main,
    minThreshold: 60,
    passThreshold: 70,
    excellentThreshold: 85,
    currentAvg: 74.8,
    totalAssessments: 12456,
    passRate: 68.5,
    excellenceRate: 23.4,
    trend: 'up',
    trendValue: 3.2,
    recommended: 72,
  },
  {
    id: 'behavioral',
    name: 'Behavioral',
    icon: <Psychology />,
    description: 'Communication, teamwork, leadership',
    color: COLORS.success.main,
    minThreshold: 55,
    passThreshold: 65,
    excellentThreshold: 80,
    currentAvg: 71.2,
    totalAssessments: 12456,
    passRate: 75.3,
    excellenceRate: 28.7,
    trend: 'up',
    trendValue: 2.8,
    recommended: 67,
  },
  {
    id: 'communication',
    name: 'Communication',
    icon: <RecordVoiceOver />,
    description: 'Clarity, articulation, presentation',
    color: COLORS.info.main,
    minThreshold: 50,
    passThreshold: 60,
    excellentThreshold: 75,
    currentAvg: 68.9,
    totalAssessments: 12456,
    passRate: 79.1,
    excellenceRate: 32.1,
    trend: 'up',
    trendValue: 1.5,
    recommended: 62,
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    icon: <Lightbulb />,
    description: 'Analytical thinking, creativity',
    color: COLORS.warning.main,
    minThreshold: 60,
    passThreshold: 70,
    excellentThreshold: 85,
    currentAvg: 69.3,
    totalAssessments: 12456,
    passRate: 64.2,
    excellenceRate: 19.8,
    trend: 'down',
    trendValue: -1.2,
    recommended: 73,
  },
  {
    id: 'system-design',
    name: 'System Design',
    icon: <BusinessCenter />,
    description: 'Architecture, scalability, trade-offs',
    color: COLORS.secondary.main,
    minThreshold: 65,
    passThreshold: 75,
    excellentThreshold: 90,
    currentAvg: 66.7,
    totalAssessments: 8234,
    passRate: 58.9,
    excellenceRate: 15.3,
    trend: 'stable',
    trendValue: 0.3,
    recommended: 77,
  },
  {
    id: 'cultural-fit',
    name: 'Cultural Fit',
    icon: <Group />,
    description: 'Values alignment, team dynamics',
    color: COLORS.error.main,
    minThreshold: 50,
    passThreshold: 60,
    excellentThreshold: 80,
    currentAvg: 73.5,
    totalAssessments: 12456,
    passRate: 81.2,
    excellenceRate: 35.6,
    trend: 'up',
    trendValue: 4.1,
    recommended: 63,
  },
];

const OVERALL_METRICS = {
  averageConfidence: 70.7,
  totalInterviews: 12456,
  overallPassRate: 71.2,
  falsePositiveRate: 8.3,
  falseNegativeRate: 12.5,
  calibrationAccuracy: 89.7,
};

const THRESHOLD_PRESETS = [
  {
    name: 'Lenient',
    description: 'Lower thresholds for broader talent pool',
    technical: 60,
    behavioral: 55,
    communication: 50,
    problemSolving: 60,
    systemDesign: 65,
    culturalFit: 50,
    expectedPassRate: 78,
  },
  {
    name: 'Balanced',
    description: 'Standard thresholds for most positions',
    technical: 70,
    behavioral: 65,
    communication: 60,
    problemSolving: 70,
    systemDesign: 75,
    culturalFit: 60,
    expectedPassRate: 68,
  },
  {
    name: 'Strict',
    description: 'Higher thresholds for senior roles',
    technical: 80,
    behavioral: 75,
    communication: 70,
    problemSolving: 80,
    systemDesign: 85,
    culturalFit: 70,
    expectedPassRate: 52,
  },
  {
    name: 'Excellence',
    description: 'Top-tier candidates only',
    technical: 90,
    behavioral: 85,
    communication: 80,
    problemSolving: 90,
    systemDesign: 95,
    culturalFit: 80,
    expectedPassRate: 28,
  },
];

const CALIBRATION_HISTORY = [
  { date: '2024-12', accuracy: 89.7, adjustments: 3, interviews: 1234 },
  { date: '2024-11', accuracy: 88.2, adjustments: 5, interviews: 1189 },
  { date: '2024-10', accuracy: 87.5, adjustments: 4, interviews: 1156 },
  { date: '2024-09', accuracy: 86.9, adjustments: 6, interviews: 1098 },
  { date: '2024-08', accuracy: 85.3, adjustments: 7, interviews: 1045 },
  { date: '2024-07', accuracy: 84.1, adjustments: 8, interviews: 1023 },
];

const SCORE_DISTRIBUTION = [
  { range: '0-20', count: 234, percentage: 1.9 },
  { range: '21-40', count: 891, percentage: 7.2 },
  { range: '41-60', count: 2456, percentage: 19.7 },
  { range: '61-80', count: 5678, percentage: 45.6 },
  { range: '81-100', count: 3197, percentage: 25.7 },
];

// Main Component
const ConfidenceThresholds = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [presetDialogOpen, setPresetDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Threshold configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setEditDialogOpen(true);
  };

  const handleApplyPreset = (preset) => {
    setSnackbar({ open: true, message: `Applied "${preset.name}" preset configuration`, severity: 'success' });
    setPresetDialogOpen(false);
    setHasChanges(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting threshold analytics...', severity: 'info' });
  };

  const handleCalibrate = () => {
    setSnackbar({ open: true, message: 'Running calibration analysis...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Calibration complete. New recommendations available.', severity: 'success' });
    }, 2000);
  };

  const getThresholdLevel = (value, category) => {
    if (value >= category.excellentThreshold) return 'high';
    if (value >= category.passThreshold) return 'medium';
    return 'low';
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
                  <Assessment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Confidence Thresholds
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure score thresholds and calibration settings
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Science />} onClick={handleCalibrate}>
                  Calibrate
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
                  Avg Confidence
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.averageConfidence}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Interviews
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalInterviews.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Pass Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.overallPassRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  False Positive
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.falsePositiveRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  False Negative
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.falseNegativeRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Calibration
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.calibrationAccuracy}%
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
            <Tab label="Category Thresholds" />
            <Tab label="Presets" />
            <Tab label="Calibration" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Category Thresholds Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Assessment Categories
                  </Typography>
                  <SecondaryButton startIcon={<TuneRounded />} onClick={() => setPresetDialogOpen(true)}>
                    Load Preset
                  </SecondaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Threshold Levels</AlertTitle>
                  Configure minimum, pass, and excellent thresholds for each category. AI recommendations are based on historical performance.
                </Alert>

                <Grid container spacing={3}>
                  {THRESHOLD_CATEGORIES.map((category, i) => (
                    <Grid item xs={12} md={6} key={category.id}>
                      <CategoryCard 
                        level={getThresholdLevel(category.currentAvg, category)}
                        onClick={() => handleEditCategory(category)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: alpha(category.color, 0.15), color: category.color }}>
                              {category.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {category.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {category.description}
                              </Typography>
                            </Box>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              {category.trend === 'up' ? (
                                <TrendingUp sx={{ color: COLORS.success.main, fontSize: 20 }} />
                              ) : category.trend === 'down' ? (
                                <TrendingDown sx={{ color: COLORS.error.main, fontSize: 20 }} />
                              ) : null}
                              <Typography sx={{ 
                                color: category.trend === 'up' ? COLORS.success.main : 
                                       category.trend === 'down' ? COLORS.error.main : COLORS.text.tertiary,
                                fontWeight: 600,
                                fontSize: '0.875rem',
                              }}>
                                {category.trendValue > 0 ? '+' : ''}{category.trendValue}%
                              </Typography>
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Current Performance */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Current Average Score
                              </Typography>
                              <Typography sx={{ color: category.color, fontWeight: 700 }}>
                                {category.currentAvg}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={category.currentAvg}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: category.color },
                              }}
                            />
                          </Box>

                          {/* Threshold Markers */}
                          <Grid container spacing={2}>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Minimum
                                </Typography>
                                <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {category.minThreshold}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Pass
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  {category.passThreshold}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Excellent
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {category.excellentThreshold}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Performance Stats */}
                          <Grid container spacing={2}>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Assessments
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {category.totalAssessments.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Pass Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {category.passRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Excellence
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  {category.excellenceRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* AI Recommendation */}
                          {Math.abs(category.recommended - category.passThreshold) > 2 && (
                            <>
                              <Divider sx={{ borderColor: COLORS.border.main }} />
                              <Alert 
                                severity="warning" 
                                icon={<Lightbulb />}
                                sx={{ background: alpha(COLORS.warning.main, 0.1) }}
                              >
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                  AI Recommendation: Adjust pass threshold to {category.recommended}% for optimal results
                                </Typography>
                              </Alert>
                            </>
                          )}
                        </Stack>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Presets Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Threshold Presets
                </Typography>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Quick Configuration</AlertTitle>
                  Apply pre-configured threshold sets optimized for different hiring scenarios.
                </Alert>

                <Grid container spacing={3}>
                  {THRESHOLD_PRESETS.map((preset, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <ThresholdCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {preset.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {preset.description}
                              </Typography>
                            </Box>
                            <Chip
                              label={`${preset.expectedPassRate}% Pass Rate`}
                              sx={{
                                background: preset.expectedPassRate > 70 ? COLORS.success.bg :
                                           preset.expectedPassRate > 50 ? COLORS.warning.bg : COLORS.error.bg,
                                color: preset.expectedPassRate > 70 ? COLORS.success.main :
                                       preset.expectedPassRate > 50 ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700,
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Threshold Values */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Technical
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {preset.technical}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Behavioral
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {preset.behavioral}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Communication
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {preset.communication}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Problem Solving
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {preset.problemSolving}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  System Design
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {preset.systemDesign}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Cultural Fit
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {preset.culturalFit}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => handleApplyPreset(preset)}
                            sx={{
                              color: COLORS.primary.main,
                              borderColor: COLORS.primary.main,
                              '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                            }}
                          >
                            Apply Preset
                          </Button>
                        </Stack>
                      </ThresholdCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Calibration Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Calibration History
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Report
                  </SecondaryButton>
                </Stack>

                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Calibration Status: Optimal</AlertTitle>
                  Current calibration accuracy is {OVERALL_METRICS.calibrationAccuracy}%. System is performing within expected parameters.
                </Alert>

                {/* Calibration Chart */}
                <ThresholdCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Accuracy Trend (Last 6 Months)
                  </Typography>
                  <Stack spacing={2}>
                    {CALIBRATION_HISTORY.map((record, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', minWidth: 80 }}>
                              {record.date}
                            </Typography>
                            <Chip
                              label={`${record.adjustments} adjustments`}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {record.interviews.toLocaleString()} interviews
                            </Typography>
                          </Stack>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            {record.accuracy}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={record.accuracy}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { 
                              background: record.accuracy > 88 ? COLORS.success.main : 
                                         record.accuracy > 85 ? COLORS.warning.main : COLORS.error.main 
                            },
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </ThresholdCard>

                {/* Calibration Actions */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <ThresholdCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Automatic Calibration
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
                          label={<Typography sx={{ color: '#fff' }}>Enable auto-calibration</Typography>}
                        />
                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Frequency</InputLabel>
                          <Select
                            defaultValue="weekly"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="daily">Daily</MenuItem>
                            <MenuItem value="weekly">Weekly</MenuItem>
                            <MenuItem value="monthly">Monthly</MenuItem>
                          </Select>
                        </FormControl>
                        <TextField
                          label="Minimum Sample Size"
                          type="number"
                          defaultValue={100}
                          fullWidth
                          helperText="Minimum interviews before triggering calibration"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                            '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Stack>
                    </ThresholdCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <ThresholdCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Alert Configuration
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
                          label={<Typography sx={{ color: '#fff' }}>Alert on accuracy drop</Typography>}
                        />
                        <TextField
                          label="Alert Threshold"
                          type="number"
                          defaultValue={85}
                          fullWidth
                          helperText="Alert when accuracy drops below (%)"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">%</InputAdornment>,
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                            '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                          }}
                        />
                        <TextField
                          label="Alert Email"
                          type="email"
                          defaultValue="admin@hireai.com"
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
                    </ThresholdCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Analytics Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Threshold Analytics
                </Typography>

                {/* Score Distribution */}
                <ThresholdCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Score Distribution
                  </Typography>
                  <Stack spacing={2}>
                    {SCORE_DISTRIBUTION.map((range, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {range.range}
                          </Typography>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {range.count.toLocaleString()} candidates
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {range.percentage}%
                            </Typography>
                          </Stack>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={range.percentage}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { 
                              background: i === 0 ? COLORS.error.main :
                                         i === 1 ? COLORS.warning.main :
                                         i === 2 ? COLORS.info.main :
                                         i === 3 ? COLORS.primary.main : COLORS.success.main
                            },
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </ThresholdCard>

                {/* Performance Breakdown */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <ThresholdCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Pass/Fail Analysis
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Passed Candidates
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {Math.round(OVERALL_METRICS.totalInterviews * OVERALL_METRICS.overallPassRate / 100).toLocaleString()}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={OVERALL_METRICS.overallPassRate}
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
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Failed Candidates
                            </Typography>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                              {Math.round(OVERALL_METRICS.totalInterviews * (100 - OVERALL_METRICS.overallPassRate) / 100).toLocaleString()}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={100 - OVERALL_METRICS.overallPassRate}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.error.main },
                            }}
                          />
                        </Box>
                      </Stack>
                    </ThresholdCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <ThresholdCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Error Rates
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              False Positives (Passed but shouldn't)
                            </Typography>
                            <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                              {OVERALL_METRICS.falsePositiveRate}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={OVERALL_METRICS.falsePositiveRate}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.warning.main },
                            }}
                          />
                        </Box>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              False Negatives (Failed but shouldn't)
                            </Typography>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                              {OVERALL_METRICS.falseNegativeRate}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={OVERALL_METRICS.falseNegativeRate}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.error.main },
                            }}
                          />
                        </Box>
                      </Stack>
                    </ThresholdCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Category Dialog */}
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
          {selectedCategory && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Thresholds: {selectedCategory.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 2 }}>
                      Minimum Threshold: {selectedCategory.minThreshold}%
                    </Typography>
                    <Slider
                      defaultValue={selectedCategory.minThreshold}
                      onChange={() => setHasChanges(true)}
                      valueLabelDisplay="auto"
                      sx={{
                        color: COLORS.error.main,
                        '& .MuiSlider-thumb': { width: 20, height: 20 },
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 2 }}>
                      Pass Threshold: {selectedCategory.passThreshold}%
                    </Typography>
                    <Slider
                      defaultValue={selectedCategory.passThreshold}
                      onChange={() => setHasChanges(true)}
                      valueLabelDisplay="auto"
                      sx={{
                        color: COLORS.warning.main,
                        '& .MuiSlider-thumb': { width: 20, height: 20 },
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 2 }}>
                      Excellent Threshold: {selectedCategory.excellentThreshold}%
                    </Typography>
                    <Slider
                      defaultValue={selectedCategory.excellentThreshold}
                      onChange={() => setHasChanges(true)}
                      valueLabelDisplay="auto"
                      sx={{
                        color: COLORS.success.main,
                        '& .MuiSlider-thumb': { width: 20, height: 20 },
                      }}
                    />
                  </Box>

                  {Math.abs(selectedCategory.recommended - selectedCategory.passThreshold) > 2 && (
                    <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                      <AlertTitle>AI Recommendation</AlertTitle>
                      Based on historical data, we recommend setting the pass threshold to {selectedCategory.recommended}% for optimal results.
                    </Alert>
                  )}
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
                    setSnackbar({ open: true, message: 'Thresholds updated successfully', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Preset Dialog */}
        <Dialog
          open={presetDialogOpen}
          onClose={() => setPresetDialogOpen(false)}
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
            Load Threshold Preset
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={2}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                Loading a preset will override all current threshold values.
              </Alert>
              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Select Preset</InputLabel>
                <Select
                  defaultValue=""
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  {THRESHOLD_PRESETS.map((preset, i) => (
                    <MenuItem key={i} value={preset.name}>
                      {preset.name} - {preset.description}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setPresetDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              onClick={() => {
                setPresetDialogOpen(false);
                setSnackbar({ open: true, message: 'Preset applied successfully', severity: 'success' });
                setHasChanges(true);
              }}
            >
              Apply Preset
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

export default ConfidenceThresholds;