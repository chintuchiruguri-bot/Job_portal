/**
 * ============================================================
 * 🎯 ENGAGEMENT METRICS - SUPER ADMIN PLATFORM ANALYTICS
 * ============================================================
 * Comprehensive user engagement analytics with:
 * - Daily/Weekly/Monthly Active Users (DAU/WAU/MAU)
 * - Session duration & frequency
 * - Feature usage tracking
 * - User activity heatmaps
 * - Engagement scores
 * - Stickiness metrics
 * - Time-based patterns
 * - Page views & interactions
 * - Feature adoption rates
 * - User journey analysis
 * - Engagement funnels
 * - Activity distribution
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
  Speed, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  Insights, Psychology, FitnessCenter, EmojiEvents, Star,
  AccessTime, CalendarToday, TrendingFlat,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ComposedChart,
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
const ACTIVE_USERS_DATA = [
  { date: 'Dec 22', dau: 34567, wau: 56789, mau: 78234 },
  { date: 'Dec 23', dau: 35234, wau: 57123, mau: 78456 },
  { date: 'Dec 24', dau: 28456, wau: 55678, mau: 78567 },
  { date: 'Dec 25', dau: 21234, wau: 54234, mau: 78678 },
  { date: 'Dec 26', dau: 38567, wau: 58456, mau: 79123 },
  { date: 'Dec 27', dau: 39234, wau: 59234, mau: 79567 },
  { date: 'Dec 28', dau: 40123, wau: 60123, mau: 80234 },
];

const SESSION_DURATION_DATA = [
  { duration: '0-2 min', users: 12456, percentage: 18.5, color: COLORS.error.main },
  { duration: '2-5 min', users: 18234, percentage: 27.1, color: COLORS.warning.main },
  { duration: '5-10 min', users: 21567, percentage: 32.1, color: COLORS.info.main },
  { duration: '10-30 min', users: 10234, percentage: 15.2, color: COLORS.success.main },
  { duration: '30+ min', users: 4743, percentage: 7.1, color: COLORS.primary.main },
];

const FEATURE_USAGE_DATA = [
  { feature: 'Job Search', usage: 92.3, users: 74123, sessions: 256789, avgTime: '8.5 min' },
  { feature: 'AI Interviews', usage: 78.6, users: 63234, sessions: 189456, avgTime: '24.3 min' },
  { feature: 'Profile Management', usage: 85.2, users: 68456, sessions: 134567, avgTime: '6.2 min' },
  { feature: 'Application Tracking', usage: 71.4, users: 57345, sessions: 178234, avgTime: '5.8 min' },
  { feature: 'Messaging', usage: 64.8, users: 52123, sessions: 298456, avgTime: '12.4 min' },
  { feature: 'Analytics Dashboard', usage: 45.2, users: 36345, sessions: 89234, avgTime: '7.3 min' },
  { feature: 'Resume Builder', usage: 38.7, users: 31123, sessions: 45678, avgTime: '18.6 min' },
];

const ENGAGEMENT_BY_HOUR = [
  { hour: '00:00', engagement: 1234 },
  { hour: '02:00', engagement: 892 },
  { hour: '04:00', engagement: 456 },
  { hour: '06:00', engagement: 2345 },
  { hour: '08:00', engagement: 12456 },
  { hour: '10:00', engagement: 18234 },
  { hour: '12:00', engagement: 21567 },
  { hour: '14:00', engagement: 19234 },
  { hour: '16:00', engagement: 15678 },
  { hour: '18:00', engagement: 10234 },
  { hour: '20:00', engagement: 6789 },
  { hour: '22:00', engagement: 3456 },
];

const ENGAGEMENT_BY_DAY = [
  { day: 'Monday', engagement: 82.3 },
  { day: 'Tuesday', engagement: 86.7 },
  { day: 'Wednesday', engagement: 89.4 },
  { day: 'Thursday', engagement: 87.2 },
  { day: 'Friday', engagement: 78.5 },
  { day: 'Saturday', engagement: 52.3 },
  { day: 'Sunday', engagement: 48.7 },
];

const USER_SEGMENTS_DATA = [
  { segment: 'Power Users', users: 8234, percentage: 10.3, avgSessions: 24.5, avgDuration: '45 min', color: COLORS.primary.main },
  { segment: 'Regular Users', users: 32456, percentage: 40.5, avgSessions: 8.3, avgDuration: '15 min', color: COLORS.success.main },
  { segment: 'Casual Users', users: 28567, percentage: 35.7, avgSessions: 3.2, avgDuration: '8 min', color: COLORS.info.main },
  { segment: 'At-Risk Users', users: 10977, percentage: 13.5, avgSessions: 1.1, avgDuration: '3 min', color: COLORS.warning.main },
];

const PAGE_VIEWS_DATA = [
  { page: 'Job Listings', views: 456789, uniqueViews: 234567, avgTime: '3:45', bounceRate: 28.4 },
  { page: 'Company Profiles', views: 234567, uniqueViews: 145678, avgTime: '2:23', bounceRate: 35.2 },
  { page: 'Interview Dashboard', views: 198234, uniqueViews: 98234, avgTime: '8:12', bounceRate: 12.3 },
  { page: 'User Profile', views: 178456, uniqueViews: 89234, avgTime: '4:56', bounceRate: 22.1 },
  { page: 'Application Status', views: 156789, uniqueViews: 78456, avgTime: '3:15', bounceRate: 18.7 },
  { page: 'Messages', views: 145678, uniqueViews: 72345, avgTime: '6:34', bounceRate: 15.2 },
];

const ENGAGEMENT_FUNNEL = [
  { stage: 'Visit Platform', users: 98234, percentage: 100, dropoff: 0 },
  { stage: 'Create Account', users: 87456, percentage: 89.0, dropoff: 11.0 },
  { stage: 'Complete Profile', users: 73234, percentage: 74.5, dropoff: 14.5 },
  { stage: 'First Action', users: 65123, percentage: 66.3, dropoff: 8.2 },
  { stage: 'Weekly Active', users: 52345, percentage: 53.3, dropoff: 13.0 },
  { stage: 'Power User', users: 8234, percentage: 8.4, dropoff: 44.9 },
];

const OVERALL_METRICS = {
  dau: 40123,
  wau: 60123,
  mau: 80234,
  dauMauRatio: 50.0,
  avgSessionDuration: 12.4,
  avgSessionsPerUser: 5.8,
  pageViewsPerSession: 8.3,
  engagementScore: 78.5,
};

// Main Component
const EngagementMetrics = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('7d');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting engagement data...', severity: 'info' });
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
                  <Speed sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Engagement Metrics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track user activity and platform engagement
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
                  Daily Active Users
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.dau.toLocaleString()}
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
                  Weekly Active Users
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.wau.toLocaleString()}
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
                  Monthly Active Users
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.mau.toLocaleString()}
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +2.8%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Stickiness (DAU/MAU)
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.dauMauRatio}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +1.5%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Session Duration
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgSessionDuration} min
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Per user session
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Sessions Per User
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgSessionsPerUser}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average per week
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Page Views/Session
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.pageViewsPerSession}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Pages per session
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Engagement Score
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.engagementScore}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Out of 100
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Engagement Trends
          </Typography>
          <Stack direction="row" spacing={1}>
            {['24h', '7d', '30d', '90d'].map((range) => (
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
          {/* Active Users Trend */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Daily, Weekly, Monthly Active Users
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={ACTIVE_USERS_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="date" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="mau" 
                    fill={alpha(COLORS.info.main, 0.2)} 
                    stroke={COLORS.info.main}
                    strokeWidth={2}
                    name="MAU"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="wau" 
                    stroke={COLORS.success.main} 
                    strokeWidth={2}
                    name="WAU"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="dau" 
                    stroke={COLORS.primary.main} 
                    strokeWidth={3}
                    name="DAU"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Session Duration Distribution */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Session Duration Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsPieChart>
                  <Pie
                    data={SESSION_DURATION_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ duration, percentage }) => `${duration}: ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="users"
                  >
                    {SESSION_DURATION_DATA.map((entry, index) => (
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

          {/* Engagement by Hour */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Engagement by Hour of Day
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={ENGAGEMENT_BY_HOUR}>
                  <defs>
                    <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.primary.main} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={COLORS.primary.main} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="hour" stroke={COLORS.text.tertiary} />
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
                    dataKey="engagement" 
                    stroke={COLORS.primary.main} 
                    fillOpacity={1} 
                    fill="url(#colorEngagement)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Engagement by Day */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Engagement by Day of Week
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={ENGAGEMENT_BY_DAY}>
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
                  <Bar dataKey="engagement" fill={COLORS.success.main} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Feature Usage */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Feature Usage & Adoption
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feature</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Usage Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Users</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Sessions</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Adoption</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {FEATURE_USAGE_DATA.map((feature, i) => (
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
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {feature.usage}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={feature.usage}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: feature.usage >= 80 ? COLORS.success.main : 
                                           feature.usage >= 60 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {feature.users.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {feature.sessions.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {feature.avgTime}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={feature.usage >= 80 ? 'High' : feature.usage >= 60 ? 'Medium' : 'Low'}
                        size="small"
                        sx={{
                          background: feature.usage >= 80 ? COLORS.success.bg : 
                                     feature.usage >= 60 ? COLORS.warning.bg : COLORS.error.bg,
                          color: feature.usage >= 80 ? COLORS.success.main : 
                                 feature.usage >= 60 ? COLORS.warning.main : COLORS.error.main,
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

        {/* User Segments */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                User Engagement Segments
              </Typography>
              <Grid container spacing={3}>
                {USER_SEGMENTS_DATA.map((segment, i) => (
                  <Grid item xs={12} md={6} lg={3} key={i}>
                    <MetricCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            {segment.segment}
                          </Typography>
                          <Avatar sx={{ width: 40, height: 40, background: alpha(segment.color, 0.2) }}>
                            <Groups sx={{ color: segment.color }} />
                          </Avatar>
                        </Stack>
                        <Divider sx={{ borderColor: COLORS.border.main }} />
                        <Stack spacing={1}>
                          <Stack direction="row" justifyContent="space-between">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Users
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {segment.users.toLocaleString()}
                            </Typography>
                          </Stack>
                          <Stack direction="row" justifyContent="space-between">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Percentage
                            </Typography>
                            <Typography sx={{ color: segment.color, fontWeight: 700 }}>
                              {segment.percentage}%
                            </Typography>
                          </Stack>
                          <Stack direction="row" justifyContent="space-between">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Avg Sessions
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {segment.avgSessions}/week
                            </Typography>
                          </Stack>
                          <Stack direction="row" justifyContent="space-between">
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              Avg Duration
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {segment.avgDuration}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Stack>
                    </MetricCard>
                  </Grid>
                ))}
              </Grid>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Page Views */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Top Pages by Views
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Page</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Views</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Unique Views</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Bounce Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {PAGE_VIEWS_DATA.map((page, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {page.page}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {page.views.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {page.uniqueViews.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {page.avgTime}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: page.bounceRate < 20 ? COLORS.success.main : 
                                 page.bounceRate < 30 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {page.bounceRate}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={page.bounceRate < 20 ? 'Excellent' : page.bounceRate < 30 ? 'Good' : 'Needs Work'}
                        size="small"
                        sx={{
                          background: page.bounceRate < 20 ? COLORS.success.bg : 
                                     page.bounceRate < 30 ? COLORS.warning.bg : COLORS.error.bg,
                          color: page.bounceRate < 20 ? COLORS.success.main : 
                                 page.bounceRate < 30 ? COLORS.warning.main : COLORS.error.main,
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

        {/* Engagement Funnel */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            User Engagement Funnel
          </Typography>
          <Stack spacing={2}>
            {ENGAGEMENT_FUNNEL.map((stage, i) => (
              <Box key={i}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                    {stage.stage}
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Typography sx={{ color: COLORS.text.tertiary }}>
                      {stage.users.toLocaleString()} users
                    </Typography>
                    <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                      {stage.percentage}%
                    </Typography>
                    {stage.dropoff > 0 && (
                      <Chip
                        icon={<TrendingDown />}
                        label={`-${stage.dropoff}%`}
                        size="small"
                        sx={{ 
                          background: COLORS.error.bg, 
                          color: COLORS.error.main,
                          fontWeight: 700,
                        }}
                      />
                    )}
                  </Stack>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={stage.percentage}
                  sx={{
                    height: 12,
                    borderRadius: RADIUS.xs,
                    background: COLORS.background.paper,
                    '& .MuiLinearProgress-bar': { 
                      background: i === 0 ? COLORS.primary.main :
                                 i === ENGAGEMENT_FUNNEL.length - 1 ? COLORS.warning.main :
                                 COLORS.success.main
                    },
                  }}
                />
              </Box>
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

export default EngagementMetrics;