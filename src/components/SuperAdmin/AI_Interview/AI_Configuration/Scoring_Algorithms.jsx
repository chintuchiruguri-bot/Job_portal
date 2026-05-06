/**
 * ============================================================
 * ⚖️ SCORING - SUPER ADMIN AI CONFIGURATION
 * ============================================================
 * Complete scoring system configuration with:
 * - Scoring methodology setup
 * - Weight distribution by question type
 * - Auto-scoring vs Manual review settings
 * - Pass/fail thresholds
 * - Scoring criteria management
 * - Performance benchmarks
 * - Score normalization
 * - Rubric templates
 * - AI scoring confidence levels
 * - Score calibration tools
 * - Analytics and insights
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Dialog, DialogTitle, DialogContent, DialogActions, FormControl,
  InputLabel, Select, MenuItem, Slider, Switch, Tabs, Tab, LinearProgress,
  List, ListItem, ListItemText, ListItemAvatar, ListItemSecondaryAction,
  Accordion, AccordionSummary, AccordionDetails, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Radio, RadioGroup, FormControlLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment, Add, Save, Close, ExpandMore, Visibility, Edit, Delete,
  TrendingUp, Speed, CheckCircle, Warning, Error as ErrorIcon, Settings,
  Psychology, Code, Description, Architecture, Timer, Star, BarChart,
  Timeline, Analytics, Science, Tune, CompareArrows, AutoFixHigh,
  VerifiedUser, Flag, Info, Grade, School, WorkspacePremium, EmojiEvents,
  Refresh, CloudDownload, Insights, TrackChanges, LinearScale, Percent,
  Functions, Calculate, Balance, TrendingFlat, ShowChart, PieChart,
} from '@mui/icons-material';

// Design System (same as previous pages)
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.5}`;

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
    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '20px',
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

const ConfigCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.light,
  },
});

const WeightSlider = styled(Slider)({
  color: COLORS.primary.main,
  height: 8,
  '& .MuiSlider-thumb': {
    width: 20,
    height: 20,
    background: COLORS.primary.main,
    '&:hover': {
      boxShadow: `0 0 0 8px ${alpha(COLORS.primary.main, 0.16)}`,
    },
  },
  '& .MuiSlider-track': {
    background: GRADIENTS.primary,
  },
  '& .MuiSlider-rail': {
    background: COLORS.background.secondary,
  },
});

const ProgressBar = styled(Box)(({ progress, color = COLORS.primary.main }) => ({
  width: '100%',
  height: 12,
  borderRadius: RADIUS.sm,
  background: COLORS.background.secondary,
  overflow: 'hidden',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: `${progress}%`,
    height: '100%',
    background: color,
    transition: 'width 0.5s ease',
  },
}));

const ModernTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: RADIUS.md,
    background: COLORS.background.secondary,
    color: '#fff',
    '& fieldset': { borderColor: COLORS.border.main },
    '&:hover fieldset': { borderColor: COLORS.border.light },
    '&.Mui-focused fieldset': { borderColor: COLORS.primary.main, borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
  '& .MuiInputBase-input': { color: '#fff' },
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

// Mock Scoring Configuration Data
const SCORING_METHODS = [
  {
    id: 'weighted-average',
    name: 'Weighted Average',
    description: 'Questions weighted by difficulty and importance',
    formula: 'Score = Σ(Question Points × Weight) / Total Possible',
    recommended: true,
  },
  {
    id: 'percentile',
    name: 'Percentile Ranking',
    description: 'Score based on performance relative to other candidates',
    formula: 'Score = Percentile Rank × 100',
    recommended: false,
  },
  {
    id: 'pass-fail',
    name: 'Pass/Fail Binary',
    description: 'Simple pass or fail based on threshold',
    formula: 'Pass if Score ≥ Threshold, else Fail',
    recommended: false,
  },
  {
    id: 'normalized',
    name: 'Normalized Scoring',
    description: 'Scores normalized to 0-100 scale with curve',
    formula: 'Score = (Raw Score - Min) / (Max - Min) × 100',
    recommended: false,
  },
];

const QUESTION_TYPE_WEIGHTS = [
  {
    type: 'mcq',
    name: 'Multiple Choice',
    icon: <Code />,
    defaultWeight: 20,
    currentWeight: 20,
    autoScoring: true,
    color: COLORS.primary.main,
  },
  {
    type: 'coding',
    name: 'Coding Challenge',
    icon: <Code />,
    defaultWeight: 40,
    currentWeight: 35,
    autoScoring: true,
    color: COLORS.success.main,
  },
  {
    type: 'essay',
    name: 'Essay/Descriptive',
    icon: <Description />,
    defaultWeight: 25,
    currentWeight: 30,
    autoScoring: false,
    color: COLORS.info.main,
  },
  {
    type: 'system-design',
    name: 'System Design',
    icon: <Architecture />,
    defaultWeight: 15,
    currentWeight: 15,
    autoScoring: false,
    color: COLORS.secondary.main,
  },
];

const AUTO_SCORING_CONFIG = {
  mcq: {
    enabled: true,
    accuracy: 100,
    reviewRequired: false,
  },
  coding: {
    enabled: true,
    accuracy: 95,
    reviewRequired: true,
    reviewThreshold: 70,
  },
  essay: {
    enabled: true,
    accuracy: 78,
    reviewRequired: true,
    reviewThreshold: 60,
  },
  'system-design': {
    enabled: false,
    accuracy: 65,
    reviewRequired: true,
    reviewThreshold: 50,
  },
};

const RUBRIC_CRITERIA = [
  {
    id: 'technical-accuracy',
    name: 'Technical Accuracy',
    weight: 30,
    description: 'Correctness of technical concepts and implementation',
    levels: [
      { score: 100, label: 'Excellent', description: 'Completely accurate with best practices' },
      { score: 75, label: 'Good', description: 'Mostly accurate with minor issues' },
      { score: 50, label: 'Fair', description: 'Some inaccuracies or misconceptions' },
      { score: 25, label: 'Poor', description: 'Major technical errors' },
      { score: 0, label: 'No Response', description: 'No answer or completely incorrect' },
    ],
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    weight: 25,
    description: 'Approach to solving the problem',
    levels: [
      { score: 100, label: 'Excellent', description: 'Optimal solution with clear reasoning' },
      { score: 75, label: 'Good', description: 'Working solution with good approach' },
      { score: 50, label: 'Fair', description: 'Solution works but inefficient' },
      { score: 25, label: 'Poor', description: 'Incomplete or flawed solution' },
      { score: 0, label: 'No Response', description: 'No solution provided' },
    ],
  },
  {
    id: 'code-quality',
    name: 'Code Quality',
    weight: 20,
    description: 'Code organization, readability, and best practices',
    levels: [
      { score: 100, label: 'Excellent', description: 'Clean, well-organized, documented' },
      { score: 75, label: 'Good', description: 'Readable with minor improvements needed' },
      { score: 50, label: 'Fair', description: 'Functional but poor organization' },
      { score: 25, label: 'Poor', description: 'Difficult to read or understand' },
      { score: 0, label: 'No Response', description: 'No code provided' },
    ],
  },
  {
    id: 'communication',
    name: 'Communication',
    weight: 15,
    description: 'Clarity of explanation and documentation',
    levels: [
      { score: 100, label: 'Excellent', description: 'Clear, concise, well-explained' },
      { score: 75, label: 'Good', description: 'Understandable with good detail' },
      { score: 50, label: 'Fair', description: 'Adequate but could be clearer' },
      { score: 25, label: 'Poor', description: 'Unclear or confusing' },
      { score: 0, label: 'No Response', description: 'No explanation provided' },
    ],
  },
  {
    id: 'efficiency',
    name: 'Efficiency',
    weight: 10,
    description: 'Time and space complexity considerations',
    levels: [
      { score: 100, label: 'Excellent', description: 'Optimal complexity achieved' },
      { score: 75, label: 'Good', description: 'Good complexity with minor improvements' },
      { score: 50, label: 'Fair', description: 'Acceptable but not optimal' },
      { score: 25, label: 'Poor', description: 'Inefficient approach' },
      { score: 0, label: 'No Response', description: 'No consideration given' },
    ],
  },
];

// Main Component
const Scoring = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [scoringMethod, setScoringMethod] = useState('weighted-average');
  const [passingScore, setPassingScore] = useState(70);
  const [questionWeights, setQuestionWeights] = useState(QUESTION_TYPE_WEIGHTS);
  const [autoScoringEnabled, setAutoScoringEnabled] = useState(true);
  const [criteriaDialogOpen, setCriteriaDialogOpen] = useState(false);
  const [selectedCriteria, setSelectedCriteria] = useState(null);

  // Statistics
  const stats = useMemo(() => {
    const avgAccuracy = Object.values(AUTO_SCORING_CONFIG).reduce((acc, config) => acc + config.accuracy, 0) / 4;
    const autoScoringTypes = Object.values(AUTO_SCORING_CONFIG).filter(c => c.enabled).length;
    const totalWeight = questionWeights.reduce((acc, w) => acc + w.currentWeight, 0);

    return {
      avgAccuracy: avgAccuracy.toFixed(1),
      autoScoringTypes,
      passingScore,
      totalWeight,
    };
  }, [passingScore, questionWeights]);

  // Calculate total weight
  const totalWeight = useMemo(() => {
    return questionWeights.reduce((acc, w) => acc + w.currentWeight, 0);
  }, [questionWeights]);

  // Handlers
  const handleWeightChange = (type, newValue) => {
    setQuestionWeights(prev => 
      prev.map(w => w.type === type ? { ...w, currentWeight: newValue } : w)
    );
  };

  const handleResetWeights = () => {
    setQuestionWeights(prev => 
      prev.map(w => ({ ...w, currentWeight: w.defaultWeight }))
    );
    setSnackbar({ open: true, message: 'Weights reset to defaults', severity: 'info' });
  };

  const handleSaveConfiguration = () => {
    if (Math.abs(totalWeight - 100) > 0.1) {
      setSnackbar({ open: true, message: 'Total weight must equal 100%', severity: 'error' });
      return;
    }
    setSnackbar({ open: true, message: 'Scoring configuration saved successfully!', severity: 'success' });
  };

  const handleViewCriteria = (criteria) => {
    setSelectedCriteria(criteria);
    setCriteriaDialogOpen(true);
  };

  // Render Criteria Dialog
  const renderCriteriaDialog = () => (
    <Dialog
      open={criteriaDialogOpen}
      onClose={() => setCriteriaDialogOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: COLORS.background.paper,
          borderRadius: RADIUS.xl,
          border: `1px solid ${COLORS.border.main}`,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            {selectedCriteria?.name}
          </Typography>
          <IconButton onClick={() => setCriteriaDialogOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="body2" sx={{ color: COLORS.text.secondary, mb: 2 }}>
              {selectedCriteria?.description}
            </Typography>
            <Chip 
              label={`Weight: ${selectedCriteria?.weight}%`} 
              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
            />
          </Box>

          <Divider sx={{ borderColor: COLORS.border.main }} />

          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Scoring Levels
            </Typography>
            <Stack spacing={2}>
              {selectedCriteria?.levels?.map((level, i) => (
                <Paper 
                  key={i} 
                  sx={{ 
                    p: 2.5, 
                    background: COLORS.background.secondary, 
                    border: `1px solid ${COLORS.border.main}`,
                    borderLeft: `4px solid ${level.score >= 75 ? COLORS.success.main : level.score >= 50 ? COLORS.warning.main : COLORS.error.main}`,
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                      {level.label}
                    </Typography>
                    <Chip 
                      label={`${level.score} points`}
                      size="small"
                      sx={{ 
                        background: level.score >= 75 ? COLORS.success.bg : level.score >= 50 ? COLORS.warning.bg : COLORS.error.bg,
                        color: level.score >= 75 ? COLORS.success.main : level.score >= 50 ? COLORS.warning.main : COLORS.error.main,
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    {level.description}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setCriteriaDialogOpen(false)}>
          Close
        </SecondaryButton>
        <PrimaryButton startIcon={<Edit />}>
          Edit Criteria
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <Assessment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Scoring Configuration
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure AI scoring methodology and criteria
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleResetWeights}>
                  Reset
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSaveConfiguration}>
                  Save Config
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'AI Accuracy', value: `${stats.avgAccuracy}%`, icon: <VerifiedUser />, color: COLORS.success.main },
            { label: 'Auto-Scoring Types', value: `${stats.autoScoringTypes}/4`, icon: <AutoFixHigh />, color: COLORS.primary.main },
            { label: 'Passing Score', value: `${stats.passingScore}%`, icon: <Grade />, color: COLORS.warning.main },
            { label: 'Total Weight', value: `${stats.totalWeight}%`, icon: <Balance />, color: totalWeight === 100 ? COLORS.success.main : COLORS.error.main },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Avatar sx={{ width: 44, height: 44, background: alpha(stat.color, 0.15), color: stat.color, mb: 1.5 }}>
                  {stat.icon}
                </Avatar>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {stat.label}
                </Typography>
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
            <Tab label="Scoring Method" />
            <Tab label="Question Weights" />
            <Tab label="Auto-Scoring" />
            <Tab label="Rubrics & Criteria" />
          </Tabs>

          {/* Scoring Method Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Stack spacing={3}>
                    <Box>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Select Scoring Methodology
                      </Typography>
                      <RadioGroup value={scoringMethod} onChange={(e) => setScoringMethod(e.target.value)}>
                        <Stack spacing={2}>
                          {SCORING_METHODS.map((method) => (
                            <Paper 
                              key={method.id} 
                              sx={{ 
                                p: 2.5, 
                                background: scoringMethod === method.id ? alpha(COLORS.primary.main, 0.1) : COLORS.background.secondary,
                                border: `2px solid ${scoringMethod === method.id ? COLORS.primary.main : COLORS.border.main}`,
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                '&:hover': { borderColor: COLORS.primary.light },
                              }}
                              onClick={() => setScoringMethod(method.id)}
                            >
                              <Stack direction="row" spacing={2} alignItems="flex-start">
                                <Radio checked={scoringMethod === method.id} sx={{ mt: -0.5 }} />
                                <Box sx={{ flex: 1 }}>
                                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                                    <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                      {method.name}
                                    </Typography>
                                    {method.recommended && (
                                      <Chip 
                                        label="Recommended" 
                                        size="small"
                                        icon={<Star />}
                                        sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                                      />
                                    )}
                                  </Stack>
                                  <Typography variant="body2" sx={{ color: COLORS.text.secondary, mb: 1 }}>
                                    {method.description}
                                  </Typography>
                                  <Paper sx={{ p: 1.5, background: COLORS.background.paper, border: `1px solid ${COLORS.border.main}` }}>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, fontFamily: 'monospace' }}>
                                      Formula: {method.formula}
                                    </Typography>
                                  </Paper>
                                </Box>
                              </Stack>
                            </Paper>
                          ))}
                        </Stack>
                      </RadioGroup>
                    </Box>

                    <Box>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Pass/Fail Threshold
                      </Typography>
                      <ConfigCard>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              Passing Score
                            </Typography>
                            <Chip 
                              label={`${passingScore}%`}
                              sx={{ 
                                background: COLORS.success.bg, 
                                color: COLORS.success.main,
                                fontSize: '1rem',
                                height: 36,
                                fontWeight: 700,
                              }}
                            />
                          </Stack>
                          <WeightSlider
                            value={passingScore}
                            onChange={(e, v) => setPassingScore(v)}
                            min={40}
                            max={90}
                            step={5}
                            marks={[
                              { value: 40, label: '40%' },
                              { value: 60, label: '60%' },
                              { value: 70, label: '70%' },
                              { value: 80, label: '80%' },
                              { value: 90, label: '90%' },
                            ]}
                          />
                          <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                            Candidates scoring below {passingScore}% will be marked as "Failed"
                          </Alert>
                        </Stack>
                      </ConfigCard>
                    </Box>
                  </Stack>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Stack spacing={3}>
                    <ConfigCard>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Performance Benchmarks
                      </Typography>
                      <Stack spacing={2}>
                        {[
                          { label: 'Excellent', range: '90-100%', color: COLORS.success.main },
                          { label: 'Good', range: '75-89%', color: COLORS.info.main },
                          { label: 'Average', range: '60-74%', color: COLORS.warning.main },
                          { label: 'Below Average', range: '40-59%', color: COLORS.error.main },
                        ].map((benchmark, i) => (
                          <Paper key={i} sx={{ p: 2, background: alpha(benchmark.color, 0.05), border: `1px solid ${benchmark.color}` }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {benchmark.label}
                              </Typography>
                              <Chip 
                                label={benchmark.range}
                                size="small"
                                sx={{ background: alpha(benchmark.color, 0.15), color: benchmark.color, fontWeight: 700 }}
                              />
                            </Stack>
                          </Paper>
                        ))}
                      </Stack>
                    </ConfigCard>

                    <Alert severity="success" icon={<EmojiEvents />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                      <AlertTitle sx={{ fontWeight: 700 }}>Best Practice</AlertTitle>
                      Use weighted average for most accurate results across different question types
                    </Alert>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Question Weights Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      Question Type Weights
                    </Typography>
                    <Chip 
                      label={`Total: ${totalWeight}%`}
                      sx={{ 
                        background: totalWeight === 100 ? COLORS.success.bg : COLORS.error.bg,
                        color: totalWeight === 100 ? COLORS.success.main : COLORS.error.main,
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                  {totalWeight !== 100 && (
                    <Alert severity="warning" sx={{ mb: 3, background: alpha(COLORS.warning.main, 0.1) }}>
                      <AlertTitle>Warning</AlertTitle>
                      Total weight must equal 100%. Current total: {totalWeight}%
                    </Alert>
                  )}
                </Box>

                <Grid container spacing={3}>
                  {questionWeights.map((weight, i) => (
                    <Grid item xs={12} md={6} key={weight.type}>
                      <ConfigCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2.5}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(weight.color, 0.15), color: weight.color }}>
                              {weight.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {weight.name}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Chip 
                                  label={weight.autoScoring ? 'Auto-Scoring' : 'Manual Review'}
                                  size="small"
                                  icon={weight.autoScoring ? <AutoFixHigh /> : <Psychology />}
                                  sx={{ 
                                    background: weight.autoScoring ? COLORS.success.bg : COLORS.warning.bg,
                                    color: weight.autoScoring ? COLORS.success.main : COLORS.warning.main,
                                  }}
                                />
                              </Stack>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
                              <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                                Weight
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                                {weight.currentWeight}%
                              </Typography>
                            </Stack>
                            <WeightSlider
                              value={weight.currentWeight}
                              onChange={(e, v) => handleWeightChange(weight.type, v)}
                              min={0}
                              max={100}
                              step={5}
                              marks={[
                                { value: 0, label: '0%' },
                                { value: 50, label: '50%' },
                                { value: 100, label: '100%' },
                              ]}
                            />
                          </Box>

                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Default: {weight.defaultWeight}%
                            </Typography>
                            <Button 
                              size="small" 
                              onClick={() => handleWeightChange(weight.type, weight.defaultWeight)}
                              sx={{ color: COLORS.primary.main, textTransform: 'none' }}
                            >
                              Reset
                            </Button>
                          </Stack>
                        </Stack>
                      </ConfigCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Auto-Scoring Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Automated Scoring Configuration
                  </Typography>
                  <FormControlLabel
                    control={
                      <Switch 
                        checked={autoScoringEnabled} 
                        onChange={(e) => setAutoScoringEnabled(e.target.checked)}
                      />
                    }
                    label={
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        Enable Auto-Scoring
                      </Typography>
                    }
                  />
                </Stack>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Question Type</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>AI Accuracy</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Manual Review</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Review Threshold</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {Object.entries(AUTO_SCORING_CONFIG).map(([type, config]) => {
                        const typeInfo = QUESTION_TYPE_WEIGHTS.find(w => w.type === type);
                        return (
                          <TableRow key={type} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                            <TableCell>
                              <Stack direction="row" spacing={1.5} alignItems="center">
                                <Avatar sx={{ width: 36, height: 36, background: alpha(typeInfo.color, 0.15), color: typeInfo.color }}>
                                  {typeInfo.icon}
                                </Avatar>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {typeInfo.name}
                                </Typography>
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Switch checked={config.enabled} disabled={!autoScoringEnabled} />
                            </TableCell>
                            <TableCell>
                              <Stack spacing={0.5}>
                                <Stack direction="row" justifyContent="space-between">
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Accuracy
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                    {config.accuracy}%
                                  </Typography>
                                </Stack>
                                <ProgressBar 
                                  progress={config.accuracy} 
                                  color={config.accuracy >= 90 ? COLORS.success.main : config.accuracy >= 70 ? COLORS.warning.main : COLORS.error.main}
                                />
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Chip 
                                label={config.reviewRequired ? 'Required' : 'Not Required'}
                                size="small"
                                sx={{ 
                                  background: config.reviewRequired ? COLORS.warning.bg : COLORS.success.bg,
                                  color: config.reviewRequired ? COLORS.warning.main : COLORS.success.main,
                                }}
                              />
                            </TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                              {config.reviewThreshold ? `< ${config.reviewThreshold}%` : 'N/A'}
                            </TableCell>
                            <TableCell>
                              <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                <Settings />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Alert severity="info" icon={<Info />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>How Auto-Scoring Works</AlertTitle>
                  <Typography variant="body2">
                    AI automatically scores responses based on predefined criteria. Responses below the review threshold are flagged for manual review to ensure accuracy.
                  </Typography>
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Rubrics & Criteria Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Scoring Rubrics & Criteria
                  </Typography>
                  <PrimaryButton startIcon={<Add />}>
                    Add Criteria
                  </PrimaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {RUBRIC_CRITERIA.map((criteria, i) => (
                    <Grid item xs={12} md={6} key={criteria.id}>
                      <ConfigCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {criteria.name}
                              </Typography>
                              <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                                {criteria.description}
                              </Typography>
                            </Box>
                            <Chip 
                              label={`${criteria.weight}%`}
                              sx={{ 
                                background: COLORS.primary.bg, 
                                color: COLORS.primary.main,
                                fontWeight: 700,
                                minWidth: 60,
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Scoring Levels: {criteria.levels.length}
                            </Typography>
                            <Stack direction="row" spacing={0.5}>
                              {criteria.levels.slice(0, 3).map((level, idx) => (
                                <Chip 
                                  key={idx}
                                  label={level.label}
                                  size="small"
                                  sx={{ 
                                    background: alpha(level.score >= 75 ? COLORS.success.main : level.score >= 50 ? COLORS.warning.main : COLORS.error.main, 0.15),
                                    color: level.score >= 75 ? COLORS.success.main : level.score >= 50 ? COLORS.warning.main : COLORS.error.main,
                                  }}
                                />
                              ))}
                              {criteria.levels.length > 3 && (
                                <Chip label={`+${criteria.levels.length - 3}`} size="small" sx={{ background: COLORS.background.secondary }} />
                              )}
                            </Stack>
                          </Box>

                          <Stack direction="row" spacing={1}>
                            <SecondaryButton fullWidth size="small" startIcon={<Visibility />} onClick={() => handleViewCriteria(criteria)}>
                              View Details
                            </SecondaryButton>
                            <IconButton size="small" sx={{ color: COLORS.info.main }}>
                              <Edit />
                            </IconButton>
                            <IconButton size="small" sx={{ color: COLORS.error.main }}>
                              <Delete />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </ConfigCard>
                    </Grid>
                  ))}
                </Grid>

                <Alert severity="success" icon={<WorkspacePremium />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Rubric Guidelines</AlertTitle>
                  <Typography variant="body2">
                    Clear rubrics ensure consistent scoring across all interviews. Each criterion should have well-defined levels with specific descriptions.
                  </Typography>
                </Alert>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Criteria Dialog */}
        {renderCriteriaDialog()}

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

export default Scoring;