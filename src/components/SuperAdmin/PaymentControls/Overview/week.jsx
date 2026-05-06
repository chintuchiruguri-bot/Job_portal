/**
 * ============================================================
 * 📅 WEEKLY SUMMARY - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Weekly payment analytics with:
 * - Week-over-week comparisons
 * - Daily revenue breakdown
 * - Weekly targets tracking
 * - Top performing days
 * - Plan subscription trends
 * - Company performance
 * - Payment method analysis
 * - Growth indicators
 * - Revenue forecasting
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
  CalendarToday, TrendingUp, TrendingDown, CheckCircle, ShowChart,
  Schedule, AttachMoney, Timeline, Business, EmojiEvents, Star,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat,
  MonetizationOn, AccountBalanceWallet, Receipt, CreditCard, Smartphone,
  AccountBalance, Assessment, BarChart, PieChart, Analytics, Insights,
  Flag, WorkspacePremium, Grade, Speed, DateRange, Event, Today,
  WbSunny, Brightness3, EventAvailable, CompareArrows, Functions, Warning,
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

const DayCard = styled(Paper)(({ isToday }) => ({
  background: isToday ? alpha(COLORS.primary.main, 0.1) : COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${isToday ? COLORS.primary.main : COLORS.border.main}`,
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

// Mock Weekly Data
const WEEKLY_METRICS = {
  totalRevenue: { value: 2847600, change: 18.5, trend: 'up', lastWeek: 2402880, target: 3000000 },
  totalTransactions: { value: 1456, change: 15.3, trend: 'up', lastWeek: 1263 },
  avgDailyRevenue: { value: 406800, change: 18.5, trend: 'up', lastWeek: 343268 },
  newSubscriptions: { value: 89, change: 22.1, trend: 'up', lastWeek: 73 },
  renewals: { value: 145, change: 12.4, trend: 'up', lastWeek: 129 },
  upgrades: { value: 34, change: 30.8, trend: 'up', lastWeek: 26 },
};

const DAILY_BREAKDOWN = [
  { 
    day: 'Monday', 
    date: '2024-12-23',
    revenue: 385600, 
    transactions: 198,
    newSubs: 12,
    renewals: 18,
    avgValue: 1947,
    successRate: 93.5,
    isToday: false,
  },
  { 
    day: 'Tuesday', 
    date: '2024-12-24',
    revenue: 412300, 
    transactions: 215,
    newSubs: 15,
    renewals: 22,
    avgValue: 1917,
    successRate: 94.2,
    isToday: false,
  },
  { 
    day: 'Wednesday', 
    date: '2024-12-25',
    revenue: 378900, 
    transactions: 189,
    newSubs: 11,
    renewals: 19,
    avgValue: 2005,
    successRate: 93.1,
    isToday: false,
  },
  { 
    day: 'Thursday', 
    date: '2024-12-26',
    revenue: 445200, 
    transactions: 223,
    newSubs: 18,
    renewals: 25,
    avgValue: 1996,
    successRate: 94.8,
    isToday: false,
  },
  { 
    day: 'Friday', 
    date: '2024-12-27',
    revenue: 468500, 
    transactions: 238,
    newSubs: 16,
    renewals: 28,
    avgValue: 1969,
    successRate: 95.2,
    isToday: false,
  },
  { 
    day: 'Saturday', 
    date: '2024-12-28',
    revenue: 300320, 
    transactions: 159,
    newSubs: 9,
    renewals: 15,
    avgValue: 1889,
    successRate: 92.8,
    isToday: false,
  },
  { 
    day: 'Sunday', 
    date: '2024-12-29',
    revenue: 456780, 
    transactions: 234,
    newSubs: 8,
    renewals: 18,
    avgValue: 1952,
    successRate: 94.5,
    isToday: true,
  },
];

const PLAN_PERFORMANCE = [
  { 
    plan: 'Enterprise Pro', 
    subscribers: 45, 
    revenue: 1012500,
    percentage: 35.6,
    growth: 25.3,
    color: COLORS.primary.main,
  },
  { 
    plan: 'Premium Plus', 
    subscribers: 78, 
    revenue: 853200,
    percentage: 30.0,
    growth: 18.7,
    color: COLORS.success.main,
  },
  { 
    plan: 'Business', 
    subscribers: 112, 
    revenue: 560000,
    percentage: 19.7,
    growth: 15.2,
    color: COLORS.info.main,
  },
  { 
    plan: 'Standard', 
    subscribers: 156, 
    revenue: 421900,
    percentage: 14.8,
    growth: 12.1,
    color: COLORS.warning.main,
  },
];

const TOP_COMPANIES_WEEKLY = [
  { 
    rank: 1, 
    name: 'TCS', 
    revenue: 287400,
    transactions: 48,
    plan: 'Enterprise Pro',
    growth: 28.5,
  },
  { 
    rank: 2, 
    name: 'Infosys', 
    revenue: 265800,
    transactions: 42,
    plan: 'Enterprise Pro',
    growth: 22.3,
  },
  { 
    rank: 3, 
    name: 'Wipro', 
    revenue: 234500,
    transactions: 51,
    plan: 'Premium Plus',
    growth: 19.7,
  },
  { 
    rank: 4, 
    name: 'HCL', 
    revenue: 198600,
    transactions: 56,
    plan: 'Business',
    growth: 16.4,
  },
  { 
    rank: 5, 
    name: 'Tech Mahindra', 
    revenue: 187300,
    transactions: 38,
    plan: 'Enterprise Pro',
    growth: 24.1,
  },
  { 
    rank: 6, 
    name: 'Accenture', 
    revenue: 165400,
    transactions: 34,
    plan: 'Premium',
    growth: 15.8,
  },
  { 
    rank: 7, 
    name: 'Cognizant', 
    revenue: 142900,
    transactions: 29,
    plan: 'Business Plus',
    growth: 13.2,
  },
];

const PAYMENT_METHODS_WEEKLY = [
  { method: 'Credit Card', transactions: 612, revenue: 1196328, percentage: 42.0 },
  { method: 'Debit Card', transactions: 423, revenue: 827052, percentage: 29.0 },
  { method: 'UPI', transactions: 287, revenue: 547608, percentage: 19.2 },
  { method: 'Net Banking', transactions: 134, revenue: 276612, percentage: 9.7 },
];

const WEEKLY_INSIGHTS = [
  {
    id: 1,
    type: 'success',
    title: 'Friday Peak Performance',
    description: 'Friday generated the highest revenue of ₹468.5K with 238 transactions',
    impact: 'High',
  },
  {
    id: 2,
    type: 'info',
    title: 'Subscription Growth',
    description: '89 new subscriptions this week, up 22.1% from last week',
    impact: 'High',
  },
  {
    id: 3,
    type: 'warning',
    title: 'Weekend Dip',
    description: 'Saturday revenue was 35% lower than weekday average',
    impact: 'Medium',
  },
];

// Main Component
const WeeklySummary = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting weekly summary...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Weekly data refreshed', severity: 'success' });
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
                  <CalendarToday sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    This Week's Summary
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Dec 23 - Dec 29, 2024 • 7 days performance overview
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

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Weekly Revenue', 
              data: WEEKLY_METRICS.totalRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
              format: 'currency',
            },
            { 
              label: 'Total Transactions', 
              data: WEEKLY_METRICS.totalTransactions, 
              icon: <Receipt />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Avg Daily Revenue', 
              data: WEEKLY_METRICS.avgDailyRevenue, 
              icon: <Timeline />, 
              color: COLORS.info.main,
              format: 'currency',
            },
            { 
              label: 'New Subscriptions', 
              data: WEEKLY_METRICS.newSubscriptions, 
              icon: <WorkspacePremium />, 
              color: COLORS.warning.main,
              format: 'number',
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000).toFixed(0)}K` : metric.data.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Last week: {metric.format === 'currency' ? `₹${(metric.data.lastWeek / 1000).toFixed(0)}K` : metric.data.lastWeek}
                  </Typography>
                </Stack>
                {metric.data.target && (
                  <Box sx={{ mt: 1.5 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: ₹{(metric.data.target / 1000).toFixed(0)}K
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

        {/* Additional Quick Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={4}>
            <StatCard color={COLORS.success.main}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    {WEEKLY_METRICS.renewals.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Renewals
                  </Typography>
                </Box>
                <Avatar sx={{ width: 56, height: 56, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                  <Refresh />
                </Avatar>
              </Stack>
              <TrendChip 
                label={`+${WEEKLY_METRICS.renewals.change}%`}
                trend="up"
                size="small"
                sx={{ mt: 1 }}
              />
            </StatCard>
          </Grid>
          <Grid item xs={4}>
            <StatCard color={COLORS.primary.main}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    {WEEKLY_METRICS.upgrades.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Plan Upgrades
                  </Typography>
                </Box>
                <Avatar sx={{ width: 56, height: 56, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                  <TrendingUp />
                </Avatar>
              </Stack>
              <TrendChip 
                label={`+${WEEKLY_METRICS.upgrades.change}%`}
                trend="up"
                size="small"
                sx={{ mt: 1 }}
              />
            </StatCard>
          </Grid>
          <Grid item xs={4}>
            <StatCard color={COLORS.info.main}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    94.2%
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Avg Success Rate
                  </Typography>
                </Box>
                <Avatar sx={{ width: 56, height: 56, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                  <CheckCircle />
                </Avatar>
              </Stack>
              <TrendChip 
                label="+1.8%"
                trend="up"
                size="small"
                sx={{ mt: 1 }}
              />
            </StatCard>
          </Grid>
        </Grid>

        {/* Daily Breakdown */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Daily Breakdown
          </Typography>
          <Grid container spacing={2}>
            {DAILY_BREAKDOWN.map((day, i) => (
              <Grid item xs={12} sm={6} md={1.714} key={i}>
                <DayCard isToday={day.isToday} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                  <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ 
                        width: 36, 
                        height: 36, 
                        background: day.isToday ? COLORS.primary.main : alpha(COLORS.primary.main, 0.15),
                        color: day.isToday ? '#fff' : COLORS.primary.main,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                      }}>
                        {day.day.slice(0, 3)}
                      </Avatar>
                      {day.isToday && (
                        <Chip 
                          label="Today"
                          size="small"
                          sx={{ 
                            background: COLORS.primary.main, 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      )}
                    </Stack>
                    
                    <Box>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                        {day.day}
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                        ₹{(day.revenue / 1000).toFixed(0)}K
                      </Typography>
                    </Box>

                    <Divider sx={{ borderColor: COLORS.border.main }} />

                    <Stack spacing={0.5}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Transactions
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                          {day.transactions}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Success Rate
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          {day.successRate}%
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Avg Value
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          ₹{day.avgValue}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Stack>
                </DayCard>
              </Grid>
            ))}
          </Grid>
        </GlassCard>

        {/* Plan Performance & Top Companies */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Plan Performance */}
          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Plan Performance This Week
              </Typography>
              <Stack spacing={2.5}>
                {PLAN_PERFORMANCE.map((plan, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ 
                          width: 40, 
                          height: 40, 
                          background: alpha(plan.color, 0.15), 
                          color: plan.color,
                          fontWeight: 700,
                          fontSize: '0.9rem',
                        }}>
                          {plan.subscribers}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            {plan.plan}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {plan.subscribers} subscribers
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            ₹{(plan.revenue / 1000).toFixed(0)}K
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {plan.percentage}%
                          </Typography>
                        </Box>
                        <TrendChip 
                          label={`+${plan.growth}%`}
                          trend="up"
                          size="small"
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={plan.percentage * 2.8}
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
          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Payment Methods Distribution
              </Typography>
              <Stack spacing={2.5}>
                {PAYMENT_METHODS_WEEKLY.map((method, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {method.method}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {method.transactions} txns
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(method.revenue / 1000).toFixed(0)}K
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

        {/* Top Companies & Insights */}
        <Grid container spacing={3}>
          {/* Top Companies */}
          <Grid item xs={12} md={7}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top Performing Companies
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rank</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transactions</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {TOP_COMPANIES_WEEKLY.map((company) => (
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
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {company.name}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {company.plan}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ₹{(company.revenue / 1000).toFixed(0)}K
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {company.transactions}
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
          </Grid>

          {/* Weekly Insights */}
          <Grid item xs={12} md={5}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Weekly Insights
              </Typography>
              <Stack spacing={2}>
                {WEEKLY_INSIGHTS.map((insight, i) => (
                  <Alert 
                    key={insight.id}
                    severity={insight.type}
                    icon={insight.type === 'success' ? <EmojiEvents /> : insight.type === 'info' ? <Insights /> : <Warning />}
                    sx={{ 
                      background: alpha(
                        insight.type === 'success' ? COLORS.success.main : 
                        insight.type === 'info' ? COLORS.info.main : 
                        COLORS.warning.main, 
                        0.1
                      ),
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <AlertTitle sx={{ fontWeight: 700 }}>{insight.title}</AlertTitle>
                    {insight.description}
                    <Chip 
                      label={`${insight.impact} Impact`}
                      size="small"
                      sx={{ 
                        mt: 1,
                        background: insight.impact === 'High' ? COLORS.error.bg : COLORS.warning.bg,
                        color: insight.impact === 'High' ? COLORS.error.main : COLORS.warning.main,
                      }}
                    />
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

export default WeeklySummary;