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
  FormControl,
  Select,
  MenuItem,
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  TrendingUp,
  TrendingDown,
  Business,
  Computer,
  LocalHospital,
  AccountBalance,
  ShoppingCart,
  School,
  Factory,
  Psychology,
  Cloud,
  Security,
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
    label: 'Industries Tracked',
    value: '24',
    change: '+3',
    trend: 'up',
    icon: Business,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Fastest Growing',
    value: 'AI/Tech',
    change: '+45.7%',
    trend: 'up',
    icon: Psychology,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Cross-Industry Skills',
    value: '187',
    change: '+28',
    trend: 'up',
    icon: Computer,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Industry Convergence',
    value: '68.3%',
    change: '+12.4pp',
    trend: 'up',
    icon: TrendingUp,
    gradient: GRADIENTS.warning,
  },
];

const INDUSTRY_OVERVIEW = [
  {
    industry: 'Technology',
    icon: '💻',
    totalJobs: 45678,
    growth: 45.7,
    avgSalary: 135000,
    topSkills: ['Python', 'JavaScript', 'AWS', 'React', 'Docker'],
    emergingSkills: ['LangChain', 'Rust', 'WebAssembly'],
    skillDemand: 98.5,
    hiringVelocity: 92.3,
    competitionLevel: 'Very High',
  },
  {
    industry: 'Finance & Banking',
    icon: '🏦',
    totalJobs: 28934,
    growth: 32.4,
    avgSalary: 125000,
    topSkills: ['Python', 'SQL', 'Java', 'Tableau', 'R'],
    emergingSkills: ['Blockchain', 'ML', 'Risk Analytics'],
    skillDemand: 91.2,
    hiringVelocity: 85.7,
    competitionLevel: 'High',
  },
  {
    industry: 'Healthcare',
    icon: '🏥',
    totalJobs: 23567,
    growth: 38.9,
    avgSalary: 118000,
    topSkills: ['Python', 'SQL', 'Tableau', 'R', 'FHIR'],
    emergingSkills: ['AI Diagnostics', 'Telemedicine', 'HIPAA Compliance'],
    skillDemand: 87.6,
    hiringVelocity: 88.4,
    competitionLevel: 'High',
  },
  {
    industry: 'E-commerce & Retail',
    icon: '🛒',
    totalJobs: 19845,
    growth: 28.7,
    avgSalary: 108000,
    topSkills: ['JavaScript', 'React', 'Node.js', 'AWS', 'SQL'],
    emergingSkills: ['AR/VR', 'Personalization AI', 'Edge Computing'],
    skillDemand: 83.4,
    hiringVelocity: 79.8,
    competitionLevel: 'Medium',
  },
  {
    industry: 'Manufacturing',
    icon: '🏭',
    totalJobs: 15623,
    growth: 24.3,
    avgSalary: 95000,
    topSkills: ['Python', 'IoT', 'PLC', 'SCADA', 'SQL'],
    emergingSkills: ['Digital Twin', 'IIoT', 'Predictive Maintenance'],
    skillDemand: 76.8,
    hiringVelocity: 72.4,
    competitionLevel: 'Medium',
  },
  {
    industry: 'Education & EdTech',
    icon: '📚',
    totalJobs: 12456,
    growth: 35.6,
    avgSalary: 92000,
    topSkills: ['JavaScript', 'React', 'Python', 'LMS', 'Mobile Dev'],
    emergingSkills: ['AI Tutoring', 'Gamification', 'VR Learning'],
    skillDemand: 81.2,
    hiringVelocity: 84.3,
    competitionLevel: 'Medium',
  },
];

const INDUSTRY_SKILL_HEATMAP = [
  {
    industry: 'Technology',
    python: 95,
    javascript: 92,
    cloud: 94,
    ai_ml: 88,
    devops: 86,
    mobile: 78,
  },
  {
    industry: 'Finance',
    python: 88,
    javascript: 72,
    cloud: 81,
    ai_ml: 84,
    devops: 68,
    mobile: 45,
  },
  {
    industry: 'Healthcare',
    python: 82,
    javascript: 65,
    cloud: 76,
    ai_ml: 79,
    devops: 58,
    mobile: 71,
  },
  {
    industry: 'E-commerce',
    python: 75,
    javascript: 95,
    cloud: 89,
    ai_ml: 72,
    devops: 83,
    mobile: 88,
  },
  {
    industry: 'Manufacturing',
    python: 78,
    javascript: 58,
    cloud: 62,
    ai_ml: 68,
    devops: 54,
    mobile: 52,
  },
  {
    industry: 'Education',
    python: 71,
    javascript: 89,
    cloud: 74,
    ai_ml: 65,
    devops: 61,
    mobile: 82,
  },
];

const INDUSTRY_GROWTH_TRENDS = [
  { month: 'Jan', tech: 38234, finance: 24567, healthcare: 19234, retail: 16789, manufacturing: 13456, education: 10234 },
  { month: 'Feb', tech: 39567, finance: 25234, healthcare: 19876, retail: 17123, manufacturing: 13789, education: 10567 },
  { month: 'Mar', tech: 40923, finance: 25912, healthcare: 20456, retail: 17534, manufacturing: 14123, education: 10912 },
  { month: 'Apr', tech: 42234, finance: 26589, healthcare: 21045, retail: 17923, manufacturing: 14456, education: 11234 },
  { month: 'May', tech: 43567, finance: 27234, healthcare: 21678, retail: 18345, manufacturing: 14789, education: 11589 },
  { month: 'Jun', tech: 44912, finance: 27912, healthcare: 22312, retail: 18789, manufacturing: 15123, education: 11945 },
  { month: 'Jul', tech: 46234, finance: 28567, healthcare: 22956, retail: 19234, manufacturing: 15456, education: 12312 },
  { month: 'Aug', tech: 47589, finance: 29234, healthcare: 23589, retail: 19678, manufacturing: 15789, education: 12678 },
  { month: 'Sep', tech: 48923, finance: 29912, healthcare: 24234, retail: 20123, manufacturing: 16123, education: 13045 },
  { month: 'Oct', tech: 50234, finance: 30567, healthcare: 24912, retail: 20567, manufacturing: 16456, education: 13412 },
  { month: 'Nov', tech: 51567, finance: 31234, healthcare: 25589, retail: 21012, manufacturing: 16789, education: 13789 },
  { month: 'Dec', tech: 52912, finance: 31912, healthcare: 26234, retail: 21456, manufacturing: 17123, education: 14156 },
];

const CROSS_INDUSTRY_SKILLS = [
  {
    skill: 'Python',
    industries: ['Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Education', 'Research'],
    adoptionRate: 94.5,
    versatility: 98,
    avgSalary: 125000,
  },
  {
    skill: 'Cloud Computing (AWS/Azure/GCP)',
    industries: ['Technology', 'Finance', 'Healthcare', 'E-commerce', 'Media', 'Gaming'],
    adoptionRate: 88.7,
    versatility: 92,
    avgSalary: 132000,
  },
  {
    skill: 'Data Analysis',
    industries: ['Finance', 'Healthcare', 'Retail', 'Manufacturing', 'Marketing', 'Sports'],
    adoptionRate: 86.3,
    versatility: 95,
    avgSalary: 112000,
  },
  {
    skill: 'JavaScript',
    industries: ['Technology', 'E-commerce', 'Education', 'Media', 'Entertainment', 'Marketing'],
    adoptionRate: 91.2,
    versatility: 89,
    avgSalary: 118000,
  },
  {
    skill: 'SQL',
    industries: ['Finance', 'Healthcare', 'Retail', 'Technology', 'Manufacturing', 'Logistics'],
    adoptionRate: 89.4,
    versatility: 97,
    avgSalary: 108000,
  },
  {
    skill: 'Machine Learning',
    industries: ['Technology', 'Finance', 'Healthcare', 'Retail', 'Automotive', 'Security'],
    adoptionRate: 76.8,
    versatility: 85,
    avgSalary: 145000,
  },
];

const INDUSTRY_SALARY_COMPARISON = [
  { industry: 'Technology', entry: 85000, mid: 125000, senior: 175000, lead: 225000 },
  { industry: 'Finance', entry: 78000, mid: 118000, senior: 168000, lead: 215000 },
  { industry: 'Healthcare', entry: 72000, mid: 112000, senior: 158000, lead: 195000 },
  { industry: 'E-commerce', entry: 68000, mid: 108000, senior: 152000, lead: 185000 },
  { industry: 'Manufacturing', entry: 62000, mid: 95000, senior: 138000, lead: 165000 },
  { industry: 'Education', entry: 58000, mid: 92000, senior: 132000, lead: 158000 },
];

const EMERGING_TECH_BY_INDUSTRY = [
  {
    industry: 'Technology',
    technologies: [
      { tech: 'LangChain', adoption: 28.5, growth: 487 },
      { tech: 'Rust', adoption: 42.1, growth: 156 },
      { tech: 'WebAssembly', adoption: 31.7, growth: 142 },
      { tech: 'Edge AI', adoption: 24.3, growth: 198 },
    ],
  },
  {
    industry: 'Finance',
    technologies: [
      { tech: 'Blockchain', adoption: 45.8, growth: 128 },
      { tech: 'Quantum Computing', adoption: 12.4, growth: 234 },
      { tech: 'AI Risk Models', adoption: 67.3, growth: 89 },
      { tech: 'Real-time Analytics', adoption: 72.1, growth: 76 },
    ],
  },
  {
    industry: 'Healthcare',
    technologies: [
      { tech: 'AI Diagnostics', adoption: 38.9, growth: 167 },
      { tech: 'Telemedicine', adoption: 82.4, growth: 94 },
      { tech: 'FHIR Integration', adoption: 56.7, growth: 112 },
      { tech: 'Medical IoT', adoption: 41.2, growth: 145 },
    ],
  },
  {
    industry: 'E-commerce',
    technologies: [
      { tech: 'AR/VR Shopping', adoption: 34.6, growth: 178 },
      { tech: 'Personalization AI', adoption: 68.9, growth: 102 },
      { tech: 'Voice Commerce', adoption: 28.7, growth: 134 },
      { tech: 'Edge Computing', adoption: 45.3, growth: 121 },
    ],
  },
];

const SKILL_MIGRATION_PATTERNS = [
  { from: 'Finance', to: 'Technology', skills: ['Python', 'ML', 'Cloud'], count: 2345, avgSalaryIncrease: 28000 },
  { from: 'Manufacturing', to: 'Technology', skills: ['IoT', 'Data Analysis', 'Cloud'], count: 1678, avgSalaryIncrease: 35000 },
  { from: 'Retail', to: 'E-commerce', skills: ['JavaScript', 'React', 'Node.js'], count: 1234, avgSalaryIncrease: 22000 },
  { from: 'Healthcare', to: 'HealthTech', skills: ['Python', 'FHIR', 'ML'], count: 987, avgSalaryIncrease: 31000 },
  { from: 'Education', to: 'EdTech', skills: ['JavaScript', 'React', 'Mobile'], count: 756, avgSalaryIncrease: 25000 },
];

const INDUSTRY_DIGITAL_MATURITY = [
  { industry: 'Technology', cloudAdoption: 98, aiAdoption: 92, automationLevel: 88, digitalTransformation: 95 },
  { industry: 'Finance', cloudAdoption: 87, aiAdoption: 84, automationLevel: 79, digitalTransformation: 86 },
  { industry: 'E-commerce', cloudAdoption: 92, aiAdoption: 76, automationLevel: 82, digitalTransformation: 84 },
  { industry: 'Healthcare', cloudAdoption: 74, aiAdoption: 68, automationLevel: 62, digitalTransformation: 71 },
  { industry: 'Manufacturing', cloudAdoption: 65, aiAdoption: 58, automationLevel: 71, digitalTransformation: 64 },
  { industry: 'Education', cloudAdoption: 78, aiAdoption: 54, automationLevel: 48, digitalTransformation: 63 },
];

const INDUSTRY_SPECIFIC_CERTIFICATIONS = [
  {
    industry: 'Technology',
    certifications: [
      { cert: 'AWS Certified Solutions Architect', demand: 8934, salaryBoost: 28000 },
      { cert: 'Google Cloud Professional', demand: 6234, salaryBoost: 25000 },
      { cert: 'Certified Kubernetes Administrator', demand: 5678, salaryBoost: 32000 },
    ],
  },
  {
    industry: 'Finance',
    certifications: [
      { cert: 'FRM (Financial Risk Manager)', demand: 4567, salaryBoost: 35000 },
      { cert: 'CFA (Chartered Financial Analyst)', demand: 5234, salaryBoost: 42000 },
      { cert: 'Certified Blockchain Expert', demand: 2345, salaryBoost: 38000 },
    ],
  },
  {
    industry: 'Healthcare',
    certifications: [
      { cert: 'EPIC Certified', demand: 3456, salaryBoost: 22000 },
      { cert: 'FHIR Certification', demand: 2789, salaryBoost: 28000 },
      { cert: 'Healthcare IT Certification', demand: 3123, salaryBoost: 25000 },
    ],
  },
];

const INDUSTRY_JOB_DISTRIBUTION = [
  { name: 'Technology', value: 32.8, jobs: 45678, color: COLORS.chart.blue },
  { name: 'Finance', value: 20.7, jobs: 28934, color: COLORS.chart.green },
  { name: 'Healthcare', value: 16.9, jobs: 23567, color: COLORS.chart.purple },
  { name: 'E-commerce', value: 14.2, jobs: 19845, color: COLORS.chart.orange },
  { name: 'Manufacturing', value: 11.2, jobs: 15623, color: COLORS.chart.cyan },
  { name: 'Education', value: 4.2, jobs: 12456, color: COLORS.chart.pink },
];

const REGIONAL_INDUSTRY_FOCUS = [
  {
    region: 'Silicon Valley',
    primaryIndustries: ['Technology', 'AI/ML', 'SaaS'],
    topSkills: ['Python', 'React', 'AWS'],
    avgSalary: 165000,
  },
  {
    region: 'New York',
    primaryIndustries: ['Finance', 'FinTech', 'Media'],
    topSkills: ['Java', 'Python', 'SQL'],
    avgSalary: 148000,
  },
  {
    region: 'Boston',
    primaryIndustries: ['Healthcare', 'BioTech', 'Education'],
    topSkills: ['Python', 'R', 'FHIR'],
    avgSalary: 138000,
  },
  {
    region: 'Seattle',
    primaryIndustries: ['Technology', 'Cloud', 'E-commerce'],
    topSkills: ['AWS', 'Java', 'React'],
    avgSalary: 155000,
  },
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

const IndustryTrends = () => {
  const [timeRange, setTimeRange] = useState('12m');
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  const handleExport = () => {
    console.log('Exporting industry trends data...');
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
            🏢 Industry Trends
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Analyze skill demand patterns, technology adoption, and trends across industries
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

      {/* Industry Growth Trends */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Industry Growth Trends - Job Postings (12 Months)
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={INDUSTRY_GROWTH_TRENDS}>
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
                  dataKey="tech"
                  stackId="1"
                  stroke={COLORS.chart.blue}
                  fill={COLORS.chart.blue}
                  fillOpacity={0.6}
                  name="Technology"
                />
                <Area
                  type="monotone"
                  dataKey="finance"
                  stackId="1"
                  stroke={COLORS.chart.green}
                  fill={COLORS.chart.green}
                  fillOpacity={0.6}
                  name="Finance"
                />
                <Area
                  type="monotone"
                  dataKey="healthcare"
                  stackId="1"
                  stroke={COLORS.chart.purple}
                  fill={COLORS.chart.purple}
                  fillOpacity={0.6}
                  name="Healthcare"
                />
                <Area
                  type="monotone"
                  dataKey="retail"
                  stackId="1"
                  stroke={COLORS.chart.orange}
                  fill={COLORS.chart.orange}
                  fillOpacity={0.6}
                  name="Retail"
                />
                <Area
                  type="monotone"
                  dataKey="manufacturing"
                  stackId="1"
                  stroke={COLORS.chart.cyan}
                  fill={COLORS.chart.cyan}
                  fillOpacity={0.6}
                  name="Manufacturing"
                />
                <Area
                  type="monotone"
                  dataKey="education"
                  stackId="1"
                  stroke={COLORS.chart.pink}
                  fill={COLORS.chart.pink}
                  fillOpacity={0.6}
                  name="Education"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Industry Distribution & Digital Maturity */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Job Distribution by Industry
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={INDUSTRY_JOB_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {INDUSTRY_JOB_DISTRIBUTION.map((entry, index) => (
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
              {INDUSTRY_JOB_DISTRIBUTION.map((industry, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: industry.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {industry.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                    {industry.jobs.toLocaleString()}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Industry Digital Maturity Index
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={INDUSTRY_DIGITAL_MATURITY}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="industry" stroke={COLORS.text.secondary} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke={COLORS.text.secondary} />
                <Radar
                  name="Cloud Adoption"
                  dataKey="cloudAdoption"
                  stroke={COLORS.chart.blue}
                  fill={COLORS.chart.blue}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="AI Adoption"
                  dataKey="aiAdoption"
                  stroke={COLORS.chart.green}
                  fill={COLORS.chart.green}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Automation"
                  dataKey="automationLevel"
                  stroke={COLORS.chart.orange}
                  fill={COLORS.chart.orange}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Digital Transform"
                  dataKey="digitalTransformation"
                  stroke={COLORS.chart.purple}
                  fill={COLORS.chart.purple}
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
      </Grid>

      {/* Cross-Industry Skills */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              High-Demand Cross-Industry Skills
            </Typography>
            <Stack spacing={2.5}>
              {CROSS_INDUSTRY_SKILLS.map((skill, index) => (
                <Box key={index}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>{skill.skill}</Typography>
                      <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                        {skill.industries.slice(0, 6).map((industry, idx) => (
                          <Chip
                            key={idx}
                            label={industry}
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
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Adoption
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{skill.adoptionRate}%</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Versatility
                        </Typography>
                        <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>{skill.versatility}</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Avg Salary
                        </Typography>
                        <Typography sx={{ color: COLORS.success, fontWeight: 600 }}>
                          ${(skill.avgSalary / 1000).toFixed(0)}k
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={skill.adoptionRate}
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

      {/* Salary Comparison & Skill Migration */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={7}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Salary Comparison by Industry & Experience Level
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={INDUSTRY_SALARY_COMPARISON}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="industry" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                  formatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Legend />
                <Bar dataKey="entry" fill={COLORS.chart.blue} name="Entry Level" radius={[8, 8, 0, 0]} />
                <Bar dataKey="mid" fill={COLORS.chart.green} name="Mid Level" radius={[8, 8, 0, 0]} />
                <Bar dataKey="senior" fill={COLORS.chart.orange} name="Senior" radius={[8, 8, 0, 0]} />
                <Bar dataKey="lead" fill={COLORS.chart.purple} name="Lead/Principal" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={5}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Skill Migration Patterns
            </Typography>
            <Stack spacing={2}>
              {SKILL_MIGRATION_PATTERNS.map((migration, index) => (
                <Box key={index}>
                  <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1 }}>
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {migration.from}
                    </Typography>
                    <TrendingUp sx={{ fontSize: 16, color: COLORS.success }} />
                    <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                      {migration.to}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={0.5} sx={{ mb: 1 }}>
                    {migration.skills.map((skill, idx) => (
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
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                      {migration.count.toLocaleString()} professionals
                    </Typography>
                    <Typography sx={{ fontSize: '0.875rem', color: COLORS.success, fontWeight: 600 }}>
                      +${(migration.avgSalaryIncrease / 1000).toFixed(0)}k avg
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Emerging Technologies by Industry */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Emerging Technologies by Industry
            </Typography>
            <Grid container spacing={3}>
              {EMERGING_TECH_BY_INDUSTRY.map((industry, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 2.5,
                      height: '100%',
                    }}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                      {industry.industry}
                    </Typography>
                    <Stack spacing={1.5}>
                      {industry.technologies.map((tech, idx) => (
                        <Box key={idx}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography sx={{ fontSize: '0.875rem', color: '#fff', fontWeight: 500 }}>
                              {tech.tech}
                            </Typography>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Typography sx={{ fontSize: '0.75rem', color: COLORS.success, fontWeight: 600 }}>
                                +{tech.growth}%
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={tech.adoption}
                            sx={{
                              height: 4,
                              borderRadius: RADIUS.xs,
                              background: 'rgba(255, 255, 255, 0.1)',
                              '& .MuiLinearProgress-bar': {
                                background:
                                  tech.growth >= 200
                                    ? GRADIENTS.error
                                    : tech.growth >= 150
                                    ? GRADIENTS.warning
                                    : GRADIENTS.success,
                                borderRadius: RADIUS.xs,
                              },
                            }}
                          />
                          <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary, mt: 0.5 }}>
                            {tech.adoption}% adoption
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Regional Industry Focus */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Regional Industry Focus
            </Typography>
            <Grid container spacing={3}>
              {REGIONAL_INDUSTRY_FOCUS.map((region, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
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
                    <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1.5 }}>
                      {region.region}
                    </Typography>
                    <Stack spacing={1} sx={{ mb: 2 }}>
                      {region.primaryIndustries.map((industry, idx) => (
                        <Chip
                          key={idx}
                          label={industry}
                          size="small"
                          sx={{
                            background: GRADIENTS.primary,
                            color: '#fff',
                            fontWeight: 600,
                            fontSize: '0.75rem',
                          }}
                        />
                      ))}
                    </Stack>
                    <Divider sx={{ my: 1.5, borderColor: 'rgba(255, 255, 255, 0.1)' }} />
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                      Top Skills
                    </Typography>
                    <Stack direction="row" spacing={0.5} justifyContent="center" sx={{ mb: 1.5 }}>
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
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>Avg Salary</Typography>
                    <Typography variant="h6" sx={{ color: COLORS.success, fontWeight: 700 }}>
                      ${(region.avgSalary / 1000).toFixed(0)}k
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Industry Overview Table */}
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
                  Industry
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Total Jobs
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Growth Rate
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Avg Salary
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Top 5 Skills
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Emerging Skills
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Demand Score
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {INDUSTRY_OVERVIEW.map((industry, index) => (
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
                      <Avatar sx={{ background: GRADIENTS.primary }}>{industry.icon}</Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{industry.industry}</Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          {industry.competitionLevel} competition
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {industry.totalJobs.toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: COLORS.success, fontWeight: 700 }}>+{industry.growth}%</Typography>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min((industry.growth / 50) * 100, 100)}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background: GRADIENTS.success,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: COLORS.success, fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    ${(industry.avgSalary / 1000).toFixed(0)}k
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {industry.topSkills.map((skill, idx) => (
                        <Chip
                          key={idx}
                          label={skill}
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
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {industry.emergingSkills.map((skill, idx) => (
                        <Chip
                          key={idx}
                          label={skill}
                          size="small"
                          sx={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: COLORS.error,
                            fontSize: '0.7rem',
                            mb: 0.5,
                          }}
                        />
                      ))}
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                        {industry.skillDemand}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={industry.skillDemand}
                        sx={{
                          height: 4,
                          borderRadius: RADIUS.xs,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            background:
                              industry.skillDemand >= 90
                                ? GRADIENTS.success
                                : industry.skillDemand >= 80
                                ? GRADIENTS.info
                                : GRADIENTS.warning,
                            borderRadius: RADIUS.xs,
                          },
                        }}
                      />
                    </Box>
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

export default IndustryTrends;