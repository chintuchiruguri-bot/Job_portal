import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  Stack,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  Switch,
  LinearProgress,
  Divider,
  IconButton,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  PlayArrow,
  Pause,
  Stop,
  Refresh,
  Search,
  FilterList,
  FileDownload,
  Schedule,
  CheckCircle,
  Error,
  Warning,
  Pending,
  Email,
  CalendarToday,
  AccessTime,
  Group,
  Notifications,
  History,
  Settings,
  Visibility,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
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
    label: 'Active Schedules',
    value: '47',
    change: '+5',
    trend: 'up',
    icon: Schedule,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Reports This Month',
    value: '2,847',
    change: '+18.5%',
    trend: 'up',
    icon: FileDownload,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Success Rate',
    value: '96.8%',
    change: '+2.3pp',
    trend: 'up',
    icon: CheckCircle,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Avg Delivery Time',
    value: '1.2 min',
    change: '-0.4 min',
    trend: 'up',
    icon: AccessTime,
    gradient: GRADIENTS.warning,
  },
];

const SCHEDULED_REPORTS = [
  {
    id: 1,
    name: 'Weekly Interview Analytics',
    description: 'Comprehensive analysis of interview metrics and AI performance',
    schedule: 'Every Monday at 9:00 AM',
    frequency: 'Weekly',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['john.doe@company.com', 'jane.smith@company.com', 'team@company.com'],
    recipientCount: 3,
    format: 'PDF',
    lastRun: '2024-12-30 09:00:00',
    lastStatus: 'Success',
    nextRun: '2025-01-06 09:00:00',
    runCount: 52,
    successRate: 98.1,
    avgDuration: 68,
    createdBy: 'John Doe',
    createdDate: '2024-01-15',
  },
  {
    id: 2,
    name: 'Monthly Hiring Dashboard',
    description: 'Monthly overview of hiring trends and company performance',
    schedule: '1st of every month at 8:00 AM',
    frequency: 'Monthly',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['ceo@company.com', 'hr@company.com', 'executives@company.com'],
    recipientCount: 3,
    format: 'Excel',
    lastRun: '2024-12-01 08:00:00',
    lastStatus: 'Success',
    nextRun: '2025-01-01 08:00:00',
    runCount: 12,
    successRate: 100,
    avgDuration: 145,
    createdBy: 'Jane Smith',
    createdDate: '2024-01-01',
  },
  {
    id: 3,
    name: 'Daily Candidate Pipeline',
    description: 'Real-time snapshot of candidate progress and interview status',
    schedule: 'Every day at 7:00 AM',
    frequency: 'Daily',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['recruiting@company.com'],
    recipientCount: 1,
    format: 'PDF',
    lastRun: '2025-01-05 07:00:00',
    lastStatus: 'Success',
    nextRun: '2025-01-06 07:00:00',
    runCount: 365,
    successRate: 97.3,
    avgDuration: 34,
    createdBy: 'Mike Johnson',
    createdDate: '2024-01-05',
  },
  {
    id: 4,
    name: 'Bi-Weekly Skill Gap Report',
    description: 'Skill shortage analysis and training recommendations',
    schedule: 'Every other Monday at 10:00 AM',
    frequency: 'Bi-weekly',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['talent-dev@company.com', 'learning@company.com'],
    recipientCount: 2,
    format: 'PDF',
    lastRun: '2024-12-23 10:00:00',
    lastStatus: 'Success',
    nextRun: '2025-01-06 10:00:00',
    runCount: 26,
    successRate: 96.2,
    avgDuration: 92,
    createdBy: 'Sarah Williams',
    createdDate: '2024-01-08',
  },
  {
    id: 5,
    name: 'Quarterly Executive Summary',
    description: 'Comprehensive quarterly performance analysis for leadership',
    schedule: 'First Monday of quarter at 8:00 AM',
    frequency: 'Quarterly',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['executives@company.com', 'board@company.com'],
    recipientCount: 2,
    format: 'PDF',
    lastRun: '2024-10-07 08:00:00',
    lastStatus: 'Success',
    nextRun: '2025-01-06 08:00:00',
    runCount: 4,
    successRate: 100,
    avgDuration: 234,
    createdBy: 'David Chen',
    createdDate: '2024-01-02',
  },
  {
    id: 6,
    name: 'Weekly Engagement Metrics',
    description: 'Candidate and company engagement tracking',
    schedule: 'Every Friday at 4:00 PM',
    frequency: 'Weekly',
    timezone: 'UTC-5 (EST)',
    status: 'Paused',
    recipients: ['engagement@company.com', 'analytics@company.com'],
    recipientCount: 2,
    format: 'Excel',
    lastRun: '2024-12-20 16:00:00',
    lastStatus: 'Success',
    nextRun: 'N/A (Paused)',
    runCount: 50,
    successRate: 94.0,
    avgDuration: 56,
    createdBy: 'Lisa Anderson',
    createdDate: '2024-01-12',
  },
  {
    id: 7,
    name: 'Daily AI Performance Check',
    description: 'Monitor AI interview system performance and accuracy',
    schedule: 'Every day at 11:00 PM',
    frequency: 'Daily',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['ai-team@company.com', 'devops@company.com'],
    recipientCount: 2,
    format: 'JSON',
    lastRun: '2025-01-05 23:00:00',
    lastStatus: 'Failed',
    nextRun: '2025-01-06 23:00:00',
    runCount: 365,
    successRate: 98.9,
    avgDuration: 12,
    createdBy: 'Alex Kumar',
    createdDate: '2024-01-03',
  },
  {
    id: 8,
    name: 'Monthly Regional Comparison',
    description: 'Compare performance metrics across different regions',
    schedule: '15th of every month at 9:00 AM',
    frequency: 'Monthly',
    timezone: 'UTC-5 (EST)',
    status: 'Active',
    recipients: ['regional-leads@company.com'],
    recipientCount: 1,
    format: 'PDF',
    lastRun: '2024-12-15 09:00:00',
    lastStatus: 'Success',
    nextRun: '2025-01-15 09:00:00',
    runCount: 12,
    successRate: 91.7,
    avgDuration: 178,
    createdBy: 'Emily Rodriguez',
    createdDate: '2024-01-05',
  },
];

const EXECUTION_HISTORY = [
  {
    id: 1,
    reportName: 'Weekly Interview Analytics',
    executionTime: '2024-12-30 09:00:34',
    duration: 68,
    status: 'Success',
    recordsProcessed: 12456,
    fileSize: '2.4 MB',
    recipients: 3,
    deliveryStatus: 'Delivered',
  },
  {
    id: 2,
    reportName: 'Daily Candidate Pipeline',
    executionTime: '2025-01-05 07:00:21',
    duration: 34,
    status: 'Success',
    recordsProcessed: 8934,
    fileSize: '1.8 MB',
    recipients: 1,
    deliveryStatus: 'Delivered',
  },
  {
    id: 3,
    reportName: 'Daily AI Performance Check',
    executionTime: '2025-01-05 23:00:45',
    duration: 12,
    status: 'Failed',
    recordsProcessed: 0,
    fileSize: 'N/A',
    recipients: 2,
    deliveryStatus: 'Not Sent',
    errorMessage: 'Database connection timeout',
  },
  {
    id: 4,
    reportName: 'Monthly Hiring Dashboard',
    executionTime: '2024-12-01 08:00:12',
    duration: 145,
    status: 'Success',
    recordsProcessed: 45678,
    fileSize: '5.2 MB',
    recipients: 3,
    deliveryStatus: 'Delivered',
  },
  {
    id: 5,
    reportName: 'Bi-Weekly Skill Gap Report',
    executionTime: '2024-12-23 10:00:28',
    duration: 92,
    status: 'Success',
    recordsProcessed: 23456,
    fileSize: '3.1 MB',
    recipients: 2,
    deliveryStatus: 'Delivered',
  },
  {
    id: 6,
    reportName: 'Weekly Engagement Metrics',
    executionTime: '2024-12-20 16:00:15',
    duration: 56,
    status: 'Success',
    recordsProcessed: 15234,
    fileSize: '2.7 MB',
    recipients: 2,
    deliveryStatus: 'Delivered',
  },
  {
    id: 7,
    reportName: 'Monthly Regional Comparison',
    executionTime: '2024-12-15 09:00:52',
    duration: 178,
    status: 'Success',
    recordsProcessed: 34567,
    fileSize: '4.3 MB',
    recipients: 1,
    deliveryStatus: 'Delivered',
  },
  {
    id: 8,
    reportName: 'Quarterly Executive Summary',
    executionTime: '2024-10-07 08:00:45',
    duration: 234,
    status: 'Success',
    recordsProcessed: 98765,
    fileSize: '8.9 MB',
    recipients: 2,
    deliveryStatus: 'Delivered',
  },
];

const EXECUTION_TRENDS = [
  { date: 'Dec 29', successful: 23, failed: 1, pending: 0 },
  { date: 'Dec 30', successful: 24, failed: 0, pending: 0 },
  { date: 'Dec 31', successful: 22, failed: 2, pending: 0 },
  { date: 'Jan 01', successful: 18, failed: 0, pending: 1 },
  { date: 'Jan 02', successful: 25, failed: 1, pending: 0 },
  { date: 'Jan 03', successful: 24, failed: 0, pending: 0 },
  { date: 'Jan 04', successful: 23, failed: 1, pending: 1 },
  { date: 'Jan 05', successful: 24, failed: 1, pending: 0 },
];

const FREQUENCY_DISTRIBUTION = [
  { name: 'Daily', value: 18, count: 18, color: COLORS.chart.blue },
  { name: 'Weekly', value: 38, count: 18, color: COLORS.chart.green },
  { name: 'Bi-weekly', value: 15, count: 7, color: COLORS.chart.purple },
  { name: 'Monthly', value: 21, count: 10, color: COLORS.chart.orange },
  { name: 'Quarterly', value: 8, count: 4, color: COLORS.chart.cyan },
];

const PERFORMANCE_METRICS = [
  { metric: 'Avg Execution Time', value: '87 sec', trend: -12.5, status: 'good' },
  { metric: 'Total Data Processed', value: '1.2 TB', trend: 24.8, status: 'good' },
  { metric: 'Email Delivery Rate', value: '99.2%', trend: 0.5, status: 'excellent' },
  { metric: 'Failed Executions', value: '3.2%', trend: -1.2, status: 'good' },
];

const RECIPIENT_STATS = [
  { email: 'executives@company.com', reports: 12, lastDelivery: '2025-01-05 08:00', deliveryRate: 100 },
  { email: 'hr@company.com', reports: 8, lastDelivery: '2025-01-05 07:00', deliveryRate: 100 },
  { email: 'recruiting@company.com', reports: 24, lastDelivery: '2025-01-05 07:00', deliveryRate: 98.5 },
  { email: 'team@company.com', reports: 15, lastDelivery: '2024-12-30 09:00', deliveryRate: 99.1 },
  { email: 'ai-team@company.com', reports: 18, lastDelivery: '2025-01-05 23:00', deliveryRate: 97.8 },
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

const ScheduledReports = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterFrequency, setFilterFrequency] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleRefresh = () => {
    console.log('Refreshing scheduled reports...');
  };

  const handleRunNow = (reportId) => {
    console.log('Running report:', reportId);
  };

  const handlePauseResume = (reportId) => {
    console.log('Toggling pause/resume:', reportId);
  };

  const handleDelete = (reportId) => {
    console.log('Deleting report:', reportId);
  };

  const handleViewDetails = (report) => {
    setSelectedReport(report);
    setDialogOpen(true);
  };

  const filteredReports = SCHEDULED_REPORTS.filter((report) => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || report.status.toLowerCase() === filterStatus;
    const matchesFrequency = filterFrequency === 'all' || report.frequency.toLowerCase() === filterFrequency;
    return matchesSearch && matchesStatus && matchesFrequency;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            ⏰ Scheduled Reports
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Manage automated report schedules, monitor execution history, and track deliveries
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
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
            startIcon={<Add />}
            sx={{
              background: GRADIENTS.primary,
              '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
            }}
          >
            New Schedule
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

      {/* Execution Trends & Frequency Distribution */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Execution Trends (Last 7 Days)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={EXECUTION_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="successful" stackId="a" fill={COLORS.chart.green} name="Successful" radius={[0, 0, 0, 0]} />
                <Bar dataKey="failed" stackId="a" fill={COLORS.chart.red} name="Failed" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" stackId="a" fill={COLORS.chart.yellow} name="Pending" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={4}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Schedule Frequency
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={FREQUENCY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {FREQUENCY_DISTRIBUTION.map((entry, index) => (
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
              {FREQUENCY_DISTRIBUTION.map((freq, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: freq.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {freq.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{freq.count} reports</Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Performance Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Performance Metrics
            </Typography>
            <Grid container spacing={3}>
              {PERFORMANCE_METRICS.map((metric, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 2.5,
                      textAlign: 'center',
                    }}
                  >
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1 }}>
                      {metric.metric}
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                      {metric.value}
                    </Typography>
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5}>
                      {metric.trend > 0 ? (
                        <TrendingUp sx={{ fontSize: 14, color: COLORS.success }} />
                      ) : (
                        <TrendingDown sx={{ fontSize: 14, color: COLORS.success }} />
                      )}
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.success, fontWeight: 600 }}>
                        {Math.abs(metric.trend)}%
                      </Typography>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          p: 3,
          mb: 3,
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={5}>
            <TextField
              fullWidth
              placeholder="Search scheduled reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: COLORS.text.secondary }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#fff',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                  '&:hover fieldset': { borderColor: 'rgba(102, 102, 255, 0.5)' },
                  '&.Mui-focused fieldset': { borderColor: COLORS.primary },
                },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                displayEmpty
                sx={{
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(102, 102, 255, 0.5)',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: COLORS.primary,
                  },
                  '& .MuiSvgIcon-root': { color: COLORS.text.secondary },
                }}
              >
                <MenuItem value="all">All Statuses</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="paused">Paused</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <Select
                value={filterFrequency}
                onChange={(e) => setFilterFrequency(e.target.value)}
                displayEmpty
                sx={{
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(102, 102, 255, 0.5)',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: COLORS.primary,
                  },
                  '& .MuiSvgIcon-root': { color: COLORS.text.secondary },
                }}
              >
                <MenuItem value="all">All Frequencies</MenuItem>
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
                <MenuItem value="bi-weekly">Bi-weekly</MenuItem>
                <MenuItem value="monthly">Monthly</MenuItem>
                <MenuItem value="quarterly">Quarterly</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Scheduled Reports Table */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          overflow: 'hidden',
          mb: 4,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'rgba(102, 102, 255, 0.05)' }}>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Report Name
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Schedule
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Status
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Recipients
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Last Run
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Next Run
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Success Rate
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow
                  key={report.id}
                  sx={{
                    '&:hover': {
                      background: 'rgba(102, 102, 255, 0.05)',
                    },
                  }}
                >
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>{report.name}</Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {report.description}
                      </Typography>
                      <Chip
                        label={report.format}
                        size="small"
                        sx={{
                          mt: 0.5,
                          background: 'rgba(102, 102, 255, 0.1)',
                          color: COLORS.primary,
                          fontSize: '0.65rem',
                          height: 18,
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 14, color: COLORS.text.tertiary }} />
                        <Typography sx={{ fontSize: '0.875rem', color: '#fff', fontWeight: 600 }}>
                          {report.frequency}
                        </Typography>
                      </Stack>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {report.schedule}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={report.status}
                      size="small"
                      icon={
                        report.status === 'Active' ? (
                          <CheckCircle sx={{ fontSize: 12 }} />
                        ) : (
                          <Pause sx={{ fontSize: 12 }} />
                        )
                      }
                      sx={{
                        background: report.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                        color: report.status === 'Active' ? COLORS.success : COLORS.warning,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Badge badgeContent={report.recipientCount} color="primary">
                        <Email sx={{ fontSize: 20, color: COLORS.text.secondary }} />
                      </Badge>
                      <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary }}>
                        {report.recipientCount} recipients
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ fontSize: '0.875rem', color: '#fff', mb: 0.5 }}>
                        {new Date(report.lastRun).toLocaleDateString()}
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        {report.lastStatus === 'Success' ? (
                          <CheckCircle sx={{ fontSize: 12, color: COLORS.success }} />
                        ) : (
                          <Error sx={{ fontSize: 12, color: COLORS.error }} />
                        )}
                        <Typography
                          sx={{
                            fontSize: '0.75rem',
                            color: report.lastStatus === 'Success' ? COLORS.success : COLORS.error,
                          }}
                        >
                          {report.lastStatus}
                        </Typography>
                      </Stack>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary }}>
                      {report.nextRun === 'N/A (Paused)' ? (
                        <Chip label="Paused" size="small" sx={{ background: 'rgba(245, 158, 11, 0.1)', color: COLORS.warning }} />
                      ) : (
                        new Date(report.nextRun).toLocaleDateString()
                      )}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                        {report.successRate}%
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={report.successRate}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background:
                              report.successRate >= 95
                                ? GRADIENTS.success
                                : report.successRate >= 90
                                ? GRADIENTS.info
                                : GRADIENTS.warning,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="Run Now">
                        <IconButton
                          size="small"
                          onClick={() => handleRunNow(report.id)}
                          sx={{ color: COLORS.success }}
                        >
                          <PlayArrow sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={report.status === 'Active' ? 'Pause' : 'Resume'}>
                        <IconButton
                          size="small"
                          onClick={() => handlePauseResume(report.id)}
                          sx={{ color: COLORS.warning }}
                        >
                          {report.status === 'Active' ? <Pause sx={{ fontSize: 18 }} /> : <PlayArrow sx={{ fontSize: 18 }} />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => handleViewDetails(report)}
                          sx={{ color: COLORS.info }}
                        >
                          <Visibility sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton size="small" sx={{ color: COLORS.primary }}>
                          <Edit sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(report.id)}
                          sx={{ color: COLORS.error }}
                        >
                          <Delete sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Recent Execution History */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: 3, borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <History sx={{ color: COLORS.primary, fontSize: 24 }} />
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
              Recent Execution History
            </Typography>
          </Stack>
        </Box>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'rgba(102, 102, 255, 0.05)' }}>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Report Name
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Execution Time
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Duration
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Status
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Records
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  File Size
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Delivery
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {EXECUTION_HISTORY.map((execution) => (
                <TableRow
                  key={execution.id}
                  sx={{
                    '&:hover': {
                      background: 'rgba(102, 102, 255, 0.05)',
                    },
                  }}
                >
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {execution.reportName}
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {execution.executionTime}
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {execution.duration}s
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={execution.status}
                      size="small"
                      icon={
                        execution.status === 'Success' ? (
                          <CheckCircle sx={{ fontSize: 12 }} />
                        ) : (
                          <Error sx={{ fontSize: 12 }} />
                        )
                      }
                      sx={{
                        background: execution.status === 'Success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: execution.status === 'Success' ? COLORS.success : COLORS.error,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {execution.recordsProcessed > 0 ? execution.recordsProcessed.toLocaleString() : 'N/A'}
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {execution.fileSize}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      {execution.deliveryStatus === 'Delivered' ? (
                        <CheckCircle sx={{ fontSize: 16, color: COLORS.success }} />
                      ) : (
                        <Error sx={{ fontSize: 16, color: COLORS.error }} />
                      )}
                      <Typography
                        sx={{
                          fontSize: '0.875rem',
                          color: execution.deliveryStatus === 'Delivered' ? COLORS.success : COLORS.error,
                        }}
                      >
                        {execution.deliveryStatus}
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Report Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(17, 25, 40, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: RADIUS.lg,
          },
        }}
      >
        {selectedReport && (
          <>
            <DialogTitle sx={{ color: '#fff', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {selectedReport.name}
                </Typography>
                <Chip
                  label={selectedReport.status}
                  size="small"
                  sx={{
                    background: selectedReport.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: selectedReport.status === 'Active' ? COLORS.success : COLORS.warning,
                    fontWeight: 600,
                  }}
                />
              </Stack>
            </DialogTitle>
            <DialogContent sx={{ mt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 2 }}>
                    {selectedReport.description}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    Schedule
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedReport.schedule}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    Timezone
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedReport.timezone}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    Last Run
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedReport.lastRun}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    Next Run
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedReport.nextRun}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    Success Rate
                  </Typography>
                  <Typography sx={{ color: COLORS.success, fontWeight: 700 }}>
                    {selectedReport.successRate}%
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                    Total Runs
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedReport.runCount}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary, mb: 1 }}>
                    Recipients
                  </Typography>
                  <Stack spacing={0.5}>
                    {selectedReport.recipients.map((email, index) => (
                      <Chip
                        key={index}
                        label={email}
                        size="small"
                        sx={{
                          background: 'rgba(102, 102, 255, 0.1)',
                          color: COLORS.primary,
                        }}
                      />
                    ))}
                  </Stack>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Button
                onClick={() => setDialogOpen(false)}
                sx={{
                  color: COLORS.text.secondary,
                  '&:hover': { background: 'rgba(255, 255, 255, 0.05)' },
                }}
              >
                Close
              </Button>
              <Button
                variant="contained"
                startIcon={<Edit />}
                sx={{
                  background: GRADIENTS.primary,
                  '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
                }}
              >
                Edit Schedule
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default ScheduledReports;