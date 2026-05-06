/**
 * ============================================================
 * 📊 GATEWAY ANALYTICS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive gateway analytics with:
 * - Performance metrics
 * - Transaction volume analysis
 * - Success rate tracking
 * - Response time monitoring
 * - Cost analysis
 * - Gateway comparison
 * - Payment method breakdown
 * - Geographic analytics
 * - Error rate tracking
 * - Historical trends
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButton, ToggleButtonGroup, List, ListItem, ListItemIcon, ListItemText,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment, TrendingUp, TrendingDown, Speed, CheckCircle,
  Cancel, Warning, AttachMoney, CloudDownload, Refresh,
  BarChart, PieChart, Timeline, ShowChart, Insights,
  CompareArrows, Public, Schedule, Error as ErrorIcon,
  MonetizationOn, CreditCard, Payment, AccountBalance,
  LocalOffer, Percent, QueryStats, Analytics,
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
  stripe: 'linear-gradient(135deg, #635bff 0%, #0a2540 100%)',
  razorpay: 'linear-gradient(135deg, #3395ff 0%, #072654 100%)',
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

// Mock Analytics Data
const ANALYTICS_METRICS = {
  totalTransactions: { value: 45678, change: 18.3, trend: 'up' },
  successRate: { value: 97.8, change: 1.2, trend: 'up' },
  totalRevenue: { value: 125600000, change: 24.5, trend: 'up' },
  avgResponseTime: { value: 2.1, change: -15.3, trend: 'down' },
};

const GATEWAY_PERFORMANCE = [
  {
    gateway: 'Stripe',
    logo: '💳',
    transactions: 18450,
    successRate: 98.5,
    failureRate: 1.5,
    avgResponseTime: 1.8,
    revenue: 52340000,
    fees: 1520020,
    volume: 40.4,
    uptime: 99.98,
    gradient: GRADIENTS.stripe,
  },
  {
    gateway: 'Razorpay',
    logo: '⚡',
    transactions: 15680,
    successRate: 97.2,
    failureRate: 2.8,
    avgResponseTime: 2.1,
    revenue: 44230000,
    fees: 884600,
    volume: 34.3,
    uptime: 99.95,
    gradient: GRADIENTS.razorpay,
  },
  {
    gateway: 'Paytm',
    logo: '💰',
    transactions: 8920,
    successRate: 95.8,
    failureRate: 4.2,
    avgResponseTime: 3.2,
    revenue: 21890000,
    fees: 435481,
    volume: 19.5,
    uptime: 99.87,
    gradient: GRADIENTS.warning,
  },
  {
    gateway: 'PayPal',
    logo: '🅿️',
    transactions: 2628,
    successRate: 98.8,
    failureRate: 1.2,
    avgResponseTime: 2.5,
    revenue: 7140000,
    fees: 314160,
    volume: 5.8,
    uptime: 99.99,
    gradient: GRADIENTS.primary,
  },
];

const TRANSACTION_VOLUME_TREND = [
  { month: 'Jun', stripe: 14200, razorpay: 12100, paytm: 6800, paypal: 1900 },
  { month: 'Jul', stripe: 15800, razorpay: 13200, paytm: 7200, paypal: 2100 },
  { month: 'Aug', stripe: 16500, razorpay: 13800, paytm: 7800, paypal: 2200 },
  { month: 'Sep', stripe: 17200, razorpay: 14500, paytm: 8100, paypal: 2400 },
  { month: 'Oct', stripe: 17800, razorpay: 15100, paytm: 8500, paypal: 2500 },
  { month: 'Nov', stripe: 18100, razorpay: 15400, paytm: 8800, paypal: 2600 },
  { month: 'Dec', stripe: 18450, razorpay: 15680, paytm: 8920, paypal: 2628 },
];

const SUCCESS_RATE_TREND = [
  { month: 'Jun', stripe: 97.8, razorpay: 96.5, paytm: 94.2, paypal: 98.1 },
  { month: 'Jul', stripe: 98.1, razorpay: 96.7, paytm: 94.5, paypal: 98.3 },
  { month: 'Aug', stripe: 98.2, razorpay: 96.8, paytm: 94.8, paypal: 98.5 },
  { month: 'Sep', stripe: 98.3, razorpay: 96.9, paytm: 95.1, paypal: 98.6 },
  { month: 'Oct', stripe: 98.4, razorpay: 97.0, paytm: 95.4, paypal: 98.7 },
  { month: 'Nov', stripe: 98.4, razorpay: 97.1, paytm: 95.6, paypal: 98.7 },
  { month: 'Dec', stripe: 98.5, razorpay: 97.2, paytm: 95.8, paypal: 98.8 },
];

const PAYMENT_METHOD_DISTRIBUTION = [
  { method: 'Credit Card', percentage: 42.5, transactions: 19413, revenue: 54456000 },
  { method: 'UPI', percentage: 28.3, transactions: 12917, revenue: 28345000 },
  { method: 'Debit Card', percentage: 15.7, transactions: 7171, revenue: 19238000 },
  { method: 'Net Banking', percentage: 8.2, transactions: 3745, revenue: 11876000 },
  { method: 'Wallet', percentage: 3.8, transactions: 1736, revenue: 6234000 },
  { method: 'Others', percentage: 1.5, transactions: 685, revenue: 2451000 },
];

const GEOGRAPHIC_DISTRIBUTION = [
  { region: 'Mumbai', transactions: 12450, percentage: 27.3, revenue: 35420000 },
  { region: 'Delhi', transactions: 9180, percentage: 20.1, revenue: 28760000 },
  { region: 'Bangalore', transactions: 8560, percentage: 18.7, revenue: 26340000 },
  { region: 'Hyderabad', transactions: 5240, percentage: 11.5, revenue: 15890000 },
  { region: 'Chennai', transactions: 4120, percentage: 9.0, revenue: 12780000 },
  { region: 'Others', transactions: 6128, percentage: 13.4, revenue: 18410000 },
];

const ERROR_ANALYSIS = [
  { errorType: 'Card Declined', count: 456, percentage: 45.6, gateway: 'All Gateways' },
  { errorType: 'Insufficient Funds', count: 234, percentage: 23.4, gateway: 'All Gateways' },
  { errorType: 'Network Timeout', count: 128, percentage: 12.8, gateway: 'Paytm' },
  { errorType: 'Invalid Card', count: 89, percentage: 8.9, gateway: 'Stripe' },
  { errorType: '3D Secure Failed', count: 56, percentage: 5.6, gateway: 'Razorpay' },
  { errorType: 'Others', count: 37, percentage: 3.7, gateway: 'All Gateways' },
];

const RESPONSE_TIME_DATA = [
  { hour: '00:00', stripe: 1.7, razorpay: 2.0, paytm: 3.0, paypal: 2.3 },
  { hour: '04:00', stripe: 1.6, razorpay: 1.9, paytm: 2.9, paypal: 2.2 },
  { hour: '08:00', stripe: 1.8, razorpay: 2.1, paytm: 3.2, paypal: 2.4 },
  { hour: '12:00', stripe: 1.9, razorpay: 2.2, paytm: 3.4, paypal: 2.6 },
  { hour: '16:00', stripe: 1.8, razorpay: 2.1, paytm: 3.3, paypal: 2.5 },
  { hour: '20:00', stripe: 1.7, razorpay: 2.0, paytm: 3.1, paypal: 2.4 },
];

const COST_ANALYSIS = [
  { gateway: 'Stripe', totalFees: 1520020, avgFeePerTransaction: 82.4, feePercentage: 2.9 },
  { gateway: 'Razorpay', totalFees: 884600, avgFeePerTransaction: 56.4, feePercentage: 2.0 },
  { gateway: 'Paytm', totalFees: 435481, avgFeePerTransaction: 48.8, feePercentage: 1.99 },
  { gateway: 'PayPal', totalFees: 314160, avgFeePerTransaction: 119.5, feePercentage: 4.4 },
];

// Main Component
const GatewayAnalytics = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('7d');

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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Analytics sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Gateway Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Analyze payment gateway performance and trends
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <ToggleButtonGroup
                  value={timeRange}
                  exclusive
                  onChange={(e, v) => v && setTimeRange(v)}
                  size="small"
                  sx={{
                    '& .MuiToggleButton-root': {
                      color: COLORS.text.tertiary,
                      borderColor: COLORS.border.main,
                      '&.Mui-selected': {
                        background: COLORS.primary.main,
                        color: '#fff',
                      },
                    },
                  }}
                >
                  <ToggleButton value="24h">24h</ToggleButton>
                  <ToggleButton value="7d">7d</ToggleButton>
                  <ToggleButton value="30d">30d</ToggleButton>
                  <ToggleButton value="90d">90d</ToggleButton>
                </ToggleButtonGroup>
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total Transactions', 
              data: ANALYTICS_METRICS.totalTransactions, 
              icon: <BarChart />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Success Rate', 
              data: ANALYTICS_METRICS.successRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              suffix: '%',
            },
            { 
              label: 'Total Revenue', 
              data: ANALYTICS_METRICS.totalRevenue, 
              icon: <MonetizationOn />, 
              color: COLORS.warning.main,
              format: 'currency',
            },
            { 
              label: 'Avg Response Time', 
              data: ANALYTICS_METRICS.avgResponseTime, 
              icon: <Speed />, 
              color: COLORS.info.main,
              suffix: 's',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <Chip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                    size="small"
                    sx={{ 
                      background: metric.data.trend === 'up' ? COLORS.success.bg : COLORS.error.bg,
                      color: metric.data.trend === 'up' ? COLORS.success.main : COLORS.error.main,
                      fontWeight: 700,
                    }}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'currency' ? `₹${(metric.data.value / 10000000).toFixed(1)}Cr` :
                   metric.format === 'number' ? metric.data.value.toLocaleString() :
                   `${metric.data.value}${metric.suffix || ''}`}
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
            <Tab label="Performance Overview" />
            <Tab label="Transaction Analysis" />
            <Tab label="Cost Analysis" />
            <Tab label="Error Tracking" />
          </Tabs>

          {/* Performance Overview Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Gateway Performance Cards */}
                <Grid item xs={12}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Gateway Performance Comparison
                  </Typography>
                  <Grid container spacing={2}>
                    {GATEWAY_PERFORMANCE.map((gateway, i) => (
                      <Grid item xs={12} md={6} key={i}>
                        <ChartCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                          <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
                            <Avatar sx={{ width: 48, height: 48, fontSize: '1.5rem', background: alpha(COLORS.primary.main, 0.15) }}>
                              {gateway.logo}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {gateway.gateway}
                                </Typography>
                                <Chip 
                                  label={`${gateway.volume}% volume`}
                                  size="small"
                                  sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
                                />
                              </Stack>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {gateway.transactions.toLocaleString()} transactions
                              </Typography>
                            </Box>
                          </Stack>

                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center', p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm }}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Success Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.2rem' }}>
                                  {gateway.successRate}%
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center', p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm }}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Response Time
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.2rem' }}>
                                  {gateway.avgResponseTime}s
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center', p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm }}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Revenue
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.2rem' }}>
                                  ₹{(gateway.revenue / 10000000).toFixed(1)}Cr
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={6}>
                              <Box sx={{ textAlign: 'center', p: 1.5, background: COLORS.background.secondary, borderRadius: RADIUS.sm }}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Uptime
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.2rem' }}>
                                  {gateway.uptime}%
                                </Typography>
                              </Box>
                            </Grid>
                          </Grid>
                        </ChartCard>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>

                {/* Transaction Volume Trend */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Transaction Volume Trend (Last 7 Months)
                    </Typography>
                    <Stack spacing={2}>
                      {TRANSACTION_VOLUME_TREND.map((data, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {data.month}
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {(data.stripe + data.razorpay + data.paytm + data.paypal).toLocaleString()}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.5}>
                            <Box
                              sx={{
                                flex: data.stripe,
                                height: 24,
                                background: GRADIENTS.stripe,
                                borderRadius: i === 0 ? `${RADIUS.sm}px 0 0 ${RADIUS.sm}px` : 0,
                                position: 'relative',
                              }}
                            >
                              <Tooltip title={`Stripe: ${data.stripe.toLocaleString()}`}>
                                <Box sx={{ width: '100%', height: '100%' }} />
                              </Tooltip>
                            </Box>
                            <Box
                              sx={{
                                flex: data.razorpay,
                                height: 24,
                                background: GRADIENTS.razorpay,
                              }}
                            >
                              <Tooltip title={`Razorpay: ${data.razorpay.toLocaleString()}`}>
                                <Box sx={{ width: '100%', height: '100%' }} />
                              </Tooltip>
                            </Box>
                            <Box
                              sx={{
                                flex: data.paytm,
                                height: 24,
                                background: GRADIENTS.warning,
                              }}
                            >
                              <Tooltip title={`Paytm: ${data.paytm.toLocaleString()}`}>
                                <Box sx={{ width: '100%', height: '100%' }} />
                              </Tooltip>
                            </Box>
                            <Box
                              sx={{
                                flex: data.paypal,
                                height: 24,
                                background: GRADIENTS.primary,
                                borderRadius: i === TRANSACTION_VOLUME_TREND.length - 1 ? `0 ${RADIUS.sm}px ${RADIUS.sm}px 0` : 0,
                              }}
                            >
                              <Tooltip title={`PayPal: ${data.paypal.toLocaleString()}`}>
                                <Box sx={{ width: '100%', height: '100%' }} />
                              </Tooltip>
                            </Box>
                          </Stack>
                        </Box>
                      ))}
                    </Stack>
                    <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                      {[
                        { label: 'Stripe', color: GRADIENTS.stripe },
                        { label: 'Razorpay', color: GRADIENTS.razorpay },
                        { label: 'Paytm', color: GRADIENTS.warning },
                        { label: 'PayPal', color: GRADIENTS.primary },
                      ].map((legend, i) => (
                        <Stack key={i} direction="row" spacing={1} alignItems="center">
                          <Box sx={{ width: 16, height: 16, borderRadius: RADIUS.xs, background: legend.color }} />
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {legend.label}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Success Rate Trend */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Success Rate Trend (%)
                    </Typography>
                    <Stack spacing={2}>
                      {SUCCESS_RATE_TREND.map((data, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {data.month}
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                              {((data.stripe + data.razorpay + data.paytm + data.paypal) / 4).toFixed(1)}%
                            </Typography>
                          </Stack>
                          <Grid container spacing={1}>
                            {[
                              { label: 'Stripe', value: data.stripe },
                              { label: 'Razorpay', value: data.razorpay },
                              { label: 'Paytm', value: data.paytm },
                              { label: 'PayPal', value: data.paypal },
                            ].map((gateway, idx) => (
                              <Grid item xs={3} key={idx}>
                                <Box>
                                  <LinearProgress
                                    variant="determinate"
                                    value={gateway.value}
                                    sx={{
                                      height: 8,
                                      borderRadius: RADIUS.xs,
                                      background: COLORS.background.secondary,
                                      '& .MuiLinearProgress-bar': {
                                        background: gateway.value >= 98 ? COLORS.success.main :
                                                   gateway.value >= 96 ? COLORS.warning.main : COLORS.error.main,
                                      },
                                    }}
                                  />
                                  <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.7rem', mt: 0.5 }}>
                                    {gateway.value}%
                                  </Typography>
                                </Box>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Transaction Analysis Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Payment Method Distribution */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Payment Method Distribution
                    </Typography>
                    <Stack spacing={2}>
                      {PAYMENT_METHOD_DISTRIBUTION.map((method, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                              {method.method}
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {method.percentage}%
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                ({method.transactions.toLocaleString()})
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={method.percentage * 2}
                            sx={{
                              height: 12,
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': {
                                background: GRADIENTS.primary,
                              },
                            }}
                          />
                          <Typography sx={{ color: COLORS.warning.main, fontSize: '0.75rem', mt: 0.5 }}>
                            ₹{(method.revenue / 10000000).toFixed(2)}Cr
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Geographic Distribution */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Geographic Distribution
                    </Typography>
                    <Stack spacing={2}>
                      {GEOGRAPHIC_DISTRIBUTION.map((region, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                              {region.region}
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                {region.percentage}%
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                                ({region.transactions.toLocaleString()})
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={region.percentage * 3}
                            sx={{
                              height: 12,
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': {
                                background: GRADIENTS.success,
                              },
                            }}
                          />
                          <Typography sx={{ color: COLORS.warning.main, fontSize: '0.75rem', mt: 0.5 }}>
                            ₹{(region.revenue / 10000000).toFixed(2)}Cr
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Response Time Analysis */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Response Time Analysis (24 Hours)
                    </Typography>
                    <Stack spacing={2}>
                      {RESPONSE_TIME_DATA.map((data, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {data.hour}
                            </Typography>
                            <Typography sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                              {((data.stripe + data.razorpay + data.paytm + data.paypal) / 4).toFixed(2)}s avg
                            </Typography>
                          </Stack>
                          <Grid container spacing={1}>
                            {[
                              { label: 'Stripe', value: data.stripe, max: 5 },
                              { label: 'Razorpay', value: data.razorpay, max: 5 },
                              { label: 'Paytm', value: data.paytm, max: 5 },
                              { label: 'PayPal', value: data.paypal, max: 5 },
                            ].map((gateway, idx) => (
                              <Grid item xs={3} key={idx}>
                                <Box>
                                  <LinearProgress
                                    variant="determinate"
                                    value={(gateway.value / gateway.max) * 100}
                                    sx={{
                                      height: 8,
                                      borderRadius: RADIUS.xs,
                                      background: COLORS.background.secondary,
                                      '& .MuiLinearProgress-bar': {
                                        background: gateway.value <= 2 ? COLORS.success.main :
                                                   gateway.value <= 3 ? COLORS.warning.main : COLORS.error.main,
                                      },
                                    }}
                                  />
                                  <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.7rem', mt: 0.5 }}>
                                    {gateway.value}s
                                  </Typography>
                                </Box>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Cost Analysis Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Cost Breakdown Table */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Cost Analysis by Gateway
                    </Typography>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow sx={{ background: COLORS.background.secondary }}>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Gateway</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Fees</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Fee/Transaction</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Fee Percentage</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Revenue Share</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {COST_ANALYSIS.map((cost, i) => {
                            const gateway = GATEWAY_PERFORMANCE.find(g => g.gateway === cost.gateway);
                            return (
                              <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                                <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                                  {cost.gateway}
                                </TableCell>
                                <TableCell sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  ₹{(cost.totalFees / 100000).toFixed(2)}L
                                </TableCell>
                                <TableCell sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                  ₹{cost.avgFeePerTransaction.toFixed(2)}
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={`${cost.feePercentage}%`}
                                    size="small"
                                    sx={{
                                      background: cost.feePercentage <= 2 ? COLORS.success.bg :
                                                 cost.feePercentage <= 3 ? COLORS.warning.bg : COLORS.error.bg,
                                      color: cost.feePercentage <= 2 ? COLORS.success.main :
                                             cost.feePercentage <= 3 ? COLORS.warning.main : COLORS.error.main,
                                      fontWeight: 700,
                                    }}
                                  />
                                </TableCell>
                                <TableCell>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <Box sx={{ flex: 1, maxWidth: 100 }}>
                                      <LinearProgress
                                        variant="determinate"
                                        value={(cost.totalFees / 3154261) * 100}
                                        sx={{
                                          height: 8,
                                          borderRadius: RADIUS.xs,
                                          background: COLORS.background.secondary,
                                          '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                                        }}
                                      />
                                    </Box>
                                    <Typography sx={{ color: COLORS.primary.main, fontWeight: 600, fontSize: '0.875rem' }}>
                                      {((cost.totalFees / 3154261) * 100).toFixed(1)}%
                                    </Typography>
                                  </Stack>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </ChartCard>
                </Grid>

                {/* Cost Optimization Insights */}
                <Grid item xs={12}>
                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                    <AlertTitle>Cost Optimization Opportunities</AlertTitle>
                    <List dense>
                      <ListItem>
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          • Consider routing more UPI transactions through Razorpay (2% fees) instead of Stripe (2.9% fees)
                        </Typography>
                      </ListItem>
                      <ListItem>
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          • Paytm offers the lowest domestic transaction fees at 1.99%
                        </Typography>
                      </ListItem>
                      <ListItem>
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          • PayPal's high per-transaction fees (₹119.5 avg) suggest using for international only
                        </Typography>
                      </ListItem>
                    </List>
                  </Alert>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Error Tracking Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Error Analysis */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Error Type Distribution
                    </Typography>
                    <Stack spacing={2.5}>
                      {ERROR_ANALYSIS.map((error, i) => (
                        <Paper
                          key={i}
                          sx={{
                            p: 2.5,
                            background: COLORS.background.secondary,
                            border: `1px solid ${COLORS.border.main}`,
                            borderRadius: RADIUS.md,
                          }}
                        >
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar
                                sx={{
                                  width: 40,
                                  height: 40,
                                  background: alpha(COLORS.error.main, 0.15),
                                  color: COLORS.error.main,
                                  fontWeight: 700,
                                }}
                              >
                                {error.count}
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {error.errorType}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {error.gateway}
                                </Typography>
                              </Box>
                            </Stack>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.2rem' }}>
                              {error.percentage}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={error.percentage * 2}
                            sx={{
                              height: 10,
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': {
                                background: GRADIENTS.error,
                              },
                            }}
                          />
                        </Paper>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Error Rate by Gateway */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Failure Rate by Gateway
                    </Typography>
                    <Grid container spacing={2}>
                      {GATEWAY_PERFORMANCE.map((gateway, i) => (
                        <Grid item xs={6} md={3} key={i}>
                          <Paper
                            sx={{
                              p: 2,
                              textAlign: 'center',
                              background: COLORS.background.secondary,
                              border: `1px solid ${COLORS.border.main}`,
                              borderRadius: RADIUS.md,
                            }}
                          >
                            <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                              {gateway.gateway}
                            </Typography>
                            <Typography
                              sx={{
                                color: gateway.failureRate <= 2 ? COLORS.success.main :
                                       gateway.failureRate <= 4 ? COLORS.warning.main : COLORS.error.main,
                                fontWeight: 700,
                                fontSize: '2rem',
                              }}
                            >
                              {gateway.failureRate}%
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Failure Rate
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </ChartCard>
                </Grid>

                {/* Recommendations */}
                <Grid item xs={12}>
                  <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                    <AlertTitle>Action Items</AlertTitle>
                    <List dense>
                      <ListItem>
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          • Paytm showing higher network timeout errors - consider implementing retry logic
                        </Typography>
                      </ListItem>
                      <ListItem>
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          • Card declined errors account for 45.6% of failures - improve pre-transaction validation
                        </Typography>
                      </ListItem>
                      <ListItem>
                        <Typography sx={{ color: COLORS.text.tertiary }}>
                          • Set up automated alerts for when any gateway exceeds 5% failure rate
                        </Typography>
                      </ListItem>
                    </List>
                  </Alert>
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

export default GatewayAnalytics;