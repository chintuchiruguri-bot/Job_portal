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
  Alert,
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle,
  ErrorOutline,
  School,
  Psychology,
  Build,
  Speed,
  Assessment,
  Timeline,
  Lightbulb,
  Flag,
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
    label: 'Critical Gaps Identified',
    value: '47',
    change: '+8',
    trend: 'up',
    icon: Warning,
    gradient: GRADIENTS.error,
  },
  {
    label: 'Avg Gap Severity',
    value: '67.3%',
    change: '+5.2pp',
    trend: 'up',
    icon: Assessment,
    gradient: GRADIENTS.warning,
  },
  {
    label: 'Training Required',
    value: '234k',
    change: '+18.5%',
    trend: 'up',
    icon: School,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Time to Close Gaps',
    value: '8.4 months',
    change: '+1.2m',
    trend: 'down',
    icon: Timeline,
    gradient: GRADIENTS.primary,
  },
];

const CRITICAL_SKILL_GAPS = [
  {
    rank: 1,
    skill: 'Machine Learning Engineering',
    category: 'AI/ML',
    demand: 12456,
    supply: 4567,
    gap: 7889,
    gapPercentage: 63.3,
    severity: 'Critical',
    timeToFill: 12,
    avgSalary: 145000,
    trainingTime: 9,
    certifications: ['AWS ML Specialty', 'TensorFlow Developer'],
    industries: ['Technology', 'Finance', 'Healthcare'],
  },
  {
    rank: 2,
    skill: 'Cloud Security',
    category: 'Security',
    demand: 9834,
    supply: 3912,
    gap: 5922,
    gapPercentage: 60.2,
    severity: 'Critical',
    timeToFill: 10,
    avgSalary: 138000,
    trainingTime: 8,
    certifications: ['CISSP', 'AWS Security Specialty'],
    industries: ['Technology', 'Finance', 'Government'],
  },
  {
    rank: 3,
    skill: 'DevOps Engineering',
    category: 'DevOps',
    demand: 11567,
    supply: 5234,
    gap: 6333,
    gapPercentage: 54.7,
    severity: 'High',
    timeToFill: 9,
    avgSalary: 128000,
    trainingTime: 7,
    certifications: ['CKA', 'AWS DevOps Professional'],
    industries: ['Technology', 'Finance', 'E-commerce'],
  },
  {
    rank: 4,
    skill: 'Data Engineering',
    category: 'Data',
    demand: 8923,
    supply: 4123,
    gap: 4800,
    gapPercentage: 53.8,
    severity: 'High',
    timeToFill: 8,
    avgSalary: 135000,
    trainingTime: 8,
    certifications: ['GCP Data Engineer', 'Databricks Certified'],
    industries: ['Technology', 'Retail', 'Finance'],
  },
  {
    rank: 5,
    skill: 'Blockchain Development',
    category: 'Blockchain',
    demand: 4567,
    supply: 2134,
    gap: 2433,
    gapPercentage: 53.3,
    severity: 'High',
    timeToFill: 11,
    avgSalary: 142000,
    trainingTime: 10,
    certifications: ['Certified Blockchain Developer', 'Ethereum Developer'],
    industries: ['Finance', 'Technology', 'Supply Chain'],
  },
  {
    rank: 6,
    skill: 'Cybersecurity',
    category: 'Security',
    demand: 10234,
    supply: 5678,
    gap: 4556,
    gapPercentage: 44.5,
    severity: 'High',
    timeToFill: 9,
    avgSalary: 132000,
    trainingTime: 7,
    certifications: ['CISSP', 'CEH', 'Security+'],
    industries: ['Technology', 'Finance', 'Healthcare'],
  },
  {
    rank: 7,
    skill: 'Site Reliability Engineering',
    category: 'Infrastructure',
    demand: 5678,
    supply: 3234,
    gap: 2444,
    gapPercentage: 43.0,
    severity: 'Medium',
    timeToFill: 8,
    avgSalary: 140000,
    trainingTime: 7,
    certifications: ['CKA', 'AWS Solutions Architect'],
    industries: ['Technology', 'Cloud Services', 'SaaS'],
  },
  {
    rank: 8,
    skill: 'Full Stack Development',
    category: 'Development',
    demand: 13456,
    supply: 7890,
    gap: 5566,
    gapPercentage: 41.4,
    severity: 'Medium',
    timeToFill: 6,
    avgSalary: 118000,
    trainingTime: 6,
    certifications: ['AWS Developer', 'React Certified'],
    industries: ['Technology', 'Startups', 'E-commerce'],
  },
  {
    rank: 9,
    skill: 'AI/ML Product Management',
    category: 'Product',
    demand: 3456,
    supply: 2045,
    gap: 1411,
    gapPercentage: 40.8,
    severity: 'Medium',
    timeToFill: 10,
    avgSalary: 155000,
    trainingTime: 8,
    certifications: ['AI Product Manager', 'Certified Scrum Product Owner'],
    industries: ['Technology', 'Consulting', 'Healthcare'],
  },
  {
    rank: 10,
    skill: 'IoT Architecture',
    category: 'IoT',
    demand: 4234,
    supply: 2567,
    gap: 1667,
    gapPercentage: 39.4,
    severity: 'Medium',
    timeToFill: 9,
    avgSalary: 125000,
    trainingTime: 8,
    certifications: ['AWS IoT Specialty', 'Azure IoT Developer'],
    industries: ['Manufacturing', 'Healthcare', 'Smart Cities'],
  },
];

const SUPPLY_DEMAND_TRENDS = [
  { month: 'Jan', demand: 85234, supply: 52345, gap: 32889 },
  { month: 'Feb', demand: 87567, supply: 53678, gap: 33889 },
  { month: 'Mar', demand: 89912, supply: 55012, gap: 34900 },
  { month: 'Apr', demand: 92234, supply: 56345, gap: 35889 },
  { month: 'May', demand: 94567, supply: 57689, gap: 36878 },
  { month: 'Jun', demand: 96912, supply: 59034, gap: 37878 },
  { month: 'Jul', demand: 99234, supply: 60378, gap: 38856 },
  { month: 'Aug', demand: 101567, supply: 61723, gap: 39844 },
  { month: 'Sep', demand: 103912, supply: 63067, gap: 40845 },
  { month: 'Oct', demand: 106234, supply: 64412, gap: 41822 },
  { month: 'Nov', demand: 108567, supply: 65756, gap: 42811 },
  { month: 'Dec', demand: 110912, supply: 67101, gap: 43811 },
];

const GAP_BY_CATEGORY = [
  { category: 'AI/ML', demand: 24567, supply: 9234, gap: 15333, percentage: 62.4 },
  { category: 'Cloud & DevOps', demand: 32456, supply: 14789, gap: 17667, percentage: 54.4 },
  { category: 'Cybersecurity', demand: 18923, supply: 9456, gap: 9467, percentage: 50.0 },
  { category: 'Data Engineering', demand: 15678, supply: 8234, gap: 7444, percentage: 47.5 },
  { category: 'Blockchain', demand: 6789, supply: 3567, gap: 3222, percentage: 47.5 },
  { category: 'Full Stack Dev', demand: 28934, supply: 17234, gap: 11700, percentage: 40.4 },
];

const GAP_SEVERITY_DISTRIBUTION = [
  { severity: 'Critical', count: 12, percentage: 25.5, color: COLORS.chart.red },
  { severity: 'High', count: 18, percentage: 38.3, color: COLORS.chart.orange },
  { severity: 'Medium', count: 14, percentage: 29.8, color: COLORS.chart.yellow },
  { severity: 'Low', count: 3, percentage: 6.4, color: COLORS.chart.green },
];

const TRAINING_RECOMMENDATIONS = [
  {
    skill: 'Machine Learning',
    priority: 'Critical',
    targetAudience: 'Software Engineers, Data Scientists',
    duration: '6-9 months',
    format: 'Online + Bootcamp',
    estimatedCost: 8500,
    expectedROI: '285%',
    providers: ['Coursera', 'Udacity', 'Fast.ai'],
    certifications: ['AWS ML Specialty', 'Google ML Engineer'],
  },
  {
    skill: 'Cloud Security',
    priority: 'Critical',
    targetAudience: 'Security Engineers, DevOps',
    duration: '4-6 months',
    format: 'Online + Lab Practice',
    estimatedCost: 6200,
    expectedROI: '245%',
    providers: ['A Cloud Guru', 'Linux Academy', 'Pluralsight'],
    certifications: ['CISSP', 'AWS Security Specialty'],
  },
  {
    skill: 'DevOps Engineering',
    priority: 'High',
    targetAudience: 'System Admins, Developers',
    duration: '5-7 months',
    format: 'Online + Hands-on',
    estimatedCost: 5800,
    expectedROI: '220%',
    providers: ['Linux Academy', 'KodeKloud', 'Udemy'],
    certifications: ['CKA', 'AWS DevOps Professional'],
  },
  {
    skill: 'Data Engineering',
    priority: 'High',
    targetAudience: 'Data Analysts, Developers',
    duration: '6-8 months',
    format: 'Online + Projects',
    estimatedCost: 7200,
    expectedROI: '265%',
    providers: ['DataCamp', 'Coursera', 'Udacity'],
    certifications: ['GCP Data Engineer', 'Databricks'],
  },
  {
    skill: 'Blockchain Development',
    priority: 'High',
    targetAudience: 'Developers, Architects',
    duration: '7-10 months',
    format: 'Online + Bootcamp',
    estimatedCost: 9500,
    expectedROI: '295%',
    providers: ['ConsenSys Academy', 'B9lab', 'Udemy'],
    certifications: ['Certified Blockchain Developer'],
  },
];

const FUTURE_READINESS_SCORE = [
  { skill: 'Python', currentSupply: 92, futureNeed: 98, readiness: 94 },
  { skill: 'JavaScript', currentSupply: 89, futureNeed: 92, readiness: 97 },
  { skill: 'Cloud (AWS/Azure)', currentSupply: 68, futureNeed: 95, readiness: 72 },
  { skill: 'Machine Learning', currentSupply: 45, futureNeed: 88, readiness: 51 },
  { skill: 'DevOps', currentSupply: 58, futureNeed: 85, readiness: 68 },
  { skill: 'Cybersecurity', currentSupply: 52, futureNeed: 82, readiness: 63 },
];

const REGIONAL_GAP_ANALYSIS = [
  {
    region: 'North America',
    totalGap: 18934,
    criticalGaps: 8,
    avgTimeToFill: 9.2,
    topGaps: ['ML Engineering', 'Cloud Security', 'DevOps'],
  },
  {
    region: 'Europe',
    totalGap: 14567,
    criticalGaps: 6,
    avgTimeToFill: 8.7,
    topGaps: ['Data Engineering', 'Cybersecurity', 'Full Stack'],
  },
  {
    region: 'Asia Pacific',
    totalGap: 12345,
    criticalGaps: 5,
    avgTimeToFill: 7.8,
    topGaps: ['Cloud Engineering', 'AI/ML', 'Mobile Dev'],
  },
  {
    region: 'Latin America',
    totalGap: 6789,
    criticalGaps: 3,
    avgTimeToFill: 8.4,
    topGaps: ['Full Stack', 'DevOps', 'Cloud'],
  },
];

const WORKFORCE_PLANNING_INSIGHTS = [
  {
    insight: 'Immediate Hiring Priority',
    recommendation: 'Focus on ML Engineers and Cloud Security specialists',
    impact: 'High',
    timeline: '0-3 months',
    estimatedCost: '$2.5M',
  },
  {
    insight: 'Upskilling Current Workforce',
    recommendation: 'Train developers in DevOps and Cloud technologies',
    impact: 'High',
    timeline: '3-9 months',
    estimatedCost: '$850K',
  },
  {
    insight: 'Build vs Buy Analysis',
    recommendation: 'Build internal talent for AI/ML, hire for specialized roles',
    impact: 'Medium',
    timeline: '6-12 months',
    estimatedCost: '$1.2M',
  },
  {
    insight: 'Remote Talent Strategy',
    recommendation: 'Expand remote hiring to access global talent pools',
    impact: 'High',
    timeline: '1-6 months',
    estimatedCost: '$500K',
  },
  {
    insight: 'University Partnerships',
    recommendation: 'Establish partnerships for early talent pipeline',
    impact: 'Medium',
    timeline: '12+ months',
    estimatedCost: '$350K',
  },
];

const GAP_CLOSURE_TIMELINE = [
  { quarter: 'Q1 2025', mlEngineering: 25, cloudSecurity: 30, devOps: 35, dataEng: 28 },
  { quarter: 'Q2 2025', mlEngineering: 45, cloudSecurity: 50, devOps: 55, dataEng: 48 },
  { quarter: 'Q3 2025', mlEngineering: 65, cloudSecurity: 70, devOps: 75, dataEng: 68 },
  { quarter: 'Q4 2025', mlEngineering: 85, cloudSecurity: 88, devOps: 92, dataEng: 85 },
];

const SALARY_IMPACT_OF_GAPS = [
  { skill: 'ML Engineering', withGap: 165000, withoutGap: 145000, inflation: 13.8 },
  { skill: 'Cloud Security', withGap: 155000, withoutGap: 138000, inflation: 12.3 },
  { skill: 'DevOps', withGap: 142000, withoutGap: 128000, inflation: 10.9 },
  { skill: 'Blockchain', withGap: 158000, withoutGap: 142000, inflation: 11.3 },
  { skill: 'Data Engineering', withGap: 148000, withoutGap: 135000, inflation: 9.6 },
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

const SkillGapAnalysis = () => {
  const [timeRange, setTimeRange] = useState('12m');

  const handleExport = () => {
    console.log('Exporting skill gap analysis data...');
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
            ⚠️ Skill Gap Analysis
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Identify critical skill shortages, training needs, and workforce planning strategies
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
            <ToggleButton value="24m">24M</ToggleButton>
            <ToggleButton value="forecast">Forecast</ToggleButton>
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

      {/* Alert Banner */}
      <Alert
        severity="warning"
        icon={<Warning />}
        sx={{
          mb: 4,
          background: 'rgba(245, 158, 11, 0.1)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: RADIUS.md,
          '& .MuiAlert-icon': { color: COLORS.warning },
          '& .MuiAlert-message': { color: '#fff' },
        }}
      >
        <Typography sx={{ fontWeight: 600, mb: 0.5 }}>
          Critical Action Required: 47 skill gaps identified across the platform
        </Typography>
        <Typography sx={{ fontSize: '0.875rem' }}>
          12 Critical gaps requiring immediate attention. Estimated talent shortage of 43,811 professionals.
          Recommended actions available below.
        </Typography>
      </Alert>

      {/* Overall Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {OVERALL_METRICS.map((metric, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <MetricCard metric={metric} />
          </Grid>
        ))}
      </Grid>

      {/* Supply vs Demand Trends */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Supply vs Demand Gap Trends
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={SUPPLY_DEMAND_TRENDS}>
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
                  dataKey="gap"
                  fill={COLORS.chart.red}
                  stroke={COLORS.chart.red}
                  fillOpacity={0.3}
                  name="Skill Gap"
                />
                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke={COLORS.chart.orange}
                  strokeWidth={3}
                  name="Demand"
                  dot={{ fill: COLORS.chart.orange, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="supply"
                  stroke={COLORS.chart.green}
                  strokeWidth={3}
                  name="Supply"
                  dot={{ fill: COLORS.chart.green, r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Gap by Category & Severity Distribution */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Skill Gap by Category
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={GAP_BY_CATEGORY} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke={COLORS.text.secondary} />
                <YAxis dataKey="category" type="category" stroke={COLORS.text.secondary} width={130} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="supply" fill={COLORS.chart.green} name="Supply" radius={[0, 8, 8, 0]} />
                <Bar dataKey="gap" fill={COLORS.chart.red} name="Gap" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Gap Severity Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={GAP_SEVERITY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ severity, percentage }) => `${severity} ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {GAP_SEVERITY_DISTRIBUTION.map((entry, index) => (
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
              {GAP_SEVERITY_DISTRIBUTION.map((severity, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: severity.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {severity.severity}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{severity.count} gaps</Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Future Readiness & Gap Closure Timeline */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Future Readiness Score
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={FUTURE_READINESS_SCORE}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="skill" stroke={COLORS.text.secondary} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke={COLORS.text.secondary} />
                <Radar
                  name="Current Supply"
                  dataKey="currentSupply"
                  stroke={COLORS.chart.green}
                  fill={COLORS.chart.green}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Future Need"
                  dataKey="futureNeed"
                  stroke={COLORS.chart.orange}
                  fill={COLORS.chart.orange}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Legend />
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
              Projected Gap Closure Timeline
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={GAP_CLOSURE_TIMELINE}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="quarter" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} domain={[0, 100]} />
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
                  dataKey="mlEngineering"
                  stroke={COLORS.chart.blue}
                  strokeWidth={3}
                  name="ML Engineering"
                  dot={{ fill: COLORS.chart.blue, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="cloudSecurity"
                  stroke={COLORS.chart.purple}
                  strokeWidth={3}
                  name="Cloud Security"
                  dot={{ fill: COLORS.chart.purple, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="devOps"
                  stroke={COLORS.chart.green}
                  strokeWidth={3}
                  name="DevOps"
                  dot={{ fill: COLORS.chart.green, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="dataEng"
                  stroke={COLORS.chart.orange}
                  strokeWidth={3}
                  name="Data Engineering"
                  dot={{ fill: COLORS.chart.orange, r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Training Recommendations */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
              <School sx={{ color: COLORS.info, fontSize: 28 }} />
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Priority Training Recommendations
              </Typography>
            </Stack>
            <Stack spacing={2.5}>
              {TRAINING_RECOMMENDATIONS.map((training, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 0.5 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{training.skill}</Typography>
                        <Chip
                          label={training.priority}
                          size="small"
                          sx={{
                            background:
                              training.priority === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                            color: training.priority === 'Critical' ? COLORS.error : COLORS.warning,
                            fontWeight: 600,
                            fontSize: '0.7rem',
                          }}
                        />
                      </Stack>
                      <Stack direction="row" spacing={3} sx={{ mb: 1 }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Target: {training.targetAudience}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Duration: {training.duration}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Format: {training.format}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} sx={{ mb: 1 }}>
                        {training.providers.map((provider, idx) => (
                          <Chip
                            key={idx}
                            label={provider}
                            size="small"
                            sx={{
                              background: 'rgba(102, 102, 255, 0.1)',
                              color: COLORS.primary,
                              fontSize: '0.7rem',
                            }}
                          />
                        ))}
                      </Stack>
                    </Box>
                    <Stack spacing={1} alignItems="flex-end">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>Cost</Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          ${training.estimatedCost.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>ROI</Typography>
                        <Typography sx={{ color: COLORS.success, fontWeight: 700 }}>
                          {training.expectedROI}
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Regional Gap Analysis & Salary Impact */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Regional Gap Analysis
            </Typography>
            <Stack spacing={2.5}>
              {REGIONAL_GAP_ANALYSIS.map((region, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{region.region}</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Chip
                        label={`${region.criticalGaps} critical`}
                        size="small"
                        sx={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          color: COLORS.error,
                          fontSize: '0.7rem',
                          fontWeight: 600,
                        }}
                      />
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {region.totalGap.toLocaleString()}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="row" spacing={0.5} sx={{ mb: 1 }}>
                    {region.topGaps.map((gap, idx) => (
                      <Chip
                        key={idx}
                        label={gap}
                        size="small"
                        sx={{
                          background: 'rgba(102, 102, 255, 0.1)',
                          color: COLORS.primary,
                          fontSize: '0.7rem',
                        }}
                      />
                    ))}
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      Avg Time to Fill: {region.avgTimeToFill} months
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={(region.totalGap / 18934) * 100}
                      sx={{
                        width: '50%',
                        height: 4,
                        borderRadius: RADIUS.xs,
                        background: 'rgba(255, 255, 255, 0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: GRADIENTS.error,
                          borderRadius: RADIUS.xs,
                        },
                      }}
                    />
                  </Stack>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Salary Impact of Skill Gaps
            </Typography>
            <Stack spacing={2}>
              {SALARY_IMPACT_OF_GAPS.map((impact, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{impact.skill}</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                          Current
                        </Typography>
                        <Typography sx={{ fontSize: '0.875rem', color: COLORS.error, fontWeight: 600 }}>
                          ${(impact.withGap / 1000).toFixed(0)}k
                        </Typography>
                      </Box>
                      <Typography sx={{ color: COLORS.text.tertiary }}>→</Typography>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                          Balanced
                        </Typography>
                        <Typography sx={{ fontSize: '0.875rem', color: COLORS.success, fontWeight: 600 }}>
                          ${(impact.withoutGap / 1000).toFixed(0)}k
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      Salary Inflation: {impact.inflation}%
                    </Typography>
                    <Typography sx={{ fontSize: '0.875rem', color: COLORS.error, fontWeight: 600 }}>
                      +${((impact.withGap - impact.withoutGap) / 1000).toFixed(0)}k premium
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Workforce Planning Insights */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
              <Lightbulb sx={{ color: COLORS.warning, fontSize: 28 }} />
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Strategic Workforce Planning Insights
              </Typography>
            </Stack>
            <Grid container spacing={3}>
              {WORKFORCE_PLANNING_INSIGHTS.map((insight, index) => (
                <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 2.5,
                      height: '100%',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(102, 102, 255, 0.1)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1, fontSize: '0.875rem' }}>
                      {insight.insight}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1.5, minHeight: 60 }}>
                      {insight.recommendation}
                    </Typography>
                    <Stack spacing={1}>
                      <Chip
                        label={`${insight.impact} Impact`}
                        size="small"
                        sx={{
                          background:
                            insight.impact === 'High' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                          color: insight.impact === 'High' ? COLORS.success : COLORS.warning,
                          fontSize: '0.7rem',
                          fontWeight: 600,
                        }}
                      />
                      <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>
                        Timeline: {insight.timeline}
                      </Typography>
                      <Typography sx={{ fontSize: '0.875rem', color: COLORS.primary, fontWeight: 600 }}>
                        {insight.estimatedCost}
                      </Typography>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Critical Skill Gaps Table */}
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
                  Skill
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Supply vs Demand
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Gap
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Severity
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Time to Fill
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Training Time
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Salary
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Top Industries
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {CRITICAL_SKILL_GAPS.map((gap) => (
                <TableRow
                  key={gap.rank}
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
                          background: gap.rank <= 3 ? GRADIENTS.error : GRADIENTS.warning,
                          fontSize: '0.875rem',
                          fontWeight: 700,
                        }}
                      >
                        #{gap.rank}
                      </Avatar>
                      {gap.rank <= 3 && <Warning sx={{ fontSize: 20, color: COLORS.error }} />}
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{gap.skill}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {gap.category}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack spacing={0.5}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>Demand:</Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.error, fontWeight: 600 }}>
                          {gap.demand.toLocaleString()}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>Supply:</Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.success, fontWeight: 600 }}>
                          {gap.supply.toLocaleString()}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: COLORS.error, fontWeight: 700, mb: 0.5 }}>
                        {gap.gap.toLocaleString()}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={gap.gapPercentage}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background:
                              gap.gapPercentage >= 60
                                ? GRADIENTS.error
                                : gap.gapPercentage >= 50
                                ? GRADIENTS.warning
                                : GRADIENTS.info,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                      <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary, mt: 0.5 }}>
                        {gap.gapPercentage}% shortage
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={gap.severity}
                      size="small"
                      icon={
                        gap.severity === 'Critical' ? (
                          <ErrorOutline sx={{ fontSize: 12 }} />
                        ) : (
                          <Warning sx={{ fontSize: 12 }} />
                        )
                      }
                      sx={{
                        background:
                          gap.severity === 'Critical'
                            ? 'rgba(239, 68, 68, 0.1)'
                            : gap.severity === 'High'
                            ? 'rgba(245, 158, 11, 0.1)'
                            : 'rgba(234, 179, 8, 0.1)',
                        color:
                          gap.severity === 'Critical'
                            ? COLORS.error
                            : gap.severity === 'High'
                            ? COLORS.warning
                            : COLORS.chart.yellow,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {gap.timeToFill} months
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {gap.trainingTime} months
                  </TableCell>
                  <TableCell sx={{ color: COLORS.success, fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    ${(gap.avgSalary / 1000).toFixed(0)}k
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {gap.industries.map((industry, idx) => (
                        <Chip
                          key={idx}
                          label={industry}
                          size="small"
                          sx={{
                            background: 'rgba(102, 102, 255, 0.1)',
                            color: COLORS.primary,
                            fontSize: '0.7rem',
                            mb: 0.5,
                          }}
                        />
                      ))}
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

export default SkillGapAnalysis;