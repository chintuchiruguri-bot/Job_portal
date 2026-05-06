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
  FormControl,
  Select,
  MenuItem,
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  TrendingUp,
  TrendingDown,
  CalendarMonth,
  Business,
  LocationOn,
  WorkOutline,
  AccessTime,
  RemoveRedEye,
  Groups,
  Speed,
  Timeline,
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
    label: 'Total Hirings (YTD)',
    value: '12,458',
    change: '+18.5%',
    trend: 'up',
    icon: Groups,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Avg Hiring Velocity',
    value: '3.2 days',
    change: '-12.3%',
    trend: 'up',
    icon: Speed,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Peak Month',
    value: 'October',
    change: '1,847 hires',
    trend: 'up',
    icon: TrendingUp,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Growth Rate',
    value: '+24.7%',
    change: 'vs last year',
    trend: 'up',
    icon: Timeline,
    gradient: GRADIENTS.warning,
  },
];

const MONTHLY_HIRING_TREND = [
  { month: 'Jan', hires: 847, jobPostings: 1234, applications: 8567, interviews: 2341 },
  { month: 'Feb', hires: 923, jobPostings: 1389, applications: 9234, interviews: 2567 },
  { month: 'Mar', hires: 1045, jobPostings: 1512, applications: 10234, interviews: 2890 },
  { month: 'Apr', hires: 1134, jobPostings: 1645, applications: 11023, interviews: 3145 },
  { month: 'May', hires: 1256, jobPostings: 1789, applications: 12134, interviews: 3467 },
  { month: 'Jun', hires: 1189, jobPostings: 1723, applications: 11567, interviews: 3289 },
  { month: 'Jul', hires: 1312, jobPostings: 1856, applications: 12789, interviews: 3623 },
  { month: 'Aug', hires: 1445, jobPostings: 1978, applications: 13456, interviews: 3890 },
  { month: 'Sep', hires: 1567, jobPostings: 2123, applications: 14234, interviews: 4156 },
  { month: 'Oct', hires: 1689, jobPostings: 2267, applications: 15123, interviews: 4467 },
  { month: 'Nov', hires: 1534, jobPostings: 2145, applications: 14567, interviews: 4234 },
  { month: 'Dec', hires: 1417, jobPostings: 2034, applications: 13890, interviews: 4012 },
];

const QUARTERLY_COMPARISON = [
  { quarter: 'Q1 2023', hires: 2456, growth: 12.3 },
  { quarter: 'Q2 2023', hires: 3123, growth: 15.8 },
  { quarter: 'Q3 2023', hires: 3678, growth: 18.2 },
  { quarter: 'Q4 2023', hires: 3945, growth: 20.1 },
  { quarter: 'Q1 2024', hires: 2815, growth: 14.6 },
  { quarter: 'Q2 2024', hires: 3579, growth: 14.6 },
  { quarter: 'Q3 2024', hires: 4324, growth: 17.6 },
  { quarter: 'Q4 2024', hires: 4640, growth: 17.6 },
];

const INDUSTRY_HIRING_TRENDS = [
  {
    industry: 'Technology',
    q1: 456, q2: 589, q3: 678, q4: 734,
    total: 2457,
    growth: 22.5,
    avgSalary: '$125k',
    topRole: 'Software Engineer',
  },
  {
    industry: 'Finance',
    q1: 389, q2: 445, q3: 512, q4: 567,
    total: 1913,
    growth: 18.3,
    avgSalary: '$98k',
    topRole: 'Financial Analyst',
  },
  {
    industry: 'Healthcare',
    q1: 367, q2: 423, q3: 489, q4: 534,
    total: 1813,
    growth: 20.1,
    avgSalary: '$87k',
    topRole: 'Registered Nurse',
  },
  {
    industry: 'Retail',
    q1: 312, q2: 378, q3: 423, q4: 467,
    total: 1580,
    growth: 15.7,
    avgSalary: '$45k',
    topRole: 'Store Manager',
  },
  {
    industry: 'Manufacturing',
    q1: 289, q2: 334, q3: 389, q4: 423,
    total: 1435,
    growth: 14.2,
    avgSalary: '$62k',
    topRole: 'Production Manager',
  },
  {
    industry: 'Education',
    q1: 267, q2: 312, q3: 356, q4: 389,
    total: 1324,
    growth: 16.8,
    avgSalary: '$53k',
    topRole: 'Teacher',
  },
];

const SEASONAL_PATTERNS = [
  { month: 'Jan', pattern: 68, historical: 65 },
  { month: 'Feb', pattern: 72, historical: 70 },
  { month: 'Mar', pattern: 82, historical: 79 },
  { month: 'Apr', pattern: 88, historical: 85 },
  { month: 'May', pattern: 95, historical: 92 },
  { month: 'Jun', pattern: 91, historical: 89 },
  { month: 'Jul', pattern: 98, historical: 95 },
  { month: 'Aug', pattern: 105, historical: 102 },
  { month: 'Sep', pattern: 112, historical: 108 },
  { month: 'Oct', pattern: 118, historical: 115 },
  { month: 'Nov', pattern: 108, historical: 105 },
  { month: 'Dec', pattern: 98, historical: 95 },
];

const DEPARTMENT_TRENDS = [
  { department: 'Engineering', hires: 3456, change: 24.5, openings: 456, fillRate: 82.3 },
  { department: 'Sales & Marketing', hires: 2789, change: 19.8, openings: 378, fillRate: 78.6 },
  { department: 'Operations', hires: 2134, change: 16.2, openings: 312, fillRate: 75.4 },
  { department: 'Customer Success', hires: 1867, change: 21.3, openings: 267, fillRate: 80.1 },
  { department: 'Product', hires: 1545, change: 18.7, openings: 234, fillRate: 76.8 },
  { department: 'Finance & Admin', hires: 1234, change: 14.5, openings: 189, fillRate: 72.3 },
  { department: 'Human Resources', hires: 987, change: 12.8, openings: 145, fillRate: 71.2 },
  { department: 'Legal & Compliance', hires: 456, change: 10.2, openings: 67, fillRate: 68.9 },
];

const WORK_MODE_DISTRIBUTION = [
  { name: 'Remote', value: 4567, percentage: 36.7, color: COLORS.chart.blue },
  { name: 'Hybrid', value: 5234, percentage: 42.1, color: COLORS.chart.purple },
  { name: 'On-site', value: 2657, percentage: 21.2, color: COLORS.chart.orange },
];

const EXPERIENCE_LEVEL_TRENDS = [
  { level: 'Entry Level (0-2 yrs)', jan: 234, apr: 267, jul: 312, oct: 356, total: 1169 },
  { level: 'Junior (2-5 yrs)', jan: 345, apr: 389, jul: 445, oct: 489, total: 1668 },
  { level: 'Mid Level (5-8 yrs)', jan: 456, apr: 512, jul: 589, oct: 645, total: 2202 },
  { level: 'Senior (8-12 yrs)', jan: 389, apr: 445, jul: 512, oct: 567, total: 1913 },
  { level: 'Lead/Principal (12+ yrs)', jan: 223, apr: 256, jul: 298, oct: 332, total: 1109 },
];

const LOCATION_HIRING_TRENDS = [
  { location: 'United States', hires: 4567, growth: 18.9, topCity: 'San Francisco' },
  { location: 'United Kingdom', hires: 2345, growth: 22.3, topCity: 'London' },
  { location: 'India', hires: 2134, growth: 28.7, topCity: 'Bangalore' },
  { location: 'Canada', hires: 1456, growth: 16.5, topCity: 'Toronto' },
  { location: 'Germany', hires: 1234, growth: 19.2, topCity: 'Berlin' },
  { location: 'Australia', hires: 987, growth: 15.8, topCity: 'Sydney' },
  { location: 'Singapore', hires: 756, growth: 24.1, topCity: 'Singapore' },
  { location: 'UAE', hires: 623, growth: 21.6, topCity: 'Dubai' },
];

const TIME_TO_HIRE_TRENDS = [
  { month: 'Jan', avgDays: 28, target: 21 },
  { month: 'Feb', avgDays: 26, target: 21 },
  { month: 'Mar', avgDays: 25, target: 21 },
  { month: 'Apr', avgDays: 24, target: 21 },
  { month: 'May', avgDays: 22, target: 21 },
  { month: 'Jun', avgDays: 21, target: 21 },
  { month: 'Jul', avgDays: 20, target: 21 },
  { month: 'Aug', avgDays: 19, target: 21 },
  { month: 'Sep', avgDays: 18, target: 21 },
  { month: 'Oct', avgDays: 17, target: 21 },
  { month: 'Nov', avgDays: 18, target: 21 },
  { month: 'Dec', avgDays: 19, target: 21 },
];

const HIRING_FUNNEL_METRICS = [
  { stage: 'Applications', value: 145678, conversion: 100 },
  { stage: 'Screening', value: 43567, conversion: 29.9 },
  { stage: 'Interviews', value: 18234, conversion: 12.5 },
  { stage: 'Offers', value: 14567, conversion: 10.0 },
  { stage: 'Accepted', value: 12458, conversion: 8.6 },
];

const RECRUITMENT_VELOCITY = [
  { metric: 'Time to Apply', value: 2.3, unit: 'days', trend: -8.5 },
  { metric: 'Screening Time', value: 4.7, unit: 'days', trend: -12.3 },
  { metric: 'Interview Scheduling', value: 5.2, unit: 'days', trend: -15.7 },
  { metric: 'Decision Making', value: 6.8, unit: 'days', trend: -9.8 },
  { metric: 'Offer to Accept', value: 3.4, unit: 'days', trend: -6.2 },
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

const HiringTrends = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [viewMode, setViewMode] = useState('monthly');

  const handleExport = () => {
    console.log('Exporting hiring trends data...');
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
            📈 Hiring Trends
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Comprehensive analysis of hiring patterns, seasonal variations, and growth metrics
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

      {/* Main Hiring Trends Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Monthly Hiring Trends - Comprehensive View
              </Typography>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, value) => value && setViewMode(value)}
                size="small"
                sx={{
                  '& .MuiToggleButton-root': {
                    color: COLORS.text.secondary,
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    fontSize: '0.75rem',
                    '&.Mui-selected': {
                      background: GRADIENTS.info,
                      color: '#fff',
                      '&:hover': { background: GRADIENTS.info, opacity: 0.9 },
                    },
                  },
                }}
              >
                <ToggleButton value="monthly">Monthly</ToggleButton>
                <ToggleButton value="quarterly">Quarterly</ToggleButton>
                <ToggleButton value="yearly">Yearly</ToggleButton>
              </ToggleButtonGroup>
            </Stack>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={MONTHLY_HIRING_TREND}>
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
                  dataKey="applications"
                  fill={COLORS.chart.cyan}
                  stroke={COLORS.chart.cyan}
                  fillOpacity={0.2}
                  name="Applications"
                />
                <Bar dataKey="jobPostings" fill={COLORS.chart.purple} name="Job Postings" radius={[8, 8, 0, 0]} />
                <Line
                  type="monotone"
                  dataKey="hires"
                  stroke={COLORS.chart.green}
                  strokeWidth={3}
                  name="Successful Hires"
                  dot={{ fill: COLORS.chart.green, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="interviews"
                  stroke={COLORS.chart.orange}
                  strokeWidth={2}
                  name="Interviews"
                  dot={{ fill: COLORS.chart.orange, r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Quarterly Comparison & Seasonal Patterns */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Quarterly Year-over-Year Comparison
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={QUARTERLY_COMPARISON}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="quarter" stroke={COLORS.text.secondary} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="hires" fill={COLORS.chart.blue} name="Total Hires" radius={[8, 8, 0, 0]} />
                <Bar dataKey="growth" fill={COLORS.chart.green} name="Growth %" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Seasonal Hiring Patterns (Index)
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={SEASONAL_PATTERNS}>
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
                  dataKey="pattern"
                  stroke={COLORS.chart.purple}
                  fill={COLORS.chart.purple}
                  fillOpacity={0.3}
                  name="Current Year"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="historical"
                  stroke={COLORS.chart.cyan}
                  fill={COLORS.chart.cyan}
                  fillOpacity={0.2}
                  name="Historical Avg"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Industry Hiring Trends Table */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Industry-wise Hiring Trends
            </Typography>
            <Stack spacing={2.5}>
              {INDUSTRY_HIRING_TRENDS.map((industry, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Typography sx={{ color: '#fff', fontWeight: 600, minWidth: 140 }}>
                          {industry.industry}
                        </Typography>
                        <Stack direction="row" spacing={1}>
                          <Chip
                            label={`${industry.total.toLocaleString()} hires`}
                            size="small"
                            sx={{
                              background: 'rgba(16, 185, 129, 0.1)',
                              color: COLORS.success,
                              fontWeight: 600,
                              fontSize: '0.75rem',
                            }}
                          />
                          <Chip
                            label={`+${industry.growth}%`}
                            size="small"
                            icon={<TrendingUp sx={{ fontSize: 14 }} />}
                            sx={{
                              background: 'rgba(102, 102, 255, 0.1)',
                              color: COLORS.primary,
                              fontWeight: 600,
                              fontSize: '0.75rem',
                            }}
                          />
                        </Stack>
                      </Stack>
                      <Stack direction="row" spacing={3} sx={{ mt: 0.5 }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Top Role: {industry.topRole}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Avg Salary: {industry.avgSalary}
                        </Typography>
                      </Stack>
                    </Box>
                    <Stack direction="row" spacing={1.5} sx={{ minWidth: 200 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>Q1</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {industry.q1}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>Q2</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {industry.q2}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>Q3</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {industry.q3}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>Q4</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {industry.q4}
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(industry.total / 2500) * 100}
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

      {/* Work Mode & Department Trends */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={4}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Work Mode Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={WORK_MODE_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {WORK_MODE_DISTRIBUTION.map((entry, index) => (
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
              {WORK_MODE_DISTRIBUTION.map((mode, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: mode.color,
                      }}
                    />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {mode.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                    {mode.value.toLocaleString()}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={8}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Department-wise Hiring Performance
            </Typography>
            <Stack spacing={2}>
              {DEPARTMENT_TRENDS.map((dept, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={2} sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600, minWidth: 160 }}>
                        {dept.department}
                      </Typography>
                      <Chip
                        label={`${dept.hires.toLocaleString()} hires`}
                        size="small"
                        sx={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: COLORS.success,
                          fontSize: '0.75rem',
                        }}
                      />
                    </Stack>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Open Positions
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{dept.openings}</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Fill Rate
                        </Typography>
                        <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                          {dept.fillRate}%
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right', minWidth: 80 }}>
                        <Stack direction="row" alignItems="center" spacing={0.5} justifyContent="flex-end">
                          <TrendingUp sx={{ fontSize: 14, color: COLORS.success }} />
                          <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                            +{dept.change}%
                          </Typography>
                        </Stack>
                      </Box>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={dept.fillRate}
                    sx={{
                      height: 4,
                      borderRadius: RADIUS.xs,
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiLinearProgress-bar': {
                        background: dept.fillRate >= 75 ? GRADIENTS.success : GRADIENTS.warning,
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

      {/* Experience Level & Location Trends */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Hiring by Experience Level
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={EXPERIENCE_LEVEL_TRENDS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke={COLORS.text.secondary} />
                <YAxis dataKey="level" type="category" stroke={COLORS.text.secondary} width={150} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="jan" stackId="a" fill={COLORS.chart.blue} name="Jan" />
                <Bar dataKey="apr" stackId="a" fill={COLORS.chart.purple} name="Apr" />
                <Bar dataKey="jul" stackId="a" fill={COLORS.chart.green} name="Jul" />
                <Bar dataKey="oct" stackId="a" fill={COLORS.chart.orange} name="Oct" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Top Hiring Locations
            </Typography>
            <Stack spacing={2}>
              {LOCATION_HIRING_TRENDS.map((location, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <LocationOn sx={{ fontSize: 20, color: COLORS.primary }} />
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {location.location}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Top City: {location.topCity}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {location.hires.toLocaleString()}
                      </Typography>
                      <Chip
                        label={`+${location.growth}%`}
                        size="small"
                        icon={<TrendingUp sx={{ fontSize: 12 }} />}
                        sx={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: COLORS.success,
                          fontSize: '0.75rem',
                        }}
                      />
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(location.hires / 4567) * 100}
                    sx={{
                      height: 4,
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

      {/* Time to Hire & Recruitment Velocity */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Average Time to Hire Trend
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={TIME_TO_HIRE_TRENDS}>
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
                <Line
                  type="monotone"
                  dataKey="avgDays"
                  stroke={COLORS.chart.blue}
                  strokeWidth={3}
                  name="Avg Days"
                  dot={{ fill: COLORS.chart.blue, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke={COLORS.chart.orange}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target"
                  dot={{ fill: COLORS.chart.orange, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Recruitment Velocity Metrics
            </Typography>
            <Stack spacing={2.5}>
              {RECRUITMENT_VELOCITY.map((metric, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {metric.metric}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {metric.value} {metric.unit}
                      </Typography>
                      <Chip
                        label={`${metric.trend}%`}
                        size="small"
                        icon={<TrendingDown sx={{ fontSize: 12 }} />}
                        sx={{
                          height: 20,
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: COLORS.success,
                          fontSize: '0.7rem',
                          fontWeight: 600,
                        }}
                      />
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={100 - (metric.value / 10) * 100}
                    sx={{
                      height: 4,
                      borderRadius: RADIUS.xs,
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiLinearProgress-bar': {
                        background: GRADIENTS.success,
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

      {/* Hiring Funnel */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Hiring Funnel Conversion Rates
            </Typography>
            <Stack spacing={2}>
              {HIRING_FUNNEL_METRICS.map((stage, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{stage.stage}</Typography>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography sx={{ color: COLORS.text.secondary }}>
                        {stage.value.toLocaleString()}
                      </Typography>
                      <Chip
                        label={`${stage.conversion}%`}
                        size="small"
                        sx={{
                          background: `rgba(${Math.floor(102 + (153 * (100 - stage.conversion)) / 100)}, ${Math.floor(
                            102 + (153 * stage.conversion) / 100
                          )}, 255, 0.1)`,
                          color: COLORS.primary,
                          fontWeight: 600,
                          minWidth: 60,
                        }}
                      />
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={stage.conversion}
                    sx={{
                      height: 8,
                      borderRadius: RADIUS.xs,
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiLinearProgress-bar': {
                        background: `linear-gradient(90deg, ${COLORS.chart.blue} 0%, ${COLORS.chart.purple} 100%)`,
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
    </Box>
  );
};

export default HiringTrends;