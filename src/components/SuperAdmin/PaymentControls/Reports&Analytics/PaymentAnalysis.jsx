/**
 * ============================================================
 * 📊 PAYMENT ANALYSIS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive payment analytics with:
 * - Payment method performance
 * - Transaction success rates
 * - Payment gateway analysis
 * - Processing time metrics
 * - Payment patterns and trends
 * - Peak transaction hours
 * - Failed payment analysis
 * - Gateway comparison
 * - Cost analysis
 * - Conversion rates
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
  Analytics, TrendingUp, TrendingDown, Speed, CheckCircle, Cancel,
  Schedule, CreditCard, Smartphone, AccountBalance, Payment, AccessTime,
  Refresh, CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat,
  MonetizationOn, Receipt, CompareArrows, Timeline, ShowChart, BarChart,
  Insights, Warning, Error as ErrorIcon, Info, AttachMoney, AccountBalanceWallet,
  Verified, Flag, Star, EmojiEvents, Assessment, DonutLarge, PieChart,
  WbSunny, Brightness3, NightsStay, QueryBuilder, CalendarToday, Timer,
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

// Mock Payment Analysis Data
const PAYMENT_METRICS = {
  successRate: { value: 94.5, change: 2.3, trend: 'up', lastPeriod: 92.3, target: 95 },
  avgProcessingTime: { value: 2.3, change: -15.2, trend: 'down', lastPeriod: 2.7, unit: 'seconds' },
  failureRate: { value: 5.5, change: -18.5, trend: 'down', lastPeriod: 6.8, unit: 'percentage' },
  avgTransactionValue: { value: 1998, change: 4.3, trend: 'up', lastPeriod: 1916 },
};

const PAYMENT_METHOD_PERFORMANCE = [
  {
    method: 'Credit Card',
    icon: <CreditCard />,
    color: COLORS.primary.main,
    transactions: 26180,
    successRate: 96.2,
    avgProcessingTime: 2.1,
    failureRate: 3.8,
    revenue: 52320760,
    avgValue: 1998,
    cost: 785000,
  },
  {
    method: 'Debit Card',
    icon: <CreditCard />,
    color: COLORS.success.main,
    transactions: 18080,
    successRate: 95.8,
    avgProcessingTime: 2.2,
    failureRate: 4.2,
    revenue: 36124680,
    avgValue: 1998,
    cost: 542000,
  },
  {
    method: 'UPI',
    icon: <Smartphone />,
    color: COLORS.info.main,
    transactions: 11970,
    successRate: 92.5,
    avgProcessingTime: 1.8,
    failureRate: 7.5,
    revenue: 23917020,
    avgValue: 1998,
    cost: 120000,
  },
  {
    method: 'Net Banking',
    icon: <AccountBalance />,
    color: COLORS.warning.main,
    transactions: 6110,
    successRate: 91.2,
    avgProcessingTime: 3.5,
    failureRate: 8.8,
    revenue: 12205340,
    avgValue: 1998,
    cost: 183000,
  },
];

const GATEWAY_PERFORMANCE = [
  {
    gateway: 'Razorpay',
    transactions: 28456,
    successRate: 95.8,
    avgProcessingTime: 2.1,
    revenue: 56834560,
    cost: 852500,
    uptime: 99.9,
    failureRate: 4.2,
  },
  {
    gateway: 'Stripe',
    transactions: 18234,
    successRate: 96.5,
    avgProcessingTime: 1.9,
    revenue: 36423480,
    cost: 728470,
    uptime: 99.8,
    failureRate: 3.5,
  },
  {
    gateway: 'PayU',
    transactions: 12456,
    successRate: 93.2,
    avgProcessingTime: 2.8,
    revenue: 24887760,
    cost: 373320,
    uptime: 99.5,
    failureRate: 6.8,
  },
  {
    gateway: 'Paytm',
    transactions: 3194,
    successRate: 91.5,
    avgProcessingTime: 3.2,
    revenue: 6382000,
    cost: 95730,
    uptime: 99.3,
    failureRate: 8.5,
  },
];

const HOURLY_TRANSACTION_PATTERN = [
  { hour: '00:00', transactions: 245, successRate: 92.8, avgValue: 1950, period: 'night' },
  { hour: '01:00', transactions: 178, successRate: 91.5, avgValue: 1920, period: 'night' },
  { hour: '02:00', transactions: 123, successRate: 90.2, avgValue: 1890, period: 'night' },
  { hour: '03:00', transactions: 89, successRate: 89.8, avgValue: 1870, period: 'night' },
  { hour: '04:00', transactions: 112, successRate: 90.5, avgValue: 1880, period: 'night' },
  { hour: '05:00', transactions: 189, successRate: 91.8, avgValue: 1910, period: 'morning' },
  { hour: '06:00', transactions: 345, successRate: 93.2, avgValue: 1940, period: 'morning' },
  { hour: '07:00', transactions: 567, successRate: 94.5, avgValue: 1970, period: 'morning' },
  { hour: '08:00', transactions: 892, successRate: 95.2, avgValue: 1990, period: 'morning' },
  { hour: '09:00', transactions: 1234, successRate: 96.1, avgValue: 2010, period: 'morning' },
  { hour: '10:00', transactions: 1567, successRate: 96.8, avgValue: 2030, period: 'morning' },
  { hour: '11:00', transactions: 1823, successRate: 97.2, avgValue: 2045, period: 'morning' },
  { hour: '12:00', transactions: 1456, successRate: 96.5, avgValue: 2020, period: 'afternoon' },
  { hour: '13:00', transactions: 1234, successRate: 96.0, avgValue: 2000, period: 'afternoon' },
  { hour: '14:00', transactions: 1567, successRate: 96.3, avgValue: 2010, period: 'afternoon' },
  { hour: '15:00', transactions: 1789, successRate: 96.7, avgValue: 2025, period: 'afternoon' },
  { hour: '16:00', transactions: 1634, successRate: 96.4, avgValue: 2015, period: 'afternoon' },
  { hour: '17:00', transactions: 1389, successRate: 95.8, avgValue: 1995, period: 'evening' },
  { hour: '18:00', transactions: 1123, successRate: 95.2, avgValue: 1980, period: 'evening' },
  { hour: '19:00', transactions: 892, successRate: 94.5, avgValue: 1965, period: 'evening' },
  { hour: '20:00', transactions: 678, successRate: 93.8, avgValue: 1950, period: 'evening' },
  { hour: '21:00', transactions: 489, successRate: 93.2, avgValue: 1935, period: 'evening' },
  { hour: '22:00', transactions: 345, successRate: 92.5, avgValue: 1920, period: 'night' },
  { hour: '23:00', transactions: 267, successRate: 92.0, avgValue: 1910, period: 'night' },
];

const FAILURE_REASONS = [
  { reason: 'Insufficient Funds', count: 1234, percentage: 35.2, impact: 'High' },
  { reason: 'Card Declined', count: 892, percentage: 25.4, impact: 'High' },
  { reason: 'Technical Error', count: 567, percentage: 16.2, impact: 'Medium' },
  { reason: 'Timeout', count: 445, percentage: 12.7, impact: 'Medium' },
  { reason: 'Invalid Card', count: 234, percentage: 6.7, impact: 'Low' },
  { reason: 'Others', count: 134, percentage: 3.8, impact: 'Low' },
];

const PAYMENT_INSIGHTS = [
  {
    id: 1,
    type: 'success',
    title: 'Stripe Outperforming',
    description: 'Stripe shows 96.5% success rate, highest among all gateways',
    metric: '+3.3% vs avg',
    recommendation: 'Consider routing more traffic to Stripe',
  },
  {
    id: 2,
    type: 'warning',
    title: 'UPI Failure Rate High',
    description: 'UPI transactions showing 7.5% failure rate, above acceptable threshold',
    metric: '7.5% failure',
    recommendation: 'Investigate technical issues with UPI gateway',
  },
  {
    id: 3,
    type: 'info',
    title: 'Peak Hours Identified',
    description: 'Transaction success rates peak at 11 AM with 97.2% success rate',
    metric: '11 AM peak',
    recommendation: 'Schedule maintenance outside peak hours',
  },
  {
    id: 4,
    type: 'success',
    title: 'Processing Time Improved',
    description: 'Average processing time reduced to 2.3s from 2.7s',
    metric: '-15.2% improvement',
    recommendation: 'Continue optimization efforts',
  },
];

const COST_ANALYSIS = [
  {
    gateway: 'Razorpay',
    transactionFee: 2.0,
    fixedFee: 0,
    totalCost: 852500,
    costPerTransaction: 30,
    costAsPercentage: 1.5,
  },
  {
    gateway: 'Stripe',
    transactionFee: 2.9,
    fixedFee: 0,
    totalCost: 728470,
    costPerTransaction: 40,
    costAsPercentage: 2.0,
  },
  {
    gateway: 'PayU',
    transactionFee: 2.5,
    fixedFee: 0,
    totalCost: 373320,
    costPerTransaction: 30,
    costAsPercentage: 1.5,
  },
  {
    gateway: 'Paytm',
    transactionFee: 2.0,
    fixedFee: 0,
    totalCost: 95730,
    costPerTransaction: 30,
    costAsPercentage: 1.5,
  },
];

// Main Component
const PaymentAnalysis = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [dateRange, setDateRange] = useState('year');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting payment analysis...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Payment data refreshed', severity: 'success' });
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
                  <Analytics sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Payment Analysis
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Detailed payment method and gateway performance analytics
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
              label: 'Success Rate', 
              data: PAYMENT_METRICS.successRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              format: 'percentage',
            },
            { 
              label: 'Avg Processing Time', 
              data: PAYMENT_METRICS.avgProcessingTime, 
              icon: <Speed />, 
              color: COLORS.info.main,
              format: 'time',
            },
            { 
              label: 'Failure Rate', 
              data: PAYMENT_METRICS.failureRate, 
              icon: <Cancel />, 
              color: COLORS.error.main,
              format: 'percentage',
            },
            { 
              label: 'Avg Transaction Value', 
              data: PAYMENT_METRICS.avgTransactionValue, 
              icon: <MonetizationOn />, 
              color: COLORS.warning.main,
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
                  {metric.format === 'percentage' ? `${metric.data.value}%` :
                   metric.format === 'time' ? `${metric.data.value}s` :
                   metric.format === 'currency' ? `₹${metric.data.value}` :
                   metric.data.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Last period: {metric.format === 'percentage' ? `${metric.data.lastPeriod}%` :
                                  metric.format === 'time' ? `${metric.data.lastPeriod}s` :
                                  metric.format === 'currency' ? `₹${metric.data.lastPeriod}` :
                                  metric.data.lastPeriod}
                  </Typography>
                </Stack>
                {metric.data.target && (
                  <Box sx={{ mt: 1.5 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: {metric.data.target}%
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
            <Tab label="Payment Methods" />
            <Tab label="Gateway Performance" />
            <Tab label="Transaction Patterns" />
            <Tab label="Cost Analysis" />
          </Tabs>

          {/* Payment Methods Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Payment Method Performance Comparison
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Method</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transactions</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Success Rate</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Time</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Failure Rate</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cost</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {PAYMENT_METHOD_PERFORMANCE.map((method, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ 
                                width: 36, 
                                height: 36, 
                                background: alpha(method.color, 0.15), 
                                color: method.color,
                              }}>
                                {method.icon}
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {method.method}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {method.transactions.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip 
                                label={`${method.successRate}%`}
                                size="small"
                                sx={{ 
                                  background: method.successRate >= 95 ? COLORS.success.bg : method.successRate >= 92 ? COLORS.info.bg : COLORS.warning.bg,
                                  color: method.successRate >= 95 ? COLORS.success.main : method.successRate >= 92 ? COLORS.info.main : COLORS.warning.main,
                                  fontWeight: 700,
                                }}
                              />
                              <CheckCircle sx={{ fontSize: 16, color: COLORS.success.main }} />
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            {method.avgProcessingTime}s
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={`${method.failureRate}%`}
                              size="small"
                              sx={{ 
                                background: method.failureRate <= 5 ? COLORS.success.bg : method.failureRate <= 7 ? COLORS.warning.bg : COLORS.error.bg,
                                color: method.failureRate <= 5 ? COLORS.success.main : method.failureRate <= 7 ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            ₹{(method.revenue / 1000000).toFixed(1)}M
                          </TableCell>
                          <TableCell sx={{ color: COLORS.error.main, fontWeight: 600 }}>
                            ₹{(method.cost / 1000).toFixed(0)}K
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Gateway Performance Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Payment Gateway Performance
                </Typography>

                <Grid container spacing={3}>
                  {GATEWAY_PERFORMANCE.map((gateway, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <ChartCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2.5}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', mb: 0.5 }}>
                                {gateway.gateway}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {gateway.transactions.toLocaleString()} transactions
                              </Typography>
                            </Box>
                            <Stack spacing={0.5} alignItems="flex-end">
                              <Chip 
                                label={`${gateway.uptime}% uptime`}
                                size="small"
                                sx={{ 
                                  background: COLORS.success.bg,
                                  color: COLORS.success.main,
                                  fontWeight: 700,
                                }}
                              />
                              <TrendChip 
                                label={`${gateway.successRate}% success`}
                                trend="up"
                                size="small"
                              />
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                                <Stack spacing={0.5}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Processing Time
                                  </Typography>
                                  <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                    {gateway.avgProcessingTime}s
                                  </Typography>
                                </Stack>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                                <Stack spacing={0.5}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Failure Rate
                                  </Typography>
                                  <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                    {gateway.failureRate}%
                                  </Typography>
                                </Stack>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                                <Stack spacing={0.5}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Total Revenue
                                  </Typography>
                                  <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                    ₹{(gateway.revenue / 1000000).toFixed(1)}M
                                  </Typography>
                                </Stack>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                                <Stack spacing={0.5}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Total Cost
                                  </Typography>
                                  <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                    ₹{(gateway.cost / 1000).toFixed(0)}K
                                  </Typography>
                                </Stack>
                              </Paper>
                            </Grid>
                          </Grid>
                        </Stack>
                      </ChartCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Transaction Patterns Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Hourly Transaction Patterns
                </Typography>

                <ChartCard>
                  <Stack spacing={1.5}>
                    {HOURLY_TRANSACTION_PATTERN.filter((h, i) => i % 2 === 0).map((hour, i) => (
                      <Box key={i}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ 
                              width: 32, 
                              height: 32, 
                              background: hour.period === 'morning' ? alpha(COLORS.warning.main, 0.15) : 
                                         hour.period === 'afternoon' ? alpha(COLORS.primary.main, 0.15) : 
                                         hour.period === 'evening' ? alpha(COLORS.info.main, 0.15) :
                                         alpha(COLORS.secondary.main, 0.15),
                              color: hour.period === 'morning' ? COLORS.warning.main : 
                                     hour.period === 'afternoon' ? COLORS.primary.main : 
                                     hour.period === 'evening' ? COLORS.info.main :
                                     COLORS.secondary.main,
                            }}>
                              {hour.period === 'morning' ? <WbSunny sx={{ fontSize: 16 }} /> : 
                               hour.period === 'afternoon' ? <Brightness3 sx={{ fontSize: 16 }} /> : 
                               hour.period === 'evening' ? <NightsStay sx={{ fontSize: 16 }} /> :
                               <NightsStay sx={{ fontSize: 16 }} />}
                            </Avatar>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                              {hour.hour}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={2}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Txns: <span style={{ color: '#fff', fontWeight: 600 }}>{hour.transactions}</span>
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {hour.successRate}%
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                              ₹{hour.avgValue}
                            </Typography>
                          </Stack>
                        </Stack>
                        <Box sx={{ position: 'relative', height: 28 }}>
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${(hour.transactions / 2000) * 100}%`,
                              background: hour.period === 'morning' ? GRADIENTS.warning : 
                                         hour.period === 'afternoon' ? GRADIENTS.primary : 
                                         hour.period === 'evening' ? GRADIENTS.success :
                                         GRADIENTS.error,
                              borderRadius: RADIUS.xs,
                              transition: 'width 0.5s ease',
                            }}
                          />
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                </ChartCard>

                <Alert severity="success" icon={<Insights />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Peak Performance Hours</AlertTitle>
                  Highest transaction volume and success rates occur between 9 AM - 4 PM. Success rate peaks at 11 AM with 97.2%.
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Cost Analysis Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Payment Gateway Cost Analysis
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Gateway</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Transaction Fee</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Fixed Fee</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Cost</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cost/Transaction</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cost %</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {COST_ANALYSIS.map((gateway, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {gateway.gateway}
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                            {gateway.transactionFee}%
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            ₹{gateway.fixedFee}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                            ₹{(gateway.totalCost / 1000).toFixed(0)}K
                          </TableCell>
                          <TableCell sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                            ₹{gateway.costPerTransaction}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={`${gateway.costAsPercentage}%`}
                              size="small"
                              sx={{ 
                                background: gateway.costAsPercentage <= 1.5 ? COLORS.success.bg : COLORS.warning.bg,
                                color: gateway.costAsPercentage <= 1.5 ? COLORS.success.main : COLORS.warning.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Failure Analysis & Insights */}
        <Grid container spacing={3}>
          {/* Failure Reasons */}
          <Grid item xs={12} md={6}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top Failure Reasons
              </Typography>
              <Stack spacing={2}>
                {FAILURE_REASONS.map((reason, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {reason.reason}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {reason.count.toLocaleString()} failures
                        </Typography>
                      </Box>
                      <Stack alignItems="flex-end">
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                          {reason.percentage}%
                        </Typography>
                        <Chip 
                          label={reason.impact}
                          size="small"
                          sx={{ 
                            background: reason.impact === 'High' ? COLORS.error.bg : reason.impact === 'Medium' ? COLORS.warning.bg : COLORS.info.bg,
                            color: reason.impact === 'High' ? COLORS.error.main : reason.impact === 'Medium' ? COLORS.warning.main : COLORS.info.main,
                            height: 20,
                          }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={reason.percentage}
                      sx={{ 
                        height: 10, 
                        borderRadius: RADIUS.sm,
                        background: COLORS.background.secondary,
                        '& .MuiLinearProgress-bar': { 
                          background: reason.impact === 'High' ? GRADIENTS.error : 
                                    reason.impact === 'Medium' ? GRADIENTS.warning : 
                                    GRADIENTS.success 
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>

          {/* Payment Insights */}
          <Grid item xs={12} md={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Key Payment Insights
              </Typography>
              <Stack spacing={2}>
                {PAYMENT_INSIGHTS.map((insight, i) => (
                  <Alert 
                    key={insight.id}
                    severity={insight.type}
                    icon={insight.type === 'success' ? <CheckCircle /> : insight.type === 'warning' ? <Warning /> : <Info />}
                    sx={{ 
                      background: alpha(
                        insight.type === 'success' ? COLORS.success.main : 
                        insight.type === 'warning' ? COLORS.warning.main : 
                        COLORS.info.main,
                        0.1
                      ),
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <AlertTitle sx={{ fontWeight: 700 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        {insight.title}
                        <Chip 
                          label={insight.metric}
                          size="small"
                          sx={{ 
                            background: insight.type === 'success' ? COLORS.success.main : 
                                       insight.type === 'warning' ? COLORS.warning.main : 
                                       COLORS.info.main,
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      </Stack>
                    </AlertTitle>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      {insight.description}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, fontStyle: 'italic' }}>
                      💡 {insight.recommendation}
                    </Typography>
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

export default PaymentAnalysis;