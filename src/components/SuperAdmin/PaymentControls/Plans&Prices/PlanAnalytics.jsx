/**
 * ============================================================
 * 📊 PLAN ANALYTICS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive plan analytics with:
 * - Plan performance metrics
 * - Revenue analytics by plan
 * - Subscriber growth trends
 * - Conversion rate analysis
 * - Churn rate tracking
 * - Plan comparison
 * - Upgrade/downgrade patterns
 * - Lifetime value calculations
 * - Forecasting & predictions
 * - Cohort analysis
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, ButtonGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment, TrendingUp, TrendingDown, ShowChart, BarChart,
  PieChart, Timeline, Speed, People, MonetizationOn, EmojiEvents,
  CompareArrows, Insights, Psychology, CalendarToday, DateRange,
  CloudDownload, Refresh, FilterList, ArrowUpward, ArrowDownward,
  TrendingFlat, Star, CheckCircle, Cancel, Sync, ChangeCircle,
  AttachMoney, AccountBalance, SavingsOutlined, Analytics,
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
  info: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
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

// Mock Analytics Data
const ANALYTICS_METRICS = {
  totalMRR: { value: 8380650, change: 24.8, trend: 'up' },
  totalARR: { value: 100567800, change: 24.8, trend: 'up' },
  avgRevenuePerUser: { value: 1813, change: 15.7, trend: 'up' },
  customerLifetimeValue: { value: 65340, change: 18.3, trend: 'up' },
};

const PLAN_PERFORMANCE = [
  {
    plan: 'Enterprise Pro',
    subscribers: 567,
    growth: 32.5,
    mrr: 3937500,
    arr: 47250000,
    churnRate: 2.6,
    conversionRate: 24.8,
    avgLifetime: 42, // months
    color: COLORS.primary.main,
  },
  {
    plan: 'Premium Plus',
    subscribers: 934,
    growth: 24.8,
    mrr: 3120000,
    arr: 37440000,
    churnRate: 3.0,
    conversionRate: 22.3,
    avgLifetime: 36,
    color: COLORS.warning.main,
  },
  {
    plan: 'Business',
    subscribers: 1245,
    growth: 18.9,
    mrr: 1900000,
    arr: 22800000,
    churnRate: 4.2,
    conversionRate: 18.5,
    avgLifetime: 28,
    color: COLORS.success.main,
  },
  {
    plan: 'Standard',
    subscribers: 1876,
    growth: 15.2,
    mrr: 1423150,
    arr: 17077800,
    churnRate: 5.8,
    conversionRate: 15.2,
    avgLifetime: 22,
    color: COLORS.info.main,
  },
];

const MONTHLY_REVENUE_TREND = [
  { month: 'Jun', standard: 1.2, business: 1.6, premium: 2.7, enterprise: 3.4 },
  { month: 'Jul', standard: 1.25, business: 1.65, premium: 2.8, enterprise: 3.5 },
  { month: 'Aug', standard: 1.28, business: 1.7, premium: 2.9, enterprise: 3.6 },
  { month: 'Sep', standard: 1.32, business: 1.75, premium: 2.95, enterprise: 3.65 },
  { month: 'Oct', standard: 1.35, business: 1.8, premium: 3.0, enterprise: 3.7 },
  { month: 'Nov', standard: 1.38, business: 1.85, premium: 3.05, enterprise: 3.8 },
  { month: 'Dec', standard: 1.42, business: 1.9, premium: 3.12, enterprise: 3.94 },
];

const SUBSCRIBER_GROWTH = [
  { month: 'Jun', standard: 1650, business: 1050, premium: 750, enterprise: 440 },
  { month: 'Jul', standard: 1698, business: 1089, premium: 780, enterprise: 462 },
  { month: 'Aug', standard: 1745, business: 1125, premium: 812, enterprise: 484 },
  { month: 'Sep', standard: 1789, business: 1156, premium: 845, enterprise: 506 },
  { month: 'Oct', standard: 1820, business: 1189, premium: 878, enterprise: 528 },
  { month: 'Nov', standard: 1848, business: 1218, premium: 906, enterprise: 548 },
  { month: 'Dec', standard: 1876, business: 1245, premium: 934, enterprise: 567 },
];

const CONVERSION_FUNNEL = [
  { stage: 'Trial Started', count: 5680, percentage: 100, color: COLORS.primary.main },
  { stage: 'Trial Active', count: 4544, percentage: 80, color: COLORS.info.main },
  { stage: 'Trial Completed', count: 3408, percentage: 60, color: COLORS.warning.main },
  { stage: 'Converted to Paid', count: 1136, percentage: 20, color: COLORS.success.main },
];

const PLAN_TRANSITIONS = [
  { from: 'Standard', to: 'Business', count: 234, revenue: 585000, type: 'upgrade' },
  { from: 'Business', to: 'Premium Plus', count: 156, revenue: 1092000, type: 'upgrade' },
  { from: 'Premium Plus', to: 'Enterprise Pro', count: 89, revenue: 1157000, type: 'upgrade' },
  { from: 'Business', to: 'Standard', count: 45, revenue: -103500, type: 'downgrade' },
  { from: 'Premium Plus', to: 'Business', count: 32, revenue: -224000, type: 'downgrade' },
  { from: 'Enterprise Pro', to: 'Premium Plus', count: 15, revenue: -195000, type: 'downgrade' },
];

const CHURN_ANALYSIS = [
  { month: 'Jun', standard: 6.2, business: 4.8, premium: 3.5, enterprise: 2.8 },
  { month: 'Jul', standard: 6.1, business: 4.6, premium: 3.4, enterprise: 2.7 },
  { month: 'Aug', standard: 6.0, business: 4.5, premium: 3.3, enterprise: 2.7 },
  { month: 'Sep', standard: 5.9, business: 4.4, premium: 3.2, enterprise: 2.6 },
  { month: 'Oct', standard: 5.9, business: 4.3, premium: 3.1, enterprise: 2.6 },
  { month: 'Nov', standard: 5.8, business: 4.2, premium: 3.0, enterprise: 2.6 },
  { month: 'Dec', standard: 5.8, business: 4.2, premium: 3.0, enterprise: 2.6 },
];

const COHORT_RETENTION = [
  { cohort: 'Jun 2024', month1: 100, month2: 92, month3: 87, month4: 83, month5: 80, month6: 78, month7: 76 },
  { cohort: 'Jul 2024', month1: 100, month2: 93, month3: 88, month4: 84, month5: 81, month6: 79 },
  { cohort: 'Aug 2024', month1: 100, month2: 94, month3: 89, month4: 85, month5: 82 },
  { cohort: 'Sep 2024', month1: 100, month2: 94, month3: 90, month4: 86 },
  { cohort: 'Oct 2024', month1: 100, month2: 95, month3: 91 },
  { cohort: 'Nov 2024', month1: 100, month2: 95 },
  { cohort: 'Dec 2024', month1: 100 },
];

const REVENUE_FORECAST = [
  { month: 'Jan 2025', predicted: 8.85, confidence: 95 },
  { month: 'Feb 2025', predicted: 9.12, confidence: 90 },
  { month: 'Mar 2025', predicted: 9.38, confidence: 85 },
  { month: 'Apr 2025', predicted: 9.65, confidence: 80 },
  { month: 'May 2025', predicted: 9.92, confidence: 75 },
  { month: 'Jun 2025', predicted: 10.18, confidence: 70 },
];

const KEY_INSIGHTS = [
  {
    title: 'Enterprise Pro Leading Growth',
    description: 'Enterprise Pro plan shows 32.5% subscriber growth, highest among all plans',
    impact: 'high',
    trend: 'positive',
    metric: '+32.5%',
  },
  {
    title: 'Low Churn in Premium Tiers',
    description: 'Premium Plus and Enterprise Pro maintain churn rates below 3%',
    impact: 'high',
    trend: 'positive',
    metric: '<3%',
  },
  {
    title: 'Strong Upgrade Pattern',
    description: '479 customers upgraded plans this quarter, generating ₹3.8M additional revenue',
    impact: 'medium',
    trend: 'positive',
    metric: '479 upgrades',
  },
  {
    title: 'Trial Conversion Improving',
    description: 'Trial to paid conversion rate improved from 18% to 20% month-over-month',
    impact: 'medium',
    trend: 'positive',
    metric: '+2% MoM',
  },
];

// Main Component
const PlanAnalytics = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('6m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting analytics data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Analytics data refreshed', severity: 'success' });
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.info }}>
                  <Assessment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Plan Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Comprehensive insights into plan performance and revenue
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <ButtonGroup variant="outlined" sx={{ borderColor: COLORS.border.main }}>
                  {['1m', '3m', '6m', '1y'].map((range) => (
                    <Button
                      key={range}
                      onClick={() => setTimeRange(range)}
                      sx={{
                        color: timeRange === range ? COLORS.primary.main : COLORS.text.tertiary,
                        borderColor: COLORS.border.main,
                        background: timeRange === range ? COLORS.primary.bg : 'transparent',
                        '&:hover': { borderColor: COLORS.primary.main },
                      }}
                    >
                      {range}
                    </Button>
                  ))}
                </ButtonGroup>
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

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total MRR', 
              data: ANALYTICS_METRICS.totalMRR, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
              format: 'currency',
            },
            { 
              label: 'Total ARR', 
              data: ANALYTICS_METRICS.totalARR, 
              icon: <AccountBalance />, 
              color: COLORS.primary.main,
              format: 'currency',
            },
            { 
              label: 'Avg Revenue/User', 
              data: ANALYTICS_METRICS.avgRevenuePerUser, 
              icon: <AttachMoney />, 
              color: COLORS.warning.main,
              format: 'currency',
            },
            { 
              label: 'Customer LTV', 
              data: ANALYTICS_METRICS.customerLifetimeValue, 
              icon: <SavingsOutlined />, 
              color: COLORS.info.main,
              format: 'currency',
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` : metric.data.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {metric.label}
                </Typography>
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
            <Tab label="Overview" />
            <Tab label="Revenue Analysis" />
            <Tab label="Subscriber Trends" />
            <Tab label="Conversions & Churn" />
          </Tabs>

          {/* Overview Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {/* Key Insights */}
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Key Insights
              </Typography>
              <Grid container spacing={3} sx={{ mb: 4 }}>
                {KEY_INSIGHTS.map((insight, i) => (
                  <Grid item xs={12} md={6} key={i}>
                    <ChartCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack direction="row" spacing={2} alignItems="flex-start">
                        <Avatar sx={{ 
                          width: 48, 
                          height: 48, 
                          background: insight.trend === 'positive' ? alpha(COLORS.success.main, 0.15) : alpha(COLORS.error.main, 0.15),
                          color: insight.trend === 'positive' ? COLORS.success.main : COLORS.error.main,
                        }}>
                          <Insights />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {insight.title}
                            </Typography>
                            <Chip 
                              label={insight.metric}
                              size="small"
                              sx={{ 
                                background: insight.trend === 'positive' ? COLORS.success.bg : COLORS.error.bg,
                                color: insight.trend === 'positive' ? COLORS.success.main : COLORS.error.main,
                                fontWeight: 700,
                              }}
                            />
                          </Stack>
                          <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                            {insight.description}
                          </Typography>
                        </Box>
                      </Stack>
                    </ChartCard>
                  </Grid>
                ))}
              </Grid>

              {/* Plan Performance Table */}
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Plan Performance Comparison
              </Typography>
              <TableContainer component={GlassCard}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Subscribers</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>MRR</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ARR</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Churn Rate</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Conversion</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Lifetime</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {PLAN_PERFORMANCE.map((plan, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ 
                              width: 8, 
                              height: 8, 
                              borderRadius: '50%', 
                              background: plan.color,
                            }} />
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {plan.plan}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {plan.subscribers.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`+${plan.growth}%`}
                            size="small"
                            sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                          />
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(plan.mrr / 1000000).toFixed(2)}M
                        </TableCell>
                        <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          ₹{(plan.arr / 1000000).toFixed(2)}M
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${plan.churnRate}%`}
                            size="small"
                            sx={{ 
                              background: plan.churnRate < 3 ? COLORS.success.bg : plan.churnRate < 5 ? COLORS.warning.bg : COLORS.error.bg,
                              color: plan.churnRate < 3 ? COLORS.success.main : plan.churnRate < 5 ? COLORS.warning.main : COLORS.error.main,
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          {plan.conversionRate}%
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {plan.avgLifetime} months
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Revenue Analysis Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Monthly Revenue Trend */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Monthly Revenue Trend by Plan (₹M)
                    </Typography>
                    <Stack spacing={2}>
                      {MONTHLY_REVENUE_TREND.map((data, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                              {data.month}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                                Std: ₹{data.standard}M
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                Bus: ₹{data.business}M
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                Prem: ₹{data.premium}M
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                                Ent: ₹{data.enterprise}M
                              </Typography>
                            </Stack>
                          </Stack>
                          <Stack direction="row" spacing={0.5} sx={{ height: 32 }}>
                            <Tooltip title={`Standard: ₹${data.standard}M`}>
                              <Box sx={{ 
                                width: `${(data.standard / 10) * 100}%`, 
                                background: COLORS.info.main,
                                borderRadius: `${RADIUS.xs}px 0 0 ${RADIUS.xs}px`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }} />
                            </Tooltip>
                            <Tooltip title={`Business: ₹${data.business}M`}>
                              <Box sx={{ 
                                width: `${(data.business / 10) * 100}%`, 
                                background: COLORS.success.main,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }} />
                            </Tooltip>
                            <Tooltip title={`Premium Plus: ₹${data.premium}M`}>
                              <Box sx={{ 
                                width: `${(data.premium / 10) * 100}%`, 
                                background: COLORS.warning.main,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }} />
                            </Tooltip>
                            <Tooltip title={`Enterprise Pro: ₹${data.enterprise}M`}>
                              <Box sx={{ 
                                width: `${(data.enterprise / 10) * 100}%`, 
                                background: COLORS.primary.main,
                                borderRadius: `0 ${RADIUS.xs}px ${RADIUS.xs}px 0`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }} />
                            </Tooltip>
                          </Stack>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Revenue Forecast */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      6-Month Revenue Forecast
                    </Typography>
                    <Stack spacing={2}>
                      {REVENUE_FORECAST.map((forecast, i) => (
                        <Paper 
                          key={i}
                          sx={{ 
                            p: 2, 
                            background: COLORS.background.secondary, 
                            border: `1px solid ${COLORS.border.main}`,
                            borderRadius: RADIUS.md,
                          }}
                        >
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {forecast.month}
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Chip 
                                label={`${forecast.confidence}% confidence`}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.1rem' }}>
                                ₹{forecast.predicted}M
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={forecast.confidence}
                            sx={{ 
                              height: 6, 
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.default,
                              '& .MuiLinearProgress-bar': { background: GRADIENTS.primary },
                            }}
                          />
                        </Paper>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Plan Revenue Distribution */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Revenue Distribution by Plan
                    </Typography>
                    <Stack spacing={2.5}>
                      {PLAN_PERFORMANCE.map((plan, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Box sx={{ 
                                width: 12, 
                                height: 12, 
                                borderRadius: '50%', 
                                background: plan.color,
                              }} />
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {plan.plan}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {((plan.mrr / 8380650) * 100).toFixed(1)}%
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                ₹{(plan.mrr / 1000000).toFixed(2)}M
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={(plan.mrr / 8380650) * 100}
                            sx={{ 
                              height: 12, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { background: plan.color },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Subscriber Trends Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Subscriber Growth Chart */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      7-Month Subscriber Growth Trend
                    </Typography>
                    <Stack spacing={1.5}>
                      {SUBSCRIBER_GROWTH.map((data, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                              {data.month}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                                {data.standard}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                {data.business}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                {data.premium}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                                {data.enterprise}
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={(data.standard + data.business + data.premium + data.enterprise) / 50}
                            sx={{ 
                              height: 24, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { background: GRADIENTS.primary },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Plan Transitions */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Plan Transition Analysis
                    </Typography>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow sx={{ background: COLORS.background.secondary }}>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>From</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>To</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Count</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue Impact</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {PLAN_TRANSITIONS.map((transition, i) => (
                            <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                              <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                                {transition.from}
                              </TableCell>
                              <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                                {transition.to}
                              </TableCell>
                              <TableCell>
                                <Chip 
                                  icon={transition.type === 'upgrade' ? <TrendingUp /> : <TrendingDown />}
                                  label={transition.type}
                                  size="small"
                                  sx={{ 
                                    background: transition.type === 'upgrade' ? COLORS.success.bg : COLORS.warning.bg,
                                    color: transition.type === 'upgrade' ? COLORS.success.main : COLORS.warning.main,
                                    textTransform: 'capitalize',
                                    fontWeight: 700,
                                  }}
                                />
                              </TableCell>
                              <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {transition.count}
                              </TableCell>
                              <TableCell sx={{ 
                                color: transition.revenue > 0 ? COLORS.success.main : COLORS.error.main, 
                                fontWeight: 700,
                              }}>
                                {transition.revenue > 0 ? '+' : ''}₹{(Math.abs(transition.revenue) / 1000).toFixed(0)}K
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </ChartCard>
                </Grid>

                {/* Cohort Retention */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Cohort Retention Analysis (%)
                    </Typography>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow sx={{ background: COLORS.background.secondary }}>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cohort</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M1</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M2</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M3</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M4</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M5</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M6</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>M7</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {COHORT_RETENTION.map((cohort, i) => (
                            <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                              <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                                {cohort.cohort}
                              </TableCell>
                              {[cohort.month1, cohort.month2, cohort.month3, cohort.month4, cohort.month5, cohort.month6, cohort.month7].map((value, idx) => (
                                <TableCell key={idx}>
                                  {value ? (
                                    <Chip 
                                      label={`${value}%`}
                                      size="small"
                                      sx={{ 
                                        background: value >= 90 ? COLORS.success.bg : value >= 80 ? COLORS.warning.bg : COLORS.error.bg,
                                        color: value >= 90 ? COLORS.success.main : value >= 80 ? COLORS.warning.main : COLORS.error.main,
                                        fontWeight: 700,
                                        minWidth: 50,
                                      }}
                                    />
                                  ) : (
                                    <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                                  )}
                                </TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Conversions & Churn Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Conversion Funnel */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Trial Conversion Funnel
                    </Typography>
                    <Stack spacing={2}>
                      {CONVERSION_FUNNEL.map((stage, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {stage.stage}
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Chip 
                                label={`${stage.percentage}%`}
                                size="small"
                                sx={{ 
                                  background: alpha(stage.color, 0.15),
                                  color: stage.color,
                                  fontWeight: 700,
                                }}
                              />
                              <Typography sx={{ color: stage.color, fontWeight: 700 }}>
                                {stage.count.toLocaleString()}
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={stage.percentage}
                            sx={{ 
                              height: 32, 
                              borderRadius: RADIUS.md,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { background: stage.color },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                    
                    <Alert severity="info" sx={{ mt: 3, background: alpha(COLORS.info.main, 0.1) }}>
                      <AlertTitle>Conversion Rate: 20%</AlertTitle>
                      1,136 out of 5,680 trial users converted to paid plans
                    </Alert>
                  </ChartCard>
                </Grid>

                {/* Churn Rate Trend */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      7-Month Churn Rate Trend (%)
                    </Typography>
                    <Stack spacing={2}>
                      {CHURN_ANALYSIS.map((data, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                              {data.month}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                                Std: {data.standard}%
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                Bus: {data.business}%
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                Prem: {data.premium}%
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                                Ent: {data.enterprise}%
                              </Typography>
                            </Stack>
                          </Stack>
                          <Stack direction="row" spacing={0.5} sx={{ height: 24 }}>
                            <Box sx={{ 
                              width: `${(data.standard / 10) * 100}%`, 
                              background: COLORS.info.main,
                              borderRadius: `${RADIUS.xs}px 0 0 ${RADIUS.xs}px`,
                            }} />
                            <Box sx={{ 
                              width: `${(data.business / 10) * 100}%`, 
                              background: COLORS.success.main,
                            }} />
                            <Box sx={{ 
                              width: `${(data.premium / 10) * 100}%`, 
                              background: COLORS.warning.main,
                            }} />
                            <Box sx={{ 
                              width: `${(data.enterprise / 10) * 100}%`, 
                              background: COLORS.primary.main,
                              borderRadius: `0 ${RADIUS.xs}px ${RADIUS.xs}px 0`,
                            }} />
                          </Stack>
                        </Box>
                      ))}
                    </Stack>

                    <Alert severity="success" sx={{ mt: 3, background: alpha(COLORS.success.main, 0.1) }}>
                      <AlertTitle>Improving Trend</AlertTitle>
                      Average churn rate decreased from 5.2% to 4.4% over 6 months
                    </Alert>
                  </ChartCard>
                </Grid>

                {/* Plan Health Scorecard */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Plan Health Scorecard
                    </Typography>
                    <Grid container spacing={2}>
                      {PLAN_PERFORMANCE.map((plan, i) => (
                        <Grid item xs={12} md={3} key={i}>
                          <Paper sx={{ 
                            p: 3, 
                            background: COLORS.background.secondary, 
                            border: `2px solid ${plan.color}`,
                            borderRadius: RADIUS.lg,
                            textAlign: 'center',
                          }}>
                            <Avatar sx={{ 
                              width: 56, 
                              height: 56, 
                              background: alpha(plan.color, 0.15), 
                              color: plan.color,
                              margin: '0 auto',
                              mb: 2,
                            }}>
                              <EmojiEvents />
                            </Avatar>
                            <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                              {plan.plan}
                            </Typography>
                            <Grid container spacing={1}>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Growth
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  +{plan.growth}%
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Churn
                                </Typography>
                                <Typography sx={{ 
                                  color: plan.churnRate < 3 ? COLORS.success.main : plan.churnRate < 5 ? COLORS.warning.main : COLORS.error.main, 
                                  fontWeight: 700,
                                }}>
                                  {plan.churnRate}%
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Conv Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {plan.conversionRate}%
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Lifetime
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {plan.avgLifetime}m
                                </Typography>
                              </Grid>
                            </Grid>
                            <Divider sx={{ my: 2, borderColor: COLORS.border.main }} />
                            <Chip 
                              label="Healthy"
                              sx={{ 
                                background: alpha(COLORS.success.main, 0.15),
                                color: COLORS.success.main,
                                fontWeight: 700,
                              }}
                            />
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}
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

export default PlanAnalytics;