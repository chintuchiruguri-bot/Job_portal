// ================================================================
// METRICS CARD - ANALYTICS COMPONENT
// Reusable card for displaying key metrics and statistics
// Features: Icon, Value, Trend, Sparkline, Comparison, Actions
// ================================================================

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Box,
  Typography,
  Stack,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  LinearProgress,
  Avatar,
  Divider,
  alpha,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  TrendingFlat as TrendingFlatIcon,
  MoreVert as MoreIcon,
  Info as InfoIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
  Remove as RemoveIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled Components
const StyledCard = styled(Card)(({ theme, color }) => ({
  borderRadius: 16,
  height: '100%',
  transition: 'all 0.3s ease',
  border: `1px solid ${alpha(theme?.palette?.divider || '#e0e0e0', 0.1)}`,
  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.04)',
  position: 'relative',
  overflow: 'visible',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color || theme?.palette?.primary?.main || '#667eea', 0.15)}`,
    borderColor: alpha(color || theme?.palette?.primary?.main || '#667eea', 0.3),
  },
}));

const MetricValue = styled(Typography)(({ theme }) => ({
  fontSize: '2rem',
  fontWeight: 900,
  lineHeight: 1.2,
  letterSpacing: '-0.02em',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.75rem',
  },
}));

const MetricLabel = styled(Typography)(({ theme }) => ({
  fontSize: '0.875rem',
  fontWeight: 600,
  color: theme?.palette?.text?.secondary || '#999999',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
}));

const TrendChip = styled(Chip)(({ trend }) => ({
  height: 24,
  fontSize: '0.75rem',
  fontWeight: 700,
  '& .MuiChip-icon': {
    fontSize: 16,
    marginLeft: 4,
  },
}));

const SparklineContainer = styled(Box)(({ theme }) => ({
  height: 40,
  width: '100%',
  marginTop: theme.spacing(2),
  position: 'relative',
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 6,
  borderRadius: 3,
  marginTop: theme.spacing(1),
}));

const IconContainer = styled(Avatar)(({ theme, bgcolor }) => {
  // Resolve palette token strings like 'primary.main' or 'primary' to actual color values
  let resolvedBg = bgcolor;
  if (typeof bgcolor === 'string') {
    if (bgcolor.includes('.')) {
      const [key, shade] = bgcolor.split('.');
      resolvedBg = theme?.palette?.[key]?.[shade] || bgcolor;
    } else {
      resolvedBg = theme?.palette?.[bgcolor]?.main || bgcolor;
    }
  }
  const primaryColor = theme?.palette?.primary?.main || '#667eea';
  const finalBg = resolvedBg || alpha(primaryColor, 0.1);
  const textColor = resolvedBg ? (theme?.palette?.getContrastText ? theme?.palette?.getContrastText(resolvedBg) : primaryColor) : primaryColor;
  return {
    width: 56,
    height: 56,
    backgroundColor: finalBg,
    color: textColor,
    boxShadow: `0 4px 12px ${alpha(resolvedBg || primaryColor, 0.2)}`,
  };
});

const MetricsCard = ({
  // Basic Props
  title = 'Metric',
  value = '0',
  subtitle = '',
  icon: Icon = InfoIcon,
  color = '#667eea',
  
  // Trend Props
  trend = null, // { value: number, label: string, direction: 'up' | 'down' | 'flat' }
  showTrend = true,
  
  // Comparison Props
  previousValue = null,
  target = null,
  showProgress = false,
  
  // Sparkline Props
  sparklineData = null, // Array of numbers [1, 2, 3, 4, 5]
  sparklineColor = null,
  
  // Additional Info
  info = null, // Tooltip text
  prefix = '',
  suffix = '',
  
  // Actions
  actions = [], // Array of { label: string, onClick: function }
  onCardClick = null,
  
  // Style Props
  variant = 'default', // 'default' | 'compact' | 'detailed'
  elevation = 0,
  
  ...rest
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  // Calculate trend if previousValue is provided
  const calculatedTrend = React.useMemo(() => {
    if (trend) return trend;
    
    if (previousValue !== null && previousValue !== undefined) {
      const current = parseFloat(value) || 0;
      const previous = parseFloat(previousValue) || 0;
      
      if (previous === 0) return null;
      
      const percentChange = ((current - previous) / previous) * 100;
      const direction = percentChange > 0 ? 'up' : percentChange < 0 ? 'down' : 'flat';
      
      return {
        value: Math.abs(percentChange).toFixed(1),
        label: 'vs previous',
        direction,
      };
    }
    
    return null;
  }, [trend, value, previousValue]);

  // Calculate progress percentage for target
  const progressPercentage = React.useMemo(() => {
    if (!target) return 0;
    const current = parseFloat(value) || 0;
    const targetValue = parseFloat(target) || 0;
    return Math.min((current / targetValue) * 100, 100);
  }, [value, target]);

  // Get trend icon and color
  const getTrendIcon = (direction) => {
    switch (direction) {
      case 'up':
        return <TrendingUpIcon />;
      case 'down':
        return <TrendingDownIcon />;
      case 'flat':
      default:
        return <TrendingFlatIcon />;
    }
  };

  const getTrendColor = (direction) => {
    switch (direction) {
      case 'up':
        return 'success';
      case 'down':
        return 'error';
      case 'flat':
      default:
        return 'default';
    }
  };

  // Sparkline SVG
  const renderSparkline = () => {
    if (!sparklineData || sparklineData.length < 2) return null;

    const width = 200;
    const height = 40;
    const padding = 2;

    const max = Math.max(...sparklineData);
    const min = Math.min(...sparklineData);
    const range = max - min || 1;

    const points = sparklineData.map((value, index) => {
      const x = (index / (sparklineData.length - 1)) * (width - padding * 2) + padding;
      const y = height - padding - ((value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    }).join(' ');

    return (
      <SparklineContainer>
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
        >
          {/* Area */}
          <defs>
            <linearGradient id={`gradient-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={sparklineColor || color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={sparklineColor || color} stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <polygon
            points={`${padding},${height} ${points} ${width - padding},${height}`}
            fill={`url(#gradient-${title})`}
          />
          
          {/* Line */}
          <polyline
            points={points}
            fill="none"
            stroke={sparklineColor || color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </SparklineContainer>
    );
  };

  // Handle menu
  const handleMenuOpen = (event) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleActionClick = (action) => {
    handleMenuClose();
    if (action.onClick) {
      action.onClick();
    }
  };

  const handleCardClick = () => {
    if (onCardClick) {
      onCardClick();
    }
  };

  // Compact variant
  if (variant === 'compact') {
    return (
      <StyledCard
        color={color}
        elevation={elevation}
        onClick={handleCardClick}
        sx={{ cursor: onCardClick ? 'pointer' : 'default' }}
        {...rest}
      >
        <CardContent sx={{ p: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <IconContainer bgcolor={color} sx={{ width: 40, height: 40 }}>
              <Icon sx={{ fontSize: 20 }} />
            </IconContainer>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <MetricLabel variant="caption">{title}</MetricLabel>
              <Stack direction="row" alignItems="baseline" spacing={0.5}>
                <MetricValue variant="h5" sx={{ fontSize: '1.5rem' }}>
                  {prefix}{value}{suffix}
                </MetricValue>
                {calculatedTrend && showTrend && (
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    color={getTrendColor(calculatedTrend.direction) + '.main'}
                  >
                    {calculatedTrend.direction === 'up' ? '+' : calculatedTrend.direction === 'down' ? '-' : ''}
                    {calculatedTrend.value}%
                  </Typography>
                )}
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </StyledCard>
    );
  }

  // Detailed variant
  if (variant === 'detailed') {
    return (
      <StyledCard
        color={color}
        elevation={elevation}
        onClick={handleCardClick}
        sx={{ cursor: onCardClick ? 'pointer' : 'default' }}
        {...rest}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <IconContainer bgcolor={color}>
                <Icon sx={{ fontSize: 28 }} />
              </IconContainer>
              <Box>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <MetricLabel>{title}</MetricLabel>
                  {info && (
                    <Tooltip title={info} arrow>
                      <InfoIcon sx={{ fontSize: 16, color: 'text.secondary', cursor: 'help' }} />
                    </Tooltip>
                  )}
                </Stack>
                {subtitle && (
                  <Typography variant="caption" color="text.secondary">
                    {subtitle}
                  </Typography>
                )}
              </Box>
            </Stack>
            
            {actions.length > 0 && (
              <>
                <IconButton size="small" onClick={handleMenuOpen}>
                  <MoreIcon />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={menuOpen}
                  onClose={handleMenuClose}
                  onClick={(e) => e.stopPropagation()}
                >
                  {actions.map((action, index) => (
                    <MenuItem key={index} onClick={() => handleActionClick(action)}>
                      {action.label}
                    </MenuItem>
                  ))}
                </Menu>
              </>
            )}
          </Stack>

          <Stack spacing={2}>
            <Stack direction="row" alignItems="baseline" spacing={1}>
              <MetricValue color={color}>
                {prefix}{value}{suffix}
              </MetricValue>
              {calculatedTrend && showTrend && (
                <TrendChip
                  size="small"
                  label={`${calculatedTrend.value}%`}
                  icon={getTrendIcon(calculatedTrend.direction)}
                  color={getTrendColor(calculatedTrend.direction)}
                  trend={calculatedTrend.direction}
                />
              )}
            </Stack>

            {calculatedTrend && calculatedTrend.label && (
              <Typography variant="body2" color="text.secondary">
                {calculatedTrend.label}
              </Typography>
            )}

            {sparklineData && renderSparkline()}

            {target && showProgress && (
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Progress to target
                  </Typography>
                  <Typography variant="caption" fontWeight={700}>
                    {progressPercentage.toFixed(1)}%
                  </Typography>
                </Stack>
                <ProgressBar
                  variant="determinate"
                  value={progressPercentage}
                  sx={{
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: color,
                    },
                    backgroundColor: alpha(color, 0.1),
                  }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                  Target: {prefix}{target}{suffix}
                </Typography>
              </Box>
            )}
          </Stack>
        </CardContent>
      </StyledCard>
    );
  }

  // Default variant
  return (
    <StyledCard
      color={color}
      elevation={elevation}
      onClick={handleCardClick}
      sx={{ cursor: onCardClick ? 'pointer' : 'default' }}
      {...rest}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Stack direction="row" alignItems="center" spacing={1}>
              <MetricLabel>{title}</MetricLabel>
              {info && (
                <Tooltip title={info} arrow>
                  <InfoIcon sx={{ fontSize: 16, color: 'text.secondary', cursor: 'help' }} />
                </Tooltip>
              )}
            </Stack>
            
            <Stack direction="row" spacing={1} alignItems="center">
              {calculatedTrend && showTrend && (
                <TrendChip
                  size="small"
                  label={`${calculatedTrend.value}%`}
                  icon={getTrendIcon(calculatedTrend.direction)}
                  color={getTrendColor(calculatedTrend.direction)}
                  trend={calculatedTrend.direction}
                />
              )}
              {actions.length > 0 && (
                <>
                  <IconButton size="small" onClick={handleMenuOpen}>
                    <MoreIcon fontSize="small" />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={menuOpen}
                    onClose={handleMenuClose}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {actions.map((action, index) => (
                      <MenuItem key={index} onClick={() => handleActionClick(action)}>
                        {action.label}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </Stack>
          </Stack>

          {/* Main Content */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <IconContainer bgcolor={color}>
              <Icon sx={{ fontSize: 28 }} />
            </IconContainer>
            
            <Box sx={{ flex: 1 }}>
              <MetricValue color={color}>
                {prefix}{value}{suffix}
              </MetricValue>
              {subtitle && (
                <Typography variant="body2" color="text.secondary">
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Stack>

          {/* Sparkline */}
          {sparklineData && renderSparkline()}

          {/* Progress to Target */}
          {target && showProgress && (
            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary">
                  Target: {prefix}{target}{suffix}
                </Typography>
                <Typography variant="caption" fontWeight={700}>
                  {progressPercentage.toFixed(1)}%
                </Typography>
              </Stack>
              <ProgressBar
                variant="determinate"
                value={progressPercentage}
                sx={{
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: color,
                  },
                  backgroundColor: alpha(color, 0.1),
                }}
              />
            </Box>
          )}
        </Stack>
      </CardContent>
    </StyledCard>
  );
};

export default MetricsCard;