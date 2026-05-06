/**
 * ============================================================
 * 🔄 RETENTION ANALYSIS - SUPER ADMIN PLATFORM ANALYTICS
 * ============================================================
 * Comprehensive retention analytics with:
 * - Cohort retention analysis
 * - Churn rate tracking
 * - User lifetime value (LTV)
 * - Retention curves
 * - Stickiness metrics
 * - Re-engagement tracking
 * - Dormancy analysis
 * - Win-back campaigns
 * - Retention by segment
 * - Product stickiness
 * - Long-term retention
 * - Predictive churn modeling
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
  Refresh as RefreshIcon, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  Loop, Replay, ExitToApp, PersonOff, PersonRemove,
  Autorenew, Update, AccessTime, CalendarToday,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, ScatterChart, Scatter,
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
const COHORT_RETENTION_DATA = [
  { 
    cohort: 'Jul 2024', 
    users: 8234,
    week1: 100, week2: 78, week3: 65, week4: 58, 
    month2: 45, month3: 38, month6: 28, month12: 21 
  },
  { 
    cohort: 'Aug 2024', 
    users: 9567,
    week1: 100, week2: 82, week3: 71, week4: 64, 
    month2: 52, month3: 45, month6: 35, month12: null 
  },
  { 
    cohort: 'Sep 2024', 
    users: 10123,
    week1: 100, week2: 85, week3: 75, week4: 68, 
    month2: 58, month3: 51, month6: null, month12: null 
  },
  { 
    cohort: 'Oct 2024', 
    users: 11234,
    week1: 100, week2: 87, week3: 78, week4: 72, 
    month2: 62, month3: null, month6: null, month12: null 
  },
  { 
    cohort: 'Nov 2024', 
    users: 12456,
    week1: 100, week2: 89, week3: 81, week4: 75, 
    month2: null, month3: null, month6: null, month12: null 
  },
  { 
    cohort: 'Dec 2024', 
    users: 13567,
    week1: 100, week2: 91, week3: 84, week4: null, 
    month2: null, month3: null, month6: null, month12: null 
  },
];

const RETENTION_CURVE_DATA = [
  { day: 'Day 1', retention: 100 },
  { day: 'Day 7', retention: 87 },
  { day: 'Day 14', retention: 76 },
  { day: 'Day 30', retention: 68 },
  { day: 'Day 60', retention: 58 },
  { day: 'Day 90', retention: 51 },
  { day: 'Day 180', retention: 42 },
  { day: 'Day 365', retention: 35 },
];

const CHURN_DATA = [
  { month: 'Jul', churned: 892, churnRate: 10.8, reactivated: 234 },
  { month: 'Aug', churned: 945, churnRate: 9.9, reactivated: 267 },
  { month: 'Sep', churned: 834, churnRate: 8.2, reactivated: 312 },
  { month: 'Oct', churned: 723, churnRate: 6.4, reactivated: 389 },
  { month: 'Nov', churned: 678, churnRate: 5.4, reactivated: 445 },
  { month: 'Dec', churned: 612, churnRate: 4.5, reactivated: 501 },
];

const USER_LIFECYCLE_DATA = [
  { stage: 'New Users', count: 13567, percentage: 16.9, color: COLORS.info.main },
  { stage: 'Active Users', count: 52345, percentage: 65.2, color: COLORS.success.main },
  { stage: 'At-Risk Users', count: 8234, percentage: 10.3, color: COLORS.warning.main },
  { stage: 'Dormant Users', count: 4123, percentage: 5.1, color: COLORS.error.main },
  { stage: 'Churned Users', count: 1965, percentage: 2.5, color: COLORS.text.tertiary },
];

const RETENTION_BY_SEGMENT = [
  { segment: 'Power Users', users: 8234, day30: 95, day90: 88, day365: 78, ltv: 248 },
  { segment: 'Regular Users', users: 32456, day30: 82, day90: 68, day365: 52, ltv: 124 },
  { segment: 'Casual Users', users: 28567, day30: 64, day90: 42, day365: 28, ltv: 68 },
  { segment: 'Trial Users', users: 10977, day30: 45, day90: 28, day365: 15, ltv: 32 },
];

const FEATURE_STICKINESS = [
  { feature: 'Job Search', dau: 34567, mau: 68234, ratio: 50.7, trend: '+2.3%' },
  { feature: 'AI Interviews', dau: 18234, mau: 45678, ratio: 39.9, trend: '+5.1%' },
  { feature: 'Profile', dau: 28456, mau: 62345, ratio: 45.6, trend: '+1.8%' },
  { feature: 'Applications', dau: 21567, mau: 52345, ratio: 41.2, trend: '+3.4%' },
  { feature: 'Messaging', dau: 15678, mau: 48234, ratio: 32.5, trend: '+4.2%' },
  { feature: 'Analytics', dau: 8234, mau: 32456, ratio: 25.4, trend: '+1.5%' },
];

const CHURN_REASONS = [
  { reason: 'Found Job', percentage: 32.4, count: 1982, preventable: false },
  { reason: 'Poor User Experience', percentage: 18.7, count: 1144, preventable: true },
  { reason: 'Lack of Relevant Jobs', percentage: 15.3, count: 936, preventable: true },
  { reason: 'Price Too High', percentage: 12.8, count: 783, preventable: true },
  { reason: 'Feature Limitations', percentage: 9.2, count: 563, preventable: true },
  { reason: 'Competition', percentage: 6.5, count: 398, preventable: false },
  { reason: 'Other', percentage: 5.1, count: 312, preventable: false },
];

const WINBACK_CAMPAIGNS = [
  { campaign: 'Re-engagement Email Series', sent: 8234, opened: 3456, converted: 892, rate: 10.8 },
  { campaign: 'Special Offer Promotion', sent: 5678, opened: 2345, converted: 678, rate: 11.9 },
  { campaign: 'New Feature Announcement', sent: 6789, opened: 2987, converted: 734, rate: 10.8 },
  { campaign: 'Personalized Recommendations', sent: 4567, opened: 2123, converted: 567, rate: 12.4 },
];

const OVERALL_METRICS = {
  overallRetention: 68.0,
  day30Retention: 68.0,
  day90Retention: 51.0,
  churnRate: 4.5,
  monthlyReactivation: 501,
  avgUserLifetime: 8.5,
  customerLTV: 124,
  retentionImprovement: 12.3,
};

// Main Component
const Retention = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('90d');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting retention data...', severity: 'info' });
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
                  <Loop sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Retention Analysis
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Monitor user retention and reduce churn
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
                  30-Day Retention
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.day30Retention}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +3.2%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  90-Day Retention
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.day90Retention}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +4.1%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Churn Rate
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.churnRate}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingDown sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    -1.9%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Reactivations
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.monthlyReactivation}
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
                  Avg User Lifetime
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgUserLifetime} mo
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average duration
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Customer LTV
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${OVERALL_METRICS.customerLTV}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Lifetime value
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Improvement
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.retentionImprovement}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  vs last quarter
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Overall Retention
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.overallRetention}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  All cohorts
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Retention Trends
          </Typography>
          <Stack direction="row" spacing={1}>
            {['30d', '90d', '180d', '1y'].map((range) => (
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
          {/* Retention Curve */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                User Retention Curve
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={RETENTION_CURVE_DATA}>
                  <defs>
                    <linearGradient id="colorRetention" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.primary.main} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={COLORS.primary.main} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="day" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="retention" 
                    stroke={COLORS.primary.main} 
                    fillOpacity={1} 
                    fill="url(#colorRetention)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* User Lifecycle */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                User Lifecycle Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsPieChart>
                  <Pie
                    data={USER_LIFECYCLE_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ stage, percentage }) => `${stage}: ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {USER_LIFECYCLE_DATA.map((entry, index) => (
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

          {/* Churn and Reactivation */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Churn Rate & Reactivations Trend
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={CHURN_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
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
                  <Bar yAxisId="left" dataKey="churned" fill={COLORS.error.main} name="Churned Users" />
                  <Bar yAxisId="left" dataKey="reactivated" fill={COLORS.success.main} name="Reactivated Users" />
                  <Line yAxisId="right" type="monotone" dataKey="churnRate" stroke={COLORS.warning.main} strokeWidth={3} name="Churn Rate (%)" />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Cohort Retention Table */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Cohort Retention Analysis
          </Typography>
          <Alert severity="info" sx={{ mb: 3, background: alpha(COLORS.info.main, 0.1) }}>
            <AlertTitle>Retention Insights</AlertTitle>
            Recent cohorts show improved retention rates. December cohort has 91% week-2 retention, up from 78% in July.
          </Alert>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cohort</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Users</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 1</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 2</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 3</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 4</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 2</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 3</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 6</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 12</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {COHORT_RETENTION_DATA.map((cohort, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {cohort.cohort}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {cohort.users.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${cohort.week1}%`}
                        size="small"
                        sx={{ 
                          background: alpha(COLORS.success.main, 1), 
                          color: '#fff',
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${cohort.week2}%`}
                        size="small"
                        sx={{ 
                          background: alpha(COLORS.success.main, cohort.week2 / 100), 
                          color: '#fff',
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${cohort.week3}%`}
                        size="small"
                        sx={{ 
                          background: alpha(COLORS.warning.main, cohort.week3 / 100), 
                          color: '#fff',
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      {cohort.week4 ? (
                        <Chip
                          label={`${cohort.week4}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.warning.main, cohort.week4 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month2 ? (
                        <Chip
                          label={`${cohort.month2}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.info.main, cohort.month2 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month3 ? (
                        <Chip
                          label={`${cohort.month3}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.info.main, cohort.month3 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month6 ? (
                        <Chip
                          label={`${cohort.month6}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.error.main, cohort.month6 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month12 ? (
                        <Chip
                          label={`${cohort.month12}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.error.main, cohort.month12 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </GlassCard>

        {/* Retention by Segment */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Retention by User Segment
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Segment</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Users</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>30-Day Retention</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>90-Day Retention</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>365-Day Retention</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Lifetime Value</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {RETENTION_BY_SEGMENT.map((segment, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {segment.segment}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {segment.users.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: segment.day30 >= 80 ? COLORS.success.main : 
                                 segment.day30 >= 60 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {segment.day30}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={segment.day30}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: segment.day30 >= 80 ? COLORS.success.main : 
                                           segment.day30 >= 60 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: segment.day90 >= 70 ? COLORS.success.main : 
                                 segment.day90 >= 50 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {segment.day90}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={segment.day90}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: segment.day90 >= 70 ? COLORS.success.main : 
                                           segment.day90 >= 50 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: segment.day365 >= 60 ? COLORS.success.main : 
                                 segment.day365 >= 40 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {segment.day365}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={segment.day365}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: segment.day365 >= 60 ? COLORS.success.main : 
                                           segment.day365 >= 40 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        ${segment.ltv}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={segment.day30 >= 80 ? 'Excellent' : segment.day30 >= 60 ? 'Good' : 'At Risk'}
                        size="small"
                        sx={{
                          background: segment.day30 >= 80 ? COLORS.success.bg : 
                                     segment.day30 >= 60 ? COLORS.warning.bg : COLORS.error.bg,
                          color: segment.day30 >= 80 ? COLORS.success.main : 
                                 segment.day30 >= 60 ? COLORS.warning.main : COLORS.error.main,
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

        {/* Feature Stickiness */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Feature Stickiness (DAU/MAU Ratio)
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feature</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Daily Active</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Monthly Active</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Stickiness Ratio</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Trend</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Health</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {FEATURE_STICKINESS.map((feature, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {feature.feature}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {feature.dau.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {feature.mau.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: feature.ratio >= 40 ? COLORS.success.main : 
                                 feature.ratio >= 30 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {feature.ratio}%
                        </Typography>
                        <Box sx={{ width: 80 }}>
                          <LinearProgress
                            variant="determinate"
                            value={feature.ratio}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: feature.ratio >= 40 ? COLORS.success.main : 
                                           feature.ratio >= 30 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={<TrendingUp />}
                        label={feature.trend}
                        size="small"
                        sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={feature.ratio >= 40 ? 'Sticky' : feature.ratio >= 30 ? 'Moderate' : 'Low'}
                        size="small"
                        sx={{
                          background: feature.ratio >= 40 ? COLORS.success.bg : 
                                     feature.ratio >= 30 ? COLORS.warning.bg : COLORS.error.bg,
                          color: feature.ratio >= 40 ? COLORS.success.main : 
                                 feature.ratio >= 30 ? COLORS.warning.main : COLORS.error.main,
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

        {/* Churn Reasons & Win-back Campaigns */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Churn Reasons */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top Churn Reasons
              </Typography>
              <Stack spacing={2}>
                {CHURN_REASONS.map((reason, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {reason.reason}
                        </Typography>
                        {reason.preventable && (
                          <Chip
                            label="Preventable"
                            size="small"
                            sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                          />
                        )}
                      </Stack>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          {reason.count}
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {reason.percentage}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={reason.percentage}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: reason.preventable ? COLORS.warning.main : COLORS.info.main 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Win-back Campaigns */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Win-back Campaign Performance
              </Typography>
              <Stack spacing={3}>
                {WINBACK_CAMPAIGNS.map((campaign, i) => (
                  <Box key={i}>
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                      {campaign.campaign}
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={3}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Sent
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {campaign.sent.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={3}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Opened
                          </Typography>
                          <Typography sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            {campaign.opened.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={3}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Converted
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                            {campaign.converted.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={3}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Rate
                          </Typography>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            {campaign.rate}%
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                    <LinearProgress
                      variant="determinate"
                      value={campaign.rate * 7}
                      sx={{
                        height: 6,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        mt: 1,
                        '& .MuiLinearProgress-bar': { background: COLORS.success.main },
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

export default Retention;