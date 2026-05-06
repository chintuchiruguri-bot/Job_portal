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
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  TrendingUp,
  TrendingDown,
  TrendingFlat,
  Rocket,
  ShowChart,
  Timeline,
  Speed,
  LocalFireDepartment,
  Bolt,
  Star,
  Warning,
  CheckCircle,
  ErrorOutline,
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
    violet: '#8b5cf6',
    fuchsia: '#d946ef',
    rose: '#f43f5e',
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
    label: 'Avg Growth Rate',
    value: '+28.4%',
    change: '+5.2pp',
    trend: 'up',
    icon: ShowChart,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Explosive Growth Skills',
    value: '47',
    change: '+18',
    trend: 'up',
    icon: Rocket,
    gradient: GRADIENTS.error,
  },
  {
    label: 'Fastest Growing',
    value: 'LangChain',
    change: '+487%',
    trend: 'up',
    icon: Bolt,
    gradient: GRADIENTS.warning,
  },
  {
    label: 'Growth Acceleration',
    value: '+12.3%',
    change: 'QoQ',
    trend: 'up',
    icon: Speed,
    gradient: GRADIENTS.primary,
  },
];

const GROWTH_TRAJECTORIES = [
  {
    skill: 'LangChain',
    category: 'AI/ML Framework',
    jan: 48,
    feb: 72,
    mar: 108,
    apr: 162,
    may: 243,
    jun: 365,
    jul: 548,
    aug: 822,
    sep: 1233,
    oct: 1850,
    nov: 2775,
    dec: 4163,
    growth: 487.5,
    trajectory: 'Explosive',
    forecast2024: 8500,
  },
  {
    skill: 'Rust',
    category: 'Programming Language',
    jan: 234,
    feb: 267,
    mar: 312,
    apr: 367,
    may: 434,
    jun: 512,
    jul: 605,
    aug: 715,
    sep: 845,
    oct: 998,
    nov: 1179,
    dec: 1393,
    growth: 156.3,
    trajectory: 'Hyper',
    forecast2024: 2100,
  },
  {
    skill: 'Terraform',
    category: 'Infrastructure as Code',
    jan: 1123,
    feb: 1256,
    mar: 1401,
    apr: 1562,
    may: 1743,
    jun: 1944,
    jul: 2168,
    aug: 2418,
    sep: 2697,
    oct: 3008,
    nov: 3355,
    dec: 3742,
    growth: 128.4,
    trajectory: 'Strong',
    forecast2024: 5200,
  },
  {
    skill: 'GraphQL',
    category: 'API Technology',
    jan: 678,
    feb: 745,
    mar: 819,
    apr: 901,
    may: 991,
    jun: 1090,
    jul: 1199,
    aug: 1319,
    sep: 1451,
    oct: 1596,
    nov: 1756,
    dec: 1932,
    growth: 115.6,
    trajectory: 'Strong',
    forecast2024: 2800,
  },
  {
    skill: 'Next.js',
    category: 'Frontend Framework',
    jan: 1456,
    feb: 1602,
    mar: 1762,
    apr: 1938,
    may: 2132,
    jun: 2345,
    jul: 2580,
    aug: 2838,
    sep: 3122,
    oct: 3434,
    nov: 3777,
    dec: 4155,
    growth: 142.7,
    trajectory: 'Strong',
    forecast2024: 6000,
  },
  {
    skill: 'TypeScript',
    category: 'Programming Language',
    jan: 2456,
    feb: 2701,
    mar: 2971,
    apr: 3268,
    may: 3595,
    jun: 3955,
    jul: 4350,
    aug: 4785,
    sep: 5264,
    oct: 5790,
    nov: 6369,
    dec: 7006,
    growth: 98.5,
    trajectory: 'Steady',
    forecast2024: 9500,
  },
];

const FASTEST_GROWING_SKILLS = [
  {
    rank: 1,
    skill: 'LangChain',
    category: 'AI/ML Framework',
    growthRate: 487.5,
    jobsJan: 48,
    jobsDec: 4163,
    momentum: 'Explosive',
    industryAdoption: 28.5,
    salaryGrowth: 45.2,
    learningCurve: 'Moderate',
    maturity: 'Emerging',
  },
  {
    rank: 2,
    skill: 'Rust',
    category: 'Programming Language',
    growthRate: 156.3,
    jobsJan: 234,
    jobsDec: 1393,
    momentum: 'Hyper',
    industryAdoption: 42.1,
    salaryGrowth: 38.7,
    learningCurve: 'Steep',
    maturity: 'Growing',
  },
  {
    rank: 3,
    skill: 'Next.js',
    category: 'Frontend Framework',
    growthRate: 142.7,
    jobsJan: 1456,
    jobsDec: 4155,
    momentum: 'Strong',
    industryAdoption: 68.9,
    salaryGrowth: 32.4,
    learningCurve: 'Moderate',
    maturity: 'Established',
  },
  {
    rank: 4,
    skill: 'Terraform',
    category: 'Infrastructure as Code',
    growthRate: 128.4,
    jobsJan: 1123,
    jobsDec: 3742,
    momentum: 'Strong',
    industryAdoption: 71.3,
    salaryGrowth: 29.8,
    learningCurve: 'Moderate',
    maturity: 'Established',
  },
  {
    rank: 5,
    skill: 'GraphQL',
    category: 'API Technology',
    growthRate: 115.6,
    jobsJan: 678,
    jobsDec: 1932,
    momentum: 'Strong',
    industryAdoption: 54.7,
    salaryGrowth: 27.3,
    learningCurve: 'Easy',
    maturity: 'Growing',
  },
  {
    rank: 6,
    skill: 'Svelte',
    category: 'Frontend Framework',
    growthRate: 108.9,
    jobsJan: 289,
    jobsDec: 894,
    momentum: 'Rising',
    industryAdoption: 31.2,
    salaryGrowth: 35.6,
    learningCurve: 'Easy',
    maturity: 'Emerging',
  },
  {
    rank: 7,
    skill: 'FastAPI',
    category: 'Backend Framework',
    growthRate: 102.3,
    jobsJan: 445,
    jobsDec: 1234,
    momentum: 'Rising',
    industryAdoption: 38.9,
    salaryGrowth: 31.8,
    learningCurve: 'Easy',
    maturity: 'Growing',
  },
  {
    rank: 8,
    skill: 'TypeScript',
    category: 'Programming Language',
    growthRate: 98.5,
    jobsJan: 2456,
    jobsDec: 7006,
    momentum: 'Steady',
    industryAdoption: 82.4,
    salaryGrowth: 24.7,
    learningCurve: 'Moderate',
    maturity: 'Established',
  },
  {
    rank: 9,
    skill: 'Tailwind CSS',
    category: 'CSS Framework',
    growthRate: 96.7,
    jobsJan: 823,
    jobsDec: 2345,
    momentum: 'Rising',
    industryAdoption: 61.5,
    salaryGrowth: 22.4,
    learningCurve: 'Easy',
    maturity: 'Growing',
  },
  {
    rank: 10,
    skill: 'Go',
    category: 'Programming Language',
    growthRate: 89.4,
    jobsJan: 1678,
    jobsDec: 4523,
    momentum: 'Steady',
    industryAdoption: 73.8,
    salaryGrowth: 26.9,
    learningCurve: 'Moderate',
    maturity: 'Established',
  },
];

const DECLINING_SKILLS = [
  {
    skill: 'jQuery',
    category: 'JavaScript Library',
    decline: -28.7,
    jobsJan: 3456,
    jobsDec: 2123,
    replacement: 'React, Vue, Angular',
    status: 'Legacy',
  },
  {
    skill: 'PHP 5.x',
    category: 'Programming Language',
    decline: -32.4,
    jobsJan: 2890,
    jobsDec: 1789,
    replacement: 'PHP 8.x, Node.js, Python',
    status: 'Deprecated',
  },
  {
    skill: 'AngularJS',
    category: 'Frontend Framework',
    decline: -41.2,
    jobsJan: 1678,
    jobsDec: 912,
    replacement: 'Angular, React, Vue',
    status: 'EOL',
  },
  {
    skill: 'CoffeeScript',
    category: 'Programming Language',
    decline: -52.8,
    jobsJan: 456,
    jobsDec: 189,
    replacement: 'TypeScript, JavaScript',
    status: 'Obsolete',
  },
  {
    skill: 'Backbone.js',
    category: 'JavaScript Framework',
    decline: -45.6,
    jobsJan: 334,
    jobsDec: 156,
    replacement: 'React, Vue, Svelte',
    status: 'Legacy',
  },
];

const GROWTH_BY_CATEGORY = [
  { category: 'AI/ML', avgGrowth: 156.7, topSkill: 'LangChain', count: 34, trend: 'Explosive' },
  { category: 'Cloud Native', avgGrowth: 98.4, topSkill: 'Kubernetes', count: 52, trend: 'Strong' },
  { category: 'Frontend', avgGrowth: 87.3, topSkill: 'Next.js', count: 68, trend: 'Strong' },
  { category: 'Data Engineering', avgGrowth: 76.8, topSkill: 'Apache Spark', count: 41, trend: 'Steady' },
  { category: 'DevOps', avgGrowth: 71.2, topSkill: 'Terraform', count: 57, trend: 'Steady' },
  { category: 'Backend', avgGrowth: 65.4, topSkill: 'FastAPI', count: 49, trend: 'Steady' },
];

const QUARTERLY_GROWTH_COMPARISON = [
  { quarter: 'Q1 2023', avgGrowth: 18.2, explosive: 8, strong: 23, steady: 45, declining: 12 },
  { quarter: 'Q2 2023', avgGrowth: 21.5, explosive: 12, strong: 28, steady: 41, declining: 15 },
  { quarter: 'Q3 2023', avgGrowth: 24.8, explosive: 18, strong: 34, steady: 38, declining: 18 },
  { quarter: 'Q4 2023', avgGrowth: 26.3, explosive: 23, strong: 39, steady: 35, declining: 21 },
  { quarter: 'Q1 2024', avgGrowth: 28.7, explosive: 31, strong: 43, steady: 32, declining: 24 },
  { quarter: 'Q2 2024', avgGrowth: 31.2, explosive: 38, strong: 47, steady: 29, declining: 27 },
  { quarter: 'Q3 2024', avgGrowth: 33.8, explosive: 42, strong: 51, steady: 26, declining: 29 },
  { quarter: 'Q4 2024', avgGrowth: 35.4, explosive: 47, strong: 54, steady: 24, declining: 31 },
];

const SKILL_LIFECYCLE_STAGES = [
  { stage: 'Emerging', count: 47, percentage: 16.5, avgGrowth: 287.5, examples: 'LangChain, Bun.js' },
  { stage: 'Growing', count: 89, percentage: 31.2, avgGrowth: 142.3, examples: 'Rust, GraphQL' },
  { stage: 'Established', count: 112, percentage: 39.3, avgGrowth: 45.7, examples: 'TypeScript, AWS' },
  { stage: 'Mature', count: 31, percentage: 10.9, avgGrowth: 12.4, examples: 'Java, SQL' },
  { stage: 'Declining', count: 6, percentage: 2.1, avgGrowth: -35.2, examples: 'jQuery, AngularJS' },
];

const ADOPTION_VS_GROWTH = [
  { skill: 'LangChain', adoption: 28.5, growth: 487.5, jobs: 4163 },
  { skill: 'Rust', adoption: 42.1, growth: 156.3, jobs: 1393 },
  { skill: 'Next.js', adoption: 68.9, growth: 142.7, jobs: 4155 },
  { skill: 'Terraform', adoption: 71.3, growth: 128.4, jobs: 3742 },
  { skill: 'GraphQL', adoption: 54.7, growth: 115.6, jobs: 1932 },
  { skill: 'TypeScript', adoption: 82.4, growth: 98.5, jobs: 7006 },
  { skill: 'Tailwind CSS', adoption: 61.5, growth: 96.7, jobs: 2345 },
  { skill: 'Go', adoption: 73.8, growth: 89.4, jobs: 4523 },
  { skill: 'Svelte', adoption: 31.2, growth: 108.9, jobs: 894 },
  { skill: 'FastAPI', adoption: 38.9, growth: 102.3, jobs: 1234 },
];

const GROWTH_DRIVERS = [
  { driver: 'AI/ML Revolution', impact: 95, skills: 23, description: 'Explosion in AI frameworks' },
  { driver: 'Cloud Native Adoption', impact: 88, skills: 34, description: 'Container & K8s growth' },
  { driver: 'Developer Experience', impact: 82, skills: 45, description: 'Better tooling demand' },
  { driver: 'Performance Focus', impact: 76, skills: 28, description: 'Speed optimization' },
  { driver: 'Type Safety', impact: 71, skills: 19, description: 'TypeScript adoption' },
  { driver: 'Security Requirements', impact: 69, skills: 31, description: 'Zero-trust security' },
];

const REGIONAL_GROWTH_PATTERNS = [
  {
    region: 'North America',
    avgGrowth: 32.4,
    fastestGrowing: ['LangChain', 'Rust', 'Next.js'],
    emergingCount: 18,
  },
  {
    region: 'Europe',
    avgGrowth: 38.7,
    fastestGrowing: ['Rust', 'Terraform', 'TypeScript'],
    emergingCount: 23,
  },
  {
    region: 'Asia Pacific',
    avgGrowth: 45.2,
    fastestGrowing: ['Next.js', 'Go', 'FastAPI'],
    emergingCount: 31,
  },
  {
    region: 'Latin America',
    avgGrowth: 52.8,
    fastestGrowing: ['React', 'Node.js', 'Python'],
    emergingCount: 14,
  },
];

const SALARY_GROWTH_CORRELATION = [
  { skillGrowth: 487.5, salaryGrowth: 45.2, skill: 'LangChain' },
  { skillGrowth: 156.3, salaryGrowth: 38.7, skill: 'Rust' },
  { skillGrowth: 142.7, salaryGrowth: 32.4, skill: 'Next.js' },
  { skillGrowth: 128.4, salaryGrowth: 29.8, skill: 'Terraform' },
  { skillGrowth: 115.6, salaryGrowth: 27.3, skill: 'GraphQL' },
  { skillGrowth: 108.9, salaryGrowth: 35.6, skill: 'Svelte' },
  { skillGrowth: 102.3, salaryGrowth: 31.8, skill: 'FastAPI' },
  { skillGrowth: 98.5, salaryGrowth: 24.7, skill: 'TypeScript' },
];

const GROWTH_FORECAST_2025 = [
  { skill: 'LangChain', current: 4163, forecast: 12500, confidence: 89, prediction: '+200%' },
  { skill: 'Rust', current: 1393, forecast: 3200, confidence: 92, prediction: '+130%' },
  { skill: 'Next.js', current: 4155, forecast: 8900, confidence: 94, prediction: '+114%' },
  { skill: 'Terraform', current: 3742, forecast: 7100, confidence: 91, prediction: '+90%' },
  { skill: 'TypeScript', current: 7006, forecast: 11800, confidence: 96, prediction: '+68%' },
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

const SkillGrowth = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [viewMode, setViewMode] = useState('growth');

  const handleExport = () => {
    console.log('Exporting skill growth data...');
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
            📊 Skill Growth Analytics
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Track skill demand growth, emerging technologies, and market evolution patterns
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

      {/* Growth Trajectories Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Skill Growth Trajectories (12 Months)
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
                <ToggleButton value="growth">Growth %</ToggleButton>
                <ToggleButton value="absolute">Job Count</ToggleButton>
              </ToggleButtonGroup>
            </Stack>
            <ResponsiveContainer width="100%" height={450}>
              <LineChart
                data={[
                  'jan',
                  'feb',
                  'mar',
                  'apr',
                  'may',
                  'jun',
                  'jul',
                  'aug',
                  'sep',
                  'oct',
                  'nov',
                  'dec',
                ].map((month) => {
                  const dataPoint = { month: month.toUpperCase() };
                  GROWTH_TRAJECTORIES.forEach((skill) => {
                    dataPoint[skill.skill] = skill[month];
                  });
                  return dataPoint;
                })}
              >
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
                  dataKey="LangChain"
                  stroke={COLORS.chart.red}
                  strokeWidth={3}
                  dot={{ fill: COLORS.chart.red, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="Rust"
                  stroke={COLORS.chart.orange}
                  strokeWidth={3}
                  dot={{ fill: COLORS.chart.orange, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="Next.js"
                  stroke={COLORS.chart.green}
                  strokeWidth={3}
                  dot={{ fill: COLORS.chart.green, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="Terraform"
                  stroke={COLORS.chart.blue}
                  strokeWidth={3}
                  dot={{ fill: COLORS.chart.blue, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="GraphQL"
                  stroke={COLORS.chart.purple}
                  strokeWidth={3}
                  dot={{ fill: COLORS.chart.purple, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="TypeScript"
                  stroke={COLORS.chart.cyan}
                  strokeWidth={3}
                  dot={{ fill: COLORS.chart.cyan, r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Growth by Category & Quarterly Comparison */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Average Growth by Category
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={GROWTH_BY_CATEGORY} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke={COLORS.text.secondary} />
                <YAxis dataKey="category" type="category" stroke={COLORS.text.secondary} width={120} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Bar dataKey="avgGrowth" radius={[0, 8, 8, 0]}>
                  {GROWTH_BY_CATEGORY.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.avgGrowth >= 150
                          ? COLORS.chart.red
                          : entry.avgGrowth >= 90
                          ? COLORS.chart.orange
                          : entry.avgGrowth >= 70
                          ? COLORS.chart.green
                          : COLORS.chart.blue
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Quarterly Growth Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={QUARTERLY_GROWTH_COMPARISON}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="quarter" stroke={COLORS.text.secondary} angle={-15} textAnchor="end" height={80} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="explosive" stackId="a" fill={COLORS.chart.red} name="Explosive" />
                <Bar dataKey="strong" stackId="a" fill={COLORS.chart.orange} name="Strong" />
                <Bar dataKey="steady" stackId="a" fill={COLORS.chart.green} name="Steady" />
                <Line
                  type="monotone"
                  dataKey="avgGrowth"
                  stroke={COLORS.chart.purple}
                  strokeWidth={3}
                  name="Avg Growth %"
                  dot={{ fill: COLORS.chart.purple, r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Skill Lifecycle & Adoption vs Growth */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={4}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Skill Lifecycle Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={SKILL_LIFECYCLE_STAGES}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ stage, percentage }) => `${stage} ${percentage}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {SKILL_LIFECYCLE_STAGES.map((entry, index) => {
                    const colors = [
                      COLORS.chart.pink,
                      COLORS.chart.orange,
                      COLORS.chart.green,
                      COLORS.chart.blue,
                      COLORS.chart.red,
                    ];
                    return <Cell key={`cell-${index}`} fill={colors[index]} />;
                  })}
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
              {SKILL_LIFECYCLE_STAGES.map((stage, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                      {stage.stage}
                    </Typography>
                    <Typography sx={{ color: COLORS.success, fontWeight: 600, fontSize: '0.875rem' }}>
                      {stage.avgGrowth > 0 ? '+' : ''}
                      {stage.avgGrowth}%
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                    {stage.examples}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={8}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Industry Adoption vs Growth Rate
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  type="number"
                  dataKey="adoption"
                  name="Adoption %"
                  stroke={COLORS.text.secondary}
                  domain={[20, 90]}
                />
                <YAxis
                  type="number"
                  dataKey="growth"
                  name="Growth %"
                  stroke={COLORS.text.secondary}
                  domain={[80, 500]}
                />
                <ZAxis type="number" dataKey="jobs" range={[100, 1000]} name="Jobs" />
                <RechartsTooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                  formatter={(value, name) => {
                    if (name === 'Growth %') return `+${value}%`;
                    if (name === 'Adoption %') return `${value}%`;
                    return value;
                  }}
                />
                <Scatter name="Skills" data={ADOPTION_VS_GROWTH} fill={COLORS.chart.purple}>
                  {ADOPTION_VS_GROWTH.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.growth >= 300
                          ? COLORS.chart.red
                          : entry.growth >= 150
                          ? COLORS.chart.orange
                          : entry.growth >= 100
                          ? COLORS.chart.green
                          : COLORS.chart.blue
                      }
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Growth Drivers */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Key Growth Drivers
            </Typography>
            <Grid container spacing={2}>
              {GROWTH_DRIVERS.map((driver, index) => (
                <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 2.5,
                      textAlign: 'center',
                      height: '100%',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(102, 102, 255, 0.1)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1, fontSize: '0.875rem' }}>
                      {driver.driver}
                    </Typography>
                    <Box sx={{ position: 'relative', display: 'inline-flex', mb: 1 }}>
                      <Timeline sx={{ fontSize: 48, color: COLORS.primary }} />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                          {driver.impact}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={`${driver.skills} skills`}
                      size="small"
                      sx={{
                        background: GRADIENTS.success,
                        color: '#fff',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        mb: 1,
                      }}
                    />
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {driver.description}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Declining Skills */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
              <Warning sx={{ color: COLORS.warning, fontSize: 28 }} />
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Declining Skills & Legacy Technologies
              </Typography>
            </Stack>
            <Stack spacing={2.5}>
              {DECLINING_SKILLS.map((skill, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{skill.skill}</Typography>
                        <Chip
                          label={skill.status}
                          size="small"
                          sx={{
                            background:
                              skill.status === 'Obsolete' || skill.status === 'EOL'
                                ? 'rgba(239, 68, 68, 0.1)'
                                : 'rgba(245, 158, 11, 0.1)',
                            color: skill.status === 'Obsolete' || skill.status === 'EOL' ? COLORS.error : COLORS.warning,
                            fontWeight: 600,
                            fontSize: '0.7rem',
                          }}
                        />
                      </Stack>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mt: 0.5 }}>
                        Replacement: {skill.replacement}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Jan: {skill.jobsJan.toLocaleString()}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Dec: {skill.jobsDec.toLocaleString()}
                        </Typography>
                      </Box>
                      <Chip
                        label={`${skill.decline}%`}
                        size="small"
                        icon={<TrendingDown sx={{ fontSize: 12 }} />}
                        sx={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          color: COLORS.error,
                          fontWeight: 600,
                        }}
                      />
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={Math.abs(skill.decline)}
                    sx={{
                      height: 4,
                      borderRadius: RADIUS.xs,
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiLinearProgress-bar': {
                        background: GRADIENTS.error,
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

      {/* Regional Growth & Salary Correlation */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Regional Growth Patterns
            </Typography>
            <Stack spacing={2.5}>
              {REGIONAL_GROWTH_PATTERNS.map((region, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{region.region}</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip
                        label={`${region.emergingCount} emerging`}
                        size="small"
                        sx={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          color: COLORS.error,
                          fontSize: '0.7rem',
                          fontWeight: 600,
                        }}
                      />
                      <Typography sx={{ color: COLORS.success, fontWeight: 700 }}>
                        +{region.avgGrowth}%
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="row" spacing={0.5} sx={{ mb: 1 }}>
                    {region.fastestGrowing.map((skill, idx) => (
                      <Chip
                        key={idx}
                        label={skill}
                        size="small"
                        sx={{
                          background: 'rgba(102, 102, 255, 0.1)',
                          color: COLORS.primary,
                          fontSize: '0.7rem',
                        }}
                      />
                    ))}
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min((region.avgGrowth / 60) * 100, 100)}
                    sx={{
                      height: 6,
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

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Skill Growth vs Salary Growth Correlation
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  type="number"
                  dataKey="skillGrowth"
                  name="Skill Growth %"
                  stroke={COLORS.text.secondary}
                  domain={[90, 500]}
                />
                <YAxis
                  type="number"
                  dataKey="salaryGrowth"
                  name="Salary Growth %"
                  stroke={COLORS.text.secondary}
                  domain={[20, 50]}
                />
                <RechartsTooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                  formatter={(value, name) => {
                    if (name === 'Skill Growth %' || name === 'Salary Growth %') return `+${value}%`;
                    return value;
                  }}
                />
                <Scatter name="Skills" data={SALARY_GROWTH_CORRELATION} fill={COLORS.chart.green} />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Growth Forecast 2025 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
              <Rocket sx={{ color: COLORS.primary, fontSize: 28 }} />
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Growth Forecast 2025
              </Typography>
            </Stack>
            <Grid container spacing={3}>
              {GROWTH_FORECAST_2025.map((forecast, index) => (
                <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 2.5,
                      textAlign: 'center',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'rgba(102, 102, 255, 0.1)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                      {forecast.skill}
                    </Typography>
                    <Stack direction="row" justifyContent="center" spacing={1} sx={{ mb: 1 }}>
                      <Box>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>Current</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
                          {forecast.current.toLocaleString()}
                        </Typography>
                      </Box>
                      <TrendingUp sx={{ fontSize: 24, color: COLORS.success, alignSelf: 'center' }} />
                      <Box>
                        <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary }}>2025</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: COLORS.success, fontWeight: 700 }}>
                          {forecast.forecast.toLocaleString()}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip
                      label={forecast.prediction}
                      size="small"
                      sx={{
                        background: GRADIENTS.success,
                        color: '#fff',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        mb: 1,
                      }}
                    />
                    <LinearProgress
                      variant="determinate"
                      value={forecast.confidence}
                      sx={{
                        height: 4,
                        borderRadius: RADIUS.xs,
                        background: 'rgba(255, 255, 255, 0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: GRADIENTS.info,
                          borderRadius: RADIUS.xs,
                        },
                      }}
                    />
                    <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary, mt: 0.5 }}>
                      {forecast.confidence}% confidence
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Fastest Growing Skills Table */}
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
                  Category
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Growth Rate
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Job Growth
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Momentum
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Adoption
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Salary Growth
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Maturity
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {FASTEST_GROWING_SKILLS.map((skill) => (
                <TableRow
                  key={skill.rank}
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
                          background: skill.rank <= 3 ? GRADIENTS.error : GRADIENTS.primary,
                          fontSize: '0.875rem',
                          fontWeight: 700,
                        }}
                      >
                        #{skill.rank}
                      </Avatar>
                      {skill.rank <= 3 && <LocalFireDepartment sx={{ fontSize: 20, color: COLORS.error }} />}
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{skill.skill}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {skill.learningCurve} learning curve
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={skill.category}
                      size="small"
                      sx={{
                        background: 'rgba(102, 102, 255, 0.1)',
                        color: COLORS.primary,
                        borderRadius: RADIUS.xs,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: COLORS.success, fontWeight: 700, fontSize: '1.1rem' }}>
                        +{skill.growthRate}%
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min((skill.growthRate / 500) * 100, 100)}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background:
                              skill.growthRate >= 300
                                ? GRADIENTS.error
                                : skill.growthRate >= 150
                                ? GRADIENTS.warning
                                : GRADIENTS.success,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {skill.jobsJan} → {skill.jobsDec.toLocaleString()}
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        +{(skill.jobsDec - skill.jobsJan).toLocaleString()} jobs
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={skill.momentum}
                      size="small"
                      icon={
                        skill.momentum === 'Explosive' ? (
                          <Rocket sx={{ fontSize: 12 }} />
                        ) : skill.momentum === 'Hyper' ? (
                          <LocalFireDepartment sx={{ fontSize: 12 }} />
                        ) : (
                          <TrendingUp sx={{ fontSize: 12 }} />
                        )
                      }
                      sx={{
                        background:
                          skill.momentum === 'Explosive'
                            ? 'rgba(239, 68, 68, 0.1)'
                            : skill.momentum === 'Hyper'
                            ? 'rgba(245, 158, 11, 0.1)'
                            : 'rgba(16, 185, 129, 0.1)',
                        color:
                          skill.momentum === 'Explosive'
                            ? COLORS.error
                            : skill.momentum === 'Hyper'
                            ? COLORS.warning
                            : COLORS.success,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {skill.industryAdoption}%
                  </TableCell>
                  <TableCell sx={{ color: COLORS.success, fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    +{skill.salaryGrowth}%
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={skill.maturity}
                      size="small"
                      sx={{
                        background:
                          skill.maturity === 'Emerging'
                            ? 'rgba(239, 68, 68, 0.1)'
                            : skill.maturity === 'Growing'
                            ? 'rgba(245, 158, 11, 0.1)'
                            : 'rgba(59, 130, 246, 0.1)',
                        color:
                          skill.maturity === 'Emerging'
                            ? COLORS.error
                            : skill.maturity === 'Growing'
                            ? COLORS.warning
                            : COLORS.info,
                        fontSize: '0.7rem',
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

export default SkillGrowth;