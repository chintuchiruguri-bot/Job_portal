/**
 * ============================================================
 * 🎯 QUESTION COMPLEXITY - SUPER ADMIN AI PARAMETERS
 * ============================================================
 * Comprehensive complexity management system with:
 * - Multi-level complexity configuration
 * - Adaptive difficulty algorithms
 * - Question distribution settings
 * - Performance-based adjustments
 * - Category-specific complexity
 * - Difficulty progression rules
 * - Success rate tracking
 * - Dynamic difficulty adjustment
 * - Complexity analytics
 * - Recommendation engine
 * - A/B testing support
 * - Real-time calibration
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
  InputAdornment, Slider, LinearProgress, RadioGroup, Radio,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  EmojiEvents, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Psychology, Code, Lightbulb, BusinessCenter, RecordVoiceOver,
  Group, Star, StarHalf, StarBorder, TuneRounded, Calculate,
  FlashOn, Science, Extension, CompareArrows, Timeline,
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
  easy: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
  medium: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
  hard: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  expert: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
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

const ComplexityCard = styled(Paper)(({ level }) => {
  const getGradient = () => {
    switch(level) {
      case 'easy': return GRADIENTS.easy;
      case 'medium': return GRADIENTS.medium;
      case 'hard': return GRADIENTS.hard;
      case 'expert': return GRADIENTS.expert;
      default: return GRADIENTS.primary;
    }
  };

  return {
    background: COLORS.background.secondary,
    borderRadius: RADIUS.xl,
    padding: '24px',
    border: `2px solid transparent`,
    borderImage: `${getGradient()} 1`,
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: `0 12px 32px ${alpha(COLORS.primary.main, 0.3)}`,
    },
  };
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

// Mock Complexity Data
const COMPLEXITY_LEVELS = [
  {
    id: 'easy',
    name: 'Easy',
    level: 'easy',
    icon: <StarBorder />,
    description: 'Entry-level questions for basic assessment',
    color: COLORS.success.main,
    scoreRange: { min: 0, max: 30 },
    targetDistribution: 25,
    currentDistribution: 23.4,
    successRate: 87.3,
    avgScore: 78.5,
    avgDuration: 12.3,
    totalQuestions: 2914,
    characteristics: [
      'Single concept focus',
      'Clear problem statement',
      'Well-defined solution',
      'Minimal edge cases',
    ],
    recommended: 24,
  },
  {
    id: 'medium',
    name: 'Medium',
    level: 'medium',
    icon: <StarHalf />,
    description: 'Intermediate questions for skilled candidates',
    color: COLORS.info.main,
    scoreRange: { min: 31, max: 60 },
    targetDistribution: 40,
    currentDistribution: 42.1,
    successRate: 68.9,
    avgScore: 64.2,
    avgDuration: 25.7,
    totalQuestions: 5234,
    characteristics: [
      'Multiple concepts',
      'Moderate complexity',
      'Some edge cases',
      'Optimization needed',
    ],
    recommended: 41,
  },
  {
    id: 'hard',
    name: 'Hard',
    level: 'hard',
    icon: <Star />,
    description: 'Advanced questions for experienced professionals',
    color: COLORS.warning.main,
    scoreRange: { min: 61, max: 85 },
    targetDistribution: 25,
    currentDistribution: 26.8,
    successRate: 45.2,
    avgScore: 52.7,
    avgDuration: 38.4,
    totalQuestions: 3332,
    characteristics: [
      'Complex algorithms',
      'Multiple approaches',
      'Many edge cases',
      'Trade-off analysis',
    ],
    recommended: 26,
  },
  {
    id: 'expert',
    name: 'Expert',
    level: 'expert',
    icon: <EmojiEvents />,
    description: 'Expert-level questions for senior positions',
    color: COLORS.error.main,
    scoreRange: { min: 86, max: 100 },
    targetDistribution: 10,
    currentDistribution: 7.7,
    successRate: 23.8,
    avgScore: 38.9,
    avgDuration: 52.1,
    totalQuestions: 956,
    characteristics: [
      'Advanced techniques',
      'System design aspects',
      'Performance critical',
      'Multiple solutions',
    ],
    recommended: 9,
  },
];

const CATEGORY_COMPLEXITY = [
  {
    category: 'Technical Skills',
    icon: <Code />,
    distribution: { easy: 20, medium: 45, hard: 30, expert: 5 },
    avgComplexity: 52.3,
    adaptiveEnabled: true,
    totalQuestions: 3456,
  },
  {
    category: 'Behavioral',
    icon: <Psychology />,
    distribution: { easy: 35, medium: 50, hard: 15, expert: 0 },
    avgComplexity: 38.7,
    adaptiveEnabled: true,
    totalQuestions: 4567,
  },
  {
    category: 'Communication',
    icon: <RecordVoiceOver />,
    distribution: { easy: 40, medium: 45, hard: 15, expert: 0 },
    avgComplexity: 35.2,
    adaptiveEnabled: false,
    totalQuestions: 2345,
  },
  {
    category: 'Problem Solving',
    icon: <Lightbulb />,
    distribution: { easy: 15, medium: 40, hard: 35, expert: 10 },
    avgComplexity: 58.9,
    adaptiveEnabled: true,
    totalQuestions: 2789,
  },
  {
    category: 'System Design',
    icon: <BusinessCenter />,
    distribution: { easy: 5, medium: 30, hard: 45, expert: 20 },
    avgComplexity: 67.4,
    adaptiveEnabled: true,
    totalQuestions: 1234,
  },
];

const ADAPTIVE_RULES = [
  {
    id: 'rule-1',
    name: 'Success-Based Progression',
    description: 'Increase difficulty after consecutive successes',
    trigger: '2 consecutive correct answers',
    action: 'Increase difficulty by 1 level',
    enabled: true,
    effectiveness: 82.3,
  },
  {
    id: 'rule-2',
    name: 'Struggle Detection',
    description: 'Decrease difficulty after multiple failures',
    trigger: '3 consecutive incorrect answers',
    action: 'Decrease difficulty by 1 level',
    enabled: true,
    effectiveness: 76.8,
  },
  {
    id: 'rule-3',
    name: 'Time-Based Adjustment',
    description: 'Adjust based on completion time',
    trigger: 'Completion <50% of time limit',
    action: 'Maintain or increase difficulty',
    enabled: true,
    effectiveness: 68.5,
  },
  {
    id: 'rule-4',
    name: 'Score-Based Calibration',
    description: 'Match difficulty to running average',
    trigger: 'After every 3 questions',
    action: 'Adjust to match performance',
    enabled: true,
    effectiveness: 89.2,
  },
];

const OVERALL_METRICS = {
  avgComplexity: 48.7,
  totalQuestions: 12436,
  adaptiveInterviews: 9234,
  staticInterviews: 3202,
  satisfactionScore: 78.5,
  completionRate: 82.3,
};

const COMPLEXITY_TRENDS = [
  { month: '2024-12', avgComplexity: 48.7, successRate: 72.3 },
  { month: '2024-11', avgComplexity: 47.2, successRate: 71.8 },
  { month: '2024-10', avgComplexity: 46.5, successRate: 73.2 },
  { month: '2024-09', avgComplexity: 45.8, successRate: 74.1 },
  { month: '2024-08', avgComplexity: 44.9, successRate: 75.3 },
  { month: '2024-07', avgComplexity: 44.2, successRate: 76.8 },
];

// Main Component
const QuestionComplexity = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Complexity configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditLevel = (level) => {
    setSelectedLevel(level);
    setEditDialogOpen(true);
  };

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setCategoryDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting complexity analytics...', severity: 'info' });
  };

  const handleCalibrate = () => {
    setSnackbar({ open: true, message: 'Running complexity calibration...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Calibration complete. Recommendations updated.', severity: 'success' });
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
                  <EmojiEvents sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Question Complexity
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure difficulty levels and adaptive algorithms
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
                  Avg Complexity
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgComplexity}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Questions
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalQuestions.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Adaptive Mode
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {((OVERALL_METRICS.adaptiveInterviews / OVERALL_METRICS.totalQuestions) * 100).toFixed(1)}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Satisfaction
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.satisfactionScore}%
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
                  Static Mode
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.staticInterviews.toLocaleString()}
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
            <Tab label="Complexity Levels" />
            <Tab label="Category Distribution" />
            <Tab label="Adaptive Rules" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Complexity Levels Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Difficulty Levels
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Data
                  </SecondaryButton>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Complexity Configuration</AlertTitle>
                  Define characteristics and distribution targets for each difficulty level.
                </Alert>

                <Grid container spacing={3}>
                  {COMPLEXITY_LEVELS.map((level, i) => (
                    <Grid item xs={12} md={6} key={level.id}>
                      <ComplexityCard 
                        level={level.level}
                        onClick={() => handleEditLevel(level)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: alpha(level.color, 0.15), color: level.color }}>
                              {level.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                {level.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {level.description}
                              </Typography>
                            </Box>
                            <Box sx={{ textAlign: 'right' }}>
                              <Typography sx={{ color: level.color, fontWeight: 700, fontSize: '2rem' }}>
                                {level.scoreRange.min}-{level.scoreRange.max}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                score range
                              </Typography>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Distribution */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Distribution (Target: {level.targetDistribution}%)
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {level.currentDistribution}%
                                </Typography>
                                {Math.abs(level.currentDistribution - level.targetDistribution) < 2 ? (
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                ) : (
                                  <Warning sx={{ color: COLORS.warning.main, fontSize: 16 }} />
                                )}
                              </Stack>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={level.currentDistribution}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: level.color },
                              }}
                            />
                          </Box>

                          {/* Performance Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Success Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {level.successRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Score
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {level.avgScore}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Duration
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {level.avgDuration}m
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Questions
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                  {level.totalQuestions.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Characteristics */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1, fontWeight: 600 }}>
                              CHARACTERISTICS
                            </Typography>
                            <Stack spacing={0.5}>
                              {level.characteristics.map((char, idx) => (
                                <Stack key={idx} direction="row" spacing={1} alignItems="center">
                                  <Box sx={{ width: 4, height: 4, borderRadius: '50%', background: level.color }} />
                                  <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                    {char}
                                  </Typography>
                                </Stack>
                              ))}
                            </Stack>
                          </Box>

                          {/* AI Recommendation */}
                          {Math.abs(level.recommended - level.targetDistribution) > 1 && (
                            <>
                              <Divider sx={{ borderColor: COLORS.border.main }} />
                              <Alert 
                                severity="info" 
                                icon={<Lightbulb />}
                                sx={{ background: alpha(COLORS.info.main, 0.1) }}
                              >
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                  AI Recommendation: Adjust target to {level.recommended}% for optimal balance
                                </Typography>
                              </Alert>
                            </>
                          )}
                        </Stack>
                      </ComplexityCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Category Distribution Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Complexity by Category
                  </Typography>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Category-Specific Settings</AlertTitle>
                  Configure difficulty distribution for each interview category independently.
                </Alert>

                <Grid container spacing={3}>
                  {CATEGORY_COMPLEXITY.map((category, i) => (
                    <Grid item xs={12} key={i}>
                      <CategoryCard 
                        onClick={() => handleEditCategory(category)}
                        sx={{ 
                          animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          cursor: 'pointer',
                        }}
                      >
                        <Grid container spacing={3} alignItems="center">
                          {/* Category Info */}
                          <Grid item xs={12} md={3}>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar sx={{ width: 48, height: 48, background: COLORS.primary.bg, color: COLORS.primary.main }}>
                                {category.icon}
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                                  {category.category}
                                </Typography>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {category.totalQuestions.toLocaleString()} questions
                                </Typography>
                              </Box>
                            </Stack>
                          </Grid>

                          {/* Distribution */}
                          <Grid item xs={12} md={6}>
                            <Box>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                                Complexity Distribution
                              </Typography>
                              <Stack direction="row" spacing={0} sx={{ height: 40, borderRadius: RADIUS.md, overflow: 'hidden' }}>
                                <Box 
                                  sx={{ 
                                    width: `${category.distribution.easy}%`, 
                                    background: COLORS.success.main,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                                    {category.distribution.easy}%
                                  </Typography>
                                </Box>
                                <Box 
                                  sx={{ 
                                    width: `${category.distribution.medium}%`, 
                                    background: COLORS.info.main,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                                    {category.distribution.medium}%
                                  </Typography>
                                </Box>
                                <Box 
                                  sx={{ 
                                    width: `${category.distribution.hard}%`, 
                                    background: COLORS.warning.main,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                  }}
                                >
                                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                                    {category.distribution.hard}%
                                  </Typography>
                                </Box>
                                {category.distribution.expert > 0 && (
                                  <Box 
                                    sx={{ 
                                      width: `${category.distribution.expert}%`, 
                                      background: COLORS.error.main,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                                      {category.distribution.expert}%
                                    </Typography>
                                  </Box>
                                )}
                              </Stack>
                              <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Box sx={{ width: 12, height: 12, background: COLORS.success.main, borderRadius: RADIUS.xs }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>Easy</Typography>
                                </Stack>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Box sx={{ width: 12, height: 12, background: COLORS.info.main, borderRadius: RADIUS.xs }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>Medium</Typography>
                                </Stack>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Box sx={{ width: 12, height: 12, background: COLORS.warning.main, borderRadius: RADIUS.xs }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>Hard</Typography>
                                </Stack>
                                {category.distribution.expert > 0 && (
                                  <Stack direction="row" spacing={0.5} alignItems="center">
                                    <Box sx={{ width: 12, height: 12, background: COLORS.error.main, borderRadius: RADIUS.xs }} />
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>Expert</Typography>
                                  </Stack>
                                )}
                              </Stack>
                            </Box>
                          </Grid>

                          {/* Stats */}
                          <Grid item xs={12} md={3}>
                            <Stack spacing={1}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Complexity
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                  {category.avgComplexity}
                                </Typography>
                              </Stack>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Adaptive Mode
                                </Typography>
                                <Chip
                                  label={category.adaptiveEnabled ? 'Enabled' : 'Disabled'}
                                  size="small"
                                  sx={{
                                    background: category.adaptiveEnabled ? COLORS.success.bg : COLORS.error.bg,
                                    color: category.adaptiveEnabled ? COLORS.success.main : COLORS.error.main,
                                    fontWeight: 700,
                                    height: 20,
                                  }}
                                />
                              </Stack>
                            </Stack>
                          </Grid>
                        </Grid>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Adaptive Rules Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Adaptive Difficulty Rules
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    Add Rule
                  </SecondaryButton>
                </Stack>

                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Intelligent Adaptation</AlertTitle>
                  AI automatically adjusts question difficulty based on candidate performance in real-time.
                </Alert>

                <Grid container spacing={3}>
                  {ADAPTIVE_RULES.map((rule, i) => (
                    <Grid item xs={12} md={6} key={rule.id}>
                      <CategoryCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                                {rule.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mt: 0.5 }}>
                                {rule.description}
                              </Typography>
                            </Box>
                            <Switch
                              checked={rule.enabled}
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Rule Details */}
                          <Grid container spacing={2}>
                            <Grid item xs={12}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, fontWeight: 600 }}>
                                  TRIGGER
                                </Typography>
                                <Chip
                                  label={rule.trigger}
                                  sx={{ background: COLORS.info.bg, color: COLORS.info.main, width: 'fit-content' }}
                                />
                              </Stack>
                            </Grid>
                            <Grid item xs={12}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, fontWeight: 600 }}>
                                  ACTION
                                </Typography>
                                <Chip
                                  label={rule.action}
                                  sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, width: 'fit-content' }}
                                />
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Effectiveness */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Effectiveness
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                {rule.effectiveness}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={rule.effectiveness}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                              }}
                            />
                          </Box>

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Edit />}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              Edit Rule
                            </Button>
                          </Stack>
                        </Stack>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Global Adaptive Settings */}
                <CategoryCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Global Adaptive Settings
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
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
                          label={<Typography sx={{ color: '#fff' }}>Enable adaptive difficulty by default</Typography>}
                        />

                        <TextField
                          label="Min Questions Before Adaptation"
                          type="number"
                          defaultValue={3}
                          fullWidth
                          helperText="Wait for baseline performance"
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
                          label="Max Difficulty Jumps"
                          type="number"
                          defaultValue={2}
                          fullWidth
                          helperText="Prevent extreme adjustments"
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
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Stack spacing={2}>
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
                          label={<Typography sx={{ color: '#fff' }}>Cap difficulty at candidate level</Typography>}
                        />

                        <TextField
                          label="Adaptation Speed"
                          type="number"
                          defaultValue={50}
                          fullWidth
                          helperText="How quickly to adjust (0-100)"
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

                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Adaptation Strategy</InputLabel>
                          <Select
                            defaultValue="balanced"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="conservative">Conservative</MenuItem>
                            <MenuItem value="balanced">Balanced</MenuItem>
                            <MenuItem value="aggressive">Aggressive</MenuItem>
                          </Select>
                        </FormControl>
                      </Stack>
                    </Grid>
                  </Grid>
                </CategoryCard>
              </Stack>
            </Box>
          )}

          {/* Analytics Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Complexity Analytics
                </Typography>

                {/* Trends */}
                <CategoryCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Complexity Trends (Last 6 Months)
                  </Typography>
                  <Stack spacing={2}>
                    {COMPLEXITY_TRENDS.map((record, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', minWidth: 80 }}>
                              {record.month}
                            </Typography>
                            <Chip
                              label={`${record.successRate}% success`}
                              size="small"
                              sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                            />
                          </Stack>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            Complexity: {record.avgComplexity}
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={record.avgComplexity}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                          }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </CategoryCard>

                {/* Distribution Analysis */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Current Distribution
                      </Typography>
                      <Stack spacing={2}>
                        {COMPLEXITY_LEVELS.map((level) => (
                          <Box key={level.id}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {level.name}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {level.totalQuestions.toLocaleString()} questions
                                </Typography>
                                <Typography sx={{ color: level.color, fontWeight: 700 }}>
                                  {level.currentDistribution}%
                                </Typography>
                              </Stack>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={level.currentDistribution}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: level.color },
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
                        Performance by Level
                      </Typography>
                      <Stack spacing={2}>
                        {COMPLEXITY_LEVELS.map((level) => (
                          <Box key={level.id}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {level.name} Success Rate
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                {level.successRate}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={level.successRate}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.success.main },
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

        {/* Edit Level Dialog */}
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
          {selectedLevel && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Complexity: {selectedLevel.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Min Score"
                        type="number"
                        defaultValue={selectedLevel.scoreRange.min}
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
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="Max Score"
                        type="number"
                        defaultValue={selectedLevel.scoreRange.max}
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
                    </Grid>
                  </Grid>

                  <TextField
                    label="Target Distribution"
                    type="number"
                    defaultValue={selectedLevel.targetDistribution}
                    fullWidth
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
                    }}
                  />

                  {Math.abs(selectedLevel.recommended - selectedLevel.targetDistribution) > 1 && (
                    <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                      <AlertTitle>AI Recommendation</AlertTitle>
                      Based on performance data, we recommend setting distribution to {selectedLevel.recommended}%.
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
                    setSnackbar({ open: true, message: 'Complexity level updated', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Edit Category Dialog */}
        <Dialog
          open={categoryDialogOpen}
          onClose={() => setCategoryDialogOpen(false)}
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
                Edit Distribution: {selectedCategory.category}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Easy %"
                    type="number"
                    defaultValue={selectedCategory.distribution.easy}
                    fullWidth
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
                    }}
                  />

                  <TextField
                    label="Medium %"
                    type="number"
                    defaultValue={selectedCategory.distribution.medium}
                    fullWidth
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
                    }}
                  />

                  <TextField
                    label="Hard %"
                    type="number"
                    defaultValue={selectedCategory.distribution.hard}
                    fullWidth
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
                    }}
                  />

                  <TextField
                    label="Expert %"
                    type="number"
                    defaultValue={selectedCategory.distribution.expert}
                    fullWidth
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
                    }}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedCategory.adaptiveEnabled}
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable adaptive difficulty</Typography>}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setCategoryDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setCategoryDialogOpen(false);
                    setSnackbar({ open: true, message: 'Category distribution updated', severity: 'success' });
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

export default QuestionComplexity;