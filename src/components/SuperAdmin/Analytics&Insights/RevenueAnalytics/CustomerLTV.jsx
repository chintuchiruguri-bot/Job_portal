/**
 * ============================================================
 * 💎 CUSTOMER LTV - SUPER ADMIN REVENUE ANALYTICS
 * ============================================================
 * Comprehensive Customer Lifetime Value analytics with:
 * - LTV calculation and tracking
 * - LTV by customer segment
 * - LTV to CAC ratio
 * - Customer value distribution
 * - LTV cohort analysis
 * - Revenue per customer trends
 * - Customer profitability analysis
 * - LTV trend forecasting
 * - Payback period analysis
 * - Value driver breakdown
 * - Customer tier analysis
 * - LTV improvement tracking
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
  Diamond, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  MonetizationOn, AccountBalanceWallet, Payment, CreditCard,
  TrendingFlat, CompareArrows, EmojiEvents, Star, Grade,
  WorkspacePremium, CardGiftcard, Loyalty,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, ScatterChart, Scatter, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar,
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
  gold: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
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
const LTV_TREND_DATA = [
  { month: 'Jan', ltv: 98, cac: 45, ratio: 2.18, avgRevenue: 156 },
  { month: 'Feb', ltv: 102, cac: 46, ratio: 2.22, avgRevenue: 164 },
  { month: 'Mar', ltv: 108, cac: 47, ratio: 2.30, avgRevenue: 172 },
  { month: 'Apr', ltv: 112, cac: 48, ratio: 2.33, avgRevenue: 178 },
  { month: 'May', ltv: 118, cac: 49, ratio: 2.41, avgRevenue: 186 },
  { month: 'Jun', ltv: 124, cac: 50, ratio: 2.48, avgRevenue: 194 },
  { month: 'Jul', ltv: 130, cac: 51, ratio: 2.55, avgRevenue: 202 },
  { month: 'Aug', ltv: 138, cac: 52, ratio: 2.65, avgRevenue: 212 },
  { month: 'Sep', ltv: 145, cac: 53, ratio: 2.74, avgRevenue: 222 },
  { month: 'Oct', ltv: 152, cac: 54, ratio: 2.81, avgRevenue: 234 },
  { month: 'Nov', ltv: 160, cac: 55, ratio: 2.91, avgRevenue: 245 },
  { month: 'Dec', ltv: 168, cac: 56, ratio: 3.00, avgRevenue: 256 },
];

const LTV_BY_SEGMENT = [
  { 
    segment: 'Enterprise', 
    ltv: 2480, 
    cac: 580, 
    ratio: 4.28, 
    customers: 234, 
    avgLifetime: 48, 
    monthlyValue: 52,
    churnRate: 2.1,
    color: COLORS.primary.main,
  },
  { 
    segment: 'Professional', 
    ltv: 1524, 
    cac: 340, 
    ratio: 4.48, 
    customers: 1234, 
    avgLifetime: 36, 
    monthlyValue: 42,
    churnRate: 2.8,
    color: COLORS.success.main,
  },
  { 
    segment: 'Standard', 
    ltv: 624, 
    cac: 180, 
    ratio: 3.47, 
    customers: 3456, 
    avgLifetime: 24, 
    monthlyValue: 26,
    churnRate: 4.2,
    color: COLORS.info.main,
  },
  { 
    segment: 'Basic', 
    ltv: 192, 
    cac: 80, 
    ratio: 2.40, 
    customers: 5678, 
    avgLifetime: 18, 
    monthlyValue: 11,
    churnRate: 5.6,
    color: COLORS.warning.main,
  },
];

const VALUE_DISTRIBUTION = [
  { range: '$0-$100', customers: 5678, totalValue: 192000, avgLtv: 34, percentage: 18.2 },
  { range: '$100-$500', customers: 3456, totalValue: 624000, avgLtv: 181, percentage: 29.5 },
  { range: '$500-$1000', customers: 1234, totalValue: 1524000, avgLtv: 1235, percentage: 36.8 },
  { range: '$1000-$3000', customers: 234, totalValue: 2480000, avgLtv: 10598, percentage: 15.5 },
];

const COHORT_LTV = [
  { cohort: 'Jan 2024', month3: 156, month6: 324, month9: 468, month12: 598, projected: 1240 },
  { cohort: 'Feb 2024', month3: 168, month6: 348, month9: 492, month12: 624, projected: 1320 },
  { cohort: 'Mar 2024', month3: 182, month6: 372, month9: 518, month12: null, projected: 1380 },
  { cohort: 'Apr 2024', month3: 194, month6: 398, month9: null, month12: null, projected: 1450 },
  { cohort: 'May 2024', month3: 208, month6: null, month9: null, month12: null, projected: 1520 },
  { cohort: 'Jun 2024', month3: null, month6: null, month9: null, month12: null, projected: 1580 },
];

const VALUE_DRIVERS = [
  { driver: 'Average Order Value', contribution: 32.4, impact: 'High', trend: '+12.3%' },
  { driver: 'Purchase Frequency', contribution: 28.7, impact: 'High', trend: '+8.9%' },
  { driver: 'Customer Lifespan', contribution: 22.1, impact: 'Medium', trend: '+5.4%' },
  { driver: 'Upsell Rate', contribution: 12.8, impact: 'Medium', trend: '+15.2%' },
  { driver: 'Cross-sell Success', contribution: 4.0, impact: 'Low', trend: '+6.7%' },
];

const PAYBACK_PERIOD_DATA = [
  { segment: 'Enterprise', paybackMonths: 11, cac: 580, monthlyRevenue: 52 },
  { segment: 'Professional', paybackMonths: 8, cac: 340, monthlyRevenue: 42 },
  { segment: 'Standard', paybackMonths: 7, cac: 180, monthlyRevenue: 26 },
  { segment: 'Basic', paybackMonths: 7, cac: 80, monthlyRevenue: 11 },
];

const TOP_CUSTOMERS_LTV = [
  { company: 'TechCorp Inc', ltv: 12400, lifetime: 48, monthlyValue: 258, segment: 'Enterprise' },
  { company: 'Global Systems', ltv: 11200, lifetime: 46, monthlyValue: 244, segment: 'Enterprise' },
  { company: 'Innovation Labs', ltv: 9800, lifetime: 42, monthlyValue: 233, segment: 'Enterprise' },
  { company: 'Digital Solutions', ltv: 8600, lifetime: 38, monthlyValue: 226, segment: 'Professional' },
  { company: 'Cloud Ventures', ltv: 7400, lifetime: 36, monthlyValue: 206, segment: 'Professional' },
];

const LTV_IMPROVEMENT = [
  { initiative: 'Onboarding Optimization', impact: 18.4, investment: 45000, roi: 412 },
  { initiative: 'Customer Success Program', impact: 24.7, investment: 78000, roi: 532 },
  { initiative: 'Product Feature Expansion', impact: 15.3, investment: 120000, roi: 298 },
  { initiative: 'Retention Campaigns', impact: 12.8, investment: 32000, roi: 478 },
  { initiative: 'Loyalty Program', impact: 8.9, investment: 28000, roi: 356 },
];

const OVERALL_METRICS = {
  averageLtv: 168,
  averageCac: 56,
  ltvCacRatio: 3.00,
  paybackPeriod: 8.5,
  totalCustomerValue: 4820000,
  projectedAnnualLtv: 6200000,
  ltvGrowthRate: 12.4,
  customerProfitability: 67.2,
};

// Main Component
const CustomerLTV = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting LTV data...', severity: 'info' });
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.gold }}>
                  <Diamond sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Customer Lifetime Value
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Analyze customer value and profitability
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
                  Average LTV
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${OVERALL_METRICS.averageLtv}
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.ltvGrowthRate}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average CAC
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${OVERALL_METRICS.averageCac}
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
                  LTV:CAC Ratio
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.ltvCacRatio}:1
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Target: 3:1
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Payback Period
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.paybackPeriod} mo
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Average months
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Customer Value
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.totalCustomerValue / 1000000).toFixed(2)}M
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Current portfolio
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Projected Annual LTV
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${(OVERALL_METRICS.projectedAnnualLtv / 1000000).toFixed(1)}M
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
                  LTV Growth Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.ltvGrowthRate}%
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
                  Customer Profitability
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.customerProfitability}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg margin
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            LTV Performance Trends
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
          {/* LTV Trend */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                LTV, CAC & Ratio Trends
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={LTV_TREND_DATA}>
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
                    dataKey="ltv" 
                    fill={alpha(COLORS.success.main, 0.2)} 
                    stroke={COLORS.success.main}
                    strokeWidth={3}
                    name="LTV ($)"
                  />
                  <Bar yAxisId="left" dataKey="cac" fill={COLORS.warning.main} name="CAC ($)" />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="ratio" 
                    stroke={COLORS.primary.main} 
                    strokeWidth={3}
                    name="LTV:CAC Ratio"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Value Distribution */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Customer Value Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={VALUE_DISTRIBUTION}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="range" stroke={COLORS.text.tertiary} />
                  <YAxis stroke={COLORS.text.tertiary} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="customers" fill={COLORS.info.main} name="Customers" />
                  <Bar dataKey="percentage" fill={COLORS.success.main} name="% of Value" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Value Drivers */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                LTV Value Drivers
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={VALUE_DRIVERS}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ driver, contribution }) => `${driver}: ${contribution}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="contribution"
                  >
                    {VALUE_DRIVERS.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={[COLORS.primary.main, COLORS.success.main, COLORS.info.main, COLORS.warning.main, COLORS.secondary.main][index]} 
                      />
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
        </Grid>

        {/* LTV by Segment */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            LTV Analysis by Customer Segment
          </Typography>
          <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
            <AlertTitle>Excellent LTV:CAC Ratios</AlertTitle>
            All segments exceed the 3:1 target ratio. Professional segment leads with 4.48:1 ratio.
          </Alert>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Segment</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Lifetime Value</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>CAC</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>LTV:CAC Ratio</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Customers</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Lifetime</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Monthly Value</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Churn Rate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Health</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {LTV_BY_SEGMENT.map((segment, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: alpha(segment.color, 0.2) }}>
                          <WorkspacePremium sx={{ color: segment.color, fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {segment.segment}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.1rem' }}>
                        ${segment.ltv.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      ${segment.cac.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${segment.ratio}:1`}
                        size="small"
                        sx={{
                          background: segment.ratio >= 4 ? COLORS.success.bg : 
                                     segment.ratio >= 3 ? COLORS.warning.bg : COLORS.error.bg,
                          color: segment.ratio >= 4 ? COLORS.success.main : 
                                 segment.ratio >= 3 ? COLORS.warning.main : COLORS.error.main,
                          fontWeight: 700,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {segment.customers.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {segment.avgLifetime} months
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        ${segment.monthlyValue}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ 
                        color: segment.churnRate <= 3 ? COLORS.success.main : 
                               segment.churnRate <= 5 ? COLORS.warning.main : COLORS.error.main,
                        fontWeight: 700,
                      }}>
                        {segment.churnRate}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={segment.ratio >= 4 ? 'Excellent' : segment.ratio >= 3 ? 'Good' : 'Fair'}
                        size="small"
                        sx={{
                          background: segment.ratio >= 4 ? COLORS.success.bg : 
                                     segment.ratio >= 3 ? COLORS.warning.bg : COLORS.info.bg,
                          color: segment.ratio >= 4 ? COLORS.success.main : 
                                 segment.ratio >= 3 ? COLORS.warning.main : COLORS.info.main,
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

        {/* Cohort LTV */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Cohort LTV Progression
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cohort</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>3 Months</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>6 Months</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>9 Months</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>12 Months</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Projected LTV</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Progress</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {COHORT_LTV.map((cohort, i) => (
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
                      {cohort.month3 ? (
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 600 }}>
                          ${cohort.month3}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month6 ? (
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          ${cohort.month6}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month9 ? (
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          ${cohort.month9}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {cohort.month12 ? (
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          ${cohort.month12}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: COLORS.text.tertiary }}>-</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700 }}>
                        ${cohort.projected}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ width: 100 }}>
                        <LinearProgress
                          variant="determinate"
                          value={cohort.month12 ? (cohort.month12 / cohort.projected) * 100 : 
                                 cohort.month9 ? (cohort.month9 / cohort.projected) * 100 : 
                                 cohort.month6 ? (cohort.month6 / cohort.projected) * 100 :
                                 (cohort.month3 / cohort.projected) * 100}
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

        {/* Payback Period & Top Customers */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Payback Period */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                CAC Payback Period by Segment
              </Typography>
              <Stack spacing={2}>
                {PAYBACK_PERIOD_DATA.map((data, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {data.segment}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          CAC: ${data.cac}
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                          {data.paybackMonths} months
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={(12 - data.paybackMonths) * 8.33}
                        sx={{
                          height: 8,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          flex: 1,
                          '& .MuiLinearProgress-bar': { 
                            background: data.paybackMonths <= 8 ? COLORS.success.main : 
                                       data.paybackMonths <= 12 ? COLORS.warning.main : COLORS.error.main 
                          },
                        }}
                      />
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                        ${data.monthlyRevenue}/mo
                      </Typography>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>

          {/* Top Customers by LTV */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Top 5 Customers by Lifetime Value
              </Typography>
              <Stack spacing={2}>
                {TOP_CUSTOMERS_LTV.map((customer, i) => (
                  <Box 
                    key={i}
                    sx={{ 
                      p: 2, 
                      background: COLORS.background.secondary, 
                      borderRadius: RADIUS.md,
                      border: `1px solid ${COLORS.border.main}`,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: GRADIENTS.gold }}>
                          <Grade sx={{ fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {customer.company}
                        </Typography>
                      </Stack>
                      <Chip
                        label={customer.segment}
                        size="small"
                        sx={{ 
                          background: COLORS.primary.bg, 
                          color: COLORS.primary.main,
                          fontWeight: 700,
                        }}
                      />
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={4}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Lifetime Value
                          </Typography>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                            ${customer.ltv.toLocaleString()}
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={4}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Lifetime
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {customer.lifetime} months
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={4}>
                        <Stack spacing={0.5}>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}>
                            Monthly
                          </Typography>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                            ${customer.monthlyValue}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* LTV Improvement Initiatives */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            LTV Improvement Initiatives
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Initiative</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>LTV Impact</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Investment</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ROI</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Effectiveness</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {LTV_IMPROVEMENT.map((initiative, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {initiative.initiative}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          +{initiative.impact}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      ${initiative.investment.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {initiative.roi}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ width: 100 }}>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(initiative.impact * 4, 100)}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.xs,
                            background: COLORS.background.paper,
                            '& .MuiLinearProgress-bar': { 
                              background: initiative.impact >= 20 ? COLORS.success.main : 
                                         initiative.impact >= 15 ? COLORS.warning.main : COLORS.info.main 
                            },
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={initiative.roi >= 450 ? 'High ROI' : initiative.roi >= 350 ? 'Good ROI' : 'Moderate ROI'}
                        size="small"
                        sx={{
                          background: initiative.roi >= 450 ? COLORS.success.bg : 
                                     initiative.roi >= 350 ? COLORS.warning.bg : COLORS.info.bg,
                          color: initiative.roi >= 450 ? COLORS.success.main : 
                                 initiative.roi >= 350 ? COLORS.warning.main : COLORS.info.main,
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

export default CustomerLTV;