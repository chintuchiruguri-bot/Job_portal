/**
 * ============================================================
 * ⏱️ TIME ANALYTICS - SUPER ADMIN ANALYTICS
 * ============================================================
 * Complete time-based analytics with:
 * - Average interview duration
 * - Duration by interview type
 * - Peak hours and days analysis
 * - Scheduling efficiency
 * - Time-to-complete metrics
 * - Response time tracking
 * - Waiting time analysis
 * - Time zone distribution
 * - Productivity patterns
 * - Duration trends
 * - Time optimization insights
 * - Hourly/daily/monthly breakdowns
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
  Schedule, Timer, AccessTime, TrendingUp, TrendingDown, CalendarToday,
  WatchLater, Alarm, EventAvailable, DateRange, Today, QueryBuilder,
  BarChart, ShowChart, Timeline, Analytics, Insights, Speed, Refresh,
  CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat, Assessment,
  Brightness1, WbSunny, Brightness3, NightsStay, LightMode, DarkMode,
  Public, Language, LocationOn, Flag, CheckCircle, Warning, Info,
  Code, Psychology, Description, Architecture, Business, People,
  EventBusy, EventNote, Event, Autorenew, HourglassEmpty, HourglassFull,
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
    background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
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

const TimeBar = styled(Box)(({ duration, maxDuration = 120 }) => {
  const percentage = (duration / maxDuration) * 100;
  const getColor = () => {
    if (duration <= 30) return COLORS.success.main;
    if (duration <= 45) return COLORS.info.main;
    if (duration <= 60) return COLORS.warning.main;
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

// Mock Time Analytics Data
const TIME_METRICS = {
  avgDuration: { value: 42, change: -3.5, trend: 'down', target: 45, unit: 'minutes' },
  totalTime: { value: 8736, change: 12.3, trend: 'up', unit: 'hours' },
  avgWaitTime: { value: 8, change: -15.2, trend: 'down', target: 10, unit: 'minutes' },
  avgResponseTime: { value: 2.5, change: -8.7, trend: 'down', target: 3, unit: 'minutes' },
};

const DURATION_BY_TYPE = [
  { 
    type: 'Technical', 
    icon: <Code />,
    color: COLORS.primary.main,
    avgDuration: 48, 
    minDuration: 25,
    maxDuration: 85,
    interviews: 5234,
    trend: 'down',
    change: -2.5,
  },
  { 
    type: 'Behavioral', 
    icon: <Psychology />,
    color: COLORS.success.main,
    avgDuration: 38, 
    minDuration: 20,
    maxDuration: 62,
    interviews: 3742,
    trend: 'down',
    change: -4.2,
  },
  { 
    type: 'System Design', 
    icon: <Architecture />,
    color: COLORS.info.main,
    avgDuration: 52, 
    minDuration: 30,
    maxDuration: 95,
    interviews: 2115,
    trend: 'up',
    change: 1.8,
  },
  { 
    type: 'Coding', 
    icon: <Description />,
    color: COLORS.warning.main,
    avgDuration: 35, 
    minDuration: 18,
    maxDuration: 58,
    interviews: 1367,
    trend: 'down',
    change: -3.5,
  },
];

const PEAK_HOURS = [
  { hour: '08:00', label: '8 AM', interviews: 245, avgDuration: 38, period: 'morning' },
  { hour: '09:00', label: '9 AM', interviews: 567, avgDuration: 41, period: 'morning' },
  { hour: '10:00', label: '10 AM', interviews: 892, avgDuration: 43, period: 'morning' },
  { hour: '11:00', label: '11 AM', interviews: 1023, avgDuration: 44, period: 'morning' },
  { hour: '12:00', label: '12 PM', interviews: 678, avgDuration: 39, period: 'afternoon' },
  { hour: '13:00', label: '1 PM', interviews: 456, avgDuration: 37, period: 'afternoon' },
  { hour: '14:00', label: '2 PM', interviews: 834, avgDuration: 42, period: 'afternoon' },
  { hour: '15:00', label: '3 PM', interviews: 956, avgDuration: 43, period: 'afternoon' },
  { hour: '16:00', label: '4 PM', interviews: 823, avgDuration: 41, period: 'afternoon' },
  { hour: '17:00', label: '5 PM', interviews: 612, avgDuration: 38, period: 'evening' },
  { hour: '18:00', label: '6 PM', interviews: 389, avgDuration: 35, period: 'evening' },
  { hour: '19:00', label: '7 PM', interviews: 167, avgDuration: 32, period: 'evening' },
];

const PEAK_DAYS = [
  { day: 'Monday', interviews: 2145, avgDuration: 43, efficiency: 88 },
  { day: 'Tuesday', interviews: 2467, avgDuration: 42, efficiency: 91 },
  { day: 'Wednesday', interviews: 2389, avgDuration: 41, efficiency: 92 },
  { day: 'Thursday', interviews: 2234, avgDuration: 42, efficiency: 90 },
  { day: 'Friday', interviews: 1923, avgDuration: 40, efficiency: 87 },
  { day: 'Saturday', interviews: 823, avgDuration: 38, efficiency: 85 },
  { day: 'Sunday', interviews: 477, avgDuration: 36, efficiency: 82 },
];

const MONTHLY_DURATION_TREND = [
  { month: 'Jan', avgDuration: 45, totalHours: 642, interviews: 856 },
  { month: 'Feb', avgDuration: 44, totalHours: 677, interviews: 923 },
  { month: 'Mar', avgDuration: 44, totalHours: 766, interviews: 1045 },
  { month: 'Apr', avgDuration: 43, totalHours: 844, interviews: 1178 },
  { month: 'May', avgDuration: 43, totalHours: 900, interviews: 1256 },
  { month: 'Jun', avgDuration: 42, totalHours: 832, interviews: 1189 },
  { month: 'Jul', avgDuration: 42, totalHours: 723, interviews: 1034 },
  { month: 'Aug', avgDuration: 41, totalHours: 668, interviews: 978 },
  { month: 'Sep', avgDuration: 42, totalHours: 785, interviews: 1123 },
  { month: 'Oct', avgDuration: 41, totalHours: 865, interviews: 1267 },
  { month: 'Nov', avgDuration: 42, totalHours: 933, interviews: 1334 },
  { month: 'Dec', avgDuration: 42, totalHours: 892, interviews: 1275 },
];

const TIME_ZONES = [
  { zone: 'IST (UTC+5:30)', region: 'India', interviews: 8945, percentage: 72, avgDuration: 43 },
  { zone: 'EST (UTC-5)', region: 'US East', interviews: 1245, percentage: 10, avgDuration: 41 },
  { zone: 'PST (UTC-8)', region: 'US West', interviews: 622, percentage: 5, avgDuration: 39 },
  { zone: 'GMT (UTC+0)', region: 'UK', interviews: 623, percentage: 5, avgDuration: 40 },
  { zone: 'SGT (UTC+8)', region: 'Singapore', interviews: 498, percentage: 4, avgDuration: 42 },
  { zone: 'Others', region: 'Various', interviews: 525, percentage: 4, avgDuration: 38 },
];

const EFFICIENCY_METRICS = [
  { 
    metric: 'Scheduling Efficiency', 
    value: 89, 
    description: 'Interviews completed within scheduled time',
    color: COLORS.success.main,
  },
  { 
    metric: 'On-Time Start Rate', 
    value: 92, 
    description: 'Interviews starting within 5 minutes of scheduled time',
    color: COLORS.success.main,
  },
  { 
    metric: 'Completion Rate', 
    value: 94, 
    description: 'Interviews completed without interruption',
    color: COLORS.success.main,
  },
  { 
    metric: 'Time Variance', 
    value: 12, 
    description: 'Average deviation from estimated duration (minutes)',
    color: COLORS.warning.main,
  },
];

const TIME_OPTIMIZATION_TIPS = [
  {
    id: 1,
    category: 'Peak Hours',
    title: 'Optimize Scheduling During Peak Hours',
    impact: 'High',
    description: 'Schedule high-priority interviews during 10-11 AM when completion rates are highest (91%)',
    potentialSavings: '15% reduction in rescheduling',
  },
  {
    id: 2,
    category: 'Duration',
    title: 'Reduce Technical Interview Duration',
    impact: 'Medium',
    description: 'Technical interviews averaging 48 minutes can be optimized to 42 minutes with better question structure',
    potentialSavings: '12% time savings',
  },
  {
    id: 3,
    category: 'Efficiency',
    title: 'Implement Buffer Time Between Interviews',
    impact: 'Medium',
    description: 'Add 5-minute buffers to reduce wait time and improve candidate experience',
    potentialSavings: '20% reduction in delays',
  },
];

// Main Component
const TimeAnalytics = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting time analytics data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Time analytics data refreshed', severity: 'success' });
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
                    Time Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track and optimize interview time metrics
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
              label: 'Avg Duration', 
              data: TIME_METRICS.avgDuration, 
              icon: <Timer />, 
              color: COLORS.info.main,
            },
            { 
              label: 'Total Interview Time', 
              data: TIME_METRICS.totalTime, 
              icon: <HourglassFull />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Avg Wait Time', 
              data: TIME_METRICS.avgWaitTime, 
              icon: <HourglassEmpty />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Avg Response Time', 
              data: TIME_METRICS.avgResponseTime, 
              icon: <Speed />, 
              color: COLORS.warning.main,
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
                  {metric.data.value.toLocaleString()} {metric.data.unit}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                {metric.data.target && (
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: {metric.data.target} {metric.data.unit}
                      </Typography>
                    </Stack>
                    <TimeBar duration={metric.data.value} maxDuration={metric.data.target * 1.5} />
                  </Box>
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
            <Tab label="Peak Hours" />
            <Tab label="Peak Days" />
            <Tab label="Time Zones" />
          </Tabs>

          {/* By Interview Type Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Duration by Interview Type
                </Typography>

                <Grid container spacing={3}>
                  {DURATION_BY_TYPE.map((type, i) => (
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
                                  {type.interviews.toLocaleString()} interviews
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
                                {type.avgDuration} min
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Average Duration
                              </Typography>
                            </Stack>
                            <TimeBar duration={type.avgDuration} maxDuration={120} />
                          </Box>

                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: alpha(COLORS.success.main, 0.05), border: `1px solid ${COLORS.success.main}` }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                  <AccessTime sx={{ fontSize: 16, color: COLORS.success.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Minimum
                                  </Typography>
                                </Stack>
                                <Typography variant="h6" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {type.minDuration} min
                                </Typography>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: alpha(COLORS.error.main, 0.05), border: `1px solid ${COLORS.error.main}` }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                  <Timer sx={{ fontSize: 16, color: COLORS.error.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Maximum
                                  </Typography>
                                </Stack>
                                <Typography variant="h6" sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {type.maxDuration} min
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

          {/* Peak Hours Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Interview Activity by Hour
                </Typography>

                <ChartCard>
                  <Stack spacing={1.5}>
                    {PEAK_HOURS.map((hour, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ 
                              width: 36, 
                              height: 36, 
                              background: hour.period === 'morning' ? alpha(COLORS.warning.main, 0.15) : 
                                         hour.period === 'afternoon' ? alpha(COLORS.primary.main, 0.15) : 
                                         alpha(COLORS.secondary.main, 0.15),
                              color: hour.period === 'morning' ? COLORS.warning.main : 
                                     hour.period === 'afternoon' ? COLORS.primary.main : 
                                     COLORS.secondary.main,
                            }}>
                              {hour.period === 'morning' ? <WbSunny sx={{ fontSize: 18 }} /> : 
                               hour.period === 'afternoon' ? <Brightness1 sx={{ fontSize: 18 }} /> : 
                               <NightsStay sx={{ fontSize: 18 }} />}
                            </Avatar>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                              {hour.label}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={2}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Interviews: <span style={{ color: '#fff', fontWeight: 600 }}>{hour.interviews}</span>
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                              Avg: {hour.avgDuration} min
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
                              width: `${(hour.interviews / 1200) * 100}%`,
                              background: hour.period === 'morning' ? GRADIENTS.warning : 
                                         hour.period === 'afternoon' ? GRADIENTS.primary : 
                                         GRADIENTS.error,
                              borderRadius: RADIUS.xs,
                              display: 'flex',
                              alignItems: 'center',
                              paddingLeft: 2,
                              transition: 'width 0.5s ease',
                            }}
                          >
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {hour.interviews}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                </ChartCard>

                <Alert severity="success" icon={<Insights />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Peak Hour Analysis</AlertTitle>
                  Maximum activity occurs between 10-11 AM with 1,023 interviews. Consider increasing resources during this window.
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Peak Days Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Interview Activity by Day of Week
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Day</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interviews</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Duration</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Efficiency</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Activity</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {PEAK_DAYS.map((day, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ 
                                width: 36, 
                                height: 36, 
                                background: alpha(COLORS.primary.main, 0.15), 
                                color: COLORS.primary.main,
                                fontWeight: 700,
                                fontSize: '0.8rem',
                              }}>
                                {day.day.slice(0, 3)}
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {day.day}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {day.interviews.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={`${day.avgDuration} min`}
                              sx={{ 
                                background: COLORS.info.bg, 
                                color: COLORS.info.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={`${day.efficiency}%`}
                              sx={{ 
                                background: day.efficiency >= 90 ? COLORS.success.bg : day.efficiency >= 85 ? COLORS.info.bg : COLORS.warning.bg,
                                color: day.efficiency >= 90 ? COLORS.success.main : day.efficiency >= 85 ? COLORS.info.main : COLORS.warning.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack spacing={0.5} sx={{ minWidth: 150 }}>
                              <TimeBar duration={day.avgDuration} maxDuration={60} />
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <Alert severity="info" icon={<CalendarToday />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Weekly Pattern</AlertTitle>
                  Tuesday and Wednesday show highest activity and efficiency. Weekend interviews are 65% lower than weekday average.
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Time Zones Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Interview Distribution by Time Zone
                </Typography>

                <Stack spacing={2}>
                  {TIME_ZONES.map((zone, i) => (
                    <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={1.5}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              <Public />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {zone.zone}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {zone.region} • {zone.interviews.toLocaleString()} interviews • {zone.percentage}%
                              </Typography>
                            </Box>
                          </Stack>
                          <Chip 
                            label={`${zone.avgDuration} min avg`}
                            sx={{ 
                              background: COLORS.info.bg, 
                              color: COLORS.info.main,
                              fontWeight: 700,
                            }}
                          />
                        </Stack>

                        <Box sx={{ position: 'relative', height: 32 }}>
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${zone.percentage * 1.3}%`,
                              background: GRADIENTS.primary,
                              borderRadius: RADIUS.xs,
                              display: 'flex',
                              alignItems: 'center',
                              paddingLeft: 2,
                              transition: 'width 0.5s ease',
                            }}
                          >
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {zone.percentage}%
                            </Typography>
                          </Box>
                        </Box>
                      </Stack>
                    </ChartCard>
                  ))}
                </Stack>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Efficiency Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Scheduling Efficiency Metrics
              </Typography>
              <Stack spacing={2.5}>
                {EFFICIENCY_METRICS.map((metric, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                          {metric.metric}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {metric.description}
                        </Typography>
                      </Box>
                      <Chip 
                        label={`${metric.value}${metric.metric.includes('Rate') || metric.metric.includes('Efficiency') ? '%' : ' min'}`}
                        sx={{ 
                          background: alpha(metric.color, 0.15), 
                          color: metric.color,
                          fontWeight: 700,
                          fontSize: '1rem',
                          height: 36,
                        }}
                      />
                    </Stack>
                    {metric.metric.includes('Rate') || metric.metric.includes('Efficiency') ? (
                      <TimeBar duration={metric.value} maxDuration={100} />
                    ) : null}
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>

          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Monthly Duration Trend
              </Typography>
              <Stack spacing={1.5}>
                {MONTHLY_DURATION_TREND.slice(-6).map((data, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                        {data.month}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {data.interviews} interviews
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                          {data.avgDuration} min avg
                        </Typography>
                      </Stack>
                    </Stack>
                    <TimeBar duration={data.avgDuration} maxDuration={60} />
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Optimization Tips */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Time Optimization Recommendations
          </Typography>
          <Stack spacing={2}>
            {TIME_OPTIMIZATION_TIPS.map((tip, i) => (
              <ChartCard key={tip.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                        <Chip 
                          label={tip.category}
                          size="small"
                          sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                        />
                        <Chip 
                          label={`Impact: ${tip.impact}`}
                          size="small"
                          sx={{ 
                            background: tip.impact === 'High' ? COLORS.error.bg : COLORS.warning.bg,
                            color: tip.impact === 'High' ? COLORS.error.main : COLORS.warning.main,
                          }}
                        />
                      </Stack>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                        {tip.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                        {tip.description}
                      </Typography>
                    </Box>
                    <Paper sx={{ p: 2, background: alpha(COLORS.success.main, 0.05), border: `1px solid ${COLORS.success.main}`, minWidth: 180 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                        Potential Savings
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        {tip.potentialSavings}
                      </Typography>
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

export default TimeAnalytics;