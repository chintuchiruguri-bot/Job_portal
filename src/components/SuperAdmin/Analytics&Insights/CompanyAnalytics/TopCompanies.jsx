import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Avatar,
  Stack,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  Tooltip,
  LinearProgress,
} from '@mui/material';
import {
  Search,
  FileDownload,
  Refresh,
  TrendingUp,
  TrendingDown,
  Business,
  People,
  Assessment,
  EmojiEvents,
  Star,
  Verified,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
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
    label: 'Total Companies',
    value: '2,847',
    change: '+12.5%',
    trend: 'up',
    icon: Business,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Active This Month',
    value: '1,543',
    change: '+8.2%',
    trend: 'up',
    icon: TrendingUp,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Avg Interviews/Company',
    value: '47.3',
    change: '+5.7%',
    trend: 'up',
    icon: Assessment,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Avg Success Rate',
    value: '68.4%',
    change: '+3.1%',
    trend: 'up',
    icon: EmojiEvents,
    gradient: GRADIENTS.warning,
  },
];

const TOP_COMPANIES = [
  {
    rank: 1,
    name: 'TechCorp Solutions',
    logo: '🏢',
    industry: 'Technology',
    size: 'Enterprise',
    totalInterviews: 1247,
    successRate: 72.5,
    avgScore: 8.7,
    activeJobs: 45,
    candidatesHired: 156,
    growthRate: 15.2,
    memberSince: '2022-01',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 2,
    name: 'Global Finance Inc',
    logo: '💰',
    industry: 'Finance',
    size: 'Enterprise',
    totalInterviews: 1089,
    successRate: 69.8,
    avgScore: 8.4,
    activeJobs: 38,
    candidatesHired: 142,
    growthRate: 12.8,
    memberSince: '2021-11',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 3,
    name: 'HealthTech Innovations',
    logo: '🏥',
    industry: 'Healthcare',
    size: 'Large',
    totalInterviews: 956,
    successRate: 75.2,
    avgScore: 8.9,
    activeJobs: 32,
    candidatesHired: 128,
    growthRate: 18.5,
    memberSince: '2022-03',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 4,
    name: 'EduLearn Platform',
    logo: '📚',
    industry: 'Education',
    size: 'Medium',
    totalInterviews: 834,
    successRate: 71.3,
    avgScore: 8.5,
    activeJobs: 28,
    candidatesHired: 115,
    growthRate: 10.2,
    memberSince: '2022-06',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 5,
    name: 'RetailGiant Corp',
    logo: '🛒',
    industry: 'Retail',
    size: 'Enterprise',
    totalInterviews: 789,
    successRate: 64.7,
    avgScore: 7.9,
    activeJobs: 41,
    candidatesHired: 98,
    growthRate: 8.5,
    memberSince: '2021-09',
    premium: false,
    verified: true,
    trend: 'up',
  },
  {
    rank: 6,
    name: 'CloudNet Services',
    logo: '☁️',
    industry: 'Technology',
    size: 'Large',
    totalInterviews: 723,
    successRate: 73.8,
    avgScore: 8.6,
    activeJobs: 25,
    candidatesHired: 107,
    growthRate: 14.3,
    memberSince: '2022-02',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 7,
    name: 'Manufacturing Pro',
    logo: '🏭',
    industry: 'Manufacturing',
    size: 'Large',
    totalInterviews: 687,
    successRate: 67.2,
    avgScore: 8.1,
    activeJobs: 22,
    candidatesHired: 93,
    growthRate: 6.7,
    memberSince: '2021-07',
    premium: false,
    verified: true,
    trend: 'stable',
  },
  {
    rank: 8,
    name: 'ConsultPro Advisory',
    logo: '💼',
    industry: 'Consulting',
    size: 'Medium',
    totalInterviews: 645,
    successRate: 76.4,
    avgScore: 9.1,
    activeJobs: 18,
    candidatesHired: 102,
    growthRate: 16.8,
    memberSince: '2022-04',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 9,
    name: 'MediaWorks Studio',
    logo: '🎬',
    industry: 'Media',
    size: 'Medium',
    totalInterviews: 598,
    successRate: 70.5,
    avgScore: 8.3,
    activeJobs: 20,
    candidatesHired: 86,
    growthRate: 11.4,
    memberSince: '2022-01',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 10,
    name: 'AutoDrive Motors',
    logo: '🚗',
    industry: 'Automotive',
    size: 'Enterprise',
    totalInterviews: 567,
    successRate: 65.9,
    avgScore: 7.8,
    activeJobs: 24,
    candidatesHired: 79,
    growthRate: 5.2,
    memberSince: '2021-05',
    premium: false,
    verified: true,
    trend: 'stable',
  },
  {
    rank: 11,
    name: 'FoodTech Solutions',
    logo: '🍔',
    industry: 'Food & Beverage',
    size: 'Large',
    totalInterviews: 523,
    successRate: 68.3,
    avgScore: 8.0,
    activeJobs: 19,
    candidatesHired: 74,
    growthRate: 9.1,
    memberSince: '2022-05',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 12,
    name: 'LogiChain Express',
    logo: '📦',
    industry: 'Logistics',
    size: 'Large',
    totalInterviews: 498,
    successRate: 66.7,
    avgScore: 7.7,
    activeJobs: 27,
    candidatesHired: 71,
    growthRate: 7.8,
    memberSince: '2021-12',
    premium: false,
    verified: true,
    trend: 'up',
  },
  {
    rank: 13,
    name: 'EnergyPlus Corp',
    logo: '⚡',
    industry: 'Energy',
    size: 'Enterprise',
    totalInterviews: 467,
    successRate: 69.1,
    avgScore: 8.2,
    activeJobs: 15,
    candidatesHired: 68,
    growthRate: 4.5,
    memberSince: '2021-03',
    premium: false,
    verified: true,
    trend: 'stable',
  },
  {
    rank: 14,
    name: 'TravelHub Global',
    logo: '✈️',
    industry: 'Travel & Tourism',
    size: 'Medium',
    totalInterviews: 445,
    successRate: 72.8,
    avgScore: 8.4,
    activeJobs: 16,
    candidatesHired: 65,
    growthRate: 13.2,
    memberSince: '2022-07',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 15,
    name: 'PropTech Realty',
    logo: '🏠',
    industry: 'Real Estate',
    size: 'Medium',
    totalInterviews: 412,
    successRate: 67.5,
    avgScore: 7.9,
    activeJobs: 21,
    candidatesHired: 61,
    growthRate: 8.9,
    memberSince: '2022-02',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 16,
    name: 'BioPharm Research',
    logo: '🧬',
    industry: 'Pharmaceuticals',
    size: 'Large',
    totalInterviews: 389,
    successRate: 74.6,
    avgScore: 8.8,
    activeJobs: 12,
    candidatesHired: 58,
    growthRate: 10.7,
    memberSince: '2021-10',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 17,
    name: 'TeleComm Networks',
    logo: '📡',
    industry: 'Telecommunications',
    size: 'Enterprise',
    totalInterviews: 367,
    successRate: 65.2,
    avgScore: 7.6,
    activeJobs: 18,
    candidatesHired: 54,
    growthRate: 6.3,
    memberSince: '2021-06',
    premium: false,
    verified: true,
    trend: 'stable',
  },
  {
    rank: 18,
    name: 'FashionForward Co',
    logo: '👗',
    industry: 'Fashion',
    size: 'Medium',
    totalInterviews: 334,
    successRate: 70.9,
    avgScore: 8.2,
    activeJobs: 14,
    candidatesHired: 51,
    growthRate: 12.1,
    memberSince: '2022-08',
    premium: true,
    verified: true,
    trend: 'up',
  },
  {
    rank: 19,
    name: 'AgriTech Farms',
    logo: '🌾',
    industry: 'Agriculture',
    size: 'Medium',
    totalInterviews: 312,
    successRate: 68.7,
    avgScore: 8.0,
    activeJobs: 11,
    candidatesHired: 47,
    growthRate: 9.4,
    memberSince: '2022-04',
    premium: false,
    verified: true,
    trend: 'up',
  },
  {
    rank: 20,
    name: 'FinTech Innovate',
    logo: '💳',
    industry: 'FinTech',
    size: 'Large',
    totalInterviews: 298,
    successRate: 73.1,
    avgScore: 8.5,
    activeJobs: 17,
    candidatesHired: 49,
    growthRate: 15.6,
    memberSince: '2022-06',
    premium: true,
    verified: true,
    trend: 'up',
  },
];

const HIRING_VOLUME_TREND = [
  { month: 'Jul', techCorp: 98, globalFinance: 87, healthTech: 76, eduLearn: 65, retailGiant: 72 },
  { month: 'Aug', techCorp: 105, globalFinance: 92, healthTech: 81, eduLearn: 69, retailGiant: 68 },
  { month: 'Sep', techCorp: 112, globalFinance: 89, healthTech: 85, eduLearn: 73, retailGiant: 71 },
  { month: 'Oct', techCorp: 118, globalFinance: 95, healthTech: 91, eduLearn: 78, retailGiant: 74 },
  { month: 'Nov', techCorp: 125, globalFinance: 101, healthTech: 97, eduLearn: 82, retailGiant: 77 },
  { month: 'Dec', techCorp: 134, globalFinance: 108, healthTech: 104, eduLearn: 87, retailGiant: 81 },
];

const SUCCESS_RATE_COMPARISON = [
  { name: 'TechCorp', successRate: 72.5, avgScore: 8.7, interviews: 1247 },
  { name: 'GlobalFin', successRate: 69.8, avgScore: 8.4, interviews: 1089 },
  { name: 'HealthTech', successRate: 75.2, avgScore: 8.9, interviews: 956 },
  { name: 'EduLearn', successRate: 71.3, avgScore: 8.5, interviews: 834 },
  { name: 'RetailGiant', successRate: 64.7, avgScore: 7.9, interviews: 789 },
  { name: 'CloudNet', successRate: 73.8, avgScore: 8.6, interviews: 723 },
];

const INDUSTRY_DISTRIBUTION = [
  { name: 'Technology', value: 487, color: COLORS.chart.blue },
  { name: 'Finance', value: 356, color: COLORS.chart.green },
  { name: 'Healthcare', value: 298, color: COLORS.chart.purple },
  { name: 'Retail', value: 267, color: COLORS.chart.orange },
  { name: 'Education', value: 234, color: COLORS.chart.cyan },
  { name: 'Manufacturing', value: 198, color: COLORS.chart.red },
  { name: 'Others', value: 1007, color: COLORS.chart.pink },
];

const COMPANY_SIZE_DISTRIBUTION = [
  { name: 'Enterprise (1000+)', value: 456, color: COLORS.chart.blue },
  { name: 'Large (251-1000)', value: 687, color: COLORS.chart.purple },
  { name: 'Medium (51-250)', value: 1243, color: COLORS.chart.green },
  { name: 'Small (1-50)', value: 461, color: COLORS.chart.orange },
];

const PERFORMANCE_RADAR = [
  { metric: 'Hiring Volume', value: 85 },
  { metric: 'Success Rate', value: 72 },
  { metric: 'Avg Score', value: 78 },
  { metric: 'Active Jobs', value: 68 },
  { metric: 'Growth Rate', value: 81 },
  { metric: 'Candidate Quality', value: 75 },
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
          <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.tertiary }}>
            vs last month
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

const TopCompanies = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [filterSize, setFilterSize] = useState('all');
  const [sortBy, setSortBy] = useState('rank');

  const handleExport = () => {
    console.log('Exporting top companies data...');
  };

  const handleRefresh = () => {
    console.log('Refreshing data...');
  };

  const filteredCompanies = TOP_COMPANIES.filter((company) => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = filterIndustry === 'all' || company.industry === filterIndustry;
    const matchesSize = filterSize === 'all' || company.size === filterSize;
    return matchesSearch && matchesIndustry && matchesSize;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            🏆 Top Companies
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Performance rankings and analytics for top-performing companies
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

      {/* Charts Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Hiring Volume Trend */}
        <Grid item xs={12} lg={8}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Hiring Volume Trend - Top 5 Companies
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={HIRING_VOLUME_TREND}>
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
                  dataKey="techCorp"
                  stroke={COLORS.chart.blue}
                  strokeWidth={2}
                  name="TechCorp"
                  dot={{ fill: COLORS.chart.blue, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="globalFinance"
                  stroke={COLORS.chart.green}
                  strokeWidth={2}
                  name="Global Finance"
                  dot={{ fill: COLORS.chart.green, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="healthTech"
                  stroke={COLORS.chart.purple}
                  strokeWidth={2}
                  name="HealthTech"
                  dot={{ fill: COLORS.chart.purple, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="eduLearn"
                  stroke={COLORS.chart.orange}
                  strokeWidth={2}
                  name="EduLearn"
                  dot={{ fill: COLORS.chart.orange, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="retailGiant"
                  stroke={COLORS.chart.cyan}
                  strokeWidth={2}
                  name="RetailGiant"
                  dot={{ fill: COLORS.chart.cyan, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Industry Distribution */}
        <Grid item xs={12} lg={4}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Companies by Industry
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={INDUSTRY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {INDUSTRY_DISTRIBUTION.map((entry, index) => (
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
          </ChartCard>
        </Grid>
      </Grid>

      {/* More Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Success Rate Comparison */}
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Success Rate Comparison - Top 6
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={SUCCESS_RATE_COMPARISON}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="successRate" fill={COLORS.chart.green} name="Success Rate %" radius={[8, 8, 0, 0]} />
                <Bar dataKey="avgScore" fill={COLORS.chart.blue} name="Avg Score" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Company Size Distribution */}
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Companies by Size
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={COMPANY_SIZE_DISTRIBUTION} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke={COLORS.text.secondary} />
                <YAxis dataKey="name" type="category" stroke={COLORS.text.secondary} width={150} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                  {COMPANY_SIZE_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Performance Radar */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Overall Platform Performance Metrics
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={PERFORMANCE_RADAR}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="metric" stroke={COLORS.text.secondary} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke={COLORS.text.secondary} />
                <Radar
                  name="Performance"
                  dataKey="value"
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
      </Grid>

      {/* Filters & Search */}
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
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search companies..."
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
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <Select
                value={filterIndustry}
                onChange={(e) => setFilterIndustry(e.target.value)}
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
                <MenuItem value="all">All Industries</MenuItem>
                <MenuItem value="Technology">Technology</MenuItem>
                <MenuItem value="Finance">Finance</MenuItem>
                <MenuItem value="Healthcare">Healthcare</MenuItem>
                <MenuItem value="Education">Education</MenuItem>
                <MenuItem value="Retail">Retail</MenuItem>
                <MenuItem value="Manufacturing">Manufacturing</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <Select
                value={filterSize}
                onChange={(e) => setFilterSize(e.target.value)}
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
                <MenuItem value="all">All Sizes</MenuItem>
                <MenuItem value="Enterprise">Enterprise</MenuItem>
                <MenuItem value="Large">Large</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Small">Small</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth>
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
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
                <MenuItem value="rank">By Rank</MenuItem>
                <MenuItem value="interviews">By Interviews</MenuItem>
                <MenuItem value="successRate">By Success Rate</MenuItem>
                <MenuItem value="growth">By Growth</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Companies Table */}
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
                  Rank
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Company
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Industry
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Size
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Interviews
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Success Rate
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Score
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Active Jobs
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Hired
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Growth
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCompanies.map((company) => (
                <TableRow
                  key={company.rank}
                  sx={{
                    '&:hover': {
                      background: 'rgba(102, 102, 255, 0.05)',
                    },
                  }}
                >
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography sx={{ color: '#fff', fontWeight: 700 }}>#{company.rank}</Typography>
                      {company.rank <= 3 && <EmojiEvents sx={{ fontSize: 18, color: COLORS.warning }} />}
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar sx={{ background: GRADIENTS.primary, width: 40, height: 40 }}>
                        {company.logo}
                      </Avatar>
                      <Box>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>{company.name}</Typography>
                          {company.verified && (
                            <Verified sx={{ fontSize: 16, color: COLORS.info }} />
                          )}
                          {company.premium && (
                            <Chip
                              label="Premium"
                              size="small"
                              sx={{
                                height: 20,
                                background: GRADIENTS.warning,
                                color: '#fff',
                                fontWeight: 600,
                                fontSize: '0.7rem',
                              }}
                            />
                          )}
                        </Stack>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Member since {company.memberSince}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={company.industry}
                      size="small"
                      sx={{
                        background: 'rgba(102, 102, 255, 0.1)',
                        color: COLORS.primary,
                        borderRadius: RADIUS.xs,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {company.size}
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {company.totalInterviews.toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {company.successRate}%
                        </Typography>
                        {company.successRate >= 70 ? (
                          <ArrowUpward sx={{ fontSize: 14, color: COLORS.success }} />
                        ) : (
                          <ArrowDownward sx={{ fontSize: 14, color: COLORS.error }} />
                        )}
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={company.successRate}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background: company.successRate >= 70 ? GRADIENTS.success : GRADIENTS.warning,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Star sx={{ fontSize: 16, color: COLORS.warning }} />
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {company.avgScore}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={company.activeJobs}
                      size="small"
                      sx={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: COLORS.success,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {company.candidatesHired}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <TrendingUp sx={{ fontSize: 16, color: COLORS.success }} />
                      <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                        +{company.growthRate}%
                      </Typography>
                    </Stack>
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

export default TopCompanies;