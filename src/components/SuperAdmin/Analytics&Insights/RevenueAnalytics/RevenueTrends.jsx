/**
 * ============================================================
 * 💰 REVENUE TRENDS - SUPER ADMIN REVENUE ANALYTICS
 * ============================================================
 * Comprehensive revenue analytics with:
 * - Revenue growth tracking
 * - Monthly/Quarterly/Annual trends
 * - Revenue by source
 * - Revenue forecasting
 * - Year-over-year comparison
 * - Revenue per customer
 * - Payment method analysis
 * - Geographic revenue distribution
 * - Revenue milestones
 * - Growth rate analysis
 * - Revenue composition
 * - Seasonal patterns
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
  AttachMoney, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  MonetizationOn, AccountBalanceWallet, Payment, CreditCard,
  TrendingFlat, CompareArrows, EmojiEvents, LocationOn,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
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
const MONTHLY_REVENUE_DATA = [
  { month: 'Jan', revenue: 245600, subscriptions: 178400, jobPosts: 45200, premium: 22000, growth: 8.3 },
  { month: 'Feb', revenue: 267800, subscriptions: 195600, jobPosts: 48200, premium: 24000, growth: 9.0 },
  { month: 'Mar', revenue: 289400, subscriptions: 212300, jobPosts: 51100, premium: 26000, growth: 8.1 },
  { month: 'Apr', revenue: 312600, subscriptions: 229800, jobPosts: 54800, premium: 28000, growth: 8.0 },
  { month: 'May', revenue: 338900, subscriptions: 249200, jobPosts: 58700, premium: 31000, growth: 8.4 },
  { month: 'Jun', revenue: 367200, subscriptions: 270400, jobPosts: 63800, premium: 33000, growth: 8.3 },
  { month: 'Jul', revenue: 398500, subscriptions: 293600, jobPosts: 69900, premium: 35000, growth: 8.5 },
  { month: 'Aug', revenue: 432800, subscriptions: 319200, jobPosts: 76600, premium: 37000, growth: 8.6 },
  { month: 'Sep', revenue: 469300, subscriptions: 346800, jobPosts: 83500, premium: 39000, growth: 8.4 },
  { month: 'Oct', revenue: 508900, subscriptions: 376400, jobPosts: 91500, premium: 41000, growth: 8.4 },
  { month: 'Nov', revenue: 551800, subscriptions: 408500, jobPosts: 100300, premium: 43000, growth: 8.4 },
  { month: 'Dec', revenue: 598200, subscriptions: 443600, jobPosts: 110600, premium: 44000, growth: 8.4 },
];

const REVENUE_BY_SOURCE = [
  { source: 'Subscription Plans', revenue: 443600, percentage: 74.2, growth: 12.3, color: COLORS.primary.main },
  { source: 'Job Post Credits', revenue: 110600, percentage: 18.5, growth: 15.7, color: COLORS.success.main },
  { source: 'Premium Features', revenue: 44000, percentage: 7.3, growth: 8.9, color: COLORS.warning.main },
];

const REVENUE_BY_PLAN = [
  { plan: 'Enterprise', revenue: 245600, customers: 234, arpu: 1049, growth: 14.2 },
  { plan: 'Professional', revenue: 156800, customers: 1234, arpu: 127, growth: 11.8 },
  { plan: 'Standard', revenue: 89600, customers: 3456, arpu: 26, growth: 8.3 },
  { plan: 'Basic', revenue: 45200, customers: 5678, arpu: 8, growth: 6.1 },
];

const GEOGRAPHIC_REVENUE = [
  { country: 'United States', revenue: 238900, percentage: 39.9, customers: 4234, flag: '🇺🇸' },
  { country: 'United Kingdom', revenue: 119400, percentage: 20.0, customers: 2456, flag: '🇬🇧' },
  { country: 'Canada', revenue: 77900, percentage: 13.0, customers: 1678, flag: '🇨🇦' },
  { country: 'Germany', revenue: 59800, percentage: 10.0, customers: 1234, flag: '🇩🇪' },
  { country: 'Australia', revenue: 47900, percentage: 8.0, customers: 892, flag: '🇦🇺' },
  { country: 'France', revenue: 35900, percentage: 6.0, customers: 678, flag: '🇫🇷' },
  { country: 'Others', revenue: 18400, percentage: 3.1, customers: 430, flag: '🌍' },
];

const PAYMENT_METHODS = [
  { method: 'Credit Card', transactions: 8234, revenue: 389600, percentage: 65.1, avgValue: 47.3 },
  { method: 'PayPal', transactions: 3456, revenue: 156800, percentage: 26.2, avgValue: 45.4 },
  { method: 'Bank Transfer', transactions: 892, revenue: 45200, percentage: 7.6, avgValue: 50.7 },
  { method: 'Cryptocurrency', transactions: 123, revenue: 6600, percentage: 1.1, avgValue: 53.7 },
];

const QUARTERLY_COMPARISON = [
  { quarter: 'Q1 2023', revenue: 678400, growth: 0 },
  { quarter: 'Q2 2023', revenue: 756800, growth: 11.6 },
  { quarter: 'Q3 2023', revenue: 845600, growth: 11.7 },
  { quarter: 'Q4 2023', revenue: 945200, growth: 11.8 },
  { quarter: 'Q1 2024', revenue: 802800, growth: 18.3 },
  { quarter: 'Q2 2024', revenue: 1018700, growth: 34.6 },
  { quarter: 'Q3 2024', revenue: 1300600, growth: 53.8 },
  { quarter: 'Q4 2024', revenue: 1658900, growth: 75.5 },
];

const REVENUE_MILESTONES = [
  { milestone: '$500K Monthly', achieved: true, date: '2024-10-15', target: 500000, actual: 508900 },
  { milestone: '$1M Quarterly', achieved: true, date: '2024-09-30', target: 1000000, actual: 1300600 },
  { milestone: '$600K Monthly', achieved: false, date: 'Expected: 2025-01-15', target: 600000, actual: 598200 },
  { milestone: '$5M Annual', achieved: false, date: 'Expected: 2025-03-30', target: 5000000, actual: 4788100 },
];

const YOY_COMPARISON_DATA = [
  { month: 'Jan', current: 245600, previous: 156800, growth: 56.6 },
  { month: 'Feb', current: 267800, previous: 168900, growth: 58.5 },
  { month: 'Mar', current: 289400, previous: 182600, growth: 58.5 },
  { month: 'Apr', current: 312600, previous: 197800, growth: 58.0 },
  { month: 'May', current: 338900, previous: 214500, growth: 58.0 },
  { month: 'Jun', current: 367200, previous: 232900, growth: 57.7 },
  { month: 'Jul', current: 398500, previous: 253200, growth: 57.4 },
  { month: 'Aug', current: 432800, previous: 275600, growth: 57.0 },
  { month: 'Sep', current: 469300, previous: 300200, growth: 56.3 },
  { month: 'Oct', current: 508900, previous: 327100, growth: 55.6 },
  { month: 'Nov', current: 551800, previous: 356400, growth: 54.8 },
  { month: 'Dec', current: 598200, previous: 388200, growth: 54.1 },
];

const OVERALL_METRICS = {
  monthlyRevenue: 598200,
  annualRevenue: 4788100,
  quarterlyRevenue: 1658900,
  revenueGrowth: 8.4,
  avgRevenuePerCustomer: 56.3,
  transactionVolume: 12705,
  projectedAnnual: 6500000,
  growthRate: 54.8,
};

// Main Component
const RevenueTrends = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting revenue data...', severity: 'info' });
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
                  <AttachMoney sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Revenue Trends
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Monitor revenue growth and performance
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
                  Monthly Revenue
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.monthlyRevenue / 1000).toFixed(0)}K
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.revenueGrowth}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Annual Revenue
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.annualRevenue / 1000000).toFixed(2)}M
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
                  Quarterly Revenue
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.quarterlyRevenue / 1000).toFixed(0)}K
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Q4 2024
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Revenue/Customer
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${OVERALL_METRICS.avgRevenuePerCustomer}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Per customer
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Transaction Volume
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.transactionVolume.toLocaleString()}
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
                  Projected Annual
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.projectedAnnual / 1000000).toFixed(1)}M
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  2025 forecast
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
                  Year over year
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Revenue Growth
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.revenueGrowth}%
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
            Revenue Performance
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
          {/* Monthly Revenue Trend */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Monthly Revenue Breakdown
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={MONTHLY_REVENUE_DATA}>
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
                  <Bar yAxisId="left" dataKey="subscriptions" stackId="a" fill={COLORS.primary.main} name="Subscriptions" />
                  <Bar yAxisId="left" dataKey="jobPosts" stackId="a" fill={COLORS.success.main} name="Job Posts" />
                  <Bar yAxisId="left" dataKey="premium" stackId="a" fill={COLORS.warning.main} name="Premium Features" />
                  <Line yAxisId="right" type="monotone" dataKey="growth" stroke={COLORS.info.main} strokeWidth={3} name="Growth Rate (%)" />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Year-over-Year Comparison */}
          <Grid item xs={12} lg={8}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Year-over-Year Comparison
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={YOY_COMPARISON_DATA}>
                  <defs>
                    <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.primary.main} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={COLORS.primary.main} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.info.main} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={COLORS.info.main} stopOpacity={0}/>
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
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="current" 
                    stroke={COLORS.primary.main} 
                    fillOpacity={1} 
                    fill="url(#colorCurrent)"
                    strokeWidth={2}
                    name="2024"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="previous" 
                    stroke={COLORS.info.main} 
                    fillOpacity={1} 
                    fill="url(#colorPrevious)"
                    strokeWidth={2}
                    name="2023"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Revenue by Source */}
          <Grid item xs={12} lg={4}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Revenue by Source
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RechartsPieChart>
                  <Pie
                    data={REVENUE_BY_SOURCE}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ source, percentage }) => `${source}: ${percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="revenue"
                  >
                    {REVENUE_BY_SOURCE.map((entry, index) => (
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

          {/* Quarterly Comparison */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Quarterly Revenue Growth
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={QUARTERLY_COMPARISON}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="quarter" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="revenue" fill={COLORS.success.main} name="Quarterly Revenue" />
                  <Bar dataKey="growth" fill={COLORS.warning.main} name="Growth Rate (%)" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Revenue by Plan */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Revenue by Subscription Plan
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Monthly Revenue</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Customers</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ARPU</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {REVENUE_BY_PLAN.map((plan, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {plan.plan}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        ${plan.revenue.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {plan.customers.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        ${plan.arpu}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          +{plan.growth}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={plan.growth >= 12 ? 'Excellent' : plan.growth >= 8 ? 'Good' : 'Fair'}
                        size="small"
                        sx={{
                          background: plan.growth >= 12 ? COLORS.success.bg : 
                                     plan.growth >= 8 ? COLORS.warning.bg : COLORS.info.bg,
                          color: plan.growth >= 12 ? COLORS.success.main : 
                                 plan.growth >= 8 ? COLORS.warning.main : COLORS.info.main,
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

        {/* Geographic Revenue */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Revenue by Geography
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Country</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Percentage</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Customers</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ARPU</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Distribution</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {GEOGRAPHIC_REVENUE.map((geo, i) => (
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
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        ${geo.revenue.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {geo.percentage}%
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {geo.customers.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      ${(geo.revenue / geo.customers).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ width: 120 }}>
                        <LinearProgress
                          variant="determinate"
                          value={geo.percentage * 2.5}
                          sx={{
                            height: 8,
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

        {/* Revenue Sources & Payment Methods */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Revenue Sources */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Revenue Source Performance
              </Typography>
              <Stack spacing={2}>
                {REVENUE_BY_SOURCE.map((source, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {source.source}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ${source.revenue.toLocaleString()}
                        </Typography>
                        <Chip
                          icon={<TrendingUp />}
                          label={`+${source.growth}%`}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={source.percentage}
                      sx={{
                        height: 10,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: source.color },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Payment Methods */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Payment Method Distribution
              </Typography>
              <Stack spacing={2}>
                {PAYMENT_METHODS.map((method, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {method.method}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {method.transactions.toLocaleString()} trans
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {method.percentage}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={method.percentage}
                        sx={{
                          height: 8,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          flex: 1,
                          mr: 2,
                          '& .MuiLinearProgress-bar': { background: COLORS.info.main },
                        }}
                      />
                      <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                        ${method.revenue.toLocaleString()}
                      </Typography>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Revenue Milestones */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Revenue Milestones
          </Typography>
          <Grid container spacing={3}>
            {REVENUE_MILESTONES.map((milestone, i) => (
              <Grid item xs={12} md={6} lg={3} key={i}>
                <MetricCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                        {milestone.milestone}
                      </Typography>
                      {milestone.achieved ? (
                        <Avatar sx={{ width: 40, height: 40, background: COLORS.success.bg }}>
                          <EmojiEvents sx={{ color: COLORS.success.main }} />
                        </Avatar>
                      ) : (
                        <Avatar sx={{ width: 40, height: 40, background: COLORS.warning.bg }}>
                          <Schedule sx={{ color: COLORS.warning.main }} />
                        </Avatar>
                      )}
                    </Stack>
                    <Divider sx={{ borderColor: COLORS.border.main }} />
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Target
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          ${(milestone.target / 1000).toFixed(0)}K
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Current
                        </Typography>
                        <Typography sx={{ 
                          color: milestone.achieved ? COLORS.success.main : COLORS.warning.main,
                          fontWeight: 700,
                        }}>
                          ${(milestone.actual / 1000).toFixed(0)}K
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Date
                        </Typography>
                        <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                          {milestone.date}
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min((milestone.actual / milestone.target) * 100, 100)}
                      sx={{
                        height: 8,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { 
                          background: milestone.achieved ? COLORS.success.main : COLORS.warning.main 
                        },
                      }}
                    />
                  </Stack>
                </MetricCard>
              </Grid>
            ))}
          </Grid>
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

export default RevenueTrends;