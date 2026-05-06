import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  Stack,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
  LinearProgress,
  Divider,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Rating,
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  TrendingUp,
  TrendingDown,
  Speed,
  CheckCircle,
  Schedule,
  ThumbUp,
  People,
  Assessment,
  Message,
  Visibility,
  TouchApp,
  Star,
  Timer,
  Email,
  Phone,
  VideoCall,
  Forum,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ZAxis,
} from 'recharts';

// ==================== CONSTANTS ====================

const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  chart: {
    blue: '#6366f1',
    purple: '#8b5cf6',
    green: '#10b981',
    orange: '#f59e0b',
    red: '#ef4444',
    cyan: '#06b6d4',
    pink: '#ec4899',
    yellow: '#eab308',
    teal: '#14b8a6',
    indigo: '#6366f1',
    lime: '#84cc16',
    emerald: '#10b981',
  },
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    tertiary: 'rgba(255, 255, 255, 0.5)',
  },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  card: 'linear-gradient(135deg, rgba(102, 102, 255, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
};

const RADIUS = {
  xs: '8px',
  sm: '12px',
  md: '16px',
  lg: '20px',
  xl: '24px',
};

// ==================== MOCK DATA ====================

const OVERALL_METRICS = [
  {
    label: 'Overall Engagement Rate',
    value: '78.4%',
    change: '+12.3%',
    trend: 'up',
    icon: TouchApp,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Avg Response Time',
    value: '4.2 hrs',
    change: '-18.5%',
    trend: 'up',
    icon: Speed,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Interview Completion',
    value: '85.7%',
    change: '+8.9%',
    trend: 'up',
    icon: CheckCircle,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Candidate Satisfaction',
    value: '4.6/5.0',
    change: '+0.3',
    trend: 'up',
    icon: ThumbUp,
    gradient: GRADIENTS.warning,
  },
];

const ENGAGEMENT_TRENDS = [
  { 
    month: 'Jan', 
    applicationRate: 72.3, 
    responseRate: 68.5, 
    interviewRate: 45.2, 
    completionRate: 82.1,
    satisfactionScore: 4.3 
  },
  { 
    month: 'Feb', 
    applicationRate: 74.1, 
    responseRate: 70.2, 
    interviewRate: 47.8, 
    completionRate: 83.4,
    satisfactionScore: 4.4 
  },
  { 
    month: 'Mar', 
    applicationRate: 75.8, 
    responseRate: 72.1, 
    interviewRate: 49.3, 
    completionRate: 84.2,
    satisfactionScore: 4.5 
  },
  { 
    month: 'Apr', 
    applicationRate: 76.9, 
    responseRate: 73.6, 
    interviewRate: 51.2, 
    completionRate: 85.1,
    satisfactionScore: 4.5 
  },
  { 
    month: 'May', 
    applicationRate: 77.5, 
    responseRate: 74.8, 
    interviewRate: 52.7, 
    completionRate: 85.8,
    satisfactionScore: 4.6 
  },
  { 
    month: 'Jun', 
    applicationRate: 78.2, 
    responseRate: 75.9, 
    interviewRate: 53.9, 
    completionRate: 86.3,
    satisfactionScore: 4.6 
  },
  { 
    month: 'Jul', 
    applicationRate: 78.9, 
    responseRate: 76.7, 
    interviewRate: 55.1, 
    completionRate: 86.8,
    satisfactionScore: 4.7 
  },
  { 
    month: 'Aug', 
    applicationRate: 79.3, 
    responseRate: 77.4, 
    interviewRate: 56.3, 
    completionRate: 87.2,
    satisfactionScore: 4.7 
  },
  { 
    month: 'Sep', 
    applicationRate: 79.8, 
    responseRate: 78.1, 
    interviewRate: 57.4, 
    completionRate: 87.6,
    satisfactionScore: 4.8 
  },
  { 
    month: 'Oct', 
    applicationRate: 80.2, 
    responseRate: 78.8, 
    interviewRate: 58.2, 
    completionRate: 88.1,
    satisfactionScore: 4.8 
  },
  { 
    month: 'Nov', 
    applicationRate: 79.7, 
    responseRate: 78.3, 
    interviewRate: 57.9, 
    completionRate: 87.8,
    satisfactionScore: 4.7 
  },
  { 
    month: 'Dec', 
    applicationRate: 79.1, 
    responseRate: 77.6, 
    interviewRate: 57.1, 
    completionRate: 87.3,
    satisfactionScore: 4.7 
  },
];

const APPLICATION_METRICS = [
  {
    metric: 'Applications Received',
    value: 145678,
    change: 18.7,
    quality: 'High',
    conversionRate: 12.5,
  },
  {
    metric: 'Applications Reviewed',
    value: 128945,
    change: 16.3,
    quality: 'High',
    conversionRate: 88.5,
  },
  {
    metric: 'Candidates Shortlisted',
    value: 43567,
    change: 22.4,
    quality: 'High',
    conversionRate: 33.8,
  },
  {
    metric: 'Interview Invites Sent',
    value: 38234,
    change: 20.1,
    quality: 'Medium',
    conversionRate: 87.8,
  },
  {
    metric: 'Interviews Scheduled',
    value: 32456,
    change: 19.5,
    quality: 'Medium',
    conversionRate: 84.9,
  },
  {
    metric: 'Interviews Completed',
    value: 27834,
    change: 17.8,
    quality: 'High',
    conversionRate: 85.7,
  },
];

const RESPONSE_TIME_BREAKDOWN = [
  { timeFrame: '< 1 hour', count: 4567, percentage: 35.2, avgSatisfaction: 4.8 },
  { timeFrame: '1-4 hours', count: 5234, percentage: 40.3, avgSatisfaction: 4.6 },
  { timeFrame: '4-24 hours', count: 2345, percentage: 18.1, avgSatisfaction: 4.3 },
  { timeFrame: '1-3 days', count: 678, percentage: 5.2, avgSatisfaction: 3.9 },
  { timeFrame: '> 3 days', count: 156, percentage: 1.2, avgSatisfaction: 3.2 },
];

const COMPANY_ENGAGEMENT_LEADERBOARD = [
  {
    rank: 1,
    company: 'TechCorp Solutions',
    logo: '🏢',
    engagementScore: 94.5,
    responseTime: 2.3,
    interviewCompletion: 92.1,
    candidateSatisfaction: 4.9,
    activeJobs: 45,
    applicationsProcessed: 8967,
  },
  {
    rank: 2,
    company: 'InnovateTech Inc',
    logo: '💡',
    engagementScore: 92.8,
    responseTime: 2.8,
    interviewCompletion: 90.5,
    candidateSatisfaction: 4.8,
    activeJobs: 38,
    applicationsProcessed: 7234,
  },
  {
    rank: 3,
    company: 'Global Finance Corp',
    logo: '💰',
    engagementScore: 91.3,
    responseTime: 3.1,
    interviewCompletion: 89.8,
    candidateSatisfaction: 4.7,
    activeJobs: 32,
    applicationsProcessed: 6789,
  },
  {
    rank: 4,
    company: 'HealthTech Innovations',
    logo: '🏥',
    engagementScore: 89.7,
    responseTime: 3.5,
    interviewCompletion: 88.4,
    candidateSatisfaction: 4.7,
    activeJobs: 28,
    applicationsProcessed: 5923,
  },
  {
    rank: 5,
    company: 'EduLearn Platform',
    logo: '📚',
    engagementScore: 88.2,
    responseTime: 3.8,
    interviewCompletion: 87.1,
    candidateSatisfaction: 4.6,
    activeJobs: 24,
    applicationsProcessed: 5234,
  },
  {
    rank: 6,
    company: 'CloudNet Services',
    logo: '☁️',
    engagementScore: 86.9,
    responseTime: 4.2,
    interviewCompletion: 85.9,
    candidateSatisfaction: 4.6,
    activeJobs: 21,
    applicationsProcessed: 4567,
  },
  {
    rank: 7,
    company: 'DataHub Analytics',
    logo: '📊',
    engagementScore: 85.4,
    responseTime: 4.6,
    interviewCompletion: 84.5,
    candidateSatisfaction: 4.5,
    activeJobs: 19,
    applicationsProcessed: 4123,
  },
  {
    rank: 8,
    company: 'MediaWorks Studio',
    logo: '🎬',
    engagementScore: 83.7,
    responseTime: 5.1,
    interviewCompletion: 83.2,
    candidateSatisfaction: 4.5,
    activeJobs: 16,
    applicationsProcessed: 3678,
  },
];

const COMMUNICATION_CHANNELS = [
  { channel: 'Email', usage: 8934, percentage: 68.5, responseRate: 82.3, avgTime: '5.2 hrs' },
  { channel: 'SMS/WhatsApp', usage: 2567, percentage: 19.7, responseRate: 91.7, avgTime: '1.3 hrs' },
  { channel: 'Phone Call', usage: 945, percentage: 7.2, responseRate: 95.4, avgTime: '0.5 hrs' },
  { channel: 'In-App Notification', usage: 601, percentage: 4.6, responseRate: 76.8, avgTime: '8.1 hrs' },
];

const CANDIDATE_SATISFACTION_BREAKDOWN = [
  {
    aspect: 'Application Process',
    score: 4.7,
    reviews: 12456,
    trend: 8.3,
    topFeedback: 'Easy to use',
  },
  {
    aspect: 'Communication Quality',
    score: 4.6,
    reviews: 11234,
    trend: 12.5,
    topFeedback: 'Prompt responses',
  },
  {
    aspect: 'Interview Experience',
    score: 4.8,
    reviews: 9876,
    trend: 6.7,
    topFeedback: 'Professional setup',
  },
  {
    aspect: 'Response Time',
    score: 4.5,
    reviews: 10234,
    trend: 15.2,
    topFeedback: 'Fast feedback',
  },
  {
    aspect: 'Overall Platform',
    score: 4.6,
    reviews: 13567,
    trend: 9.8,
    topFeedback: 'User-friendly',
  },
  {
    aspect: 'Transparency',
    score: 4.4,
    reviews: 8923,
    trend: 11.3,
    topFeedback: 'Clear process',
  },
];

const INTERVIEW_COMPLETION_FACTORS = [
  { factor: 'Scheduling Flexibility', impact: 92, correlation: 0.87 },
  { factor: 'Clear Instructions', impact: 89, correlation: 0.83 },
  { factor: 'Technical Support', impact: 85, correlation: 0.78 },
  { factor: 'Advance Notice', impact: 88, correlation: 0.81 },
  { factor: 'Platform Reliability', impact: 91, correlation: 0.85 },
  { factor: 'Interviewer Availability', impact: 86, correlation: 0.79 },
];

const ENGAGEMENT_BY_JOB_TYPE = [
  { type: 'Full-time', applications: 98234, engagement: 82.5, completion: 87.3, satisfaction: 4.7 },
  { type: 'Contract', applications: 23456, engagement: 76.8, completion: 81.4, satisfaction: 4.5 },
  { type: 'Part-time', applications: 12345, engagement: 71.2, completion: 78.9, satisfaction: 4.4 },
  { type: 'Internship', applications: 5678, engagement: 85.9, completion: 89.2, satisfaction: 4.8 },
];

const EMPLOYER_ACTIVITY_METRICS = [
  {
    activity: 'Daily Active Employers',
    count: 1247,
    change: 15.3,
    peak: 'Oct 15, 2024',
  },
  {
    activity: 'Jobs Posted This Month',
    count: 2358,
    change: 18.7,
    peak: 'Sep 2024',
  },
  {
    activity: 'Candidate Reviews',
    count: 34567,
    change: 22.4,
    peak: 'Oct 2024',
  },
  {
    activity: 'Interview Schedules Created',
    count: 12456,
    change: 19.8,
    peak: 'Oct 2024',
  },
];

const ENGAGEMENT_HEATMAP_DATA = [
  { day: 'Mon', hour0: 45, hour4: 32, hour8: 89, hour12: 95, hour16: 87, hour20: 56 },
  { day: 'Tue', hour0: 43, hour4: 35, hour8: 92, hour12: 98, hour16: 91, hour20: 58 },
  { day: 'Wed', hour0: 41, hour4: 38, hour8: 94, hour12: 99, hour16: 93, hour20: 61 },
  { day: 'Thu', hour0: 44, hour4: 36, hour8: 91, hour12: 97, hour16: 89, hour20: 57 },
  { day: 'Fri', hour0: 46, hour4: 34, hour8: 88, hour12: 94, hour16: 85, hour20: 54 },
  { day: 'Sat', hour0: 28, hour4: 21, hour8: 52, hour12: 68, hour16: 61, hour20: 42 },
  { day: 'Sun', hour0: 25, hour4: 19, hour8: 48, hour12: 63, hour16: 57, hour20: 38 },
];

const NPS_DISTRIBUTION = [
  { category: 'Promoters (9-10)', count: 8934, percentage: 68.5, color: COLORS.chart.green },
  { category: 'Passives (7-8)', count: 2567, percentage: 19.7, color: COLORS.chart.yellow },
  { category: 'Detractors (0-6)', count: 1534, percentage: 11.8, color: COLORS.chart.red },
];

// ==================== STYLED COMPONENTS ====================

const MetricCard = ({ metric }) => (
  <Card
    sx={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: RADIUS.md,
      p: 3,
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 40px rgba(102, 102, 255, 0.15)',
        border: '1px solid rgba(102, 102, 255, 0.3)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: metric.gradient,
      },
    }}
  >
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
      <Box>
        <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem', mb: 1 }}>
          {metric.label}
        </Typography>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
          {metric.value}
        </Typography>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          {metric.trend === 'up' ? (
            <TrendingUp sx={{ fontSize: 16, color: COLORS.success }} />
          ) : (
            <TrendingDown sx={{ fontSize: 16, color: COLORS.error }} />
          )}
          <Typography
            sx={{
              fontSize: '0.875rem',
              color: metric.trend === 'up' ? COLORS.success : COLORS.error,
              fontWeight: 600,
            }}
          >
            {metric.change}
          </Typography>
        </Stack>
      </Box>
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: RADIUS.sm,
          background: metric.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <metric.icon sx={{ fontSize: 28, color: '#fff' }} />
      </Box>
    </Stack>
  </Card>
);

const ChartCard = ({ children }) => (
  <Card
    sx={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: RADIUS.md,
      p: 3,
      height: '100%',
    }}
  >
    {children}
  </Card>
);

// ==================== MAIN COMPONENT ====================

const Engagement = () => {
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    console.log('Exporting engagement data...');
  };

  const handleRefresh = () => {
    console.log('Refreshing data...');
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            💼 Company Engagement Analytics
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Comprehensive insights into employer and candidate engagement metrics
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <ToggleButtonGroup
            value={timeRange}
            exclusive
            onChange={(e, value) => value && setTimeRange(value)}
            sx={{
              '& .MuiToggleButton-root': {
                color: COLORS.text.secondary,
                borderColor: 'rgba(255, 255, 255, 0.1)',
                '&.Mui-selected': {
                  background: GRADIENTS.primary,
                  color: '#fff',
                  '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
                },
              },
            }}
          >
            <ToggleButton value="6m">6M</ToggleButton>
            <ToggleButton value="12m">12M</ToggleButton>
            <ToggleButton value="ytd">YTD</ToggleButton>
            <ToggleButton value="all">All</ToggleButton>
          </ToggleButtonGroup>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={handleRefresh}
            sx={{
              borderColor: 'rgba(255, 255, 255, 0.1)',
              color: '#fff',
              '&:hover': {
                borderColor: 'rgba(102, 102, 255, 0.5)',
                background: 'rgba(102, 102, 255, 0.1)',
              },
            }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<FileDownload />}
            onClick={handleExport}
            sx={{
              background: GRADIENTS.primary,
              '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
            }}
          >
            Export Report
          </Button>
        </Stack>
      </Stack>

      {/* Overall Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {OVERALL_METRICS.map((metric, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <MetricCard metric={metric} />
          </Grid>
        ))}
      </Grid>

      {/* Main Engagement Trends */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Engagement Metrics Trends
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={ENGAGEMENT_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="applicationRate"
                  fill={COLORS.chart.blue}
                  stroke={COLORS.chart.blue}
                  fillOpacity={0.2}
                  name="Application Rate %"
                />
                <Line
                  type="monotone"
                  dataKey="responseRate"
                  stroke={COLORS.chart.green}
                  strokeWidth={3}
                  name="Response Rate %"
                  dot={{ fill: COLORS.chart.green, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="interviewRate"
                  stroke={COLORS.chart.purple}
                  strokeWidth={2}
                  name="Interview Rate %"
                  dot={{ fill: COLORS.chart.purple, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="completionRate"
                  stroke={COLORS.chart.orange}
                  strokeWidth={2}
                  name="Completion Rate %"
                  dot={{ fill: COLORS.chart.orange, r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Application Funnel Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Application Funnel Performance
            </Typography>
            <Stack spacing={2.5}>
              {APPLICATION_METRICS.map((item, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Box
                        sx={{
                          width: 8,
                          height: 40,
                          borderRadius: RADIUS.xs,
                          background: GRADIENTS.primary,
                        }}
                      />
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{item.metric}</Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Quality: {item.quality} • Conversion: {item.conversionRate}%
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                        {item.value.toLocaleString()}
                      </Typography>
                      <Chip
                        label={`+${item.change}%`}
                        icon={<TrendingUp sx={{ fontSize: 12 }} />}
                        size="small"
                        sx={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: COLORS.success,
                          fontWeight: 600,
                        }}
                      />
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={item.conversionRate}
                    sx={{
                      height: 6,
                      borderRadius: RADIUS.xs,
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiLinearProgress-bar': {
                        background: GRADIENTS.primary,
                        borderRadius: RADIUS.xs,
                      },
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Response Time & Communication Channels */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Response Time Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={RESPONSE_TIME_BREAKDOWN}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="timeFrame" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Bar dataKey="count" fill={COLORS.chart.green} radius={[8, 8, 0, 0]}>
                  {RESPONSE_TIME_BREAKDOWN.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        index === 0
                          ? COLORS.chart.green
                          : index === 1
                          ? COLORS.chart.blue
                          : index === 2
                          ? COLORS.chart.yellow
                          : index === 3
                          ? COLORS.chart.orange
                          : COLORS.chart.red
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.05)' }} />
            <Stack spacing={1.5}>
              {RESPONSE_TIME_BREAKDOWN.map((time, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                    {time.timeFrame}
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                      {time.percentage}%
                    </Typography>
                    <Rating value={time.avgSatisfaction} precision={0.1} size="small" readOnly />
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Communication Channel Performance
            </Typography>
            <Stack spacing={2.5} sx={{ mt: 2 }}>
              {COMMUNICATION_CHANNELS.map((channel, index) => {
                const icons = {
                  Email: <Email sx={{ fontSize: 20, color: COLORS.chart.blue }} />,
                  'SMS/WhatsApp': <Message sx={{ fontSize: 20, color: COLORS.chart.green }} />,
                  'Phone Call': <Phone sx={{ fontSize: 20, color: COLORS.chart.orange }} />,
                  'In-App Notification': <Forum sx={{ fontSize: 20, color: COLORS.chart.purple }} />,
                };
                return (
                  <Box key={index}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: RADIUS.sm,
                            background: 'rgba(102, 102, 255, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {icons[channel.channel]}
                        </Box>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {channel.channel}
                          </Typography>
                          <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                            Avg Response: {channel.avgTime}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack spacing={0.5} alignItems="flex-end">
                        <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                          {channel.usage.toLocaleString()} ({channel.percentage}%)
                        </Typography>
                        <Chip
                          label={`${channel.responseRate}% Response`}
                          size="small"
                          sx={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: COLORS.success,
                            fontSize: '0.75rem',
                            fontWeight: 600,
                          }}
                        />
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={channel.responseRate}
                      sx={{
                        height: 4,
                        borderRadius: RADIUS.xs,
                        background: 'rgba(255, 255, 255, 0.05)',
                        '& .MuiLinearProgress-bar': {
                          background:
                            channel.responseRate >= 90
                              ? GRADIENTS.success
                              : channel.responseRate >= 80
                              ? GRADIENTS.info
                              : GRADIENTS.warning,
                          borderRadius: RADIUS.xs,
                        },
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Candidate Satisfaction & NPS */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Candidate Satisfaction Breakdown
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={CANDIDATE_SATISFACTION_BREAKDOWN} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" domain={[0, 5]} stroke={COLORS.text.secondary} />
                <YAxis dataKey="aspect" type="category" stroke={COLORS.text.secondary} width={150} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Bar dataKey="score" fill={COLORS.chart.purple} radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.05)' }} />
            <Grid container spacing={2}>
              {CANDIDATE_SATISFACTION_BREAKDOWN.map((aspect, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Rating value={aspect.score} precision={0.1} readOnly />
                    <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary, mt: 0.5 }}>
                      {aspect.reviews.toLocaleString()} reviews
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      "{aspect.topFeedback}"
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={4}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Net Promoter Score (NPS)
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={NPS_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="count"
                >
                  {NPS_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.05)' }} />
            <Stack spacing={1.5}>
              {NPS_DISTRIBUTION.map((nps, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: nps.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {nps.category}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                    {nps.percentage}%
                  </Typography>
                </Stack>
              ))}
            </Stack>
            <Box sx={{ textAlign: 'center', mt: 3, p: 2, background: 'rgba(16, 185, 129, 0.1)', borderRadius: RADIUS.sm }}>
              <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary, mb: 0.5 }}>
                Overall NPS Score
              </Typography>
              <Typography variant="h3" sx={{ color: COLORS.success, fontWeight: 700 }}>
                +57
              </Typography>
            </Box>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Interview Completion Factors */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Interview Completion Success Factors
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={INTERVIEW_COMPLETION_FACTORS}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="factor" stroke={COLORS.text.secondary} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke={COLORS.text.secondary} />
                <Radar
                  name="Impact Score"
                  dataKey="impact"
                  stroke={COLORS.chart.purple}
                  fill={COLORS.chart.purple}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Engagement by Job Type
            </Typography>
            <Stack spacing={2.5}>
              {ENGAGEMENT_BY_JOB_TYPE.map((job, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{job.type}</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Applications
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {job.applications.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Engagement
                        </Typography>
                        <Typography sx={{ color: COLORS.primary, fontWeight: 600 }}>
                          {job.engagement}%
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Box sx={{ textAlign: 'center', p: 1, background: 'rgba(102, 102, 255, 0.05)', borderRadius: RADIUS.xs }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                          Completion
                        </Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {job.completion}%
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ textAlign: 'center', p: 1, background: 'rgba(102, 102, 255, 0.05)', borderRadius: RADIUS.xs }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                          Satisfaction
                        </Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {job.satisfaction}/5.0
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Employer Activity Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Employer Activity Metrics
            </Typography>
            <Grid container spacing={3}>
              {EMPLOYER_ACTIVITY_METRICS.map((activity, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 3,
                      textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(102, 102, 255, 0.1)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem', mb: 1 }}>
                      {activity.activity}
                    </Typography>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                      {activity.count.toLocaleString()}
                    </Typography>
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5} sx={{ mb: 1 }}>
                      <TrendingUp sx={{ fontSize: 14, color: COLORS.success }} />
                      <Typography sx={{ color: COLORS.success, fontWeight: 600, fontSize: '0.875rem' }}>
                        +{activity.change}%
                      </Typography>
                    </Stack>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      Peak: {activity.peak}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Company Engagement Leaderboard */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              🏆 Top Companies by Engagement Score
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ background: 'rgba(102, 102, 255, 0.05)' }}>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Rank
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Company
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Engagement Score
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Response Time
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Interview Completion
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Satisfaction
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Active Jobs
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      Applications
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {COMPANY_ENGAGEMENT_LEADERBOARD.map((company) => (
                    <TableRow
                      key={company.rank}
                      sx={{
                        '&:hover': {
                          background: 'rgba(102, 102, 255, 0.05)',
                        },
                      }}
                    >
                      <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              background: company.rank <= 3 ? GRADIENTS.warning : GRADIENTS.primary,
                              fontSize: '0.875rem',
                              fontWeight: 700,
                            }}
                          >
                            #{company.rank}
                          </Avatar>
                          {company.rank <= 3 && <Star sx={{ fontSize: 20, color: COLORS.warning }} />}
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ background: GRADIENTS.primary }}>{company.logo}</Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>{company.company}</Typography>
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                            {company.engagementScore}%
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={company.engagementScore}
                            sx={{
                              height: 4,
                              borderRadius: RADIUS.xs,
                              background: 'rgba(255, 255, 255, 0.1)',
                              '& .MuiLinearProgress-bar': {
                                background:
                                  company.engagementScore >= 90
                                    ? GRADIENTS.success
                                    : company.engagementScore >= 80
                                    ? GRADIENTS.info
                                    : GRADIENTS.warning,
                                borderRadius: RADIUS.xs,
                              },
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <Chip
                          label={`${company.responseTime} hrs`}
                          size="small"
                          icon={<Timer sx={{ fontSize: 12 }} />}
                          sx={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: COLORS.success,
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        {company.interviewCompletion}%
                      </TableCell>
                      <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <Rating value={company.candidateSatisfaction} precision={0.1} size="small" readOnly />
                      </TableCell>
                      <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        {company.activeJobs}
                      </TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        {company.applicationsProcessed.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </ChartCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Engagement;