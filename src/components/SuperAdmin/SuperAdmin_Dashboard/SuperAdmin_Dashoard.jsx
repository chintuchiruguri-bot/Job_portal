/**
 * ============================================================
 * 👑 SUPER ADMIN DASHBOARD - MAIN COMPONENT
 * ============================================================
 * Complete dashboard with all features:
 * - Platform KPI Cards with animations
 * - Revenue & User Growth Charts
 * - Live Activity Feed
 * - Quick Actions Panel
 * - Platform Health Monitor
 * - Top Performers
 * - Alerts & Notifications
 * ============================================================
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  IconButton,
  Button,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  LinearProgress,
  Divider,
  Badge,
  Tooltip,
  CircularProgress,
  Alert,
  AlertTitle,
  Stack,
  useTheme,
  alpha,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  Work as WorkIcon,
  VideoCall as VideoCallIcon,
  AttachMoney as MoneyIcon,
  Circle as CircleIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  MoreVert as MoreIcon,
  Business as BusinessIcon,
  Person as PersonIcon,
  Assessment as AssessmentIcon,
  Security as SecurityIcon,
  Storage as StorageIcon,
  Speed as SpeedIcon,
  Memory as MemoryIcon,
  CloudDone as CloudIcon,
  Notifications as NotifIcon,
  ArrowForward as ArrowIcon,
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
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';

// ============================================================
// ANIMATIONS
// ============================================================

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

// ============================================================
// STYLED COMPONENTS
// ============================================================

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(3),
  animation: `${fadeIn} 0.5s ease-out`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
}));

const KPICard = styled(GlassCard)(({ gradient }) => ({
  background: `linear-gradient(135deg, ${gradient})`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
    animation: `${shimmer} 3s infinite`,
  },
}));

const MetricValue = styled(Typography)(({ theme }) => ({
  fontSize: '2.5rem',
  fontWeight: 700,
  background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%)',
  backgroundClip: 'text',
  textFillColor: 'transparent',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
}));

const TrendBadge = styled(Chip)(({ positive }) => ({
  background: positive 
    ? 'rgba(74, 222, 128, 0.2)' 
    : 'rgba(239, 68, 68, 0.2)',
  color: positive ? '#4ade80' : '#ef4444',
  border: `1px solid ${positive ? 'rgba(74, 222, 128, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
  fontWeight: 600,
  fontSize: '0.85rem',
}));

const StatusIndicator = styled(Box)(({ status }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '8px 16px',
  borderRadius: 8,
  background: status === 'online' 
    ? 'rgba(74, 222, 128, 0.1)' 
    : status === 'warning' 
    ? 'rgba(251, 191, 36, 0.1)' 
    : 'rgba(239, 68, 68, 0.1)',
}));

// ============================================================
// MOCK DATA
// ============================================================

const platformKPIs = {
  revenue: {
    value: 45230,
    change: 12.5,
    trend: 'up',
    sparkline: [32000, 34500, 36800, 38200, 40500, 42800, 45230],
  },
  users: {
    value: 12450,
    change: 8.3,
    trend: 'up',
    sparkline: [10200, 10600, 11000, 11400, 11800, 12200, 12450],
  },
  jobs: {
    value: 3234,
    change: -2.1,
    trend: 'down',
    sparkline: [3400, 3380, 3350, 3320, 3290, 3260, 3234],
  },
  interviews: {
    value: 847,
    change: 15.8,
    trend: 'up',
    sparkline: [650, 690, 730, 760, 790, 820, 847],
  },
};

const revenueData = [
  { date: 'Mon', revenue: 6500, subscriptions: 4200, transactions: 2300 },
  { date: 'Tue', revenue: 7200, subscriptions: 4500, transactions: 2700 },
  { date: 'Wed', revenue: 6800, subscriptions: 4300, transactions: 2500 },
  { date: 'Thu', revenue: 8100, subscriptions: 5200, transactions: 2900 },
  { date: 'Fri', revenue: 7500, subscriptions: 4800, transactions: 2700 },
  { date: 'Sat', revenue: 5200, subscriptions: 3500, transactions: 1700 },
  { date: 'Sun', revenue: 4900, subscriptions: 3200, transactions: 1700 },
];

const userGrowthData = [
  { date: '1', jobseekers: 320, employers: 140 },
  { date: '5', jobseekers: 350, employers: 152 },
  { date: '10', jobseekers: 380, employers: 168 },
  { date: '15', jobseekers: 420, employers: 185 },
  { date: '20', jobseekers: 450, employers: 195 },
  { date: '25', jobseekers: 490, employers: 208 },
  { date: '30', jobseekers: 520, employers: 220 },
];

const activityFeed = [
  { id: 1, type: 'registration', user: 'John Doe', action: 'registered as Jobseeker', time: '2 minutes ago', icon: PersonIcon, color: '#667eea' },
  { id: 2, type: 'verification', user: 'TechCorp Inc.', action: 'submitted verification documents', time: '5 minutes ago', icon: BusinessIcon, color: '#764ba2' },
  { id: 3, type: 'interview', user: 'Sarah Miller', action: 'completed AI interview', time: '12 minutes ago', icon: VideoCallIcon, color: '#f093fb' },
  { id: 4, type: 'payment', user: 'StartupXYZ', action: 'upgraded to Pro plan', time: '18 minutes ago', icon: MoneyIcon, color: '#4ade80' },
  { id: 5, type: 'fraud', user: 'System Alert', action: 'detected suspicious activity', time: '25 minutes ago', icon: WarningIcon, color: '#fbbf24' },
  { id: 6, type: 'job', user: 'Innovation Labs', action: 'posted 3 new jobs', time: '32 minutes ago', icon: WorkIcon, color: '#60a5fa' },
];

const quickActions = [
  { label: 'Document Verifications', count: 15, color: '#667eea', path: '/super-admin/verifications' },
  { label: 'Account Approvals', count: 8, color: '#764ba2', path: '/super-admin/approvals' },
  { label: 'Fraud Investigations', count: 3, color: '#ef4444', path: '/super-admin/fraud' },
  { label: 'Payment Disputes', count: 7, color: '#f59e0b', path: '/super-admin/disputes' },
  { label: 'Interview Reviews', count: 12, color: '#10b981', path: '/super-admin/reviews' },
  { label: 'Report Requests', count: 4, color: '#6366f1', path: '/super-admin/reports' },
];

const systemHealth = [
  { service: 'API Service', status: 'online', responseTime: '45ms', uptime: '99.97%', icon: CloudIcon },
  { service: 'Database', status: 'online', connections: '234/500', queryTime: '12ms', icon: StorageIcon },
  { service: 'AI Service', status: 'online', sessions: 12, processing: '2.3s', icon: AssessmentIcon },
  { service: 'Storage', status: 'warning', usage: '78%', total: '287GB/500GB', icon: MemoryIcon },
  { service: 'Payment Gateway', status: 'online', lastTx: '2 mins ago', icon: MoneyIcon },
];

const criticalAlerts = [
  { id: 1, priority: 'high', message: 'Fraud detected in Interview #8472', time: '5 mins ago', type: 'fraud' },
  { id: 2, priority: 'medium', message: 'Payment gateway latency spike detected', time: '15 mins ago', type: 'performance' },
  { id: 3, priority: 'medium', message: '5 verification requests older than 24 hours', time: '1 hour ago', type: 'pending' },
  { id: 4, priority: 'info', message: 'System backup completed successfully', time: '2 hours ago', type: 'system' },
  { id: 5, priority: 'info', message: 'New feature rollout scheduled for tomorrow', time: '3 hours ago', type: 'update' },
];

const topCompanies = [
  { rank: 1, name: 'TechCorp Industries', jobs: 234, hires: 187, successRate: 79.9, logo: null },
  { rank: 2, name: 'StartupXYZ', jobs: 156, hires: 98, successRate: 62.8, logo: null },
  { rank: 3, name: 'BigCo Enterprises', jobs: 98, hires: 76, successRate: 77.6, logo: null },
  { rank: 4, name: 'Innovation Labs', jobs: 87, hires: 54, successRate: 62.1, logo: null },
  { rank: 5, name: 'Future Tech', jobs: 76, hires: 52, successRate: 68.4, logo: null },
];

const topJobseekers = [
  { rank: 1, name: 'John Doe', interviews: 12, avgScore: 95.2, hired: true },
  { rank: 2, name: 'Sarah Miller', interviews: 8, avgScore: 92.8, hired: true },
  { rank: 3, name: 'Mike Roberts', interviews: 10, avgScore: 90.5, hired: false },
  { rank: 4, name: 'Emily Chen', interviews: 15, avgScore: 89.3, hired: true },
  { rank: 5, name: 'David Park', interviews: 7, avgScore: 87.9, hired: false },
];

// ============================================================
// MAIN COMPONENT
// ============================================================

const SuperAdminDashboard = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  useEffect(() => {
    // Simulate initial load
    setTimeout(() => setLoading(false), 1000);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, color: '#fff' }}>
            Dashboard Overview
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            Real-time platform insights and analytics
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            sx={{
              borderColor: 'rgba(255,255,255,0.2)',
              color: '#fff',
              '&:hover': { borderColor: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.05)' },
            }}
          >
            Filter
          </Button>
          <IconButton
            onClick={handleRefresh}
            sx={{
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              '&:hover': { background: 'rgba(255,255,255,0.2)' },
            }}
          >
            <RefreshIcon sx={{ animation: refreshing ? `${pulse} 1s infinite` : 'none' }} />
          </IconButton>
        </Box>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Revenue Card */}
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard gradient="rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.2) 100%">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: 1 }}>
                  Total Revenue
                </Typography>
                <MetricValue>{formatCurrency(platformKPIs.revenue.value)}</MetricValue>
              </Box>
              <Avatar sx={{ background: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                <MoneyIcon sx={{ color: '#fff' }} />
              </Avatar>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <TrendBadge
                positive={platformKPIs.revenue.trend === 'up'}
                icon={platformKPIs.revenue.trend === 'up' ? <TrendingUpIcon /> : <TrendingDownIcon />}
                label={`${platformKPIs.revenue.change > 0 ? '+' : ''}${platformKPIs.revenue.change}%`}
                size="small"
              />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                vs last month
              </Typography>
            </Box>
          </KPICard>
        </Grid>

        {/* Users Card */}
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard gradient="rgba(118, 75, 162, 0.3) 0%, rgba(102, 126, 234, 0.2) 100%">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: 1 }}>
                  Active Users
                </Typography>
                <MetricValue>{formatNumber(platformKPIs.users.value)}</MetricValue>
              </Box>
              <Avatar sx={{ background: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                <PeopleIcon sx={{ color: '#fff' }} />
              </Avatar>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <TrendBadge
                positive={platformKPIs.users.trend === 'up'}
                icon={platformKPIs.users.trend === 'up' ? <TrendingUpIcon /> : <TrendingDownIcon />}
                label={`${platformKPIs.users.change > 0 ? '+' : ''}${platformKPIs.users.change}%`}
                size="small"
              />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                vs last month
              </Typography>
            </Box>
          </KPICard>
        </Grid>

        {/* Active Jobs Card */}
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard gradient="rgba(96, 165, 250, 0.3) 0%, rgba(59, 130, 246, 0.2) 100%">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: 1 }}>
                  Active Jobs
                </Typography>
                <MetricValue>{formatNumber(platformKPIs.jobs.value)}</MetricValue>
              </Box>
              <Avatar sx={{ background: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                <WorkIcon sx={{ color: '#fff' }} />
              </Avatar>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <TrendBadge
                positive={platformKPIs.jobs.trend === 'up'}
                icon={platformKPIs.jobs.trend === 'up' ? <TrendingUpIcon /> : <TrendingDownIcon />}
                label={`${platformKPIs.jobs.change > 0 ? '+' : ''}${platformKPIs.jobs.change}%`}
                size="small"
              />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                vs last month
              </Typography>
            </Box>
          </KPICard>
        </Grid>

        {/* Interviews Card */}
        <Grid item xs={12} sm={6} lg={3}>
          <KPICard gradient="rgba(74, 222, 128, 0.3) 0%, rgba(34, 197, 94, 0.2) 100%">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: 1 }}>
                  AI Interviews
                </Typography>
                <MetricValue>{formatNumber(platformKPIs.interviews.value)}</MetricValue>
              </Box>
              <Avatar sx={{ background: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                <VideoCallIcon sx={{ color: '#fff' }} />
              </Avatar>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <TrendBadge
                positive={platformKPIs.interviews.trend === 'up'}
                icon={platformKPIs.interviews.trend === 'up' ? <TrendingUpIcon /> : <TrendingDownIcon />}
                label={`${platformKPIs.interviews.change > 0 ? '+' : ''}${platformKPIs.interviews.change}%`}
                size="small"
              />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                vs last month
              </Typography>
            </Box>
          </KPICard>
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Revenue Chart */}
        <Grid item xs={12} lg={7}>
          <GlassCard>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                Revenue Overview
              </Typography>
              <Stack direction="row" spacing={1}>
                {['Day', 'Week', 'Month'].map((period) => (
                  <Chip
                    key={period}
                    label={period}
                    size="small"
                    onClick={() => setSelectedPeriod(period.toLowerCase())}
                    sx={{
                      background: selectedPeriod === period.toLowerCase() 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'rgba(255,255,255,0.1)',
                      color: '#fff',
                      cursor: 'pointer',
                      '&:hover': { background: 'rgba(255,255,255,0.2)' },
                    }}
                  />
                ))}
              </Stack>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#667eea" name="Total Revenue" radius={[8, 8, 0, 0]} />
                <Bar dataKey="subscriptions" fill="#764ba2" name="Subscriptions" radius={[8, 8, 0, 0]} />
                <Bar dataKey="transactions" fill="#f093fb" name="Transactions" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        {/* User Growth Chart */}
        <Grid item xs={12} lg={5}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff', mb: 3 }}>
              User Growth Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="jobseekers"
                  stackId="1"
                  stroke="#667eea"
                  fill="url(#colorJobseekers)"
                  name="Jobseekers"
                />
                <Area
                  type="monotone"
                  dataKey="employers"
                  stackId="1"
                  stroke="#764ba2"
                  fill="url(#colorEmployers)"
                  name="Employers"
                />
                <defs>
                  <linearGradient id="colorJobseekers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorEmployers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#764ba2" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#764ba2" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Platform Health & Alerts Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* System Health */}
        <Grid item xs={12} lg={6}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff', mb: 3 }}>
              System Health
            </Typography>
            <Stack spacing={2}>
              {systemHealth.map((service, index) => (
                <Box key={index}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ background: 'rgba(255,255,255,0.1)', width: 40, height: 40 }}>
                        <service.icon sx={{ color: '#fff', fontSize: 20 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                          {service.service}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {service.responseTime || service.connections || service.sessions || service.usage || service.lastTx}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      icon={<CircleIcon sx={{ fontSize: 8 }} />}
                      label={service.status}
                      size="small"
                      sx={{
                        background: service.status === 'online' 
                          ? 'rgba(74, 222, 128, 0.2)'
                          : 'rgba(251, 191, 36, 0.2)',
                        color: service.status === 'online' ? '#4ade80' : '#fbbf24',
                        border: `1px solid ${service.status === 'online' ? 'rgba(74, 222, 128, 0.3)' : 'rgba(251, 191, 36, 0.3)'}`,
                      }}
                    />
                  </Box>
                  {index < systemHealth.length - 1 && <Divider sx={{ background: 'rgba(255,255,255,0.1)' }} />}
                </Box>
              ))}
            </Stack>
          </GlassCard>
        </Grid>

        {/* Critical Alerts */}
        <Grid item xs={12} lg={6}>
          <GlassCard>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                Critical Alerts
              </Typography>
              <Badge badgeContent={criticalAlerts.filter(a => a.priority === 'high').length} color="error">
                <NotifIcon sx={{ color: '#fff' }} />
              </Badge>
            </Box>
            <Stack spacing={2}>
              {criticalAlerts.map((alert) => (
                <Alert
                  key={alert.id}
                  severity={alert.priority === 'high' ? 'error' : alert.priority === 'medium' ? 'warning' : 'info'}
                  sx={{
                    background: 'rgba(255,255,255,0.05)',
                    color: '#fff',
                    '& .MuiAlert-icon': {
                      color: alert.priority === 'high' ? '#ef4444' : alert.priority === 'medium' ? '#fbbf24' : '#60a5fa',
                    },
                  }}
                  action={
                    <IconButton size="small" sx={{ color: '#fff' }}>
                      <ArrowIcon fontSize="small" />
                    </IconButton>
                  }
                >
                  <AlertTitle sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                    {alert.priority.toUpperCase()}
                  </AlertTitle>
                  <Typography variant="caption" sx={{ display: 'block' }}>
                    {alert.message}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', display: 'block', mt: 0.5 }}>
                    {alert.time}
                  </Typography>
                </Alert>
              ))}
            </Stack>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Quick Actions & Activity Feed Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Quick Actions */}
        <Grid item xs={12} lg={4}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff', mb: 3 }}>
              Quick Actions
            </Typography>
            <Stack spacing={1.5}>
              {quickActions.map((action, index) => (
                <Box
                  key={index}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    background: 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.1)',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {action.label}
                  </Typography>
                  <Badge
                    badgeContent={action.count}
                    sx={{
                      '& .MuiBadge-badge': {
                        background: action.color,
                        color: '#fff',
                        fontWeight: 600,
                      },
                    }}
                  >
                    <ArrowIcon sx={{ color: 'rgba(255,255,255,0.6)' }} />
                  </Badge>
                </Box>
              ))}
            </Stack>
          </GlassCard>
        </Grid>

        {/* Activity Feed */}
        <Grid item xs={12} lg={8}>
          <GlassCard>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff' }}>
                Live Activity Feed
              </Typography>
              <Chip
                label="Auto-refresh: ON"
                size="small"
                sx={{
                  background: 'rgba(74, 222, 128, 0.2)',
                  color: '#4ade80',
                  animation: `${pulse} 2s infinite`,
                }}
              />
            </Box>
            <List sx={{ p: 0 }}>
              {activityFeed.map((activity) => (
                <React.Fragment key={activity.id}>
                  <ListItem
                    sx={{
                      px: 0,
                      '&:hover': { background: 'rgba(255,255,255,0.03)' },
                      borderRadius: 1,
                      cursor: 'pointer',
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ background: `${activity.color}33`, border: `2px solid ${activity.color}` }}>
                        <activity.icon sx={{ color: activity.color, fontSize: 20 }} />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                          {activity.user} <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 400 }}>{activity.action}</span>
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                          {activity.time}
                        </Typography>
                      }
                    />
                  </ListItem>
                  {activity.id < activityFeed.length && <Divider sx={{ background: 'rgba(255,255,255,0.05)' }} />}
                </React.Fragment>
              ))}
            </List>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Top Performers Row */}
      <Grid container spacing={3}>
        {/* Top Companies */}
        <Grid item xs={12} lg={6}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff', mb: 3 }}>
              Top Performing Companies
            </Typography>
            <Stack spacing={2}>
              {topCompanies.map((company) => (
                <Box
                  key={company.rank}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    background: 'rgba(255,255,255,0.03)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    '&:hover': { background: 'rgba(255,255,255,0.08)' },
                    cursor: 'pointer',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: company.rank <= 3 
                        ? company.rank === 1 ? '#FFD700' : company.rank === 2 ? '#C0C0C0' : '#CD7F32'
                        : 'rgba(255,255,255,0.6)',
                      minWidth: 30,
                    }}
                  >
                    {company.rank === 1 ? '🥇' : company.rank === 2 ? '🥈' : company.rank === 3 ? '🥉' : company.rank}
                  </Typography>
                  <Avatar sx={{ background: 'rgba(102, 126, 234, 0.2)', width: 40, height: 40 }}>
                    <BusinessIcon sx={{ color: '#667eea' }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                      {company.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {company.jobs} jobs • {company.hires} hires
                    </Typography>
                  </Box>
                  <Chip
                    label={`${company.successRate}%`}
                    size="small"
                    sx={{
                      background: 'rgba(74, 222, 128, 0.2)',
                      color: '#4ade80',
                      fontWeight: 600,
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </GlassCard>
        </Grid>

        {/* Top Jobseekers */}
        <Grid item xs={12} lg={6}>
          <GlassCard>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#fff', mb: 3 }}>
              Top Jobseekers
            </Typography>
            <Stack spacing={2}>
              {topJobseekers.map((jobseeker) => (
                <Box
                  key={jobseeker.rank}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    background: 'rgba(255,255,255,0.03)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    '&:hover': { background: 'rgba(255,255,255,0.08)' },
                    cursor: 'pointer',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: jobseeker.rank <= 3 
                        ? jobseeker.rank === 1 ? '#FFD700' : jobseeker.rank === 2 ? '#C0C0C0' : '#CD7F32'
                        : 'rgba(255,255,255,0.6)',
                      minWidth: 30,
                    }}
                  >
                    {jobseeker.rank === 1 ? '🥇' : jobseeker.rank === 2 ? '🥈' : jobseeker.rank === 3 ? '🥉' : jobseeker.rank}
                  </Typography>
                  <Avatar sx={{ background: 'rgba(118, 75, 162, 0.2)', width: 40, height: 40 }}>
                    <PersonIcon sx={{ color: '#764ba2' }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                      {jobseeker.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {jobseeker.interviews} interviews • {jobseeker.avgScore}% avg score
                    </Typography>
                  </Box>
                  <Chip
                    icon={jobseeker.hired ? <CheckIcon sx={{ fontSize: 14 }} /> : null}
                    label={jobseeker.hired ? 'Hired' : 'Pending'}
                    size="small"
                    sx={{
                      background: jobseeker.hired ? 'rgba(74, 222, 128, 0.2)' : 'rgba(251, 191, 36, 0.2)',
                      color: jobseeker.hired ? '#4ade80' : '#fbbf24',
                      border: `1px solid ${jobseeker.hired ? 'rgba(74, 222, 128, 0.3)' : 'rgba(251, 191, 36, 0.3)'}`,
                      fontWeight: 600,
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SuperAdminDashboard;