/**
 * ============================================================
 * 📹 INTERVIEW VOLUME - SUPER ADMIN INTERVIEW ANALYTICS
 * ============================================================
 * Comprehensive interview volume analytics with:
 * - Total interview volume tracking
 * - Interview type breakdown
 * - Scheduling patterns & trends
 * - Completion rate analysis
 * - Interview duration metrics
 * - Peak time identification
 * - Day-of-week patterns
 * - Interview format distribution
 * - Interviewer workload
 * - Candidate participation rates
 * - Geographic distribution
 * - Seasonal trend analysis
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
  VideoCall, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  Event, EventAvailable, EventBusy, CalendarToday,
  AccessTime, WatchLater, Alarm, AlarmOn, QueryBuilder,
  LocationOn, Language, Business, Work, Star,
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
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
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
const INTERVIEW_VOLUME_TREND = [
  { month: 'Jan', scheduled: 4567, completed: 3892, cancelled: 445, noShow: 230, technical: 2456, behavioral: 1234, system: 202 },
  { month: 'Feb', scheduled: 4892, completed: 4178, cancelled: 478, noShow: 236, technical: 2634, behavioral: 1323, system: 221 },
  { month: 'Mar', scheduled: 5234, completed: 4489, cancelled: 512, noShow: 233, technical: 2823, behavioral: 1421, system: 245 },
  { month: 'Apr', scheduled: 5678, completed: 4867, cancelled: 545, noShow: 266, technical: 3056, behavioral: 1534, system: 277 },
  { month: 'May', scheduled: 6123, completed: 5267, cancelled: 578, noShow: 278, technical: 3301, behavioral: 1656, system: 310 },
  { month: 'Jun', scheduled: 6589, completed: 5678, cancelled: 612, noShow: 299, technical: 3556, behavioral: 1789, system: 333 },
  { month: 'Jul', scheduled: 7089, completed: 6123, cancelled: 645, noShow: 321, technical: 3834, behavioral: 1923, system: 366 },
  { month: 'Aug', scheduled: 7634, completed: 6598, cancelled: 678, noShow: 358, technical: 4134, behavioral: 2067, system: 397 },
  { month: 'Sep', scheduled: 8234, completed: 7123, cancelled: 712, noShow: 399, technical: 4456, behavioral: 2234, system: 433 },
  { month: 'Oct', scheduled: 8892, completed: 7689, cancelled: 745, noShow: 458, technical: 4812, behavioral: 2423, system: 454 },
  { month: 'Nov', scheduled: 9567, completed: 8278, cancelled: 778, noShow: 511, technical: 5178, behavioral: 2612, system: 488 },
  { month: 'Dec', scheduled: 10345, completed: 8967, cancelled: 812, noShow: 566, technical: 5601, behavioral: 2823, system: 543 },
];

const INTERVIEW_TYPE_BREAKDOWN = [
  { type: 'Technical', count: 5601, percentage: 54.1, avgDuration: 45, completionRate: 88.4, color: COLORS.primary.main },
  { type: 'Behavioral', count: 2823, percentage: 27.3, avgDuration: 38, completionRate: 91.2, color: COLORS.success.main },
  { type: 'System Design', count: 543, percentage: 5.2, avgDuration: 62, completionRate: 85.7, color: COLORS.info.main },
  { type: 'Case Study', count: 678, percentage: 6.6, avgDuration: 54, completionRate: 87.3, color: COLORS.warning.main },
  { type: 'Cultural Fit', count: 489, percentage: 4.7, avgDuration: 32, completionRate: 93.1, color: COLORS.secondary.main },
  { type: 'Coding Challenge', count: 211, percentage: 2.1, avgDuration: 52, completionRate: 82.9, color: COLORS.error.main },
];

const INTERVIEW_BY_DAY = [
  { day: 'Monday', scheduled: 1892, completed: 1634, rate: 86.4, peak: '10:00 AM' },
  { day: 'Tuesday', scheduled: 2156, completed: 1867, rate: 86.6, peak: '2:00 PM' },
  { day: 'Wednesday', scheduled: 2234, completed: 1945, rate: 87.1, peak: '11:00 AM' },
  { day: 'Thursday', scheduled: 2089, completed: 1823, rate: 87.3, peak: '3:00 PM' },
  { day: 'Friday', scheduled: 1678, completed: 1456, rate: 86.8, peak: '10:00 AM' },
  { day: 'Saturday', scheduled: 189, completed: 156, rate: 82.5, peak: '11:00 AM' },
  { day: 'Sunday', scheduled: 107, completed: 86, rate: 80.4, peak: '2:00 PM' },
];

const INTERVIEW_BY_HOUR = [
  { hour: '8:00 AM', interviews: 234, utilization: 45.2 },
  { hour: '9:00 AM', interviews: 456, utilization: 62.3 },
  { hour: '10:00 AM', interviews: 892, utilization: 84.7 },
  { hour: '11:00 AM', interviews: 934, utilization: 89.2 },
  { hour: '12:00 PM', interviews: 512, utilization: 58.4 },
  { hour: '1:00 PM', interviews: 678, utilization: 71.6 },
  { hour: '2:00 PM', interviews: 1023, utilization: 91.4 },
  { hour: '3:00 PM', interviews: 967, utilization: 88.6 },
  { hour: '4:00 PM', interviews: 823, utilization: 82.3 },
  { hour: '5:00 PM', interviews: 567, utilization: 68.9 },
  { hour: '6:00 PM', interviews: 289, utilization: 52.1 },
  { hour: '7:00 PM', interviews: 123, utilization: 38.7 },
];

const DURATION_DISTRIBUTION = [
  { range: '0-15 min', count: 456, percentage: 5.1, status: 'Incomplete' },
  { range: '15-30 min', count: 892, percentage: 10.0, status: 'Short' },
  { range: '30-45 min', count: 3234, percentage: 36.1, status: 'Standard' },
  { range: '45-60 min', count: 2678, percentage: 29.9, status: 'Extended' },
  { range: '60-90 min', count: 1456, percentage: 16.2, status: 'Long' },
  { range: '90+ min', count: 251, percentage: 2.8, status: 'Very Long' },
];

const GEOGRAPHIC_DISTRIBUTION = [
  { region: 'North America', interviews: 4234, percentage: 47.2, timezone: 'EST/PST', growth: 12.3 },
  { region: 'Europe', interviews: 2345, percentage: 26.2, timezone: 'CET/GMT', growth: 15.7 },
  { region: 'Asia Pacific', interviews: 1567, percentage: 17.5, timezone: 'IST/SGT', growth: 18.9 },
  { region: 'Latin America', interviews: 534, percentage: 6.0, timezone: 'BRT/ART', growth: 21.4 },
  { region: 'Middle East', interviews: 189, percentage: 2.1, timezone: 'GST/AST', growth: 14.2 },
  { region: 'Africa', interviews: 98, percentage: 1.1, timezone: 'CAT/EAT', growth: 19.8 },
];

const INTERVIEWER_WORKLOAD = [
  { interviewer: 'AI System #1', interviews: 2345, hours: 1876, avgPerDay: 12.4, utilization: 87.2 },
  { interviewer: 'AI System #2', interviews: 2234, hours: 1789, avgPerDay: 11.8, utilization: 85.6 },
  { interviewer: 'AI System #3', interviews: 2123, hours: 1698, avgPerDay: 11.2, utilization: 83.4 },
  { interviewer: 'AI System #4', interviews: 1456, hours: 1167, avgPerDay: 7.7, utilization: 68.9 },
  { interviewer: 'AI System #5', interviews: 809, hours: 647, avgPerDay: 4.3, utilization: 47.8 },
];

const FORMAT_DISTRIBUTION = [
  { format: 'Live AI Interview', count: 6234, percentage: 69.5, satisfaction: 4.6 },
  { format: 'Recorded Response', count: 1892, percentage: 21.1, satisfaction: 4.3 },
  { format: 'Hybrid', count: 567, percentage: 6.3, satisfaction: 4.7 },
  { format: 'Text-based', count: 274, percentage: 3.1, satisfaction: 4.1 },
];

const CANCELLATION_REASONS = [
  { reason: 'Candidate Request', count: 345, percentage: 42.5 },
  { reason: 'Technical Issues', count: 198, percentage: 24.4 },
  { reason: 'Scheduling Conflict', count: 156, percentage: 19.2 },
  { reason: 'No Show', count: 89, percentage: 11.0 },
  { reason: 'Other', count: 24, percentage: 3.0 },
];

const COMPLETION_RATE_TREND = [
  { month: 'Jan', rate: 85.2, scheduled: 4567, completed: 3892 },
  { month: 'Feb', rate: 85.4, scheduled: 4892, completed: 4178 },
  { month: 'Mar', rate: 85.8, scheduled: 5234, completed: 4489 },
  { month: 'Apr', rate: 85.7, scheduled: 5678, completed: 4867 },
  { month: 'May', rate: 86.0, scheduled: 6123, completed: 5267 },
  { month: 'Jun', rate: 86.2, scheduled: 6589, completed: 5678 },
  { month: 'Jul', rate: 86.4, scheduled: 7089, completed: 6123 },
  { month: 'Aug', rate: 86.4, scheduled: 7634, completed: 6598 },
  { month: 'Sep', rate: 86.5, scheduled: 8234, completed: 7123 },
  { month: 'Oct', rate: 86.5, scheduled: 8892, completed: 7689 },
  { month: 'Nov', rate: 86.5, scheduled: 9567, completed: 8278 },
  { month: 'Dec', rate: 86.7, scheduled: 10345, completed: 8967 },
];

const OVERALL_METRICS = {
  totalScheduled: 10345,
  totalCompleted: 8967,
  completionRate: 86.7,
  avgDuration: 44,
  totalHours: 6546,
  avgPerDay: 345,
  growthRate: 18.4,
  cancellationRate: 7.8,
};

// Main Component
const InterviewVolume = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting interview volume data...', severity: 'info' });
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <VideoCall sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Interview Volume Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track interview volume and scheduling patterns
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
                  Total Scheduled
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalScheduled.toLocaleString()}
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.growthRate}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Completed
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalCompleted.toLocaleString()}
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
                  Completion Rate
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.completionRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Industry avg: 82%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Duration
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgDuration} min
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Per interview
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Interview Hours
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalHours.toLocaleString()}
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
                  Avg Per Day
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgPerDay}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Daily average
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Growth Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.growthRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Month over month
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Cancellation Rate
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.cancellationRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Including no-shows
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Interview Volume Trends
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
          {/* Interview Volume Trend */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Monthly Interview Volume & Status
              </Typography>
              <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Strong Growth</AlertTitle>
                Interview volume increased by 126% over the past 12 months (4,567 to 10,345)
              </Alert>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={INTERVIEW_VOLUME_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis yAxisId="left" stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="scheduled" 
                    fill={alpha(COLORS.primary.main, 0.2)} 
                    stroke={COLORS.primary.main}
                    strokeWidth={3}
                    name="Scheduled"
                  />
                  <Bar yAxisId="left" dataKey="completed" fill={COLORS.success.main} name="Completed" />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="cancelled" 
                    stroke={COLORS.error.main} 
                    strokeWidth={2}
                    name="Cancelled"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Interview Type Breakdown */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Interview Type Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RechartsPieChart>
                  <Pie
                    data={INTERVIEW_TYPE_BREAKDOWN}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ type, percentage }) => `${type}: ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {INTERVIEW_TYPE_BREAKDOWN.map((entry, index) => (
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

          {/* Interview by Hour */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Interview Volume by Hour
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={INTERVIEW_BY_HOUR}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="hour" stroke={COLORS.text.tertiary} angle={-45} textAnchor="end" height={80} />
                  <YAxis yAxisId="left" stroke={COLORS.text.tertiary} />
                  <YAxis yAxisId="right" orientation="right" stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="interviews" fill={COLORS.primary.main} name="Interviews" />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="utilization" 
                    stroke={COLORS.success.main} 
                    strokeWidth={3}
                    name="Utilization %"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Completion Rate Trend */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Completion Rate Trend
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={COMPLETION_RATE_TREND}>
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.success.main} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={COLORS.success.main} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} domain={[80, 90]} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="rate" 
                    stroke={COLORS.success.main} 
                    fillOpacity={1} 
                    fill="url(#colorRate)"
                    strokeWidth={3}
                    name="Completion Rate %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Duration Distribution */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Duration Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={DURATION_DISTRIBUTION} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis type="number" stroke={COLORS.text.tertiary} />
                  <YAxis dataKey="range" type="category" stroke={COLORS.text.tertiary} width={80} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Bar dataKey="count" fill={COLORS.info.main} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Interview Type Details */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Interview Type Performance
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interview Type</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Interviews</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Percentage</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Duration</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Completion Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {INTERVIEW_TYPE_BREAKDOWN.map((type, i) => (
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
                          <VideoCall sx={{ color: type.color, fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {type.type}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {type.count.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {type.percentage}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={type.percentage * 1.5}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: type.color },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {type.avgDuration} min
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ 
                        color: type.completionRate >= 90 ? COLORS.success.main : 
                               type.completionRate >= 85 ? COLORS.warning.main : COLORS.error.main,
                        fontWeight: 700,
                      }}>
                        {type.completionRate}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={type.completionRate >= 90 ? 'Excellent' : type.completionRate >= 85 ? 'Good' : 'Fair'}
                        size="small"
                        sx={{
                          background: type.completionRate >= 90 ? COLORS.success.bg : 
                                     type.completionRate >= 85 ? COLORS.warning.bg : COLORS.info.bg,
                          color: type.completionRate >= 90 ? COLORS.success.main : 
                                 type.completionRate >= 85 ? COLORS.warning.main : COLORS.info.main,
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

        {/* Interview by Day */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Interview Volume by Day of Week
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Day</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Scheduled</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Completed</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Completion Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Peak Time</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {INTERVIEW_BY_DAY.map((day, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {day.day}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {day.scheduled.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        {day.completed.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {day.rate}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={day.rate}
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
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {day.peak}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={day.rate >= 86 ? 'High' : day.rate >= 83 ? 'Medium' : 'Low'}
                        size="small"
                        sx={{
                          background: day.rate >= 86 ? COLORS.success.bg : 
                                     day.rate >= 83 ? COLORS.warning.bg : COLORS.error.bg,
                          color: day.rate >= 86 ? COLORS.success.main : 
                                 day.rate >= 83 ? COLORS.warning.main : COLORS.error.main,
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

        {/* Geographic & Format Distribution */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Geographic Distribution */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Geographic Distribution
              </Typography>
              <Stack spacing={2}>
                {GEOGRAPHIC_DISTRIBUTION.map((region, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <LocationOn sx={{ color: COLORS.info.main, fontSize: 18 }} />
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {region.region}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {region.interviews.toLocaleString()}
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {region.percentage}%
                        </Typography>
                        <Chip
                          icon={<TrendingUp />}
                          label={`+${region.growth}%`}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={region.percentage * 2}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Format & Interviewer Workload */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Interview Format Distribution
              </Typography>
              <Stack spacing={2}>
                {FORMAT_DISTRIBUTION.map((format, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {format.format}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          {format.count.toLocaleString()}
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {format.percentage}%
                        </Typography>
                        <Chip
                          icon={<Star />}
                          label={format.satisfaction}
                          size="small"
                          sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={format.percentage * 1.2}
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

        {/* Interviewer Workload */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            AI System Workload Distribution
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>AI System</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Interviews</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Hours</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Per Day</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Utilization</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {INTERVIEWER_WORKLOAD.map((interviewer, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {interviewer.interviewer}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {interviewer.interviews.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {interviewer.hours.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {interviewer.avgPerDay}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: interviewer.utilization >= 80 ? COLORS.success.main : 
                                 interviewer.utilization >= 60 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {interviewer.utilization}%
                        </Typography>
                        <Box sx={{ width: 80 }}>
                          <LinearProgress
                            variant="determinate"
                            value={interviewer.utilization}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: interviewer.utilization >= 80 ? COLORS.success.main : 
                                           interviewer.utilization >= 60 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={interviewer.utilization >= 80 ? 'Optimal' : interviewer.utilization >= 60 ? 'Good' : 'Low'}
                        size="small"
                        sx={{
                          background: interviewer.utilization >= 80 ? COLORS.success.bg : 
                                     interviewer.utilization >= 60 ? COLORS.warning.bg : COLORS.error.bg,
                          color: interviewer.utilization >= 80 ? COLORS.success.main : 
                                 interviewer.utilization >= 60 ? COLORS.warning.main : COLORS.error.main,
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

export default InterviewVolume;