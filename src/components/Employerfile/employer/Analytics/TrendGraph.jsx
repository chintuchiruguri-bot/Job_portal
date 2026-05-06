// ================================================================
// TREND GRAPH - ANALYTICS COMPONENT
// Interactive trend chart with multiple series and features
// Features: Line/Area/Bar charts, Tooltips, Legends, Zoom, Export
// ================================================================

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Box,
  Typography,
  Stack,
  IconButton,
  Menu,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
  Button,
  Tooltip,
  Divider,
  FormControl,
  Select,
  alpha,
} from '@mui/material';
import {
  MoreVert as MoreIcon,
  Download as DownloadIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  Refresh as RefreshIcon,
  ShowChart as LineIcon,
  BarChart as BarIcon,
  StackedLineChart as AreaIcon,
  Info as InfoIcon,
  FilterList as FilterIcon,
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
  Brush,
} from 'recharts';
import { styled } from '@mui/material/styles';

// Styled Components
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)',
}));

const ControlBar = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(2, 3),
  borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
}));

const LegendItem = styled(Box)(({ theme, active }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(0.5, 1),
  borderRadius: 8,
  cursor: 'pointer',
  opacity: active ? 1 : 0.5,
  transition: 'all 0.2s',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    opacity: 1,
  },
}));

const ColorDot = styled(Box)(({ color }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  backgroundColor: color,
}));

// Custom Tooltip
const CustomTooltip = ({ active, payload, label, formatter, prefix = '', suffix = '' }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        p: 2,
        borderRadius: 2,
        boxShadow: 3,
        border: '1px solid',
        borderColor: 'divider',
        minWidth: 200,
      }}
    >
      <Typography variant="body2" fontWeight={700} gutterBottom>
        {label}
      </Typography>
      <Divider sx={{ my: 1 }} />
      <Stack spacing={0.5}>
        {payload.map((entry, index) => (
          <Stack
            key={index}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              <ColorDot color={entry.color} />
              <Typography variant="body2" color="text.secondary">
                {entry.name}:
              </Typography>
            </Stack>
            <Typography variant="body2" fontWeight={700}>
              {prefix}{formatter ? formatter(entry.value) : entry.value.toLocaleString()}{suffix}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
};

// Default colors
const DEFAULT_COLORS = [
  '#667eea',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
];

const TrendGraph = ({
  // Data
  data = [],
  series = [], // [{ key: 'value1', name: 'Series 1', color: '#667eea' }]
  
  // Config
  title = 'Trend Analysis',
  subtitle = '',
  height = 400,
  
  // Chart Type
  chartType = 'line', // 'line' | 'area' | 'bar'
  showGrid = true,
  showBrush = false,
  
  // Formatting
  xAxisKey = 'name',
  xAxisLabel = '',
  yAxisLabel = '',
  valueFormatter = null,
  prefix = '',
  suffix = '',
  
  // Features
  showLegend = true,
  showControls = true,
  allowTypeChange = true,
  allowDownload = true,
  showZoom = false,
  
  // Actions
  onRefresh = null,
  actions = [],
  
  // Period Selection
  periods = null, // [{ label: '7D', value: '7d' }, ...]
  selectedPeriod = null,
  onPeriodChange = null,
  
  // Info
  info = null,
  
  ...rest
}) => {
  const [currentChartType, setCurrentChartType] = useState(chartType);
  const [hiddenSeries, setHiddenSeries] = useState(new Set());
  const [anchorEl, setAnchorEl] = useState(null);
  const [zoomDomain, setZoomDomain] = useState(null);

  // Toggle series visibility
  const toggleSeries = (seriesKey) => {
    const newHidden = new Set(hiddenSeries);
    if (newHidden.has(seriesKey)) {
      newHidden.delete(seriesKey);
    } else {
      newHidden.add(seriesKey);
    }
    setHiddenSeries(newHidden);
  };

  // Calculate statistics
  const stats = useMemo(() => {
    if (!data || data.length === 0) return {};
    
    return series.reduce((acc, s) => {
      const values = data.map(d => d[s.key]).filter(v => v !== null && v !== undefined);
      if (values.length === 0) return acc;
      
      acc[s.key] = {
        min: Math.min(...values),
        max: Math.max(...values),
        avg: values.reduce((sum, v) => sum + v, 0) / values.length,
        total: values.reduce((sum, v) => sum + v, 0),
      };
      return acc;
    }, {});
  }, [data, series]);

  // Handle chart type change
  const handleChartTypeChange = (event, newType) => {
    if (newType !== null) {
      setCurrentChartType(newType);
    }
  };

  // Handle actions menu
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Export data
  const handleExport = (format = 'csv') => {
    if (format === 'csv') {
      const headers = [xAxisKey, ...series.map(s => s.name)].join(',');
      const rows = data.map(row => {
        const values = [row[xAxisKey], ...series.map(s => row[s.key] || 0)];
        return values.join(',');
      });
      const csv = [headers, ...rows].join('\n');
      
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${title.replace(/\s+/g, '_')}_${new Date().toISOString()}.csv`;
      link.click();
      URL.revokeObjectURL(url);
    }
    handleMenuClose();
  };

  // Zoom handlers
  const handleZoomIn = () => {
    // Zoom implementation
    console.log('Zoom in');
  };

  const handleZoomOut = () => {
    setZoomDomain(null);
  };

  // Render appropriate chart
  const renderChart = () => {
    const visibleSeries = series.filter(s => !hiddenSeries.has(s.key));
    
    const commonProps = {
      data,
      margin: { top: 10, right: 30, left: 0, bottom: 0 },
    };

    const commonAxisProps = {
      xAxis: {
        dataKey: xAxisKey,
        stroke: '#9ca3af',
        fontSize: 12,
        tickLine: false,
        axisLine: false,
      },
      yAxis: {
        stroke: '#9ca3af',
        fontSize: 12,
        tickLine: false,
        axisLine: false,
        tickFormatter: (value) => {
          if (valueFormatter) return valueFormatter(value);
          return `${prefix}${value.toLocaleString()}${suffix}`;
        },
      },
      grid: showGrid ? {
        stroke: '#f3f4f6',
        strokeDasharray: '3 3',
      } : null,
    };

    switch (currentChartType) {
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart {...commonProps}>
              {showGrid && <CartesianGrid {...commonAxisProps.grid} />}
              <XAxis {...commonAxisProps.xAxis} />
              <YAxis {...commonAxisProps.yAxis} />
              <RechartsTooltip
                content={
                  <CustomTooltip
                    formatter={valueFormatter}
                    prefix={prefix}
                    suffix={suffix}
                  />
                }
              />
              {showBrush && <Brush dataKey={xAxisKey} height={30} stroke="#667eea" />}
              {visibleSeries.map((s, index) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.name}
                  stroke={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                  fill={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart {...commonProps}>
              {showGrid && <CartesianGrid {...commonAxisProps.grid} />}
              <XAxis {...commonAxisProps.xAxis} />
              <YAxis {...commonAxisProps.yAxis} />
              <RechartsTooltip
                content={
                  <CustomTooltip
                    formatter={valueFormatter}
                    prefix={prefix}
                    suffix={suffix}
                  />
                }
              />
              {showBrush && <Brush dataKey={xAxisKey} height={30} stroke="#667eea" />}
              {visibleSeries.map((s, index) => (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.name}
                  fill={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                  radius={[8, 8, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'line':
      default:
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart {...commonProps}>
              {showGrid && <CartesianGrid {...commonAxisProps.grid} />}
              <XAxis {...commonAxisProps.xAxis} />
              <YAxis {...commonAxisProps.yAxis} />
              <RechartsTooltip
                content={
                  <CustomTooltip
                    formatter={valueFormatter}
                    prefix={prefix}
                    suffix={suffix}
                  />
                }
              />
              {showBrush && <Brush dataKey={xAxisKey} height={30} stroke="#667eea" />}
              {visibleSeries.map((s, index) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.name}
                  stroke={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <StyledCard {...rest}>
      {/* Header */}
      <CardHeader
        title={
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="h6" fontWeight={700}>
              {title}
            </Typography>
            {info && (
              <Tooltip title={info} arrow>
                <InfoIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              </Tooltip>
            )}
          </Stack>
        }
        subheader={subtitle}
        action={
          <Stack direction="row" spacing={1}>
            {onRefresh && (
              <Tooltip title="Refresh">
                <IconButton size="small" onClick={onRefresh}>
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
            )}
            {showZoom && (
              <>
                <Tooltip title="Zoom In">
                  <IconButton size="small" onClick={handleZoomIn}>
                    <ZoomInIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Reset Zoom">
                  <IconButton size="small" onClick={handleZoomOut}>
                    <ZoomOutIcon />
                  </IconButton>
                </Tooltip>
              </>
            )}
            {(allowDownload || actions.length > 0) && (
              <>
                <IconButton size="small" onClick={handleMenuOpen}>
                  <MoreIcon />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  {allowDownload && [
                    <MenuItem key="csv" onClick={() => handleExport('csv')}>
                      <DownloadIcon sx={{ mr: 1, fontSize: 18 }} />
                      Export CSV
                    </MenuItem>,
                    <MenuItem key="png" onClick={() => handleExport('png')}>
                      <DownloadIcon sx={{ mr: 1, fontSize: 18 }} />
                      Export PNG
                    </MenuItem>,
                  ]}
                  {allowDownload && actions.length > 0 && <Divider />}
                  {actions.map((action, index) => (
                    <MenuItem
                      key={index}
                      onClick={() => {
                        action.onClick();
                        handleMenuClose();
                      }}
                    >
                      {action.label}
                    </MenuItem>
                  ))}
                </Menu>
              </>
            )}
          </Stack>
        }
      />

      {/* Controls */}
      {showControls && (
        <ControlBar>
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap>
            {/* Chart Type Toggle */}
            {allowTypeChange && (
              <ToggleButtonGroup
                value={currentChartType}
                exclusive
                onChange={handleChartTypeChange}
                size="small"
              >
                <ToggleButton value="line">
                  <Tooltip title="Line Chart">
                    <LineIcon fontSize="small" />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="area">
                  <Tooltip title="Area Chart">
                    <AreaIcon fontSize="small" />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="bar">
                  <Tooltip title="Bar Chart">
                    <BarIcon fontSize="small" />
                  </Tooltip>
                </ToggleButton>
              </ToggleButtonGroup>
            )}

            {/* Period Selection */}
            {periods && (
              <Stack direction="row" spacing={1}>
                {periods.map((period) => (
                  <Chip
                    key={period.value}
                    label={period.label}
                    size="small"
                    color={selectedPeriod === period.value ? 'primary' : 'default'}
                    onClick={() => onPeriodChange && onPeriodChange(period.value)}
                    sx={{ cursor: 'pointer' }}
                  />
                ))}
              </Stack>
            )}
          </Stack>

          {/* Custom Legend */}
          {showLegend && (
            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              {series.map((s, index) => (
                <LegendItem
                  key={s.key}
                  active={!hiddenSeries.has(s.key)}
                  onClick={() => toggleSeries(s.key)}
                >
                  <ColorDot color={s.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} />
                  <Typography variant="body2" fontWeight={600}>
                    {s.name}
                  </Typography>
                  {stats[s.key] && (
                    <Typography variant="caption" color="text.secondary">
                      ({prefix}{valueFormatter ? valueFormatter(stats[s.key].total) : stats[s.key].total.toLocaleString()}{suffix})
                    </Typography>
                  )}
                </LegendItem>
              ))}
            </Stack>
          )}
        </ControlBar>
      )}

      {/* Chart */}
      <CardContent sx={{ pt: 2 }}>
        {data && data.length > 0 ? (
          renderChart()
        ) : (
          <Box
            sx={{
              height,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="body2" color="text.secondary">
              No data available
            </Typography>
          </Box>
        )}
      </CardContent>
    </StyledCard>
  );
};

export default TrendGraph;