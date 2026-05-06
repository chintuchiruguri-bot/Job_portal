/**
 * ============================================================
 * 📅 MONTHLY SUMMARY - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Monthly payment analytics with:
 * - Month-over-month comparisons
 * - Week-by-week breakdown
 * - Monthly targets tracking
 * - Plan subscription analysis
 * - Company performance rankings
 * - Revenue trends and forecasting
 * - Payment method statistics
 * - Growth metrics
 * - Year-over-year comparisons
 * - Export capabilities
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, Badge,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  DateRange, TrendingUp, TrendingDown, CheckCircle, ShowChart,
  CalendarMonth, AttachMoney, Timeline, Business, EmojiEvents, Star,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat,
  MonetizationOn, AccountBalanceWallet, Receipt, CreditCard, Smartphone,
  AccountBalance, Assessment, BarChart, PieChart, Analytics, Insights,
  Flag, WorkspacePremium, Grade, Speed, Event, Today, CompareArrows,
  Functions, Autorenew, NewReleases, TrendingUpOutlined, AccountCircle,
  Group, PersonAdd, Loop, North, South, Remove, KeyboardArrowUp,
} from '@mui/icons-material';

// Design System (same as previous pages)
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
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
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

const WeekCard = styled(Paper)(({ isCurrentWeek }) => ({
  background: isCurrentWeek ? alpha(COLORS.primary.main, 0.1) : COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `2px solid ${isCurrentWeek ? COLORS.primary.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.light,
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(COLORS.primary.main, 0.2)}`,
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

// Mock Monthly Data
const MONTHLY_METRICS = {
  totalRevenue: { value: 12456780, change: 24.8, trend: 'up', lastMonth: 9982450, yoy: 32.5, target: 15000000 },
  totalTransactions: { value: 6234, change: 19.7, trend: 'up', lastMonth: 5209, yoy: 28.3 },
  avgTransactionValue: { value: 1998, change: 4.3, trend: 'up', lastMonth: 1916, yoy: 3.2 },
  newSubscriptions: { value: 423, change: 28.5, trend: 'up', lastMonth: 329, yoy: 41.2 },
  renewals: { value: 678, change: 15.8, trend: 'up', lastMonth: 585, yoy: 22.4 },
  upgrades: { value: 156, change: 35.7, trend: 'up', lastMonth: 115, yoy: 48.6 },
  churnRate: { value: 3.2, change: -12.5, trend: 'down', lastMonth: 3.7, yoy: -18.4 },
  mrr: { value: 8945600, change: 21.3, trend: 'up', lastMonth: 7375200, yoy: 29.8 },
};

const WEEKLY_BREAKDOWN = [
  {
    week: 'Week 1',
    dateRange: 'Dec 1-7',
    revenue: 2845600,
    transactions: 1423,
    avgValue: 2000,
    newSubs: 98,
    renewals: 156,
    successRate: 93.8,
    isCurrentWeek: false,
  },
  {
    week: 'Week 2',
    dateRange: 'Dec 8-14',
    revenue: 3127400,
    transactions: 1567,
    avgValue: 1996,
    newSubs: 112,
    renewals: 178,
    successRate: 94.2,
    isCurrentWeek: false,
  },
  {
    week: 'Week 3',
    dateRange: 'Dec 15-21',
    revenue: 3636180,
    transactions: 1798,
    avgValue: 2022,
    newSubs: 134,
    renewals: 189,
    successRate: 94.6,
    isCurrentWeek: false,
  },
  {
    week: 'Week 4',
    dateRange: 'Dec 22-28',
    revenue: 2847600,
    transactions: 1446,
    avgValue: 1970,
    newSubs: 79,
    renewals: 155,
    successRate: 94.1,
    isCurrentWeek: true,
  },
];

const PLAN_PERFORMANCE_MONTHLY = [
  {
    plan: 'Enterprise Pro',
    subscribers: 189,
    newSubs: 45,
    renewals: 98,
    upgrades: 12,
    revenue: 4725000,
    percentage: 37.9,
    growth: 32.5,
    avgRevenue: 25000,
    color: COLORS.primary.main,
  },
  {
    plan: 'Premium Plus',
    subscribers: 312,
    newSubs: 78,
    renewals: 156,
    upgrades: 23,
    revenue: 3744000,
    percentage: 30.1,
    growth: 24.8,
    avgRevenue: 12000,
    color: COLORS.success.main,
  },
  {
    plan: 'Business',
    subscribers: 456,
    newSubs: 112,
    renewals: 234,
    upgrades: 45,
    revenue: 2280000,
    percentage: 18.3,
    growth: 18.9,
    avgRevenue: 5000,
    color: COLORS.info.main,
  },
  {
    plan: 'Standard',
    subscribers: 623,
    newSubs: 188,
    renewals: 290,
    upgrades: 76,
    revenue: 1707780,
    percentage: 13.7,
    growth: 15.2,
    avgRevenue: 2740,
    color: COLORS.warning.main,
  },
];

const TOP_COMPANIES_MONTHLY = [
  { rank: 1, name: 'TCS', revenue: 1287400, transactions: 203, plan: 'Enterprise Pro', growth: 35.2, avgValue: 6342 },
  { rank: 2, name: 'Infosys', revenue: 1156800, transactions: 187, plan: 'Enterprise Pro', growth: 28.7, avgValue: 6186 },
  { rank: 3, name: 'Wipro', revenue: 1034500, transactions: 219, plan: 'Premium Plus', growth: 24.3, avgValue: 4724 },
  { rank: 4, name: 'HCL', revenue: 945600, transactions: 267, plan: 'Business', growth: 21.8, avgValue: 3542 },
  { rank: 5, name: 'Tech Mahindra', revenue: 887300, transactions: 178, plan: 'Enterprise Pro', growth: 31.4, avgValue: 4985 },
  { rank: 6, name: 'Accenture', revenue: 765400, transactions: 156, plan: 'Premium', growth: 19.6, avgValue: 4906 },
  { rank: 7, name: 'Cognizant', revenue: 692900, transactions: 145, plan: 'Business Plus', growth: 17.2, avgValue: 4779 },
  { rank: 8, name: 'Capgemini', revenue: 634500, transactions: 134, plan: 'Premium', growth: 22.5, avgValue: 4735 },
  { rank: 9, name: 'IBM', revenue: 587200, transactions: 98, plan: 'Enterprise Pro', growth: 26.8, avgValue: 5992 },
  { rank: 10, name: 'Oracle', revenue: 523800, transactions: 89, plan: 'Enterprise', growth: 18.9, avgValue: 5884 },
];

const PAYMENT_METHODS_MONTHLY = [
  { method: 'Credit Card', transactions: 2618, revenue: 5232076, percentage: 42.0, growth: 23.5 },
  { method: 'Debit Card', transactions: 1808, revenue: 3612468, percentage: 29.0, growth: 18.9 },
  { method: 'UPI', transactions: 1197, revenue: 2391702, percentage: 19.2, growth: 31.2 },
  { method: 'Net Banking', transactions: 611, revenue: 1220534, percentage: 9.8, growth: 15.7 },
];

const MONTHLY_INSIGHTS = [
  {
    id: 1,
    type: 'success',
    title: 'Record Revenue Achievement',
    description: 'December achieved ₹12.46M in revenue, marking the highest monthly performance this year',
    impact: 'High',
    recommendation: 'Maintain current growth strategies and consider scaling successful campaigns',
  },
  {
    id: 2,
    type: 'success',
    title: 'Strong Subscription Growth',
    description: '423 new subscriptions with 28.5% MoM growth, indicating strong market demand',
    impact: 'High',
    recommendation: 'Expand sales team capacity to handle increased demand',
  },
  {
    id: 3,
    type: 'info',
    title: 'Upgrade Trend Positive',
    description: '156 plan upgrades this month, up 35.7% from last month',
    impact: 'Medium',
    recommendation: 'Create targeted upgrade campaigns for Business tier users',
  },
  {
    id: 4,
    type: 'success',
    title: 'Improved Retention',
    description: 'Churn rate decreased to 3.2%, down from 3.7% last month',
    impact: 'Medium',
    recommendation: 'Continue focus on customer success initiatives',
  },
];

const MONTH_COMPARISON = [
  { month: 'Jun', revenue: 8234500, transactions: 4123, growth: 0 },
  { month: 'Jul', revenue: 8756300, transactions: 4389, growth: 6.3 },
  { month: 'Aug', revenue: 9123800, transactions: 4567, growth: 4.2 },
  { month: 'Sep', revenue: 9687400, transactions: 4845, growth: 6.2 },
  { month: 'Oct', revenue: 10234600, transactions: 5123, growth: 5.6 },
  { month: 'Nov', revenue: 9982450, transactions: 5209, growth: -2.5 },
  { month: 'Dec', revenue: 12456780, transactions: 6234, growth: 24.8 },
];

// Main Component
const MonthlySummary = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState('December 2024');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting monthly summary...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Monthly data refreshed', severity: 'success' });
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
                  <CalendarMonth sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      Monthly Summary
                    </Typography>
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                      <Select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        sx={{
                          color: '#fff',
                          borderRadius: RADIUS.md,
                          background: COLORS.background.secondary,
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.primary.main },
                        }}
                      >
                        <MenuItem value="December 2024">December 2024</MenuItem>
                        <MenuItem value="November 2024">November 2024</MenuItem>
                        <MenuItem value="October 2024">October 2024</MenuItem>
                      </Select>
                    </FormControl>
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Complete month performance overview and analytics
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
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

        {/* Key Metrics - First Row */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {[
            { 
              label: 'Monthly Revenue', 
              data: MONTHLY_METRICS.totalRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
              format: 'currency',
            },
            { 
              label: 'Total Transactions', 
              data: MONTHLY_METRICS.totalTransactions, 
              icon: <Receipt />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Avg Transaction', 
              data: MONTHLY_METRICS.avgTransactionValue, 
              icon: <Timeline />, 
              color: COLORS.info.main,
              format: 'currency',
            },
            { 
              label: 'Monthly Recurring Revenue', 
              data: MONTHLY_METRICS.mrr, 
              icon: <Loop />, 
              color: COLORS.secondary.main,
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(2)}M` : metric.data.value.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                  {metric.label}
                </Typography>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Last month: {metric.format === 'currency' ? `₹${(metric.data.lastMonth / 1000000).toFixed(2)}M` : metric.data.lastMonth.toLocaleString()}
                  </Typography>
                  <Chip 
                    label={`YoY +${metric.data.yoy}%`}
                    size="small"
                    sx={{ 
                      background: COLORS.success.bg, 
                      color: COLORS.success.main,
                      height: 20,
                      fontSize: '0.7rem',
                    }}
                  />
                </Stack>
                {metric.data.target && (
                  <Box>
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

        {/* Key Metrics - Second Row */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'New Subscriptions', 
              data: MONTHLY_METRICS.newSubscriptions, 
              icon: <PersonAdd />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Renewals', 
              data: MONTHLY_METRICS.renewals, 
              icon: <Autorenew />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Plan Upgrades', 
              data: MONTHLY_METRICS.upgrades, 
              icon: <TrendingUp />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Churn Rate', 
              data: MONTHLY_METRICS.churnRate, 
              icon: <TrendingDown />, 
              color: COLORS.error.main,
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {metric.label === 'Churn Rate' ? `${metric.data.value}%` : metric.data.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      {metric.label}
                    </Typography>
                    <TrendChip 
                      label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                      trend={metric.data.trend}
                      size="small"
                    />
                  </Box>
                  <Avatar sx={{ width: 56, height: 56, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                </Stack>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Weekly Breakdown */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Week-by-Week Breakdown
          </Typography>
          <Grid container spacing={3}>
            {WEEKLY_BREAKDOWN.map((week, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <WeekCard isCurrentWeek={week.isCurrentWeek} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                          {week.week}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {week.dateRange}
                        </Typography>
                      </Box>
                      {week.isCurrentWeek && (
                        <Chip 
                          label="Current"
                          size="small"
                          sx={{ 
                            background: COLORS.primary.main, 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      )}
                    </Stack>

                    <Divider sx={{ borderColor: COLORS.border.main }} />

                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                        Revenue
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                        ₹{(week.revenue / 1000000).toFixed(2)}M
                      </Typography>
                    </Box>

                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Transactions
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                          {week.transactions}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          New Subs
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          {week.newSubs}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Renewals
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          {week.renewals}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Success Rate
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          {week.successRate}%
                        </Typography>
                      </Stack>
                    </Stack>
                  </Stack>
                </WeekCard>
              </Grid>
            ))}
          </Grid>
        </GlassCard>

        {/* Plan Performance & Payment Methods */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Plan Performance */}
          <Grid item xs={12} md={7}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Plan Performance This Month
              </Typography>
              <Stack spacing={3}>
                {PLAN_PERFORMANCE_MONTHLY.map((plan, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ 
                          width: 48, 
                          height: 48, 
                          background: alpha(plan.color, 0.15), 
                          color: plan.color,
                          fontWeight: 700,
                        }}>
                          {plan.subscribers}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                            {plan.plan}
                          </Typography>
                          <Stack direction="row" spacing={1.5}>
                            <Chip 
                              label={`${plan.newSubs} new`}
                              size="small"
                              sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, height: 20 }}
                            />
                            <Chip 
                              label={`${plan.renewals} renewed`}
                              size="small"
                              sx={{ background: COLORS.success.bg, color: COLORS.success.main, height: 20 }}
                            />
                            <Chip 
                              label={`${plan.upgrades} upgraded`}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, height: 20 }}
                            />
                          </Stack>
                        </Box>
                      </Stack>
                      <Stack alignItems="flex-end">
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                          ₹{(plan.revenue / 1000000).toFixed(2)}M
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {plan.percentage}% of total
                        </Typography>
                        <TrendChip 
                          label={`+${plan.growth}%`}
                          trend="up"
                          size="small"
                          sx={{ mt: 0.5 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={plan.percentage * 2.6}
                      sx={{ 
                        height: 10, 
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

          {/* Payment Methods */}
          <Grid item xs={12} md={5}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Payment Methods
              </Typography>
              <Stack spacing={2.5}>
                {PAYMENT_METHODS_MONTHLY.map((method, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {method.method}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {method.transactions} transactions
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(method.revenue / 1000000).toFixed(2)}M
                        </Typography>
                        <TrendChip 
                          label={`+${method.growth}%`}
                          trend="up"
                          size="small"
                        />
                      </Box>
                    </Stack>
                    <Box sx={{ position: 'relative', height: 32 }}>
                      <Box
                        sx={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          height: '100%',
                          width: `${method.percentage * 2.4}%`,
                          background: GRADIENTS.primary,
                          borderRadius: RADIUS.xs,
                          display: 'flex',
                          alignItems: 'center',
                          paddingLeft: 2,
                          transition: 'width 0.5s ease',
                        }}
                      >
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                          {method.percentage}%
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Top Companies */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Top 10 Companies This Month
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rank</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transactions</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Value</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TOP_COMPANIES_MONTHLY.map((company) => (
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
                        <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                          <Business />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {company.name}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={company.plan}
                        size="small"
                        sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                      ₹{(company.revenue / 1000).toFixed(0)}K
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.transactions}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                      ₹{company.avgValue}
                    </TableCell>
                    <TableCell>
                      <TrendChip 
                        label={`+${company.growth}%`}
                        trend="up"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </GlassCard>

        {/* Month Comparison & Insights */}
        <Grid container spacing={3}>
          {/* 6-Month Trend */}
          <Grid item xs={12} md={7}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                6-Month Revenue Trend
              </Typography>
              <Stack spacing={1.5}>
                {MONTH_COMPARISON.map((month, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                        {month.month}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {month.transactions} txns
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(month.revenue / 1000000).toFixed(2)}M
                        </Typography>
                        {month.growth !== 0 && (
                          <Chip 
                            label={`${month.growth > 0 ? '+' : ''}${month.growth}%`}
                            size="small"
                            sx={{ 
                              background: month.growth > 0 ? COLORS.success.bg : COLORS.error.bg,
                              color: month.growth > 0 ? COLORS.success.main : COLORS.error.main,
                              height: 18,
                            }}
                          />
                        )}
                      </Stack>
                    </Stack>
                    <Box sx={{ position: 'relative', height: 28 }}>
                      <Box
                        sx={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          height: '100%',
                          width: `${(month.revenue / 15000000) * 100}%`,
                          background: month.month === 'Dec' ? GRADIENTS.success : GRADIENTS.primary,
                          borderRadius: RADIUS.xs,
                          transition: 'width 0.5s ease',
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>

          {/* Monthly Insights */}
          <Grid item xs={12} md={5}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Monthly Insights
              </Typography>
              <Stack spacing={2}>
                {MONTHLY_INSIGHTS.map((insight, i) => (
                  <Alert 
                    key={insight.id}
                    severity={insight.type}
                    icon={insight.type === 'success' ? <EmojiEvents /> : <Insights />}
                    sx={{ 
                      background: alpha(
                        insight.type === 'success' ? COLORS.success.main : COLORS.info.main,
                        0.1
                      ),
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <AlertTitle sx={{ fontWeight: 700 }}>{insight.title}</AlertTitle>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      {insight.description}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Chip 
                        label={`${insight.impact} Impact`}
                        size="small"
                        sx={{ 
                          background: insight.impact === 'High' ? COLORS.error.bg : COLORS.warning.bg,
                          color: insight.impact === 'High' ? COLORS.error.main : COLORS.warning.main,
                        }}
                      />
                    </Stack>
                  </Alert>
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

export default MonthlySummary;