/**
 * ============================================================
 * 🤖 AI PERFORMANCE - SUPER ADMIN INTERVIEW ANALYTICS
 * ============================================================
 * Comprehensive AI system performance analytics with:
 * - AI model accuracy tracking
 * - Response quality metrics
 * - Question relevance scoring
 * - Bias detection & mitigation
 * - Response time analysis
 * - Candidate satisfaction metrics
 * - Evaluation accuracy
 * - Model version comparison
 * - Natural language processing stats
 * - Adaptive difficulty performance
 * - AI recommendation accuracy
 * - System reliability tracking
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
  Psychology, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  SmartToy, AutoAwesome, BubbleChart, Memory, Science,
  Insights, ModelTraining, Biotech, Analytics, Token,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter,
} from 'recharts';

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
  ai: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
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

const MetricCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const ChartCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '24px',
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

// Mock Data
const AI_PERFORMANCE_TREND = [
  { month: 'Jan', accuracy: 88.4, responseQuality: 86.2, relevance: 89.1, satisfaction: 4.3, uptime: 99.2 },
  { month: 'Feb', accuracy: 89.1, responseQuality: 87.3, relevance: 89.8, satisfaction: 4.4, uptime: 99.4 },
  { month: 'Mar', accuracy: 90.2, responseQuality: 88.6, relevance: 90.5, satisfaction: 4.5, uptime: 99.5 },
  { month: 'Apr', accuracy: 91.3, responseQuality: 89.8, relevance: 91.2, satisfaction: 4.6, uptime: 99.6 },
  { month: 'May', accuracy: 92.1, responseQuality: 90.7, relevance: 91.9, satisfaction: 4.6, uptime: 99.7 },
  { month: 'Jun', accuracy: 92.8, responseQuality: 91.5, relevance: 92.4, satisfaction: 4.7, uptime: 99.7 },
  { month: 'Jul', accuracy: 93.4, responseQuality: 92.1, relevance: 93.0, satisfaction: 4.7, uptime: 99.8 },
  { month: 'Aug', accuracy: 93.9, responseQuality: 92.6, relevance: 93.5, satisfaction: 4.8, uptime: 99.8 },
  { month: 'Sep', accuracy: 94.3, responseQuality: 93.1, relevance: 93.9, satisfaction: 4.8, uptime: 99.8 },
  { month: 'Oct', accuracy: 94.7, responseQuality: 93.5, relevance: 94.3, satisfaction: 4.8, uptime: 99.9 },
  { month: 'Nov', accuracy: 95.1, responseQuality: 93.9, relevance: 94.6, satisfaction: 4.9, uptime: 99.9 },
  { month: 'Dec', accuracy: 95.4, responseQuality: 94.2, relevance: 94.9, satisfaction: 4.9, uptime: 99.9 },
];

const MODEL_COMPARISON = [
  { 
    model: 'GPT-4 Turbo', 
    version: 'v2.5', 
    accuracy: 95.4, 
    speed: 1.2, 
    cost: 0.03, 
    usage: 62.3,
    status: 'Active',
    color: COLORS.primary.main,
  },
  { 
    model: 'Claude 3.5 Sonnet', 
    version: 'v1.8', 
    accuracy: 94.8, 
    speed: 0.9, 
    cost: 0.025, 
    usage: 28.7,
    status: 'Active',
    color: COLORS.success.main,
  },
  { 
    model: 'Custom Fine-tuned', 
    version: 'v3.2', 
    accuracy: 93.2, 
    speed: 1.5, 
    cost: 0.02, 
    usage: 6.8,
    status: 'Beta',
    color: COLORS.info.main,
  },
  { 
    model: 'Legacy Model', 
    version: 'v1.0', 
    accuracy: 88.4, 
    speed: 2.1, 
    cost: 0.015, 
    usage: 2.2,
    status: 'Deprecated',
    color: COLORS.warning.main,
  },
];

const RESPONSE_TIME_DATA = [
  { percentile: 'p50', time: 0.8, target: 1.0 },
  { percentile: 'p75', time: 1.2, target: 1.5 },
  { percentile: 'p90', time: 1.8, target: 2.0 },
  { percentile: 'p95', time: 2.4, target: 2.5 },
  { percentile: 'p99', time: 3.6, target: 4.0 },
];

const QUESTION_QUALITY = [
  { category: 'Technical Accuracy', score: 96.2, samples: 5601, trend: 2.4 },
  { category: 'Relevance', score: 94.9, samples: 8967, trend: 3.1 },
  { category: 'Clarity', score: 93.7, samples: 8967, trend: 2.8 },
  { category: 'Difficulty Calibration', score: 92.4, samples: 8967, trend: 4.2 },
  { category: 'Contextual Understanding', score: 91.8, samples: 8967, trend: 3.6 },
  { category: 'Follow-up Quality', score: 90.6, samples: 4234, trend: 2.9 },
];

const BIAS_DETECTION = [
  { type: 'Gender Bias', detected: 12, prevented: 12, rate: 0.13, severity: 'Low' },
  { type: 'Racial Bias', detected: 8, prevented: 8, rate: 0.09, severity: 'Low' },
  { type: 'Age Bias', detected: 5, prevented: 5, rate: 0.06, severity: 'Low' },
  { type: 'Educational Bias', detected: 18, prevented: 16, rate: 0.20, severity: 'Low' },
  { type: 'Geographic Bias', detected: 3, prevented: 3, rate: 0.03, severity: 'Very Low' },
];

const EVALUATION_ACCURACY = [
  { metric: 'Score Precision', accuracy: 94.7, variance: 2.3, confidence: 97.2 },
  { metric: 'Ranking Accuracy', accuracy: 92.8, variance: 3.1, confidence: 95.4 },
  { metric: 'Pass/Fail Decision', accuracy: 96.4, variance: 1.8, confidence: 98.1 },
  { metric: 'Skill Assessment', accuracy: 91.5, variance: 3.8, confidence: 94.6 },
  { metric: 'Culture Fit Prediction', accuracy: 88.9, variance: 4.6, confidence: 91.8 },
];

const NLP_METRICS = [
  { metric: 'Intent Recognition', accuracy: 97.2, f1Score: 0.96 },
  { metric: 'Entity Extraction', accuracy: 95.8, f1Score: 0.94 },
  { metric: 'Sentiment Analysis', accuracy: 94.3, f1Score: 0.93 },
  { metric: 'Topic Classification', accuracy: 96.5, f1Score: 0.95 },
  { metric: 'Context Preservation', accuracy: 93.7, f1Score: 0.92 },
];

const ADAPTIVE_DIFFICULTY = [
  { level: 'Too Easy', count: 234, percentage: 2.6, adjusted: 212, successRate: 90.6 },
  { level: 'Appropriate', count: 7689, percentage: 85.8, adjusted: 0, successRate: 78.4 },
  { level: 'Too Hard', count: 1044, percentage: 11.6, adjusted: 892, successRate: 42.3 },
];

const AI_RECOMMENDATIONS = [
  { type: 'Hiring Recommendation', total: 2345, accepted: 2123, accuracy: 90.5 },
  { type: 'Skill Improvement Areas', total: 5678, accepted: 5234, accuracy: 92.2 },
  { type: 'Interview Type Suggestion', total: 3456, accepted: 3189, accuracy: 92.3 },
  { type: 'Difficulty Adjustment', total: 1892, accepted: 1734, accuracy: 91.6 },
  { type: 'Follow-up Questions', total: 4234, accepted: 3967, accuracy: 93.7 },
];

const SYSTEM_RELIABILITY = [
  { metric: 'Uptime', value: 99.9, target: 99.5, status: 'Excellent' },
  { metric: 'Error Rate', value: 0.3, target: 1.0, status: 'Excellent' },
  { metric: 'Latency (avg)', value: 1.2, target: 2.0, status: 'Good' },
  { metric: 'Throughput (req/s)', value: 842, target: 500, status: 'Excellent' },
  { metric: 'Recovery Time', value: 2.4, target: 5.0, status: 'Excellent' },
];

const CANDIDATE_FEEDBACK = [
  { aspect: 'AI Conversation Flow', rating: 4.8, responses: 3456 },
  { aspect: 'Question Clarity', rating: 4.7, responses: 3456 },
  { aspect: 'Response Time', rating: 4.9, responses: 3456 },
  { aspect: 'Technical Accuracy', rating: 4.6, responses: 2345 },
  { aspect: 'Fairness Perception', rating: 4.5, responses: 3456 },
  { aspect: 'Overall Experience', rating: 4.7, responses: 3456 },
];

const PERFORMANCE_RADAR_DATA = [
  { metric: 'Accuracy', value: 95.4, fullMark: 100 },
  { metric: 'Speed', value: 92.8, fullMark: 100 },
  { metric: 'Quality', value: 94.2, fullMark: 100 },
  { metric: 'Relevance', value: 94.9, fullMark: 100 },
  { metric: 'Reliability', value: 99.9, fullMark: 100 },
  { metric: 'Satisfaction', value: 98.0, fullMark: 100 },
];

const OVERALL_METRICS = {
  overallAccuracy: 95.4,
  responseQuality: 94.2,
  avgResponseTime: 1.2,
  systemUptime: 99.9,
  candidateSatisfaction: 4.9,
  biasDetectionRate: 0.13,
  evaluationAccuracy: 94.7,
  improvementRate: 7.9,
};

// Main Component
const AIPerformance = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting AI performance data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Data refreshed', severity: 'success' });
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.ai }}>
                  <Psychology sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    AI Performance Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Monitor AI system performance and quality metrics
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Download />} onClick={handleExport}>
                  Export
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Overall Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Overall Accuracy
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.overallAccuracy}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.improvementRate}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Response Quality
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.responseQuality}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Quality score
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Response Time
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgResponseTime}s
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Target: 2.0s
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  System Uptime
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.systemUptime}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  This month
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Candidate Satisfaction
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.candidateSatisfaction}/5
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average rating
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Bias Detection Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.biasDetectionRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Very low
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Evaluation Accuracy
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.evaluationAccuracy}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Score precision
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  YoY Improvement
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.improvementRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Performance gain
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            AI Performance Metrics
          </Typography>
          <Stack direction="row" spacing={1}>
            {['6m', '12m', 'ytd', 'all'].map((range) => (
              <Button
                key={range}
                variant={timeRange === range ? 'contained' : 'outlined'}
                size="small"
                onClick={() => setTimeRange(range)}
                sx={{
                  borderRadius: RADIUS.md,
                  textTransform: 'uppercase',
                  ...(timeRange === range ? {
                    background: GRADIENTS.primary,
                    color: '#fff',
                  } : {
                    color: COLORS.text.tertiary,
                    borderColor: COLORS.border.main,
                  }),
                }}
              >
                {range}
              </Button>
            ))}
          </Stack>
        </Stack>

        {/* Charts */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* AI Performance Trends */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                AI Performance Trends Over Time
              </Typography>
              <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Continuous Improvement</AlertTitle>
                Overall AI accuracy improved from 88.4% to 95.4% (+7.9% improvement over 12 months)
              </Alert>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={AI_PERFORMANCE_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} domain={[80, 100]} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="accuracy" stroke={COLORS.primary.main} strokeWidth={3} name="Accuracy %" />
                  <Line type="monotone" dataKey="responseQuality" stroke={COLORS.success.main} strokeWidth={2} name="Response Quality %" />
                  <Line type="monotone" dataKey="relevance" stroke={COLORS.info.main} strokeWidth={2} name="Relevance %" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Performance Radar */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Overall Performance Profile
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={PERFORMANCE_RADAR_DATA}>
                  <PolarGrid stroke={COLORS.border.main} />
                  <PolarAngleAxis dataKey="metric" stroke={COLORS.text.tertiary} />
                  <PolarRadiusAxis stroke={COLORS.text.tertiary} domain={[0, 100]} />
                  <Radar 
                    name="AI Performance" 
                    dataKey="value" 
                    stroke={COLORS.primary.main} 
                    fill={COLORS.primary.main} 
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Response Time Distribution */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Response Time Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={RESPONSE_TIME_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="percentile" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="time" fill={COLORS.primary.main} name="Actual Time (s)" />
                  <Line type="monotone" dataKey="target" stroke={COLORS.success.main} strokeWidth={2} name="Target (s)" />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Model Comparison */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            AI Model Comparison
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Model</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Version</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Accuracy</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Speed (s)</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cost per Query</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Usage %</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {MODEL_COMPARISON.map((model, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: alpha(model.color, 0.2) }}>
                          <SmartToy sx={{ color: model.color, fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {model.model}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {model.version}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ 
                        color: model.accuracy >= 95 ? COLORS.success.main : 
                               model.accuracy >= 90 ? COLORS.warning.main : COLORS.error.main,
                        fontWeight: 700,
                      }}>
                        {model.accuracy}%
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {model.speed}s
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      ${model.cost}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {model.usage}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={model.usage}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: model.color },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={model.status}
                        size="small"
                        sx={{
                          background: model.status === 'Active' ? COLORS.success.bg : 
                                     model.status === 'Beta' ? COLORS.info.bg : COLORS.warning.bg,
                          color: model.status === 'Active' ? COLORS.success.main : 
                                 model.status === 'Beta' ? COLORS.info.main : COLORS.warning.main,
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </GlassCard>

        {/* Question Quality & Bias Detection */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Question Quality */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Question Quality Metrics
              </Typography>
              <Stack spacing={2}>
                {QUESTION_QUALITY.map((quality, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {quality.category}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {quality.samples.toLocaleString()} samples
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {quality.score}%
                        </Typography>
                        <Chip
                          icon={<TrendingUp />}
                          label={`+${quality.trend}%`}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={quality.score}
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
            </GlassCard>
          </Grid>

          {/* Bias Detection */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Bias Detection & Prevention
              </Typography>
              <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>All Bias Incidents Prevented</AlertTitle>
                100% of detected bias incidents were successfully mitigated
              </Alert>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Detected</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Prevented</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rate</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {BIAS_DETECTION.map((bias, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {bias.type}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {bias.detected}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {bias.prevented}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${bias.rate}%`}
                            size="small"
                            sx={{
                              background: bias.rate < 0.15 ? COLORS.success.bg : COLORS.warning.bg,
                              color: bias.rate < 0.15 ? COLORS.success.main : COLORS.warning.main,
                              fontWeight: 700,
                              fontSize: '0.7rem',
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Evaluation Accuracy & NLP Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Evaluation Accuracy */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Evaluation Accuracy Metrics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Metric</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Accuracy</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Variance</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Confidence</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {EVALUATION_ACCURACY.map((evaluation, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {evaluation.metric}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {evaluation.accuracy}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          ±{evaluation.variance}%
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {evaluation.confidence}%
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* NLP Metrics */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Natural Language Processing Metrics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Metric</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Accuracy</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>F1 Score</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {NLP_METRICS.map((nlp, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {nlp.metric}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {nlp.accuracy}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {nlp.f1Score}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={nlp.accuracy >= 95 ? 'Excellent' : 'Good'}
                            size="small"
                            sx={{
                              background: nlp.accuracy >= 95 ? COLORS.success.bg : COLORS.info.bg,
                              color: nlp.accuracy >= 95 ? COLORS.success.main : COLORS.info.main,
                              fontWeight: 700,
                              fontSize: '0.7rem',
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Adaptive Difficulty & AI Recommendations */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Adaptive Difficulty */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Adaptive Difficulty Performance
              </Typography>
              <Stack spacing={2}>
                {ADAPTIVE_DIFFICULTY.map((diff, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {diff.level}
                        </Typography>
                        {diff.adjusted > 0 && (
                          <Chip
                            label={`${diff.adjusted} adjusted`}
                            size="small"
                            sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontSize: '0.7rem' }}
                          />
                        )}
                      </Stack>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {diff.count} ({diff.percentage}%)
                        </Typography>
                        <Typography sx={{ 
                          color: diff.successRate >= 75 ? COLORS.success.main : 
                                 diff.successRate >= 50 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {diff.successRate}% success
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={diff.percentage * 1.1}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: diff.level === 'Appropriate' ? COLORS.success.main : COLORS.warning.main 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* AI Recommendations */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                AI Recommendation Accuracy
              </Typography>
              <Stack spacing={2}>
                {AI_RECOMMENDATIONS.map((rec, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {rec.type}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {rec.accepted}/{rec.total}
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {rec.accuracy}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={rec.accuracy}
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
            </GlassCard>
          </Grid>
        </Grid>

        {/* System Reliability & Candidate Feedback */}
        <Grid container spacing={3}>
          {/* System Reliability */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                System Reliability Metrics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Metric</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Current</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Target</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {SYSTEM_RELIABILITY.map((metric, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {metric.metric}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {metric.value}
                            {metric.metric.includes('%') ? '%' : metric.metric.includes('Latency') || metric.metric.includes('Recovery') ? 's' : ''}
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {metric.target}
                          {metric.metric.includes('%') ? '%' : metric.metric.includes('Latency') || metric.metric.includes('Recovery') ? 's' : ''}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={metric.status}
                            size="small"
                            sx={{
                              background: metric.status === 'Excellent' ? COLORS.success.bg : COLORS.info.bg,
                              color: metric.status === 'Excellent' ? COLORS.success.main : COLORS.info.main,
                              fontWeight: 700,
                              fontSize: '0.7rem',
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* Candidate Feedback */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Candidate Feedback Scores
              </Typography>
              <Stack spacing={2}>
                {CANDIDATE_FEEDBACK.map((feedback, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {feedback.aspect}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {feedback.responses.toLocaleString()} responses
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          {feedback.rating}/5
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(feedback.rating / 5) * 100}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: COLORS.warning.main },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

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

export default AIPerformance;