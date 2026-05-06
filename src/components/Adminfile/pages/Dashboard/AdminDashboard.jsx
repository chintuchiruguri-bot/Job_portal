// src/components/Adminfile/pages/Dashboard/AdminDashboard.jsx

import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Button,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  AvatarGroup,
  useTheme,
  useMediaQuery,
  IconButton,
  Tooltip,
  Divider,
  Badge,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  ButtonGroup,
  Stack,
  Alert,
  AlertTitle,
  CircularProgress,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  People,
  Work,
  VideoCall,
  Payment,
  WarningAmber,
  CheckCircle,
  AccessTime,
  ArrowRight,
  MoreVert,
  Refresh,
  Download,
  FilterList,
  Schedule,
  Business,
  Assessment,
  NotificationsActive,
  Security,
  Speed,
  Language,
  AttachMoney,
  PersonAdd,
  WorkOff,
  Circle,
  ArrowUpward,
  ArrowDownward,
  RemoveRedEye,
  Edit,
  Delete,
  Star,
  Visibility,
  Share,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  ShowChart,
  CalendarToday,
  LocationOn,
  Email,
  Phone,
  Category,
  LocalOffer,
  Timer,
  ThumbUp,
  Group,
  AccountBalance,
  CreditCard,
  Wallet,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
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
  ComposedChart,
  Scatter,
  ScatterChart,
  ZAxis,
  RadialBarChart,
  RadialBar,
} from 'recharts';
import { adminTheme } from '../../constants/adminTheme';

// ============================================================================
// MOCK DATA - Extended and Comprehensive
// ============================================================================

const dashboardStats = [
  {
    id: 1,
    label: 'Total Users',
    value: '2.5M',
    actualValue: 2500000,
    change: '+12.5%',
    changeValue: 12.5,
    trend: 'up',
    icon: People,
    color: '#2563EB',
    bgColor: '#2563EB20',
    subtitle: 'Last 30 days',
    description: 'Active registered users',
    target: 3000000,
    targetPercentage: 83.3,
  },
  {
    id: 2,
    label: 'Active Jobs',
    value: '45.2K',
    actualValue: 45200,
    change: '+8.3%',
    changeValue: 8.3,
    trend: 'up',
    icon: Work,
    color: '#1E40AF',
    bgColor: '#1E40AF20',
    subtitle: 'Currently open',
    description: 'Job postings available',
    target: 50000,
    targetPercentage: 90.4,
  },
  {
    id: 3,
    label: 'Interviews Today',
    value: '1,234',
    actualValue: 1234,
    change: '-2.1%',
    changeValue: -2.1,
    trend: 'down',
    icon: VideoCall,
    color: '#3B82F6',
    bgColor: '#3B82F620',
    subtitle: 'Scheduled',
    description: 'Video interviews',
    target: 1500,
    targetPercentage: 82.3,
  },
  {
    id: 4,
    label: 'Revenue (Today)',
    value: '$45.2K',
    actualValue: 45200,
    change: '+24.5%',
    changeValue: 24.5,
    trend: 'up',
    icon: Payment,
    color: '#60A5FA',
    bgColor: '#60A5FA20',
    subtitle: 'Daily earnings',
    description: 'Total revenue',
    target: 50000,
    targetPercentage: 90.4,
  },
  {
    id: 5,
    label: 'New Companies',
    value: '342',
    actualValue: 342,
    change: '+18.2%',
    changeValue: 18.2,
    trend: 'up',
    icon: Business,
    color: '#2563EB',
    bgColor: '#2563EB20',
    subtitle: 'This month',
    description: 'Registered companies',
    target: 400,
    targetPercentage: 85.5,
  },
  {
    id: 6,
    label: 'Job Applications',
    value: '89.4K',
    actualValue: 89400,
    change: '+15.7%',
    changeValue: 15.7,
    trend: 'up',
    icon: PersonAdd,
    color: '#1E40AF',
    bgColor: '#1E40AF20',
    subtitle: 'Last 7 days',
    description: 'Total applications',
    target: 100000,
    targetPercentage: 89.4,
  },
  {
    id: 7,
    label: 'Success Rate',
    value: '78.5%',
    actualValue: 78.5,
    change: '+3.2%',
    changeValue: 3.2,
    trend: 'up',
    icon: CheckCircle,
    color: '#10B981',
    bgColor: '#10B98120',
    subtitle: 'Hire success',
    description: 'Interview to hire',
    target: 85,
    targetPercentage: 92.4,
  },
  {
    id: 8,
    label: 'Avg. Time to Hire',
    value: '14 days',
    actualValue: 14,
    change: '-5.3%',
    changeValue: -5.3,
    trend: 'up',
    icon: Timer,
    color: '#F59E0B',
    bgColor: '#F59E0B20',
    subtitle: 'Improved',
    description: 'Time to fill position',
    target: 10,
    targetPercentage: 71.4,
  },
];

const userActivityData = [
  { name: 'Mon', users: 4000, interviews: 2400, jobs: 2210, applications: 3200, revenue: 12000 },
  { name: 'Tue', users: 3000, interviews: 1398, jobs: 2290, applications: 2800, revenue: 9800 },
  { name: 'Wed', users: 2000, interviews: 9800, jobs: 2000, applications: 8500, revenue: 28000 },
  { name: 'Thu', users: 2780, interviews: 3908, jobs: 2108, applications: 4200, revenue: 15200 },
  { name: 'Fri', users: 1890, interviews: 4800, jobs: 2010, applications: 5100, revenue: 18500 },
  { name: 'Sat', users: 2390, interviews: 3800, jobs: 2000, applications: 4000, revenue: 14200 },
  { name: 'Sun', users: 3490, interviews: 4300, jobs: 2100, applications: 4500, revenue: 16800 },
];

const revenueData = [
  { name: 'Jan', revenue: 45000, target: 40000, subscriptions: 12000, jobPosts: 18000, featured: 15000 },
  { name: 'Feb', revenue: 52000, target: 50000, subscriptions: 15000, jobPosts: 20000, featured: 17000 },
  { name: 'Mar', revenue: 48000, target: 45000, subscriptions: 14000, jobPosts: 19000, featured: 15000 },
  { name: 'Apr', revenue: 61000, target: 55000, subscriptions: 18000, jobPosts: 23000, featured: 20000 },
  { name: 'May', revenue: 55000, target: 52000, subscriptions: 16000, jobPosts: 21000, featured: 18000 },
  { name: 'Jun', revenue: 67000, target: 60000, subscriptions: 20000, jobPosts: 25000, featured: 22000 },
  { name: 'Jul', revenue: 72000, target: 65000, subscriptions: 22000, jobPosts: 27000, featured: 23000 },
  { name: 'Aug', revenue: 69000, target: 62000, subscriptions: 21000, jobPosts: 26000, featured: 22000 },
];

const categoryDistribution = [
  { name: 'Technology', value: 4200, percentage: 35, color: '#2563EB' },
  { name: 'Finance', value: 3100, percentage: 26, color: '#10B981' },
  { name: 'Healthcare', value: 2400, percentage: 20, color: '#F59E0B' },
  { name: 'Marketing', value: 1500, percentage: 12, color: '#EF4444' },
  { name: 'Sales', value: 800, percentage: 7, color: '#8B5CF6' },
];

const geographicData = [
  { name: 'North America', users: 45000, jobs: 12000, revenue: 250000 },
  { name: 'Europe', users: 38000, jobs: 9500, revenue: 180000 },
  { name: 'Asia Pacific', users: 52000, jobs: 15000, revenue: 220000 },
  { name: 'Latin America', users: 18000, jobs: 4200, revenue: 85000 },
  { name: 'Middle East', users: 12000, jobs: 3100, revenue: 62000 },
  { name: 'Africa', users: 8000, jobs: 2200, revenue: 38000 },
];

const skillDemandData = [
  { skill: 'JavaScript', demand: 95, supply: 78, gap: 17 },
  { skill: 'Python', demand: 88, supply: 82, gap: 6 },
  { skill: 'React', demand: 92, supply: 71, gap: 21 },
  { skill: 'Node.js', demand: 85, supply: 69, gap: 16 },
  { skill: 'AWS', demand: 90, supply: 65, gap: 25 },
  { skill: 'Machine Learning', demand: 87, supply: 58, gap: 29 },
];

const performanceMetrics = [
  { metric: 'Platform Speed', value: 92, target: 95, color: '#10B981' },
  { metric: 'User Satisfaction', value: 87, target: 90, color: '#2563EB' },
  { metric: 'Job Match Rate', value: 78, target: 85, color: '#F59E0B' },
  { metric: 'Response Time', value: 94, target: 95, color: '#10B981' },
  { metric: 'System Uptime', value: 99.8, target: 99.9, color: '#10B981' },
];

const recentActivities = [
  {
    id: 1,
    user: 'John Doe',
    action: 'Posted a new job',
    company: 'TechNova Inc.',
    time: '2 hours ago',
    status: 'success',
    avatar: 'JD',
    category: 'Job Posting',
    location: 'San Francisco, CA',
    salary: '$120K - $150K',
  },
  {
    id: 2,
    user: 'Sarah Smith',
    action: 'Completed an interview',
    company: 'DataMint Corp',
    time: '4 hours ago',
    status: 'success',
    avatar: 'SS',
    category: 'Interview',
    location: 'New York, NY',
    rating: 4.5,
  },
  {
    id: 3,
    user: 'Mike Johnson',
    action: 'Account flagged for review',
    company: 'Independent',
    time: '6 hours ago',
    status: 'warning',
    avatar: 'MJ',
    category: 'Security',
    reason: 'Suspicious activity',
  },
  {
    id: 4,
    user: 'Emily Brown',
    action: 'Applied for a job',
    company: 'Cloudify',
    time: '8 hours ago',
    status: 'info',
    avatar: 'EB',
    category: 'Application',
    position: 'Senior Developer',
  },
  {
    id: 5,
    user: 'David Lee',
    action: 'Upgraded to Premium',
    company: 'FinPeak Solutions',
    time: '10 hours ago',
    status: 'success',
    avatar: 'DL',
    category: 'Subscription',
    plan: 'Enterprise',
  },
  {
    id: 6,
    user: 'Lisa Chen',
    action: 'Scheduled interview',
    company: 'AI Innovations',
    time: '12 hours ago',
    status: 'info',
    avatar: 'LC',
    category: 'Interview',
    date: 'Tomorrow, 2:00 PM',
  },
];

const topCompanies = [
  {
    id: 1,
    name: 'TechNova',
    logo: 'TN',
    jobs: 45,
    hires: 23,
    applications: 892,
    status: 'Active',
    plan: 'Enterprise',
    revenue: 12500,
    rating: 4.8,
    successRate: 51.1,
    industry: 'Technology',
    location: 'San Francisco',
  },
  {
    id: 2,
    name: 'DataMint',
    logo: 'DM',
    jobs: 32,
    hires: 18,
    applications: 654,
    status: 'Active',
    plan: 'Premium',
    revenue: 8900,
    rating: 4.6,
    successRate: 56.3,
    industry: 'Data Analytics',
    location: 'New York',
  },
  {
    id: 3,
    name: 'Cloudify',
    logo: 'CF',
    jobs: 28,
    hires: 15,
    applications: 512,
    status: 'Active',
    plan: 'Premium',
    revenue: 7200,
    rating: 4.7,
    successRate: 53.6,
    industry: 'Cloud Services',
    location: 'Seattle',
  },
  {
    id: 4,
    name: 'FinPeak',
    logo: 'FP',
    jobs: 19,
    hires: 12,
    applications: 398,
    status: 'Pending Review',
    plan: 'Basic',
    revenue: 4500,
    rating: 4.3,
    successRate: 63.2,
    industry: 'Finance',
    location: 'Boston',
  },
  {
    id: 5,
    name: 'HealthTech Pro',
    logo: 'HT',
    jobs: 25,
    hires: 14,
    applications: 467,
    status: 'Active',
    plan: 'Premium',
    revenue: 6800,
    rating: 4.5,
    successRate: 56.0,
    industry: 'Healthcare',
    location: 'Chicago',
  },
];

const pendingReviews = [
  {
    id: 1,
    type: 'Job Posting',
    company: 'StartupX',
    title: 'Senior Full Stack Developer',
    submittedBy: 'Michael Brown',
    submittedAt: '2 hours ago',
    priority: 'high',
    flagReason: 'Salary verification needed',
  },
  {
    id: 2,
    type: 'Company Profile',
    company: 'NewTech Solutions',
    title: 'Profile Update Request',
    submittedBy: 'Jennifer White',
    submittedAt: '5 hours ago',
    priority: 'medium',
    flagReason: 'Document verification',
  },
  {
    id: 3,
    type: 'User Report',
    company: 'N/A',
    title: 'Inappropriate Content Report',
    submittedBy: 'System',
    submittedAt: '1 day ago',
    priority: 'high',
    flagReason: 'Content policy violation',
  },
  {
    id: 4,
    type: 'Refund Request',
    company: 'SmallBiz Corp',
    title: 'Subscription Refund',
    submittedBy: 'Robert Taylor',
    submittedAt: '2 days ago',
    priority: 'low',
    flagReason: 'Duplicate charge',
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Virtual Career Fair',
    date: '2025-01-15',
    time: '10:00 AM',
    attendees: 2500,
    companies: 45,
    type: 'event',
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'Platform Maintenance',
    date: '2025-01-12',
    time: '02:00 AM',
    duration: '2 hours',
    type: 'maintenance',
    status: 'scheduled',
  },
  {
    id: 3,
    title: 'Webinar: AI in Recruiting',
    date: '2025-01-18',
    time: '03:00 PM',
    attendees: 500,
    speaker: 'Dr. Jane Smith',
    type: 'webinar',
    status: 'upcoming',
  },
];

const systemAlerts = [
  {
    id: 1,
    severity: 'warning',
    title: 'High Server Load',
    message: 'Server CPU usage at 85%. Consider scaling resources.',
    time: '30 minutes ago',
    action: 'View Details',
  },
  {
    id: 2,
    severity: 'info',
    title: 'New Feature Release',
    message: 'Video interview recording feature is now available.',
    time: '2 hours ago',
    action: 'Learn More',
  },
  {
    id: 3,
    severity: 'error',
    title: 'Payment Gateway Issue',
    message: 'Some users reporting payment failures. Team investigating.',
    time: '4 hours ago',
    action: 'View Status',
  },
];

const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const StatCard = ({ stat, onViewDetails }) => {
  const IconComponent = stat.icon;
  
  return (
    <Card
      sx={{
        borderRadius: 3,
        background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
        border: '1px solid rgba(37, 99, 235, 0.1)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 40px rgba(37, 99, 235, 0.15)',
          borderColor: 'rgba(37, 99, 235, 0.3)',
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: -20,
          right: -20,
          width: 140,
          height: 140,
          borderRadius: '50%',
          background: stat.bgColor,
          opacity: 0.4,
          transition: 'all 0.3s',
        },
        '&:hover::before': {
          opacity: 0.6,
          transform: 'scale(1.1)',
        },
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              background: stat.bgColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 12px ${stat.bgColor}`,
            }}
          >
            <IconComponent sx={{ color: stat.color, fontSize: 28 }} />
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Chip
              icon={stat.trend === 'up' ? <TrendingUp /> : <TrendingDown />}
              label={stat.change}
              color={stat.trend === 'up' ? 'success' : 'error'}
              size="small"
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, color: adminTheme.text.primary }}>
          {stat.value}
        </Typography>
        
        <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
          {stat.label}
        </Typography>

        <Typography variant="caption" color="textSecondary" display="block" sx={{ mb: 2 }}>
          {stat.subtitle}
        </Typography>

        {/* Progress Bar */}
        <Box sx={{ mb: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" color="textSecondary">
              Target Progress
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 600, color: stat.color }}>
              {stat.targetPercentage.toFixed(1)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={stat.targetPercentage}
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: `${stat.color}20`,
              '& .MuiLinearProgress-bar': {
                backgroundColor: stat.color,
                borderRadius: 3,
              },
            }}
          />
        </Box>

        {onViewDetails && (
          <Button
            size="small"
            endIcon={<ArrowRight />}
            onClick={() => onViewDetails(stat)}
            sx={{
              mt: 1,
              color: stat.color,
              '&:hover': {
                backgroundColor: stat.bgColor,
              },
            }}
          >
            View Details
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

const MetricCard = ({ title, value, subtitle, icon, color, trend }) => {
  const IconComponent = icon;
  
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
        transition: 'all 0.3s',
        '&:hover': {
          borderColor: color,
          boxShadow: `0 4px 20px ${color}30`,
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            backgroundColor: `${color}20`,
            display: 'flex',
          }}
        >
          <IconComponent sx={{ color, fontSize: 20 }} />
        </Box>
        {trend && (
          <Chip
            label={trend}
            size="small"
            color={trend.startsWith('+') ? 'success' : 'error'}
            sx={{ height: 20, fontSize: '0.7rem' }}
          />
        )}
      </Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        {value}
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.875rem' }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Paper>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const AdminDashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const handleViewDetails = (stat) => {
    console.log('View details for:', stat);
  };

  return (
    <Box sx={{ width: '100%', pb: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: adminTheme.text.primary }}>
              Dashboard Overview
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CalendarToday sx={{ fontSize: 16 }} />
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
              {' • '}
              {currentTime.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <Select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="today">Today</MenuItem>
                <MenuItem value="week">This Week</MenuItem>
                <MenuItem value="month">This Month</MenuItem>
                <MenuItem value="year">This Year</MenuItem>
              </Select>
            </FormControl>

            <Tooltip title="Refresh Data">
              <IconButton
                onClick={handleRefresh}
                disabled={refreshing}
                sx={{
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                {refreshing ? <CircularProgress size={20} /> : <Refresh />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Download Report">
              <IconButton
                sx={{
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <Download />
              </IconButton>
            </Tooltip>

            <Button
              variant="contained"
              startIcon={<FilterList />}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                boxShadow: 'none',
                background: adminTheme.primary.gradient,
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                },
              }}
            >
              Filters
            </Button>
          </Box>
        </Box>
      </Box>

      {/* System Alerts */}
      {systemAlerts.length > 0 && (
        <Box sx={{ mb: 4 }}>
          <Stack spacing={1}>
            {systemAlerts.slice(0, 2).map((alert) => (
              <Alert
                key={alert.id}
                severity={alert.severity}
                action={
                  <Button size="small" color="inherit">
                    {alert.action}
                  </Button>
                }
                sx={{ borderRadius: 2 }}
              >
                <AlertTitle sx={{ fontWeight: 600 }}>{alert.title}</AlertTitle>
                {alert.message} • {alert.time}
              </Alert>
            ))}
          </Stack>
        </Box>
      )}

      {/* Main Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {dashboardStats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.id}>
            <StatCard stat={stat} onViewDetails={handleViewDetails} />
          </Grid>
        ))}
      </Grid>

      {/* Quick Metrics Row */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={3}>
          <MetricCard
            title="Platform Speed"
            value="1.2s"
            subtitle="Avg load time"
            icon={Speed}
            color="#10B981"
            trend="-0.3s"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <MetricCard
            title="Active Now"
            value="12.4K"
            subtitle="Users online"
            icon={Circle}
            color="#2563EB"
            trend="+2.1K"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <MetricCard
            title="Conversion Rate"
            value="3.8%"
            subtitle="Visitor to signup"
            icon={TrendingUp}
            color="#8B5CF6"
            trend="+0.5%"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <MetricCard
            title="Support Tickets"
            value="23"
            subtitle="Pending"
            icon={WarningAmber}
            color="#F59E0B"
          />
        </Grid>
      </Grid>

      {/* Charts Section - Row 1 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* User Activity Chart */}
        <Grid item xs={12} lg={8}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ShowChart sx={{ color: adminTheme.primary.main }} />
                  User Activity Trends
                </Box>
              }
              subheader="Weekly overview of platform engagement"
              action={
                <ButtonGroup size="small" variant="outlined">
                  <Button>Users</Button>
                  <Button>Interviews</Button>
                  <Button>Revenue</Button>
                </ButtonGroup>
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={userActivityData}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="name" stroke={adminTheme.text.secondary} />
                  <YAxis yAxisId="left" stroke={adminTheme.text.secondary} />
                  <YAxis yAxisId="right" orientation="right" stroke={adminTheme.text.secondary} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid rgba(37, 99, 235, 0.1)',
                      borderRadius: 8,
                    }}
                  />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="users"
                    stroke="#2563EB"
                    fillOpacity={1}
                    fill="url(#colorUsers)"
                    strokeWidth={2}
                  />
                  <Bar yAxisId="left" dataKey="interviews" fill="#60A5FA" radius={[8, 8, 0, 0]} />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: '#10B981', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Category Distribution */}
        <Grid item xs={12} lg={4}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
              height: '100%',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PieChartIcon sx={{ color: adminTheme.primary.main }} />
                  Job Categories
                </Box>
              }
              subheader="Distribution by industry"
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Category List */}
              <Box sx={{ mt: 2 }}>
                {categoryDistribution.map((category, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 1,
                      p: 1,
                      borderRadius: 1,
                      '&:hover': { bgcolor: 'action.hover' },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          bgcolor: category.color,
                        }}
                      />
                      <Typography variant="body2">{category.name}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {category.value.toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section - Row 2 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Revenue Analysis */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AttachMoney sx={{ color: adminTheme.primary.main }} />
                  Revenue Analysis
                </Box>
              }
              subheader="Monthly revenue breakdown"
              action={
                <Chip label="↑ 23.5% vs last year" color="success" size="small" />
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="name" stroke={adminTheme.text.secondary} />
                  <YAxis stroke={adminTheme.text.secondary} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid rgba(37, 99, 235, 0.1)',
                      borderRadius: 8,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="subscriptions" stackId="a" fill="#2563EB" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="jobPosts" stackId="a" fill="#60A5FA" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="featured" stackId="a" fill="#93C5FD" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Geographic Distribution */}
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Language sx={{ color: adminTheme.primary.main }} />
                  Geographic Distribution
                </Box>
              }
              subheader="Users and jobs by region"
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={geographicData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis type="number" stroke={adminTheme.text.secondary} />
                  <YAxis dataKey="name" type="category" stroke={adminTheme.text.secondary} width={100} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid rgba(37, 99, 235, 0.1)',
                      borderRadius: 8,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="users" fill="#2563EB" radius={[0, 8, 8, 0]} />
                  <Bar dataKey="jobs" fill="#10B981" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Skill Demand Analysis */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Assessment sx={{ color: adminTheme.primary.main }} />
                  Skill Demand vs Supply Analysis
                </Box>
              }
              subheader="Gap analysis for top skills"
              action={
                <Button size="small" endIcon={<ArrowRight />}>
                  Full Report
                </Button>
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <Grid container spacing={3}>
                {skillDemandData.map((skill, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        bgcolor: 'background.default',
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                        {skill.skill}
                      </Typography>
                      
                      <Box sx={{ mb: 1.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="textSecondary">
                            Demand
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 600 }}>
                            {skill.demand}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={skill.demand}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: 'rgba(37, 99, 235, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#2563EB',
                              borderRadius: 3,
                            },
                          }}
                        />
                      </Box>

                      <Box sx={{ mb: 1.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" color="textSecondary">
                            Supply
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 600 }}>
                            {skill.supply}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={skill.supply}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: '#10B981',
                              borderRadius: 3,
                            },
                          }}
                        />
                      </Box>

                      <Chip
                        label={`Gap: ${skill.gap}%`}
                        size="small"
                        color={skill.gap > 20 ? 'error' : skill.gap > 10 ? 'warning' : 'success'}
                        sx={{ mt: 1 }}
                      />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Performance Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={5}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
              height: '100%',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Speed sx={{ color: adminTheme.primary.main }} />
                  Performance Metrics
                </Box>
              }
              subheader="Real-time system health"
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={performanceMetrics}>
                  <PolarGrid stroke="rgba(0,0,0,0.1)" />
                  <PolarAngleAxis dataKey="metric" stroke={adminTheme.text.secondary} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} stroke={adminTheme.text.secondary} />
                  <Radar
                    name="Current"
                    dataKey="value"
                    stroke="#2563EB"
                    fill="#2563EB"
                    fillOpacity={0.5}
                  />
                  <Radar
                    name="Target"
                    dataKey="target"
                    stroke="#10B981"
                    fill="#10B981"
                    fillOpacity={0.3}
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>

              <Box sx={{ mt: 2 }}>
                {performanceMetrics.map((metric, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 1.5,
                    }}
                  >
                    <Typography variant="body2">{metric.metric}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {metric.value}%
                      </Typography>
                      {metric.value >= metric.target ? (
                        <CheckCircle sx={{ fontSize: 18, color: '#10B981' }} />
                      ) : (
                        <WarningAmber sx={{ fontSize: 18, color: '#F59E0B' }} />
                      )}
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Events */}
        <Grid item xs={12} md={7}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
              height: '100%',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarToday sx={{ color: adminTheme.primary.main }} />
                  Upcoming Events
                </Box>
              }
              subheader="Scheduled activities and maintenance"
              action={
                <Button size="small" endIcon={<ArrowRight />}>
                  View Calendar
                </Button>
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <Stack spacing={2}>
                {upcomingEvents.map((event) => (
                  <Paper
                    key={event.id}
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      gap: 2,
                      alignItems: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        borderColor: adminTheme.primary.main,
                        boxShadow: `0 4px 12px ${adminTheme.primary.main}20`,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        minWidth: 60,
                        textAlign: 'center',
                        p: 1,
                        borderRadius: 2,
                        bgcolor:
                          event.type === 'event'
                            ? 'rgba(37, 99, 235, 0.1)'
                            : event.type === 'maintenance'
                            ? 'rgba(245, 158, 11, 0.1)'
                            : 'rgba(16, 185, 129, 0.1)',
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {new Date(event.date).getDate()}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        {new Date(event.date).toLocaleString('default', { month: 'short' })}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {event.title}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        <Typography variant="caption" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTime sx={{ fontSize: 14 }} />
                          {event.time}
                        </Typography>
                        {event.attendees && (
                          <Typography variant="caption" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <People sx={{ fontSize: 14 }} />
                            {event.attendees.toLocaleString()} attendees
                          </Typography>
                        )}
                      </Box>
                    </Box>

                    <Chip
                      label={event.status}
                      size="small"
                      color={event.status === 'upcoming' ? 'primary' : 'default'}
                      variant="outlined"
                    />
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Section */}
      <Grid container spacing={3}>
        {/* Recent Activities */}
        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <NotificationsActive sx={{ color: adminTheme.primary.main }} />
                  Recent Activities
                </Box>
              }
              subheader="Latest platform activities"
              action={
                <Button size="small" endIcon={<ArrowRight />}>
                  View All
                </Button>
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent sx={{ maxHeight: 500, overflowY: 'auto' }}>
              <Stack spacing={2}>
                {recentActivities.map((activity, index) => (
                  <Paper
                    key={activity.id}
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s',
                      '&:hover': {
                        borderColor: adminTheme.primary.main,
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <Avatar
                        sx={{
                          background: `linear-gradient(135deg, ${COLORS[index % COLORS.length]}, ${
                            COLORS[(index + 1) % COLORS.length]
                          })`,
                          color: '#fff',
                          fontWeight: 700,
                        }}
                      >
                        {activity.avatar}
                      </Avatar>
                      
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                          {activity.user}
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                          {activity.action}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                          <Chip label={activity.category} size="small" variant="outlined" />
                          {activity.company && (
                            <Chip
                              icon={<Business sx={{ fontSize: 14 }} />}
                              label={activity.company}
                              size="small"
                              variant="outlined"
                            />
                          )}
                          {activity.location && (
                            <Chip
                              icon={<LocationOn sx={{ fontSize: 14 }} />}
                              label={activity.location}
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Typography variant="caption" color="textSecondary">
                            <AccessTime sx={{ fontSize: 12, verticalAlign: 'middle', mr: 0.5 }} />
                            {activity.time}
                          </Typography>
                          
                          <Chip
                            size="small"
                            icon={
                              activity.status === 'success' ? (
                                <CheckCircle />
                              ) : activity.status === 'warning' ? (
                                <WarningAmber />
                              ) : (
                                <AccessTime />
                              )
                            }
                            color={
                              activity.status === 'success'
                                ? 'success'
                                : activity.status === 'warning'
                                ? 'warning'
                                : 'default'
                            }
                            variant="outlined"
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Companies */}
        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Business sx={{ color: adminTheme.primary.main }} />
                  Top Hiring Companies
                </Box>
              }
              subheader="Performance metrics"
              action={
                <Button size="small" endIcon={<ArrowRight />}>
                  View All
                </Button>
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <TableContainer sx={{ maxHeight: 500 }}>
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, bgcolor: 'background.paper' }}>
                        Company
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, bgcolor: 'background.paper' }}>
                        Jobs
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, bgcolor: 'background.paper' }}>
                        Hires
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, bgcolor: 'background.paper' }}>
                        Success
                      </TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700, bgcolor: 'background.paper' }}>
                        Status
                      </TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, bgcolor: 'background.paper' }}>
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topCompanies.map((company, index) => (
                      <TableRow
                        key={company.id}
                        sx={{
                          '&:hover': { bgcolor: 'action.hover' },
                          '&:last-child td': { border: 0 },
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar
                              sx={{
                                width: 36,
                                height: 36,
                                background: `linear-gradient(135deg, ${COLORS[index % COLORS.length]}, ${
                                  COLORS[(index + 1) % COLORS.length]
                                })`,
                                fontSize: '0.875rem',
                                fontWeight: 700,
                              }}
                            >
                              {company.logo}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {company.name}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                {company.industry}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip label={company.jobs} size="small" variant="outlined" />
                        </TableCell>
                        <TableCell align="center">
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#10B981' }}>
                            {company.hires}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {company.successRate.toFixed(1)}%
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={company.successRate}
                              sx={{
                                width: '100%',
                                height: 4,
                                borderRadius: 2,
                                mt: 0.5,
                                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                                '& .MuiLinearProgress-bar': {
                                  backgroundColor: '#2563EB',
                                  borderRadius: 2,
                                },
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={company.status}
                            size="small"
                            color={company.status === 'Active' ? 'success' : 'warning'}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton size="small">
                            <Visibility fontSize="small" />
                          </IconButton>
                          <IconButton size="small">
                            <MoreVert fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pending Reviews */}
        <Grid item xs={12}>
          <Card
            sx={{
              borderRadius: 3,
              border: '1px solid rgba(37, 99, 235, 0.1)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
            }}
          >
            <CardHeader
              title={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Security sx={{ color: adminTheme.primary.main }} />
                  Pending Reviews
                  <Badge badgeContent={pendingReviews.length} color="error" sx={{ ml: 1 }} />
                </Box>
              }
              subheader="Items requiring your attention"
              action={
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    background: adminTheme.primary.gradient,
                    boxShadow: 'none',
                    '&:hover': {
                      boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                    },
                  }}
                >
                  Review All
                </Button>
              }
              sx={{
                borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                pb: 2,
              }}
            />
            <CardContent>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ borderBottom: '2px solid rgba(0, 0, 0, 0.05)' }}>
                      <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Company</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Submitted By</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Time</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700 }}>
                        Priority
                      </TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Reason</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>
                        Actions
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pendingReviews.map((review) => (
                      <TableRow
                        key={review.id}
                        sx={{
                          '&:hover': { bgcolor: 'action.hover' },
                          '&:last-child td': { border: 0 },
                        }}
                      >
                        <TableCell>
                          <Chip label={review.type} size="small" variant="outlined" />
                        </TableCell>
                        <TableCell sx={{ fontWeight: 500 }}>{review.title}</TableCell>
                        <TableCell>{review.company}</TableCell>
                        <TableCell>{review.submittedBy}</TableCell>
                        <TableCell>
                          <Typography variant="caption" color="textSecondary">
                            {review.submittedAt}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={review.priority}
                            size="small"
                            color={
                              review.priority === 'high'
                                ? 'error'
                                : review.priority === 'medium'
                                ? 'warning'
                                : 'default'
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" color="textSecondary">
                            {review.flagReason}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <ButtonGroup size="small" variant="outlined">
                            <Tooltip title="Approve">
                              <IconButton color="success" size="small">
                                <CheckCircle fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="View Details">
                              <IconButton size="small">
                                <RemoveRedEye fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Reject">
                              <IconButton color="error" size="small">
                                <Delete fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </ButtonGroup>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;