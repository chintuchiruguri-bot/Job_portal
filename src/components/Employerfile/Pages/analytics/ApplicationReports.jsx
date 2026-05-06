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
  TextField,
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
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
  InputAdornment,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assessment,
  TrendingUp,
  TrendingDown,
  People,
  Description,
  Timeline,
  Schedule,
  LocationOn,
  Public,
  School,
  Work,
  Language,
  Person,
  Group,
  CheckCircle,
  Cancel,
  HourglassEmpty,
  Star,
  ThumbUp,
  Flag,
  Refresh,
  Download,
  Share,
  FilterList,
  DateRange,
  CalendarToday,
  Search,
  Info,
  Warning,
  ArrowUpward,
  ArrowDownward,
  ShowChart,
  BarChart,
  PieChart,
  DonutLarge,
  Insights,
  AutoGraph,
  CompareArrows,
  PersonAdd,
  Speed,
  AttachMoney,
  Timer,
  EmojiEvents,
  Leaderboard,
  CategoryOutlined,
  WorkOutline,
  BusinessCenter,
  Percent,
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
  background: `linear-gradient(135deg, #2196f3 0%, #1976d2 100%)`,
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

const StatusChip = styled(Chip)(({ status, theme }) => {
  const statusColors = {
    pending: { bg: '#ff9800', color: '#fff' },
    reviewed: { bg: '#2196f3', color: '#fff' },
    shortlisted: { bg: '#9c27b0', color: '#fff' },
    rejected: { bg: '#f44336', color: '#fff' },
    hired: { bg: '#4caf50', color: '#fff' },
  };

  const color = statusColors[status] || statusColors.pending;

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const ApplicationReports = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0); // 0: Overview, 1: Demographics, 2: Geography, 3: Quality
  const [timeRange, setTimeRange] = useState('30');
  const [jobFilter, setJobFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Application Data
  const reportData = {
    overview: {
      totalApplications: 1250,
      newApplications: 185,
      pendingReview: 325,
      reviewed: 580,
      shortlisted: 245,
      rejected: 450,
      hired: 45,
      avgResponseTime: 2.5,
    },
    trends: {
      applications: { value: 1250, change: 18, trend: 'up' },
      responseTime: { value: 2.5, change: -12, trend: 'up' },
      conversionRate: { value: 3.6, change: 5, trend: 'up' },
      qualityScore: { value: 78, change: 3, trend: 'up' },
    },
    timeSeries: [
      { week: 'Week 1', applications: 280, reviewed: 245, shortlisted: 58 },
      { week: 'Week 2', applications: 295, reviewed: 268, shortlisted: 62 },
      { week: 'Week 3', applications: 310, reviewed: 285, shortlisted: 68 },
      { week: 'Week 4', applications: 365, reviewed: 310, shortlisted: 72 },
    ],
    byJob: [
      { 
        job: 'Senior Full Stack Developer', 
        applications: 450, 
        shortlisted: 95, 
        hired: 18, 
        avgQuality: 82,
        conversionRate: 4.0,
        avgTimeToHire: 28,
      },
      { 
        job: 'Product Manager', 
        applications: 280, 
        shortlisted: 68, 
        hired: 12, 
        avgQuality: 85,
        conversionRate: 4.3,
        avgTimeToHire: 25,
      },
      { 
        job: 'UX Designer', 
        applications: 220, 
        shortlisted: 48, 
        hired: 8, 
        avgQuality: 78,
        conversionRate: 3.6,
        avgTimeToHire: 24,
      },
      { 
        job: 'Data Scientist', 
        applications: 180, 
        shortlisted: 42, 
        hired: 5, 
        avgQuality: 88,
        conversionRate: 2.8,
        avgTimeToHire: 32,
      },
      { 
        job: 'DevOps Engineer', 
        applications: 120, 
        shortlisted: 28, 
        hired: 4, 
        avgQuality: 80,
        conversionRate: 3.3,
        avgTimeToHire: 30,
      },
    ],
    demographics: {
      experience: {
        'Entry (0-2 years)': 28,
        'Mid (3-5 years)': 35,
        'Senior (6-10 years)': 25,
        'Lead (10+ years)': 12,
      },
      education: {
        'High School': 8,
        'Bachelor\'s': 45,
        'Master\'s': 35,
        'PhD': 12,
      },
      skills: [
        { name: 'JavaScript', count: 420, percentage: 75 },
        { name: 'React', count: 385, percentage: 68 },
        { name: 'Python', count: 340, percentage: 60 },
        { name: 'Node.js', count: 310, percentage: 55 },
        { name: 'SQL', count: 295, percentage: 52 },
        { name: 'AWS', count: 280, percentage: 50 },
      ],
    },
    geography: {
      topCities: [
        { city: 'San Francisco, CA', applications: 285, percentage: 23 },
        { city: 'New York, NY', applications: 240, percentage: 19 },
        { city: 'Seattle, WA', applications: 185, percentage: 15 },
        { city: 'Austin, TX', applications: 155, percentage: 12 },
        { city: 'Boston, MA', applications: 130, percentage: 10 },
        { city: 'Other', applications: 255, percentage: 21 },
      ],
      remote: {
        remoteOnly: 45,
        hybrid: 35,
        onsite: 20,
      },
    },
    quality: {
      scoreDistribution: {
        'Excellent (90-100)': 18,
        'Good (80-89)': 32,
        'Average (70-79)': 28,
        'Below Average (60-69)': 15,
        'Poor (<60)': 7,
      },
      topSources: [
        { source: 'LinkedIn', applications: 450, avgQuality: 85, conversionRate: 4.2 },
        { source: 'Company Website', applications: 320, avgQuality: 88, conversionRate: 4.8 },
        { source: 'Referrals', applications: 180, avgQuality: 92, conversionRate: 6.5 },
        { source: 'Indeed', applications: 280, avgQuality: 75, conversionRate: 3.2 },
      ],
      matchScore: {
        high: 35,
        medium: 45,
        low: 20,
      },
    },
    statusBreakdown: [
      { status: 'Pending Review', count: 325, percentage: 26 },
      { status: 'Under Review', count: 280, percentage: 22 },
      { status: 'Reviewed', count: 300, percentage: 24 },
      { status: 'Shortlisted', count: 245, percentage: 20 },
      { status: 'Rejected', count: 100, percentage: 8 },
    ],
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
            Loading Reports...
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
            <Typography color="text.primary">Application Reports</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Application Analytics
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Comprehensive insights into your application pipeline
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${reportData.overview.totalApplications} Applications`}
                  icon={<Description />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${reportData.overview.shortlisted} Shortlisted`}
                  icon={<Star />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${reportData.trends.conversionRate.value}% Conversion`}
                  icon={<TrendingUp />}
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
                      bgcolor: alpha('#2196f3', 0.1),
                      color: '#2196f3',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Description />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{reportData.trends.applications.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {reportData.overview.totalApplications}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Applications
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
                    <Timer />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{Math.abs(reportData.trends.responseTime.change)}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {reportData.overview.avgResponseTime}d
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg Response Time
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
                      bgcolor: alpha('#9c27b0', 0.1),
                      color: '#9c27b0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Percent />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{reportData.trends.conversionRate.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {reportData.trends.conversionRate.value}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Conversion Rate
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
                    <Typography variant="caption">{reportData.trends.qualityScore.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {reportData.trends.qualityScore.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Quality Score
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
            <Tab label="Overview" icon={<Assessment />} iconPosition="start" />
            <Tab label="Demographics" icon={<People />} iconPosition="start" />
            <Tab label="Geography" icon={<LocationOn />} iconPosition="start" />
            <Tab label="Quality" icon={<Star />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Overview Tab */}
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {/* Application Status */}
            <Grid item xs={12} lg={8}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Application Status Breakdown
                </Typography>
                <Stack spacing={2}>
                  {reportData.statusBreakdown.map((item) => (
                    <Box key={item.status}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2">{item.status}</Typography>
                        <Stack direction="row" spacing={2}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {item.count}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ({item.percentage}%)
                          </Typography>
                        </Stack>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={item.percentage}
                        sx={{ height: 10, borderRadius: 5 }}
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>

              {/* Applications by Job */}
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Applications by Job Position
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Job Title</TableCell>
                        <TableCell align="center">Applications</TableCell>
                        <TableCell align="center">Shortlisted</TableCell>
                        <TableCell align="center">Hired</TableCell>
                        <TableCell align="center">Conv. Rate</TableCell>
                        <TableCell align="center">Quality</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {reportData.byJob.map((job) => (
                        <TableRow key={job.job}>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {job.job}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2">{job.applications}</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip label={job.shortlisted} size="small" color="primary" />
                          </TableCell>
                          <TableCell align="center">
                            <Chip label={job.hired} size="small" color="success" />
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                              {job.conversionRate}%
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                              <Star sx={{ fontSize: 16, color: '#ffc107' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.avgQuality}
                              </Typography>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>

              {/* Weekly Trend */}
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Weekly Application Trend
                </Typography>
                <Stack spacing={3}>
                  {reportData.timeSeries.map((week) => (
                    <Box key={week.week}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        {week.week}
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={4}>
                          <Stack spacing={0.5}>
                            <Typography variant="caption" color="text.secondary">
                              Applications
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={(week.applications / 400) * 100}
                              sx={{ height: 8, borderRadius: 4 }}
                            />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {week.applications}
                            </Typography>
                          </Stack>
                        </Grid>
                        <Grid item xs={4}>
                          <Stack spacing={0.5}>
                            <Typography variant="caption" color="text.secondary">
                              Reviewed
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={(week.reviewed / 400) * 100}
                              sx={{ height: 8, borderRadius: 4 }}
                              color="info"
                            />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {week.reviewed}
                            </Typography>
                          </Stack>
                        </Grid>
                        <Grid item xs={4}>
                          <Stack spacing={0.5}>
                            <Typography variant="caption" color="text.secondary">
                              Shortlisted
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={(week.shortlisted / 80) * 100}
                              sx={{ height: 8, borderRadius: 4 }}
                              color="success"
                            />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {week.shortlisted}
                            </Typography>
                          </Stack>
                        </Grid>
                      </Grid>
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} lg={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Quick Stats
                </Typography>
                <Stack spacing={2}>
                  <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#2196f3', 0.05) }}>
                    <Typography variant="caption" color="text.secondary">
                      New This Week
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                      {reportData.overview.newApplications}
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#ff9800', 0.05) }}>
                    <Typography variant="caption" color="text.secondary">
                      Pending Review
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'warning.main' }}>
                      {reportData.overview.pendingReview}
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#9c27b0', 0.05) }}>
                    <Typography variant="caption" color="text.secondary">
                      Shortlisted
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                      {reportData.overview.shortlisted}
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#4caf50', 0.05) }}>
                    <Typography variant="caption" color="text.secondary">
                      Hired
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                      {reportData.overview.hired}
                    </Typography>
                  </Paper>
                </Stack>
              </SectionCard>

              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Filters
                </Typography>
                <Stack spacing={2}>
                  <FormControl fullWidth>
                    <InputLabel>Job Position</InputLabel>
                    <Select
                      value={jobFilter}
                      label="Job Position"
                      onChange={(e) => setJobFilter(e.target.value)}
                    >
                      <MenuItem value="all">All Positions</MenuItem>
                      {reportData.byJob.map((job) => (
                        <MenuItem key={job.job} value={job.job}>
                          {job.job}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={statusFilter}
                      label="Status"
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <MenuItem value="all">All Statuses</MenuItem>
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="reviewed">Reviewed</MenuItem>
                      <MenuItem value="shortlisted">Shortlisted</MenuItem>
                      <MenuItem value="rejected">Rejected</MenuItem>
                    </Select>
                  </FormControl>
                  <Button variant="contained" fullWidth startIcon={<FilterList />}>
                    Apply Filters
                  </Button>
                </Stack>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {/* Demographics Tab */}
        {activeTab === 1 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Experience Level
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(reportData.demographics.experience).map(([level, percentage]) => (
                    <Box key={level}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2">{level}</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{ height: 10, borderRadius: 5 }}
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Education Level
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(reportData.demographics.education).map(([level, percentage]) => (
                    <Box key={level}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2">{level}</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{ height: 10, borderRadius: 5 }}
                        color="info"
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Top Skills in Applications
                </Typography>
                <Grid container spacing={2}>
                  {reportData.demographics.skills.map((skill) => (
                    <Grid item xs={12} sm={6} md={4} key={skill.name}>
                      <Paper sx={{ p: 2, borderRadius: '12px', border: '1px solid', borderColor: 'divider' }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {skill.name}
                          </Typography>
                          <Chip label={skill.count} size="small" color="primary" />
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={skill.percentage}
                          sx={{ height: 8, borderRadius: 4 }}
                          color="success"
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                          {skill.percentage}% of applicants
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {/* Geography Tab */}
        {activeTab === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Top Cities
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>City</TableCell>
                        <TableCell align="center">Applications</TableCell>
                        <TableCell align="center">Percentage</TableCell>
                        <TableCell align="right">Distribution</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {reportData.geography.topCities.map((city, index) => (
                        <TableRow key={city.city}>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Avatar
                                sx={{
                                  width: 32,
                                  height: 32,
                                  bgcolor: alpha('#2196f3', 0.1),
                                  color: '#2196f3',
                                  fontWeight: 700,
                                  fontSize: '0.875rem',
                                }}
                              >
                                {index + 1}
                              </Avatar>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {city.city}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2">{city.applications}</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                              {city.percentage}%
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <LinearProgress
                              variant="determinate"
                              value={city.percentage * 4}
                              sx={{ height: 8, borderRadius: 4, width: 100, ml: 'auto' }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>
            </Grid>

            <Grid item xs={12} md={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Work Preference
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(reportData.geography.remote).map(([type, percentage]) => (
                    <Box key={type}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {type.replace(/([A-Z])/g, ' $1').trim()}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{ height: 12, borderRadius: 6 }}
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>

              <Alert severity="info" icon={<Info />} sx={{ mt: 2 }}>
                <AlertTitle>Geographic Insights</AlertTitle>
                45% of applicants prefer remote work arrangements
              </Alert>
            </Grid>
          </Grid>
        )}

        {/* Quality Tab */}
        {activeTab === 3 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Quality Score Distribution
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(reportData.quality.scoreDistribution).map(([range, percentage]) => (
                    <Box key={range}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2">{range}</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{ height: 10, borderRadius: 5 }}
                        color={
                          range.includes('Excellent') ? 'success' :
                          range.includes('Good') ? 'info' :
                          range.includes('Average') ? 'warning' :
                          'error'
                        }
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Match Score Distribution
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(reportData.quality.matchScore).map(([level, percentage]) => (
                    <Box key={level}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {level} Match
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {percentage}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{ height: 10, borderRadius: 5 }}
                        color={
                          level === 'high' ? 'success' :
                          level === 'medium' ? 'info' :
                          'warning'
                        }
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Quality by Source
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Source</TableCell>
                        <TableCell align="center">Applications</TableCell>
                        <TableCell align="center">Avg Quality</TableCell>
                        <TableCell align="center">Conversion Rate</TableCell>
                        <TableCell align="right">Performance</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {reportData.quality.topSources.map((source) => (
                        <TableRow key={source.source}>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {source.source}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2">{source.applications}</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                              <Star sx={{ fontSize: 16, color: '#ffc107' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {source.avgQuality}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                              {source.conversionRate}%
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Chip
                              label={source.avgQuality >= 85 ? 'Excellent' : source.avgQuality >= 75 ? 'Good' : 'Average'}
                              size="small"
                              color={source.avgQuality >= 85 ? 'success' : source.avgQuality >= 75 ? 'info' : 'default'}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>
            </Grid>
          </Grid>
        )}
      </Container>
    </PageContainer>
  );
};

export default ApplicationReports;