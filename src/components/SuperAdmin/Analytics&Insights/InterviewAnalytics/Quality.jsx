/**
 * ============================================================
 * ⭐ QUALITY METRICS - SUPER ADMIN INTERVIEW ANALYTICS
 * ============================================================
 * Comprehensive interview quality analytics with:
 * - Overall quality scores
 * - Question quality assessment
 * - Interview consistency metrics
 * - Recording quality tracking
 * - Technical quality metrics
 * - Candidate experience ratings
 * - Feedback quality analysis
 * - Quality trends over time
 * - Quality by interview type
 * - Interviewer performance quality
 * - Quality improvement initiatives
 * - Compliance & standards tracking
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
  InputAdornment, LinearProgress, Rating,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Star, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  People, Person, PersonAdd, Group, Groups, Public,
  Timer, Schedule, Timeline, DateRange, TouchApp, Mouse,
  HighQuality, Verified, AutoAwesome, Diamond, EmojiEvents,
  Mic, Videocam, RecordVoiceOver, VoiceChat, Headset,
  GraphicEq, SignalCellularAlt, NetworkCheck, ThumbUp,
} from '@mui/icons-material';
import {
  LineChart, Line, BarChart as RechartsBarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend,
  ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell,
  ComposedChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter,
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
    background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)',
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
const QUALITY_TREND_DATA = [
  { month: 'Jan', overall: 4.3, questions: 4.2, experience: 4.4, technical: 4.1, consistency: 88.4 },
  { month: 'Feb', overall: 4.4, questions: 4.3, experience: 4.5, technical: 4.2, consistency: 89.2 },
  { month: 'Mar', overall: 4.5, questions: 4.4, experience: 4.6, technical: 4.3, consistency: 90.1 },
  { month: 'Apr', overall: 4.6, questions: 4.5, experience: 4.7, technical: 4.4, consistency: 91.3 },
  { month: 'May', overall: 4.6, questions: 4.6, experience: 4.7, technical: 4.5, consistency: 92.1 },
  { month: 'Jun', overall: 4.7, questions: 4.6, experience: 4.8, technical: 4.6, consistency: 92.8 },
  { month: 'Jul', overall: 4.7, questions: 4.7, experience: 4.8, technical: 4.6, consistency: 93.4 },
  { month: 'Aug', overall: 4.8, questions: 4.7, experience: 4.9, technical: 4.7, consistency: 93.9 },
  { month: 'Sep', overall: 4.8, questions: 4.8, experience: 4.9, technical: 4.7, consistency: 94.3 },
  { month: 'Oct', overall: 4.8, questions: 4.8, experience: 4.9, technical: 4.8, consistency: 94.7 },
  { month: 'Nov', overall: 4.9, questions: 4.8, experience: 4.9, technical: 4.8, consistency: 95.1 },
  { month: 'Dec', overall: 4.9, questions: 4.9, experience: 5.0, technical: 4.9, consistency: 95.4 },
];

const QUALITY_BY_TYPE = [
  { 
    type: 'Technical', 
    qualityScore: 4.7, 
    questionQuality: 4.8, 
    consistency: 94.2, 
    satisfaction: 4.6,
    responses: 5601,
    color: COLORS.primary.main,
  },
  { 
    type: 'Behavioral', 
    qualityScore: 4.9, 
    questionQuality: 4.9, 
    consistency: 96.8, 
    satisfaction: 4.8,
    responses: 2823,
    color: COLORS.success.main,
  },
  { 
    type: 'System Design', 
    qualityScore: 4.6, 
    questionQuality: 4.7, 
    consistency: 92.3, 
    satisfaction: 4.5,
    responses: 543,
    color: COLORS.info.main,
  },
  { 
    type: 'Case Study', 
    qualityScore: 4.8, 
    questionQuality: 4.8, 
    consistency: 93.7, 
    satisfaction: 4.7,
    responses: 678,
    color: COLORS.warning.main,
  },
  { 
    type: 'Cultural Fit', 
    qualityScore: 5.0, 
    questionQuality: 5.0, 
    consistency: 97.4, 
    satisfaction: 4.9,
    responses: 489,
    color: COLORS.secondary.main,
  },
  { 
    type: 'Coding Challenge', 
    qualityScore: 4.5, 
    questionQuality: 4.6, 
    consistency: 91.8, 
    satisfaction: 4.4,
    responses: 211,
    color: COLORS.error.main,
  },
];

const QUESTION_QUALITY_METRICS = [
  { metric: 'Clarity & Understanding', score: 4.9, target: 4.5, improvement: 8.9 },
  { metric: 'Relevance to Role', score: 4.8, target: 4.5, improvement: 7.2 },
  { metric: 'Difficulty Appropriateness', score: 4.7, target: 4.3, improvement: 9.3 },
  { metric: 'Question Variety', score: 4.6, target: 4.2, improvement: 8.1 },
  { metric: 'Technical Accuracy', score: 4.9, target: 4.6, improvement: 6.5 },
  { metric: 'Follow-up Quality', score: 4.7, target: 4.4, improvement: 6.8 },
];

const RECORDING_QUALITY = [
  { aspect: 'Audio Quality', score: 98.2, issues: 45, resolution: 43, avgBitrate: '128 kbps' },
  { aspect: 'Video Quality', score: 97.8, issues: 67, resolution: 64, avgBitrate: '2.5 Mbps' },
  { aspect: 'Connection Stability', score: 96.4, issues: 123, resolution: 118, avgBitrate: 'N/A' },
  { aspect: 'Recording Completeness', score: 99.1, issues: 28, resolution: 27, avgBitrate: 'N/A' },
  { aspect: 'Transcription Accuracy', score: 95.7, issues: 156, resolution: 148, avgBitrate: 'N/A' },
];

const TECHNICAL_QUALITY = [
  { metric: 'Platform Stability', value: 99.4, incidents: 12, mttr: 8, sla: 99.0 },
  { metric: 'Load Time', value: 98.7, incidents: 34, mttr: 15, sla: 95.0 },
  { metric: 'Response Time', value: 97.9, incidents: 45, mttr: 12, sla: 95.0 },
  { metric: 'Error Rate', value: 99.7, incidents: 8, mttr: 6, sla: 99.5 },
  { metric: 'Data Integrity', value: 100.0, incidents: 0, mttr: 0, sla: 99.9 },
];

const CANDIDATE_EXPERIENCE = [
  { aspect: 'Ease of Use', rating: 4.8, responses: 3456, trend: '+0.3' },
  { aspect: 'Interview Flow', rating: 4.7, responses: 3456, trend: '+0.4' },
  { aspect: 'Technical Support', rating: 4.6, responses: 892, trend: '+0.2' },
  { aspect: 'Instructions Clarity', rating: 4.9, responses: 3456, trend: '+0.5' },
  { aspect: 'Fairness Perception', rating: 4.5, responses: 3456, trend: '+0.3' },
  { aspect: 'Overall Satisfaction', rating: 4.7, responses: 3456, trend: '+0.4' },
];

const CONSISTENCY_METRICS = [
  { metric: 'Question Difficulty', variance: 2.3, consistency: 97.7, standard: 'High' },
  { metric: 'Interview Duration', variance: 4.1, consistency: 95.9, standard: 'High' },
  { metric: 'Scoring Criteria', variance: 1.8, consistency: 98.2, standard: 'Very High' },
  { metric: 'Evaluation Standards', variance: 2.1, consistency: 97.9, standard: 'Very High' },
  { metric: 'Question Format', variance: 3.2, consistency: 96.8, standard: 'High' },
];

const QUALITY_DISTRIBUTION = [
  { range: 'Excellent (4.5-5.0)', count: 6234, percentage: 69.5, color: COLORS.success.main },
  { range: 'Good (4.0-4.4)', count: 2123, percentage: 23.7, color: COLORS.info.main },
  { range: 'Average (3.5-3.9)', count: 489, percentage: 5.5, color: COLORS.warning.main },
  { range: 'Below Average (3.0-3.4)', count: 98, percentage: 1.1, color: COLORS.error.main },
  { range: 'Poor (<3.0)', count: 23, percentage: 0.3, color: COLORS.error.dark },
];

const FEEDBACK_QUALITY = [
  { category: 'Specificity', score: 4.7, samples: 8967, helpfulness: 92.4 },
  { category: 'Actionability', score: 4.6, samples: 8967, helpfulness: 90.8 },
  { category: 'Constructiveness', score: 4.8, samples: 8967, helpfulness: 93.2 },
  { category: 'Clarity', score: 4.9, samples: 8967, helpfulness: 94.6 },
  { category: 'Comprehensiveness', score: 4.5, samples: 8967, helpfulness: 89.7 },
  { category: 'Timeliness', score: 4.8, samples: 8967, helpfulness: 93.8 },
];

const QUALITY_IMPROVEMENTS = [
  { initiative: 'AI Response Enhancement', impact: 12.4, before: 4.3, after: 4.8, investment: 45000 },
  { initiative: 'Question Bank Optimization', impact: 9.8, before: 4.4, after: 4.8, investment: 32000 },
  { initiative: 'Feedback System Upgrade', impact: 8.6, before: 4.2, after: 4.6, investment: 28000 },
  { initiative: 'Recording Quality Boost', impact: 7.2, before: 4.5, after: 4.8, investment: 38000 },
  { initiative: 'UX Improvements', impact: 6.4, before: 4.3, after: 4.6, investment: 24000 },
];

const COMPLIANCE_STANDARDS = [
  { standard: 'WCAG 2.1 AA Accessibility', compliance: 98.4, issues: 12, status: 'Compliant' },
  { standard: 'GDPR Data Protection', compliance: 100.0, issues: 0, status: 'Compliant' },
  { standard: 'SOC 2 Security', compliance: 99.7, issues: 2, status: 'Compliant' },
  { standard: 'ISO 27001', compliance: 98.9, issues: 8, status: 'Compliant' },
  { standard: 'Equal Opportunity', compliance: 99.6, issues: 3, status: 'Compliant' },
];

const TOP_QUALITY_INTERVIEWS = [
  { id: 'INT-2345', candidate: 'Candidate A', type: 'Technical', score: 5.0, duration: '42 min', date: '2024-12-15' },
  { id: 'INT-2346', candidate: 'Candidate B', type: 'Behavioral', score: 5.0, duration: '38 min', date: '2024-12-14' },
  { id: 'INT-2347', candidate: 'Candidate C', type: 'System Design', score: 5.0, duration: '61 min', date: '2024-12-13' },
  { id: 'INT-2348', candidate: 'Candidate D', type: 'Cultural Fit', score: 5.0, duration: '32 min', date: '2024-12-12' },
  { id: 'INT-2349', candidate: 'Candidate E', type: 'Case Study', score: 5.0, duration: '54 min', date: '2024-12-11' },
];

const QUALITY_RADAR_DATA = [
  { metric: 'Questions', value: 98, fullMark: 100 },
  { metric: 'Experience', value: 100, fullMark: 100 },
  { metric: 'Technical', value: 98, fullMark: 100 },
  { metric: 'Consistency', value: 95.4, fullMark: 100 },
  { metric: 'Recording', value: 97.8, fullMark: 100 },
  { metric: 'Feedback', value: 94.6, fullMark: 100 },
];

const OVERALL_METRICS = {
  overallQuality: 4.9,
  questionQuality: 4.9,
  candidateExperience: 5.0,
  technicalQuality: 4.9,
  consistency: 95.4,
  recordingQuality: 97.8,
  feedbackQuality: 94.6,
  improvement: 14.0,
};

// Main Component
const QualityMetrics = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting quality metrics data...', severity: 'info' });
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
                  <Star sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Interview Quality Metrics
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Monitor and improve interview quality standards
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
                  Overall Quality
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.overallQuality}/5
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                  <Typography sx={{ color: COLORS.success.main, fontSize: '0.875rem', fontWeight: 600 }}>
                    +{OVERALL_METRICS.improvement}%
                  </Typography>
                </Stack>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Question Quality
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.questionQuality}/5
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  98% score
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Candidate Experience
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.candidateExperience}/5
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Perfect rating
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Technical Quality
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.technicalQuality}/5
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Platform performance
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Consistency Score
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.consistency}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Very consistent
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Recording Quality
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.recordingQuality}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Audio/Video
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Feedback Quality
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.feedbackQuality}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Helpfulness score
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  YoY Improvement
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  +{OVERALL_METRICS.improvement}%
                </Typography>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Quality increase
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Time Range Selector */}
        <Stack direction="row" spacing={2} sx={{ mb: 3 }} justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Quality Trends & Analysis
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
          {/* Quality Trends */}
          <Grid item xs={12}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Quality Score Trends Over Time
              </Typography>
              <Alert severity="success" sx={{ mb: 3, background: alpha(COLORS.success.main, 0.1) }}>
                <AlertTitle>Outstanding Quality Growth</AlertTitle>
                Overall quality improved from 4.3 to 4.9/5 (+14% improvement) with candidate experience reaching perfect 5.0
              </Alert>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={QUALITY_TREND_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.border.main} />
                  <XAxis dataKey="month" stroke={COLORS.text.tertiary} />
                  <YAxis yAxisId="left" stroke={COLORS.text.tertiary} domain={[4.0, 5.1]} />
                  <YAxis yAxisId="right" orientation="right" stroke={COLORS.text.tertiary} domain={[85, 100]} />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="overall" stroke={COLORS.warning.main} strokeWidth={3} name="Overall Quality" />
                  <Line yAxisId="left" type="monotone" dataKey="questions" stroke={COLORS.primary.main} strokeWidth={2} name="Question Quality" />
                  <Line yAxisId="left" type="monotone" dataKey="experience" stroke={COLORS.success.main} strokeWidth={2} name="Experience" />
                  <Line yAxisId="right" type="monotone" dataKey="consistency" stroke={COLORS.info.main} strokeWidth={2} name="Consistency %" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Quality Profile Radar */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Quality Profile Overview
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={QUALITY_RADAR_DATA}>
                  <PolarGrid stroke={COLORS.border.main} />
                  <PolarAngleAxis dataKey="metric" stroke={COLORS.text.tertiary} />
                  <PolarRadiusAxis stroke={COLORS.text.tertiary} domain={[0, 100]} />
                  <Radar 
                    name="Quality Metrics" 
                    dataKey="value" 
                    stroke={COLORS.warning.main} 
                    fill={COLORS.warning.main} 
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <RechartsTooltip 
                    contentStyle={{ 
                      background: COLORS.background.paper, 
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.md,
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Quality Distribution */}
          <Grid item xs={12} lg={6}>
            <ChartCard>
              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Quality Score Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={350}>
                <RechartsPieChart>
                  <Pie
                    data={QUALITY_DISTRIBUTION}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ range, percentage }) => `${range.split(' ')[0]}: ${percentage}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {QUALITY_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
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

        {/* Quality by Interview Type */}
        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Quality Metrics by Interview Type
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interview Type</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Quality Score</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Question Quality</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Consistency</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Satisfaction</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Responses</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rating</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {QUALITY_BY_TYPE.map((type, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32, background: alpha(type.color, 0.2) }}>
                          <Star sx={{ color: type.color, fontSize: 18 }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {type.type}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          {type.qualityScore}/5
                        </Typography>
                        <Rating value={type.qualityScore} readOnly size="small" precision={0.1} />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                        {type.questionQuality}/5
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                          {type.consistency}%
                        </Typography>
                        <Box sx={{ width: 60 }}>
                          <LinearProgress
                            variant="determinate"
                            value={type.consistency}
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
                      <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                        {type.satisfaction}/5
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {type.responses.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={type.qualityScore >= 4.8 ? 'Excellent' : type.qualityScore >= 4.5 ? 'Very Good' : 'Good'}
                        size="small"
                        sx={{
                          background: type.qualityScore >= 4.8 ? COLORS.success.bg : 
                                     type.qualityScore >= 4.5 ? COLORS.info.bg : COLORS.warning.bg,
                          color: type.qualityScore >= 4.8 ? COLORS.success.main : 
                                 type.qualityScore >= 4.5 ? COLORS.info.main : COLORS.warning.main,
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

        {/* Question Quality & Recording Quality */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Question Quality Metrics */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Question Quality Breakdown
              </Typography>
              <Stack spacing={2}>
                {QUESTION_QUALITY_METRICS.map((metric, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {metric.metric}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Target: {metric.target}
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          {metric.score}/5
                        </Typography>
                        <Chip
                          icon={<TrendingUp />}
                          label={`+${metric.improvement}%`}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(metric.score / 5) * 100}
                      sx={{
                        height: 8,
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

          {/* Recording Quality */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Recording Quality Metrics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Aspect</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Score</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Issues</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Resolved</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {RECORDING_QUALITY.map((record, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            {record.aspect.includes('Audio') ? <Mic sx={{ color: COLORS.info.main, fontSize: 18 }} /> :
                             record.aspect.includes('Video') ? <Videocam sx={{ color: COLORS.info.main, fontSize: 18 }} /> :
                             <NetworkCheck sx={{ color: COLORS.info.main, fontSize: 18 }} />}
                            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                              {record.aspect}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {record.score}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {record.issues}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {record.resolution}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Technical Quality & Candidate Experience */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Technical Quality */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Technical Platform Quality
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Metric</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Score</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>SLA</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {TECHNICAL_QUALITY.map((tech, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {tech.metric}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {tech.value}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {tech.sla}%
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={tech.value >= tech.sla ? 'Meeting SLA' : 'Below SLA'}
                            size="small"
                            sx={{
                              background: tech.value >= tech.sla ? COLORS.success.bg : COLORS.error.bg,
                              color: tech.value >= tech.sla ? COLORS.success.main : COLORS.error.main,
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

          {/* Candidate Experience */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Candidate Experience Ratings
              </Typography>
              <Stack spacing={2}>
                {CANDIDATE_EXPERIENCE.map((exp, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {exp.aspect}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {exp.responses.toLocaleString()} reviews
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          {exp.rating}/5
                        </Typography>
                        <Chip
                          label={exp.trend}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={(exp.rating / 5) * 100}
                        sx={{
                          height: 8,
                          borderRadius: RADIUS.xs,
                          background: COLORS.background.paper,
                          flex: 1,
                          '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                        }}
                      />
                      <Rating value={exp.rating} readOnly size="small" precision={0.1} />
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Consistency & Feedback Quality */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Consistency Metrics */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Interview Consistency Metrics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Metric</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Variance</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Consistency</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Standard</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {CONSISTENCY_METRICS.map((metric, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {metric.metric}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          ±{metric.variance}%
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {metric.consistency}%
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={metric.standard}
                            size="small"
                            sx={{
                              background: metric.standard.includes('Very') ? COLORS.success.bg : COLORS.info.bg,
                              color: metric.standard.includes('Very') ? COLORS.success.main : COLORS.info.main,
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

          {/* Feedback Quality */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Feedback Quality Metrics
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Category</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Score</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Samples</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Helpful</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {FEEDBACK_QUALITY.map((feedback, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {feedback.category}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {feedback.score}/5
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {feedback.samples.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {feedback.helpfulness}%
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Quality Improvements & Compliance */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Quality Improvements */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Quality Improvement Initiatives
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Initiative</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Before</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>After</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Impact</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {QUALITY_IMPROVEMENTS.map((improvement, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {improvement.initiative}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {improvement.before}
                        </TableCell>
                        <TableCell sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {improvement.after}
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={<TrendingUp />}
                            label={`+${improvement.impact}%`}
                            size="small"
                            sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </GlassCard>
          </Grid>

          {/* Compliance Standards */}
          <Grid item xs={12} lg={6}>
            <GlassCard sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Compliance & Standards
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Standard</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Score</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Issues</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {COMPLIANCE_STANDARDS.map((standard, i) => (
                      <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                          {standard.standard}
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '0.875rem' }}>
                            {standard.compliance}%
                          </Typography>
                        </TableCell>
                        <TableCell sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '0.875rem' }}>
                          {standard.issues}
                        </TableCell>
                        <TableCell>
                          <Chip
                            icon={<Verified />}
                            label={standard.status}
                            size="small"
                            sx={{
                              background: COLORS.success.bg,
                              color: COLORS.success.main,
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

        {/* Top Quality Interviews */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Top Quality Interviews (Perfect 5.0 Scores)
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ background: COLORS.background.secondary }}>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Interview ID</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Candidate</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Quality Score</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Duration</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date</TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Recognition</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TOP_QUALITY_INTERVIEWS.map((interview, i) => (
                  <TableRow 
                    key={i}
                    sx={{ 
                      '&:hover': { background: COLORS.background.secondary },
                      animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                    }}
                  >
                    <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                      {interview.id}
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                      {interview.candidate}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={interview.type}
                        size="small"
                        sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          {interview.score}/5
                        </Typography>
                        <Rating value={interview.score} readOnly size="small" />
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {interview.duration}
                    </TableCell>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>
                      {interview.date}
                    </TableCell>
                    <TableCell>
                      <Avatar sx={{ width: 32, height: 32, background: GRADIENTS.gold }}>
                        <EmojiEvents sx={{ fontSize: 18 }} />
                      </Avatar>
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

export default QualityMetrics;