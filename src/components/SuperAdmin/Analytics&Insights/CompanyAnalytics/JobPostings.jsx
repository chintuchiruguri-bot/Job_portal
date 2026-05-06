import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Stack,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  Divider,
  FormControl,
  Select,
  MenuItem,
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  Search,
  TrendingUp,
  TrendingDown,
  WorkOutline,
  AttachMoney,
  LocationOn,
  Schedule,
  Visibility,
  People,
  CheckCircle,
  Cancel,
  Star,
  LocalOffer,
  School,
  Language,
  Business,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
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
    label: 'Total Active Postings',
    value: '8,947',
    change: '+15.3%',
    trend: 'up',
    icon: WorkOutline,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Avg Applications/Job',
    value: '127',
    change: '+8.7%',
    trend: 'up',
    icon: People,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Avg Time to Fill',
    value: '18.4 days',
    change: '-12.5%',
    trend: 'up',
    icon: Schedule,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Fill Rate',
    value: '76.8%',
    change: '+5.2%',
    trend: 'up',
    icon: CheckCircle,
    gradient: GRADIENTS.warning,
  },
];

const POSTING_TRENDS = [
  { month: 'Jan', active: 6234, new: 1456, closed: 1123, filled: 867 },
  { month: 'Feb', active: 6567, new: 1589, closed: 1256, filled: 945 },
  { month: 'Mar', active: 6890, new: 1678, closed: 1355, filled: 1034 },
  { month: 'Apr', active: 7234, new: 1789, closed: 1445, filled: 1123 },
  { month: 'May', active: 7578, new: 1890, closed: 1546, filled: 1198 },
  { month: 'Jun', active: 7823, new: 1945, closed: 1700, filled: 1267 },
  { month: 'Jul', active: 8134, new: 2034, closed: 1723, filled: 1345 },
  { month: 'Aug', active: 8456, new: 2156, closed: 1834, filled: 1423 },
  { month: 'Sep', active: 8689, new: 2234, closed: 2001, filled: 1534 },
  { month: 'Oct', active: 8947, new: 2358, closed: 2100, filled: 1612 },
  { month: 'Nov', active: 8823, new: 2245, closed: 2369, filled: 1789 },
  { month: 'Dec', active: 8567, new: 2123, closed: 2379, filled: 1823 },
];

const TOP_JOB_TITLES = [
  {
    title: 'Software Engineer',
    category: 'Engineering',
    activePostings: 1247,
    avgApplications: 156,
    avgSalary: '$125,000',
    salaryRange: '$95k - $165k',
    fillRate: 82.5,
    avgTimeToFill: 15,
    growth: 18.7,
    topCompany: 'TechCorp',
  },
  {
    title: 'Product Manager',
    category: 'Product',
    activePostings: 894,
    avgApplications: 189,
    avgSalary: '$135,000',
    salaryRange: '$105k - $175k',
    fillRate: 78.3,
    avgTimeToFill: 22,
    growth: 22.4,
    topCompany: 'InnovateCo',
  },
  {
    title: 'Data Scientist',
    category: 'Data & Analytics',
    activePostings: 756,
    avgApplications: 143,
    avgSalary: '$130,000',
    salaryRange: '$100k - $170k',
    fillRate: 75.8,
    avgTimeToFill: 18,
    growth: 26.3,
    topCompany: 'DataHub',
  },
  {
    title: 'Sales Representative',
    category: 'Sales',
    activePostings: 678,
    avgApplications: 98,
    avgSalary: '$85,000',
    salaryRange: '$60k - $120k',
    fillRate: 85.2,
    avgTimeToFill: 12,
    growth: 14.5,
    topCompany: 'SalesForce Inc',
  },
  {
    title: 'DevOps Engineer',
    category: 'Engineering',
    activePostings: 623,
    avgApplications: 134,
    avgSalary: '$128,000',
    salaryRange: '$98k - $168k',
    fillRate: 79.6,
    avgTimeToFill: 16,
    growth: 21.8,
    topCompany: 'CloudNet',
  },
  {
    title: 'UI/UX Designer',
    category: 'Design',
    activePostings: 567,
    avgApplications: 167,
    avgSalary: '$95,000',
    salaryRange: '$70k - $130k',
    fillRate: 81.4,
    avgTimeToFill: 14,
    growth: 19.2,
    topCompany: 'DesignStudio',
  },
  {
    title: 'Marketing Manager',
    category: 'Marketing',
    activePostings: 534,
    avgApplications: 145,
    avgSalary: '$105,000',
    salaryRange: '$80k - $145k',
    fillRate: 76.9,
    avgTimeToFill: 19,
    growth: 16.7,
    topCompany: 'MarketPro',
  },
  {
    title: 'Financial Analyst',
    category: 'Finance',
    activePostings: 489,
    avgApplications: 121,
    avgSalary: '$92,000',
    salaryRange: '$70k - $125k',
    fillRate: 80.3,
    avgTimeToFill: 17,
    growth: 15.3,
    topCompany: 'FinanceHub',
  },
  {
    title: 'Customer Success Manager',
    category: 'Customer Success',
    activePostings: 456,
    avgApplications: 112,
    avgSalary: '$88,000',
    salaryRange: '$65k - $120k',
    fillRate: 83.7,
    avgTimeToFill: 13,
    growth: 20.1,
    topCompany: 'ServiceCo',
  },
  {
    title: 'HR Business Partner',
    category: 'Human Resources',
    activePostings: 412,
    avgApplications: 98,
    avgSalary: '$95,000',
    salaryRange: '$72k - $128k',
    fillRate: 77.5,
    avgTimeToFill: 20,
    growth: 13.8,
    topCompany: 'PeopleFirst',
  },
];

const CATEGORY_DISTRIBUTION = [
  { name: 'Engineering', value: 2847, percentage: 31.8, color: COLORS.chart.blue },
  { name: 'Sales & Marketing', value: 1789, percentage: 20.0, color: COLORS.chart.purple },
  { name: 'Product', value: 1456, percentage: 16.3, color: COLORS.chart.green },
  { name: 'Data & Analytics', value: 1234, percentage: 13.8, color: COLORS.chart.orange },
  { name: 'Operations', value: 987, percentage: 11.0, color: COLORS.chart.cyan },
  { name: 'Design', value: 634, percentage: 7.1, color: COLORS.chart.pink },
];

const SALARY_RANGES = [
  { range: '$40k - $60k', count: 1234, percentage: 13.8 },
  { range: '$60k - $80k', value: 1890, percentage: 21.1 },
  { range: '$80k - $100k', value: 2156, percentage: 24.1 },
  { range: '$100k - $120k', value: 1789, percentage: 20.0 },
  { range: '$120k - $150k', value: 1234, percentage: 13.8 },
  { range: '$150k+', value: 644, percentage: 7.2 },
];

const LOCATION_DISTRIBUTION = [
  { location: 'San Francisco, CA', jobs: 1456, avgSalary: '$145k', topCategory: 'Engineering' },
  { location: 'New York, NY', jobs: 1289, avgSalary: '$138k', topCategory: 'Finance' },
  { location: 'Seattle, WA', jobs: 987, avgSalary: '$132k', topCategory: 'Engineering' },
  { location: 'Austin, TX', jobs: 845, avgSalary: '$118k', topCategory: 'Sales' },
  { location: 'Boston, MA', jobs: 756, avgSalary: '$128k', topCategory: 'Healthcare' },
  { location: 'Los Angeles, CA', jobs: 678, avgSalary: '$122k', topCategory: 'Media' },
  { location: 'Chicago, IL', jobs: 623, avgSalary: '$115k', topCategory: 'Finance' },
  { location: 'Denver, CO', jobs: 567, avgSalary: '$112k', topCategory: 'Technology' },
];

const WORK_MODE_STATS = [
  {
    mode: 'Remote',
    count: 3289,
    percentage: 36.8,
    avgApplications: 145,
    fillRate: 79.3,
    color: COLORS.chart.blue,
  },
  {
    mode: 'Hybrid',
    count: 3767,
    percentage: 42.1,
    avgApplications: 132,
    fillRate: 82.7,
    color: COLORS.chart.purple,
  },
  {
    mode: 'On-site',
    count: 1891,
    percentage: 21.1,
    avgApplications: 98,
    fillRate: 85.4,
    color: COLORS.chart.orange,
  },
];

const EXPERIENCE_REQUIREMENTS = [
  { level: 'Entry Level (0-2 yrs)', jobs: 2134, avgSalary: '$65k', applications: 189 },
  { level: 'Junior (2-5 yrs)', jobs: 2567, avgSalary: '$85k', applications: 156 },
  { level: 'Mid Level (5-8 yrs)', jobs: 2345, avgSalary: '$115k', applications: 134 },
  { level: 'Senior (8-12 yrs)', jobs: 1456, avgSalary: '$145k', applications: 112 },
  { level: 'Lead/Principal (12+ yrs)', jobs: 445, avgSalary: '$175k', applications: 87 },
];

const TOP_SKILLS_REQUIRED = [
  { skill: 'JavaScript', jobs: 2456, trend: 18.7, category: 'Programming' },
  { skill: 'Python', jobs: 2234, trend: 22.4, category: 'Programming' },
  { skill: 'React', jobs: 1890, trend: 20.1, category: 'Framework' },
  { skill: 'SQL', jobs: 1756, trend: 15.3, category: 'Database' },
  { skill: 'AWS', jobs: 1623, trend: 24.8, category: 'Cloud' },
  { skill: 'Project Management', jobs: 1456, trend: 12.5, category: 'Management' },
  { skill: 'Communication', jobs: 1389, trend: 10.2, category: 'Soft Skill' },
  { skill: 'Data Analysis', jobs: 1267, trend: 19.6, category: 'Analytics' },
  { skill: 'Node.js', jobs: 1134, trend: 21.3, category: 'Backend' },
  { skill: 'Machine Learning', jobs: 987, trend: 28.9, category: 'AI/ML' },
];

const EDUCATION_REQUIREMENTS = [
  { education: "Bachelor's Degree", count: 5234, percentage: 58.5 },
  { education: "Master's Degree", count: 2156, percentage: 24.1 },
  { education: 'No Degree Required', count: 1234, percentage: 13.8 },
  { education: 'PhD', count: 323, percentage: 3.6 },
];

const JOB_TYPE_DISTRIBUTION = [
  { type: 'Full-time', count: 7456, percentage: 83.3, color: COLORS.chart.green },
  { type: 'Contract', count: 945, percentage: 10.6, color: COLORS.chart.orange },
  { type: 'Part-time', count: 456, percentage: 5.1, color: COLORS.chart.cyan },
  { type: 'Internship', count: 90, percentage: 1.0, color: COLORS.chart.pink },
];

const URGENCY_STATS = [
  { label: 'Standard', count: 6234, avgFillTime: 21, color: COLORS.chart.blue },
  { label: 'Priority', count: 2123, avgFillTime: 14, color: COLORS.chart.orange },
  { label: 'Urgent', count: 590, avgFillTime: 7, color: COLORS.chart.red },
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

const JobPostings = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const handleExport = () => {
    console.log('Exporting job postings data...');
  };

  const handleRefresh = () => {
    console.log('Refreshing data...');
  };

  const filteredJobs = TOP_JOB_TITLES.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || job.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            📋 Job Postings Analytics
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Comprehensive analysis of job postings, popular titles, and market trends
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

      {/* Main Trends Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Job Posting Activity Trends
            </Typography>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={POSTING_TRENDS}>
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
                  dataKey="active"
                  fill={COLORS.chart.blue}
                  stroke={COLORS.chart.blue}
                  fillOpacity={0.2}
                  name="Active Postings"
                />
                <Bar dataKey="new" fill={COLORS.chart.green} name="New Postings" radius={[8, 8, 0, 0]} />
                <Line
                  type="monotone"
                  dataKey="filled"
                  stroke={COLORS.chart.purple}
                  strokeWidth={3}
                  name="Positions Filled"
                  dot={{ fill: COLORS.chart.purple, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="closed"
                  stroke={COLORS.chart.orange}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Closed"
                  dot={{ fill: COLORS.chart.orange, r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Category Distribution & Salary Ranges */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Job Category Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={CATEGORY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {CATEGORY_DISTRIBUTION.map((entry, index) => (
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
              {CATEGORY_DISTRIBUTION.map((cat, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: cat.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {cat.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                    {cat.value.toLocaleString()}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Salary Range Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={SALARY_RANGES}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="range" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Bar dataKey="value" fill={COLORS.chart.green} radius={[8, 8, 0, 0]}>
                  {SALARY_RANGES.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        index < 2
                          ? COLORS.chart.orange
                          : index < 4
                          ? COLORS.chart.green
                          : COLORS.chart.purple
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.05)' }} />
            <Stack direction="row" spacing={4} justifyContent="center">
              {SALARY_RANGES.map((range, index) => (
                <Box key={index} sx={{ textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                    {range.range}
                  </Typography>
                  <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                    {range.percentage}%
                  </Typography>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Work Mode & Job Type Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Work Mode Statistics
            </Typography>
            <Stack spacing={2.5}>
              {WORK_MODE_STATS.map((mode, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: RADIUS.sm,
                          background: `${mode.color}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <LocationOn sx={{ fontSize: 20, color: mode.color }} />
                      </Box>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{mode.mode}</Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          {mode.count.toLocaleString()} jobs ({mode.percentage}%)
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack spacing={0.5} alignItems="flex-end">
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        Avg Applications: {mode.avgApplications}
                      </Typography>
                      <Chip
                        label={`${mode.fillRate}% Fill Rate`}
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
                    value={mode.percentage}
                    sx={{
                      height: 6,
                      borderRadius: RADIUS.xs,
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiLinearProgress-bar': {
                        background: mode.color,
                        borderRadius: RADIUS.xs,
                      },
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Job Type Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={JOB_TYPE_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="count"
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                >
                  {JOB_TYPE_DISTRIBUTION.map((entry, index) => (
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
            <Grid container spacing={2}>
              {JOB_TYPE_DISTRIBUTION.map((type, index) => (
                <Grid item xs={6} key={index}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: type.color }} />
                    <Box>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {type.type}
                      </Typography>
                      <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                        {type.count.toLocaleString()}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Top Locations */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Top Hiring Locations
            </Typography>
            <Stack spacing={2}>
              {LOCATION_DISTRIBUTION.map((location, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          background: GRADIENTS.primary,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#fff',
                        }}
                      >
                        #{index + 1}
                      </Box>
                      <LocationOn sx={{ fontSize: 20, color: COLORS.primary }} />
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {location.location}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Top Category: {location.topCategory}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Active Jobs
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {location.jobs.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Avg Salary
                        </Typography>
                        <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                          {location.avgSalary}
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(location.jobs / 1456) * 100}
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

      {/* Experience & Education Requirements */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Experience Level Requirements
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={EXPERIENCE_REQUIREMENTS} layout="vertical">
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
                <Bar dataKey="jobs" fill={COLORS.chart.blue} radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Education Requirements
            </Typography>
            <Stack spacing={2.5} sx={{ mt: 3 }}>
              {EDUCATION_REQUIREMENTS.map((edu, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <School sx={{ fontSize: 20, color: COLORS.primary }} />
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>{edu.education}</Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography sx={{ color: COLORS.text.secondary }}>
                        {edu.count.toLocaleString()}
                      </Typography>
                      <Chip
                        label={`${edu.percentage}%`}
                        size="small"
                        sx={{
                          background: 'rgba(102, 102, 255, 0.1)',
                          color: COLORS.primary,
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}
                      />
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={edu.percentage}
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

      {/* Top Skills Required */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Most In-Demand Skills
            </Typography>
            <Grid container spacing={2}>
              {TOP_SKILLS_REQUIRED.map((skill, index) => (
                <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.sm,
                      p: 2,
                      textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(102, 102, 255, 0.1)',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 24px rgba(102, 102, 255, 0.2)',
                      },
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                      {skill.skill}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1 }}>
                      {skill.category}
                    </Typography>
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5}>
                      <Typography sx={{ fontSize: '1.1rem', color: COLORS.primary, fontWeight: 700 }}>
                        {skill.jobs.toLocaleString()}
                      </Typography>
                      <Chip
                        label={`+${skill.trend}%`}
                        size="small"
                        icon={<TrendingUp sx={{ fontSize: 10 }} />}
                        sx={{
                          height: 18,
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: COLORS.success,
                          fontSize: '0.65rem',
                          fontWeight: 600,
                        }}
                      />
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Urgency Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Posting Urgency Statistics
            </Typography>
            <Grid container spacing={3}>
              {URGENCY_STATS.map((urgency, index) => (
                <Grid item xs={12} md={4} key={index}>
                  <Card
                    sx={{
                      background: `${urgency.color}10`,
                      border: `1px solid ${urgency.color}40`,
                      borderRadius: RADIUS.md,
                      p: 3,
                      textAlign: 'center',
                    }}
                  >
                    <Typography sx={{ color: urgency.color, fontSize: '0.875rem', mb: 1 }}>
                      {urgency.label}
                    </Typography>
                    <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                      {urgency.count.toLocaleString()}
                    </Typography>
                    <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary }}>
                      Avg Fill Time: {urgency.avgFillTime} days
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Search & Filter */}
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
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search job titles..."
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
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <Select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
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
                <MenuItem value="all">All Categories</MenuItem>
                <MenuItem value="Engineering">Engineering</MenuItem>
                <MenuItem value="Product">Product</MenuItem>
                <MenuItem value="Data & Analytics">Data & Analytics</MenuItem>
                <MenuItem value="Sales">Sales</MenuItem>
                <MenuItem value="Design">Design</MenuItem>
                <MenuItem value="Marketing">Marketing</MenuItem>
                <MenuItem value="Finance">Finance</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Top Job Titles Table */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          overflow: 'hidden',
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'rgba(102, 102, 255, 0.05)' }}>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Job Title
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Category
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Active Postings
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Applications
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Salary
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Fill Rate
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Time to Fill
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Growth
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredJobs.map((job, index) => (
                <TableRow
                  key={index}
                  sx={{
                    '&:hover': {
                      background: 'rgba(102, 102, 255, 0.05)',
                    },
                  }}
                >
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar
                        sx={{
                          background: GRADIENTS.primary,
                          width: 36,
                          height: 36,
                          fontSize: '0.875rem',
                          fontWeight: 700,
                        }}
                      >
                        #{index + 1}
                      </Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{job.title}</Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Top: {job.topCompany}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={job.category}
                      size="small"
                      sx={{
                        background: 'rgba(102, 102, 255, 0.1)',
                        color: COLORS.primary,
                        borderRadius: RADIUS.xs,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {job.activePostings.toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {job.avgApplications}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                        {job.avgSalary}
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {job.salaryRange}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{job.fillRate}%</Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={job.fillRate}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background: job.fillRate >= 80 ? GRADIENTS.success : GRADIENTS.warning,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {job.avgTimeToFill} days
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={`+${job.growth}%`}
                      size="small"
                      icon={<TrendingUp sx={{ fontSize: 12 }} />}
                      sx={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: COLORS.success,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default JobPostings;