/**
 * ============================================================
 * 🎯 CONVERSION FUNNELS - SUPER ADMIN PLATFORM ANALYTICS
 * ============================================================
 * Comprehensive conversion analytics with:
 * - Multi-step funnel tracking
 * - Conversion rate analysis
 * - Drop-off identification
 * - Goal completion tracking
 * - A/B test conversions
 * - Time-to-conversion metrics
 * - Channel performance
 * - User journey mapping
 * - Micro-conversions
 * - Conversion optimization
 * - Attribution modeling
 * - Revenue per conversion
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
  FilterList, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  CompareArrows, CallMade, CallReceived, Remove, Flag,
  AttachMoney, ShoppingCart, Assignment, Gavel, Work,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  FunnelChart, Funnel, LabelList, ComposedChart,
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

const FunnelStageCard = styled(Paper)(({ isDropoff }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${isDropoff ? COLORS.error.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  position: 'relative',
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

// Mock Data
const PRIMARY_FUNNEL = [
  { stage: 'Visit Platform', users: 98234, percentage: 100, conversionRate: 100, dropoff: 0, avgTime: '0s' },
  { stage: 'Sign Up', users: 87456, percentage: 89.0, conversionRate: 89.0, dropoff: 11.0, avgTime: '2m 34s' },
  { stage: 'Email Verification', users: 82123, percentage: 83.6, conversionRate: 93.9, dropoff: 5.4, avgTime: '15m 42s' },
  { stage: 'Complete Profile', users: 73234, percentage: 74.5, conversionRate: 89.2, dropoff: 9.1, avgTime: '5m 18s' },
  { stage: 'First Job View', users: 68456, percentage: 69.7, conversionRate: 93.5, dropoff: 4.8, avgTime: '3m 22s' },
  { stage: 'First Application', users: 52345, percentage: 53.3, conversionRate: 76.5, dropoff: 16.8, avgTime: '12m 45s' },
  { stage: 'Interview Scheduled', users: 28456, percentage: 29.0, conversionRate: 54.4, dropoff: 24.3, avgTime: '3d 4h' },
  { stage: 'Interview Completed', users: 24567, percentage: 25.0, conversionRate: 86.3, dropoff: 4.0, avgTime: '45m 30s' },
];

const CONVERSION_FUNNELS = [
  {
    id: 'jobseeker-onboarding',
    name: 'Jobseeker Onboarding',
    type: 'Signup',
    totalStarts: 98234,
    completions: 73234,
    conversionRate: 74.5,
    avgTimeToComplete: '2.3 days',
    revenue: 0,
  },
  {
    id: 'job-application',
    name: 'Job Application',
    type: 'Conversion',
    totalStarts: 73234,
    completions: 52345,
    conversionRate: 71.5,
    avgTimeToComplete: '4.2 days',
    revenue: 0,
  },
  {
    id: 'interview-process',
    name: 'Interview Process',
    type: 'Engagement',
    totalStarts: 52345,
    completions: 24567,
    conversionRate: 46.9,
    avgTimeToComplete: '8.5 days',
    revenue: 0,
  },
  {
    id: 'employer-posting',
    name: 'Employer Job Posting',
    type: 'Revenue',
    totalStarts: 8456,
    completions: 7234,
    conversionRate: 85.5,
    avgTimeToComplete: '18m',
    revenue: 361700,
  },
  {
    id: 'premium-upgrade',
    name: 'Premium Upgrade',
    type: 'Revenue',
    totalStarts: 73234,
    completions: 12456,
    conversionRate: 17.0,
    avgTimeToComplete: '12 days',
    revenue: 498240,
  },
];

const CONVERSION_BY_CHANNEL = [
  { channel: 'Organic Search', visitors: 38234, conversions: 12456, rate: 32.6, revenue: 248920, color: COLORS.success.main },
  { channel: 'Paid Advertising', visitors: 24567, conversions: 8234, rate: 33.5, revenue: 328360, color: COLORS.warning.main },
  { channel: 'Social Media', visitors: 18234, conversions: 4567, rate: 25.0, revenue: 91340, color: COLORS.info.main },
  { channel: 'Email Marketing', visitors: 12456, conversions: 5123, rate: 41.1, revenue: 102460, color: COLORS.secondary.main },
  { channel: 'Referrals', visitors: 8456, conversions: 3456, rate: 40.9, revenue: 69120, color: COLORS.primary.main },
  { channel: 'Direct', visitors: 6234, conversions: 2345, rate: 37.6, revenue: 46900, color: COLORS.error.main },
];

const CONVERSION_TRENDS_DATA = [
  { date: 'Week 1', overall: 72.3, signup: 89.2, application: 68.5, interview: 45.2, premium: 16.8 },
  { date: 'Week 2', overall: 73.8, signup: 90.1, application: 69.8, interview: 46.1, premium: 17.2 },
  { date: 'Week 3', overall: 74.2, signup: 90.5, application: 70.2, interview: 46.5, premium: 17.5 },
  { date: 'Week 4', overall: 74.5, signup: 89.8, application: 71.5, interview: 46.9, premium: 17.0 },
];

const MICRO_CONVERSIONS = [
  { action: 'Profile Viewed', count: 156789, conversionImpact: '+12.3%', color: COLORS.info.main },
  { action: 'Resume Uploaded', count: 68234, conversionImpact: '+28.7%', color: COLORS.success.main },
  { action: 'Job Saved', count: 98456, conversionImpact: '+18.4%', color: COLORS.primary.main },
  { action: 'Email Verified', count: 82123, conversionImpact: '+34.2%', color: COLORS.success.main },
  { action: 'Company Followed', count: 45678, conversionImpact: '+22.1%', color: COLORS.warning.main },
  { action: 'Skill Added', count: 73456, conversionImpact: '+15.6%', color: COLORS.secondary.main },
];

const TIME_TO_CONVERT = [
  { timeRange: '< 1 hour', users: 12456, percentage: 17.0, avgRevenue: 42 },
  { timeRange: '1-24 hours', users: 18234, percentage: 24.9, avgRevenue: 38 },
  { timeRange: '1-3 days', users: 21567, percentage: 29.4, avgRevenue: 40 },
  { timeRange: '3-7 days', users: 12345, percentage: 16.9, avgRevenue: 45 },
  { timeRange: '7-14 days', users: 5678, percentage: 7.8, avgRevenue: 48 },
  { timeRange: '14+ days', users: 2954, percentage: 4.0, avgRevenue: 52 },
];

const GOAL_COMPLETIONS = [
  { goal: 'Job Application Submitted', completions: 52345, target: 50000, rate: 104.7, trend: '+8.2%' },
  { goal: 'Profile Completion', completions: 73234, target: 75000, rate: 97.6, trend: '+5.4%' },
  { goal: 'Interview Scheduled', completions: 28456, target: 30000, rate: 94.9, trend: '+12.3%' },
  { goal: 'Premium Subscription', completions: 12456, target: 15000, rate: 83.0, trend: '+15.7%' },
  { goal: 'Job Post Created', completions: 7234, target: 8000, rate: 90.4, trend: '+6.8%' },
];

const OVERALL_METRICS = {
  overallConversionRate: 74.5,
  totalConversions: 73234,
  revenuePerConversion: 40,
  avgTimeToConvert: 4.2,
  conversionValue: 2929360,
  topFunnelDropoff: 16.8,
};

// Main Component
const Conversions = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedFunnel, setSelectedFunnel] = useState('jobseeker-onboarding');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting conversion data...', severity: 'info' });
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
                  <FilterList sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Conversion Funnels
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Track conversions and optimize user journeys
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
                  Overall Conversion
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.overallConversionRate}%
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
                  Total Conversions
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalConversions.toLocaleString()}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  This month
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Conversion Value
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.conversionValue / 1000).toFixed(0)}K
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +8.7%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Revenue/Conversion
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${OVERALL_METRICS.revenuePerConversion}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average value
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Time to Convert
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgTimeToConvert}d
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average duration
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Biggest Drop-off
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.topFunnelDropoff}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  First Application
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Funnel Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Conversion Funnel Analysis
          </Typography>
          <FormControl sx={{ minWidth: 300 }}>
            <Select
              value={selectedFunnel}
              onChange={(e) => setSelectedFunnel(e.target.value)}
              sx={{
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                '& .MuiSvgIcon-root': { color: '#fff' },
              }}
            >
              {CONVERSION_FUNNELS.map((funnel) => (
                <MenuItem key={funnel.id} value={funnel.id}>
                  {funnel.name} ({funnel.conversionRate}%)
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        {/* Primary Funnel Visualization */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Primary Conversion Funnel - Jobseeker Journey
          </Typography>
          <Alert severity="info" sx={{ mb: 3, background: alpha(COLORS.info.main, 0.1) }}>
            <AlertTitle>Funnel Insights</AlertTitle>
            Largest drop-off occurs at "First Application" stage (16.8%). Focus optimization efforts here.
          </Alert>
          <Stack spacing={2}>
            {PRIMARY_FUNNEL.map((stage, i) => (
              <FunnelStageCard 
                key={i} 
                isDropoff={stage.dropoff > 10}
                sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
              >
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={3}>
                    <Stack spacing={0.5}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                          {stage.stage}
                        </Typography>
                        {stage.dropoff > 10 && (
                          <Chip
                            icon={<Warning />}
                            label="High Drop-off"
                            size="small"
                            sx={{ background: COLORS.error.bg, color: COLORS.error.main, fontWeight: 700 }}
                          />
                        )}
                      </Stack>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        Avg Time: {stage.avgTime}
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        Users
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                        {stage.users.toLocaleString()}
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        Of Total
                      </Typography>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.2rem' }}>
                        {stage.percentage}%
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        Step Conversion
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography sx={{ 
                          color: stage.conversionRate >= 80 ? COLORS.success.main : 
                                 stage.conversionRate >= 60 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                          fontSize: '1.2rem',
                        }}>
                          {stage.conversionRate}%
                        </Typography>
                        {i > 0 && stage.dropoff > 0 && (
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
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Box>
                      <LinearProgress
                        variant="determinate"
                        value={stage.percentage}
                        sx={{
                          height: 12,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          '& .MuiLinearProgress-bar': { 
                            background: i === 0 ? COLORS.primary.main :
                                       i === PRIMARY_FUNNEL.length - 1 ? COLORS.success.main :
                                       stage.dropoff > 10 ? COLORS.error.main :
                                       COLORS.warning.main,
                          },
                        }}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </FunnelStageCard>
            ))}
          </Stack>
        </GlassCard>

        {/* Charts */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Conversion Trends */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Conversion Rate Trends
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={CONVERSION_TRENDS_DATA}>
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
                  <Line type="monotone" dataKey="overall" stroke={COLORS.primary.main} strokeWidth={3} name="Overall" />
                  <Line type="monotone" dataKey="signup" stroke={COLORS.success.main} strokeWidth={2} name="Signup" />
                  <Line type="monotone" dataKey="application" stroke={COLORS.info.main} strokeWidth={2} name="Application" />
                  <Line type="monotone" dataKey="interview" stroke={COLORS.warning.main} strokeWidth={2} name="Interview" />
                  <Line type="monotone" dataKey="premium" stroke={COLORS.secondary.main} strokeWidth={2} name="Premium" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Time to Convert Distribution */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Time to Convert Distribution
              </Typography>
              <Stack spacing={2}>
                {TIME_TO_CONVERT.map((time, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                        {time.timeRange}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {time.users.toLocaleString()}
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {time.percentage}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={time.percentage}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: i < 2 ? COLORS.success.main : 
                                     i < 4 ? COLORS.warning.main : COLORS.error.main 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>

          {/* Conversion by Channel */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Conversion Performance by Channel
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={CONVERSION_BY_CHANNEL}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="channel" stroke={COLORS.text.tertiary} />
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
                  <Bar yAxisId="left" dataKey="conversions" fill={COLORS.primary.main} name="Conversions" />
                  <Bar yAxisId="right" dataKey="rate" fill={COLORS.success.main} name="Conversion Rate (%)" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* All Funnels Overview */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            All Conversion Funnels
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Funnel Name</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Starts</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Completions</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Conversion Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {CONVERSION_FUNNELS.map((funnel, i) => (
                  <TableRow 
                    key={funnel.id}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {funnel.name}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={funnel.type}
                        size="small"
                        sx={{
                          background: funnel.type === 'Revenue' ? COLORS.success.bg :
                                     funnel.type === 'Conversion' ? COLORS.primary.bg :
                                     funnel.type === 'Engagement' ? COLORS.info.bg : COLORS.warning.bg,
                          color: funnel.type === 'Revenue' ? COLORS.success.main :
                                 funnel.type === 'Conversion' ? COLORS.primary.main :
                                 funnel.type === 'Engagement' ? COLORS.info.main : COLORS.warning.main,
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {funnel.totalStarts.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {funnel.completions.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: funnel.conversionRate >= 70 ? COLORS.success.main :
                                 funnel.conversionRate >= 50 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {funnel.conversionRate}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {funnel.avgTimeToComplete}
                    </TableCell>
                    <TableCell>
                      {funnel.revenue > 0 ? (
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ${funnel.revenue.toLocaleString()}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={funnel.conversionRate >= 70 ? 'Excellent' : funnel.conversionRate >= 50 ? 'Good' : 'Needs Work'}
                        size="small"
                        sx={{
                          background: funnel.conversionRate >= 70 ? COLORS.success.bg :
                                     funnel.conversionRate >= 50 ? COLORS.warning.bg : COLORS.error.bg,
                          color: funnel.conversionRate >= 70 ? COLORS.success.main :
                                 funnel.conversionRate >= 50 ? COLORS.warning.main : COLORS.error.main,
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

        {/* Micro-Conversions */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Micro-Conversions Impact
              </Typography>
              <Stack spacing={2}>
                {MICRO_CONVERSIONS.map((micro, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {micro.action}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          {micro.count.toLocaleString()}
                        </Typography>
                        <Chip
                          icon={<TrendingUp />}
                          label={micro.conversionImpact}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(micro.count / 200000) * 100}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: micro.color },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Goal Completions */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Goal Completion Rates
              </Typography>
              <Stack spacing={2}>
                {GOAL_COMPLETIONS.map((goal, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {goal.goal}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {goal.completions.toLocaleString()} / {goal.target.toLocaleString()}
                        </Typography>
                        <Typography sx={{ 
                          color: goal.rate >= 100 ? COLORS.success.main : 
                                 goal.rate >= 90 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {goal.rate}%
                        </Typography>
                        <Chip
                          icon={<TrendingUp />}
                          label={goal.trend}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(goal.rate, 100)}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: goal.rate >= 100 ? COLORS.success.main : 
                                     goal.rate >= 90 ? COLORS.warning.main : COLORS.error.main 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Channel Comparison Table */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Channel Performance Comparison
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Channel</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Visitors</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Conversions</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Conversion Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue/Visitor</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {CONVERSION_BY_CHANNEL.map((channel, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {channel.channel}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {channel.visitors.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {channel.conversions.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {channel.rate}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={channel.rate}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: channel.color },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        ${channel.revenue.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      ${(channel.revenue / channel.visitors).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={channel.rate >= 35 ? 'High' : channel.rate >= 30 ? 'Medium' : 'Low'}
                        size="small"
                        sx={{
                          background: channel.rate >= 35 ? COLORS.success.bg :
                                     channel.rate >= 30 ? COLORS.warning.bg : COLORS.error.bg,
                          color: channel.rate >= 35 ? COLORS.success.main :
                                 channel.rate >= 30 ? COLORS.warning.main : COLORS.error.main,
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

export default Conversions;