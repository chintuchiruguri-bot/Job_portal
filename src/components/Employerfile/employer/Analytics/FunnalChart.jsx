// ================================================================
// FUNNEL CHART - ANALYTICS COMPONENT
// Conversion funnel visualization with stages and metrics
// Features: Multiple stages, Drop-off rates, Conversion rates, Tooltips
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  Chip,
  Tooltip,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  TrendingDown as DropIcon,
  TrendingUp as ConversionIcon,
  MoreVert as MoreIcon,
  Info as InfoIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled Components
const FunnelContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
  height: '100%',
}));

const FunnelStage = styled(Box)(({ theme, color, width, isActive }) => ({
  position: 'relative',
  margin: '0 auto',
  height: 80,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: alpha(color || theme.palette.primary.main, isActive ? 0.2 : 0.1),
  border: `2px solid ${alpha(color || theme.palette.primary.main, isActive ? 0.5 : 0.2)}`,
  borderRadius: 8,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)',
  width: `${width}%`,
  '&:hover': {
    backgroundColor: alpha(color || theme.palette.primary.main, 0.3),
    borderColor: alpha(color || theme.palette.primary.main, 0.7),
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color || theme.palette.primary.main, 0.25)}`,
  },
  [theme.breakpoints.down('sm')]: {
    height: 70,
    clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
  },
}));

const StageContent = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
  textAlign: 'center',
  width: '100%',
  padding: theme.spacing(0, 2),
}));

const DropOffIndicator = styled(Box)(({ theme }) => ({
  position: 'absolute',
  right: -40,
  top: '50%',
  transform: 'translateY(-50%)',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  [theme.breakpoints.down('sm')]: {
    right: -30,
  },
}));

const FunnelChart = ({
  // Data
  stages = [],
  // stages format: [{ name: string, value: number, color: string, description: string }]
  
  // Display Options
  title = 'Conversion Funnel',
  showPercentages = true,
  showDropOff = true,
  showConversionRate = true,
  
  // Colors
  colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'],
  
  // Interactions
  onStageClick = null,
  actions = [],
  
  // Style
  height = 'auto',
  variant = 'default', // 'default' | 'minimal' | 'detailed'
  
  ...rest
}) => {
  const theme = useTheme();
  const [activeStage, setActiveStage] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  // Calculate metrics
  const calculateMetrics = () => {
    if (!stages || stages.length === 0) return [];

    const totalUsers = stages[0]?.value || 0;
    
    return stages.map((stage, index) => {
      const currentValue = stage.value;
      const previousValue = index > 0 ? stages[index - 1].value : totalUsers;
      
      // Percentage of total
      const percentageOfTotal = totalUsers > 0 ? (currentValue / totalUsers) * 100 : 0;
      
      // Drop-off from previous stage
      const dropOff = index > 0 ? previousValue - currentValue : 0;
      const dropOffPercentage = previousValue > 0 ? (dropOff / previousValue) * 100 : 0;
      
      // Conversion rate from previous stage
      const conversionRate = previousValue > 0 ? (currentValue / previousValue) * 100 : 100;
      
      // Overall conversion rate (from first stage)
      const overallConversion = totalUsers > 0 ? (currentValue / totalUsers) * 100 : 0;
      
      return {
        ...stage,
        index,
        percentageOfTotal,
        dropOff,
        dropOffPercentage,
        conversionRate,
        overallConversion,
        width: 100 - (index * (80 / stages.length)), // Decreasing width for funnel shape
      };
    });
  };

  const metricsData = calculateMetrics();

  // Handle stage click
  const handleStageClick = (stage) => {
    setActiveStage(stage.index);
    if (onStageClick) {
      onStageClick(stage);
    }
  };

  // Format number
  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  // Handle menu
  const handleMenuOpen = (event) => {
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

  // Get stage color
  const getStageColor = (index) => {
    if (metricsData[index]?.color) return metricsData[index].color;
    return colors[index % colors.length];
  };

  // Minimal Variant
  if (variant === 'minimal') {
    return (
      <FunnelContainer {...rest}>
        <Stack spacing={1}>
          {metricsData.map((stage, index) => (
            <Box
              key={index}
              onClick={() => handleStageClick(stage)}
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: alpha(getStageColor(index), 0.1),
                border: `2px solid ${alpha(getStageColor(index), activeStage === index ? 0.5 : 0.2)}`,
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  bgcolor: alpha(getStageColor(index), 0.2),
                  borderColor: alpha(getStageColor(index), 0.6),
                },
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="body2" fontWeight={600}>
                  {stage.name}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="h6" fontWeight={700}>
                    {formatNumber(stage.value)}
                  </Typography>
                  {showPercentages && (
                    <Chip
                      label={`${stage.percentageOfTotal.toFixed(1)}%`}
                      size="small"
                      sx={{
                        bgcolor: alpha(getStageColor(index), 0.2),
                        color: getStageColor(index),
                        fontWeight: 700,
                      }}
                    />
                  )}
                </Stack>
              </Stack>
            </Box>
          ))}
        </Stack>
      </FunnelContainer>
    );
  }

  // Default/Detailed Variant
  return (
    <FunnelContainer {...rest}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="h6" fontWeight={700}>
            {title}
          </Typography>
          <Tooltip
            title="Conversion funnel shows how users progress through different stages"
            arrow
          >
            <InfoIcon sx={{ fontSize: 18, color: 'text.secondary', cursor: 'help' }} />
          </Tooltip>
        </Stack>
        
        {actions.length > 0 && (
          <>
            <IconButton size="small" onClick={handleMenuOpen}>
              <MoreIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
              {actions.map((action, index) => (
                <MenuItem key={index} onClick={() => handleActionClick(action)}>
                  {action.icon}
                  <Typography sx={{ ml: 1 }}>{action.label}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </>
        )}
      </Stack>

      {/* Summary Stats */}
      {variant === 'detailed' && metricsData.length > 0 && (
        <Stack
          direction="row"
          spacing={3}
          sx={{
            mb: 3,
            p: 2,
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            borderRadius: 2,
          }}
        >
          <Box>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Starting Users
            </Typography>
            <Typography variant="h5" fontWeight={900}>
              {formatNumber(metricsData[0].value)}
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Converted Users
            </Typography>
            <Typography variant="h5" fontWeight={900} color="success.main">
              {formatNumber(metricsData[metricsData.length - 1].value)}
            </Typography>
          </Box>
          <Divider orientation="vertical" flexItem />
          <Box>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Overall Rate
            </Typography>
            <Typography variant="h5" fontWeight={900} color="primary.main">
              {metricsData[metricsData.length - 1].overallConversion.toFixed(1)}%
            </Typography>
          </Box>
        </Stack>
      )}

      {/* Funnel Stages */}
      <Stack spacing={2} sx={{ position: 'relative', py: 2 }}>
        {metricsData.map((stage, index) => (
          <Box key={index} sx={{ position: 'relative' }}>
            <Tooltip
              title={
                <Box>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {stage.name}
                  </Typography>
                  {stage.description && (
                    <Typography variant="caption" display="block" sx={{ mb: 1 }}>
                      {stage.description}
                    </Typography>
                  )}
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="caption" display="block">
                    Users: {stage.value.toLocaleString()}
                  </Typography>
                  <Typography variant="caption" display="block">
                    % of Total: {stage.percentageOfTotal.toFixed(1)}%
                  </Typography>
                  {index > 0 && (
                    <>
                      <Typography variant="caption" display="block" color="success.main">
                        Conversion Rate: {stage.conversionRate.toFixed(1)}%
                      </Typography>
                      <Typography variant="caption" display="block" color="error.main">
                        Drop-off: {stage.dropOff.toLocaleString()} ({stage.dropOffPercentage.toFixed(1)}%)
                      </Typography>
                    </>
                  )}
                </Box>
              }
              arrow
              placement="left"
            >
              <FunnelStage
                color={getStageColor(index)}
                width={stage.width}
                isActive={activeStage === index}
                onClick={() => handleStageClick(stage)}
              >
                <StageContent>
                  <Typography variant="body2" fontWeight={700} sx={{ mb: 0.5 }}>
                    {stage.name}
                  </Typography>
                  <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                    <Typography variant="h6" fontWeight={900}>
                      {formatNumber(stage.value)}
                    </Typography>
                    {showPercentages && (
                      <Typography variant="caption" fontWeight={700} color="text.secondary">
                        ({stage.percentageOfTotal.toFixed(1)}%)
                      </Typography>
                    )}
                  </Stack>
                  {showConversionRate && index > 0 && (
                    <Typography variant="caption" color="success.main" fontWeight={700}>
                      {stage.conversionRate.toFixed(1)}% converted
                    </Typography>
                  )}
                </StageContent>

                {/* Drop-off Indicator */}
                {showDropOff && index > 0 && (
                  <DropOffIndicator>
                    <Chip
                      icon={<DropIcon sx={{ fontSize: 14 }} />}
                      label={`${stage.dropOffPercentage.toFixed(1)}%`}
                      size="small"
                      color="error"
                      variant="outlined"
                      sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                    />
                  </DropOffIndicator>
                )}
              </FunnelStage>
            </Tooltip>

            {/* Connector Arrow */}
            {index < metricsData.length - 1 && (
              <Box
                sx={{
                  width: 0,
                  height: 0,
                  margin: '8px auto',
                  borderLeft: '8px solid transparent',
                  borderRight: '8px solid transparent',
                  borderTop: `12px solid ${alpha(getStageColor(index + 1), 0.3)}`,
                }}
              />
            )}
          </Box>
        ))}
      </Stack>

      {/* Legend */}
      {variant === 'detailed' && (
        <Stack
          direction="row"
          spacing={3}
          justifyContent="center"
          sx={{ mt: 3, pt: 3, borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <ConversionIcon sx={{ fontSize: 18, color: 'success.main' }} />
            <Typography variant="caption" color="text.secondary">
              Conversion Rate
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <DropIcon sx={{ fontSize: 18, color: 'error.main' }} />
            <Typography variant="caption" color="text.secondary">
              Drop-off Rate
            </Typography>
          </Stack>
        </Stack>
      )}
    </FunnelContainer>
  );
};

export default FunnelChart;