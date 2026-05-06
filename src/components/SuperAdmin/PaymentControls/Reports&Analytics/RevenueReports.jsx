/**
 * ============================================================
 * 📊 REVENUE REPORTS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive revenue analytics with:
 * - Revenue breakdown by source
 * - Time-period comparisons
 * - Revenue by plan type
 * - Geographic revenue distribution
 * - Revenue forecasting
 * - Growth rate analysis
 * - Contribution margins
 * - Revenue concentration
 * - Custom report generation
 * - Multi-format export
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, Badge, TextField, InputAdornment,
  Checkbox, FormControlLabel, FormGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment, TrendingUp, TrendingDown, ShowChart, Timeline, BarChart,
  PieChart, DonutLarge, AttachMoney, MonetizationOn, AccountBalance,
  Business, Public, LocationOn, CalendarToday, DateRange, Refresh,
  CloudDownload, FilterList, Search, ArrowUpward, ArrowDownward,
  TrendingFlat, CheckCircle, Flag, Star, EmojiEvents, Insights,
  CompareArrows, Functions, Calculate, Analytics, DataUsage, Equalizer,
  MultilineChart, StackedLineChart, BubbleChart, ScatterPlot,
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
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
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

// Mock Revenue Data
const REVENUE_METRICS = {
  totalRevenue: { value: 124567800, change: 24.8, trend: 'up', lastPeriod: 99824500, target: 150000000 },
  recurringRevenue: { value: 107342400, change: 28.3, trend: 'up', lastPeriod: 83689200, percentage: 86.2 },
  oneTimeRevenue: { value: 17225400, change: 12.5, trend: 'up', lastPeriod: 15314300, percentage: 13.8 },
  avgRevenuePerCustomer: { value: 78860, change: 15.7, trend: 'up', lastPeriod: 68200 },
};

const REVENUE_BY_SOURCE = [
  { 
    source: 'Subscription Plans', 
    revenue: 107342400, 
    percentage: 86.2,
    growth: 28.3,
    transactions: 4823,
    color: COLORS.primary.main,
  },
  { 
    source: 'One-time Purchases', 
    revenue: 10456780, 
    percentage: 8.4,
    growth: 15.8,
    transactions: 1234,
    color: COLORS.success.main,
  },
  { 
    source: 'Add-on Services', 
    revenue: 4567890, 
    percentage: 3.7,
    growth: 8.2,
    transactions: 789,
    color: COLORS.info.main,
  },
  { 
    source: 'Enterprise Licensing', 
    revenue: 2200730, 
    percentage: 1.8,
    growth: 42.5,
    transactions: 45,
    color: COLORS.warning.main,
  },
];

const REVENUE_BY_PLAN = [
  { 
    plan: 'Enterprise Pro', 
    mrr: 3937500,
    arr: 47250000,
    subscribers: 567,
    avgRevenue: 6944,
    growth: 32.5,
    percentage: 37.9,
    color: COLORS.primary.main,
  },
  { 
    plan: 'Premium Plus', 
    mrr: 3120000,
    arr: 37440000,
    subscribers: 934,
    avgRevenue: 3340,
    growth: 24.8,
    percentage: 30.1,
    color: COLORS.success.main,
  },
  { 
    plan: 'Business', 
    mrr: 1900000,
    arr: 22800000,
    subscribers: 1245,
    avgRevenue: 1526,
    growth: 18.9,
    percentage: 18.3,
    color: COLORS.info.main,
  },
  { 
    plan: 'Standard', 
    mrr: 1423150,
    arr: 17077800,
    subscribers: 1876,
    avgRevenue: 758,
    growth: 15.2,
    percentage: 13.7,
    color: COLORS.warning.main,
  },
];

const REVENUE_BY_REGION = [
  { 
    region: 'India', 
    revenue: 89648600,
    percentage: 72.0,
    customers: 1138,
    growth: 28.5,
    avgRevenue: 78780,
  },
  { 
    region: 'United States', 
    revenue: 18686000,
    percentage: 15.0,
    customers: 187,
    growth: 18.7,
    avgRevenue: 99926,
  },
  { 
    region: 'United Kingdom', 
    revenue: 6228390,
    percentage: 5.0,
    customers: 79,
    growth: 22.3,
    avgRevenue: 78841,
  },
  { 
    region: 'Singapore', 
    revenue: 4982712,
    percentage: 4.0,
    customers: 63,
    avgRevenue: 79090,
    growth: 15.8,
  },
  { 
    region: 'Others', 
    revenue: 5022098,
    percentage: 4.0,
    customers: 113,
    growth: 12.4,
    avgRevenue: 44443,
  },
];

const MONTHLY_REVENUE_BREAKDOWN = [
  { month: 'Jan', total: 8234500, recurring: 7012000, oneTime: 1222500, growth: 22.5 },
  { month: 'Feb', total: 8756300, recurring: 7456300, oneTime: 1300000, growth: 24.8 },
  { month: 'Mar', total: 9354800, recurring: 8012600, oneTime: 1342200, growth: 26.9 },
  { month: 'Apr', total: 9123800, recurring: 7845300, oneTime: 1278500, growth: 23.2 },
  { month: 'May', total: 9687400, recurring: 8345600, oneTime: 1341800, growth: 25.4 },
  { month: 'Jun', total: 10167200, recurring: 8756200, oneTime: 1411000, growth: 28.5 },
  { month: 'Jul', total: 10234600, recurring: 8845300, oneTime: 1389300, growth: 26.8 },
  { month: 'Aug', total: 10845700, recurring: 9367800, oneTime: 1477900, growth: 28.1 },
  { month: 'Sep', total: 11487500, recurring: 9934500, oneTime: 1553000, growth: 30.0 },
  { month: 'Oct', total: 11234500, recurring: 9712300, oneTime: 1522200, growth: 27.2 },
  { month: 'Nov', total: 12984700, recurring: 11234600, oneTime: 1750100, growth: 32.7 },
  { month: 'Dec', total: 12456800, recurring: 10820000, oneTime: 1636800, growth: 28.8 },
];

const REVENUE_CONCENTRATION = [
  { tier: 'Top 10 Customers', revenue: 62283900, percentage: 50.0, count: 10, avgRevenue: 6228390 },
  { tier: 'Top 11-50 Customers', revenue: 37370340, percentage: 30.0, count: 40, avgRevenue: 934258 },
  { tier: 'Top 51-100 Customers', revenue: 12456780, percentage: 10.0, count: 50, avgRevenue: 249135 },
  { tier: 'Remaining Customers', revenue: 12456780, percentage: 10.0, count: 1480, avgRevenue: 8417 },
];

const REVENUE_FORECAST = [
  { period: 'Jan 2025', forecasted: 13245000, confidence: 'high', growth: 6.3 },
  { period: 'Feb 2025', forecasted: 13876500, confidence: 'high', growth: 4.8 },
  { period: 'Mar 2025', forecasted: 14523400, confidence: 'medium', growth: 4.7 },
  { period: 'Q1 2025 Total', forecasted: 41644900, confidence: 'high', growth: 5.2 },
];

// Main Component
const RevenueReports = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [dateRange, setDateRange] = useState('year');
  const [exportFormat, setExportFormat] = useState('excel');

  const handleExport = () => {
    setSnackbar({ open: true, message: `Exporting revenue report as ${exportFormat.toUpperCase()}...`, severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Revenue data refreshed', severity: 'success' });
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
                  <Assessment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Revenue Reports
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Comprehensive revenue analytics and financial insights
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end" alignItems="center">
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    sx={{
                      color: '#fff',
                      borderRadius: RADIUS.md,
                      background: COLORS.background.secondary,
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="month">This Month</MenuItem>
                    <MenuItem value="quarter">This Quarter</MenuItem>
                    <MenuItem value="year">This Year</MenuItem>
                    <MenuItem value="custom">Custom Range</MenuItem>
                  </Select>
                </FormControl>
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
              label: 'Total Revenue', 
              data: REVENUE_METRICS.totalRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Recurring Revenue', 
              data: REVENUE_METRICS.recurringRevenue, 
              icon: <Timeline />, 
              color: COLORS.primary.main,
              showPercentage: true,
            },
            { 
              label: 'One-time Revenue', 
              data: REVENUE_METRICS.oneTimeRevenue, 
              icon: <AttachMoney />, 
              color: COLORS.info.main,
              showPercentage: true,
            },
            { 
              label: 'Avg Revenue/Customer', 
              data: REVENUE_METRICS.avgRevenuePerCustomer, 
              icon: <AccountBalance />, 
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
                  ₹{(metric.data.value / 1000000).toFixed(1)}M
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                  {metric.showPercentage && ` (${metric.data.percentage}%)`}
                </Typography>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Last period: ₹{(metric.data.lastPeriod / 1000000).toFixed(1)}M
                  </Typography>
                </Stack>
                {metric.data.target && (
                  <Box sx={{ mt: 1.5 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: ₹{(metric.data.target / 1000000).toFixed(0)}M
                      </Typography>
                      <Typography variant="caption" sx={{ color: metric.color }}>
                        {((metric.data.value / metric.data.target) * 100).toFixed(0)}%
                      </Typography>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={(metric.data.value / metric.data.target) * 100}
                      sx={{ 
                        height: 8, 
                        borderRadius: RADIUS.sm,
                        background: COLORS.background.secondary,
                        '& .MuiLinearProgress-bar': { background: metric.color },
                      }}
                    />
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
            <Tab label="By Source" />
            <Tab label="By Plan" />
            <Tab label="By Region" />
            <Tab label="Trends" />
          </Tabs>

          {/* By Source Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Revenue by Source
                </Typography>

                <Stack spacing={2.5}>
                  {REVENUE_BY_SOURCE.map((source, i) => (
                    <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ 
                              width: 48, 
                              height: 48, 
                              background: alpha(source.color, 0.15), 
                              color: source.color,
                              fontWeight: 700,
                            }}>
                              <BarChart />
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {source.source}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {source.transactions.toLocaleString()} transactions
                              </Typography>
                            </Box>
                          </Stack>
                          <Stack alignItems="flex-end">
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                              ₹{(source.revenue / 1000000).toFixed(2)}M
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5 }}>
                              {source.percentage}% of total
                            </Typography>
                            <TrendChip 
                              label={`+${source.growth}%`}
                              trend="up"
                              size="small"
                            />
                          </Stack>
                        </Stack>

                        <LinearProgress 
                          variant="determinate" 
                          value={source.percentage * 1.2}
                          sx={{ 
                            height: 12, 
                            borderRadius: RADIUS.sm,
                            background: COLORS.background.secondary,
                            '& .MuiLinearProgress-bar': { background: source.color },
                          }}
                        />
                      </Stack>
                    </ChartCard>
                  ))}
                </Stack>
              </Stack>
            </Box>
          )}

          {/* By Plan Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Revenue by Plan Type
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>MRR</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ARR</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Subscribers</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Revenue</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Share</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {REVENUE_BY_PLAN.map((plan, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ 
                                width: 36, 
                                height: 36, 
                                background: alpha(plan.color, 0.15), 
                                color: plan.color,
                              }}>
                                {plan.subscribers}
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {plan.plan}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            ₹{(plan.mrr / 1000000).toFixed(2)}M
                          </TableCell>
                          <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            ₹{(plan.arr / 1000000).toFixed(2)}M
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {plan.subscribers}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            ₹{plan.avgRevenue.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <TrendChip 
                              label={`+${plan.growth}%`}
                              trend="up"
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {plan.percentage}%
                              </Typography>
                              <Box sx={{ width: 60 }}>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={plan.percentage * 2.6}
                                  sx={{ 
                                    height: 6, 
                                    borderRadius: RADIUS.xs,
                                    background: COLORS.background.secondary,
                                    '& .MuiLinearProgress-bar': { background: plan.color },
                                  }}
                                />
                              </Box>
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

          {/* By Region Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Revenue by Geographic Region
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Region</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Customers</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Revenue</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Distribution</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {REVENUE_BY_REGION.map((region, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ 
                                width: 36, 
                                height: 36, 
                                background: alpha(COLORS.primary.main, 0.15), 
                                color: COLORS.primary.main,
                              }}>
                                <Public />
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {region.region}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            ₹{(region.revenue / 1000000).toFixed(2)}M
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {region.customers}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            ₹{(region.avgRevenue / 1000).toFixed(0)}K
                          </TableCell>
                          <TableCell>
                            <TrendChip 
                              label={`+${region.growth}%`}
                              trend="up"
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {region.percentage}%
                              </Typography>
                              <Box sx={{ width: 80 }}>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={region.percentage * 1.4}
                                  sx={{ 
                                    height: 8, 
                                    borderRadius: RADIUS.xs,
                                    background: COLORS.background.secondary,
                                    '& .MuiLinearProgress-bar': { background: GRADIENTS.primary },
                                  }}
                                />
                              </Box>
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

          {/* Trends Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Monthly Revenue Trends
                </Typography>

                <ChartCard>
                  <Stack spacing={1.5}>
                    {MONTHLY_REVENUE_BREAKDOWN.map((month, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                            {month.month}
                          </Typography>
                          <Stack direction="row" spacing={2}>
                            <Typography variant="caption" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                              Recurring: ₹{(month.recurring / 1000000).toFixed(1)}M
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                              One-time: ₹{(month.oneTime / 1000000).toFixed(1)}M
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              Total: ₹{(month.total / 1000000).toFixed(1)}M
                            </Typography>
                            <Chip 
                              label={`+${month.growth}%`}
                              size="small"
                              sx={{ 
                                background: COLORS.success.bg,
                                color: COLORS.success.main,
                                height: 18,
                                fontWeight: 700,
                              }}
                            />
                          </Stack>
                        </Stack>
                        <Stack direction="row" spacing={0.5} sx={{ height: 32 }}>
                          <Tooltip title={`Recurring: ₹${(month.recurring / 1000000).toFixed(1)}M`}>
                            <Box sx={{ 
                              width: `${(month.recurring / month.total) * 100}%`, 
                              background: GRADIENTS.primary, 
                              borderRadius: `${RADIUS.xs}px 0 0 ${RADIUS.xs}px`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                {((month.recurring / month.total) * 100).toFixed(0)}%
                              </Typography>
                            </Box>
                          </Tooltip>
                          <Tooltip title={`One-time: ₹${(month.oneTime / 1000000).toFixed(1)}M`}>
                            <Box sx={{ 
                              width: `${(month.oneTime / month.total) * 100}%`, 
                              background: GRADIENTS.success, 
                              borderRadius: `0 ${RADIUS.xs}px ${RADIUS.xs}px 0`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                {((month.oneTime / month.total) * 100).toFixed(0)}%
                              </Typography>
                            </Box>
                          </Tooltip>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </ChartCard>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Revenue Concentration & Forecast */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Revenue Concentration */}
          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Revenue Concentration
              </Typography>
              <Stack spacing={2.5}>
                {REVENUE_CONCENTRATION.map((tier, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {tier.tier}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {tier.count} customers • Avg: ₹{(tier.avgRevenue / 1000).toFixed(0)}K
                        </Typography>
                      </Box>
                      <Stack alignItems="flex-end">
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(tier.revenue / 1000000).toFixed(1)}M
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {tier.percentage}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={tier.percentage}
                      sx={{ 
                        height: 10, 
                        borderRadius: RADIUS.sm,
                        background: COLORS.background.secondary,
                        '& .MuiLinearProgress-bar': { 
                          background: i === 0 ? GRADIENTS.success : 
                                    i === 1 ? GRADIENTS.primary : 
                                    i === 2 ? GRADIENTS.warning : 
                                    GRADIENTS.error 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>

              <Alert severity="info" icon={<Insights />} sx={{ mt: 3, background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Revenue Concentration Analysis</AlertTitle>
                Top 10 customers contribute 50% of total revenue. Consider diversification strategies to reduce concentration risk.
              </Alert>
            </ChartCard>
          </Grid>

          {/* Revenue Forecast */}
          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Revenue Forecast (Q1 2025)
              </Typography>
              <Stack spacing={2}>
                {REVENUE_FORECAST.map((forecast, i) => (
                  <Paper 
                    key={i}
                    sx={{ 
                      p: 2.5, 
                      background: COLORS.background.secondary, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.lg,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                          {forecast.period}
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <Chip 
                            label={`${forecast.confidence} confidence`}
                            size="small"
                            sx={{ 
                              background: forecast.confidence === 'high' ? COLORS.success.bg : COLORS.warning.bg,
                              color: forecast.confidence === 'high' ? COLORS.success.main : COLORS.warning.main,
                              textTransform: 'capitalize',
                            }}
                          />
                          <Chip 
                            label={`+${forecast.growth}% growth`}
                            size="small"
                            sx={{ 
                              background: COLORS.primary.bg,
                              color: COLORS.primary.main,
                            }}
                          />
                        </Stack>
                      </Box>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                        ₹{(forecast.forecasted / 1000000).toFixed(2)}M
                      </Typography>
                    </Stack>
                  </Paper>
                ))}
              </Stack>

              <Alert severity="success" icon={<TrendingUp />} sx={{ mt: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Positive Forecast</AlertTitle>
                Q1 2025 projected at ₹41.6M with 5.2% growth. Strong pipeline indicates achievable targets.
              </Alert>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Export Options */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Export Options
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                  Export Format
                </Typography>
                <Select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                  sx={{
                    color: '#fff',
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="excel">Excel (.xlsx)</MenuItem>
                  <MenuItem value="csv">CSV (.csv)</MenuItem>
                  <MenuItem value="pdf">PDF Report</MenuItem>
                  <MenuItem value="json">JSON Data</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                Include Sections
              </Typography>
              <FormGroup>
                <Stack direction="row" spacing={2}>
                  <FormControlLabel 
                    control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />} 
                    label="Summary"
                    sx={{ color: '#fff' }}
                  />
                  <FormControlLabel 
                    control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />} 
                    label="By Source"
                    sx={{ color: '#fff' }}
                  />
                  <FormControlLabel 
                    control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />} 
                    label="By Plan"
                    sx={{ color: '#fff' }}
                  />
                  <FormControlLabel 
                    control={<Checkbox defaultChecked sx={{ color: COLORS.primary.main }} />} 
                    label="By Region"
                    sx={{ color: '#fff' }}
                  />
                </Stack>
              </FormGroup>
            </Grid>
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

export default RevenueReports;