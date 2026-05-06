// ================================================================
// STATS CARD COMPONENT
// Employer Dashboard - Statistics Display Cards
// Features: Multiple variants, Charts, Trends, Animations, Icons
// ================================================================

import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  IconButton,
  Chip,
  Avatar,
  LinearProgress,
  Tooltip,
  alpha,
  Stack,
  Skeleton,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  MoreVert as MoreVertIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  Remove as RemoveIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from 'recharts';

// ============================================
// ANIMATIONS
// ============================================

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const countUp = keyframes`
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

// ============================================
// STYLED COMPONENTS
// ============================================

const StyledCard = styled(Card)(({ theme, variant }) => ({
  height: '100%',
  borderRadius: 16,
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.5s ease-out`,
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
  ...(variant === 'gradient' && {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    color: theme.palette.common.white,
  }),
  ...(variant === 'outlined' && {
    border: `2px solid ${theme.palette.divider}`,
  }),
}));

const IconContainer = styled(Box)(({ theme, color }) => ({
  width: 56,
  height: 56,
  borderRadius: 12,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: alpha(theme.palette[color]?.main || theme.palette.primary.main, 0.1),
  color: theme.palette[color]?.main || theme.palette.primary.main,
}));

const AnimatedValue = styled(Typography)(({ theme }) => ({
  animation: `${countUp} 0.5s ease-out`,
}));

const TrendBadge = styled(Chip)(({ trend }) => ({
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 24,
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const ProgressContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

// ============================================
// MAIN COMPONENT
// ============================================

const StatsCard = ({
  title = 'Stat Title',
  value = '0',
  subtitle = null,
  icon = null,
  color = 'primary', // primary, secondary, success, error, warning, info
  variant = 'default', // default, gradient, outlined, minimal
  trend = null, // { value: 12, direction: 'up', label: 'vs last month' }
  progress = null, // { value: 75, label: 'of goal', color: 'success' }
  chart = null, // { data: [...], type: 'line' or 'area' }
  loading = false,
  onClick = null,
  menu = null,
  footer = null,
  prefix = '',
  suffix = '',
  animate = true,
  size = 'medium', // small, medium, large
  ...props
}) => {
  // Format value with prefix/suffix
  const formattedValue = `${prefix}${value}${suffix}`;

  // Get trend icon and color
  const getTrendIcon = () => {
    if (!trend) return null;
    
    switch (trend.direction) {
      case 'up':
        return <ArrowUpwardIcon fontSize="small" />;
      case 'down':
        return <ArrowDownwardIcon fontSize="small" />;
      case 'neutral':
        return <RemoveIcon fontSize="small" />;
      default:
        return null;
    }
  };

  const getTrendColor = () => {
    if (!trend) return 'default';
    
    switch (trend.direction) {
      case 'up':
        return trend.isPositive !== false ? 'success' : 'error';
      case 'down':
        return trend.isPositive !== false ? 'error' : 'success';
      case 'neutral':
        return 'default';
      default:
        return 'default';
    }
  };

  // Get size padding
  const getSizePadding = () => {
    switch (size) {
      case 'small':
        return 2;
      case 'large':
        return 4;
      case 'medium':
      default:
        return 3;
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <StyledCard variant={variant}>
        <CardContent sx={{ p: getSizePadding() }}>
          <Stack spacing={2}>
            <Skeleton variant="text" width="60%" height={24} />
            <Skeleton variant="text" width="40%" height={48} />
            <Skeleton variant="rectangular" width="100%" height={60} />
          </Stack>
        </CardContent>
      </StyledCard>
    );
  }

  return (
    <StyledCard
      variant={variant}
      onClick={onClick}
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        ...(variant === 'gradient' && {
          '& *': { color: 'inherit' },
        }),
      }}
      {...props}
    >
      <CardContent sx={{ p: getSizePadding() }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
                opacity: variant === 'gradient' ? 0.9 : 0.7,
                mb: 0.5,
              }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography
                variant="caption"
                sx={{
                  opacity: variant === 'gradient' ? 0.8 : 0.6,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>

          <Stack direction="row" spacing={0.5} alignItems="center">
            {icon && (
              <IconContainer color={color} sx={{ width: 48, height: 48 }}>
                {icon}
              </IconContainer>
            )}
            
            {menu && (
              <IconButton size="small" sx={{ opacity: 0.7 }}>
                <MoreVertIcon fontSize="small" />
              </IconButton>
            )}
          </Stack>
        </Box>

        {/* Value */}
        <AnimatedValue
          variant={size === 'large' ? 'h3' : size === 'small' ? 'h5' : 'h4'}
          sx={{
            fontWeight: 800,
            mb: 1,
            letterSpacing: '-0.5px',
          }}
        >
          {formattedValue}
        </AnimatedValue>

        {/* Trend */}
        {trend && (
          <Box sx={{ mb: chart || progress ? 2 : 0 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <TrendBadge
                icon={getTrendIcon()}
                label={`${trend.value}%`}
                size="small"
                color={getTrendColor()}
                trend={trend.direction}
              />
              {trend.label && (
                <Typography
                  variant="caption"
                  sx={{
                    opacity: variant === 'gradient' ? 0.8 : 0.6,
                    fontWeight: 500,
                  }}
                >
                  {trend.label}
                </Typography>
              )}
            </Stack>
          </Box>
        )}

        {/* Progress Bar */}
        {progress && (
          <ProgressContainer>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600, opacity: 0.7 }}>
                {progress.label || 'Progress'}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {progress.value}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={progress.value}
              color={progress.color || 'primary'}
              sx={{
                height: 6,
                borderRadius: 3,
                backgroundColor: variant === 'gradient' 
                  ? alpha('#fff', 0.2) 
                  : alpha('#000', 0.08),
              }}
            />
          </ProgressContainer>
        )}

        {/* Chart */}
        {chart && chart.data && (
          <Box sx={{ mt: 2, height: 60, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              {chart.type === 'area' ? (
                <AreaChart data={chart.data}>
                  <defs>
                    <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chart.color || '#667eea'} stopOpacity={0.4} />
                      <stop offset="100%" stopColor={chart.color || '#667eea'} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={chart.color || '#667eea'}
                    strokeWidth={2}
                    fill={`url(#gradient-${color})`}
                    animationDuration={1000}
                  />
                </AreaChart>
              ) : (
                <LineChart data={chart.data}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={chart.color || '#667eea'}
                    strokeWidth={2}
                    dot={false}
                    animationDuration={1000}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </Box>
        )}

        {/* Footer */}
        {footer && (
          <Box
            sx={{
              mt: 2,
              pt: 2,
              borderTop: 1,
              borderColor: variant === 'gradient' 
                ? alpha('#fff', 0.2) 
                : 'divider',
            }}
          >
            {footer}
          </Box>
        )}
      </CardContent>
    </StyledCard>
  );
};

// ============================================
// PRESET VARIANTS
// ============================================

// Simple Stats Card
export const SimpleStatsCard = ({ title, value, icon, color, ...props }) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      color={color}
      variant="default"
      {...props}
    />
  );
};

// Trend Stats Card
export const TrendStatsCard = ({
  title,
  value,
  icon,
  color,
  trendValue,
  trendDirection = 'up',
  trendLabel = 'vs last month',
  ...props
}) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      color={color}
      trend={{
        value: trendValue,
        direction: trendDirection,
        label: trendLabel,
      }}
      {...props}
    />
  );
};

// Progress Stats Card
export const ProgressStatsCard = ({
  title,
  value,
  icon,
  color,
  progressValue,
  progressLabel = 'of goal',
  ...props
}) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      color={color}
      progress={{
        value: progressValue,
        label: progressLabel,
        color: color,
      }}
      {...props}
    />
  );
};

// Chart Stats Card
export const ChartStatsCard = ({
  title,
  value,
  icon,
  color,
  chartData,
  chartType = 'line',
  ...props
}) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      color={color}
      chart={{
        data: chartData,
        type: chartType,
        color: props.chartColor,
      }}
      {...props}
    />
  );
};

// Gradient Stats Card
export const GradientStatsCard = ({ title, value, icon, trend, ...props }) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      variant="gradient"
      trend={trend}
      {...props}
    />
  );
};

// Compact Stats Card
export const CompactStatsCard = ({ title, value, icon, color, ...props }) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      color={color}
      size="small"
      variant="minimal"
      {...props}
    />
  );
};

// Clickable Stats Card
export const ClickableStatsCard = ({
  title,
  value,
  icon,
  color,
  onClick,
  footer,
  ...props
}) => {
  return (
    <StatsCard
      title={title}
      value={value}
      icon={icon}
      color={color}
      onClick={onClick}
      footer={
        footer || (
          <Typography
            variant="caption"
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            View Details →
          </Typography>
        )
      }
      {...props}
    />
  );
};

// Info Stats Card
export const InfoStatsCard = ({
  title,
  value,
  icon,
  color,
  info,
  ...props
}) => {
  return (
    <StatsCard
      title={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {title}
          <Tooltip title={info} arrow>
            <InfoIcon sx={{ fontSize: 16, opacity: 0.5, cursor: 'help' }} />
          </Tooltip>
        </Box>
      }
      value={value}
      icon={icon}
      color={color}
      {...props}
    />
  );
};

// Loading Stats Card
export const LoadingStatsCard = () => {
  return <StatsCard loading />;
};

export default StatsCard;