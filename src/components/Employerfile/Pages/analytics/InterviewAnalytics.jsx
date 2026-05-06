import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  Tooltip,
  LinearProgress,
  CircularProgress,
  Breadcrumbs,
  Link,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  AvatarGroup,
  Rating,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment,
  VideoCall,
  Schedule,
  CheckCircle,
  Cancel,
  TrendingUp,
  TrendingDown,
  Timer,
  Speed,
  Star,
  ThumbUp,
  ThumbDown,
  Person,
  Group,
  EmojiEvents,
  Insights,
  ShowChart,
  BarChart,
  PieChart,
  Timeline,
  Flag,
  Info,
  Warning,
  ArrowUpward,
  ArrowDownward,
  Refresh,
  Download,
  Share,
  FilterList,
  DateRange,
  AccessTime,
  Percent,
  Functions,
  Psychology,
  Code,
  Business,
  Phone,
  Work,
  LocationOn,
  School,
  Assignment,
  Description,
  Comment,
  Feedback,
  QuestionAnswer,
  RateReview,
  Leaderboard,
  CompareArrows,
  AutoGraph,
} from '@mui/icons-material';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(4),
  background: `linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const MetricCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: '12px',
  height: '100%',
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.6s ease-out`,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
  },
}));

const SectionCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const TrendIndicator = styled(Box)(({ trend, theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  color: trend === 'up' ? theme.palette.success.main : 
         trend === 'down' ? theme.palette.error.main : 
         theme.palette.text.secondary,
  fontSize: '0.875rem',
  fontWeight: 600,
}));

const InterviewerCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  border: '1px solid',
  borderColor: theme.palette.divider,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
  },
}));

const InterviewAnalytics = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0); // 0: Overview, 1: Interviewers, 2: Performance, 3: Quality
  const [timeRange, setTimeRange] = useState('30');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  // Analytics Data
  const analyticsData = {
    overview: {
      totalInterviews: 312,
      completed: 245,
      scheduled: 42,
      cancelled: 25,
      avgDuration: 58,
      successRate: 68,
      avgScore: 78,
      candidateSatisfaction: 4.3,
    },
    trends: {
      interviews: { value: 312, change: 15, trend: 'up' },
      successRate: { value: 68, change: 8, trend: 'up' },
      avgScore: { value: 78, change: 5, trend: 'up' },
      satisfaction: { value: 4.3, change: 3, trend: 'up' },
    },
    outcomes: {
      passed: 167,
      failed: 53,
      onHold: 25,
      passRate: 68,
      failRate: 22,
      onHoldRate: 10,
    },
    byType: [
      {
        type: 'Phone Screening',
        count: 85,
        avgDuration: 28,
        passRate: 75,
        avgScore: 80,
        satisfaction: 4.2,
      },
      {
        type: 'Technical Round',
        count: 95,
        avgDuration: 88,
        passRate: 65,
        avgScore: 76,
        satisfaction: 4.3,
      },
      {
        type: 'Behavioral',
        count: 68,
        avgDuration: 52,
        passRate: 72,
        avgScore: 82,
        satisfaction: 4.5,
      },
      {
        type: 'Final Round',
        count: 42,
        avgDuration: 45,
        passRate: 88,
        avgScore: 85,
        satisfaction: 4.6,
      },
      {
        type: 'Onsite',
        count: 22,
        avgDuration: 180,
        passRate: 70,
        avgScore: 79,
        satisfaction: 4.4,
      },
    ],
    byRound: [
      {
        round: 'Round 1',
        interviews: 245,
        passed: 184,
        failed: 46,
        onHold: 15,
        passRate: 75,
        avgScore: 78,
      },
      {
        round: 'Round 2',
        interviews: 184,
        passed: 138,
        failed: 32,
        onHold: 14,
        passRate: 75,
        avgScore: 80,
      },
      {
        round: 'Round 3',
        interviews: 138,
        passed: 95,
        failed: 28,
        onHold: 15,
        passRate: 69,
        avgScore: 81,
      },
      {
        round: 'Round 4',
        interviews: 95,
        passed: 68,
        failed: 18,
        onHold: 9,
        passRate: 72,
        avgScore: 83,
      },
    ],
    interviewers: [
      {
        id: 1,
        name: 'David Lee',
        role: 'Senior Engineer',
        avatar: 'DL',
        interviews: 45,
        avgDuration: 62,
        avgScore: 82,
        satisfaction: 4.7,
        passRate: 73,
        onTimeRate: 95,
      },
      {
        id: 2,
        name: 'Jennifer Martinez',
        role: 'Product Manager',
        avatar: 'JM',
        interviews: 38,
        avgDuration: 55,
        avgScore: 85,
        satisfaction: 4.8,
        passRate: 76,
        onTimeRate: 92,
      },
      {
        id: 3,
        name: 'Robert Anderson',
        role: 'Engineering Manager',
        avatar: 'RA',
        interviews: 42,
        avgDuration: 58,
        avgScore: 78,
        satisfaction: 4.5,
        passRate: 69,
        onTimeRate: 88,
      },
      {
        id: 4,
        name: 'Sarah Williams',
        role: 'HR Lead',
        avatar: 'SW',
        interviews: 52,
        avgDuration: 32,
        avgScore: 79,
        satisfaction: 4.6,
        passRate: 78,
        onTimeRate: 98,
      },
      {
        id: 5,
        name: 'Mike Johnson',
        role: 'Tech Lead',
        avatar: 'MJ',
        interviews: 35,
        avgDuration: 72,
        avgScore: 80,
        satisfaction: 4.4,
        passRate: 71,
        onTimeRate: 90,
      },
    ],
    questionEffectiveness: [
      {
        question: 'System Design Questions',
        timesAsked: 95,
        avgScore: 76,
        discrimination: 'High',
        effectiveness: 88,
      },
      {
        question: 'Coding Challenges',
        timesAsked: 112,
        avgScore: 74,
        discrimination: 'High',
        effectiveness: 85,
      },
      {
        question: 'Behavioral STAR',
        timesAsked: 156,
        avgScore: 81,
        discrimination: 'Medium',
        effectiveness: 78,
      },
      {
        question: 'Technical Knowledge',
        timesAsked: 134,
        avgScore: 79,
        discrimination: 'High',
        effectiveness: 82,
      },
    ],
    feedbackMetrics: {
      structuredFeedback: 92,
      detailedNotes: 78,
      timelyFeedback: 85,
      actionableInsights: 75,
    },
    timeAnalysis: {
      avgSchedulingTime: 5.2,
      avgWaitTime: 2.8,
      avgInterviewDuration: 58,
      avgFeedbackTime: 1.5,
    },
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={60} />
          <Typography variant="h6" color="text.secondary">
            Loading Analytics...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Link href="/analytics" underline="hover" color="inherit">
              Analytics
            </Link>
            <Typography color="text.primary">Interview Analytics</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Interview Performance Analytics
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Comprehensive insights into interview effectiveness and outcomes
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${analyticsData.overview.completed} Completed`}
                  icon={<CheckCircle />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${analyticsData.outcomes.passRate}% Pass Rate`}
                  icon={<ThumbUp />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${analyticsData.overview.avgScore} Avg Score`}
                  icon={<Star />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <FormControl fullWidth>
                  <Select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: '#fff',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                      '& .MuiSvgIcon-root': { color: '#fff' },
                    }}
                  >
                    <MenuItem value="7">Last 7 Days</MenuItem>
                    <MenuItem value="30">Last 30 Days</MenuItem>
                    <MenuItem value="90">Last 90 Days</MenuItem>
                    <MenuItem value="365">Last Year</MenuItem>
                  </Select>
                </FormControl>
                <Stack direction="row" spacing={1}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Download />}
                    sx={{
                      borderColor: '#fff',
                      color: '#fff',
                      '&:hover': {
                        borderColor: '#fff',
                        bgcolor: 'rgba(255,255,255,0.1)',
                      },
                    }}
                  >
                    Export
                  </Button>
                  <IconButton
                    sx={{
                      borderColor: '#fff',
                      color: '#fff',
                      border: '1px solid',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)',
                      },
                    }}
                  >
                    <Refresh />
                  </IconButton>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: alpha('#9c27b0', 0.1),
                      color: '#9c27b0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <VideoCall />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{analyticsData.trends.interviews.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analyticsData.overview.totalInterviews}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Interviews
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: alpha('#4caf50', 0.1),
                      color: '#4caf50',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ThumbUp />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{analyticsData.trends.successRate.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analyticsData.overview.successRate}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Success Rate
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: alpha('#ff9800', 0.1),
                      color: '#ff9800',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Star />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{analyticsData.trends.avgScore.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analyticsData.overview.avgScore}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Average Score
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <MetricCard>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      bgcolor: alpha('#2196f3', 0.1),
                      color: '#2196f3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <EmojiEvents />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{analyticsData.trends.satisfaction.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {analyticsData.overview.candidateSatisfaction}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Satisfaction
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
            <Tab label="Overview" icon={<Assessment />} iconPosition="start" />
            <Tab label="Interviewers" icon={<Group />} iconPosition="start" />
            <Tab label="Performance" icon={<ShowChart />} iconPosition="start" />
            <Tab label="Quality" icon={<Star />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Overview Tab */}
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {/* Interview Outcomes */}
            <Grid item xs={12} lg={8}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Interview Outcomes
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#4caf50', 0.05) }}>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                        {analyticsData.outcomes.passed}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Passed ({analyticsData.outcomes.passRate}%)
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#f44336', 0.05) }}>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
                        {analyticsData.outcomes.failed}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Failed ({analyticsData.outcomes.failRate}%)
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#ff9800', 0.05) }}>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                        {analyticsData.outcomes.onHold}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        On Hold ({analyticsData.outcomes.onHoldRate}%)
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </SectionCard>

              {/* By Interview Type */}
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Performance by Interview Type
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Type</TableCell>
                        <TableCell align="center">Count</TableCell>
                        <TableCell align="center">Avg Duration</TableCell>
                        <TableCell align="center">Pass Rate</TableCell>
                        <TableCell align="center">Avg Score</TableCell>
                        <TableCell align="center">Satisfaction</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {analyticsData.byType.map((type) => (
                        <TableRow key={type.type}>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {type.type}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip label={type.count} size="small" color="primary" />
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2">{type.avgDuration} min</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                              {type.passRate}%
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {type.avgScore}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                              <Star sx={{ fontSize: 16, color: '#ffc107' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {type.satisfaction}
                              </Typography>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>

              {/* Round Analysis */}
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Round-by-Round Analysis
                </Typography>
                <Stack spacing={2}>
                  {analyticsData.byRound.map((round) => (
                    <Box key={round.round}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {round.round}
                        </Typography>
                        <Stack direction="row" spacing={2}>
                          <Typography variant="caption" color="text.secondary">
                            {round.interviews} interviews
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 600, color: 'success.main' }}>
                            {round.passRate}% pass rate
                          </Typography>
                        </Stack>
                      </Stack>
                      <Stack direction="row" spacing={1}>
                        <Box sx={{ flex: round.passed / round.interviews }}>
                          <LinearProgress
                            variant="determinate"
                            value={100}
                            sx={{ height: 10, borderRadius: '5px 0 0 5px' }}
                            color="success"
                          />
                          <Typography variant="caption" sx={{ display: 'block', mt: 0.5, textAlign: 'center' }}>
                            {round.passed} Passed
                          </Typography>
                        </Box>
                        <Box sx={{ flex: round.failed / round.interviews }}>
                          <LinearProgress
                            variant="determinate"
                            value={100}
                            sx={{ height: 10 }}
                            color="error"
                          />
                          <Typography variant="caption" sx={{ display: 'block', mt: 0.5, textAlign: 'center' }}>
                            {round.failed} Failed
                          </Typography>
                        </Box>
                        <Box sx={{ flex: round.onHold / round.interviews }}>
                          <LinearProgress
                            variant="determinate"
                            value={100}
                            sx={{ height: 10, borderRadius: '0 5px 5px 0' }}
                            color="warning"
                          />
                          <Typography variant="caption" sx={{ display: 'block', mt: 0.5, textAlign: 'center' }}>
                            {round.onHold} Hold
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} lg={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Time Analysis
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Avg Scheduling Time
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {analyticsData.timeAnalysis.avgSchedulingTime} days
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Avg Wait Time
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {analyticsData.timeAnalysis.avgWaitTime} days
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Avg Interview Duration
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {analyticsData.timeAnalysis.avgInterviewDuration} min
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Avg Feedback Time
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {analyticsData.timeAnalysis.avgFeedbackTime} days
                    </Typography>
                  </Box>
                </Stack>
              </SectionCard>

              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Feedback Quality
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Structured Feedback</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {analyticsData.feedbackMetrics.structuredFeedback}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={analyticsData.feedbackMetrics.structuredFeedback}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="success"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Detailed Notes</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {analyticsData.feedbackMetrics.detailedNotes}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={analyticsData.feedbackMetrics.detailedNotes}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="info"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Timely Feedback</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {analyticsData.feedbackMetrics.timelyFeedback}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={analyticsData.feedbackMetrics.timelyFeedback}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="warning"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Actionable Insights</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {analyticsData.feedbackMetrics.actionableInsights}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={analyticsData.feedbackMetrics.actionableInsights}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="error"
                    />
                  </Box>
                </Stack>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {/* Interviewers Tab */}
        {activeTab === 1 && (
          <Grid container spacing={3}>
            {analyticsData.interviewers.map((interviewer) => (
              <Grid item xs={12} md={6} lg={4} key={interviewer.id}>
                <InterviewerCard>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: alpha('#9c27b0', 0.1),
                          color: '#9c27b0',
                          fontWeight: 700,
                        }}
                      >
                        {interviewer.avatar}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {interviewer.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {interviewer.role}
                        </Typography>
                      </Box>
                    </Stack>

                    <Divider />

                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Interviews
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {interviewer.interviews}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Pass Rate
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>
                          {interviewer.passRate}%
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Avg Score
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {interviewer.avgScore}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Satisfaction
                        </Typography>
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <Star sx={{ fontSize: 20, color: '#ffc107' }} />
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {interviewer.satisfaction}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>

                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption">On-Time Rate</Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {interviewer.onTimeRate}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={interviewer.onTimeRate}
                        sx={{ height: 6, borderRadius: 3 }}
                        color="info"
                      />
                    </Box>

                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption">Avg Duration</Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {interviewer.avgDuration} min
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={(interviewer.avgDuration / 120) * 100}
                        sx={{ height: 6, borderRadius: 3 }}
                        color="warning"
                      />
                    </Box>
                  </Stack>
                </InterviewerCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Performance Tab */}
        {activeTab === 2 && (
          <SectionCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Question Effectiveness Analysis
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Question Type</TableCell>
                    <TableCell align="center">Times Asked</TableCell>
                    <TableCell align="center">Avg Score</TableCell>
                    <TableCell align="center">Discrimination</TableCell>
                    <TableCell align="center">Effectiveness</TableCell>
                    <TableCell align="right">Performance</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {analyticsData.questionEffectiveness.map((question) => (
                    <TableRow key={question.question}>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {question.question}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2">{question.timesAsked}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {question.avgScore}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={question.discrimination}
                          size="small"
                          color={question.discrimination === 'High' ? 'success' : 'default'}
                        />
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          {question.effectiveness}%
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <LinearProgress
                          variant="determinate"
                          value={question.effectiveness}
                          sx={{ height: 8, borderRadius: 4, width: 100, ml: 'auto' }}
                          color={question.effectiveness >= 85 ? 'success' : 'info'}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Alert severity="info" icon={<Info />} sx={{ mt: 3 }}>
              <AlertTitle>Performance Insights</AlertTitle>
              System Design and Coding questions show highest discrimination power, effectively identifying top candidates.
            </Alert>
          </SectionCard>
        )}

        {/* Quality Tab */}
        {activeTab === 3 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Interview Quality Metrics
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2">Overall Quality Score</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {analyticsData.overview.avgScore}/100
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={analyticsData.overview.avgScore}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="success"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2">Candidate Satisfaction</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {analyticsData.overview.candidateSatisfaction}/5
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(analyticsData.overview.candidateSatisfaction / 5) * 100}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="info"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2">Success Rate</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {analyticsData.overview.successRate}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={analyticsData.overview.successRate}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="warning"
                    />
                  </Box>
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Top Performing Interviewers
                </Typography>
                <Stack spacing={2}>
                  {analyticsData.interviewers
                    .sort((a, b) => b.satisfaction - a.satisfaction)
                    .slice(0, 3)
                    .map((interviewer, index) => (
                      <Paper
                        key={interviewer.id}
                        sx={{ p: 2, borderRadius: '12px', border: '1px solid', borderColor: 'divider' }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              width: 40,
                              height: 40,
                              bgcolor: alpha('#9c27b0', 0.1),
                              color: '#9c27b0',
                              fontWeight: 700,
                            }}
                          >
                            {index + 1}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {interviewer.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {interviewer.role}
                            </Typography>
                          </Box>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Star sx={{ fontSize: 18, color: '#ffc107' }} />
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {interviewer.satisfaction}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Paper>
                    ))}
                </Stack>
              </SectionCard>
            </Grid>
          </Grid>
        )}
      </Container>
    </PageContainer>
  );
};

export default InterviewAnalytics;