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
  AvatarGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  TrendingUp,
  TrendingDown,
  Assessment,
  Timeline,
  People,
  AttachMoney,
  Speed,
  Schedule,
  CheckCircle,
  ThumbUp,
  Star,
  EmojiEvents,
  Public,
  LinkedIn,
  Work,
  Email,
  Person,
  Group,
  Business,
  CalendarToday,
  DateRange,
  Timer,
  AccessTime,
  Flag,
  Refresh,
  Download,
  Share,
  FilterList,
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
  Leaderboard,
  CompareArrows,
  PersonAdd,
  PersonRemove,
  Money,
  AccountBalance,
  Percent,
  Functions,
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
  background: `linear-gradient(135deg, #4caf50 0%, #45a049 100%)`,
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

const HiringMetrics = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0); // 0: Overview, 1: Sources, 2: Quality, 3: Diversity
  const [timeRange, setTimeRange] = useState('30'); // days
  const [department, setDepartment] = useState('all');

  // Analytics Data
  const metricsData = {
    overview: {
      totalHires: 45,
      totalApplications: 1250,
      avgTimeToHire: 28,
      avgCostPerHire: 4500,
      offerAcceptanceRate: 85,
      qualityOfHire: 4.2,
      retentionRate: 92,
      candidateSatisfaction: 4.5,
    },
    trends: {
      totalHires: { value: 45, change: 12, trend: 'up' },
      timeToHire: { value: 28, change: -5, trend: 'up' },
      costPerHire: { value: 4500, change: -8, trend: 'up' },
      offerAcceptance: { value: 85, change: 5, trend: 'up' },
    },
    funnel: {
      applied: 1250,
      screened: 625,
      interviewed: 312,
      offered: 53,
      hired: 45,
    },
    sources: [
      { name: 'LinkedIn', applications: 450, hires: 18, cost: 3200, conversionRate: 4.0, avgQuality: 4.3 },
      { name: 'Indeed', applications: 380, hires: 12, cost: 2800, conversionRate: 3.2, avgQuality: 3.8 },
      { name: 'Company Website', applications: 220, hires: 10, cost: 1500, conversionRate: 4.5, avgQuality: 4.5 },
      { name: 'Referrals', applications: 120, hires: 8, cost: 800, conversionRate: 6.7, avgQuality: 4.8 },
      { name: 'Recruiter', applications: 80, hires: 5, cost: 4000, conversionRate: 6.3, avgQuality: 4.2 },
    ],
    departments: [
      { name: 'Engineering', hires: 20, avgTime: 32, avgCost: 5500, satisfaction: 4.3 },
      { name: 'Product', hires: 8, avgTime: 28, avgCost: 5200, satisfaction: 4.4 },
      { name: 'Design', hires: 5, avgTime: 24, avgCost: 4800, satisfaction: 4.5 },
      { name: 'Sales', hires: 7, avgTime: 21, avgCost: 3800, satisfaction: 4.2 },
      { name: 'Marketing', hires: 5, avgTime: 25, avgCost: 4200, satisfaction: 4.3 },
    ],
    quality: {
      performanceRating: 4.2,
      retentionRate90Days: 95,
      retentionRate1Year: 88,
      managerSatisfaction: 4.4,
      cultureFit: 4.3,
      timeToProductivity: 45,
    },
    diversity: {
      gender: {
        male: 55,
        female: 42,
        nonBinary: 3,
      },
      ethnicity: {
        asian: 28,
        black: 18,
        hispanic: 22,
        white: 28,
        other: 4,
      },
      age: {
        '18-25': 15,
        '26-35': 45,
        '36-45': 28,
        '46+': 12,
      },
    },
    topPerformers: [
      { name: 'Sarah Williams', role: 'Recruiter', hires: 12, avgTime: 22, satisfaction: 4.8 },
      { name: 'Mike Johnson', role: 'Recruiter', hires: 10, avgTime: 25, satisfaction: 4.6 },
      { name: 'David Lee', role: 'Hiring Manager', hires: 8, avgTime: 28, satisfaction: 4.7 },
    ],
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  // Funnel state - provides a safe place to read funnel numbers and let user load sample data
  const [funnelData, setFunnelData] = useState(metricsData.funnel || null);

  useEffect(() => {
    // initialize funnel data when analytics finish loading
    if (!loading) setFunnelData(metricsData.funnel || null);
  }, [loading]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const calculateConversionRate = (from, to) => {
    return ((to / from) * 100).toFixed(1);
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
            <Typography color="text.primary">Hiring Metrics</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Hiring Analytics Dashboard
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Comprehensive recruitment metrics and performance insights
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${metricsData.overview.totalHires} Hires`}
                  icon={<PersonAdd />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${metricsData.overview.avgTimeToHire} Days Avg`}
                  icon={<Timer />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`$${metricsData.overview.avgCostPerHire.toLocaleString()}`}
                  icon={<AttachMoney />}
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
                      bgcolor: alpha('#4caf50', 0.1),
                      color: '#4caf50',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <PersonAdd />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{metricsData.trends.totalHires.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metricsData.overview.totalHires}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Hires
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
                    <Timer />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{Math.abs(metricsData.trends.timeToHire.change)}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metricsData.overview.avgTimeToHire}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Days to Hire (Avg)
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
                    <AttachMoney />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{Math.abs(metricsData.trends.costPerHire.change)}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  ${metricsData.overview.avgCostPerHire.toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Cost per Hire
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
                    <ThumbUp />
                  </Box>
                  <TrendIndicator trend="up">
                    <ArrowUpward fontSize="small" />
                    <Typography variant="caption">{metricsData.trends.offerAcceptance.change}%</Typography>
                  </TrendIndicator>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metricsData.overview.offerAcceptanceRate}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Offer Acceptance
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
            <Tab label="Overview" icon={<Assessment />} iconPosition="start" />
            <Tab label="Sources" icon={<Public />} iconPosition="start" />
            <Tab label="Quality" icon={<Star />} iconPosition="start" />
            <Tab label="Diversity" icon={<People />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Overview Tab */}
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {/* Hiring Funnel */}
            <Grid item xs={12} lg={8}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Hiring Funnel
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Applications Received</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {funnelData?.applied ?? 0}
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={100}
                      sx={{ height: 12, borderRadius: 6 }}
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Screened</Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {metricsData.funnel.screened}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ({calculateConversionRate(funnelData?.applied || 0, funnelData?.screened || 0)}%)
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(funnelData?.screened / Math.max(1, funnelData?.applied || 0)) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="success"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Interviewed</Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {metricsData.funnel.interviewed}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ({calculateConversionRate(funnelData?.screened || 0, funnelData?.interviewed || 0)}%)
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(funnelData?.interviewed / Math.max(1, funnelData?.applied || 0)) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="info"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Offers Extended</Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {metricsData.funnel.offered}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ({calculateConversionRate(funnelData?.interviewed || 0, funnelData?.offered || 0)}%)
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(funnelData?.offered / Math.max(1, funnelData?.applied || 0)) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="warning"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Hired</Typography>
                      <Stack direction="row" spacing={2}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {metricsData.funnel.hired}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ({calculateConversionRate(funnelData?.offered || 0, funnelData?.hired || 0)}%)
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(funnelData?.hired / Math.max(1, funnelData?.applied || 0)) * 100}
                      sx={{ height: 12, borderRadius: 6 }}
                      color="success"
                    />
                  </Box>

                  <Alert severity="info" icon={<Info />} sx={{ mt: 2 }}>
                    <AlertTitle>Overall Conversion Rate</AlertTitle>
                    {calculateConversionRate(funnelData?.applied || 0, funnelData?.hired || 0)}% of applicants were successfully hired
                  </Alert>
                </Stack>
              </SectionCard>

              {/* Department Performance */}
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
                        <TableCell align="center">Avg Cost</TableCell>
                        <TableCell align="center">Satisfaction</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {metricsData.departments.map((dept) => (
                        <TableRow key={dept.name}>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {dept.name}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip label={dept.hires} size="small" color="primary" />
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2">{dept.avgTime} days</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography variant="body2">${dept.avgCost.toLocaleString()}</Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                              <Star sx={{ fontSize: 16, color: '#ffc107' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {dept.satisfaction}
                              </Typography>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>
            </Grid>

            {/* Sidebar Metrics */}
            <Grid item xs={12} lg={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Quality Metrics
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Quality of Hire
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {metricsData.overview.qualityOfHire}/5
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(metricsData.overview.qualityOfHire / 5) * 100}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="success"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Retention Rate
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {metricsData.overview.retentionRate}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={metricsData.overview.retentionRate}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="info"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Candidate Satisfaction
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {metricsData.overview.candidateSatisfaction}/5
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(metricsData.overview.candidateSatisfaction / 5) * 100}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="warning"
                    />
                  </Box>
                </Stack>
              </SectionCard>

              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Top Performers
                </Typography>
                <Stack spacing={2}>
                  {metricsData.topPerformers.map((performer, index) => (
                    <Paper
                      key={index}
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: alpha('#4caf50', 0.1),
                            color: '#4caf50',
                            fontWeight: 700,
                          }}
                        >
                          {index + 1}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {performer.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {performer.role}
                          </Typography>
                        </Box>
                      </Stack>
                      <Grid container spacing={1} sx={{ mt: 1 }}>
                        <Grid item xs={4}>
                          <Typography variant="caption" color="text.secondary">
                            Hires
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {performer.hires}
                          </Typography>
                        </Grid>
                        <Grid item xs={4}>
                          <Typography variant="caption" color="text.secondary">
                            Avg Time
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {performer.avgTime}d
                          </Typography>
                        </Grid>
                        <Grid item xs={4}>
                          <Typography variant="caption" color="text.secondary">
                            Rating
                          </Typography>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Star sx={{ fontSize: 14, color: '#ffc107' }} />
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {performer.satisfaction}
                            </Typography>
                          </Stack>
                        </Grid>
                      </Grid>
                    </Paper>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {/* Sources Tab */}
        {activeTab === 1 && (
          <SectionCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Source Effectiveness
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Source</TableCell>
                    <TableCell align="center">Applications</TableCell>
                    <TableCell align="center">Hires</TableCell>
                    <TableCell align="center">Conversion Rate</TableCell>
                    <TableCell align="center">Avg Cost</TableCell>
                    <TableCell align="center">Quality Score</TableCell>
                    <TableCell align="center">ROI</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {metricsData.sources.map((source) => (
                    <TableRow key={source.name}>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          {source.name === 'LinkedIn' && <LinkedIn color="primary" />}
                          {source.name === 'Indeed' && <Work color="primary" />}
                          {source.name === 'Company Website' && <Business color="primary" />}
                          {source.name === 'Referrals' && <Group color="primary" />}
                          {source.name === 'Recruiter' && <Person color="primary" />}
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {source.name}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2">{source.applications}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip label={source.hires} size="small" color="success" />
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          {source.conversionRate}%
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2">${source.cost.toLocaleString()}</Typography>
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
                        <Chip
                          label={`$${Math.round(source.cost / source.hires)}`}
                          size="small"
                          color={source.cost / source.hires < 1000 ? 'success' : 'default'}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Alert severity="success" icon={<EmojiEvents />} sx={{ mt: 3 }}>
              <AlertTitle>Best Performing Source</AlertTitle>
              Referrals have the highest conversion rate at 6.7% and best quality score of 4.8/5
            </Alert>
          </SectionCard>
        )}

        {/* Quality Tab */}
        {activeTab === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Quality of Hire Metrics
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Performance Rating</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metricsData.quality.performanceRating}/5
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(metricsData.quality.performanceRating / 5) * 100}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="success"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Manager Satisfaction</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metricsData.quality.managerSatisfaction}/5
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(metricsData.quality.managerSatisfaction / 5) * 100}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="info"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Culture Fit</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metricsData.quality.cultureFit}/5
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(metricsData.quality.cultureFit / 5) * 100}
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
                  Retention Metrics
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">90-Day Retention</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metricsData.quality.retentionRate90Days}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={metricsData.quality.retentionRate90Days}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="success"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">1-Year Retention</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metricsData.quality.retentionRate1Year}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={metricsData.quality.retentionRate1Year}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="info"
                    />
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Time to Productivity</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metricsData.quality.timeToProductivity} days
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(90 - metricsData.quality.timeToProductivity) / 90 * 100}
                      sx={{ height: 10, borderRadius: 5 }}
                      color="warning"
                    />
                  </Box>
                </Stack>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {/* Diversity Tab */}
        {activeTab === 3 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Gender Distribution
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(metricsData.diversity.gender).map(([key, value]) => (
                    <Box key={key}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {key}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {value}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={value}
                        sx={{ height: 10, borderRadius: 5 }}
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12} md={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Ethnicity Distribution
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(metricsData.diversity.ethnicity).map(([key, value]) => (
                    <Box key={key}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                          {key}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {value}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={value}
                        sx={{ height: 10, borderRadius: 5 }}
                        color="info"
                      />
                    </Box>
                  ))}
                </Stack>
              </SectionCard>
            </Grid>

            <Grid item xs={12} md={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Age Distribution
                </Typography>
                <Stack spacing={2}>
                  {Object.entries(metricsData.diversity.age).map(([key, value]) => (
                    <Box key={key}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2">{key}</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {value}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={value}
                        sx={{ height: 10, borderRadius: 5 }}
                        color="success"
                      />
                    </Box>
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

export default HiringMetrics;