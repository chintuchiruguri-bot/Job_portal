/**
 * ============================================================
 * ✅ SUCCESS RATES - SUPER ADMIN INTERVIEW ANALYTICS
 * ============================================================
 * Comprehensive interview success rate analytics with:
 * - Overall pass/fail rates
 * - Success rate trends
 * - Performance by interview type
 * - Score distribution analysis
 * - Success factors identification
 * - Benchmark comparisons
 * - Candidate segment performance
 * - Difficulty level analysis
 * - Success rate by industry
 * - Time-to-hire correlation
 * - Predictive success indicators
 * - Improvement tracking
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
  CheckCircle, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircleOutline,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  EmojiEvents, Star, Grade, WorkspacePremium, MilitaryTech,
  ThumbUp, ThumbDown, TrendingFlat, SignalCellularAlt,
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
    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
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
const SUCCESS_RATE_TREND = [
  { month: 'Jan', overall: 68.4, technical: 64.2, behavioral: 78.6, system: 58.9, avgScore: 72.3 },
  { month: 'Feb', overall: 69.2, technical: 65.1, behavioral: 79.2, system: 59.7, avgScore: 73.1 },
  { month: 'Mar', overall: 70.1, technical: 66.3, behavioral: 80.1, system: 60.8, avgScore: 74.2 },
  { month: 'Apr', overall: 71.3, technical: 67.8, behavioral: 81.2, system: 62.1, avgScore: 75.4 },
  { month: 'May', overall: 72.6, technical: 69.2, behavioral: 82.3, system: 63.7, avgScore: 76.8 },
  { month: 'Jun', overall: 73.8, technical: 70.6, behavioral: 83.4, system: 65.2, avgScore: 78.1 },
  { month: 'Jul', overall: 74.9, technical: 71.8, behavioral: 84.2, system: 66.5, avgScore: 79.3 },
  { month: 'Aug', overall: 75.8, technical: 72.7, behavioral: 85.1, system: 67.6, avgScore: 80.2 },
  { month: 'Sep', overall: 76.4, technical: 73.4, behavioral: 85.8, system: 68.4, avgScore: 81.0 },
  { month: 'Oct', overall: 77.2, technical: 74.3, behavioral: 86.5, system: 69.3, avgScore: 81.9 },
  { month: 'Nov', overall: 77.8, technical: 75.1, behavioral: 87.1, system: 70.1, avgScore: 82.6 },
  { month: 'Dec', overall: 78.5, technical: 75.9, behavioral: 87.8, system: 71.2, avgScore: 83.4 },
];

const SUCCESS_BY_TYPE = [
  { 
    type: 'Technical', 
    passed: 4253, 
    failed: 1348, 
    successRate: 75.9, 
    avgScore: 76.4, 
    improvement: 11.7,
    color: COLORS.primary.main,
  },
  { 
    type: 'Behavioral', 
    passed: 2478, 
    failed: 345, 
    successRate: 87.8, 
    avgScore: 84.2, 
    improvement: 9.2,
    color: COLORS.success.main,
  },
  { 
    type: 'System Design', 
    passed: 387, 
    failed: 156, 
    successRate: 71.2, 
    avgScore: 73.8, 
    improvement: 12.3,
    color: COLORS.info.main,
  },
  { 
    type: 'Case Study', 
    passed: 523, 
    failed: 155, 
    successRate: 77.1, 
    avgScore: 78.6, 
    improvement: 10.5,
    color: COLORS.warning.main,
  },
  { 
    type: 'Cultural Fit', 
    passed: 455, 
    failed: 34, 
    successRate: 93.1, 
    avgScore: 88.7, 
    improvement: 4.2,
    color: COLORS.secondary.main,
  },
  { 
    type: 'Coding Challenge', 
    passed: 175, 
    failed: 36, 
    successRate: 82.9, 
    avgScore: 79.3, 
    improvement: 7.8,
    color: COLORS.error.main,
  },
];

const SCORE_DISTRIBUTION = [
  { range: '0-20', count: 89, percentage: 1.0, status: 'Poor', color: COLORS.error.main },
  { range: '21-40', count: 267, percentage: 3.0, status: 'Below Average', color: COLORS.error.light },
  { range: '41-60', count: 1456, percentage: 16.2, status: 'Average', color: COLORS.warning.main },
  { range: '61-80', count: 4234, percentage: 47.2, status: 'Good', color: COLORS.info.main },
  { range: '81-100', count: 2921, percentage: 32.6, status: 'Excellent', color: COLORS.success.main },
];

const SUCCESS_BY_EXPERIENCE = [
  { experience: '0-1 years', candidates: 1892, passed: 1267, rate: 67.0, avgScore: 70.4 },
  { experience: '1-3 years', candidates: 2456, passed: 1843, rate: 75.0, avgScore: 76.8 },
  { experience: '3-5 years', candidates: 2134, passed: 1712, rate: 80.2, avgScore: 81.2 },
  { experience: '5-10 years', candidates: 1678, passed: 1394, rate: 83.1, avgScore: 84.5 },
  { experience: '10+ years', candidates: 807, passed: 715, rate: 88.6, avgScore: 87.9 },
];

const SUCCESS_BY_DIFFICULTY = [
  { level: 'Easy', total: 1456, passed: 1312, rate: 90.1, avgScore: 85.2, avgTime: 32 },
  { level: 'Medium', total: 5234, passed: 4123, rate: 78.8, avgScore: 79.4, avgTime: 44 },
  { level: 'Hard', total: 2089, passed: 1389, rate: 66.5, avgScore: 71.3, avgTime: 58 },
  { level: 'Expert', total: 188, passed: 107, rate: 56.9, avgScore: 65.8, avgTime: 72 },
];

const SUCCESS_FACTORS = [
  { factor: 'Strong Communication', impact: 24.7, correlation: 0.82, weight: 'High' },
  { factor: 'Technical Proficiency', impact: 22.3, correlation: 0.79, weight: 'High' },
  { factor: 'Problem Solving', impact: 18.6, correlation: 0.74, weight: 'High' },
  { factor: 'Interview Preparation', impact: 15.4, correlation: 0.68, weight: 'Medium' },
  { factor: 'Years of Experience', impact: 12.2, correlation: 0.61, weight: 'Medium' },
  { factor: 'Educational Background', impact: 6.8, correlation: 0.42, weight: 'Low' },
];

const PERFORMANCE_BENCHMARKS = [
  { metric: 'Overall Success Rate', current: 78.5, target: 75.0, industry: 72.3, status: 'Above' },
  { metric: 'Technical Pass Rate', current: 75.9, target: 70.0, industry: 68.4, status: 'Above' },
  { metric: 'Behavioral Pass Rate', current: 87.8, target: 85.0, industry: 82.6, status: 'Above' },
  { metric: 'Average Score', current: 83.4, target: 80.0, industry: 77.8, status: 'Above' },
  { metric: 'Completion Rate', current: 86.7, target: 85.0, industry: 81.2, status: 'Above' },
];

const SUCCESS_BY_INDUSTRY = [
  { industry: 'Technology', candidates: 3456, passed: 2789, rate: 80.7, avgScore: 82.3 },
  { industry: 'Finance', candidates: 1892, passed: 1456, rate: 77.0, avgScore: 79.6 },
  { industry: 'Healthcare', candidates: 1234, passed: 945, rate: 76.6, avgScore: 78.9 },
  { industry: 'Retail', candidates: 892, passed: 667, rate: 74.8, avgScore: 77.2 },
  { industry: 'Manufacturing', candidates: 678, passed: 498, rate: 73.5, avgScore: 76.4 },
  { industry: 'Other', candidates: 815, passed: 616, rate: 75.6, avgScore: 78.1 },
];

const TOP_PERFORMERS = [
  { candidate: 'Candidate A', type: 'Technical', score: 98, time: '42 min', rank: 1, percentile: 99 },
  { candidate: 'Candidate B', type: 'System Design', score: 97, time: '58 min', rank: 2, percentile: 99 },
  { candidate: 'Candidate C', type: 'Technical', score: 96, time: '39 min', rank: 3, percentile: 98 },
  { candidate: 'Candidate D', type: 'Behavioral', score: 95, time: '35 min', rank: 4, percentile: 98 },
  { candidate: 'Candidate E', type: 'Case Study', score: 94, time: '51 min', rank: 5, percentile: 97 },
];

const IMPROVEMENT_INITIATIVES = [
  { initiative: 'AI Feedback Enhancement', impactRate: 8.4, candidatesSaved: 623, avgImprovement: 12.3 },
  { initiative: 'Practice Interview Mode', impactRate: 6.7, candidatesSaved: 498, avgImprovement: 9.8 },
  { initiative: 'Prep Resource Library', impactRate: 5.2, candidatesSaved: 386, avgImprovement: 7.6 },
  { initiative: 'Question Bank Expansion', impactRate: 4.1, candidatesSaved: 305, avgImprovement: 5.9 },
  { initiative: 'Difficulty Calibration', impactRate: 3.8, candidatesSaved: 283, avgImprovement: 5.2 },
];

const PASS_FAIL_BREAKDOWN = [
  { status: 'Passed', count: 7271, percentage: 78.5, color: COLORS.success.main },
  { status: 'Failed', count: 1696, percentage: 18.4, color: COLORS.error.main },
  { status: 'Incomplete', count: 290, percentage: 3.1, color: COLORS.warning.main },
];

const OVERALL_METRICS = {
  overallSuccessRate: 78.5,
  technicalPassRate: 75.9,
  behavioralPassRate: 87.8,
  averageScore: 83.4,
  totalPassed: 7271,
  totalFailed: 1696,
  improvementRate: 11.0,
  aboveIndustry: 6.2,
};

// Main Component
const SuccessRates = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting success rate data...', severity: 'info' });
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <CheckCircle sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Interview Success Rates
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Analyze interview performance and pass rates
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
                  Overall Success Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.overallSuccessRate}%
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
                  Technical Pass Rate
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.technicalPassRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Most common type
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Behavioral Pass Rate
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.behavioralPassRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Highest success
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average Score
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.averageScore}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Out of 100
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Passed
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalPassed.toLocaleString()}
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
                  Total Failed
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalFailed.toLocaleString()}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  18.4% fail rate
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Improvement Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.improvementRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Year over year
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  vs Industry Avg
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.aboveIndustry}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Above benchmark
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Success Rate Analysis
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
          {/* Success Rate Trends */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Success Rate Trends by Interview Type
              </Typography>
              <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Consistent Improvement</AlertTitle>
                Overall success rate improved from 68.4% to 78.5% over 12 months (+14.8% growth)
              </Alert>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={SUCCESS_RATE_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} domain={[50, 90]} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="overall" stroke={COLORS.success.main} strokeWidth={3} name="Overall" />
                  <Line type="monotone" dataKey="technical" stroke={COLORS.primary.main} strokeWidth={2} name="Technical" />
                  <Line type="monotone" dataKey="behavioral" stroke={COLORS.info.main} strokeWidth={2} name="Behavioral" />
                  <Line type="monotone" dataKey="system" stroke={COLORS.warning.main} strokeWidth={2} name="System Design" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Pass/Fail Breakdown */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Overall Pass/Fail Breakdown
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RechartsPieChart>
                  <Pie
                    data={PASS_FAIL_BREAKDOWN}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ status, percentage }) => `${status}: ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {PASS_FAIL_BREAKDOWN.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Score Distribution */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Score Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RechartsBarChart data={SCORE_DISTRIBUTION}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="range" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Bar dataKey="count" name="Candidates">
                    {SCORE_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Success by Interview Type */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Success Rates by Interview Type
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interview Type</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Passed</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failed</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Success Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Score</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Improvement</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {SUCCESS_BY_TYPE.map((type, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: alpha(type.color, 0.2) }}>
                          <CheckCircleOutline sx={{ color: type.color, fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {type.type}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        {type.passed.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                        {type.failed.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: type.successRate >= 85 ? COLORS.success.main : 
                                 type.successRate >= 75 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {type.successRate}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={type.successRate}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: type.successRate >= 85 ? COLORS.success.main : 
                                           type.successRate >= 75 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {type.avgScore}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          +{type.improvement}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={type.successRate >= 85 ? 'Excellent' : type.successRate >= 75 ? 'Good' : 'Fair'}
                        size="small"
                        sx={{
                          background: type.successRate >= 85 ? COLORS.success.bg : 
                                     type.successRate >= 75 ? COLORS.warning.bg : COLORS.info.bg,
                          color: type.successRate >= 85 ? COLORS.success.main : 
                                 type.successRate >= 75 ? COLORS.warning.main : COLORS.info.main,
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

        {/* Success by Experience & Difficulty */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Success by Experience */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Success Rate by Experience Level
              </Typography>
              <Stack spacing={2}>
                {SUCCESS_BY_EXPERIENCE.map((exp, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {exp.experience}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {exp.passed}/{exp.candidates}
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {exp.rate}%
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontSize: '0.875rem' }}>
                          Score: {exp.avgScore}
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={exp.rate}
                      sx={{
                        height: 10,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: exp.rate >= 80 ? COLORS.success.main : 
                                     exp.rate >= 70 ? COLORS.warning.main : COLORS.error.main 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Success by Difficulty */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Success Rate by Difficulty Level
              </Typography>
              <Stack spacing={2}>
                {SUCCESS_BY_DIFFICULTY.map((diff, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {diff.level}
                        </Typography>
                        <Chip
                          label={`${diff.avgTime} min avg`}
                          size="small"
                          sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontSize: '0.7rem' }}
                        />
                      </Stack>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {diff.passed}/{diff.total}
                        </Typography>
                        <Typography sx={{ 
                          color: diff.rate >= 80 ? COLORS.success.main : 
                                 diff.rate >= 65 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {diff.rate}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={diff.rate}
                      sx={{
                        height: 10,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: diff.rate >= 80 ? COLORS.success.main : 
                                     diff.rate >= 65 ? COLORS.warning.main : COLORS.error.main 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Success Factors */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Key Success Factors
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Factor</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Impact on Success</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Correlation</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Weight</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Importance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {SUCCESS_FACTORS.map((factor, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {factor.factor}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {factor.impact}%
                        </Typography>
                        <Box sx={{ width: 100 }}>
                          <LinearProgress
                            variant="determinate"
                            value={factor.impact * 3}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {factor.correlation}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={factor.weight}
                        size="small"
                        sx={{
                          background: factor.weight === 'High' ? COLORS.error.bg : 
                                     factor.weight === 'Medium' ? COLORS.warning.bg : COLORS.info.bg,
                          color: factor.weight === 'High' ? COLORS.error.main : 
                                 factor.weight === 'Medium' ? COLORS.warning.main : COLORS.info.main,
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ width: 80 }}>
                        <LinearProgress
                          variant="determinate"
                          value={factor.impact * 3}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { 
                              background: factor.weight === 'High' ? COLORS.error.main : 
                                         factor.weight === 'Medium' ? COLORS.warning.main : COLORS.info.main 
                            },
                          }}
                        />
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </GlassCard>

        {/* Performance Benchmarks & Top Performers */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Performance Benchmarks */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Performance vs Benchmarks
              </Typography>
              <Stack spacing={2}>
                {PERFORMANCE_BENCHMARKS.map((metric, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {metric.metric}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Chip
                          label={`Current: ${metric.current}%`}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                        <Chip
                          label={`Target: ${metric.target}%`}
                          size="small"
                          sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={(metric.current / metric.target) * 100}
                        sx={{
                          height: 8,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          flex: 1,
                          '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                        }}
                      />
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        Industry: {metric.industry}%
                      </Typography>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Top Performers */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top 5 Performers This Month
              </Typography>
              <Stack spacing={2}>
                {TOP_PERFORMERS.map((performer, i) => (
                  <Box 
                    key={i}
                    sx={{ 
                      p: 2, 
                      background: COLORS.background.secondary, 
                      borderRadius: RADIUS.md,
                      border: `1px solid ${COLORS.border.main}`,
                    }}
                  >
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={1}>
                        <Avatar sx={{ width: 32, height: 32, background: GRADIENTS.success }}>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.875rem' }}>
                            #{performer.rank}
                          </Typography>
                        </Avatar>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {performer.candidate}
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Chip
                          label={performer.type}
                          size="small"
                          sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                        />
                      </Grid>
                      <Grid item xs={2}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Score
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            {performer.score}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={2}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Time
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                            {performer.time}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={1}>
                        <Tooltip title={`Top ${100 - performer.percentile}%`}>
                          <EmojiEvents sx={{ color: COLORS.warning.main }} />
                        </Tooltip>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Success by Industry & Improvement */}
        <Grid container spacing={3}>
          {/* Success by Industry */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Success Rate by Industry
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Industry</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rate</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Score</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {SUCCESS_BY_INDUSTRY.map((industry, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {industry.industry}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {industry.rate}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {industry.avgScore}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* Improvement Initiatives */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Success Rate Improvement Initiatives
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Initiative</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Impact</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Helped</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {IMPROVEMENT_INITIATIVES.map((initiative, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {initiative.initiative}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            +{initiative.impactRate}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {initiative.candidatesSaved}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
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

export default SuccessRates;