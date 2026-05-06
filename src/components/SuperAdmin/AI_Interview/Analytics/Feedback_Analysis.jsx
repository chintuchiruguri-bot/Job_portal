/**
 * ============================================================
 * 💬 FEEDBACK ANALYSIS - SUPER ADMIN ANALYTICS
 * ============================================================
 * Complete feedback analytics with:
 * - Overall satisfaction ratings
 * - Sentiment analysis
 * - Feedback by category
 * - Response rate tracking
 * - Top positive/negative feedback
 * - Trends over time
 * - Company-wise feedback
 * - Candidate vs employer feedback
 * - Word frequency analysis
 * - Improvement recommendations
 * - NPS (Net Promoter Score)
 * - Export capabilities
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, Rating,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Feedback, ThumbUp, ThumbDown, SentimentSatisfied, SentimentDissatisfied,
  SentimentVeryDissatisfied, SentimentVerySatisfied, Star, StarBorder,
  TrendingUp, TrendingDown, Assessment, BarChart, ShowChart, Timeline,
  Analytics, Insights, Business, People, CheckCircle, Warning, Error as ErrorIcon,
  Info, Refresh, CloudDownload, ArrowUpward, ArrowDownward, TrendingFlat,
  Comment, RateReview, Reviews, QuestionAnswer, Forum, ChatBubble,
  Psychology, EmojiEmotions, MoodBad, Mood, InsertEmoticon, TagFaces,
  Category, LocalOffer, Label, Bookmark, Flag, ReportProblem,
  WorkspacePremium, VerifiedUser, Grade, EmojiEvents, Speed,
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

const SentimentBar = styled(Box)(({ sentiment }) => {
  const getColor = () => {
    if (sentiment === 'positive') return COLORS.success.main;
    if (sentiment === 'negative') return COLORS.error.main;
    return COLORS.warning.main;
  };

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
      width: '100%',
      height: '100%',
      background: getColor(),
      transition: 'width 0.5s ease',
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

// Mock Feedback Data
const FEEDBACK_METRICS = {
  avgRating: { value: 4.3, change: 0.2, trend: 'up', maxRating: 5 },
  totalFeedback: { value: 8945, change: 18.5, trend: 'up', target: 10000 },
  responseRate: { value: 78.5, change: 5.3, trend: 'up', target: 80 },
  nps: { value: 62, change: 8, trend: 'up', target: 70 },
};

const SENTIMENT_DISTRIBUTION = [
  { sentiment: 'Very Positive', count: 3845, percentage: 43, icon: <SentimentVerySatisfied />, color: COLORS.success.main },
  { sentiment: 'Positive', count: 2567, percentage: 29, icon: <SentimentSatisfied />, color: COLORS.info.main },
  { sentiment: 'Neutral', count: 1456, percentage: 16, icon: <InsertEmoticon />, color: COLORS.warning.main },
  { sentiment: 'Negative', count: 789, percentage: 9, icon: <SentimentDissatisfied />, color: COLORS.error.main },
  { sentiment: 'Very Negative', count: 288, percentage: 3, icon: <SentimentVeryDissatisfied />, color: COLORS.error.dark },
];

const FEEDBACK_BY_CATEGORY = [
  { 
    category: 'Interview Process', 
    avgRating: 4.5, 
    count: 2845, 
    positive: 2456, 
    negative: 389,
    trend: 'up',
    change: 0.3,
  },
  { 
    category: 'AI Assessment', 
    avgRating: 4.2, 
    count: 2567, 
    positive: 2123, 
    negative: 444,
    trend: 'up',
    change: 0.2,
  },
  { 
    category: 'Platform Usability', 
    avgRating: 4.4, 
    count: 2234, 
    positive: 1956, 
    negative: 278,
    trend: 'up',
    change: 0.4,
  },
  { 
    category: 'Technical Support', 
    avgRating: 4.1, 
    count: 1823, 
    positive: 1534, 
    negative: 289,
    trend: 'down',
    change: -0.1,
  },
  { 
    category: 'Results Accuracy', 
    avgRating: 4.0, 
    count: 1689, 
    positive: 1401, 
    negative: 288,
    trend: 'flat',
    change: 0.0,
  },
];

const TOP_POSITIVE_FEEDBACK = [
  { 
    feedback: 'Excellent AI-powered assessment system, very intuitive and fair',
    rating: 5,
    category: 'AI Assessment',
    company: 'TCS',
    date: '2024-12-28',
    sentiment: 'Very Positive',
  },
  { 
    feedback: 'The interview process was smooth and professional. Great experience!',
    rating: 5,
    category: 'Interview Process',
    company: 'Infosys',
    date: '2024-12-27',
    sentiment: 'Very Positive',
  },
  { 
    feedback: 'Platform is user-friendly with clear instructions throughout',
    rating: 5,
    category: 'Platform Usability',
    company: 'Wipro',
    date: '2024-12-26',
    sentiment: 'Very Positive',
  },
  { 
    feedback: 'Quick and accurate results. Impressed with the technology',
    rating: 5,
    category: 'Results Accuracy',
    company: 'HCL',
    date: '2024-12-25',
    sentiment: 'Very Positive',
  },
  { 
    feedback: 'Support team was very helpful and responsive',
    rating: 5,
    category: 'Technical Support',
    company: 'Tech Mahindra',
    date: '2024-12-24',
    sentiment: 'Very Positive',
  },
];

const TOP_NEGATIVE_FEEDBACK = [
  { 
    feedback: 'AI evaluation seems inconsistent for coding questions',
    rating: 2,
    category: 'AI Assessment',
    company: 'Anonymous',
    date: '2024-12-28',
    sentiment: 'Negative',
  },
  { 
    feedback: 'Technical issues during interview caused interruptions',
    rating: 2,
    category: 'Interview Process',
    company: 'Anonymous',
    date: '2024-12-27',
    sentiment: 'Negative',
  },
  { 
    feedback: 'Support response time could be faster',
    rating: 2,
    category: 'Technical Support',
    company: 'Accenture',
    date: '2024-12-26',
    sentiment: 'Negative',
  },
  { 
    feedback: 'Results took longer than expected to receive',
    rating: 2,
    category: 'Results Accuracy',
    company: 'Anonymous',
    date: '2024-12-25',
    sentiment: 'Negative',
  },
];

const MONTHLY_FEEDBACK_TREND = [
  { month: 'Jan', avgRating: 4.0, responses: 645, responseRate: 72 },
  { month: 'Feb', avgRating: 4.1, responses: 712, responseRate: 74 },
  { month: 'Mar', avgRating: 4.1, responses: 823, responseRate: 75 },
  { month: 'Apr', avgRating: 4.2, responses: 934, responseRate: 76 },
  { month: 'May', avgRating: 4.2, responses: 1001, responseRate: 77 },
  { month: 'Jun', avgRating: 4.2, responses: 945, responseRate: 77 },
  { month: 'Jul', avgRating: 4.3, responses: 823, responseRate: 78 },
  { month: 'Aug', avgRating: 4.3, responses: 789, responseRate: 78 },
  { month: 'Sep', avgRating: 4.3, responses: 901, responseRate: 79 },
  { month: 'Oct', avgRating: 4.3, responses: 1012, responseRate: 79 },
  { month: 'Nov', avgRating: 4.3, responses: 1067, responseRate: 79 },
  { month: 'Dec', avgRating: 4.3, responses: 1023, responseRate: 78 },
];

const TOP_COMPANIES_FEEDBACK = [
  { rank: 1, name: 'Infosys', avgRating: 4.6, feedbackCount: 1123, responseRate: 85, nps: 72 },
  { rank: 2, name: 'Tech Mahindra', avgRating: 4.5, feedbackCount: 845, responseRate: 82, nps: 68 },
  { rank: 3, name: 'TCS', avgRating: 4.4, feedbackCount: 1245, responseRate: 80, nps: 65 },
  { rank: 4, name: 'HCL', avgRating: 4.3, feedbackCount: 756, responseRate: 78, nps: 62 },
  { rank: 5, name: 'Wipro', avgRating: 4.2, feedbackCount: 967, responseRate: 76, nps: 58 },
];

const COMMON_KEYWORDS = [
  { word: 'excellent', count: 2345, sentiment: 'positive' },
  { word: 'great', count: 1987, sentiment: 'positive' },
  { word: 'smooth', count: 1654, sentiment: 'positive' },
  { word: 'professional', count: 1432, sentiment: 'positive' },
  { word: 'intuitive', count: 1289, sentiment: 'positive' },
  { word: 'helpful', count: 1156, sentiment: 'positive' },
  { word: 'efficient', count: 1023, sentiment: 'positive' },
  { word: 'accurate', count: 967, sentiment: 'positive' },
  { word: 'slow', count: 456, sentiment: 'negative' },
  { word: 'confusing', count: 389, sentiment: 'negative' },
  { word: 'issues', count: 334, sentiment: 'negative' },
  { word: 'difficult', count: 289, sentiment: 'negative' },
];

const IMPROVEMENT_AREAS = [
  {
    id: 1,
    area: 'AI Evaluation Consistency',
    currentRating: 4.0,
    targetRating: 4.5,
    priority: 'High',
    feedbackCount: 156,
    recommendation: 'Enhance AI model training with more diverse coding examples and improve rubric clarity',
  },
  {
    id: 2,
    area: 'Technical Support Response Time',
    currentRating: 4.1,
    targetRating: 4.6,
    priority: 'Medium',
    feedbackCount: 89,
    recommendation: 'Increase support team capacity during peak hours and implement chatbot for common queries',
  },
  {
    id: 3,
    area: 'Mobile Experience',
    currentRating: 3.8,
    targetRating: 4.5,
    priority: 'High',
    feedbackCount: 124,
    recommendation: 'Optimize mobile interface and ensure full feature parity with desktop version',
  },
];

// Main Component
const FeedbackAnalysis = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting feedback analysis data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Feedback data refreshed', severity: 'success' });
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
                  <Feedback sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Feedback Analysis
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Analyze user feedback and satisfaction metrics
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end" alignItems="center">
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
                  <ToggleButton value="3m">3M</ToggleButton>
                  <ToggleButton value="6m">6M</ToggleButton>
                  <ToggleButton value="12m">12M</ToggleButton>
                  <ToggleButton value="all">All</ToggleButton>
                </ToggleButtonGroup>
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
              label: 'Average Rating', 
              data: FEEDBACK_METRICS.avgRating, 
              icon: <Star />, 
              color: COLORS.warning.main,
              format: 'rating',
            },
            { 
              label: 'Total Feedback', 
              data: FEEDBACK_METRICS.totalFeedback, 
              icon: <RateReview />, 
              color: COLORS.primary.main,
              format: 'number',
            },
            { 
              label: 'Response Rate', 
              data: FEEDBACK_METRICS.responseRate, 
              icon: <CheckCircle />, 
              color: COLORS.success.main,
              format: 'percentage',
            },
            { 
              label: 'NPS Score', 
              data: FEEDBACK_METRICS.nps, 
              icon: <WorkspacePremium />, 
              color: COLORS.info.main,
              format: 'nps',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  <TrendChip 
                    label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}${metric.format === 'percentage' || metric.format === 'nps' ? '' : ''}`}
                    trend={metric.data.trend}
                    size="small"
                    icon={metric.data.trend === 'up' ? <ArrowUpward sx={{ fontSize: 14 }} /> : <ArrowDownward sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Box sx={{ mb: 1.5 }}>
                  {metric.format === 'rating' ? (
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                        {metric.data.value}
                      </Typography>
                      <Rating value={metric.data.value} readOnly precision={0.1} sx={{ color: metric.color }} />
                    </Stack>
                  ) : (
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      {metric.format === 'percentage' ? `${metric.data.value}%` : 
                       metric.format === 'nps' ? metric.data.value :
                       metric.data.value.toLocaleString()}
                    </Typography>
                  )}
                </Box>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1.5, display: 'block' }}>
                  {metric.label}
                </Typography>
                {metric.data.target && (
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        Target: {metric.format === 'percentage' ? `${metric.data.target}%` : 
                                metric.format === 'rating' ? `${metric.data.target}/5` :
                                metric.format === 'nps' ? metric.data.target :
                                metric.data.target.toLocaleString()}
                      </Typography>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={(metric.data.value / (metric.format === 'rating' ? 5 : metric.data.target)) * 100}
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
            <Tab label="Sentiment Analysis" />
            <Tab label="By Category" />
            <Tab label="Top Feedback" />
            <Tab label="Company Performance" />
          </Tabs>

          {/* Sentiment Analysis Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Sentiment Distribution
                </Typography>

                <Stack spacing={2}>
                  {SENTIMENT_DISTRIBUTION.map((item, i) => (
                    <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={1.5}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ 
                              width: 48, 
                              height: 48, 
                              background: alpha(item.color, 0.15), 
                              color: item.color,
                            }}>
                              {item.icon}
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {item.sentiment}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {item.count.toLocaleString()} responses ({item.percentage}%)
                              </Typography>
                            </Box>
                          </Stack>
                          <Chip 
                            label={`${item.percentage}%`}
                            sx={{ 
                              background: alpha(item.color, 0.15), 
                              color: item.color,
                              fontWeight: 700,
                              fontSize: '1rem',
                              height: 36,
                              minWidth: 80,
                            }}
                          />
                        </Stack>

                        <Box sx={{ position: 'relative', height: 32 }}>
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${item.percentage * 2}%`,
                              background: item.color,
                              borderRadius: RADIUS.xs,
                              display: 'flex',
                              alignItems: 'center',
                              paddingLeft: 2,
                              transition: 'width 0.5s ease',
                            }}
                          >
                            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                              {item.count.toLocaleString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Stack>
                    </ChartCard>
                  ))}
                </Stack>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Common Keywords
                  </Typography>
                  <Grid container spacing={2}>
                    {COMMON_KEYWORDS.map((keyword, i) => (
                      <Grid item xs={6} sm={4} md={3} key={i}>
                        <Paper sx={{ 
                          p: 2, 
                          background: alpha(keyword.sentiment === 'positive' ? COLORS.success.main : COLORS.error.main, 0.05),
                          border: `1px solid ${keyword.sentiment === 'positive' ? COLORS.success.main : COLORS.error.main}`,
                          textAlign: 'center',
                        }}>
                          <Typography sx={{ 
                            color: keyword.sentiment === 'positive' ? COLORS.success.main : COLORS.error.main, 
                            fontWeight: 700,
                            mb: 0.5,
                          }}>
                            {keyword.word}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {keyword.count.toLocaleString()} mentions
                          </Typography>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                <Alert severity="success" icon={<Insights />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Overall Sentiment: Positive</AlertTitle>
                  72% of feedback is positive or very positive, indicating strong user satisfaction with the platform.
                </Alert>
              </Stack>
            </Box>
          )}

          {/* By Category Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Feedback by Category
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Category</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Rating</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Positive</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Negative</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Trend</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Performance</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {FEEDBACK_BY_CATEGORY.map((category, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 36, height: 36, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                                <Category />
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {category.category}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {category.avgRating}
                              </Typography>
                              <Rating value={category.avgRating} readOnly precision={0.1} size="small" sx={{ color: COLORS.warning.main }} />
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{category.count.toLocaleString()}</TableCell>
                          <TableCell sx={{ color: COLORS.success.main, fontWeight: 600 }}>{category.positive.toLocaleString()}</TableCell>
                          <TableCell sx={{ color: COLORS.error.main, fontWeight: 600 }}>{category.negative.toLocaleString()}</TableCell>
                          <TableCell>
                            <TrendChip 
                              label={`${category.change > 0 ? '+' : ''}${category.change}`}
                              trend={category.trend}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Stack spacing={0.5} sx={{ minWidth: 150 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={category.avgRating * 20}
                                sx={{ 
                                  height: 8, 
                                  borderRadius: RADIUS.sm,
                                  background: COLORS.background.secondary,
                                  '& .MuiLinearProgress-bar': { 
                                    background: category.avgRating >= 4.3 ? COLORS.success.main : 
                                               category.avgRating >= 4.0 ? COLORS.info.main : COLORS.warning.main 
                                  },
                                }}
                              />
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Top Feedback Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Top Positive */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Top Positive Feedback
                  </Typography>
                  <Stack spacing={2}>
                    {TOP_POSITIVE_FEEDBACK.map((item, i) => (
                      <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={1.5}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 40, height: 40, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                                <ThumbUp />
                              </Avatar>
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                                  "{item.feedback}"
                                </Typography>
                                <Stack direction="row" spacing={2}>
                                  <Chip label={item.category} size="small" sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    {item.company} • {new Date(item.date).toLocaleDateString()}
                                  </Typography>
                                </Stack>
                              </Box>
                            </Stack>
                            <Rating value={item.rating} readOnly size="small" sx={{ color: COLORS.warning.main }} />
                          </Stack>
                        </Stack>
                      </ChartCard>
                    ))}
                  </Stack>
                </Box>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                {/* Top Negative */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Areas Needing Attention
                  </Typography>
                  <Stack spacing={2}>
                    {TOP_NEGATIVE_FEEDBACK.map((item, i) => (
                      <ChartCard key={i} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={1.5}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 40, height: 40, background: alpha(COLORS.error.main, 0.15), color: COLORS.error.main }}>
                                <ThumbDown />
                              </Avatar>
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                                  "{item.feedback}"
                                </Typography>
                                <Stack direction="row" spacing={2}>
                                  <Chip label={item.category} size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    {item.company} • {new Date(item.date).toLocaleDateString()}
                                  </Typography>
                                </Stack>
                              </Box>
                            </Stack>
                            <Rating value={item.rating} readOnly size="small" sx={{ color: COLORS.warning.main }} />
                          </Stack>
                        </Stack>
                      </ChartCard>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Company Performance Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Top Companies by Feedback Rating
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Rank</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Avg Rating</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feedback Count</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Response Rate</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>NPS</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Satisfaction</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {TOP_COMPANIES_FEEDBACK.map((company) => (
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
                              <Avatar sx={{ width: 36, height: 36, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                                <Business />
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {company.name}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {company.avgRating}
                              </Typography>
                              <Rating value={company.avgRating} readOnly precision={0.1} size="small" sx={{ color: COLORS.warning.main }} />
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{company.feedbackCount}</TableCell>
                          <TableCell>
                            <Chip 
                              label={`${company.responseRate}%`}
                              sx={{ 
                                background: company.responseRate >= 80 ? COLORS.success.bg : COLORS.info.bg,
                                color: company.responseRate >= 80 ? COLORS.success.main : COLORS.info.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={company.nps}
                              sx={{ 
                                background: company.nps >= 65 ? COLORS.success.bg : COLORS.warning.bg,
                                color: company.nps >= 65 ? COLORS.success.main : COLORS.warning.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack spacing={0.5} sx={{ minWidth: 150 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={company.avgRating * 20}
                                sx={{ 
                                  height: 8, 
                                  borderRadius: RADIUS.sm,
                                  background: COLORS.background.secondary,
                                  '& .MuiLinearProgress-bar': { 
                                    background: company.avgRating >= 4.5 ? COLORS.success.main : 
                                               company.avgRating >= 4.3 ? COLORS.info.main : COLORS.warning.main 
                                  },
                                }}
                              />
                            </Stack>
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

        {/* Monthly Trend & Improvement Areas */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={7}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Monthly Feedback Trend
              </Typography>
              <Stack spacing={1.5}>
                {MONTHLY_FEEDBACK_TREND.slice(-6).map((data, i) => (
                  <Box key={i}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 50 }}>
                        {data.month}
                      </Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {data.responses} responses
                        </Typography>
                        <Rating value={data.avgRating} readOnly precision={0.1} size="small" sx={{ color: COLORS.warning.main }} />
                        <Typography variant="caption" sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                          {data.avgRating}
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={data.avgRating * 20}
                      sx={{ 
                        height: 12, 
                        borderRadius: RADIUS.sm,
                        background: COLORS.background.secondary,
                        '& .MuiLinearProgress-bar': { background: GRADIENTS.warning },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </ChartCard>
          </Grid>

          <Grid item xs={12} md={5}>
            <ChartCard>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Priority Improvement Areas
              </Typography>
              <Stack spacing={2}>
                {IMPROVEMENT_AREAS.map((area, i) => (
                  <Paper key={area.id} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                        {area.area}
                      </Typography>
                      <Chip 
                        label={area.priority}
                        size="small"
                        sx={{ 
                          background: area.priority === 'High' ? COLORS.error.bg : COLORS.warning.bg,
                          color: area.priority === 'High' ? COLORS.error.main : COLORS.warning.main,
                        }}
                      />
                    </Stack>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                      {area.feedbackCount} feedback mentions
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip label={`Current: ${area.currentRating}`} size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                      <ArrowUpward sx={{ fontSize: 14, color: COLORS.success.main }} />
                      <Chip label={`Target: ${area.targetRating}`} size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </ChartCard>
          </Grid>
        </Grid>

        {/* Recommendations */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Recommended Actions
          </Typography>
          <Stack spacing={2}>
            {IMPROVEMENT_AREAS.map((area, i) => (
              <ChartCard key={area.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" spacing={2}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                    <ReportProblem />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {area.area}
                    </Typography>
                    <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                      {area.recommendation}
                    </Typography>
                  </Box>
                </Stack>
              </ChartCard>
            ))}
          </Stack>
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

export default FeedbackAnalysis;