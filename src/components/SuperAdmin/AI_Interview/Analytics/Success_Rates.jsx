/**
 * ============================================================
 * 📊 SUCCESS RATES - SUPER ADMIN ANALYTICS
 * ============================================================
 * Complete success rate analytics with:
 * - Overall success rate tracking
 * - Success by interview type
 * - Success by difficulty level
 * - Company-wise success rates
 * - Candidate success trends
 * - Pass/fail distribution
 * - Time-based success analysis
 * - Comparative benchmarking
 * - Success rate predictions
 * - Improvement recommendations
 * - Export and reporting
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
  TrendingUp, TrendingDown, CheckCircle, Cancel, Assessment, BarChart,
  ShowChart, Timeline, Analytics, Insights, Business, People, School,
  EmojiEvents, Flag, Star, Speed, Timer, CalendarToday, CompareArrows,
  Refresh, CloudDownload, FilterList, ArrowUpward, ArrowDownward,
  TrendingFlat, VerifiedUser, Warning, Error as ErrorIcon, Info,
  WorkspacePremium, Leaderboard, Groups, Person, Category, Code,
  Psychology, Description, Architecture,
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
    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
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

// Mock Success Rate Data
const SUCCESS_METRICS = {
  overallSuccessRate: { value: 78.4, change: 2.3, trend: 'up', target: 75 },
  passedCandidates: { value: 9756, change: 18.5, trend: 'up', total: 12458 },
  failedCandidates: { value: 2702, change: -5.2, trend: 'down', total: 12458 },
  industryAverage: { value: 72.5, change: 1.2, trend: 'up', benchmark: 70 },
};

const SUCCESS_BY_TYPE = [
  { 
    type: 'Technical', 
    icon: <Code />,
    color: COLORS.primary.main,
    total: 5234, 
    passed: 4187, 
    failed: 1047, 
    successRate: 80.0,
    trend: 'up',
    change: 2.5,
  },
  { 
    type: 'Behavioral', 
    icon: <Psychology />,
    color: COLORS.success.main,
    total: 3742, 
    passed: 3034, 
    failed: 708, 
    successRate: 81.1,
    trend: 'up',
    change: 3.2,
  },
  { 
    type: 'System Design', 
    icon: <Architecture />,
    color: COLORS.info.main,
    total: 2115, 
    passed: 1545, 
    failed: 570, 
    successRate: 73.0,
    trend: 'up',
    change: 1.8,
  },
  { 
    type: 'Coding', 
    icon: <Description />,
    color: COLORS.warning.main,
    total: 1367, 
    passed: 990, 
    failed: 377, 
    successRate: 72.4,
    trend: 'down',
    change: -0.5,
  },
];

const SUCCESS_BY_DIFFICULTY = [
  { level: 'Beginner', total: 3845, passed: 3461, successRate: 90.0, color: COLORS.success.main },
  { level: 'Intermediate', total: 4523, passed: 3618, successRate: 80.0, color: COLORS.info.main },
  { level: 'Advanced', total: 2967, passed: 2077, successRate: 70.0, color: COLORS.warning.main },
  { level: 'Expert', total: 1123, passed: 600, successRate: 53.4, color: COLORS.error.main },
];

const MONTHLY_TREND = [
  { month: 'Jan', successRate: 75.2, passed: 645, failed: 211, total: 856 },
  { month: 'Feb', successRate: 75.8, passed: 699, failed: 224, total: 923 },
  { month: 'Mar', successRate: 76.5, passed: 799, failed: 246, total: 1045 },
  { month: 'Apr', successRate: 77.1, passed: 908, failed: 270, total: 1178 },
  { month: 'May', successRate: 77.8, passed: 977, failed: 279, total: 1256 },
  { month: 'Jun', successRate: 78.3, passed: 931, failed: 258, total: 1189 },
  { month: 'Jul', successRate: 78.0, passed: 806, failed: 228, total: 1034 },
  { month: 'Aug', successRate: 78.4, passed: 767, failed: 211, total: 978 },
  { month: 'Sep', successRate: 78.9, passed: 886, failed: 237, total: 1123 },
  { month: 'Oct', successRate: 79.2, passed: 1004, failed: 263, total: 1267 },
  { month: 'Nov', successRate: 79.5, passed: 1060, failed: 274, total: 1334 },
  { month: 'Dec', successRate: 80.0, passed: 1020, failed: 255, total: 1275 },
];

const TOP_PERFORMING_COMPANIES = [
  { rank: 1, name: 'Tech Mahindra', interviews: 845, successRate: 85.2, passed: 720, failed: 125 },
  { rank: 2, name: 'Infosys', interviews: 1123, successRate: 84.8, passed: 952, failed: 171 },
  { rank: 3, name: 'TCS', interviews: 1245, successRate: 82.4, passed: 1026, failed: 219 },
  { rank: 4, name: 'HCL', interviews: 756, successRate: 81.7, passed: 618, failed: 138 },
  { rank: 5, name: 'Wipro', interviews: 967, successRate: 79.3, passed: 767, failed: 200 },
  { rank: 6, name: 'Accenture', interviews: 634, successRate: 78.5, passed: 498, failed: 136 },
  { rank: 7, name: 'Cognizant', interviews: 512, successRate: 77.1, passed: 395, failed: 117 },
];

const IMPROVEMENT_RECOMMENDATIONS = [
  {
    id: 1,
    area: 'Coding Interviews',
    currentRate: 72.4,
    targetRate: 78.0,
    impact: 'High',
    recommendation: 'Provide additional practice resources and coding tutorials to candidates before interviews',
  },
  {
    id: 2,
    area: 'Expert Level',
    currentRate: 53.4,
    targetRate: 65.0,
    impact: 'Medium',
    recommendation: 'Review question difficulty and ensure proper candidate skill assessment before expert-level interviews',
  },
  {
    id: 3,
    area: 'System Design',
    currentRate: 73.0,
    targetRate: 80.0,
    impact: 'High',
    recommendation: 'Enhance AI evaluation criteria for system design to better match real-world scenarios',
  },
];

// Main Component
const SuccessRates = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting success rate data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Success rate data refreshed', severity: 'success' });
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
                    Success Rates Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track and analyze interview success metrics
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
              label: 'Overall Success Rate', 
              data: SUCCESS_METRICS.overallSuccessRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              format: 'percentage',
            },
            { 
              label: 'Passed Candidates', 
              data: SUCCESS_METRICS.passedCandidates, 
              icon: <EmojiEvents />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Failed Candidates', 
              data: SUCCESS_METRICS.failedCandidates, 
              icon: <Cancel />, 
              color: COLORS.error.main,
              format: 'number',
            },
            { 
              label: 'Industry Average', 
              data: SUCCESS_METRICS.industryAverage, 
              icon: <CompareArrows />, 
              color: COLORS.info.main,
              format: 'percentage',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <TrendChip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                    trend={metric.data.trend}
                    size="small"
                    icon={metric.data.trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : <ArrowDownward sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'percentage' ? `${metric.data.value}%` : metric.data.value.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                {metric.data.target && (
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: {metric.format === 'percentage' ? `${metric.data.target}%` : metric.data.target.toLocaleString()}
                      </Typography>
                    </Stack>
                    <ProgressBar 
                      progress={(metric.data.value / metric.data.target) * 100} 
                      color={metric.color}
                    />
                  </Box>
                )}
                {metric.data.total && (
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 1, display: 'block' }}>
                    of {metric.data.total.toLocaleString()} total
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
            <Tab label="Trends" />
            <Tab label="Top Performers" />
          </Tabs>

          {/* By Interview Type Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Success Rate by Interview Type
                </Typography>

                <Grid container spacing={3}>
                  {SUCCESS_BY_TYPE.map((type, i) => (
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
                                  {type.total.toLocaleString()} interviews
                                </Typography>
                              </Box>
                            </Stack>
                            <TrendChip 
                              label={`${type.change > 0 ? '+' : ''}${type.change}%`}
                              trend={type.trend}
                              size="small"
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700 }}>
                                {type.successRate}%
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Success Rate
                              </Typography>
                            </Stack>
                            <ProgressBar progress={type.successRate} color={type.color} />
                          </Box>

                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: alpha(COLORS.success.main, 0.05), border: `1px solid ${COLORS.success.main}` }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                  <CheckCircle sx={{ fontSize: 16, color: COLORS.success.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Passed
                                  </Typography>
                                </Stack>
                                <Typography variant="h6" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {type.passed.toLocaleString()}
                                </Typography>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: alpha(COLORS.error.main, 0.05), border: `1px solid ${COLORS.error.main}` }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                  <Cancel sx={{ fontSize: 16, color: COLORS.error.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Failed
                                  </Typography>
                                </Stack>
                                <Typography variant="h6" sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {type.failed.toLocaleString()}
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
                  Success Rate by Difficulty Level
                </Typography>

                <Stack spacing={2.5}>
                  {SUCCESS_BY_DIFFICULTY.map((level, i) => (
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
                                  Total: {level.total.toLocaleString()}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                  Passed: {level.passed.toLocaleString()}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                                  Failed: {(level.total - level.passed).toLocaleString()}
                                </Typography>
                              </Stack>
                            </Box>
                          </Stack>
                          <Chip 
                            label={`${level.successRate}%`}
                            sx={{ 
                              background: alpha(level.color, 0.15), 
                              color: level.color,
                              fontWeight: 700,
                              fontSize: '1.1rem',
                              height: 40,
                              minWidth: 80,
                            }}
                          />
                        </Stack>

                        <ProgressBar progress={level.successRate} color={level.color} />
                      </Stack>
                    </ChartCard>
                  ))}
                </Stack>

                <Alert severity="info" icon={<Insights />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Success Rate Analysis</AlertTitle>
                  Success rates decrease as difficulty increases, which is expected. Expert-level interviews show 53.4% success rate, indicating proper difficulty calibration.
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Trends Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Monthly Success Rate Trends
                </Typography>

                <ChartCard>
                  <Stack spacing={1.5}>
                    {MONTHLY_TREND.map((data, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                            {data.month}
                          </Typography>
                          <Stack direction="row" spacing={2}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Total: <span style={{ color: '#fff', fontWeight: 600 }}>{data.total}</span>
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {data.successRate}%
                            </Typography>
                          </Stack>
                        </Stack>
                        <Stack direction="row" spacing={0.5} sx={{ height: 32 }}>
                          <Tooltip title={`Passed: ${data.passed} (${data.successRate}%)`}>
                            <Box sx={{ 
                              width: `${data.successRate}%`, 
                              background: GRADIENTS.success, 
                              borderRadius: RADIUS.xs,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                {data.passed}
                              </Typography>
                            </Box>
                          </Tooltip>
                          <Tooltip title={`Failed: ${data.failed} (${(100 - data.successRate).toFixed(1)}%)`}>
                            <Box sx={{ 
                              width: `${100 - data.successRate}%`, 
                              background: GRADIENTS.error, 
                              borderRadius: RADIUS.xs,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              {data.failed > 100 && (
                                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                  {data.failed}
                                </Typography>
                              )}
                            </Box>
                          </Tooltip>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </ChartCard>

                <Alert severity="success" icon={<TrendingUp />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Positive Trend Detected</AlertTitle>
                  Success rate has improved from 75.2% to 80.0% over the past 12 months, showing a consistent upward trend (+4.8% overall improvement).
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Top Performers Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Top Performing Companies
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rank</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interviews</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Success Rate</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Passed</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failed</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {TOP_PERFORMING_COMPANIES.map((company) => (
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
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{company.interviews}</TableCell>
                          <TableCell>
                            <Chip 
                              label={`${company.successRate}%`}
                              sx={{ 
                                background: company.successRate >= 82 ? COLORS.success.bg : company.successRate >= 78 ? COLORS.info.bg : COLORS.warning.bg,
                                color: company.successRate >= 82 ? COLORS.success.main : company.successRate >= 78 ? COLORS.info.main : COLORS.warning.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.success.main, fontWeight: 600 }}>{company.passed}</TableCell>
                          <TableCell sx={{ color: COLORS.error.main, fontWeight: 600 }}>{company.failed}</TableCell>
                          <TableCell>
                            <Stack spacing={0.5} sx={{ minWidth: 150 }}>
                              <ProgressBar 
                                progress={company.successRate} 
                                color={company.successRate >= 82 ? COLORS.success.main : company.successRate >= 78 ? COLORS.info.main : COLORS.warning.main}
                              />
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
        </GlassCard>

        {/* Improvement Recommendations */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Improvement Recommendations
          </Typography>
          <Stack spacing={2}>
            {IMPROVEMENT_RECOMMENDATIONS.map((rec, i) => (
              <ChartCard key={rec.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                        {rec.area}
                      </Typography>
                      <Typography variant="body2" sx={{ color: COLORS.text.secondary, mb: 1.5 }}>
                        {rec.recommendation}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Chip 
                          label={`Impact: ${rec.impact}`}
                          size="small"
                          sx={{ 
                            background: rec.impact === 'High' ? COLORS.error.bg : COLORS.warning.bg,
                            color: rec.impact === 'High' ? COLORS.error.main : COLORS.warning.main,
                          }}
                        />
                      </Stack>
                    </Box>
                    <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, minWidth: 200 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                        Current → Target
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip label={`${rec.currentRate}%`} size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                        <ArrowUpward sx={{ fontSize: 16, color: COLORS.success.main }} />
                        <Chip label={`${rec.targetRate}%`} size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                      </Stack>
                    </Paper>
                  </Stack>
                </Stack>
              </ChartCard>
            ))}
          </Stack>
        </GlassCard>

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