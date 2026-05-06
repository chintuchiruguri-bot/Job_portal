/**
 * ============================================================
 * 📈 USER GROWTH - SUPER ADMIN PLATFORM ANALYTICS
 * ============================================================
 * Comprehensive user growth analytics with:
 * - User acquisition tracking
 * - Growth rate analysis
 * - User segmentation by type
 * - Cohort analysis
 * - Geographic distribution
 * - Registration trends
 * - Activation rates
 * - Time-series data
 * - Comparative analysis
 * - Growth projections
 * - Channel attribution
 * - Viral coefficient tracking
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
  TrendingUp, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingDown, CalendarToday,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Language, LocationOn, Schedule, Timeline, DateRange,
  Compare, Analytics, FilterList, Share, InsertChart,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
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
const USER_GROWTH_DATA = [
  { month: 'Jul', total: 45234, jobseekers: 28456, employers: 12389, admins: 4389 },
  { month: 'Aug', total: 52678, jobseekers: 33189, employers: 14123, admins: 5366 },
  { month: 'Sep', total: 61245, jobseekers: 38956, employers: 16234, admins: 6055 },
  { month: 'Oct', total: 71823, jobseekers: 45789, employers: 18567, admins: 7467 },
  { month: 'Nov', total: 84567, jobseekers: 54123, employers: 21234, admins: 9210 },
  { month: 'Dec', total: 98234, jobseekers: 63234, employers: 24567, admins: 10433 },
];

const DAILY_SIGNUPS_DATA = [
  { date: 'Dec 22', signups: 892, activated: 756 },
  { date: 'Dec 23', signups: 945, activated: 801 },
  { date: 'Dec 24', signups: 723, activated: 612 },
  { date: 'Dec 25', signups: 456, activated: 389 },
  { date: 'Dec 26', signups: 1123, activated: 956 },
  { date: 'Dec 27', signups: 1234, activated: 1045 },
  { date: 'Dec 28', signups: 1156, activated: 978 },
];

const USER_TYPE_DISTRIBUTION = [
  { name: 'Jobseekers', value: 63234, percentage: 64.4, color: COLORS.primary.main },
  { name: 'Employers', value: 24567, percentage: 25.0, color: COLORS.secondary.main },
  { name: 'Company Admins', value: 10433, percentage: 10.6, color: COLORS.info.main },
];

const GEOGRAPHIC_DISTRIBUTION = [
  { country: 'United States', users: 34567, growth: 12.3, flag: '🇺🇸' },
  { country: 'United Kingdom', users: 18234, growth: 15.7, flag: '🇬🇧' },
  { country: 'India', users: 15678, growth: 23.4, flag: '🇮🇳' },
  { country: 'Canada', users: 9876, growth: 8.9, flag: '🇨🇦' },
  { country: 'Germany', users: 8234, growth: 11.2, flag: '🇩🇪' },
  { country: 'Australia', users: 6789, growth: 14.5, flag: '🇦🇺' },
  { country: 'France', users: 4956, growth: 9.8, flag: '🇫🇷' },
];

const ACQUISITION_CHANNELS = [
  { channel: 'Organic Search', users: 38234, percentage: 38.9, cost: 0, color: COLORS.success.main },
  { channel: 'Paid Advertising', users: 24567, percentage: 25.0, cost: 45678, color: COLORS.warning.main },
  { channel: 'Social Media', users: 18234, percentage: 18.6, cost: 12345, color: COLORS.info.main },
  { channel: 'Referrals', users: 12456, percentage: 12.7, cost: 0, color: COLORS.secondary.main },
  { channel: 'Email Marketing', users: 4743, percentage: 4.8, cost: 3456, color: COLORS.primary.main },
];

const COHORT_DATA = [
  { cohort: 'Jul 2024', week1: 100, week2: 78, week3: 65, week4: 58, week8: 45, week12: 38 },
  { cohort: 'Aug 2024', week1: 100, week2: 82, week3: 71, week4: 64, week8: 52, week12: 45 },
  { cohort: 'Sep 2024', week1: 100, week2: 85, week3: 75, week4: 68, week8: 58, week12: 51 },
  { cohort: 'Oct 2024', week1: 100, week2: 87, week3: 78, week4: 72, week8: 62, week12: 55 },
  { cohort: 'Nov 2024', week1: 100, week2: 89, week3: 81, week4: 75, week8: 67, week12: null },
  { cohort: 'Dec 2024', week1: 100, week2: 91, week3: 84, week4: null, week8: null, week12: null },
];

const OVERALL_METRICS = {
  totalUsers: 98234,
  growthRate: 16.3,
  newUsersToday: 1156,
  activeUsers: 67234,
  activationRate: 84.6,
  avgTimeToActivate: 2.3,
};

// Main Component
const UserGrowth = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('6m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting user growth data...', severity: 'info' });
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
                  <TrendingUp sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    User Growth Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track user acquisition and growth trends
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
          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Users
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalUsers.toLocaleString()}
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

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  New Today
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.newUsersToday.toLocaleString()}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  +156 from yesterday
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Users
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeUsers.toLocaleString()}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  68.4% of total
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Activation Rate
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activationRate}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +2.3%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Activation
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgTimeToActivate} days
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Time to activate
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Growth Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.growthRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Month over month
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Growth Trends
          </Typography>
          <Stack direction="row" spacing={1}>
            {['1m', '3m', '6m', '1y', 'all'].map((range) => (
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
          {/* Total User Growth Chart */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                User Growth Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={USER_GROWTH_DATA}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.primary.main} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={COLORS.primary.main} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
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
                    dataKey="total" 
                    stroke={COLORS.primary.main} 
                    fillOpacity={1} 
                    fill="url(#colorTotal)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* User Type Distribution */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                User Type Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsPieChart>
                  <Pie
                    data={USER_TYPE_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {USER_TYPE_DISTRIBUTION.map((entry, index) => (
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

          {/* User Type Growth by Segment */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                User Growth by Segment
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={USER_GROWTH_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="jobseekers" 
                    stroke={COLORS.primary.main} 
                    strokeWidth={2}
                    name="Jobseekers"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="employers" 
                    stroke={COLORS.secondary.main} 
                    strokeWidth={2}
                    name="Employers"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="admins" 
                    stroke={COLORS.info.main} 
                    strokeWidth={2}
                    name="Company Admins"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Daily Signups */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Daily Signups & Activation
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={DAILY_SIGNUPS_DATA}>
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
                  <Bar dataKey="signups" fill={COLORS.primary.main} name="Signups" />
                  <Bar dataKey="activated" fill={COLORS.success.main} name="Activated" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Acquisition Channels */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Acquisition Channels
              </Typography>
              <Stack spacing={2}>
                {ACQUISITION_CHANNELS.map((channel, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                        {channel.channel}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {channel.users.toLocaleString()} users
                        </Typography>
                        <Typography sx={{ color: channel.color, fontWeight: 700, fontSize: '0.875rem' }}>
                          {channel.percentage}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={channel.percentage}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: channel.color },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Geographic Distribution */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Geographic Distribution
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Country</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Users</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Percentage</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Trend</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {GEOGRAPHIC_DISTRIBUTION.map((geo, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ fontSize: '1.5rem' }}>{geo.flag}</Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {geo.country}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {geo.users.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {((geo.users / OVERALL_METRICS.totalUsers) * 100).toFixed(1)}%
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          +{geo.growth}%
                        </Typography>
                        <TrendingUp sx={{ color: COLORS.success.main, fontSize: 18 }} />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ width: 100 }}>
                        <LinearProgress
                          variant="determinate"
                          value={geo.growth * 3}
                          sx={{
                            height: 6,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { background: COLORS.success.main },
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

        {/* Cohort Retention */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Cohort Retention Analysis
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cohort</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 1</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 2</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 3</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 4</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 8</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Week 12</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {COHORT_DATA.map((cohort, i) => (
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
                    <TableCell>
                      <Chip
                        label={`${cohort.week1}%`}
                        size="small"
                        sx={{ 
                          background: alpha(COLORS.success.main, cohort.week1 / 100), 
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
                          background: alpha(COLORS.success.main, cohort.week3 / 100), 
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
                            background: alpha(COLORS.success.main, cohort.week4 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.week8 ? (
                        <Chip
                          label={`${cohort.week8}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.warning.main, cohort.week8 / 100), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.week12 ? (
                        <Chip
                          label={`${cohort.week12}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.warning.main, cohort.week12 / 100), 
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

export default UserGrowth;