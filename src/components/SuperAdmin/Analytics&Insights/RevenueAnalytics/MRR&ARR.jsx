/**
 * ============================================================
 * 📈 MRR/ARR ANALYTICS - SUPER ADMIN REVENUE ANALYTICS
 * ============================================================
 * Comprehensive MRR/ARR analytics with:
 * - Monthly Recurring Revenue (MRR) tracking
 * - Annual Recurring Revenue (ARR) tracking
 * - MRR movements (New, Expansion, Contraction, Churn)
 * - MRR waterfall analysis
 * - ARR growth trends
 * - Quick ratio calculation
 * - Net revenue retention
 * - MRR by customer segment
 * - Contract value analysis
 * - Cohort-based MRR
 * - Expansion revenue tracking
 * - Revenue forecasting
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
  Autorenew, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  MonetizationOn, AccountBalanceWallet, Payment, CreditCard,
  TrendingFlat, CompareArrows, EmojiEvents, LocationOn,
  CallMade, CallReceived, Remove, Loop, Update,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, RadialBarChart, RadialBar,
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
const MRR_TREND_DATA = [
  { month: 'Jan', mrr: 178400, arr: 2140800, newMrr: 12400, expansion: 8600, contraction: -3200, churned: -4800 },
  { month: 'Feb', mrr: 195600, arr: 2347200, newMrr: 14200, expansion: 9800, contraction: -3400, churned: -5000 },
  { month: 'Mar', mrr: 212300, arr: 2547600, newMrr: 15100, expansion: 10600, contraction: -3600, churned: -5200 },
  { month: 'Apr', mrr: 229800, arr: 2757600, newMrr: 16200, expansion: 11400, contraction: -3800, churned: -5300 },
  { month: 'May', mrr: 249200, arr: 2990400, newMrr: 17800, expansion: 12600, contraction: -4000, churned: -5600 },
  { month: 'Jun', mrr: 270400, arr: 3244800, newMrr: 19400, expansion: 13800, contraction: -4200, churned: -5800 },
  { month: 'Jul', mrr: 293600, arr: 3523200, newMrr: 21200, expansion: 15000, contraction: -4400, churned: -6000 },
  { month: 'Aug', mrr: 319200, arr: 3830400, newMrr: 23400, expansion: 16400, contraction: -4600, churned: -6200 },
  { month: 'Sep', mrr: 346800, arr: 4161600, newMrr: 25600, expansion: 17800, contraction: -4800, churned: -6400 },
  { month: 'Oct', mrr: 376400, arr: 4516800, newMrr: 28000, expansion: 19400, contraction: -5000, churned: -6600 },
  { month: 'Nov', mrr: 408500, arr: 4902000, newMrr: 30600, expansion: 21200, contraction: -5200, churned: -6800 },
  { month: 'Dec', mrr: 443600, arr: 5323200, newMrr: 33400, expansion: 23200, contraction: -5400, churned: -7000 },
];

const MRR_MOVEMENTS = [
  { type: 'New MRR', value: 33400, percentage: 7.5, color: COLORS.success.main },
  { type: 'Expansion MRR', value: 23200, percentage: 5.2, color: COLORS.info.main },
  { type: 'Contraction MRR', value: -5400, percentage: -1.2, color: COLORS.warning.main },
  { type: 'Churned MRR', value: -7000, percentage: -1.6, color: COLORS.error.main },
  { type: 'Net New MRR', value: 44200, percentage: 10.0, color: COLORS.primary.main },
];

const MRR_WATERFALL_DATA = [
  { category: 'Starting MRR', value: 408500, cumulative: 408500 },
  { category: 'New MRR', value: 33400, cumulative: 441900 },
  { category: 'Expansion', value: 23200, cumulative: 465100 },
  { category: 'Contraction', value: -5400, cumulative: 459700 },
  { category: 'Churn', value: -7000, cumulative: 452700 },
  { category: 'Ending MRR', value: 443600, cumulative: 443600 },
];

const MRR_BY_SEGMENT = [
  { segment: 'Enterprise', mrr: 245600, customers: 234, arpu: 1049, growth: 14.2, retention: 98.5 },
  { segment: 'Professional', mrr: 156800, customers: 1234, arpu: 127, growth: 11.8, retention: 96.3 },
  { segment: 'Standard', mrr: 89600, customers: 3456, arpu: 26, growth: 8.3, retention: 92.7 },
  { segment: 'Basic', mrr: 45200, customers: 5678, arpu: 8, growth: 6.1, retention: 88.4 },
];

const COHORT_MRR = [
  { cohort: 'Jan 2024', month0: 100, month1: 105, month2: 108, month3: 110, month6: 115, month12: null },
  { cohort: 'Feb 2024', month0: 100, month1: 106, month2: 109, month3: 112, month6: 118, month12: null },
  { cohort: 'Mar 2024', month0: 100, month1: 107, month2: 111, month3: 114, month6: null, month12: null },
  { cohort: 'Apr 2024', month0: 100, month1: 108, month2: 112, month3: null, month6: null, month12: null },
  { cohort: 'May 2024', month0: 100, month1: 109, month2: null, month3: null, month6: null, month12: null },
  { cohort: 'Jun 2024', month0: 100, month1: null, month2: null, month3: null, month6: null, month12: null },
];

const CONTRACT_VALUES = [
  { range: '$0-$50', contracts: 5678, mrr: 45200, percentage: 10.2 },
  { range: '$50-$100', contracts: 2890, mrr: 89600, percentage: 20.2 },
  { range: '$100-$500', contracts: 1234, mrr: 156800, percentage: 35.4 },
  { range: '$500-$1000', contracts: 156, mrr: 98400, percentage: 22.2 },
  { range: '$1000+', contracts: 78, mrr: 53600, percentage: 12.1 },
];

const REVENUE_RETENTION_DATA = [
  { month: 'Jan', gross: 98.2, net: 105.3, logo: 94.2 },
  { month: 'Feb', gross: 98.5, net: 106.1, logo: 94.8 },
  { month: 'Mar', gross: 98.3, net: 106.8, logo: 94.5 },
  { month: 'Apr', gross: 98.6, net: 107.2, logo: 95.1 },
  { month: 'May', gross: 98.4, net: 107.8, logo: 94.9 },
  { month: 'Jun', gross: 98.7, net: 108.4, logo: 95.3 },
  { month: 'Jul', gross: 98.5, net: 108.9, logo: 95.2 },
  { month: 'Aug', gross: 98.8, net: 109.5, logo: 95.6 },
  { month: 'Sep', gross: 98.6, net: 110.1, logo: 95.4 },
  { month: 'Oct', gross: 98.9, net: 110.7, logo: 95.8 },
  { month: 'Nov', gross: 98.7, net: 111.3, logo: 95.7 },
  { month: 'Dec', gross: 99.0, net: 111.9, logo: 96.0 },
];

const EXPANSION_OPPORTUNITIES = [
  { company: 'TechCorp Inc', currentMrr: 4200, potential: 8400, probability: 85, expectedMrr: 7140 },
  { company: 'Global Systems', currentMrr: 3800, potential: 7600, probability: 78, expectedMrr: 5928 },
  { company: 'Innovation Labs', currentMrr: 2900, potential: 5800, probability: 92, expectedMrr: 5336 },
  { company: 'Digital Solutions', currentMrr: 2400, potential: 4800, probability: 68, expectedMrr: 3264 },
  { company: 'Cloud Ventures', currentMrr: 1800, potential: 3600, probability: 88, expectedMrr: 3168 },
];

const OVERALL_METRICS = {
  currentMrr: 443600,
  currentArr: 5323200,
  mrrGrowth: 8.6,
  arrGrowth: 8.6,
  netNewMrr: 44200,
  quickRatio: 4.2,
  netRevenueRetention: 111.9,
  grossRevenueRetention: 99.0,
};

// Main Component
const MRRARR = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting MRR/ARR data...', severity: 'info' });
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
                  <Autorenew sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    MRR / ARR Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Monitor recurring revenue and growth metrics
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
                  Current MRR
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.currentMrr / 1000).toFixed(0)}K
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.mrrGrowth}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Current ARR
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.currentArr / 1000000).toFixed(2)}M
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.arrGrowth}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Net New MRR
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.netNewMrr / 1000).toFixed(0)}K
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
                  Quick Ratio
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.quickRatio}x
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Growth efficiency
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Net Revenue Retention
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.netRevenueRetention}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +1.2%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Gross Revenue Retention
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.grossRevenueRetention}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Logo retention: 96%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  MRR Growth Rate
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.mrrGrowth}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Month over month
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  ARR Growth Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.arrGrowth}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Year over year
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            MRR/ARR Trends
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
          {/* MRR/ARR Growth Trend */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                MRR & ARR Growth Trend
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={MRR_TREND_DATA}>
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
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="mrr" 
                    fill={alpha(COLORS.primary.main, 0.2)} 
                    stroke={COLORS.primary.main}
                    strokeWidth={3}
                    name="MRR"
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="arr" 
                    stroke={COLORS.success.main} 
                    strokeWidth={2}
                    name="ARR"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* MRR Movements */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                MRR Movements Breakdown
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RechartsBarChart data={MRR_TREND_DATA}>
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
                  <Bar dataKey="newMrr" stackId="a" fill={COLORS.success.main} name="New MRR" />
                  <Bar dataKey="expansion" stackId="a" fill={COLORS.info.main} name="Expansion MRR" />
                  <Bar dataKey="contraction" stackId="a" fill={COLORS.warning.main} name="Contraction MRR" />
                  <Bar dataKey="churned" stackId="a" fill={COLORS.error.main} name="Churned MRR" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Revenue Retention */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Revenue Retention Metrics
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={REVENUE_RETENTION_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} domain={[80, 120]} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="net" stroke={COLORS.primary.main} strokeWidth={3} name="Net Revenue Retention" />
                  <Line type="monotone" dataKey="gross" stroke={COLORS.success.main} strokeWidth={2} name="Gross Revenue Retention" />
                  <Line type="monotone" dataKey="logo" stroke={COLORS.info.main} strokeWidth={2} name="Logo Retention" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* MRR Movements Summary */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Current Month MRR Movements
          </Typography>
          <Grid container spacing={3}>
            {MRR_MOVEMENTS.map((movement, i) => (
              <Grid item xs={12} md={6} lg={2.4} key={i}>
                <MetricCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
                        {movement.type}
                      </Typography>
                      <Avatar sx={{ width: 40, height: 40, background: alpha(movement.color, 0.2) }}>
                        {movement.value > 0 ? (
                          <CallMade sx={{ color: movement.color }} />
                        ) : movement.value < 0 ? (
                          <CallReceived sx={{ color: movement.color }} />
                        ) : (
                          <Remove sx={{ color: movement.color }} />
                        )}
                      </Avatar>
                    </Stack>
                    <Typography sx={{ 
                      color: movement.color, 
                      fontWeight: 700, 
                      fontSize: '1.5rem',
                    }}>
                      ${Math.abs(movement.value).toLocaleString()}
                    </Typography>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                        {Math.abs(movement.percentage)}% of MRR
                      </Typography>
                      <Chip
                        label={movement.percentage > 0 ? `+${movement.percentage}%` : `${movement.percentage}%`}
                        size="small"
                        sx={{ 
                          background: alpha(movement.color, 0.2), 
                          color: movement.color,
                          fontWeight: 700,
                          fontSize: '0.7rem',
                        }}
                      />
                    </Stack>
                  </Stack>
                </MetricCard>
              </Grid>
            ))}
          </Grid>
        </GlassCard>

        {/* MRR by Segment */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            MRR by Customer Segment
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Segment</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>MRR</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Customers</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ARPU</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Growth Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Retention</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Health</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {MRR_BY_SEGMENT.map((segment, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {segment.segment}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                        ${segment.mrr.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {segment.customers.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        ${segment.arpu}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          +{segment.growth}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ 
                          color: segment.retention >= 95 ? COLORS.success.main : 
                                 segment.retention >= 90 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}>
                          {segment.retention}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={segment.retention}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { 
                                background: segment.retention >= 95 ? COLORS.success.main : 
                                           segment.retention >= 90 ? COLORS.warning.main : COLORS.error.main 
                              },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={segment.retention >= 95 ? 'Excellent' : segment.retention >= 90 ? 'Good' : 'At Risk'}
                        size="small"
                        sx={{
                          background: segment.retention >= 95 ? COLORS.success.bg : 
                                     segment.retention >= 90 ? COLORS.warning.bg : COLORS.error.bg,
                          color: segment.retention >= 95 ? COLORS.success.main : 
                                 segment.retention >= 90 ? COLORS.warning.main : COLORS.error.main,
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

        {/* Cohort MRR Analysis */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Cohort MRR Analysis (Indexed to 100)
          </Typography>
          <Alert severity="info" sx={{ mb: 3, background: alpha(COLORS.info.main, 0.1) }}>
            <AlertTitle>MRR Expansion Insight</AlertTitle>
            Recent cohorts show strong MRR expansion. June 2024 cohort grew to 109% of initial MRR within first month.
          </Alert>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cohort</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 0</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 1</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 2</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 3</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 6</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Month 12</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {COHORT_MRR.map((cohort, i) => (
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
                        label={`${cohort.month0}%`}
                        size="small"
                        sx={{ 
                          background: COLORS.info.bg, 
                          color: COLORS.info.main,
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      {cohort.month1 ? (
                        <Chip
                          label={`${cohort.month1}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.success.main, (cohort.month1 - 100) / 20), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month2 ? (
                        <Chip
                          label={`${cohort.month2}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.success.main, (cohort.month2 - 100) / 20), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month3 ? (
                        <Chip
                          label={`${cohort.month3}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.success.main, (cohort.month3 - 100) / 20), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month6 ? (
                        <Chip
                          label={`${cohort.month6}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.primary.main, (cohort.month6 - 100) / 20), 
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month12 ? (
                        <Chip
                          label={`${cohort.month12}%`}
                          size="small"
                          sx={{ 
                            background: alpha(COLORS.primary.main, (cohort.month12 - 100) / 20), 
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

        {/* Contract Values & Expansion Opportunities */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Contract Value Distribution */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Contract Value Distribution
              </Typography>
              <Stack spacing={2}>
                {CONTRACT_VALUES.map((contract, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {contract.range}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {contract.contracts.toLocaleString()} contracts
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          ${contract.mrr.toLocaleString()}
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={contract.percentage * 2.5}
                      sx={{
                        height: 10,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Expansion Opportunities */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top Expansion Opportunities
              </Typography>
              <Stack spacing={2}>
                {EXPANSION_OPPORTUNITIES.map((opp, i) => (
                  <Box key={i} sx={{ 
                    p: 2, 
                    background: COLORS.background.secondary, 
                    borderRadius: RADIUS.md,
                    border: `1px solid ${COLORS.border.main}`,
                  }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                        {opp.company}
                      </Typography>
                      <Chip
                        label={`${opp.probability}% probability`}
                        size="small"
                        sx={{ 
                          background: opp.probability >= 85 ? COLORS.success.bg : COLORS.warning.bg,
                          color: opp.probability >= 85 ? COLORS.success.main : COLORS.warning.main,
                          fontWeight: 700,
                        }}
                      />
                    </Stack>
                    <Grid container spacing={2} sx={{ mb: 1 }}>
                      <Grid item xs={4}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Current MRR
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                            ${opp.currentMrr.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={4}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Potential
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            ${opp.potential.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={4}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Expected MRR
                          </Typography>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            ${opp.expectedMrr.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                    <LinearProgress
                      variant="determinate"
                      value={(opp.currentMrr / opp.potential) * 100}
                      sx={{
                        height: 6,
                        borderRadius: RADIUS.xs,
                        background: COLORS.background.paper,
                        '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                      }}
                    />
                  </Box>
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

export default MRRARR;