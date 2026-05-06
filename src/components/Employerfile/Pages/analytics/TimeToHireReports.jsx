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
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  AccessTime,
  Timer,
  Schedule,
  Speed,
  TrendingUp,
  TrendingDown,
  Timeline,
  ShowChart,
  BarChart,
  Assessment,
  CompareArrows,
  Flag,
  Warning,
  CheckCircle,
  HourglassEmpty,
  ArrowUpward,
  ArrowDownward,
  Refresh,
  Download,
  FilterList,
  DateRange,
  Info,
  Business,
  Group,
  Person,
  Work,
  LocationOn,
  CategoryOutlined,
  Functions,
  Leaderboard,
  Insights,
  AutoGraph,
  PieChart,
  DonutLarge,
  Analytics,
  CalendarToday,
  EventNote,
  WatchLater,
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
  background: `linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)`,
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

const StageCard = styled(Paper)(({ theme, isBottleneck }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  border: '2px solid',
  borderColor: isBottleneck ? theme.palette.error.main : theme.palette.divider,
  backgroundColor: isBottleneck ? alpha(theme.palette.error.main, 0.05) : 'transparent',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
  },
}));

const TimeToHireReports = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0); // 0: Overview, 1: Stages, 2: Departments, 3: Trends
  const [timeRange, setTimeRange] = useState('90');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  // Time to Hire Data
  const timeData = {
    overview: {
      avgTimeToHire: 28,
      medianTimeToHire: 24,
      minTimeToHire: 12,
      maxTimeToHire: 65,
      industryAverage: 35,
      targetTimeToHire: 25,
    },
    trends: {
      timeToHire: { value: 28, change: -12, trend: 'up', previousValue: 32 },
      velocity: { value: 3.2, change: 18, trend: 'up', previousValue: 2.7 },
      bottlenecks: { value: 3, change: -25, trend: 'up', previousValue: 4 },
      efficiency: { value: 82, change: 8, trend: 'up', previousValue: 76 },
    },
    stages: [
      {
        id: 1,
        name: 'Application to Screening',
        avgDays: 3,
        minDays: 1,
        maxDays: 7,
        targetDays: 2,
        isBottleneck: false,
        efficiency: 85,
        completionRate: 92,
      },
      {
        id: 2,
        name: 'Screening to First Interview',
        avgDays: 5,
        minDays: 2,
        maxDays: 12,
        targetDays: 4,
        isBottleneck: false,
        efficiency: 78,
        completionRate: 88,
      },
      {
        id: 3,
        name: 'First to Second Interview',
        avgDays: 8,
        minDays: 3,
        maxDays: 18,
        targetDays: 5,
        isBottleneck: true,
        efficiency: 62,
        completionRate: 75,
      },
      {
        id: 4,
        name: 'Final Interview to Offer',
        avgDays: 6,
        minDays: 2,
        maxDays: 15,
        targetDays: 3,
        isBottleneck: true,
        efficiency: 68,
        completionRate: 82,
      },
      {
        id: 5,
        name: 'Offer to Acceptance',
        avgDays: 6,
        minDays: 1,
        maxDays: 14,
        targetDays: 5,
        isBottleneck: false,
        efficiency: 88,
        completionRate: 85,
      },
    ],
    byDepartment: [
      {
        department: 'Engineering',
        avgTimeToHire: 32,
        medianTimeToHire: 28,
        hires: 24,
        velocity: 3.5,
        efficiency: 78,
        trend: 'down',
        change: -8,
      },
      {
        department: 'Product',
        avgTimeToHire: 28,
        medianTimeToHire: 25,
        hires: 12,
        velocity: 3.8,
        efficiency: 82,
        trend: 'up',
        change: -15,
      },
      {
        department: 'Design',
        avgTimeToHire: 24,
        medianTimeToHire: 22,
        hires: 8,
        velocity: 4.2,
        efficiency: 88,
        trend: 'up',
        change: -18,
      },
      {
        department: 'Sales',
        avgTimeToHire: 21,
        medianTimeToHire: 19,
        hires: 15,
        velocity: 4.8,
        efficiency: 92,
        trend: 'up',
        change: -22,
      },
      {
        department: 'Marketing',
        avgTimeToHire: 25,
        medianTimeToHire: 23,
        hires: 10,
        velocity: 4.0,
        efficiency: 85,
        trend: 'up',
        change: -12,
      },
    ],
    byRole: [
      {
        role: 'Senior Engineer',
        avgTimeToHire: 35,
        count: 12,
        status: 'Slow',
      },
      {
        role: 'Product Manager',
        avgTimeToHire: 28,
        count: 8,
        status: 'Target',
      },
      {
        role: 'UX Designer',
        avgTimeToHire: 24,
        count: 6,
        status: 'Fast',
      },
      {
        role: 'Sales Representative',
        avgTimeToHire: 18,
        count: 10,
        status: 'Fast',
      },
      {
        role: 'Marketing Manager',
        avgTimeToHire: 26,
        count: 5,
        status: 'Target',
      },
    ],
    monthlyTrend: [
      { month: 'Jan', avgDays: 32, hires: 8 },
      { month: 'Feb', avgDays: 30, hires: 10 },
      { month: 'Mar', avgDays: 28, hires: 12 },
      { month: 'Apr', avgDays: 26, hires: 11 },
      { month: 'May', avgDays: 25, hires: 14 },
      { month: 'Jun', avgDays: 24, hires: 15 },
    ],
    bottleneckAnalysis: {
      totalBottlenecks: 3,
      avgDelayDays: 8,
      mostCommonStage: 'First to Second Interview',
      impactOnTTH: '+35%',
    },
    benchmarks: {
      yourCompany: 28,
      industryAverage: 35,
      topPerformers: 22,
      competitorAverage: 30,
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Fast': return 'success';
      case 'Target': return 'info';
      case 'Slow': return 'error';
      default: return 'default';
    }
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
            Loading Time-to-Hire Reports...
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
            <Typography color="text.primary">Time-to-Hire Reports</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Time-to-Hire Analytics
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Track and optimize your hiring velocity and efficiency
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${timeData.overview.avgTimeToHire} Days Average`}
                  icon={<Timer />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${Math.abs(timeData.trends.timeToHire.change)}% Faster`}
                  icon={<Speed />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${timeData.trends.efficiency.value}% Efficiency`}
                  icon={<CheckCircle />}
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
                    <MenuItem value="30">Last 30 Days</MenuItem>
                    <MenuItem value="90">Last 90 Days</MenuItem>
                    <MenuItem value="180">Last 6 Months</MenuItem>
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
                      bgcolor: alpha('#ff6b6b', 0.1),
                      color: '#ff6b6b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Timer />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{Math.abs(timeData.trends.timeToHire.change)}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {timeData.overview.avgTimeToHire}d
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg Time to Hire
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
                    <Speed />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{timeData.trends.velocity.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {timeData.trends.velocity.value}x
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Hiring Velocity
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
                    <Warning />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{Math.abs(timeData.trends.bottlenecks.change)}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {timeData.trends.bottlenecks.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Bottlenecks Identified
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
                    <CheckCircle />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{timeData.trends.efficiency.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {timeData.trends.efficiency.value}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Process Efficiency
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
            <Tab label="Overview" icon={<Assessment />} iconPosition="start" />
            <Tab label="Stages" icon={<Timeline />} iconPosition="start" />
            <Tab label="Departments" icon={<Business />} iconPosition="start" />
            <Tab label="Trends" icon={<ShowChart />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Overview Tab */}
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {/* Time Metrics */}
            <Grid item xs={12} lg={8}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Time Distribution
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#2196f3', 0.05) }}>
                      <Typography variant="caption" color="text.secondary">
                        Average
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main', my: 1 }}>
                        {timeData.overview.avgTimeToHire}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        days
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#4caf50', 0.05) }}>
                      <Typography variant="caption" color="text.secondary">
                        Median
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main', my: 1 }}>
                        {timeData.overview.medianTimeToHire}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        days
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#ff9800', 0.05) }}>
                      <Typography variant="caption" color="text.secondary">
                        Minimum
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main', my: 1 }}>
                        {timeData.overview.minTimeToHire}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        days
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px', bgcolor: alpha('#f44336', 0.05) }}>
                      <Typography variant="caption" color="text.secondary">
                        Maximum
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main', my: 1 }}>
                        {timeData.overview.maxTimeToHire}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        days
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </SectionCard>

              {/* Benchmark Comparison */}
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Industry Benchmarks
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Your Company</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {timeData.benchmarks.yourCompany} days
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(timeData.benchmarks.yourCompany / 40) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="primary"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Industry Average</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {timeData.benchmarks.industryAverage} days
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(timeData.benchmarks.industryAverage / 40) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="info"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Top Performers</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {timeData.benchmarks.topPerformers} days
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(timeData.benchmarks.topPerformers / 40) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="success"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Competitor Average</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {timeData.benchmarks.competitorAverage} days
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(timeData.benchmarks.competitorAverage / 40) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="warning"
                    />
                  </Box>
                </Stack>
                <Alert severity="success" icon={<CheckCircle />} sx={{ mt: 2 }}>
                  <AlertTitle>Excellent Performance</AlertTitle>
                  Your time-to-hire is 20% faster than the industry average
                </Alert>
              </SectionCard>

              {/* By Role */}
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Time-to-Hire by Role
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Role</TableCell>
                        <TableCell align="center">Hires</TableCell>
                        <TableCell align="center">Avg Time</TableCell>
                        <TableCell align="center">Status</TableCell>
                        <TableCell align="right">Progress</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {timeData.byRole.map((role) => (
                        <TableRow key={role.role}>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {role.role}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip label={role.count} size="small" />
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {role.avgTimeToHire} days
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={role.status}
                              size="small"
                              color={getStatusColor(role.status)}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <LinearProgress
                              variant="determinate"
                              value={(role.avgTimeToHire / 40) * 100}
                              sx={{ height: 8, borderRadius: 4, width: 100, ml: 'auto' }}
                              color={getStatusColor(role.status)}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} lg={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Bottleneck Analysis
                </Typography>
                <Stack spacing={2}>
                  <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#f44336', 0.05) }}>
                    <Typography variant="caption" color="text.secondary">
                      Total Bottlenecks
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
                      {timeData.bottleneckAnalysis.totalBottlenecks}
                    </Typography>
                  </Paper>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Avg Delay
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {timeData.bottleneckAnalysis.avgDelayDays} days
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Most Common Stage
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                      {timeData.bottleneckAnalysis.mostCommonStage}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Impact on TTH
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'error.main' }}>
                      {timeData.bottleneckAnalysis.impactOnTTH}
                    </Typography>
                  </Box>
                </Stack>
              </SectionCard>

              <Alert severity="warning" icon={<Warning />}>
                <AlertTitle>Action Required</AlertTitle>
                Bottlenecks identified in interview scheduling phase
              </Alert>
            </Grid>
          </Grid>
        )}

        {/* Stages Tab */}
        {activeTab === 1 && (
          <Grid container spacing={3}>
            {timeData.stages.map((stage) => (
              <Grid item xs={12} md={6} key={stage.id}>
                <StageCard isBottleneck={stage.isBottleneck}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {stage.name}
                      </Typography>
                      {stage.isBottleneck && (
                        <Chip label="Bottleneck" size="small" color="error" icon={<Warning />} />
                      )}
                    </Stack>

                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Average
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                          {stage.avgDays} days
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Target
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          {stage.targetDays} days
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Min
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {stage.minDays} days
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Max
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {stage.maxDays} days
                        </Typography>
                      </Grid>
                    </Grid>

                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption">Efficiency</Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {stage.efficiency}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={stage.efficiency}
                        sx={{ height: 8, borderRadius: 4 }}
                        color={stage.isBottleneck ? 'error' : 'success'}
                      />
                    </Box>

                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption">Completion Rate</Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {stage.completionRate}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={stage.completionRate}
                        sx={{ height: 8, borderRadius: 4 }}
                        color="info"
                      />
                    </Box>
                  </Stack>
                </StageCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Departments Tab */}
        {activeTab === 2 && (
          <SectionCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Department Performance
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Department</TableCell>
                    <TableCell align="center">Hires</TableCell>
                    <TableCell align="center">Avg Time</TableCell>
                    <TableCell align="center">Median</TableCell>
                    <TableCell align="center">Velocity</TableCell>
                    <TableCell align="center">Efficiency</TableCell>
                    <TableCell align="center">Trend</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {timeData.byDepartment.map((dept) => (
                    <TableRow key={dept.department}>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {dept.department}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={dept.hires} size="small" color="primary" />
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {dept.avgTimeToHire} days
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2">{dept.medianTimeToHire} days</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                          {dept.velocity}x
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Stack direction="row" spacing={1} justifyContent="center">
                          <LinearProgress
                            variant="determinate"
                            value={dept.efficiency}
                            sx={{ height: 8, borderRadius: 4, width: 60 }}
                            color="info"
                          />
                          <Typography variant="caption" sx={{ fontWeight: 600 }}>
                            {dept.efficiency}%
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="center">
                        <TrendIndicator trend={dept.trend}>
                          {dept.trend === 'up' ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />}
                          <Typography variant="caption">{Math.abs(dept.change)}%</Typography>
                        </TrendIndicator>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </SectionCard>
        )}

        {/* Trends Tab */}
        {activeTab === 3 && (
          <SectionCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Monthly Trend Analysis
            </Typography>
            <Stack spacing={3}>
              {timeData.monthlyTrend.map((month) => (
                <Box key={month.month}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {month.month}
                    </Typography>
                    <Stack direction="row" spacing={3}>
                      <Typography variant="caption" color="text.secondary">
                        {month.avgDays} days avg
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {month.hires} hires
                      </Typography>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(month.avgDays / 35) * 100}
                    sx={{ height: 12, borderRadius: 6 }}
                    color={month.avgDays <= 25 ? 'success' : month.avgDays <= 30 ? 'info' : 'warning'}
                  />
                </Box>
              ))}
            </Stack>

            <Alert severity="info" icon={<Info />} sx={{ mt: 3 }}>
              <AlertTitle>Positive Trend</AlertTitle>
              Time-to-hire has improved by 25% over the last 6 months
            </Alert>
          </SectionCard>
        )}
      </Container>
    </PageContainer>
  );
};

export default TimeToHireReports;