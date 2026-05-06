/**
 * ============================================================
 * 📊 AVERAGE SCORES - SUPER ADMIN ANALYTICS
 * ============================================================
 * Complete average score analytics with:
 * - Overall average score tracking
 * - Scores by interview type
 * - Scores by difficulty level
 * - Score distribution analysis
 * - Percentile rankings
 * - Company-wise average scores
 * - Top performers identification
 * - Score trends over time
 * - Benchmarking and comparisons
 * - Score improvement insights
 * - Detailed breakdowns
 * - Export capabilities
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment, TrendingUp, TrendingDown, Star, EmojiEvents, Grade,
  BarChart, ShowChart, Timeline, Analytics, Insights, Business, People,
  School, WorkspacePremium, Leaderboard, CompareArrows, Speed, Timer,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat,
  CheckCircle, Flag, VerifiedUser, Code, Psychology, Description,
  Architecture, Category, AccountCircle, Groups, Person, Equalizer,
  MultilineChart, DataUsage, Functions, Calculate, ShowChartOutlined,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;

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
    background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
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

const ChartCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.light,
  },
});

const TrendChip = styled(Chip)(({ trend }) => ({
  background: trend === 'up' ? alpha(COLORS.success.main, 0.15) : trend === 'down' ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.info.main, 0.15),
  color: trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main,
  border: `1px solid ${trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main}`,
  fontWeight: 700,
}));

const ScoreBar = styled(Box)(({ score, maxScore = 100 }) => {
  const percentage = (score / maxScore) * 100;
  const getColor = () => {
    if (percentage >= 90) return COLORS.success.main;
    if (percentage >= 75) return COLORS.info.main;
    if (percentage >= 60) return COLORS.warning.main;
    return COLORS.error.main;
  };

  return {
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
      width: `${percentage}%`,
      height: '100%',
      background: getColor(),
      transition: 'width 0.5s ease',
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

// Mock Average Score Data
const SCORE_METRICS = {
  overallAverage: { value: 72.5, change: 3.2, trend: 'up', target: 75, maxScore: 100 },
  highestScore: { value: 98.5, change: 1.5, trend: 'up', candidate: 'Rohan Verma' },
  lowestScore: { value: 38.2, change: -2.1, trend: 'down', candidate: 'Anonymous' },
  medianScore: { value: 74.0, change: 2.8, trend: 'up', percentile: 50 },
};

const SCORES_BY_TYPE = [
  { 
    type: 'Technical', 
    icon: <Code />,
    color: COLORS.primary.main,
    avgScore: 75.3, 
    minScore: 42.5,
    maxScore: 98.5,
    candidates: 5234,
    trend: 'up',
    change: 2.8,
  },
  { 
    type: 'Behavioral', 
    icon: <Psychology />,
    color: COLORS.success.main,
    avgScore: 78.6, 
    minScore: 48.0,
    maxScore: 96.2,
    candidates: 3742,
    trend: 'up',
    change: 3.5,
  },
  { 
    type: 'System Design', 
    icon: <Architecture />,
    color: COLORS.info.main,
    avgScore: 68.4, 
    minScore: 35.8,
    maxScore: 94.7,
    candidates: 2115,
    trend: 'up',
    change: 1.9,
  },
  { 
    type: 'Coding', 
    icon: <Description />,
    color: COLORS.warning.main,
    avgScore: 67.2, 
    minScore: 38.2,
    maxScore: 95.3,
    candidates: 1367,
    trend: 'down',
    change: -0.8,
  },
];

const SCORES_BY_DIFFICULTY = [
  { level: 'Beginner', avgScore: 82.5, minScore: 55, maxScore: 98, candidates: 3845, color: COLORS.success.main },
  { level: 'Intermediate', avgScore: 74.8, minScore: 45, maxScore: 96, candidates: 4523, color: COLORS.info.main },
  { level: 'Advanced', avgScore: 65.2, minScore: 38, maxScore: 92, candidates: 2967, color: COLORS.warning.main },
  { level: 'Expert', avgScore: 58.7, minScore: 28, maxScore: 88, candidates: 1123, color: COLORS.error.main },
];

const SCORE_DISTRIBUTION = [
  { range: '90-100', label: 'Excellent', count: 1456, percentage: 11.7, color: COLORS.success.main },
  { range: '80-89', label: 'Very Good', count: 2842, percentage: 22.8, color: COLORS.info.main },
  { range: '70-79', label: 'Good', count: 3567, percentage: 28.6, color: COLORS.primary.main },
  { range: '60-69', label: 'Average', count: 2456, percentage: 19.7, color: COLORS.warning.main },
  { range: '50-59', label: 'Below Average', count: 1345, percentage: 10.8, color: COLORS.error.main },
  { range: '0-49', label: 'Poor', count: 792, percentage: 6.4, color: COLORS.error.dark },
];

const MONTHLY_AVERAGE_TREND = [
  { month: 'Jan', avgScore: 68.5, median: 70.0, participants: 856 },
  { month: 'Feb', avgScore: 69.2, median: 71.0, participants: 923 },
  { month: 'Mar', avgScore: 69.8, median: 71.5, participants: 1045 },
  { month: 'Apr', avgScore: 70.5, median: 72.0, participants: 1178 },
  { month: 'May', avgScore: 71.0, median: 72.5, participants: 1256 },
  { month: 'Jun', avgScore: 71.3, median: 73.0, participants: 1189 },
  { month: 'Jul', avgScore: 71.8, median: 73.5, participants: 1034 },
  { month: 'Aug', avgScore: 72.0, median: 74.0, participants: 978 },
  { month: 'Sep', avgScore: 72.3, median: 74.2, participants: 1123 },
  { month: 'Oct', avgScore: 72.5, median: 74.5, participants: 1267 },
  { month: 'Nov', avgScore: 72.8, median: 74.8, participants: 1334 },
  { month: 'Dec', avgScore: 73.2, median: 75.0, participants: 1275 },
];

const TOP_SCORING_COMPANIES = [
  { rank: 1, name: 'Infosys', avgScore: 78.6, interviews: 1123, topScore: 96.2, lowScore: 52.3 },
  { rank: 2, name: 'Tech Mahindra', avgScore: 77.8, interviews: 845, topScore: 95.8, lowScore: 54.1 },
  { rank: 3, name: 'TCS', avgScore: 75.4, interviews: 1245, topScore: 94.5, lowScore: 48.7 },
  { rank: 4, name: 'HCL', avgScore: 74.9, interviews: 756, topScore: 93.2, lowScore: 51.2 },
  { rank: 5, name: 'Wipro', avgScore: 73.2, interviews: 967, topScore: 92.8, lowScore: 49.5 },
  { rank: 6, name: 'Accenture', avgScore: 72.5, interviews: 634, topScore: 91.5, lowScore: 50.8 },
  { rank: 7, name: 'Cognizant', avgScore: 71.8, interviews: 512, topScore: 90.3, lowScore: 48.2 },
];

const TOP_CANDIDATES = [
  { rank: 1, name: 'Rohan Verma', score: 98.5, company: 'TCS', type: 'Technical', date: '2024-12-15' },
  { rank: 2, name: 'Priya Iyer', score: 97.8, company: 'Infosys', type: 'Behavioral', date: '2024-12-18' },
  { rank: 3, name: 'Ananya Gupta', score: 96.2, company: 'Wipro', type: 'System Design', date: '2024-12-20' },
  { rank: 4, name: 'Karthik Nair', score: 95.8, company: 'Tech Mahindra', type: 'Coding', date: '2024-12-22' },
  { rank: 5, name: 'Divya Menon', score: 95.3, company: 'HCL', type: 'Technical', date: '2024-12-25' },
];

const PERCENTILE_DATA = [
  { percentile: '99th', score: 92, description: 'Top 1% performers' },
  { percentile: '95th', score: 88, description: 'Top 5% performers' },
  { percentile: '90th', score: 85, description: 'Top 10% performers' },
  { percentile: '75th', score: 78, description: 'Upper quartile' },
  { percentile: '50th', score: 74, description: 'Median' },
  { percentile: '25th', score: 65, description: 'Lower quartile' },
];

// Main Component
const AverageScores = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting average score data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Score data refreshed', severity: 'success' });
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.warning }}>
                  <Assessment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Average Scores Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track and analyze interview performance scores
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end" alignItems="center">
                <ToggleButtonGroup
                  value={timeRange}
                  exclusive
                  onChange={(e, v) => v && setTimeRange(v)}
                  size="small"
                  sx={{
                    '& .MuiToggleButton-root': {
                      color: '#fff',
                      borderColor: COLORS.border.main,
                      textTransform: 'none',
                      '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                    },
                  }}
                >
                  <ToggleButton value="3m">3M</ToggleButton>
                  <ToggleButton value="6m">6M</ToggleButton>
                  <ToggleButton value="12m">12M</ToggleButton>
                  <ToggleButton value="all">All</ToggleButton>
                </ToggleButtonGroup>
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<CloudDownload />} onClick={handleExport}>
                  Export
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Overall Average', 
              data: SCORE_METRICS.overallAverage, 
              icon: <Assessment />, 
              color: COLORS.warning.main,
              format: 'score',
            },
            { 
              label: 'Highest Score', 
              data: SCORE_METRICS.highestScore, 
              icon: <EmojiEvents />, 
              color: COLORS.success.main,
              format: 'score',
            },
            { 
              label: 'Lowest Score', 
              data: SCORE_METRICS.lowestScore, 
              icon: <Flag />, 
              color: COLORS.error.main,
              format: 'score',
            },
            { 
              label: 'Median Score', 
              data: SCORE_METRICS.medianScore, 
              icon: <Equalizer />, 
              color: COLORS.info.main,
              format: 'score',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <TrendChip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}`}
                    trend={metric.data.trend}
                    size="small"
                    icon={metric.data.trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : <ArrowDownward sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.data.value}/100
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                {metric.data.target && (
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: {metric.data.target}/100
                      </Typography>
                    </Stack>
                    <ScoreBar score={metric.data.value} maxScore={100} />
                  </Box>
                )}
                {metric.data.candidate && (
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 1, display: 'block' }}>
                    {metric.data.candidate}
                  </Typography>
                )}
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
            <Tab label="By Interview Type" />
            <Tab label="By Difficulty" />
            <Tab label="Distribution" />
            <Tab label="Top Performers" />
          </Tabs>

          {/* By Interview Type Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Average Scores by Interview Type
                </Typography>

                <Grid container spacing={3}>
                  {SCORES_BY_TYPE.map((type, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <ChartCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2.5}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 48, height: 48, background: alpha(type.color, 0.15), color: type.color }}>
                                {type.icon}
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {type.type}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {type.candidates.toLocaleString()} candidates
                                </Typography>
                              </Box>
                            </Stack>
                            <TrendChip 
                              label={`${type.change > 0 ? '+' : ''}${type.change}`}
                              trend={type.trend}
                              size="small"
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700 }}>
                                {type.avgScore}/100
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Average Score
                              </Typography>
                            </Stack>
                            <ScoreBar score={type.avgScore} maxScore={100} />
                          </Box>

                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: alpha(COLORS.success.main, 0.05), border: `1px solid ${COLORS.success.main}` }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                  <ArrowUpward sx={{ fontSize: 16, color: COLORS.success.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Highest
                                  </Typography>
                                </Stack>
                                <Typography variant="h6" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {type.maxScore}
                                </Typography>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: alpha(COLORS.error.main, 0.05), border: `1px solid ${COLORS.error.main}` }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                  <ArrowDownward sx={{ fontSize: 16, color: COLORS.error.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Lowest
                                  </Typography>
                                </Stack>
                                <Typography variant="h6" sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {type.minScore}
                                </Typography>
                              </Paper>
                            </Grid>
                          </Grid>
                        </Stack>
                      </ChartCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* By Difficulty Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Average Scores by Difficulty Level
                </Typography>

                <Stack spacing={2.5}>
                  {SCORES_BY_DIFFICULTY.map((level, i) => (
                    <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                            <Avatar sx={{ width: 48, height: 48, background: alpha(level.color, 0.15), color: level.color, fontWeight: 700 }}>
                              {level.level.charAt(0)}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {level.level}
                              </Typography>
                              <Stack direction="row" spacing={3}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Candidates: {level.candidates.toLocaleString()}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                  Max: {level.maxScore}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                                  Min: {level.minScore}
                                </Typography>
                              </Stack>
                            </Box>
                          </Stack>
                          <Chip 
                            label={`${level.avgScore}/100`}
                            sx={{ 
                              background: alpha(level.color, 0.15), 
                              color: level.color,
                              fontWeight: 700,
                              fontSize: '1.1rem',
                              height: 40,
                              minWidth: 100,
                            }}
                          />
                        </Stack>

                        <ScoreBar score={level.avgScore} maxScore={100} />
                      </Stack>
                    </ChartCard>
                  ))}
                </Stack>

                <Alert severity="info" icon={<Insights />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Score Analysis by Difficulty</AlertTitle>
                  Average scores decrease as difficulty increases. Beginner (82.5) to Expert (58.7) shows a 23.8 point difference, indicating proper difficulty calibration.
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Distribution Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Score Distribution Analysis
                </Typography>

                <Stack spacing={2}>
                  {SCORE_DISTRIBUTION.map((dist, i) => (
                    <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={1.5}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ 
                              width: 48, 
                              height: 48, 
                              background: alpha(dist.color, 0.15), 
                              color: dist.color,
                              fontWeight: 700,
                              fontSize: '0.9rem',
                            }}>
                              {dist.range}
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {dist.label}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {dist.count.toLocaleString()} candidates ({dist.percentage}%)
                              </Typography>
                            </Box>
                          </Stack>
                        </Stack>

                        <Box sx={{ position: 'relative', height: 40 }}>
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${dist.percentage * 3.5}%`,
                              background: dist.color,
                              borderRadius: RADIUS.md,
                              display: 'flex',
                              alignItems: 'center',
                              paddingLeft: 2,
                              transition: 'width 0.5s ease',
                            }}
                          >
                            <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700 }}>
                              {dist.percentage}%
                            </Typography>
                          </Box>
                        </Box>
                      </Stack>
                    </ChartCard>
                  ))}
                </Stack>

                <ChartCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Percentile Rankings
                  </Typography>
                  <Stack spacing={1.5}>
                    {PERCENTILE_DATA.map((perc, i) => (
                      <Paper key={i} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {perc.percentile} Percentile
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {perc.description}
                            </Typography>
                          </Stack>
                          <Chip 
                            label={`${perc.score}/100`}
                            sx={{ 
                              background: COLORS.primary.bg, 
                              color: COLORS.primary.main,
                              fontWeight: 700,
                              minWidth: 80,
                            }}
                          />
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                </ChartCard>
              </Stack>
            </Box>
          )}

          {/* Top Performers Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Top Companies */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Top Scoring Companies
                  </Typography>
                  <TableContainer component={GlassCard}>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ background: COLORS.background.secondary }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rank</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Score</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interviews</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Top Score</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Low Score</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {TOP_SCORING_COMPANIES.map((company) => (
                          <TableRow key={company.rank} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                            <TableCell>
                              <Chip 
                                label={`#${company.rank}`}
                                sx={{ 
                                  background: company.rank <= 3 ? GRADIENTS.warning : COLORS.background.secondary,
                                  color: '#fff',
                                  fontWeight: 700,
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Stack direction="row" spacing={1.5} alignItems="center">
                                <Avatar sx={{ width: 36, height: 36, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                                  <Business />
                                </Avatar>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {company.name}
                                </Typography>
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Chip 
                                label={`${company.avgScore}/100`}
                                sx={{ 
                                  background: company.avgScore >= 75 ? COLORS.success.bg : company.avgScore >= 70 ? COLORS.info.bg : COLORS.warning.bg,
                                  color: company.avgScore >= 75 ? COLORS.success.main : company.avgScore >= 70 ? COLORS.info.main : COLORS.warning.main,
                                  fontWeight: 700,
                                }}
                              />
                            </TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{company.interviews}</TableCell>
                            <TableCell sx={{ color: COLORS.success.main, fontWeight: 600 }}>{company.topScore}</TableCell>
                            <TableCell sx={{ color: COLORS.error.main, fontWeight: 600 }}>{company.lowScore}</TableCell>
                            <TableCell>
                              <Stack spacing={0.5} sx={{ minWidth: 150 }}>
                                <ScoreBar score={company.avgScore} maxScore={100} />
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                {/* Top Candidates */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Top Scoring Candidates
                  </Typography>
                  <Stack spacing={2}>
                    {TOP_CANDIDATES.map((candidate, i) => (
                      <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ 
                              width: 56, 
                              height: 56, 
                              background: candidate.rank <= 3 ? GRADIENTS.warning : alpha(COLORS.primary.main, 0.15),
                              color: '#fff',
                              fontWeight: 700,
                              fontSize: '1.5rem',
                            }}>
                              {candidate.rank}
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {candidate.name}
                              </Typography>
                              <Stack direction="row" spacing={2}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {candidate.company}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {candidate.type}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {new Date(candidate.date).toLocaleDateString()}
                                </Typography>
                              </Stack>
                            </Box>
                          </Stack>
                          <Paper sx={{ p: 2, background: alpha(COLORS.success.main, 0.1), border: `2px solid ${COLORS.success.main}`, minWidth: 120 }}>
                            <Typography variant="h4" sx={{ color: COLORS.success.main, fontWeight: 700, textAlign: 'center' }}>
                              {candidate.score}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, textAlign: 'center', display: 'block' }}>
                              Score
                            </Typography>
                          </Paper>
                        </Stack>
                      </ChartCard>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Monthly Trend */}
        <ChartCard>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Monthly Average Score Trend
          </Typography>
          <Stack spacing={1.5}>
            {MONTHLY_AVERAGE_TREND.map((data, i) => (
              <Box key={i}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                    {data.month}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      Participants: <span style={{ color: '#fff', fontWeight: 600 }}>{data.participants}</span>
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                      Avg: {data.avgScore}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                      Median: {data.median}
                    </Typography>
                  </Stack>
                </Stack>
                <Box sx={{ position: 'relative', height: 32 }}>
                  <Box
                    sx={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      height: '100%',
                      width: `${data.avgScore}%`,
                      background: GRADIENTS.warning,
                      borderRadius: RADIUS.xs,
                      display: 'flex',
                      alignItems: 'center',
                      paddingLeft: 2,
                      transition: 'width 0.5s ease',
                    }}
                  >
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                      {data.avgScore}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Stack>
        </ChartCard>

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

export default AverageScores;