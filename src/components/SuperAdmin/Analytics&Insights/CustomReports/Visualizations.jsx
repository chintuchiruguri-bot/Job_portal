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
  ToggleButton,
  ToggleButtonGroup,
  Divider,
  IconButton,
  Avatar,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Slider,
} from '@mui/material';
import {
  FileDownload,
  Refresh,
  Search,
  Code,
  ContentCopy,
  Share,
  Settings,
  Visibility,
  Edit,
  Fullscreen,
  ZoomIn,
  ZoomOut,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  ShowChart,
  BubbleChart,
  DonutLarge,
  Timeline,
  ScatterPlot,
  TrendingUp,
  TrendingDown,
  Dashboard,
  Palette,
  GridOn,
  Filter,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
  Funnel,
  FunnelChart,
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
    label: 'Chart Templates',
    value: '48',
    change: '+6',
    trend: 'up',
    icon: BarChartIcon,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Active Dashboards',
    value: '127',
    change: '+12',
    trend: 'up',
    icon: Dashboard,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Custom Themes',
    value: '24',
    change: '+3',
    trend: 'up',
    icon: Palette,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Embedded Views',
    value: '89',
    change: '+15',
    trend: 'up',
    icon: Code,
    gradient: GRADIENTS.warning,
  },
];

const CHART_CATEGORIES = [
  {
    id: 'line',
    name: 'Line Charts',
    icon: ShowChart,
    count: 8,
    description: 'Show trends and changes over time',
    color: COLORS.chart.blue,
  },
  {
    id: 'bar',
    name: 'Bar Charts',
    icon: BarChartIcon,
    count: 12,
    description: 'Compare values across categories',
    color: COLORS.chart.green,
  },
  {
    id: 'pie',
    name: 'Pie & Donut',
    icon: PieChartIcon,
    count: 6,
    description: 'Display proportions and percentages',
    color: COLORS.chart.orange,
  },
  {
    id: 'area',
    name: 'Area Charts',
    icon: Timeline,
    count: 7,
    description: 'Emphasize magnitude of change',
    color: COLORS.chart.purple,
  },
  {
    id: 'scatter',
    name: 'Scatter Plots',
    icon: ScatterPlot,
    count: 5,
    description: 'Show correlations and distributions',
    color: COLORS.chart.cyan,
  },
  {
    id: 'advanced',
    name: 'Advanced',
    icon: BubbleChart,
    count: 10,
    description: 'Radar, Treemap, Funnel, and more',
    color: COLORS.chart.pink,
  },
];

const SAMPLE_LINE_DATA = [
  { month: 'Jan', interviews: 234, applications: 567, hires: 45 },
  { month: 'Feb', interviews: 267, applications: 623, hires: 52 },
  { month: 'Mar', interviews: 298, applications: 689, hires: 61 },
  { month: 'Apr', interviews: 312, applications: 734, hires: 67 },
  { month: 'May', interviews: 345, applications: 798, hires: 74 },
  { month: 'Jun', interviews: 378, applications: 856, hires: 82 },
];

const SAMPLE_BAR_DATA = [
  { category: 'Technology', count: 12456, percentage: 35 },
  { category: 'Finance', count: 8934, percentage: 25 },
  { category: 'Healthcare', count: 6234, percentage: 18 },
  { category: 'E-commerce', count: 4567, percentage: 13 },
  { category: 'Manufacturing', count: 3123, percentage: 9 },
];

const SAMPLE_PIE_DATA = [
  { name: 'Python', value: 35, color: COLORS.chart.blue },
  { name: 'JavaScript', value: 28, color: COLORS.chart.green },
  { name: 'Java', value: 18, color: COLORS.chart.orange },
  { name: 'C++', value: 12, color: COLORS.chart.purple },
  { name: 'Others', value: 7, color: COLORS.chart.cyan },
];

const SAMPLE_AREA_DATA = [
  { month: 'Jan', value: 2400 },
  { month: 'Feb', value: 2780 },
  { month: 'Mar', value: 3200 },
  { month: 'Apr', value: 3650 },
  { month: 'May', value: 4200 },
  { month: 'Jun', value: 4800 },
];

const SAMPLE_SCATTER_DATA = [
  { x: 100, y: 200, z: 200 },
  { x: 120, y: 100, z: 260 },
  { x: 170, y: 300, z: 400 },
  { x: 140, y: 250, z: 280 },
  { x: 150, y: 400, z: 500 },
  { x: 110, y: 280, z: 200 },
];

const SAMPLE_RADAR_DATA = [
  { subject: 'Python', A: 120, fullMark: 150 },
  { subject: 'JavaScript', A: 98, fullMark: 150 },
  { subject: 'SQL', A: 86, fullMark: 150 },
  { subject: 'Cloud', A: 99, fullMark: 150 },
  { subject: 'DevOps', A: 85, fullMark: 150 },
  { subject: 'ML', A: 65, fullMark: 150 },
];

const SAMPLE_FUNNEL_DATA = [
  { value: 100, name: 'Applications', fill: COLORS.chart.blue },
  { value: 75, name: 'Screening', fill: COLORS.chart.green },
  { value: 50, name: 'Interviews', fill: COLORS.chart.orange },
  { value: 30, name: 'Offers', fill: COLORS.chart.purple },
  { value: 20, name: 'Hires', fill: COLORS.chart.cyan },
];

const CHART_LIBRARY = [
  {
    id: 1,
    name: 'Interview Trends',
    category: 'line',
    type: 'Line Chart',
    description: 'Track interview volume over time',
    complexity: 'Simple',
    dataPoints: 6,
    usageCount: 234,
    popular: true,
  },
  {
    id: 2,
    name: 'Industry Distribution',
    category: 'bar',
    type: 'Bar Chart',
    description: 'Compare job postings across industries',
    complexity: 'Simple',
    dataPoints: 5,
    usageCount: 456,
    popular: true,
  },
  {
    id: 3,
    name: 'Skill Demand',
    category: 'pie',
    type: 'Pie Chart',
    description: 'Show skill distribution percentages',
    complexity: 'Simple',
    dataPoints: 5,
    usageCount: 189,
    popular: false,
  },
  {
    id: 4,
    name: 'Application Volume',
    category: 'area',
    type: 'Area Chart',
    description: 'Visualize application trends with emphasis',
    complexity: 'Medium',
    dataPoints: 6,
    usageCount: 312,
    popular: true,
  },
  {
    id: 5,
    name: 'Salary vs Experience',
    category: 'scatter',
    type: 'Scatter Plot',
    description: 'Correlation between salary and experience',
    complexity: 'Medium',
    dataPoints: 6,
    usageCount: 145,
    popular: false,
  },
  {
    id: 6,
    name: 'Skill Proficiency',
    category: 'advanced',
    type: 'Radar Chart',
    description: 'Multi-dimensional skill assessment',
    complexity: 'Advanced',
    dataPoints: 6,
    usageCount: 98,
    popular: false,
  },
  {
    id: 7,
    name: 'Hiring Funnel',
    category: 'advanced',
    type: 'Funnel Chart',
    description: 'Visualize candidate progression stages',
    complexity: 'Advanced',
    dataPoints: 5,
    usageCount: 267,
    popular: true,
  },
];

const COLOR_THEMES = [
  {
    name: 'Default Blue',
    colors: [COLORS.chart.blue, COLORS.chart.cyan, COLORS.chart.indigo],
    primary: COLORS.chart.blue,
  },
  {
    name: 'Success Green',
    colors: [COLORS.chart.green, COLORS.chart.emerald, COLORS.chart.lime],
    primary: COLORS.chart.green,
  },
  {
    name: 'Warning Orange',
    colors: [COLORS.chart.orange, COLORS.chart.yellow, COLORS.chart.red],
    primary: COLORS.chart.orange,
  },
  {
    name: 'Purple Gradient',
    colors: [COLORS.chart.purple, COLORS.chart.pink, COLORS.chart.red],
    primary: COLORS.chart.purple,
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

const ChartCard = ({ children, title, actions }) => (
  <Card
    sx={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: RADIUS.md,
      overflow: 'hidden',
      height: '100%',
    }}
  >
    {title && (
      <Box
        sx={{
          p: 2,
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{title}</Typography>
        {actions && <Stack direction="row" spacing={1}>{actions}</Stack>}
      </Box>
    )}
    <Box sx={{ p: 3 }}>{children}</Box>
  </Card>
);

// ==================== MAIN COMPONENT ====================

const Visualizations = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedChart, setSelectedChart] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentTab, setCurrentTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCategoryChange = (event, newCategory) => {
    if (newCategory !== null) {
      setSelectedCategory(newCategory);
    }
  };

  const handleViewChart = (chart) => {
    setSelectedChart(chart);
    setDialogOpen(true);
  };

  const handleCopyCode = () => {
    console.log('Copying embed code...');
  };

  const filteredCharts = CHART_LIBRARY.filter((chart) => {
    const matchesCategory = selectedCategory === 'all' || chart.category === selectedCategory;
    const matchesSearch = chart.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            📊 Visualizations
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Explore interactive chart library, customize visualizations, and embed in your reports
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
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
            startIcon={<Settings />}
            sx={{
              background: GRADIENTS.primary,
              '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
            }}
          >
            Customize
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

      {/* Chart Categories */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          p: 3,
          mb: 4,
        }}
      >
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          📈 Chart Categories
        </Typography>
        <Grid container spacing={2}>
          {CHART_CATEGORIES.map((category) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={category.id}>
              <Card
                onClick={() => setSelectedCategory(category.id)}
                sx={{
                  background:
                    selectedCategory === category.id
                      ? 'rgba(102, 102, 255, 0.15)'
                      : 'rgba(102, 102, 255, 0.05)',
                  border:
                    selectedCategory === category.id
                      ? '2px solid rgba(102, 102, 255, 0.5)'
                      : '1px solid rgba(102, 102, 255, 0.2)',
                  borderRadius: RADIUS.md,
                  p: 2.5,
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 102, 255, 0.1)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: RADIUS.sm,
                    background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}99 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px',
                  }}
                >
                  <category.icon sx={{ fontSize: 28, color: '#fff' }} />
                </Box>
                <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>{category.name}</Typography>
                <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1 }}>
                  {category.description}
                </Typography>
                <Chip
                  label={`${category.count} charts`}
                  size="small"
                  sx={{
                    background: 'rgba(102, 102, 255, 0.2)',
                    color: COLORS.primary,
                    fontSize: '0.7rem',
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Card>

      {/* Live Chart Previews */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          p: 3,
          mb: 4,
        }}
      >
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          🎨 Live Chart Gallery
        </Typography>

        <Grid container spacing={3}>
          {/* Line Chart */}
          <Grid item xs={12} lg={6}>
            <ChartCard
              title="Line Chart - Interview Trends"
              actions={
                <>
                  <IconButton size="small" sx={{ color: COLORS.primary }}>
                    <Code sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ color: COLORS.info }}>
                    <Fullscreen sx={{ fontSize: 18 }} />
                  </IconButton>
                </>
              }
            >
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={SAMPLE_LINE_DATA}>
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
                    dataKey="interviews"
                    stroke={COLORS.chart.blue}
                    strokeWidth={3}
                    dot={{ fill: COLORS.chart.blue, r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="applications"
                    stroke={COLORS.chart.green}
                    strokeWidth={3}
                    dot={{ fill: COLORS.chart.green, r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="hires"
                    stroke={COLORS.chart.orange}
                    strokeWidth={3}
                    dot={{ fill: COLORS.chart.orange, r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Bar Chart */}
          <Grid item xs={12} lg={6}>
            <ChartCard
              title="Bar Chart - Industry Distribution"
              actions={
                <>
                  <IconButton size="small" sx={{ color: COLORS.primary }}>
                    <Code sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ color: COLORS.info }}>
                    <Fullscreen sx={{ fontSize: 18 }} />
                  </IconButton>
                </>
              }
            >
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={SAMPLE_BAR_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="category" stroke={COLORS.text.secondary} />
                  <YAxis stroke={COLORS.text.secondary} />
                  <RechartsTooltip
                    contentStyle={{
                      background: 'rgba(17, 25, 40, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: RADIUS.sm,
                    }}
                  />
                  <Bar dataKey="count" fill={COLORS.chart.green} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Pie Chart */}
          <Grid item xs={12} lg={6}>
            <ChartCard
              title="Pie Chart - Skill Distribution"
              actions={
                <>
                  <IconButton size="small" sx={{ color: COLORS.primary }}>
                    <Code sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ color: COLORS.info }}>
                    <Fullscreen sx={{ fontSize: 18 }} />
                  </IconButton>
                </>
              }
            >
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={SAMPLE_PIE_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {SAMPLE_PIE_DATA.map((entry, index) => (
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

          {/* Area Chart */}
          <Grid item xs={12} lg={6}>
            <ChartCard
              title="Area Chart - Application Volume"
              actions={
                <>
                  <IconButton size="small" sx={{ color: COLORS.primary }}>
                    <Code sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ color: COLORS.info }}>
                    <Fullscreen sx={{ fontSize: 18 }} />
                  </IconButton>
                </>
              }
            >
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={SAMPLE_AREA_DATA}>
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
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={COLORS.chart.purple}
                    fill={COLORS.chart.purple}
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>

          {/* Radar Chart */}
          <Grid item xs={12} lg={6}>
            <ChartCard
              title="Radar Chart - Skill Proficiency"
              actions={
                <>
                  <IconButton size="small" sx={{ color: COLORS.primary }}>
                    <Code sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ color: COLORS.info }}>
                    <Fullscreen sx={{ fontSize: 18 }} />
                  </IconButton>
                </>
              }
            >
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={SAMPLE_RADAR_DATA}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" stroke={COLORS.text.secondary} />
                  <PolarRadiusAxis stroke={COLORS.text.secondary} />
                  <Radar
                    name="Proficiency"
                    dataKey="A"
                    stroke={COLORS.chart.cyan}
                    fill={COLORS.chart.cyan}
                    fillOpacity={0.6}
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

          {/* Funnel Chart */}
          <Grid item xs={12} lg={6}>
            <ChartCard
              title="Funnel Chart - Hiring Pipeline"
              actions={
                <>
                  <IconButton size="small" sx={{ color: COLORS.primary }}>
                    <Code sx={{ fontSize: 18 }} />
                  </IconButton>
                  <IconButton size="small" sx={{ color: COLORS.info }}>
                    <Fullscreen sx={{ fontSize: 18 }} />
                  </IconButton>
                </>
              }
            >
              <ResponsiveContainer width="100%" height={250}>
                <FunnelChart>
                  <RechartsTooltip
                    contentStyle={{
                      background: 'rgba(17, 25, 40, 0.95)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: RADIUS.sm,
                    }}
                  />
                  <Funnel dataKey="value" data={SAMPLE_FUNNEL_DATA} isAnimationActive>
                    {SAMPLE_FUNNEL_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Funnel>
                </FunnelChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>
      </Card>

      {/* Chart Library Search */}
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
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Search chart templates..."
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
          <ToggleButtonGroup
            value={selectedCategory}
            exclusive
            onChange={handleCategoryChange}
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
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="line">Line</ToggleButton>
            <ToggleButton value="bar">Bar</ToggleButton>
            <ToggleButton value="pie">Pie</ToggleButton>
            <ToggleButton value="advanced">Advanced</ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        <Grid container spacing={2}>
          {filteredCharts.map((chart) => (
            <Grid item xs={12} sm={6} md={4} key={chart.id}>
              <Card
                sx={{
                  background: 'rgba(102, 102, 255, 0.05)',
                  border: '1px solid rgba(102, 102, 255, 0.2)',
                  borderRadius: RADIUS.md,
                  p: 2.5,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 102, 255, 0.1)',
                    transform: 'translateY(-4px)',
                  },
                }}
                onClick={() => handleViewChart(chart)}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{chart.name}</Typography>
                  {chart.popular && (
                    <Chip
                      label="Popular"
                      size="small"
                      sx={{
                        background: 'rgba(245, 158, 11, 0.1)',
                        color: COLORS.warning,
                        fontSize: '0.65rem',
                        height: 18,
                      }}
                    />
                  )}
                </Stack>
                <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1.5 }}>
                  {chart.description}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                  <Chip
                    label={chart.type}
                    size="small"
                    sx={{
                      background: 'rgba(102, 102, 255, 0.2)',
                      color: COLORS.primary,
                      fontSize: '0.7rem',
                    }}
                  />
                  <Chip
                    label={chart.complexity}
                    size="small"
                    sx={{
                      background:
                        chart.complexity === 'Simple'
                          ? 'rgba(16, 185, 129, 0.1)'
                          : chart.complexity === 'Medium'
                          ? 'rgba(245, 158, 11, 0.1)'
                          : 'rgba(239, 68, 68, 0.1)',
                      color:
                        chart.complexity === 'Simple'
                          ? COLORS.success
                          : chart.complexity === 'Medium'
                          ? COLORS.warning
                          : COLORS.error,
                      fontSize: '0.7rem',
                    }}
                  />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                    {chart.usageCount} uses
                  </Typography>
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<Visibility />}
                    sx={{
                      background: GRADIENTS.primary,
                      fontSize: '0.75rem',
                      '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
                    }}
                  >
                    Preview
                  </Button>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Card>

      {/* Color Themes */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          p: 3,
        }}
      >
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          🎨 Color Themes
        </Typography>
        <Grid container spacing={2}>
          {COLOR_THEMES.map((theme, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  background: 'rgba(102, 102, 255, 0.05)',
                  border: '1px solid rgba(102, 102, 255, 0.2)',
                  borderRadius: RADIUS.md,
                  p: 2.5,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 102, 255, 0.1)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2, textAlign: 'center' }}>
                  {theme.name}
                </Typography>
                <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 2 }}>
                  {theme.colors.map((color, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: RADIUS.sm,
                        background: color,
                        border: '2px solid rgba(255, 255, 255, 0.1)',
                      }}
                    />
                  ))}
                </Stack>
                <Button
                  fullWidth
                  size="small"
                  variant="contained"
                  sx={{
                    background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primary}99 100%)`,
                    '&:hover': {
                      background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primary}99 100%)`,
                      opacity: 0.9,
                    },
                  }}
                >
                  Apply Theme
                </Button>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Card>

      {/* Chart Detail Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="lg"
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
        {selectedChart && (
          <>
            <DialogTitle sx={{ color: '#fff', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {selectedChart.name}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip label={selectedChart.type} size="small" sx={{ background: GRADIENTS.primary, color: '#fff' }} />
                  <Chip
                    label={selectedChart.complexity}
                    size="small"
                    sx={{
                      background:
                        selectedChart.complexity === 'Simple'
                          ? GRADIENTS.success
                          : selectedChart.complexity === 'Medium'
                          ? GRADIENTS.warning
                          : GRADIENTS.error,
                      color: '#fff',
                    }}
                  />
                </Stack>
              </Stack>
            </DialogTitle>
            <DialogContent sx={{ mt: 2 }}>
              <Tabs
                value={currentTab}
                onChange={(e, newValue) => setCurrentTab(newValue)}
                sx={{
                  mb: 3,
                  '& .MuiTab-root': {
                    color: COLORS.text.secondary,
                    '&.Mui-selected': { color: COLORS.primary },
                  },
                  '& .MuiTabs-indicator': { background: COLORS.primary },
                }}
              >
                <Tab label="Preview" />
                <Tab label="Embed Code" />
                <Tab label="Customization" />
              </Tabs>

              {currentTab === 0 && (
                <Box>
                  <Typography sx={{ color: COLORS.text.secondary, mb: 2 }}>
                    {selectedChart.description}
                  </Typography>
                  <Box
                    sx={{
                      background: 'rgba(102, 102, 255, 0.05)',
                      border: '1px solid rgba(102, 102, 255, 0.2)',
                      borderRadius: RADIUS.md,
                      p: 3,
                      height: 400,
                    }}
                  >
                    <Typography sx={{ color: COLORS.text.tertiary, textAlign: 'center' }}>
                      Chart preview would render here
                    </Typography>
                  </Box>
                </Box>
              )}

              {currentTab === 1 && (
                <Box>
                  <Paper
                    sx={{
                      background: 'rgba(0, 0, 0, 0.3)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: RADIUS.sm,
                      p: 2,
                      fontFamily: 'monospace',
                      color: COLORS.success,
                      fontSize: '0.875rem',
                    }}
                  >
                    {`<ResponsiveContainer width="100%" height={400}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="value" stroke="#6366f1" />
  </LineChart>
</ResponsiveContainer>`}
                  </Paper>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<ContentCopy />}
                    onClick={handleCopyCode}
                    sx={{
                      mt: 2,
                      background: GRADIENTS.primary,
                      '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
                    }}
                  >
                    Copy Code
                  </Button>
                </Box>
              )}

              {currentTab === 2 && (
                <Box>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>Chart Height</Typography>
                      <Slider
                        defaultValue={400}
                        min={200}
                        max={800}
                        valueLabelDisplay="auto"
                        sx={{
                          color: COLORS.primary,
                          '& .MuiSlider-thumb': { background: COLORS.primary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel sx={{ color: COLORS.text.secondary }}>Color Theme</InputLabel>
                        <Select
                          defaultValue="blue"
                          sx={{
                            color: '#fff',
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: 'rgba(255, 255, 255, 0.1)',
                            },
                          }}
                        >
                          <MenuItem value="blue">Default Blue</MenuItem>
                          <MenuItem value="green">Success Green</MenuItem>
                          <MenuItem value="orange">Warning Orange</MenuItem>
                          <MenuItem value="purple">Purple Gradient</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>
              )}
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
                startIcon={<FileDownload />}
                sx={{
                  background: GRADIENTS.success,
                  '&:hover': { background: GRADIENTS.success, opacity: 0.9 },
                }}
              >
                Export Chart
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Visualizations;