// ================================================================
// PERFORMANCE CHART COMPONENT
// Employer Dashboard - Data Visualization Charts
// Features: Multiple chart types, Animations, Legends, Tooltips
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Select,
  FormControl,
  Button,
  ButtonGroup,
  Tooltip,
  alpha,
  useTheme,
  Skeleton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  MoreVert as MoreVertIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Download as DownloadIcon,
  Fullscreen as FullscreenIcon,
  Refresh as RefreshIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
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
  ComposedChart,
} from 'recharts';

// ============================================
// STYLED COMPONENTS
// ============================================

const ChartCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  height: '100%',
  boxShadow: theme.shadows[2],
}));

const ChartHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
}));

// ============================================
// DEFAULT DATA
// ============================================

const defaultLineData = [
  { name: 'Jan', value: 45, previous: 38 },
  { name: 'Feb', value: 52, previous: 42 },
  { name: 'Mar', value: 48, previous: 45 },
  { name: 'Apr', value: 61, previous: 48 },
  { name: 'May', value: 68, previous: 55 },
  { name: 'Jun', value: 75, previous: 61 },
  { name: 'Jul', value: 82, previous: 68 },
  { name: 'Aug', value: 78, previous: 75 },
  { name: 'Sep', value: 85, previous: 78 },
  { name: 'Oct', value: 91, previous: 82 },
  { name: 'Nov', value: 88, previous: 85 },
  { name: 'Dec', value: 95, previous: 88 },
];

const defaultBarData = [
  { name: 'Applications', value: 234, target: 200 },
  { name: 'Interviews', value: 89, target: 100 },
  { name: 'Offers', value: 45, target: 50 },
  { name: 'Hired', value: 32, target: 30 },
  { name: 'Rejected', value: 112, target: 100 },
];

const defaultPieData = [
  { name: 'Active', value: 45, color: '#4CAF50' },
  { name: 'Pending', value: 28, color: '#FF9800' },
  { name: 'Closed', value: 18, color: '#2196F3' },
  { name: 'Draft', value: 9, color: '#9E9E9E' },
];

const defaultRadarData = [
  { subject: 'Technical', value: 85, fullMark: 100 },
  { subject: 'Communication', value: 72, fullMark: 100 },
  { subject: 'Experience', value: 90, fullMark: 100 },
  { subject: 'Culture Fit', value: 68, fullMark: 100 },
  { subject: 'Leadership', value: 75, fullMark: 100 },
];

// ============================================
// CHART COLORS
// ============================================

const CHART_COLORS = {
  primary: '#667eea',
  secondary: '#764ba2',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  gradient: {
    primary: ['#667eea', '#764ba2'],
    success: ['#4CAF50', '#81C784'],
    warning: ['#FF9800', '#FFB74D'],
    info: ['#2196F3', '#64B5F6'],
  },
};

// ============================================
// CUSTOM TOOLTIP
// ============================================

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          backgroundColor: 'background.paper',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          p: 1.5,
          boxShadow: 3,
        }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
          {label}
        </Typography>
        {payload.map((entry, index) => (
          <Typography
            key={index}
            variant="body2"
            sx={{ color: entry.color }}
          >
            {entry.name}: {entry.value}
          </Typography>
        ))}
      </Box>
    );
  }
  return null;
};

// ============================================
// MAIN COMPONENT
// ============================================

const PerformanceChart = ({
  title = 'Performance Chart',
  subtitle = null,
  chartType = 'line', // line, area, bar, pie, radar, composed
  data = null,
  height = 300,
  showLegend = true,
  showGrid = true,
  showTrend = false,
  trendValue = null,
  trendDirection = 'up',
  timeRange = '12M', // 7D, 30D, 3M, 6M, 12M, 1Y
  color = 'primary',
  loading = false,
  onRefresh = null,
  onExport = null,
  customActions = null,
  variant = 'default', // default, minimal, detailed
  ...props
}) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRange);

  // Get default data based on chart type
  const getDefaultData = () => {
    switch (chartType) {
      case 'bar':
        return defaultBarData;
      case 'pie':
        return defaultPieData;
      case 'radar':
        return defaultRadarData;
      case 'area':
      case 'line':
      case 'composed':
      default:
        return defaultLineData;
    }
  };

  const chartData = data || getDefaultData();

  // Handle menu
  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
    handleMenuClose();
  };

  // Get chart color
  const getChartColor = () => {
    return CHART_COLORS[color] || CHART_COLORS.primary;
  };

  // Render chart based on type
  const renderChart = () => {
    const chartColor = getChartColor();

    switch (chartType) {
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColor} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={chartColor} stopOpacity={0.1} />
                </linearGradient>
              </defs>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />}
              <XAxis 
                dataKey="name" 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Area
                type="monotone"
                dataKey="value"
                stroke={chartColor}
                fillOpacity={1}
                fill="url(#colorValue)"
                strokeWidth={2}
              />
              {chartData[0]?.previous && (
                <Area
                  type="monotone"
                  dataKey="previous"
                  stroke={alpha(chartColor, 0.3)}
                  fillOpacity={0}
                  strokeWidth={1}
                  strokeDasharray="5 5"
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={chartData}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />}
              <XAxis 
                dataKey="name" 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Bar dataKey="value" fill={chartColor} radius={[8, 8, 0, 0]} />
              {chartData[0]?.target && (
                <Bar 
                  dataKey="target" 
                  fill={alpha(chartColor, 0.3)} 
                  radius={[8, 8, 0, 0]} 
                />
              )}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
            </PieChart>
          </ResponsiveContainer>
        );

      case 'radar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
              <PolarGrid stroke={alpha(theme.palette.divider, 0.3)} />
              <PolarAngleAxis 
                dataKey="subject" 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <PolarRadiusAxis 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <Radar
                name="Score"
                dataKey="value"
                stroke={chartColor}
                fill={chartColor}
                fillOpacity={0.6}
              />
              <RechartsTooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        );

      case 'composed':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ComposedChart data={chartData}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />}
              <XAxis 
                dataKey="name" 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Bar dataKey="value" fill={CHART_COLORS.info} radius={[8, 8, 0, 0]} />
              <Line 
                type="monotone" 
                dataKey="previous" 
                stroke={CHART_COLORS.warning} 
                strokeWidth={2}
              />
            </ComposedChart>
          </ResponsiveContainer>
        );

      case 'line':
      default:
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={chartData}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.3)} />}
              <XAxis 
                dataKey="name" 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <YAxis 
                stroke={theme.palette.text.secondary}
                style={{ fontSize: '0.75rem' }}
              />
              <RechartsTooltip content={<CustomTooltip />} />
              {showLegend && <Legend />}
              <Line
                type="monotone"
                dataKey="value"
                stroke={chartColor}
                strokeWidth={3}
                dot={{ fill: chartColor, r: 4 }}
                activeDot={{ r: 6 }}
              />
              {chartData[0]?.previous && (
                <Line
                  type="monotone"
                  dataKey="previous"
                  stroke={alpha(chartColor, 0.3)}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <ChartCard>
        <CardContent sx={{ p: 3 }}>
          <Skeleton variant="text" width="40%" height={32} />
          <Skeleton variant="rectangular" width="100%" height={height} sx={{ mt: 2, borderRadius: 2 }} />
        </CardContent>
      </ChartCard>
    );
  }

  return (
    <ChartCard {...props}>
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <ChartHeader>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {title}
              </Typography>
              
              {showTrend && trendValue && (
                <Chip
                  icon={trendDirection === 'up' ? <TrendingUpIcon /> : <TrendingDownIcon />}
                  label={`${trendValue}%`}
                  size="small"
                  color={trendDirection === 'up' ? 'success' : 'error'}
                  sx={{ fontWeight: 700 }}
                />
              )}
            </Stack>
            
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
          </Box>

          {/* Actions */}
          <Stack direction="row" spacing={1}>
            {/* Time Range Selector */}
            <ButtonGroup size="small" variant="outlined">
              {['7D', '30D', '3M', '12M'].map((range) => (
                <Button
                  key={range}
                  variant={selectedTimeRange === range ? 'contained' : 'outlined'}
                  onClick={() => handleTimeRangeChange(range)}
                  sx={{ minWidth: 50 }}
                >
                  {range}
                </Button>
              ))}
            </ButtonGroup>

            {/* Action Icons */}
            {onRefresh && (
              <Tooltip title="Refresh" arrow>
                <IconButton size="small" onClick={onRefresh}>
                  <RefreshIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}

            {onExport && (
              <Tooltip title="Export" arrow>
                <IconButton size="small" onClick={onExport}>
                  <DownloadIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}

            {/* Menu */}
            <IconButton size="small" onClick={handleMenuClick}>
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Stack>
        </ChartHeader>

        {/* Chart */}
        <Box sx={{ mt: 2 }}>
          {renderChart()}
        </Box>

        {/* Custom Actions */}
        {customActions && (
          <Box sx={{ mt: 2 }}>
            {customActions}
          </Box>
        )}
      </CardContent>

      {/* Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <FullscreenIcon fontSize="small" sx={{ mr: 1 }} />
          Full Screen
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <DownloadIcon fontSize="small" sx={{ mr: 1 }} />
          Download Data
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <InfoIcon fontSize="small" sx={{ mr: 1 }} />
          Chart Info
        </MenuItem>
      </Menu>
    </ChartCard>
  );
};

// ============================================
// PRESET VARIANTS
// ============================================

// Application Trend Chart
export const ApplicationTrendChart = ({ data, ...props }) => {
  return (
    <PerformanceChart
      title="Application Trends"
      subtitle="Monthly application statistics"
      chartType="area"
      data={data}
      showTrend
      trendValue={12.5}
      trendDirection="up"
      color="primary"
      {...props}
    />
  );
};

// Hiring Funnel Chart
export const HiringFunnelChart = ({ data, ...props }) => {
  return (
    <PerformanceChart
      title="Hiring Funnel"
      subtitle="Conversion rates by stage"
      chartType="bar"
      data={data}
      color="success"
      {...props}
    />
  );
};

// Job Status Chart
export const JobStatusChart = ({ data, ...props }) => {
  return (
    <PerformanceChart
      title="Job Status Distribution"
      subtitle="Current job posting status"
      chartType="pie"
      data={data}
      height={250}
      {...props}
    />
  );
};

// Candidate Skills Chart
export const CandidateSkillsChart = ({ data, ...props }) => {
  return (
    <PerformanceChart
      title="Candidate Skills Analysis"
      subtitle="Average skill scores"
      chartType="radar"
      data={data}
      color="info"
      {...props}
    />
  );
};

// Performance Comparison Chart
export const PerformanceComparisonChart = ({ data, ...props }) => {
  return (
    <PerformanceChart
      title="Performance Comparison"
      subtitle="Current vs Previous Period"
      chartType="composed"
      data={data}
      showTrend
      trendValue={8.3}
      trendDirection="up"
      {...props}
    />
  );
};

export default PerformanceChart;