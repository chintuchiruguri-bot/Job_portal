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
  TextField,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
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
  Search,
  Star,
  LocalFireDepartment,
  ShowChart,
  Code,
  Psychology,
  Speed,
  EmojiEvents,
  AttachMoney,
  Work,
  Timeline,
  Whatshot,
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
    violet: '#8b5cf6',
    fuchsia: '#d946ef',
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
    label: 'Total Tracked Skills',
    value: '2,847',
    change: '+234',
    trend: 'up',
    icon: Code,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Hot Skills (30 days)',
    value: '156',
    change: '+28.5%',
    trend: 'up',
    icon: LocalFireDepartment,
    gradient: GRADIENTS.error,
  },
  {
    label: 'Avg Salary Premium',
    value: '+$18.5k',
    change: '+12.3%',
    trend: 'up',
    icon: AttachMoney,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Skill Demand Growth',
    value: '+24.7%',
    change: 'YoY',
    trend: 'up',
    icon: ShowChart,
    gradient: GRADIENTS.warning,
  },
];

const TOP_IN_DEMAND_SKILLS = [
  {
    rank: 1,
    skill: 'Python',
    category: 'Programming Language',
    jobPostings: 8947,
    growthRate: 28.5,
    avgSalary: 125000,
    salaryPremium: 22000,
    demandScore: 98.5,
    experienceLevel: 'All Levels',
    topIndustries: ['Technology', 'Finance', 'Healthcare'],
    relatedSkills: ['Django', 'Flask', 'Data Science'],
    certifications: 12,
  },
  {
    rank: 2,
    skill: 'JavaScript',
    category: 'Programming Language',
    jobPostings: 8234,
    growthRate: 24.3,
    avgSalary: 118000,
    salaryPremium: 18000,
    demandScore: 96.8,
    experienceLevel: 'All Levels',
    topIndustries: ['Technology', 'E-commerce', 'Media'],
    relatedSkills: ['React', 'Node.js', 'TypeScript'],
    certifications: 8,
  },
  {
    rank: 3,
    skill: 'AWS',
    category: 'Cloud Platform',
    jobPostings: 7456,
    growthRate: 32.1,
    avgSalary: 132000,
    salaryPremium: 25000,
    demandScore: 95.2,
    experienceLevel: 'Mid to Senior',
    topIndustries: ['Technology', 'Finance', 'Consulting'],
    relatedSkills: ['EC2', 'S3', 'Lambda'],
    certifications: 15,
  },
  {
    rank: 4,
    skill: 'React',
    category: 'Frontend Framework',
    jobPostings: 6789,
    growthRate: 26.8,
    avgSalary: 122000,
    salaryPremium: 20000,
    demandScore: 94.1,
    experienceLevel: 'Junior to Senior',
    topIndustries: ['Technology', 'E-commerce', 'SaaS'],
    relatedSkills: ['Redux', 'Next.js', 'JavaScript'],
    certifications: 6,
  },
  {
    rank: 5,
    skill: 'Machine Learning',
    category: 'AI/ML',
    jobPostings: 6234,
    growthRate: 38.7,
    avgSalary: 145000,
    salaryPremium: 35000,
    demandScore: 93.5,
    experienceLevel: 'Mid to Senior',
    topIndustries: ['Technology', 'Finance', 'Healthcare'],
    relatedSkills: ['TensorFlow', 'PyTorch', 'Python'],
    certifications: 18,
  },
  {
    rank: 6,
    skill: 'Docker',
    category: 'DevOps Tool',
    jobPostings: 5678,
    growthRate: 29.4,
    avgSalary: 128000,
    salaryPremium: 23000,
    demandScore: 92.3,
    experienceLevel: 'Mid to Senior',
    topIndustries: ['Technology', 'Cloud Services', 'DevOps'],
    relatedSkills: ['Kubernetes', 'CI/CD', 'Linux'],
    certifications: 10,
  },
  {
    rank: 7,
    skill: 'SQL',
    category: 'Database',
    jobPostings: 5456,
    growthRate: 18.2,
    avgSalary: 108000,
    salaryPremium: 15000,
    demandScore: 91.7,
    experienceLevel: 'All Levels',
    topIndustries: ['Technology', 'Finance', 'Healthcare'],
    relatedSkills: ['PostgreSQL', 'MySQL', 'Data Analysis'],
    certifications: 7,
  },
  {
    rank: 8,
    skill: 'Kubernetes',
    category: 'Container Orchestration',
    jobPostings: 4923,
    growthRate: 35.6,
    avgSalary: 138000,
    salaryPremium: 28000,
    demandScore: 90.8,
    experienceLevel: 'Senior',
    topIndustries: ['Technology', 'Cloud Services', 'Enterprise'],
    relatedSkills: ['Docker', 'Helm', 'Microservices'],
    certifications: 12,
  },
  {
    rank: 9,
    skill: 'Node.js',
    category: 'Backend Framework',
    jobPostings: 4567,
    growthRate: 22.9,
    avgSalary: 120000,
    salaryPremium: 19000,
    demandScore: 89.5,
    experienceLevel: 'Junior to Senior',
    topIndustries: ['Technology', 'Startups', 'SaaS'],
    relatedSkills: ['Express.js', 'MongoDB', 'REST APIs'],
    certifications: 5,
  },
  {
    rank: 10,
    skill: 'Data Analysis',
    category: 'Analytics',
    jobPostings: 4234,
    growthRate: 25.3,
    avgSalary: 112000,
    salaryPremium: 17000,
    demandScore: 88.9,
    experienceLevel: 'All Levels',
    topIndustries: ['Finance', 'Healthcare', 'E-commerce'],
    relatedSkills: ['Excel', 'Python', 'Tableau'],
    certifications: 9,
  },
  {
    rank: 11,
    skill: 'TypeScript',
    category: 'Programming Language',
    jobPostings: 3987,
    growthRate: 31.4,
    avgSalary: 126000,
    salaryPremium: 21000,
    demandScore: 87.6,
    experienceLevel: 'Mid to Senior',
    topIndustries: ['Technology', 'SaaS', 'Enterprise'],
    relatedSkills: ['JavaScript', 'React', 'Angular'],
    certifications: 4,
  },
  {
    rank: 12,
    skill: 'Azure',
    category: 'Cloud Platform',
    jobPostings: 3756,
    growthRate: 27.8,
    avgSalary: 130000,
    salaryPremium: 24000,
    demandScore: 86.4,
    experienceLevel: 'Mid to Senior',
    topIndustries: ['Enterprise', 'Technology', 'Consulting'],
    relatedSkills: ['DevOps', 'Cloud Architecture', 'C#'],
    certifications: 14,
  },
  {
    rank: 13,
    skill: 'Agile/Scrum',
    category: 'Methodology',
    jobPostings: 3523,
    growthRate: 15.7,
    avgSalary: 105000,
    salaryPremium: 12000,
    demandScore: 85.2,
    experienceLevel: 'All Levels',
    topIndustries: ['Technology', 'Consulting', 'Finance'],
    relatedSkills: ['Project Management', 'Jira', 'Kanban'],
    certifications: 11,
  },
  {
    rank: 14,
    skill: 'Angular',
    category: 'Frontend Framework',
    jobPostings: 3298,
    growthRate: 19.3,
    avgSalary: 118000,
    salaryPremium: 18000,
    demandScore: 84.1,
    experienceLevel: 'Mid to Senior',
    topIndustries: ['Enterprise', 'Technology', 'Finance'],
    relatedSkills: ['TypeScript', 'RxJS', 'NgRx'],
    certifications: 5,
  },
  {
    rank: 15,
    skill: 'Git',
    category: 'Version Control',
    jobPostings: 3145,
    growthRate: 12.4,
    avgSalary: 102000,
    salaryPremium: 10000,
    demandScore: 83.5,
    experienceLevel: 'All Levels',
    topIndustries: ['Technology', 'All Industries', 'Startups'],
    relatedSkills: ['GitHub', 'GitLab', 'CI/CD'],
    certifications: 3,
  },
];

const SKILL_DEMAND_TRENDS = [
  { month: 'Jan', python: 6234, javascript: 5789, aws: 4923, react: 4567, ml: 3456 },
  { month: 'Feb', python: 6567, javascript: 6012, aws: 5234, react: 4789, ml: 3678 },
  { month: 'Mar', python: 6789, javascript: 6234, aws: 5456, react: 4923, ml: 3890 },
  { month: 'Apr', python: 7012, javascript: 6456, aws: 5678, react: 5123, ml: 4123 },
  { month: 'May', python: 7234, javascript: 6678, aws: 5890, react: 5345, ml: 4345 },
  { month: 'Jun', python: 7456, javascript: 6890, aws: 6123, react: 5567, ml: 4567 },
  { month: 'Jul', python: 7678, javascript: 7123, aws: 6345, react: 5789, ml: 4789 },
  { month: 'Aug', python: 7890, javascript: 7345, aws: 6567, react: 6012, ml: 5012 },
  { month: 'Sep', python: 8123, javascript: 7567, aws: 6789, react: 6234, ml: 5234 },
  { month: 'Oct', python: 8345, javascript: 7789, aws: 7012, react: 6456, ml: 5456 },
  { month: 'Nov', python: 8567, javascript: 8012, aws: 7234, react: 6678, ml: 5678 },
  { month: 'Dec', python: 8947, javascript: 8234, aws: 7456, react: 6789, ml: 6234 },
];

const SKILL_CATEGORY_DISTRIBUTION = [
  { name: 'Programming Languages', value: 34.5, jobs: 28456, color: COLORS.chart.blue },
  { name: 'Cloud & DevOps', value: 22.3, jobs: 18234, color: COLORS.chart.purple },
  { name: 'Frontend Frameworks', value: 16.8, jobs: 13789, color: COLORS.chart.green },
  { name: 'Data & Analytics', value: 12.4, jobs: 10234, color: COLORS.chart.orange },
  { name: 'Backend Technologies', value: 8.7, jobs: 7123, color: COLORS.chart.cyan },
  { name: 'AI/ML', value: 5.3, jobs: 4345, color: COLORS.chart.pink },
];

const SALARY_CORRELATION = [
  { skill: 'Machine Learning', salary: 145, demand: 93.5, growth: 38.7 },
  { skill: 'Kubernetes', salary: 138, demand: 90.8, growth: 35.6 },
  { skill: 'AWS', salary: 132, demand: 95.2, growth: 32.1 },
  { skill: 'Azure', salary: 130, demand: 86.4, growth: 27.8 },
  { skill: 'Docker', salary: 128, demand: 92.3, growth: 29.4 },
  { skill: 'TypeScript', salary: 126, demand: 87.6, growth: 31.4 },
  { skill: 'Python', salary: 125, demand: 98.5, growth: 28.5 },
  { skill: 'React', salary: 122, demand: 94.1, growth: 26.8 },
  { skill: 'Node.js', salary: 120, demand: 89.5, growth: 22.9 },
  { skill: 'JavaScript', salary: 118, demand: 96.8, growth: 24.3 },
];

const EMERGING_SKILLS = [
  { skill: 'LangChain', growth: 487.5, jobs: 234, category: 'AI/ML', trendIndicator: 'Explosive' },
  { skill: 'Rust', growth: 156.3, jobs: 678, category: 'Programming', trendIndicator: 'Hot' },
  { skill: 'Next.js', growth: 142.7, jobs: 1234, category: 'Frontend', trendIndicator: 'Hot' },
  { skill: 'Terraform', growth: 128.4, jobs: 2156, category: 'DevOps', trendIndicator: 'Rising' },
  { skill: 'GraphQL', growth: 115.6, jobs: 1567, category: 'API', trendIndicator: 'Rising' },
  { skill: 'Tailwind CSS', growth: 98.3, jobs: 1890, category: 'Frontend', trendIndicator: 'Rising' },
];

const SKILL_COMBINATIONS = [
  {
    combo: 'Python + Machine Learning + AWS',
    jobs: 3456,
    avgSalary: 165000,
    premium: 45000,
    demand: 96.5,
  },
  {
    combo: 'React + TypeScript + Node.js',
    jobs: 2890,
    avgSalary: 142000,
    premium: 35000,
    demand: 94.2,
  },
  {
    combo: 'AWS + Kubernetes + Docker',
    jobs: 2567,
    avgSalary: 158000,
    premium: 42000,
    demand: 95.8,
  },
  {
    combo: 'Java + Spring Boot + Microservices',
    jobs: 2234,
    avgSalary: 138000,
    premium: 32000,
    demand: 91.3,
  },
  {
    combo: 'Data Analysis + SQL + Python',
    jobs: 1987,
    avgSalary: 128000,
    premium: 28000,
    demand: 89.7,
  },
];

const EXPERIENCE_LEVEL_DEMAND = [
  { level: 'Entry Level', python: 2134, javascript: 2456, react: 1890, sql: 1678 },
  { level: 'Junior', python: 2456, javascript: 2678, react: 2123, sql: 1890 },
  { level: 'Mid-Level', python: 2789, javascript: 2345, react: 2456, sql: 1456 },
  { level: 'Senior', python: 1234, javascript: 945, react: 678, sql: 523 },
  { level: 'Lead', python: 334, javascript: 256, react: 189, sql: 156 },
];

const REGIONAL_SKILL_DEMAND = [
  {
    region: 'North America',
    topSkills: ['Python', 'JavaScript', 'AWS', 'React', 'SQL'],
    totalJobs: 45678,
    growth: 24.5,
  },
  {
    region: 'Europe',
    topSkills: ['JavaScript', 'Python', 'AWS', 'Angular', 'Docker'],
    totalJobs: 23456,
    growth: 28.7,
  },
  {
    region: 'Asia Pacific',
    topSkills: ['Python', 'JavaScript', 'Java', 'React', 'Node.js'],
    totalJobs: 34567,
    growth: 32.3,
  },
  {
    region: 'Latin America',
    topSkills: ['JavaScript', 'React', 'Python', 'Node.js', 'AWS'],
    totalJobs: 8923,
    growth: 35.6,
  },
];

const CERTIFICATION_IMPACT = [
  { cert: 'AWS Certified Solutions Architect', salaryBoost: 28000, jobs: 5678, roi: 1247 },
  { cert: 'Google Cloud Professional', salaryBoost: 25000, jobs: 3456, roi: 1156 },
  { cert: 'Certified Kubernetes Administrator', salaryBoost: 32000, jobs: 2890, roi: 1389 },
  { cert: 'Microsoft Azure Administrator', salaryBoost: 26000, jobs: 4123, roi: 1203 },
  { cert: 'Professional Scrum Master', salaryBoost: 18000, jobs: 3234, roi: 945 },
];

const SKILL_VELOCITY_INDEX = [
  { skill: 'Python', velocity: 92, momentum: 'Strong', forecast: 'Sustained Growth' },
  { skill: 'JavaScript', velocity: 88, momentum: 'Strong', forecast: 'Sustained Growth' },
  { skill: 'AWS', velocity: 94, momentum: 'Very Strong', forecast: 'Accelerating' },
  { skill: 'React', velocity: 85, momentum: 'Strong', forecast: 'Sustained Growth' },
  { skill: 'Machine Learning', velocity: 96, momentum: 'Very Strong', forecast: 'Accelerating' },
  { skill: 'Kubernetes', velocity: 91, momentum: 'Very Strong', forecast: 'Accelerating' },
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

const InDemandSkills = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const handleExport = () => {
    console.log('Exporting in-demand skills data...');
  };

  const handleRefresh = () => {
    console.log('Refreshing data...');
  };

  const filteredSkills = TOP_IN_DEMAND_SKILLS.filter((skill) => {
    const matchesSearch = skill.skill.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || skill.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            🔥 In-Demand Skills
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Real-time analysis of most sought-after skills in the job market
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
            <ToggleButton value="30d">30D</ToggleButton>
            <ToggleButton value="6m">6M</ToggleButton>
            <ToggleButton value="12m">12M</ToggleButton>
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

      {/* Skill Demand Trends Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Top 5 Skills - Demand Trends (12 Months)
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={SKILL_DEMAND_TRENDS}>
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
                  dataKey="python"
                  stroke={COLORS.chart.blue}
                  strokeWidth={3}
                  name="Python"
                  dot={{ fill: COLORS.chart.blue, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="javascript"
                  stroke={COLORS.chart.green}
                  strokeWidth={3}
                  name="JavaScript"
                  dot={{ fill: COLORS.chart.green, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="aws"
                  stroke={COLORS.chart.orange}
                  strokeWidth={3}
                  name="AWS"
                  dot={{ fill: COLORS.chart.orange, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="react"
                  stroke={COLORS.chart.purple}
                  strokeWidth={3}
                  name="React"
                  dot={{ fill: COLORS.chart.purple, r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="ml"
                  stroke={COLORS.chart.pink}
                  strokeWidth={3}
                  name="Machine Learning"
                  dot={{ fill: COLORS.chart.pink, r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Category Distribution & Salary Correlation */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Skill Category Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={SKILL_CATEGORY_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {SKILL_CATEGORY_DISTRIBUTION.map((entry, index) => (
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
              {SKILL_CATEGORY_DISTRIBUTION.map((cat, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: cat.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {cat.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                    {cat.jobs.toLocaleString()} jobs
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Salary vs Demand Correlation
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  type="number"
                  dataKey="demand"
                  name="Demand Score"
                  stroke={COLORS.text.secondary}
                  domain={[80, 100]}
                />
                <YAxis
                  type="number"
                  dataKey="salary"
                  name="Avg Salary (K)"
                  stroke={COLORS.text.secondary}
                  domain={[110, 150]}
                />
                <ZAxis type="number" dataKey="growth" range={[100, 1000]} name="Growth %" />
                <RechartsTooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                  formatter={(value, name) => {
                    if (name === 'Avg Salary (K)') return `$${value}k`;
                    if (name === 'Growth %') return `+${value}%`;
                    return value;
                  }}
                />
                <Scatter name="Skills" data={SALARY_CORRELATION} fill={COLORS.chart.purple}>
                  {SALARY_CORRELATION.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.salary >= 140
                          ? COLORS.chart.pink
                          : entry.salary >= 125
                          ? COLORS.chart.purple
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

      {/* Emerging Skills */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
              <Whatshot sx={{ color: COLORS.error, fontSize: 28 }} />
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                Emerging & Hot Skills
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              {EMERGING_SKILLS.map((skill, index) => (
                <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
                  <Card
                    sx={{
                      background:
                        skill.trendIndicator === 'Explosive'
                          ? 'rgba(239, 68, 68, 0.1)'
                          : skill.trendIndicator === 'Hot'
                          ? 'rgba(245, 158, 11, 0.1)'
                          : 'rgba(102, 102, 255, 0.1)',
                      border: `1px solid ${
                        skill.trendIndicator === 'Explosive'
                          ? COLORS.error
                          : skill.trendIndicator === 'Hot'
                          ? COLORS.warning
                          : COLORS.primary
                      }40`,
                      borderRadius: RADIUS.sm,
                      p: 2,
                      textAlign: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: `0 8px 24px ${
                          skill.trendIndicator === 'Explosive'
                            ? COLORS.error
                            : skill.trendIndicator === 'Hot'
                            ? COLORS.warning
                            : COLORS.primary
                        }40`,
                      },
                    }}
                  >
                    {skill.trendIndicator === 'Explosive' && (
                      <LocalFireDepartment
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          fontSize: 20,
                          color: COLORS.error,
                        }}
                      />
                    )}
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                      {skill.skill}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1 }}>
                      {skill.category}
                    </Typography>
                    <Chip
                      label={skill.trendIndicator}
                      size="small"
                      sx={{
                        background:
                          skill.trendIndicator === 'Explosive'
                            ? GRADIENTS.error
                            : skill.trendIndicator === 'Hot'
                            ? GRADIENTS.warning
                            : GRADIENTS.info,
                        color: '#fff',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        mb: 1,
                      }}
                    />
                    <Typography variant="h5" sx={{ color: COLORS.success, fontWeight: 700 }}>
                      +{skill.growth}%
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {skill.jobs} jobs
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Skill Combinations & Experience Level */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              High-Value Skill Combinations
            </Typography>
            <Stack spacing={2.5}>
              {SKILL_COMBINATIONS.map((combo, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>{combo.combo}</Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {combo.jobs.toLocaleString()} job postings
                      </Typography>
                    </Box>
                    <Stack spacing={1} alignItems="flex-end">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <AttachMoney sx={{ fontSize: 16, color: COLORS.success }} />
                        <Typography sx={{ color: COLORS.success, fontWeight: 700 }}>
                          ${(combo.avgSalary / 1000).toFixed(0)}k
                        </Typography>
                        <Chip
                          label={`+$${(combo.premium / 1000).toFixed(0)}k`}
                          size="small"
                          sx={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: COLORS.success,
                            fontSize: '0.7rem',
                            fontWeight: 600,
                          }}
                        />
                      </Stack>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={combo.demand}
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

        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Demand by Experience Level
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={EXPERIENCE_LEVEL_DEMAND}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="level" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Bar dataKey="python" stackId="a" fill={COLORS.chart.blue} name="Python" />
                <Bar dataKey="javascript" stackId="a" fill={COLORS.chart.green} name="JavaScript" />
                <Bar dataKey="react" stackId="a" fill={COLORS.chart.purple} name="React" />
                <Bar dataKey="sql" stackId="a" fill={COLORS.chart.orange} name="SQL" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Regional Demand & Certification Impact */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Regional Skill Demand
            </Typography>
            <Stack spacing={2.5}>
              {REGIONAL_SKILL_DEMAND.map((region, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{region.region}</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography sx={{ color: COLORS.text.secondary }}>
                        {region.totalJobs.toLocaleString()}
                      </Typography>
                      <Chip
                        label={`+${region.growth}%`}
                        size="small"
                        icon={<TrendingUp sx={{ fontSize: 10 }} />}
                        sx={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: COLORS.success,
                          fontSize: '0.7rem',
                          fontWeight: 600,
                        }}
                      />
                    </Stack>
                  </Stack>
                  <Stack direction="row" spacing={0.5} sx={{ mb: 1 }}>
                    {region.topSkills.map((skill, idx) => (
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
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Certification Impact on Salary
            </Typography>
            <Stack spacing={2}>
              {CERTIFICATION_IMPACT.map((cert, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                        {cert.cert}
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {cert.jobs.toLocaleString()} jobs
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography sx={{ color: COLORS.success, fontWeight: 700 }}>
                        +${(cert.salaryBoost / 1000).toFixed(0)}k
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        {cert.roi}% ROI
                      </Typography>
                    </Box>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min((cert.salaryBoost / 32000) * 100, 100)}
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

      {/* Skill Velocity Index */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Skill Velocity Index & Market Forecast
            </Typography>
            <Grid container spacing={2}>
              {SKILL_VELOCITY_INDEX.map((skill, index) => (
                <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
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
                      {skill.skill}
                    </Typography>
                    <Box sx={{ position: 'relative', display: 'inline-flex', mb: 1 }}>
                      <Speed sx={{ fontSize: 48, color: COLORS.primary }} />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                          {skill.velocity}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={skill.momentum}
                      size="small"
                      sx={{
                        background:
                          skill.momentum === 'Very Strong' ? GRADIENTS.success : GRADIENTS.primary,
                        color: '#fff',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        mb: 1,
                      }}
                    />
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {skill.forecast}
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
              placeholder="Search skills..."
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
                <MenuItem value="Programming Language">Programming Language</MenuItem>
                <MenuItem value="Cloud Platform">Cloud Platform</MenuItem>
                <MenuItem value="Frontend Framework">Frontend Framework</MenuItem>
                <MenuItem value="AI/ML">AI/ML</MenuItem>
                <MenuItem value="DevOps Tool">DevOps Tool</MenuItem>
                <MenuItem value="Database">Database</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Top In-Demand Skills Table */}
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
                  Job Postings
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Growth Rate
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Salary
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Demand Score
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Related Skills
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredSkills.map((skill) => (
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
                          background: skill.rank <= 3 ? GRADIENTS.warning : GRADIENTS.primary,
                          fontSize: '0.875rem',
                          fontWeight: 700,
                        }}
                      >
                        #{skill.rank}
                      </Avatar>
                      {skill.rank <= 3 && <EmojiEvents sx={{ fontSize: 20, color: COLORS.warning }} />}
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{skill.skill}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {skill.experienceLevel}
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
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {skill.jobPostings.toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={`+${skill.growthRate}%`}
                      size="small"
                      icon={<TrendingUp sx={{ fontSize: 12 }} />}
                      sx={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: COLORS.success,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                        ${(skill.avgSalary / 1000).toFixed(0)}k
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        +${(skill.salaryPremium / 1000).toFixed(0)}k premium
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {skill.demandScore}
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={skill.demandScore}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background:
                              skill.demandScore >= 95
                                ? GRADIENTS.success
                                : skill.demandScore >= 90
                                ? GRADIENTS.info
                                : GRADIENTS.warning,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {skill.relatedSkills.slice(0, 3).map((related, idx) => (
                        <Chip
                          key={idx}
                          label={related}
                          size="small"
                          sx={{
                            background: 'rgba(102, 102, 255, 0.05)',
                            color: COLORS.text.secondary,
                            fontSize: '0.7rem',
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

export default InDemandSkills;