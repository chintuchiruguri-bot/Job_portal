/**
 * ============================================================
 * ⚖️ SCORING WEIGHTS - SUPER ADMIN AI PARAMETERS
 * ============================================================
 * Comprehensive scoring weight management with:
 * - Multi-category weight configuration
 * - Component-level weight distribution
 * - Criterion-specific adjustments
 * - Performance impact analysis
 * - Weight optimization algorithms
 * - Historical effectiveness tracking
 * - A/B testing support
 * - Real-time calibration
 * - Category priority settings
 * - Skill-based weighting
 * - Role-specific configurations
 * - Analytics dashboards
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
  Scale, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Psychology, Code, Lightbulb, BusinessCenter, RecordVoiceOver,
  Group, Star, TuneRounded, Calculate, Science, Extension,
  CompareArrows, Timeline, Percent, Equalizer, Functions,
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

const WeightCard = styled(Paper)({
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

// Mock Scoring Weight Data
const CATEGORY_WEIGHTS = [
  {
    id: 'technical',
    name: 'Technical Skills',
    icon: <Code />,
    description: 'Coding, algorithms, problem-solving',
    color: COLORS.primary.main,
    weight: 35,
    defaultWeight: 30,
    minWeight: 10,
    maxWeight: 50,
    impact: 'High',
    components: [
      { name: 'Code Quality', weight: 30, description: 'Clean, maintainable code' },
      { name: 'Algorithm Efficiency', weight: 25, description: 'Time/space complexity' },
      { name: 'Problem Solving', weight: 25, description: 'Approach and methodology' },
      { name: 'Edge Cases', weight: 20, description: 'Handling corner cases' },
    ],
    effectiveness: 87.3,
    avgScore: 74.2,
    totalAssessments: 8234,
    recommended: 37,
  },
  {
    id: 'behavioral',
    name: 'Behavioral',
    icon: <Psychology />,
    description: 'Communication, teamwork, adaptability',
    color: COLORS.success.main,
    weight: 25,
    defaultWeight: 25,
    minWeight: 10,
    maxWeight: 40,
    impact: 'High',
    components: [
      { name: 'Communication', weight: 30, description: 'Clarity and articulation' },
      { name: 'Leadership', weight: 25, description: 'Team guidance ability' },
      { name: 'Adaptability', weight: 25, description: 'Handling change' },
      { name: 'Collaboration', weight: 20, description: 'Teamwork skills' },
    ],
    effectiveness: 82.1,
    avgScore: 78.5,
    totalAssessments: 8234,
    recommended: 26,
  },
  {
    id: 'communication',
    name: 'Communication',
    icon: <RecordVoiceOver />,
    description: 'Clarity, presentation, articulation',
    color: COLORS.info.main,
    weight: 15,
    defaultWeight: 15,
    minWeight: 5,
    maxWeight: 30,
    impact: 'Medium',
    components: [
      { name: 'Verbal Clarity', weight: 35, description: 'Speaking effectiveness' },
      { name: 'Listening', weight: 25, description: 'Understanding questions' },
      { name: 'Presentation', weight: 25, description: 'Idea articulation' },
      { name: 'Written Skills', weight: 15, description: 'Documentation quality' },
    ],
    effectiveness: 79.8,
    avgScore: 76.3,
    totalAssessments: 8234,
    recommended: 16,
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    icon: <Lightbulb />,
    description: 'Analytical thinking, creativity',
    color: COLORS.warning.main,
    weight: 15,
    defaultWeight: 20,
    minWeight: 5,
    maxWeight: 35,
    impact: 'High',
    components: [
      { name: 'Analytical Thinking', weight: 35, description: 'Breaking down problems' },
      { name: 'Creativity', weight: 30, description: 'Innovative solutions' },
      { name: 'Critical Thinking', weight: 20, description: 'Evaluating options' },
      { name: 'Decision Making', weight: 15, description: 'Choosing best approach' },
    ],
    effectiveness: 85.6,
    avgScore: 71.8,
    totalAssessments: 8234,
    recommended: 18,
  },
  {
    id: 'cultural-fit',
    name: 'Cultural Fit',
    icon: <Group />,
    description: 'Values alignment, team dynamics',
    color: COLORS.secondary.main,
    weight: 10,
    defaultWeight: 10,
    minWeight: 5,
    maxWeight: 25,
    impact: 'Medium',
    components: [
      { name: 'Values Alignment', weight: 40, description: 'Company culture match' },
      { name: 'Work Style', weight: 30, description: 'Team compatibility' },
      { name: 'Growth Mindset', weight: 20, description: 'Learning attitude' },
      { name: 'Motivation', weight: 10, description: 'Drive and passion' },
    ],
    effectiveness: 76.4,
    avgScore: 81.2,
    totalAssessments: 8234,
    recommended: 9,
  },
];

const ROLE_PRESETS = [
  {
    name: 'Junior Developer',
    description: 'Entry-level technical role',
    weights: {
      technical: 40,
      behavioral: 20,
      communication: 15,
      problemSolving: 15,
      culturalFit: 10,
    },
    expectedOutcome: 'Strong technical focus with basic soft skills',
  },
  {
    name: 'Senior Developer',
    description: 'Experienced technical leadership',
    weights: {
      technical: 35,
      behavioral: 25,
      communication: 20,
      problemSolving: 15,
      culturalFit: 5,
    },
    expectedOutcome: 'Balanced technical and leadership skills',
  },
  {
    name: 'Engineering Manager',
    description: 'Technical leadership and team management',
    weights: {
      technical: 20,
      behavioral: 35,
      communication: 25,
      problemSolving: 10,
      culturalFit: 10,
    },
    expectedOutcome: 'Leadership and communication emphasis',
  },
  {
    name: 'Technical Architect',
    description: 'System design and architecture focus',
    weights: {
      technical: 45,
      behavioral: 15,
      communication: 20,
      problemSolving: 15,
      culturalFit: 5,
    },
    expectedOutcome: 'Heavy technical with design thinking',
  },
];

const OVERALL_METRICS = {
  totalWeight: 100,
  balanceScore: 92.3,
  effectiveness: 83.7,
  avgCandidateScore: 75.8,
  passRate: 68.3,
  totalAssessments: 8234,
};

const WEIGHT_HISTORY = [
  { month: '2024-12', effectiveness: 83.7, passRate: 68.3, avgScore: 75.8 },
  { month: '2024-11', effectiveness: 82.1, passRate: 67.1, avgScore: 74.2 },
  { month: '2024-10', effectiveness: 81.5, passRate: 66.8, avgScore: 73.9 },
  { month: '2024-09', effectiveness: 80.8, passRate: 65.4, avgScore: 73.1 },
  { month: '2024-08', effectiveness: 79.9, passRate: 64.2, avgScore: 72.5 },
  { month: '2024-07', effectiveness: 79.2, passRate: 63.8, avgScore: 71.8 },
];

const COMPONENT_ANALYSIS = [
  {
    category: 'Technical Skills',
    components: [
      { name: 'Code Quality', correlation: 0.89, importance: 'Critical' },
      { name: 'Algorithm Efficiency', correlation: 0.85, importance: 'High' },
      { name: 'Problem Solving', correlation: 0.82, importance: 'High' },
      { name: 'Edge Cases', correlation: 0.76, importance: 'Medium' },
    ],
  },
  {
    category: 'Behavioral',
    components: [
      { name: 'Communication', correlation: 0.88, importance: 'Critical' },
      { name: 'Leadership', correlation: 0.79, importance: 'High' },
      { name: 'Adaptability', correlation: 0.81, importance: 'High' },
      { name: 'Collaboration', correlation: 0.77, importance: 'Medium' },
    ],
  },
];

// Main Component
const ScoringWeights = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [presetDialogOpen, setPresetDialogOpen] = useState(false);
  const [componentDialogOpen, setComponentDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Scoring weights saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setEditDialogOpen(true);
  };

  const handleEditComponents = (category) => {
    setSelectedCategory(category);
    setComponentDialogOpen(true);
  };

  const handleApplyPreset = (preset) => {
    setSnackbar({ open: true, message: `Applied "${preset.name}" preset configuration`, severity: 'success' });
    setPresetDialogOpen(false);
    setHasChanges(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting scoring analytics...', severity: 'info' });
  };

  const handleOptimize = () => {
    setSnackbar({ open: true, message: 'Running weight optimization...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Optimization complete. Recommendations updated.', severity: 'success' });
    }, 2000);
  };

  const totalCurrentWeight = useMemo(() => {
    return CATEGORY_WEIGHTS.reduce((sum, cat) => sum + cat.weight, 0);
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Scale sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Scoring Weights
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure category and component scoring weights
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
                  Total Weight
                </Typography>
                <Typography sx={{ 
                  color: totalCurrentWeight === 100 ? COLORS.success.main : COLORS.error.main, 
                  fontWeight: 700, 
                  fontSize: '1.8rem' 
                }}>
                  {totalCurrentWeight}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Balance Score
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.balanceScore}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Effectiveness
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.effectiveness}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Score
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgCandidateScore}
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
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.passRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Assessments
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalAssessments.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Weight Validation Alert */}
        {totalCurrentWeight !== 100 && (
          <Alert severity="error" sx={{ mb: 3, background: alpha(COLORS.error.main, 0.1) }}>
            <AlertTitle>Weight Balance Error</AlertTitle>
            Total weights must equal 100%. Current total: {totalCurrentWeight}%. Please adjust category weights.
          </Alert>
        )}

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
            <Tab label="Category Weights" />
            <Tab label="Component Weights" />
            <Tab label="Role Presets" />
            <Tab label="Analytics" />
          </Tabs>

          {/* Category Weights Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Assessment Categories
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<TuneRounded />} onClick={() => setPresetDialogOpen(true)}>
                      Load Preset
                    </SecondaryButton>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                  </Stack>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Weight Configuration</AlertTitle>
                  Adjust the importance of each category. Total must equal 100%. AI recommendations are based on historical performance.
                </Alert>

                {/* Weight Distribution Visualization */}
                <CategoryCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Weight Distribution
                  </Typography>
                  <Stack direction="row" spacing={0} sx={{ height: 60, borderRadius: RADIUS.lg, overflow: 'hidden' }}>
                    {CATEGORY_WEIGHTS.map((category, i) => (
                      <Tooltip key={i} title={`${category.name}: ${category.weight}%`}>
                        <Box 
                          sx={{ 
                            width: `${category.weight}%`, 
                            background: category.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'scaleY(1.1)',
                            },
                          }}
                          onClick={() => handleEditCategory(category)}
                        >
                          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                            {category.weight}%
                          </Typography>
                        </Box>
                      </Tooltip>
                    ))}
                  </Stack>
                  <Stack direction="row" spacing={2} sx={{ mt: 2, flexWrap: 'wrap' }} useFlexGap>
                    {CATEGORY_WEIGHTS.map((category, i) => (
                      <Stack key={i} direction="row" spacing={0.5} alignItems="center">
                        <Box sx={{ width: 16, height: 16, background: category.color, borderRadius: RADIUS.xs }} />
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {category.name}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CategoryCard>

                {/* Category Cards */}
                <Grid container spacing={3}>
                  {CATEGORY_WEIGHTS.map((category, i) => (
                    <Grid item xs={12} md={6} key={category.id}>
                      <WeightCard 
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
                            <Box sx={{ textAlign: 'right' }}>
                              <Typography sx={{ color: category.color, fontWeight: 700, fontSize: '2.5rem', lineHeight: 1 }}>
                                {category.weight}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                weight %
                              </Typography>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Weight Range */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Allowed Range: {category.minWeight}% - {category.maxWeight}%
                              </Typography>
                              <Chip
                                label={`Impact: ${category.impact}`}
                                size="small"
                                sx={{
                                  background: category.impact === 'High' ? COLORS.error.bg : 
                                             category.impact === 'Medium' ? COLORS.warning.bg : COLORS.info.bg,
                                  color: category.impact === 'High' ? COLORS.error.main : 
                                         category.impact === 'Medium' ? COLORS.warning.main : COLORS.info.main,
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(category.weight / category.maxWeight) * 100}
                              sx={{
                                height: 8,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: category.color },
                              }}
                            />
                          </Box>

                          {/* Performance Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Effectiveness
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  {category.effectiveness}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Score
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  {category.avgScore}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Assessments
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                  {category.totalAssessments.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* AI Recommendation */}
                          {Math.abs(category.recommended - category.weight) > 2 && (
                            <>
                              <Divider sx={{ borderColor: COLORS.border.main }} />
                              <Alert 
                                severity="info" 
                                icon={<Lightbulb />}
                                sx={{ background: alpha(COLORS.info.main, 0.1) }}
                              >
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                  AI Recommendation: Adjust weight to {category.recommended}% for optimal balance
                                </Typography>
                              </Alert>
                            </>
                          )}

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Edit />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditCategory(category);
                              }}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              Edit Weight
                            </Button>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Settings />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditComponents(category);
                              }}
                              sx={{
                                color: COLORS.secondary.main,
                                borderColor: COLORS.secondary.main,
                                '&:hover': { borderColor: COLORS.secondary.main, background: COLORS.secondary.bg },
                              }}
                            >
                              Components
                            </Button>
                          </Stack>
                        </Stack>
                      </WeightCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Component Weights Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Component-Level Weights
                </Typography>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Granular Control</AlertTitle>
                  Configure sub-component weights within each category. Component weights must total 100% within each category.
                </Alert>

                {CATEGORY_WEIGHTS.map((category, i) => (
                  <CategoryCard key={category.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                    <Stack spacing={2}>
                      {/* Category Header */}
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ width: 48, height: 48, background: alpha(category.color, 0.15), color: category.color }}>
                          {category.icon}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                            {category.name}
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {category.components.length} components
                          </Typography>
                        </Box>
                        <Chip
                          label={`Category Weight: ${category.weight}%`}
                          sx={{ background: alpha(category.color, 0.15), color: category.color, fontWeight: 700 }}
                        />
                      </Stack>

                      <Divider sx={{ borderColor: COLORS.border.main }} />

                      {/* Components */}
                      <Stack spacing={1.5}>
                        {category.components.map((component, idx) => (
                          <Box key={idx}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {component.name}
                                </Typography>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {component.description}
                                </Typography>
                              </Box>
                              <Typography sx={{ color: category.color, fontWeight: 700, fontSize: '1.1rem', ml: 2 }}>
                                {component.weight}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={component.weight}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: category.color },
                              }}
                            />
                          </Box>
                        ))}
                      </Stack>

                      {/* Component Total */}
                      <Divider sx={{ borderColor: COLORS.border.main }} />
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Total Component Weight
                        </Typography>
                        <Typography sx={{ 
                          color: category.components.reduce((sum, c) => sum + c.weight, 0) === 100 ? 
                                 COLORS.success.main : COLORS.error.main, 
                          fontWeight: 700 
                        }}>
                          {category.components.reduce((sum, c) => sum + c.weight, 0)}%
                        </Typography>
                      </Stack>
                    </Stack>
                  </CategoryCard>
                ))}
              </Stack>
            </Box>
          )}

          {/* Role Presets Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Role-Specific Weight Presets
                </Typography>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Quick Configuration</AlertTitle>
                  Apply pre-configured weight sets optimized for different roles and positions.
                </Alert>

                <Grid container spacing={3}>
                  {ROLE_PRESETS.map((preset, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <CategoryCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {preset.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {preset.description}
                              </Typography>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Weight Distribution */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Weight Distribution
                            </Typography>
                            <Stack spacing={1}>
                              {Object.entries(preset.weights).map(([key, value]) => {
                                const category = CATEGORY_WEIGHTS.find(c => c.id === key);
                                return (
                                  <Stack key={key} direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                      {category?.name || key}
                                    </Typography>
                                    <Chip
                                      label={`${value}%`}
                                      size="small"
                                      sx={{ background: alpha(category?.color || COLORS.primary.main, 0.15), color: category?.color || COLORS.primary.main, fontWeight: 700 }}
                                    />
                                  </Stack>
                                );
                              })}
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Expected Outcome */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Expected Outcome
                            </Typography>
                            <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                              {preset.expectedOutcome}
                            </Typography>
                          </Box>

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
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Analytics Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Weight Effectiveness Analytics
                </Typography>

                {/* Historical Trends */}
                <CategoryCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Performance Trends (Last 6 Months)
                  </Typography>
                  <Stack spacing={2}>
                    {WEIGHT_HISTORY.map((record, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', minWidth: 80 }}>
                              {record.month}
                            </Typography>
                            <Chip
                              label={`${record.passRate}% pass rate`}
                              size="small"
                              sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                            />
                            <Chip
                              label={`Avg: ${record.avgScore}`}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </Stack>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            {record.effectiveness}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={record.effectiveness}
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

                {/* Component Correlation */}
                <Grid container spacing={3}>
                  {COMPONENT_ANALYSIS.map((analysis, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <CategoryCard>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                          {analysis.category} - Component Analysis
                        </Typography>
                        <Stack spacing={2}>
                          {analysis.components.map((component, idx) => (
                            <Box key={idx}>
                              <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                    {component.name}
                                  </Typography>
                                  <Chip
                                    label={component.importance}
                                    size="small"
                                    sx={{
                                      background: component.importance === 'Critical' ? COLORS.error.bg :
                                                 component.importance === 'High' ? COLORS.warning.bg : COLORS.info.bg,
                                      color: component.importance === 'Critical' ? COLORS.error.main :
                                             component.importance === 'High' ? COLORS.warning.main : COLORS.info.main,
                                      fontWeight: 700,
                                      height: 20,
                                    }}
                                  />
                                </Stack>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {component.correlation}
                                </Typography>
                              </Stack>
                              <LinearProgress
                                variant="determinate"
                                value={component.correlation * 100}
                                sx={{
                                  height: 6,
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
                  ))}
                </Grid>

                {/* Summary Stats */}
                <CategoryCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Overall Performance
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={3}>
                      <Stack spacing={0.5}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          System Effectiveness
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                          {OVERALL_METRICS.effectiveness}%
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Stack spacing={0.5}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Balance Score
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '2rem' }}>
                          {OVERALL_METRICS.balanceScore}%
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Stack spacing={0.5}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Avg Candidate Score
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '2rem' }}>
                          {OVERALL_METRICS.avgCandidateScore}
                        </Typography>
                      </Stack>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Stack spacing={0.5}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Pass Rate
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '2rem' }}>
                          {OVERALL_METRICS.passRate}%
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>
                </CategoryCard>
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
                Edit Weight: {selectedCategory.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Box>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 2 }}>
                      Category Weight: {selectedCategory.weight}%
                    </Typography>
                    <Slider
                      defaultValue={selectedCategory.weight}
                      min={selectedCategory.minWeight}
                      max={selectedCategory.maxWeight}
                      step={1}
                      onChange={() => setHasChanges(true)}
                      valueLabelDisplay="auto"
                      sx={{
                        color: selectedCategory.color,
                        '& .MuiSlider-thumb': { width: 24, height: 24 },
                      }}
                    />
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Min: {selectedCategory.minWeight}%
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Max: {selectedCategory.maxWeight}%
                      </Typography>
                    </Stack>
                  </Box>

                  {Math.abs(selectedCategory.recommended - selectedCategory.weight) > 2 && (
                    <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                      <AlertTitle>AI Recommendation</AlertTitle>
                      Based on performance data, we recommend {selectedCategory.recommended}% for optimal balance and effectiveness.
                    </Alert>
                  )}

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                      Performance Metrics
                    </Typography>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Effectiveness
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          {selectedCategory.effectiveness}%
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Average Score
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                          {selectedCategory.avgScore}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Box>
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
                    setSnackbar({ open: true, message: 'Category weight updated', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Edit Components Dialog */}
        <Dialog
          open={componentDialogOpen}
          onClose={() => setComponentDialogOpen(false)}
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
          {selectedCategory && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Components: {selectedCategory.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    Component weights must total 100% within the category.
                  </Alert>

                  {selectedCategory.components.map((component, idx) => (
                    <Box key={idx}>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                        {component.name}
                      </Typography>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 1 }}>
                        {component.description}
                      </Typography>
                      <Slider
                        defaultValue={component.weight}
                        min={0}
                        max={100}
                        step={5}
                        onChange={() => setHasChanges(true)}
                        valueLabelDisplay="auto"
                        valueLabelFormat={(value) => `${value}%`}
                        sx={{
                          color: selectedCategory.color,
                          '& .MuiSlider-thumb': { width: 20, height: 20 },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setComponentDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setComponentDialogOpen(false);
                    setSnackbar({ open: true, message: 'Component weights updated', severity: 'success' });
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
            Load Weight Preset
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={2}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                Loading a preset will override all current weight values.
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
                  {ROLE_PRESETS.map((preset, i) => (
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
            onClose={() => setSnackbar({ ...snackbar, open: false})}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default ScoringWeights;