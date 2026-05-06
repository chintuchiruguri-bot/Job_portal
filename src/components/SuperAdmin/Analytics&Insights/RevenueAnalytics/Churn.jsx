/**
 * ============================================================
 * ⚠️ CHURN ANALYSIS - SUPER ADMIN REVENUE ANALYTICS
 * ============================================================
 * Comprehensive churn analytics with:
 * - Churn rate tracking (customer & revenue)
 * - Churn trends and patterns
 * - Churn reasons analysis
 * - At-risk customer identification
 * - Voluntary vs involuntary churn
 * - Churn by segment/cohort
 * - Customer health scores
 * - Win-back opportunities
 * - Churn prediction models
 * - Early warning indicators
 * - Retention strategy effectiveness
 * - Churn prevention ROI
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
  PersonOff, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  MonetizationOn, AccountBalanceWallet, Payment, CreditCard,
  TrendingFlat, CompareArrows, ExitToApp, Block, HealthAndSafety,
  ReportProblem, Notifications, NotificationsActive,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, ScatterChart, Scatter, FunnelChart, Funnel,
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
    background: 'radial-gradient(circle, rgba(239,68,68,0.15) 0%, transparent 70%)',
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
const CHURN_TREND_DATA = [
  { month: 'Jan', customerChurn: 10.8, revenueChurn: 8.2, voluntary: 8.3, involuntary: 2.5, churned: 892, prevented: 234 },
  { month: 'Feb', customerChurn: 9.9, revenueChurn: 7.5, voluntary: 7.6, involuntary: 2.3, churned: 945, prevented: 267 },
  { month: 'Mar', customerChurn: 8.2, revenueChurn: 6.4, voluntary: 6.2, involuntary: 2.0, churned: 834, prevented: 312 },
  { month: 'Apr', customerChurn: 6.4, revenueChurn: 5.1, voluntary: 4.8, involuntary: 1.6, churned: 723, prevented: 389 },
  { month: 'May', customerChurn: 5.4, revenueChurn: 4.3, voluntary: 4.0, involuntary: 1.4, churned: 678, prevented: 445 },
  { month: 'Jun', customerChurn: 4.5, revenueChurn: 3.6, voluntary: 3.3, involuntary: 1.2, churned: 612, prevented: 501 },
  { month: 'Jul', customerChurn: 4.2, revenueChurn: 3.4, voluntary: 3.0, involuntary: 1.2, churned: 589, prevented: 534 },
  { month: 'Aug', customerChurn: 3.9, revenueChurn: 3.1, voluntary: 2.8, involuntary: 1.1, churned: 567, prevented: 578 },
  { month: 'Sep', customerChurn: 3.6, revenueChurn: 2.9, voluntary: 2.5, involuntary: 1.1, churned: 534, prevented: 612 },
  { month: 'Oct', customerChurn: 3.4, revenueChurn: 2.7, voluntary: 2.3, involuntary: 1.1, churned: 512, prevented: 645 },
  { month: 'Nov', customerChurn: 3.2, revenueChurn: 2.5, voluntary: 2.1, involuntary: 1.1, churned: 489, prevented: 678 },
  { month: 'Dec', customerChurn: 3.0, revenueChurn: 2.4, voluntary: 1.9, involuntary: 1.1, churned: 467, prevented: 712 },
];

const CHURN_REASONS = [
  { reason: 'Price Too High', count: 1456, percentage: 31.2, preventable: true, avgRevenue: 42, color: COLORS.error.main },
  { reason: 'Poor Product Fit', count: 892, percentage: 19.1, preventable: false, avgRevenue: 38, color: COLORS.warning.main },
  { reason: 'Lack of Features', count: 734, percentage: 15.7, preventable: true, avgRevenue: 45, color: COLORS.info.main },
  { reason: 'Poor Support', count: 623, percentage: 13.4, preventable: true, avgRevenue: 39, color: COLORS.error.main },
  { reason: 'Technical Issues', count: 445, percentage: 9.5, preventable: true, avgRevenue: 41, color: COLORS.warning.main },
  { reason: 'Found Alternative', count: 312, percentage: 6.7, preventable: false, avgRevenue: 43, color: COLORS.info.main },
  { reason: 'Business Closed', count: 156, percentage: 3.3, preventable: false, avgRevenue: 36, color: COLORS.text.tertiary },
  { reason: 'Other', count: 52, percentage: 1.1, preventable: false, avgRevenue: 35, color: COLORS.text.tertiary },
];

const CHURN_BY_SEGMENT = [
  { segment: 'Enterprise', churnRate: 2.1, churned: 34, mrr: 8234, avgLifetime: 48, preventionRate: 78.4 },
  { segment: 'Professional', churnRate: 2.8, churned: 123, mrr: 15678, avgLifetime: 36, preventionRate: 72.3 },
  { segment: 'Standard', churnRate: 4.2, churned: 234, mrr: 6084, avgLifetime: 24, preventionRate: 65.7 },
  { segment: 'Basic', churnRate: 5.6, churned: 345, mrr: 2760, avgLifetime: 18, preventionRate: 58.2 },
];

const AT_RISK_CUSTOMERS = [
  { 
    company: 'TechCorp Inc', 
    riskScore: 92, 
    mrr: 4200, 
    reasons: ['Low Usage', 'Support Tickets'], 
    lastActivity: '15 days ago',
    probability: 87,
  },
  { 
    company: 'Global Systems', 
    riskScore: 88, 
    mrr: 3800, 
    reasons: ['Payment Issues', 'Declining Usage'], 
    lastActivity: '12 days ago',
    probability: 82,
  },
  { 
    company: 'Innovation Labs', 
    riskScore: 85, 
    mrr: 2900, 
    reasons: ['Feature Requests Unmet', 'Low Engagement'], 
    lastActivity: '8 days ago',
    probability: 78,
  },
  { 
    company: 'Digital Solutions', 
    riskScore: 81, 
    mrr: 2400, 
    reasons: ['Support Dissatisfaction', 'Contract Ending'], 
    lastActivity: '6 days ago',
    probability: 75,
  },
  { 
    company: 'Cloud Ventures', 
    riskScore: 78, 
    mrr: 1800, 
    reasons: ['Budget Constraints', 'Low ROI'], 
    lastActivity: '4 days ago',
    probability: 71,
  },
];

const HEALTH_SCORE_DISTRIBUTION = [
  { score: 'Excellent (80-100)', customers: 2345, percentage: 29.3, churnRisk: 2.1, color: COLORS.success.main },
  { score: 'Good (60-79)', customers: 3456, percentage: 43.2, churnRisk: 5.4, color: COLORS.info.main },
  { score: 'Fair (40-59)', customers: 1456, percentage: 18.2, churnRisk: 15.7, color: COLORS.warning.main },
  { score: 'Poor (20-39)', customers: 567, percentage: 7.1, churnRisk: 45.2, color: COLORS.error.main },
  { score: 'Critical (0-19)', customers: 176, percentage: 2.2, churnRisk: 78.6, color: COLORS.error.dark },
];

const COHORT_CHURN = [
  { cohort: 'Jan 2024', month1: 8.2, month3: 15.4, month6: 22.3, month12: 32.1 },
  { cohort: 'Feb 2024', month1: 7.8, month3: 14.9, month6: 21.5, month12: 31.2 },
  { cohort: 'Mar 2024', month1: 7.4, month3: 14.2, month6: 20.8, month12: null },
  { cohort: 'Apr 2024', month1: 7.0, month3: 13.6, month6: null, month12: null },
  { cohort: 'May 2024', month1: 6.8, month3: 13.1, month6: null, month12: null },
  { cohort: 'Jun 2024', month1: 6.5, month3: null, month6: null, month12: null },
];

const WIN_BACK_PERFORMANCE = [
  { campaign: 'Personalized Offers', sent: 1234, contacted: 892, won: 234, rate: 19.0, revenue: 9828 },
  { campaign: 'Feature Announcements', sent: 1456, contacted: 1023, won: 189, rate: 13.0, revenue: 7938 },
  { campaign: 'Pricing Adjustments', sent: 892, contacted: 645, won: 156, rate: 17.5, revenue: 6552 },
  { campaign: 'Executive Outreach', sent: 567, contacted: 478, won: 134, rate: 23.6, revenue: 5628 },
  { campaign: 'Support Recovery', sent: 734, contacted: 523, won: 98, rate: 13.4, revenue: 4116 },
];

const EARLY_WARNING_INDICATORS = [
  { indicator: 'Usage Decline >40%', affected: 234, accuracy: 85.2, avgDays: 45 },
  { indicator: 'No Login 30+ Days', affected: 189, accuracy: 78.6, avgDays: 60 },
  { indicator: 'Support Tickets Spike', affected: 156, accuracy: 72.4, avgDays: 30 },
  { indicator: 'Feature Adoption <20%', affected: 145, accuracy: 68.9, avgDays: 90 },
  { indicator: 'Payment Failures', affected: 98, accuracy: 92.1, avgDays: 15 },
  { indicator: 'Contract Non-Renewal Notice', affected: 67, accuracy: 95.4, avgDays: 90 },
];

const PREVENTION_STRATEGIES = [
  { strategy: 'Proactive Support Outreach', prevented: 234, cost: 28000, savings: 98280, roi: 351 },
  { strategy: 'Usage Coaching Program', prevented: 189, cost: 32000, savings: 79380, roi: 248 },
  { strategy: 'Feature Adoption Training', prevented: 156, cost: 24000, savings: 65520, roi: 273 },
  { strategy: 'Executive Business Reviews', prevented: 134, cost: 45000, savings: 56280, roi: 125 },
  { strategy: 'Custom Integration Support', prevented: 98, cost: 38000, savings: 41160, roi: 108 },
];

const OVERALL_METRICS = {
  customerChurnRate: 3.0,
  revenueChurnRate: 2.4,
  voluntaryChurn: 1.9,
  involuntaryChurn: 1.1,
  monthlyChurned: 467,
  churnedMrr: 18680,
  atRiskCustomers: 342,
  preventionRate: 68.4,
};

// Main Component
const ChurnAnalysis = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting churn data...', severity: 'info' });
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.error }}>
                  <PersonOff sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Churn Analysis
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Monitor and reduce customer churn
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
                  Customer Churn Rate
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.customerChurnRate}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingDown sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    -0.4%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Revenue Churn Rate
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.revenueChurnRate}%
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingDown sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    -0.3%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Monthly Churned
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.monthlyChurned}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Customers
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Churned MRR
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.churnedMrr / 1000).toFixed(1)}K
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
                  Voluntary Churn
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.voluntaryChurn}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Preventable
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Involuntary Churn
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.involuntaryChurn}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Payment issues
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  At-Risk Customers
                </Typography>
                <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.atRiskCustomers}
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  High risk score
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Prevention Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.preventionRate}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Successfully saved
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Churn Trends & Analysis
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
          {/* Churn Trends */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Customer & Revenue Churn Trends
              </Typography>
              <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Churn Reduction Success</AlertTitle>
                Churn rate decreased from 10.8% to 3.0% over the past 12 months - a 72% improvement!
              </Alert>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={CHURN_TREND_DATA}>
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
                    dataKey="customerChurn" 
                    fill={alpha(COLORS.error.main, 0.2)} 
                    stroke={COLORS.error.main}
                    strokeWidth={3}
                    name="Customer Churn %"
                  />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="revenueChurn" 
                    stroke={COLORS.warning.main} 
                    strokeWidth={2}
                    name="Revenue Churn %"
                  />
                  <Bar yAxisId="right" dataKey="prevented" fill={COLORS.success.main} name="Prevented Churn" />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Voluntary vs Involuntary */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Voluntary vs Involuntary Churn
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={CHURN_TREND_DATA}>
                  <defs>
                    <linearGradient id="colorVoluntary" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.error.main} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={COLORS.error.main} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInvoluntary" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.warning.main} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={COLORS.warning.main} stopOpacity={0}/>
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
                    dataKey="voluntary" 
                    stroke={COLORS.error.main} 
                    fillOpacity={1} 
                    fill="url(#colorVoluntary)"
                    strokeWidth={2}
                    name="Voluntary Churn %"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="involuntary" 
                    stroke={COLORS.warning.main} 
                    fillOpacity={1} 
                    fill="url(#colorInvoluntary)"
                    strokeWidth={2}
                    name="Involuntary Churn %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Health Score Distribution */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Customer Health Score Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={HEALTH_SCORE_DISTRIBUTION}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="score" stroke={COLORS.text.tertiary} angle={-15} textAnchor="end" height={80} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Bar dataKey="customers" fill={COLORS.info.main} name="Customers" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Churn Reasons */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Top Churn Reasons
          </Typography>
          <Stack spacing={2}>
            {CHURN_REASONS.map((reason, i) => (
              <Box key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                      {reason.reason}
                    </Typography>
                    {reason.preventable && (
                      <Chip
                        label="Preventable"
                        size="small"
                        sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontWeight: 700 }}
                      />
                    )}
                  </Stack>
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Typography sx={{ color: COLORS.text.tertiary }}>
                      {reason.count} customers
                    </Typography>
                    <Typography sx={{ color: reason.color, fontWeight: 700 }}>
                      {reason.percentage}%
                    </Typography>
                    <Typography sx={{ color: COLORS.text.tertiary }}>
                      Avg: ${reason.avgRevenue}
                    </Typography>
                  </Stack>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={reason.percentage * 2.5}
                  sx={{
                    height: 10,
                    borderRadius: RADIUS.xs,
                    background: COLORS.background.paper,
                    '& .MuiLinearProgress-bar': { background: reason.color },
                  }}
                />
              </Box>
            ))}
          </Stack>
        </GlassCard>

        {/* Churn by Segment */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Churn Analysis by Customer Segment
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Segment</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Churn Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Churned Customers</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Lost MRR</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Lifetime</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Prevention Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Health</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {CHURN_BY_SEGMENT.map((segment, i) => (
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
                      <Typography sx={{ 
                        color: segment.churnRate <= 3 ? COLORS.success.main : 
                               segment.churnRate <= 4 ? COLORS.warning.main : COLORS.error.main,
                        fontWeight: 700,
                      }}>
                        {segment.churnRate}%
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {segment.churned}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                        ${segment.mrr.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {segment.avgLifetime} months
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {segment.preventionRate}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={segment.preventionRate}
                            sx={{
                              height: 6,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.paper,
                              '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                            }}
                          />
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={segment.churnRate <= 3 ? 'Low Risk' : segment.churnRate <= 4 ? 'Medium' : 'High Risk'}
                        size="small"
                        sx={{
                          background: segment.churnRate <= 3 ? COLORS.success.bg : 
                                     segment.churnRate <= 4 ? COLORS.warning.bg : COLORS.error.bg,
                          color: segment.churnRate <= 3 ? COLORS.success.main : 
                                 segment.churnRate <= 4 ? COLORS.warning.main : COLORS.error.main,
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

        {/* At-Risk Customers */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            High-Risk Customers Requiring Attention
          </Typography>
          <Alert severity="error" sx={{ mb: 3, background: alpha(COLORS.error.main, 0.1) }}>
            <AlertTitle>Immediate Action Required</AlertTitle>
            5 high-value customers at critical risk of churning. Combined MRR: ${(AT_RISK_CUSTOMERS.reduce((sum, c) => sum + c.mrr, 0)).toLocaleString()}
          </Alert>
          <Stack spacing={2}>
            {AT_RISK_CUSTOMERS.map((customer, i) => (
              <Box 
                key={i}
                sx={{ 
                  p: 2, 
                  background: COLORS.background.secondary, 
                  borderRadius: RADIUS.md,
                  border: `2px solid ${COLORS.error.main}`,
                  animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                }}
              >
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={3}>
                    <Stack spacing={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: GRADIENTS.error }}>
                          <Warning sx={{ fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {customer.company}
                        </Typography>
                      </Stack>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        Last active: {customer.lastActivity}
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={6} md={2}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                        Risk Score
                      </Typography>
                      <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.2rem' }}>
                        {customer.riskScore}
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={6} md={2}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                        MRR at Risk
                      </Typography>
                      <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.2rem' }}>
                        ${customer.mrr.toLocaleString()}
                      </Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Stack spacing={0.5}>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                        Risk Factors
                      </Typography>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                        {customer.reasons.map((reason, j) => (
                          <Chip
                            key={j}
                            label={reason}
                            size="small"
                            sx={{ 
                              background: COLORS.error.bg, 
                              color: COLORS.error.main,
                              fontSize: '0.7rem',
                            }}
                          />
                        ))}
                      </Stack>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Stack direction="row" spacing={1}>
                      <Button 
                        size="small" 
                        variant="contained"
                        sx={{ 
                          background: GRADIENTS.primary,
                          textTransform: 'none',
                        }}
                      >
                        Take Action
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Stack>
        </GlassCard>

        {/* Cohort Churn & Win-back */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Cohort Churn */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Cohort Churn Rates
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cohort</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>1M</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>3M</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>6M</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>12M</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {COHORT_CHURN.map((cohort, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                          {cohort.cohort}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${cohort.month1}%`}
                            size="small"
                            sx={{ 
                              background: alpha(COLORS.success.main, 1 - cohort.month1/20), 
                              color: '#fff',
                              fontWeight: 700,
                              fontSize: '0.7rem',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          {cohort.month3 ? (
                            <Chip
                              label={`${cohort.month3}%`}
                              size="small"
                              sx={{ 
                                background: alpha(COLORS.warning.main, cohort.month3/30), 
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '0.7rem',
                              }}
                            />
                          ) : <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>}
                        </TableCell>
                        <TableCell>
                          {cohort.month6 ? (
                            <Chip
                              label={`${cohort.month6}%`}
                              size="small"
                              sx={{ 
                                background: alpha(COLORS.error.main, cohort.month6/40), 
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '0.7rem',
                              }}
                            />
                          ) : <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>}
                        </TableCell>
                        <TableCell>
                          {cohort.month12 ? (
                            <Chip
                              label={`${cohort.month12}%`}
                              size="small"
                              sx={{ 
                                background: alpha(COLORS.error.main, cohort.month12/50), 
                                color: '#fff',
                                fontWeight: 700,
                                fontSize: '0.7rem',
                              }}
                            />
                          ) : <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* Win-back Performance */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Win-back Campaign Performance
              </Typography>
              <Stack spacing={2}>
                {WIN_BACK_PERFORMANCE.map((campaign, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {campaign.campaign}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {campaign.won}/{campaign.sent}
                        </Typography>
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {campaign.rate}%
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={campaign.rate * 4}
                        sx={{
                          height: 8,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          flex: 1,
                          mr: 2,
                          '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                        }}
                      />
                      <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                        ${campaign.revenue.toLocaleString()}
                      </Typography>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Early Warning & Prevention */}
        <Grid container spacing={3}>
          {/* Early Warning Indicators */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Early Warning Indicators
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Indicator</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Affected</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Accuracy</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Lead Time</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {EARLY_WARNING_INDICATORS.map((indicator, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {indicator.indicator}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {indicator.affected}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ 
                            color: indicator.accuracy >= 85 ? COLORS.success.main : 
                                   indicator.accuracy >= 70 ? COLORS.warning.main : COLORS.error.main,
                            fontWeight: 700,
                            fontSize: '0.875rem',
                          }}>
                            {indicator.accuracy}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {indicator.avgDays}d
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* Prevention Strategies */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Churn Prevention Strategy ROI
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Strategy</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Prevented</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cost</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ROI</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {PREVENTION_STRATEGIES.map((strategy, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {strategy.strategy}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {strategy.prevented}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          ${strategy.cost.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${strategy.roi}%`}
                            size="small"
                            sx={{
                              background: strategy.roi >= 250 ? COLORS.success.bg : 
                                         strategy.roi >= 150 ? COLORS.warning.bg : COLORS.info.bg,
                              color: strategy.roi >= 250 ? COLORS.success.main : 
                                     strategy.roi >= 150 ? COLORS.warning.main : COLORS.info.main,
                              fontWeight: 700,
                              fontSize: '0.7rem',
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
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

export default ChurnAnalysis;