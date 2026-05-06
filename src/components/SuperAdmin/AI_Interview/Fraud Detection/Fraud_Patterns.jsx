/**
 * ============================================================
 * 📊 FRAUD PATTERNS - SUPER ADMIN FRAUD DETECTION
 * ============================================================
 * Complete fraud pattern analytics with:
 * - Interactive charts and visualizations
 * - Temporal pattern analysis (hourly/daily/weekly)
 * - Geographic distribution and hotspots
 * - Behavioral pattern detection
 * - Demographic analysis
 * - Known vs emerging patterns
 * - Risk scoring system
 * - Prevention insights and recommendations
 * - Comparative analysis with benchmarks
 * - Real-time alerts for new patterns
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, Stack, Grid, Chip, Avatar, Paper,
  Divider, Card, CardContent, Alert, AlertTitle, Snackbar, Tabs, Tab,
  LinearProgress, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, ToggleButtonGroup, ToggleButton, Accordion, AccordionSummary,
  AccordionDetails, List, ListItem, ListItemText, ListItemAvatar, IconButton, Tooltip,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Timeline, TrendingUp, TrendingDown, BarChart, PieChart, ShowChart,
  Map, Category, Speed, Assessment, Security, Warning, CheckCircle,
  ErrorOutline, Info, Flag, LocalOffer, Business, Person, School,
  Work, LocationOn, PublicRounded, InsertChart, Analytics, Science,
  Lightbulb, VerifiedUser, Shield, CompareArrows, Notifications,
  Refresh, CloudDownload, ExpandMore, Close, PlayArrow, Pause,
  ArrowUpward, ArrowDownward, FiberManualRecord, Circle, Psychology,
  Groups, Engineering, MonetizationOn, CalendarToday, AccessTime,
  WbSunny, NightsStay, Weekend, Today, DateRange, Language, Public,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.5}`;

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
  padding: '20px',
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
  background: trend === 'up' ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.success.main, 0.15),
  color: trend === 'up' ? COLORS.error.main : COLORS.success.main,
  border: `1px solid ${trend === 'up' ? COLORS.error.main : COLORS.success.main}`,
  fontWeight: 700,
}));

const RiskScoreBar = styled(Box)(({ score }) => {
  const getColor = () => {
    if (score >= 80) return COLORS.error.main;
    if (score >= 60) return COLORS.warning.main;
    if (score >= 40) return COLORS.info.main;
    return COLORS.success.main;
  };
  const color = getColor();
  
  return {
    width: '100%',
    height: 12,
    borderRadius: RADIUS.sm,
    background: COLORS.background.secondary,
    overflow: 'hidden',
    position: 'relative',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: `${score}%`,
      height: '100%',
      background: color,
      transition: 'width 0.5s ease',
    },
  };
});

const HeatmapCell = styled(Box)(({ value, maxValue }) => {
  const intensity = (value / maxValue) * 100;
  const getColor = () => {
    if (intensity >= 80) return COLORS.error.main;
    if (intensity >= 60) return COLORS.warning.main;
    if (intensity >= 40) return COLORS.info.main;
    return COLORS.success.main;
  };
  
  return {
    width: '100%',
    aspectRatio: '1',
    borderRadius: RADIUS.xs,
    background: alpha(getColor(), intensity / 100),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: `1px solid ${COLORS.border.main}`,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'scale(1.1)',
      borderColor: getColor(),
    },
  };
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

// Mock Pattern Data
const FRAUD_TREND_DATA = [
  { month: 'Jan', attempts: 12, detected: 11, rate: 92 },
  { month: 'Feb', attempts: 15, detected: 14, rate: 93 },
  { month: 'Mar', attempts: 18, detected: 16, rate: 89 },
  { month: 'Apr', attempts: 22, detected: 20, rate: 91 },
  { month: 'May', attempts: 28, detected: 26, rate: 93 },
  { month: 'Jun', attempts: 25, detected: 23, rate: 92 },
  { month: 'Jul', attempts: 20, detected: 19, rate: 95 },
  { month: 'Aug', attempts: 17, detected: 16, rate: 94 },
  { month: 'Sep', attempts: 19, detected: 18, rate: 95 },
  { month: 'Oct', attempts: 24, detected: 22, rate: 92 },
  { month: 'Nov', attempts: 30, detected: 28, rate: 93 },
  { month: 'Dec', attempts: 35, detected: 33, rate: 94 },
];

const FRAUD_BY_TYPE = [
  { type: 'Impersonation/Proxy', count: 45, percentage: 35, color: COLORS.error.main },
  { type: 'Cheating Methods', count: 38, percentage: 30, color: COLORS.warning.main },
  { type: 'Technical Fraud', count: 25, percentage: 20, color: COLORS.info.main },
  { type: 'Behavioral Anomalies', count: 20, percentage: 15, color: COLORS.secondary.main },
];

const PEAK_FRAUD_HOURS = [
  { hour: '9-10 AM', count: 8, percentage: 15 },
  { hour: '10-11 AM', count: 12, percentage: 22 },
  { hour: '11-12 PM', count: 15, percentage: 28 },
  { hour: '2-3 PM', count: 10, percentage: 18 },
  { hour: '3-4 PM', count: 7, percentage: 13 },
  { hour: '4-5 PM', count: 5, percentage: 9 },
];

const FRAUD_BY_LOCATION = [
  { city: 'Mumbai', count: 28, risk: 85 },
  { city: 'Delhi NCR', count: 25, risk: 78 },
  { city: 'Bangalore', count: 22, risk: 72 },
  { city: 'Hyderabad', count: 18, risk: 65 },
  { city: 'Pune', count: 15, risk: 58 },
  { city: 'Chennai', count: 12, risk: 52 },
  { city: 'Kolkata', count: 8, risk: 45 },
];

const KNOWN_PATTERNS = [
  {
    name: 'Proxy Interview Services',
    description: 'Organized services providing stand-in candidates',
    prevalence: 'High',
    detection: 95,
    cases: 45,
    trend: 'stable',
  },
  {
    name: 'Answer-Selling Networks',
    description: 'Underground networks sharing interview questions and answers',
    prevalence: 'Medium',
    detection: 88,
    cases: 28,
    trend: 'up',
  },
  {
    name: 'Coaching Centers',
    description: 'Real-time coaching during interviews via hidden devices',
    prevalence: 'Medium',
    detection: 82,
    cases: 22,
    trend: 'down',
  },
  {
    name: 'Virtual Background Manipulation',
    description: 'Using virtual backgrounds to hide multiple people',
    prevalence: 'Low',
    detection: 78,
    cases: 15,
    trend: 'stable',
  },
];

const EMERGING_PATTERNS = [
  {
    name: 'AI-Powered Cheating',
    description: 'Using ChatGPT and similar AI tools to generate answers in real-time',
    firstDetected: '2 months ago',
    cases: 18,
    growthRate: 125,
    severity: 'high',
  },
  {
    name: 'Sophisticated Deepfake',
    description: 'Advanced deepfake technology for face swapping',
    firstDetected: '3 weeks ago',
    cases: 5,
    growthRate: 200,
    severity: 'critical',
  },
  {
    name: 'Remote Desktop Control',
    description: 'External control of candidate\'s computer during interview',
    firstDetected: '1 month ago',
    cases: 12,
    growthRate: 150,
    severity: 'high',
  },
];

const RISK_SCORES = [
  { category: 'Companies', subcategory: 'Startups (< 50 employees)', score: 72 },
  { category: 'Companies', subcategory: 'Mid-size (50-500)', score: 58 },
  { category: 'Companies', subcategory: 'Enterprise (500+)', score: 35 },
  { category: 'Roles', subcategory: 'Entry Level', score: 65 },
  { category: 'Roles', subcategory: 'Mid Level', score: 52 },
  { category: 'Roles', subcategory: 'Senior Level', score: 38 },
  { category: 'Location', subcategory: 'Tier 1 Cities', score: 68 },
  { category: 'Location', subcategory: 'Tier 2 Cities', score: 45 },
  { category: 'Location', subcategory: 'Tier 3 Cities', score: 32 },
];

const HEATMAP_DATA = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  hours: ['9AM', '11AM', '1PM', '3PM', '5PM'],
  data: [
    [5, 8, 12, 10, 6],
    [7, 10, 15, 12, 8],
    [6, 9, 14, 11, 7],
    [8, 11, 16, 13, 9],
    [9, 13, 18, 15, 10],
    [3, 5, 8, 6, 4],
    [2, 4, 6, 5, 3],
  ],
};

// Main Component
const FraudPatterns = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('6m');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const maxHeatmapValue = useMemo(() => {
    return Math.max(...HEATMAP_DATA.data.flat());
  }, []);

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
                    Fraud Patterns & Analytics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Comprehensive fraud pattern analysis and detection insights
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
                      color: '#fff',
                      borderColor: COLORS.border.main,
                      textTransform: 'none',
                      '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                    },
                  }}
                >
                  <ToggleButton value="1m">1M</ToggleButton>
                  <ToggleButton value="3m">3M</ToggleButton>
                  <ToggleButton value="6m">6M</ToggleButton>
                  <ToggleButton value="1y">1Y</ToggleButton>
                </ToggleButtonGroup>
                <SecondaryButton startIcon={<Refresh />}>Refresh</SecondaryButton>
                <PrimaryButton startIcon={<CloudDownload />}>Export</PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Detection Accuracy', 
              value: '94.2%', 
              change: '+2.3%', 
              trend: 'up', 
              icon: <VerifiedUser />, 
              color: COLORS.success.main 
            },
            { 
              label: 'Fraud Attempts (This Month)', 
              value: '35', 
              change: '+16.7%', 
              trend: 'up', 
              icon: <Warning />, 
              color: COLORS.error.main 
            },
            { 
              label: 'Prevention Rate', 
              value: '92.8%', 
              change: '+1.5%', 
              trend: 'up', 
              icon: <Shield />, 
              color: COLORS.success.main 
            },
            { 
              label: 'False Positive Rate', 
              value: '5.8%', 
              change: '-0.8%', 
              trend: 'down', 
              icon: <TrendingDown />, 
              color: COLORS.info.main 
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 44, height: 44, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <TrendChip 
                    label={metric.change} 
                    trend={metric.trend}
                    size="small"
                    icon={metric.trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : <ArrowDownward sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.value}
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
            <Tab label="Temporal Patterns" />
            <Tab label="Geographic Analysis" />
            <Tab label="Fraud Types" />
            <Tab label="Risk Scoring" />
          </Tabs>

          {/* Temporal Patterns Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Trend Over Time */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                        Fraud Attempts Over Time
                      </Typography>
                      <Chip label="Monthly View" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }} />
                    </Stack>
                    <Box sx={{ height: 300, position: 'relative' }}>
                      <Stack spacing={1} sx={{ height: '100%' }}>
                        {FRAUD_TREND_DATA.slice(-6).map((data, i) => (
                          <Stack key={i} direction="row" spacing={2} alignItems="center">
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 40 }}>
                              {data.month}
                            </Typography>
                            <Box sx={{ flex: 1 }}>
                              <Box
                                sx={{
                                  height: 32,
                                  borderRadius: RADIUS.sm,
                                  background: GRADIENTS.error,
                                  width: `${(data.attempts / 35) * 100}%`,
                                  display: 'flex',
                                  alignItems: 'center',
                                  paddingLeft: 2,
                                  transition: 'width 0.5s ease',
                                }}
                              >
                                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                  {data.attempts} attempts
                                </Typography>
                              </Box>
                            </Box>
                            <Typography variant="caption" sx={{ color: COLORS.success.main, minWidth: 60, textAlign: 'right' }}>
                              {data.rate}% detected
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </Box>
                  </ChartCard>
                </Grid>

                {/* Peak Hours */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Peak Fraud Hours
                    </Typography>
                    <Stack spacing={2}>
                      {PEAK_FRAUD_HOURS.map((hour, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <AccessTime sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                {hour.hour}
                              </Typography>
                            </Stack>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {hour.count} cases ({hour.percentage}%)
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={hour.percentage * 3.5} 
                            sx={{ 
                              height: 8, 
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { 
                                background: GRADIENTS.warning,
                                borderRadius: RADIUS.xs,
                              }
                            }} 
                          />
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Day/Time Heatmap */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Day/Time Heatmap
                    </Typography>
                    <Box>
                      <Grid container spacing={0.5}>
                        <Grid item xs={2}></Grid>
                        {HEATMAP_DATA.hours.map((hour, i) => (
                          <Grid item xs={2} key={i}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, textAlign: 'center', display: 'block' }}>
                              {hour}
                            </Typography>
                          </Grid>
                        ))}
                      </Grid>
                      {HEATMAP_DATA.days.map((day, dayIndex) => (
                        <Grid container spacing={0.5} key={dayIndex} sx={{ mt: 0.5 }}>
                          <Grid item xs={2}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'flex', alignItems: 'center', height: '100%' }}>
                              {day}
                            </Typography>
                          </Grid>
                          {HEATMAP_DATA.data[dayIndex].map((value, hourIndex) => (
                            <Grid item xs={2} key={hourIndex}>
                              <Tooltip title={`${day} ${HEATMAP_DATA.hours[hourIndex]}: ${value} cases`}>
                                <HeatmapCell value={value} maxValue={maxHeatmapValue}>
                                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700, fontSize: '0.65rem' }}>
                                    {value}
                                  </Typography>
                                </HeatmapCell>
                              </Tooltip>
                            </Grid>
                          ))}
                        </Grid>
                      ))}
                    </Box>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Geographic Analysis Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Fraud Hotspots by Location
                    </Typography>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow sx={{ background: COLORS.background.secondary }}>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rank</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>City</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cases</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Risk Score</TableCell>
                            <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Risk Level</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {FRAUD_BY_LOCATION.map((location, i) => (
                            <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                              <TableCell>
                                <Chip 
                                  label={`#${i + 1}`} 
                                  size="small"
                                  sx={{ 
                                    background: i < 3 ? COLORS.error.bg : COLORS.background.secondary, 
                                    color: i < 3 ? COLORS.error.main : '#fff',
                                    fontWeight: 700,
                                  }} 
                                />
                              </TableCell>
                              <TableCell>
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <LocationOn sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                    {location.city}
                                  </Typography>
                                </Stack>
                              </TableCell>
                              <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{location.count}</TableCell>
                              <TableCell>
                                <Box sx={{ minWidth: 150 }}>
                                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                      Risk Score
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                      {location.risk}%
                                    </Typography>
                                  </Stack>
                                  <RiskScoreBar score={location.risk} />
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Chip 
                                  label={location.risk >= 75 ? 'High' : location.risk >= 50 ? 'Medium' : 'Low'}
                                  size="small"
                                  sx={{
                                    background: location.risk >= 75 ? COLORS.error.bg : location.risk >= 50 ? COLORS.warning.bg : COLORS.success.bg,
                                    color: location.risk >= 75 ? COLORS.error.main : location.risk >= 50 ? COLORS.warning.main : COLORS.success.main,
                                  }}
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </ChartCard>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Stack spacing={3}>
                    <ChartCard>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Geographic Insights
                      </Typography>
                      <Stack spacing={2}>
                        <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ background: alpha(COLORS.error.main, 0.15), color: COLORS.error.main }}>
                              <Public />
                            </Avatar>
                            <Box>
                              <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                                7 Cities
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                With fraud activity
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>

                        <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                              <TrendingUp />
                            </Avatar>
                            <Box>
                              <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                                Mumbai
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Highest fraud activity
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>

                        <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                          <AlertTitle>Alert</AlertTitle>
                          3 cities showing increased fraud activity this month
                        </Alert>
                      </Stack>
                    </ChartCard>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Fraud Types Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {/* Fraud Distribution */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Fraud by Type
                    </Typography>
                    <Stack spacing={2.5}>
                      {FRAUD_BY_TYPE.map((fraud, i) => (
                        <Box key={i}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {fraud.type}
                            </Typography>
                            <Typography sx={{ color: COLORS.text.tertiary }}>
                              {fraud.count} cases ({fraud.percentage}%)
                            </Typography>
                          </Stack>
                          <Box
                            sx={{
                              height: 48,
                              borderRadius: RADIUS.md,
                              background: COLORS.background.secondary,
                              position: 'relative',
                              overflow: 'hidden',
                            }}
                          >
                            <Box
                              sx={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                height: '100%',
                                width: `${fraud.percentage * 3}%`,
                                background: fraud.color,
                                display: 'flex',
                                alignItems: 'center',
                                paddingLeft: 2,
                                transition: 'width 0.5s ease',
                              }}
                            >
                              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700 }}>
                                {fraud.percentage}%
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Known Patterns */}
                <Grid item xs={12} md={6}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Known Fraud Patterns
                    </Typography>
                    <Stack spacing={2}>
                      {KNOWN_PATTERNS.map((pattern, i) => (
                        <Paper key={i} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                          <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {pattern.name}
                              </Typography>
                              <TrendChip 
                                label={pattern.trend} 
                                trend={pattern.trend === 'up' ? 'up' : 'down'}
                                size="small"
                              />
                            </Stack>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {pattern.description}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Chip 
                                label={`${pattern.cases} cases`} 
                                size="small"
                                sx={{ background: COLORS.error.bg, color: COLORS.error.main }}
                              />
                              <Chip 
                                label={`${pattern.detection}% detection`} 
                                size="small"
                                sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                              />
                              <Chip 
                                label={pattern.prevalence} 
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                            </Stack>
                          </Stack>
                        </Paper>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                {/* Emerging Patterns */}
                <Grid item xs={12}>
                  <ChartCard>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                        Emerging Fraud Patterns
                      </Typography>
                      <Chip 
                        label="New Threats" 
                        icon={<Warning />}
                        sx={{ 
                          background: COLORS.error.bg, 
                          color: COLORS.error.main,
                          animation: `${pulse} 2s infinite`,
                        }} 
                      />
                    </Stack>
                    <Grid container spacing={2}>
                      {EMERGING_PATTERNS.map((pattern, i) => (
                        <Grid item xs={12} md={4} key={i}>
                          <Paper 
                            sx={{ 
                              p: 2.5, 
                              background: COLORS.background.secondary, 
                              border: `2px solid ${pattern.severity === 'critical' ? COLORS.error.main : COLORS.warning.main}`,
                              position: 'relative',
                              overflow: 'hidden',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: 4,
                                background: pattern.severity === 'critical' ? GRADIENTS.error : GRADIENTS.warning,
                              },
                            }}
                          >
                            <Stack spacing={2}>
                              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>
                                  {pattern.name}
                                </Typography>
                                <Chip 
                                  label={pattern.severity} 
                                  size="small"
                                  sx={{ 
                                    background: pattern.severity === 'critical' ? COLORS.error.bg : COLORS.warning.bg,
                                    color: pattern.severity === 'critical' ? COLORS.error.main : COLORS.warning.main,
                                    textTransform: 'uppercase',
                                    fontWeight: 700,
                                  }}
                                />
                              </Stack>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {pattern.description}
                              </Typography>
                              <Divider sx={{ borderColor: COLORS.border.main }} />
                              <Grid container spacing={1}>
                                <Grid item xs={6}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                    First Detected
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                    {pattern.firstDetected}
                                  </Typography>
                                </Grid>
                                <Grid item xs={6}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                    Cases
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                    {pattern.cases}
                                  </Typography>
                                </Grid>
                                <Grid item xs={12}>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <ArrowUpward sx={{ fontSize: 16, color: COLORS.error.main }} />
                                    <Typography variant="body2" sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                      {pattern.growthRate}% growth rate
                                    </Typography>
                                  </Stack>
                                </Grid>
                              </Grid>
                            </Stack>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </ChartCard>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Risk Scoring Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <ChartCard>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                      Risk Score by Category
                    </Typography>
                    <Stack spacing={3}>
                      {['Companies', 'Roles', 'Location'].map((category, idx) => (
                        <Box key={idx}>
                          <Typography variant="subtitle2" sx={{ color: COLORS.primary.main, mb: 2, fontWeight: 700 }}>
                            {category}
                          </Typography>
                          <Stack spacing={2}>
                            {RISK_SCORES.filter(r => r.category === category).map((risk, i) => (
                              <Box key={i}>
                                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                    {risk.subcategory}
                                  </Typography>
                                  <Typography sx={{ color: COLORS.text.tertiary }}>
                                    Risk Score: <span style={{ color: '#fff', fontWeight: 700 }}>{risk.score}</span>
                                  </Typography>
                                </Stack>
                                <RiskScoreBar score={risk.score} />
                              </Box>
                            ))}
                          </Stack>
                        </Box>
                      ))}
                    </Stack>
                  </ChartCard>
                </Grid>

                <Grid item xs={12}>
                  <Alert severity="info" icon={<Lightbulb />} sx={{ background: alpha(COLORS.info.main, 0.1), border: `1px solid ${COLORS.info.main}` }}>
                    <AlertTitle sx={{ fontWeight: 700 }}>AI Recommendations</AlertTitle>
                    <List dense>
                      <ListItem>
                        <ListItemText 
                          primary="Increase monitoring for startups and entry-level positions (high risk)" 
                          primaryTypographyProps={{ variant: 'body2', color: COLORS.text.secondary }}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Focus AI detection improvements on Tier 1 cities" 
                          primaryTypographyProps={{ variant: 'body2', color: COLORS.text.secondary }}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Deploy advanced verification for candidates from high-risk locations" 
                          primaryTypographyProps={{ variant: 'body2', color: COLORS.text.secondary }}
                        />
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

export default FraudPatterns;