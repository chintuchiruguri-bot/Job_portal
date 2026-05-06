/**
 * ============================================================
 * ⏱️ DURATION LIMITS - SUPER ADMIN AI PARAMETERS
 * ============================================================
 * Comprehensive duration management system with:
 * - Question-type specific time limits
 * - Section-based timing configuration
 * - Overall interview duration caps
 * - Timeout and warning thresholds
 * - Grace period settings
 * - Auto-extension rules
 * - Performance analytics
 * - Completion rate tracking
 * - Time optimization recommendations
 * - Historical trend analysis
 * - Category-specific adjustments
 * - Real-time monitoring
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
  Timer, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  AccessTime, Schedule, Alarm, HourglassEmpty, PlayArrow,
  Pause, Stop, FastForward, Code, Psychology, RecordVoiceOver,
  Lightbulb, BusinessCenter, Group, Extension, Calculate,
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

const DurationCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 32px ${alpha(COLORS.primary.main, 0.3)}`,
  },
});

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

// Mock Duration Data
const QUESTION_TYPES = [
  {
    id: 'coding',
    name: 'Coding Questions',
    icon: <Code />,
    description: 'Algorithm and data structure problems',
    color: COLORS.primary.main,
    defaultDuration: 45,
    minDuration: 20,
    maxDuration: 90,
    warningAt: 35,
    gracePeriod: 5,
    avgCompletionTime: 38.5,
    completionRate: 78.3,
    timeoutRate: 12.4,
    extensionRate: 9.3,
    totalQuestions: 8234,
    recommended: 48,
  },
  {
    id: 'behavioral',
    name: 'Behavioral Questions',
    icon: <Psychology />,
    description: 'STAR method and experience questions',
    color: COLORS.success.main,
    defaultDuration: 15,
    minDuration: 10,
    maxDuration: 30,
    warningAt: 12,
    gracePeriod: 3,
    avgCompletionTime: 12.8,
    completionRate: 92.1,
    timeoutRate: 3.2,
    extensionRate: 4.7,
    totalQuestions: 12456,
    recommended: 16,
  },
  {
    id: 'communication',
    name: 'Communication Tasks',
    icon: <RecordVoiceOver />,
    description: 'Presentation and articulation exercises',
    color: COLORS.info.main,
    defaultDuration: 20,
    minDuration: 10,
    maxDuration: 40,
    warningAt: 15,
    gracePeriod: 5,
    avgCompletionTime: 17.2,
    completionRate: 86.7,
    timeoutRate: 6.8,
    extensionRate: 6.5,
    totalQuestions: 9876,
    recommended: 22,
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    icon: <Lightbulb />,
    description: 'Analytical and creative thinking',
    color: COLORS.warning.main,
    defaultDuration: 30,
    minDuration: 15,
    maxDuration: 60,
    warningAt: 25,
    gracePeriod: 5,
    avgCompletionTime: 26.3,
    completionRate: 81.5,
    timeoutRate: 9.7,
    extensionRate: 8.8,
    totalQuestions: 7654,
    recommended: 32,
  },
  {
    id: 'system-design',
    name: 'System Design',
    icon: <BusinessCenter />,
    description: 'Architecture and scalability discussions',
    color: COLORS.secondary.main,
    defaultDuration: 60,
    minDuration: 30,
    maxDuration: 120,
    warningAt: 50,
    gracePeriod: 10,
    avgCompletionTime: 54.7,
    completionRate: 72.9,
    timeoutRate: 15.3,
    extensionRate: 11.8,
    totalQuestions: 3456,
    recommended: 65,
  },
  {
    id: 'cultural-fit',
    name: 'Cultural Fit',
    icon: <Group />,
    description: 'Values and team alignment',
    color: COLORS.error.main,
    defaultDuration: 10,
    minDuration: 5,
    maxDuration: 20,
    warningAt: 8,
    gracePeriod: 2,
    avgCompletionTime: 8.4,
    completionRate: 94.8,
    timeoutRate: 2.1,
    extensionRate: 3.1,
    totalQuestions: 12456,
    recommended: 11,
  },
];

const INTERVIEW_SECTIONS = [
  {
    id: 'introduction',
    name: 'Introduction',
    duration: 5,
    description: 'Candidate introduction and ice-breaker',
    questions: 2,
    required: true,
    avgTime: 4.2,
    completionRate: 98.5,
  },
  {
    id: 'technical-screen',
    name: 'Technical Screening',
    duration: 45,
    description: 'Core technical assessment',
    questions: 3,
    required: true,
    avgTime: 42.3,
    completionRate: 76.8,
  },
  {
    id: 'behavioral',
    name: 'Behavioral Assessment',
    duration: 30,
    description: 'Past experience and soft skills',
    questions: 5,
    required: true,
    avgTime: 27.5,
    completionRate: 89.2,
  },
  {
    id: 'system-design',
    name: 'System Design',
    duration: 60,
    description: 'Architecture and design thinking',
    questions: 2,
    required: false,
    avgTime: 56.1,
    completionRate: 71.4,
  },
  {
    id: 'qa-closing',
    name: 'Q&A and Closing',
    duration: 10,
    description: 'Candidate questions and wrap-up',
    questions: 1,
    required: true,
    avgTime: 8.7,
    completionRate: 96.3,
  },
];

const OVERALL_METRICS = {
  avgInterviewDuration: 142.5,
  targetDuration: 150,
  completionRate: 82.3,
  timeoutRate: 8.7,
  avgExtensionsPerInterview: 1.2,
  totalInterviews: 12456,
};

const DURATION_HISTORY = [
  { month: '2024-12', avgDuration: 142.5, completionRate: 82.3, timeouts: 8.7 },
  { month: '2024-11', avgDuration: 145.2, completionRate: 80.1, timeouts: 9.2 },
  { month: '2024-10', avgDuration: 148.7, completionRate: 78.9, timeouts: 10.1 },
  { month: '2024-09', avgDuration: 151.3, completionRate: 76.5, timeouts: 11.4 },
  { month: '2024-08', avgDuration: 153.8, completionRate: 75.2, timeouts: 12.3 },
  { month: '2024-07', avgDuration: 156.2, completionRate: 73.8, timeouts: 13.1 },
];

const TIMEOUT_ANALYSIS = [
  { category: 'Technical Questions', timeouts: 1023, percentage: 42.3 },
  { category: 'System Design', timeouts: 529, percentage: 21.9 },
  { category: 'Problem Solving', timeouts: 412, percentage: 17.1 },
  { category: 'Communication', timeouts: 271, percentage: 11.2 },
  { category: 'Behavioral', timeouts: 183, percentage: 7.5 },
];

// Main Component
const DurationLimits = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [sectionDialogOpen, setSectionDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Duration limits saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditType = (type) => {
    setSelectedType(type);
    setEditDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting duration analytics...', severity: 'info' });
  };

  const handleOptimize = () => {
    setSnackbar({ open: true, message: 'Running optimization analysis...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Optimization complete. New recommendations available.', severity: 'success' });
    }, 2000);
  };

  const formatDuration = (minutes) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes}m`;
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
                  <Timer sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Duration Limits
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure time limits and timeout settings
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Calculate />} onClick={handleOptimize}>
                  Optimize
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
                  Avg Duration
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {formatDuration(OVERALL_METRICS.avgInterviewDuration)}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Target Duration
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {formatDuration(OVERALL_METRICS.targetDuration)}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Completion Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.completionRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Timeout Rate
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.timeoutRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Extensions
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgExtensionsPerInterview}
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
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalInterviews.toLocaleString()}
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
            <Tab label="Question Types" />
            <Tab label="Interview Sections" />
            <Tab label="Global Settings" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Question Types Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Question Type Durations
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Data
                  </SecondaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Time Management</AlertTitle>
                  Set appropriate durations for each question type. Warning thresholds alert candidates before timeout.
                </Alert>

                <Grid container spacing={3}>
                  {QUESTION_TYPES.map((type, i) => (
                    <Grid item xs={12} md={6} key={type.id}>
                      <DurationCard 
                        onClick={() => handleEditType(type)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: alpha(type.color, 0.15), color: type.color }}>
                              {type.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {type.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {type.description}
                              </Typography>
                            </Box>
                            <Box sx={{ textAlign: 'right' }}>
                              <Typography sx={{ color: type.color, fontWeight: 700, fontSize: '2rem' }}>
                                {type.defaultDuration}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                minutes
                              </Typography>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Duration Settings */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Min Duration
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {type.minDuration} min
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Max Duration
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {type.maxDuration} min
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Warning At
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                  {type.warningAt} min
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Grace Period
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                                  {type.gracePeriod} min
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Performance Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Completion
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                  {type.avgCompletionTime} min
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Completion Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {type.completionRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Timeout Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {type.timeoutRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Extension Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  {type.extensionRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* Usage Bar */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Time Utilization
                              </Typography>
                              <Typography sx={{ color: type.color, fontWeight: 600 }}>
                                {((type.avgCompletionTime / type.defaultDuration) * 100).toFixed(1)}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(type.avgCompletionTime / type.defaultDuration) * 100}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: type.color },
                              }}
                            />
                          </Box>

                          {/* AI Recommendation */}
                          {Math.abs(type.recommended - type.defaultDuration) > 2 && (
                            <>
                              <Divider sx={{ borderColor: COLORS.border.main }} />
                              <Alert 
                                severity="info" 
                                icon={<Lightbulb />}
                                sx={{ background: alpha(COLORS.info.main, 0.1) }}
                              >
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                  AI Recommendation: Adjust to {type.recommended} minutes for optimal completion rate
                                </Typography>
                              </Alert>
                            </>
                          )}
                        </Stack>
                      </DurationCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Interview Sections Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Interview Section Timings
                  </Typography>
                  <SecondaryButton startIcon={<Add />} onClick={() => setSectionDialogOpen(true)}>
                    Add Section
                  </SecondaryButton>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Section Management</AlertTitle>
                  Configure duration for each interview section. Total duration: {INTERVIEW_SECTIONS.reduce((sum, s) => sum + s.duration, 0)} minutes
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Section</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Duration</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Questions</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Completion</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Required</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {INTERVIEW_SECTIONS.map((section, i) => (
                        <TableRow 
                          key={section.id}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {section.name}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {section.description}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={<Timer />}
                              label={`${section.duration} min`}
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: '#fff' }}>
                            {section.questions}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            {section.avgTime} min
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <LinearProgress
                                variant="determinate"
                                value={section.completionRate}
                                sx={{
                                  width: 60,
                                  height: 6,
                                  borderRadius: RADIUS.xs,
                                  background: COLORS.background.paper,
                                  '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                                }}
                              />
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 600, fontSize: '0.875rem' }}>
                                {section.completionRate}%
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={section.required ? <CheckCircle /> : <Cancel />}
                              label={section.required ? 'Yes' : 'No'}
                              size="small"
                              sx={{
                                background: section.required ? COLORS.success.bg : COLORS.text.tertiary + '30',
                                color: section.required ? COLORS.success.main : COLORS.text.tertiary,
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
                              {!section.required && (
                                <Tooltip title="Delete">
                                  <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                    <Delete sx={{ fontSize: 18 }} />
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

          {/* Global Settings Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Global Duration Settings
                </Typography>

                <Grid container spacing={3}>
                  {/* Overall Interview Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Overall Interview Limits
                      </Typography>
                      <Stack spacing={2}>
                        <TextField
                          label="Maximum Interview Duration"
                          type="number"
                          defaultValue={180}
                          fullWidth
                          helperText="Total time limit for entire interview"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">minutes</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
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
                          label="Idle Timeout"
                          type="number"
                          defaultValue={5}
                          fullWidth
                          helperText="Auto-timeout after inactivity"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">minutes</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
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
                          label="Grace Period Buffer"
                          type="number"
                          defaultValue={10}
                          fullWidth
                          helperText="Extra time after official end"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">%</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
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
                    </CategoryCard>
                  </Grid>

                  {/* Extension Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Time Extension Rules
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
                          label={<Typography sx={{ color: '#fff' }}>Allow time extensions</Typography>}
                        />

                        <TextField
                          label="Max Extensions per Question"
                          type="number"
                          defaultValue={1}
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
                          label="Extension Duration"
                          type="number"
                          defaultValue={5}
                          fullWidth
                          helperText="Additional time per extension"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">minutes</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                            '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                          }}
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
                          label={<Typography sx={{ color: '#fff' }}>Require approval for extensions</Typography>}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Warning Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Warning Notifications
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
                          label={<Typography sx={{ color: '#fff' }}>Enable time warnings</Typography>}
                        />

                        <TextField
                          label="First Warning"
                          type="number"
                          defaultValue={75}
                          fullWidth
                          helperText="Warn when this % of time remains"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">%</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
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
                          label="Final Warning"
                          type="number"
                          defaultValue={90}
                          fullWidth
                          helperText="Critical warning threshold"
                          InputProps={{
                            endAdornment: <InputAdornment position="end">%</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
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
                    </CategoryCard>
                  </Grid>

                  {/* Auto-Save Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Auto-Save & Recovery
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
                          label={<Typography sx={{ color: '#fff' }}>Enable auto-save</Typography>}
                        />

                        <TextField
                          label="Auto-Save Interval"
                          type="number"
                          defaultValue={30}
                          fullWidth
                          helperText="Save progress every N seconds"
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
                            '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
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
                          label={<Typography sx={{ color: '#fff' }}>Allow session recovery on timeout</Typography>}
                        />
                      </Stack>
                    </CategoryCard>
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
                  Duration Analytics
                </Typography>

                {/* Duration Trends */}
                <CategoryCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Duration Trends (Last 6 Months)
                  </Typography>
                  <Stack spacing={2}>
                    {DURATION_HISTORY.map((record, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', minWidth: 80 }}>
                              {record.month}
                            </Typography>
                            <Chip
                              label={`${record.completionRate}% completed`}
                              size="small"
                              sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                            />
                            <Chip
                              label={`${record.timeouts}% timeouts`}
                              size="small"
                              sx={{ background: COLORS.error.bg, color: COLORS.error.main }}
                            />
                          </Stack>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            {formatDuration(record.avgDuration)}
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={(record.avgDuration / OVERALL_METRICS.targetDuration) * 100}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { 
                              background: record.avgDuration <= OVERALL_METRICS.targetDuration ? COLORS.success.main : COLORS.warning.main 
                            },
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </CategoryCard>

                {/* Timeout Analysis */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Timeout by Category
                      </Typography>
                      <Stack spacing={2}>
                        {TIMEOUT_ANALYSIS.map((item, i) => (
                          <Box key={i}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {item.category}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {item.timeouts} timeouts
                                </Typography>
                                <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {item.percentage}%
                                </Typography>
                              </Stack>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={item.percentage}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.error.main },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Performance Summary
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Interviews Within Target
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {OVERALL_METRICS.completionRate}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={OVERALL_METRICS.completionRate}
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
                              Interviews with Extensions
                            </Typography>
                            <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                              {(OVERALL_METRICS.avgExtensionsPerInterview * 10).toFixed(1)}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={OVERALL_METRICS.avgExtensionsPerInterview * 10}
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
                              Timeout Rate
                            </Typography>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                              {OVERALL_METRICS.timeoutRate}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={OVERALL_METRICS.timeoutRate}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.error.main },
                            }}
                          />
                        </Box>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                            Overall Efficiency
                          </Typography>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                            {((OVERALL_METRICS.avgInterviewDuration / OVERALL_METRICS.targetDuration) * 100).toFixed(1)}%
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            of target duration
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

        {/* Edit Type Dialog */}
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
          {selectedType && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Duration: {selectedType.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Default Duration"
                    type="number"
                    defaultValue={selectedType.defaultDuration}
                    fullWidth
                    InputProps={{
                      endAdornment: <InputAdornment position="end">minutes</InputAdornment>,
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

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Minimum"
                        type="number"
                        defaultValue={selectedType.minDuration}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">min</InputAdornment>,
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
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="Maximum"
                        type="number"
                        defaultValue={selectedType.maxDuration}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">min</InputAdornment>,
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
                    </Grid>
                  </Grid>

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Warning At"
                        type="number"
                        defaultValue={selectedType.warningAt}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">min</InputAdornment>,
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
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="Grace Period"
                        type="number"
                        defaultValue={selectedType.gracePeriod}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">min</InputAdornment>,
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
                    </Grid>
                  </Grid>

                  {Math.abs(selectedType.recommended - selectedType.defaultDuration) > 2 && (
                    <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                      <AlertTitle>AI Recommendation</AlertTitle>
                      Based on completion rates, we recommend {selectedType.recommended} minutes for this question type.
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
                    setSnackbar({ open: true, message: 'Duration settings updated', severity: 'success' });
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

export default DurationLimits;