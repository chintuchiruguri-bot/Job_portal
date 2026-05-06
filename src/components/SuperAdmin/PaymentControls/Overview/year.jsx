/**
 * ============================================================
 * 📅 YEARLY SUMMARY - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Annual payment analytics with:
 * - Year-over-year comparisons
 * - Quarterly breakdown
 * - Monthly trends analysis
 * - Annual targets tracking
 * - Plan performance evolution
 * - Customer lifetime value
 * - Growth metrics
 * - Market share analysis
 * - Revenue forecasting
 * - Strategic insights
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
  Event, AttachMoney, Timeline, Business, EmojiEvents, Star,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat,
  MonetizationOn, AccountBalanceWallet, Receipt, Assessment, Analytics,
  Insights, Flag, WorkspacePremium, Grade, Speed, CompareArrows,
  Functions, Autorenew, NewReleases, AccountCircle, Group, PersonAdd,
  Loop, TrendingUpOutlined, BarChart, PieChart, DonutLarge, Equalizer,
  DataUsage, MultilineChart, BubbleChart, ScatterPlot, StackedLineChart,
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
    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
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

const QuarterCard = styled(Paper)(({ isCurrentQuarter }) => ({
  background: isCurrentQuarter ? alpha(COLORS.primary.main, 0.1) : COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `2px solid ${isCurrentQuarter ? COLORS.primary.main : COLORS.border.main}`,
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

// Mock Yearly Data
const YEARLY_METRICS = {
  totalRevenue: { value: 124567800, change: 42.8, trend: 'up', lastYear: 87234500, target: 150000000 },
  totalTransactions: { value: 62340, change: 38.5, trend: 'up', lastYear: 45012 },
  avgTransactionValue: { value: 1998, change: 3.1, trend: 'up', lastYear: 1938 },
  totalCustomers: { value: 1580, change: 45.2, trend: 'up', lastYear: 1088 },
  newSubscriptions: { value: 4823, change: 52.3, trend: 'up', lastYear: 3167 },
  renewals: { value: 7845, change: 34.8, trend: 'up', lastYear: 5821 },
  upgrades: { value: 1567, change: 68.9, trend: 'up', lastYear: 928 },
  avgChurnRate: { value: 3.8, change: -24.0, trend: 'down', lastYear: 5.0 },
  arr: { value: 107342400, change: 44.2, trend: 'up', lastYear: 74456800 },
  customerLTV: { value: 78900, change: 28.5, trend: 'up', lastYear: 61400 },
};

const QUARTERLY_BREAKDOWN = [
  {
    quarter: 'Q1',
    period: 'Jan - Mar',
    revenue: 26345600,
    transactions: 13234,
    newSubs: 987,
    renewals: 1678,
    upgrades: 234,
    avgValue: 1990,
    growth: 35.2,
    isCurrentQuarter: false,
  },
  {
    quarter: 'Q2',
    period: 'Apr - Jun',
    revenue: 28978400,
    transactions: 14567,
    newSubs: 1156,
    renewals: 1889,
    upgrades: 345,
    avgValue: 1989,
    growth: 38.7,
    isCurrentQuarter: false,
  },
  {
    quarter: 'Q3',
    period: 'Jul - Sep',
    revenue: 32567800,
    transactions: 16234,
    newSubs: 1423,
    renewals: 2145,
    upgrades: 456,
    avgValue: 2006,
    growth: 42.3,
    isCurrentQuarter: false,
  },
  {
    quarter: 'Q4',
    period: 'Oct - Dec',
    revenue: 36676000,
    transactions: 18305,
    newSubs: 1257,
    renewals: 2133,
    upgrades: 532,
    avgValue: 2003,
    growth: 48.9,
    isCurrentQuarter: true,
  },
];

const MONTHLY_REVENUE_TREND = [
  { month: 'Jan', revenue: 8234500, growth: 32.5 },
  { month: 'Feb', revenue: 8756300, growth: 34.8 },
  { month: 'Mar', revenue: 9354800, growth: 36.9 },
  { month: 'Apr', revenue: 9123800, growth: 35.2 },
  { month: 'May', revenue: 9687400, growth: 38.4 },
  { month: 'Jun', revenue: 10167200, growth: 42.5 },
  { month: 'Jul', revenue: 10234600, growth: 40.8 },
  { month: 'Aug', revenue: 10845700, growth: 42.1 },
  { month: 'Sep', revenue: 11487500, growth: 44.0 },
  { month: 'Oct', revenue: 11234500, growth: 45.2 },
  { month: 'Nov', revenue: 12984700, growth: 48.7 },
  { month: 'Dec', revenue: 12456800, growth: 52.8 },
];

const PLAN_DISTRIBUTION_YEARLY = [
  {
    plan: 'Enterprise Pro',
    subscribers: 567,
    revenue: 47250000,
    percentage: 37.9,
    growth: 58.3,
    avgRevenue: 83333,
    retention: 94.5,
    color: COLORS.primary.main,
  },
  {
    plan: 'Premium Plus',
    subscribers: 934,
    revenue: 37440000,
    percentage: 30.1,
    growth: 45.8,
    avgRevenue: 40085,
    retention: 91.2,
    color: COLORS.success.main,
  },
  {
    plan: 'Business',
    subscribers: 1245,
    revenue: 22800000,
    percentage: 18.3,
    growth: 38.7,
    avgRevenue: 18313,
    retention: 88.7,
    color: COLORS.info.main,
  },
  {
    plan: 'Standard',
    subscribers: 1876,
    revenue: 17077800,
    percentage: 13.7,
    growth: 32.4,
    avgRevenue: 9102,
    retention: 85.3,
    color: COLORS.warning.main,
  },
];

const TOP_COMPANIES_YEARLY = [
  { 
    rank: 1, 
    name: 'TCS', 
    revenue: 14287400, 
    transactions: 2234,
    plan: 'Enterprise Pro',
    growth: 48.5,
    retention: 98.5,
    ltv: 185600,
  },
  { 
    rank: 2, 
    name: 'Infosys', 
    revenue: 12756800, 
    transactions: 2067,
    plan: 'Enterprise Pro',
    growth: 42.3,
    retention: 97.2,
    ltv: 172400,
  },
  { 
    rank: 3, 
    name: 'Wipro', 
    revenue: 11234500, 
    transactions: 2389,
    plan: 'Premium Plus',
    growth: 38.7,
    retention: 95.8,
    ltv: 156300,
  },
  { 
    rank: 4, 
    name: 'HCL', 
    revenue: 10145600, 
    transactions: 2867,
    plan: 'Business',
    growth: 35.4,
    retention: 94.5,
    ltv: 142800,
  },
  { 
    rank: 5, 
    name: 'Tech Mahindra', 
    revenue: 9887300, 
    transactions: 1978,
    plan: 'Enterprise Pro',
    growth: 45.1,
    retention: 96.3,
    ltv: 168900,
  },
];

const YEARLY_MILESTONES = [
  {
    id: 1,
    type: 'success',
    quarter: 'Q1',
    title: 'Crossed ₹100M ARR',
    description: 'Achieved Annual Recurring Revenue of ₹107.3M, exceeding the ₹100M milestone',
    date: 'March 2024',
    impact: 'High',
  },
  {
    id: 2,
    type: 'success',
    quarter: 'Q2',
    title: '1,000+ Enterprise Customers',
    description: 'Reached 1,000 enterprise customers milestone with strong retention rates',
    date: 'June 2024',
    impact: 'High',
  },
  {
    id: 3,
    type: 'success',
    quarter: 'Q3',
    title: 'Record Q3 Performance',
    description: 'Q3 revenue of ₹32.6M marked the highest quarterly performance',
    date: 'September 2024',
    impact: 'High',
  },
  {
    id: 4,
    type: 'info',
    quarter: 'Q4',
    title: 'Churn Rate Below 4%',
    description: 'Successfully reduced annual churn rate to 3.8%, down from 5.0% last year',
    date: 'December 2024',
    impact: 'Medium',
  },
];

const KEY_ACHIEVEMENTS = [
  {
    id: 1,
    achievement: 'Revenue Growth',
    metric: '+42.8%',
    description: 'Year-over-year revenue growth from ₹87.2M to ₹124.6M',
    icon: <TrendingUp />,
    color: COLORS.success.main,
  },
  {
    id: 2,
    achievement: 'Customer Acquisition',
    metric: '+492',
    description: 'Net new customers added, growing from 1,088 to 1,580',
    icon: <PersonAdd />,
    color: COLORS.primary.main,
  },
  {
    id: 3,
    achievement: 'Upgrade Success',
    metric: '+68.9%',
    description: 'Plan upgrades increased significantly with improved product offerings',
    icon: <TrendingUpOutlined />,
    color: COLORS.info.main,
  },
  {
    id: 4,
    achievement: 'Retention Improvement',
    metric: '96.2%',
    description: 'Average customer retention rate across all plans',
    icon: <Loop />,
    color: COLORS.warning.main,
  },
];

const MARKET_INSIGHTS = [
  {
    id: 1,
    category: 'Market Position',
    insight: 'Platform established as leading AI interview solution in Indian market',
    metric: '42% market share',
    trend: 'up',
  },
  {
    id: 2,
    category: 'Enterprise Adoption',
    insight: 'Enterprise segment growing fastest with 58.3% YoY growth',
    metric: '567 enterprise customers',
    trend: 'up',
  },
  {
    id: 3,
    category: 'Product-Market Fit',
    insight: 'Strong PMF indicated by low churn (3.8%) and high NPS (68)',
    metric: 'NPS Score: 68',
    trend: 'up',
  },
  {
    id: 4,
    category: 'Revenue Quality',
    insight: 'Predictable recurring revenue base with 86% from subscriptions',
    metric: '₹107.3M ARR',
    trend: 'up',
  },
];

// Main Component
const YearlySummary = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedYear, setSelectedYear] = useState('2024');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting yearly summary...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Yearly data refreshed', severity: 'success' });
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <Event sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      Annual Summary
                    </Typography>
                    <FormControl size="small" sx={{ minWidth: 150 }}>
                      <Select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        sx={{
                          color: '#fff',
                          borderRadius: RADIUS.md,
                          background: COLORS.background.secondary,
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.primary.main },
                        }}
                      >
                        <MenuItem value="2024">2024</MenuItem>
                        <MenuItem value="2023">2023</MenuItem>
                        <MenuItem value="2022">2022</MenuItem>
                      </Select>
                    </FormControl>
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Full year performance analysis and strategic insights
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
              label: 'Annual Revenue', 
              data: YEARLY_METRICS.totalRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.success.main,
              format: 'currency',
            },
            { 
              label: 'Total Transactions', 
              data: YEARLY_METRICS.totalTransactions, 
              icon: <Receipt />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Annual Recurring Revenue', 
              data: YEARLY_METRICS.arr, 
              icon: <Loop />, 
              color: COLORS.secondary.main,
              format: 'currency',
            },
            { 
              label: 'Total Customers', 
              data: YEARLY_METRICS.totalCustomers, 
              icon: <Group />, 
              color: COLORS.info.main,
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
                  {metric.format === 'currency' ? `₹${(metric.data.value / 1000000).toFixed(1)}M` : metric.data.value.toLocaleString()}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    2023: {metric.format === 'currency' ? `₹${(metric.data.lastYear / 1000000).toFixed(1)}M` : metric.data.lastYear.toLocaleString()}
                  </Typography>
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
              data: YEARLY_METRICS.newSubscriptions, 
              icon: <PersonAdd />, 
              color: COLORS.warning.main,
            },
            { 
              label: 'Renewals', 
              data: YEARLY_METRICS.renewals, 
              icon: <Autorenew />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Plan Upgrades', 
              data: YEARLY_METRICS.upgrades, 
              icon: <TrendingUp />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Customer LTV', 
              data: YEARLY_METRICS.customerLTV, 
              icon: <WorkspacePremium />, 
              color: COLORS.info.main,
              format: 'currency',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {metric.format === 'currency' ? `₹${(metric.data.value / 1000).toFixed(0)}K` : metric.data.value.toLocaleString()}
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

        {/* Quarterly Breakdown */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Quarterly Performance Breakdown
          </Typography>
          <Grid container spacing={3}>
            {QUARTERLY_BREAKDOWN.map((quarter, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <QuarterCard isCurrentQuarter={quarter.isCurrentQuarter} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem', mb: 0.5 }}>
                          {quarter.quarter}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {quarter.period}
                        </Typography>
                      </Box>
                      {quarter.isCurrentQuarter && (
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
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.4rem' }}>
                        ₹{(quarter.revenue / 1000000).toFixed(1)}M
                      </Typography>
                      <TrendChip 
                        label={`+${quarter.growth}% YoY`}
                        trend="up"
                        size="small"
                        sx={{ mt: 0.5 }}
                      />
                    </Box>

                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Transactions
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                          {quarter.transactions.toLocaleString()}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          New Subs
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          {quarter.newSubs}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Renewals
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          {quarter.renewals}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Upgrades
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                          {quarter.upgrades}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Stack>
                </QuarterCard>
              </Grid>
            ))}
          </Grid>
        </GlassCard>

        {/* Monthly Revenue Trend */}
        <ChartCard sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Monthly Revenue Trend (2024)
          </Typography>
          <Stack spacing={1.5}>
            {MONTHLY_REVENUE_TREND.map((month, i) => (
              <Box key={i}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                    {month.month}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                      ₹{(month.revenue / 1000000).toFixed(2)}M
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

        {/* Plan Distribution & Key Achievements */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Plan Distribution */}
          <Grid item xs={12} md={7}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Annual Plan Distribution
              </Typography>
              <Stack spacing={3}>
                {PLAN_DISTRIBUTION_YEARLY.map((plan, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ 
                          width: 56, 
                          height: 56, 
                          background: alpha(plan.color, 0.15), 
                          color: plan.color,
                          fontWeight: 700,
                          fontSize: '1.1rem',
                        }}>
                          {plan.subscribers}
                        </Avatar>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                            {plan.plan}
                          </Typography>
                          <Stack direction="row" spacing={1.5}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Avg: ₹{(plan.avgRevenue / 1000).toFixed(0)}K
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                              Retention: {plan.retention}%
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                      <Stack alignItems="flex-end">
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                          ₹{(plan.revenue / 1000000).toFixed(1)}M
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5 }}>
                          {plan.percentage}% of total
                        </Typography>
                        <TrendChip 
                          label={`+${plan.growth}%`}
                          trend="up"
                          size="small"
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={plan.percentage * 2.6}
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

          {/* Key Achievements */}
          <Grid item xs={12} md={5}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Key Achievements 2024
              </Typography>
              <Stack spacing={2}>
                {KEY_ACHIEVEMENTS.map((achievement, i) => (
                  <Paper 
                    key={achievement.id}
                    sx={{ 
                      p: 2.5, 
                      background: alpha(achievement.color, 0.05), 
                      border: `1px solid ${achievement.color}`,
                      borderRadius: RADIUS.lg,
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Avatar sx={{ 
                        width: 48, 
                        height: 48, 
                        background: alpha(achievement.color, 0.15), 
                        color: achievement.color,
                      }}>
                        {achievement.icon}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                            {achievement.achievement}
                          </Typography>
                          <Chip 
                            label={achievement.metric}
                            sx={{ 
                              background: achievement.color, 
                              color: '#fff',
                              fontWeight: 700,
                            }}
                          />
                        </Stack>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {achievement.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Top Companies & Milestones */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Top Companies */}
          <Grid item xs={12} md={7}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top 5 Companies (Annual)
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
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>LTV</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {TOP_COMPANIES_YEARLY.map((company) => (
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
                          ₹{(company.revenue / 1000000).toFixed(1)}M
                        </TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {company.transactions.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <TrendChip 
                            label={`+${company.growth}%`}
                            trend="up"
                            size="small"
                          />
                        </TableCell>
                        <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          ₹{(company.ltv / 1000).toFixed(0)}K
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* Yearly Milestones */}
          <Grid item xs={12} md={5}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Major Milestones
              </Typography>
              <Stack spacing={2}>
                {YEARLY_MILESTONES.map((milestone, i) => (
                  <Alert 
                    key={milestone.id}
                    severity={milestone.type}
                    icon={<EmojiEvents />}
                    sx={{ 
                      background: alpha(
                        milestone.type === 'success' ? COLORS.success.main : COLORS.info.main,
                        0.1
                      ),
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <AlertTitle sx={{ fontWeight: 700 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        {milestone.title}
                        <Chip 
                          label={milestone.quarter}
                          size="small"
                          sx={{ 
                            background: COLORS.primary.main, 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      </Stack>
                    </AlertTitle>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      {milestone.description}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {milestone.date}
                    </Typography>
                  </Alert>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Market Insights */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Strategic Market Insights
          </Typography>
          <Grid container spacing={2}>
            {MARKET_INSIGHTS.map((insight, i) => (
              <Grid item xs={12} sm={6} key={insight.id}>
                <Paper 
                  sx={{ 
                    p: 3, 
                    background: COLORS.background.secondary, 
                    border: `1px solid ${COLORS.border.main}`,
                    borderRadius: RADIUS.lg,
                    animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                  }}
                >
                  <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Chip 
                        label={insight.category}
                        size="small"
                        sx={{ 
                          background: COLORS.primary.bg, 
                          color: COLORS.primary.main,
                          fontWeight: 700,
                        }}
                      />
                      <TrendChip 
                        label={insight.metric}
                        trend={insight.trend}
                        size="small"
                      />
                    </Stack>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                      {insight.insight}
                    </Typography>
                  </Stack>
                </Paper>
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

export default YearlySummary;