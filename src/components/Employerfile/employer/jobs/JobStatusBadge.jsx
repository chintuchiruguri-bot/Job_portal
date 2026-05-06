// ================================================================
// JOB STATUS BADGE COMPONENT
// Display status badges for job applications and postings
// Features: Multiple statuses, Colors, Variants, Icons, Animations
// ================================================================

import React from 'react';
import {
  Chip,
  Badge,
  Box,
  Tooltip,
  Typography,
  alpha,
  keyframes,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Visibility as ViewedIcon,
  Send as SubmittedIcon,
  HourglassEmpty as PendingIcon,
  Star as FeaturedIcon,
  TrendingUp as ActiveIcon,
  Pause as PausedIcon,
  Lock as ClosedIcon,
  Edit as DraftIcon,
  AccessTime as ExpiredIcon,
  Done as AcceptedIcon,
  Close as RejectedIcon,
  QuestionMark as UnknownIcon,
  Bookmark as SavedIcon,
  PersonSearch as ReviewingIcon,
  Event as InterviewIcon,
  Description as OfferIcon,
  Work as HiredIcon,
  Block as WithdrawnIcon,
  Archive as ArchivedIcon,
  Flag as FlagIcon,
} from '@mui/icons-material';

// ============================================
// ANIMATIONS
// ============================================

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const bounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
`;

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px currentColor;
  }
  50% {
    box-shadow: 0 0 20px currentColor;
  }
`;

// ============================================
// STATUS CONFIGURATIONS
// ============================================

const JOB_APPLICATION_STATUSES = {
  applied: {
    label: 'Applied',
    color: '#3b82f6', // Blue
    bgColor: '#dbeafe',
    icon: SubmittedIcon,
    description: 'Application submitted',
  },
  saved: {
    label: 'Saved',
    color: '#f59e0b', // Amber
    bgColor: '#fef3c7',
    icon: SavedIcon,
    description: 'Job saved for later',
  },
  viewed: {
    label: 'Viewed',
    color: '#8b5cf6', // Purple
    bgColor: '#ede9fe',
    icon: ViewedIcon,
    description: 'Employer viewed your application',
  },
  reviewing: {
    label: 'Under Review',
    color: '#06b6d4', // Cyan
    bgColor: '#cffafe',
    icon: ReviewingIcon,
    description: 'Application is being reviewed',
  },
  shortlisted: {
    label: 'Shortlisted',
    color: '#10b981', // Green
    bgColor: '#d1fae5',
    icon: CheckCircleIcon,
    description: 'Selected for next round',
  },
  interview: {
    label: 'Interview',
    color: '#f59e0b', // Orange
    bgColor: '#fef3c7',
    icon: InterviewIcon,
    description: 'Interview scheduled',
  },
  offer: {
    label: 'Offer Received',
    color: '#10b981', // Green
    bgColor: '#d1fae5',
    icon: OfferIcon,
    description: 'Job offer received',
  },
  accepted: {
    label: 'Accepted',
    color: '#059669', // Dark Green
    bgColor: '#a7f3d0',
    icon: AcceptedIcon,
    description: 'Offer accepted',
  },
  hired: {
    label: 'Hired',
    color: '#059669', // Dark Green
    bgColor: '#a7f3d0',
    icon: HiredIcon,
    description: 'Successfully hired',
  },
  rejected: {
    label: 'Rejected',
    color: '#ef4444', // Red
    bgColor: '#fecaca',
    icon: RejectedIcon,
    description: 'Application rejected',
  },
  withdrawn: {
    label: 'Withdrawn',
    color: '#6b7280', // Gray
    bgColor: '#e5e7eb',
    icon: WithdrawnIcon,
    description: 'Application withdrawn',
  },
  archived: {
    label: 'Archived',
    color: '#9ca3af', // Light Gray
    bgColor: '#f3f4f6',
    icon: ArchivedIcon,
    description: 'Archived application',
  },
  pending: {
    label: 'Pending',
    color: '#f59e0b', // Amber
    bgColor: '#fef3c7',
    icon: PendingIcon,
    description: 'Awaiting response',
  },
};

const JOB_POSTING_STATUSES = {
  active: {
    label: 'Active',
    color: '#10b981', // Green
    bgColor: '#d1fae5',
    icon: ActiveIcon,
    description: 'Job is active and accepting applications',
  },
  paused: {
    label: 'Paused',
    color: '#f59e0b', // Orange
    bgColor: '#fef3c7',
    icon: PausedIcon,
    description: 'Job posting is temporarily paused',
  },
  closed: {
    label: 'Closed',
    color: '#ef4444', // Red
    bgColor: '#fecaca',
    icon: ClosedIcon,
    description: 'Job posting is closed',
  },
  draft: {
    label: 'Draft',
    color: '#6b7280', // Gray
    bgColor: '#e5e7eb',
    icon: DraftIcon,
    description: 'Job posting is in draft',
  },
  expired: {
    label: 'Expired',
    color: '#9ca3af', // Light Gray
    bgColor: '#f3f4f6',
    icon: ExpiredIcon,
    description: 'Job posting has expired',
  },
  featured: {
    label: 'Featured',
    color: '#f59e0b', // Gold
    bgColor: '#fef3c7',
    icon: FeaturedIcon,
    description: 'Featured job posting',
  },
};

// ============================================
// STYLED COMPONENTS
// ============================================

const StyledChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'statusColor' && prop !== 'statusBgColor' && prop !== 'animate',
})(({ theme, statusColor, statusBgColor, animate }) => ({
  backgroundColor: statusBgColor,
  color: statusColor,
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 28,
  borderRadius: 14,
  border: `1.5px solid ${alpha(statusColor, 0.3)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: animate ? `${pulse} 2s ease-in-out infinite` : 'none',
  '& .MuiChip-icon': {
    color: statusColor,
    fontSize: 16,
  },
  '& .MuiChip-label': {
    paddingLeft: 8,
    paddingRight: 8,
  },
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(statusColor, 0.3)}`,
    backgroundColor: alpha(statusColor, 0.15),
  },
}));

const GlowingBadge = styled(Badge, {
  shouldForwardProp: (prop) => prop !== 'glowColor',
})(({ theme, glowColor }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: glowColor,
    color: glowColor,
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    animation: `${pulse} 2s ease-in-out infinite`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: `${pulse} 1.5s ease-in-out infinite`,
      border: `1px solid ${glowColor}`,
      content: '""',
    },
  },
}));

const ShimmerChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'statusColor' && prop !== 'statusBgColor',
})(({ theme, statusColor, statusBgColor }) => ({
  background: `linear-gradient(90deg, ${statusBgColor} 0%, ${alpha(statusColor, 0.3)} 50%, ${statusBgColor} 100%)`,
  backgroundSize: '200% 100%',
  animation: `${shimmer} 2s linear infinite`,
  color: statusColor,
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 28,
  borderRadius: 14,
  border: `1.5px solid ${alpha(statusColor, 0.3)}`,
  '& .MuiChip-icon': {
    color: statusColor,
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================

const JobStatusBadge = ({
  status,
  type = 'application', // 'application' or 'posting'
  variant = 'default', // 'default', 'outlined', 'shimmer', 'glow', 'minimal'
  size = 'medium', // 'small', 'medium', 'large'
  showIcon = true,
  showTooltip = true,
  animate = false,
  onClick,
  customLabel,
  customColor,
  customBgColor,
  customIcon,
  ...props
}) => {
  // Get status configuration
  const statusConfigs = type === 'application' ? JOB_APPLICATION_STATUSES : JOB_POSTING_STATUSES;
  const statusConfig = statusConfigs[status?.toLowerCase()] || {
    label: status || 'Unknown',
    color: '#6b7280',
    bgColor: '#e5e7eb',
    icon: UnknownIcon,
    description: 'Status unknown',
  };

  // Apply custom overrides
  const label = customLabel || statusConfig.label;
  const color = customColor || statusConfig.color;
  const bgColor = customBgColor || statusConfig.bgColor;
  const IconComponent = customIcon || statusConfig.icon;
  const description = statusConfig.description;

  // Size configurations
  const sizeConfig = {
    small: { height: 24, fontSize: '0.7rem', iconSize: 14 },
    medium: { height: 28, fontSize: '0.75rem', iconSize: 16 },
    large: { height: 32, fontSize: '0.85rem', iconSize: 18 },
  };

  const currentSize = sizeConfig[size];

  // Render based on variant
  const renderBadge = () => {
    const commonProps = {
      label: label,
      size: size === 'small' ? 'small' : 'medium',
      onClick: onClick,
      clickable: !!onClick,
      ...props,
    };

    const icon = showIcon ? <IconComponent sx={{ fontSize: currentSize.iconSize }} /> : null;

    switch (variant) {
      case 'outlined':
        return (
          <StyledChip
            {...commonProps}
            variant="outlined"
            icon={icon}
            statusColor={color}
            statusBgColor="transparent"
            animate={animate}
            sx={{
              height: currentSize.height,
              fontSize: currentSize.fontSize,
              borderColor: color,
              borderWidth: 2,
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: alpha(color, 0.08),
              },
            }}
          />
        );

      case 'shimmer':
        return (
          <ShimmerChip
            {...commonProps}
            icon={icon}
            statusColor={color}
            statusBgColor={bgColor}
            sx={{
              height: currentSize.height,
              fontSize: currentSize.fontSize,
            }}
          />
        );

      case 'glow':
        return (
          <StyledChip
            {...commonProps}
            icon={icon}
            statusColor={color}
            statusBgColor={bgColor}
            sx={{
              height: currentSize.height,
              fontSize: currentSize.fontSize,
              animation: `${glow} 2s ease-in-out infinite`,
            }}
          />
        );

      case 'minimal':
        return (
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              color: color,
              fontSize: currentSize.fontSize,
              fontWeight: 600,
              cursor: onClick ? 'pointer' : 'default',
              '&:hover': onClick ? {
                textDecoration: 'underline',
              } : {},
            }}
            onClick={onClick}
          >
            {showIcon && <IconComponent sx={{ fontSize: currentSize.iconSize }} />}
            <Typography variant="caption" fontWeight={600} sx={{ fontSize: currentSize.fontSize }}>
              {label}
            </Typography>
          </Box>
        );

      case 'dot':
        return (
          <GlowingBadge
            overlap="circular"
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            variant="dot"
            glowColor={color}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: color,
                fontSize: currentSize.fontSize,
                fontWeight: 600,
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                backgroundColor: alpha(color, 0.1),
                cursor: onClick ? 'pointer' : 'default',
              }}
              onClick={onClick}
            >
              {showIcon && <IconComponent sx={{ fontSize: currentSize.iconSize }} />}
              <Typography variant="caption" fontWeight={600} sx={{ fontSize: currentSize.fontSize }}>
                {label}
              </Typography>
            </Box>
          </GlowingBadge>
        );

      default: // 'default'
        return (
          <StyledChip
            {...commonProps}
            icon={icon}
            statusColor={color}
            statusBgColor={bgColor}
            animate={animate}
            sx={{
              height: currentSize.height,
              fontSize: currentSize.fontSize,
            }}
          />
        );
    }
  };

  const badge = renderBadge();

  // Wrap with tooltip if enabled
  if (showTooltip && description) {
    return (
      <Tooltip
        title={description}
        arrow
        placement="top"
        enterDelay={300}
      >
        {badge}
      </Tooltip>
    );
  }

  return badge;
};

// ============================================
// PRESET COMPONENTS FOR COMMON USE CASES
// ============================================

export const ApplicationStatusBadge = ({ status, ...props }) => (
  <JobStatusBadge type="application" status={status} {...props} />
);

export const JobPostingStatusBadge = ({ status, ...props }) => (
  <JobStatusBadge type="posting" status={status} {...props} />
);

export const ActiveJobBadge = (props) => (
  <JobStatusBadge type="posting" status="active" animate {...props} />
);

export const FeaturedJobBadge = (props) => (
  <JobStatusBadge type="posting" status="featured" variant="shimmer" {...props} />
);

export const HiredBadge = (props) => (
  <JobStatusBadge type="application" status="hired" variant="glow" {...props} />
);

export const InterviewBadge = (props) => (
  <JobStatusBadge type="application" status="interview" animate {...props} />
);

// ============================================
// STATUS LISTS FOR REFERENCE
// ============================================

export const APPLICATION_STATUS_LIST = Object.keys(JOB_APPLICATION_STATUSES);
export const POSTING_STATUS_LIST = Object.keys(JOB_POSTING_STATUSES);

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const getStatusColor = (status, type = 'application') => {
  const statusConfigs = type === 'application' ? JOB_APPLICATION_STATUSES : JOB_POSTING_STATUSES;
  return statusConfigs[status?.toLowerCase()]?.color || '#6b7280';
};

export const getStatusLabel = (status, type = 'application') => {
  const statusConfigs = type === 'application' ? JOB_APPLICATION_STATUSES : JOB_POSTING_STATUSES;
  return statusConfigs[status?.toLowerCase()]?.label || status;
};

export const isPositiveStatus = (status, type = 'application') => {
  const positiveStatuses = type === 'application'
    ? ['shortlisted', 'interview', 'offer', 'accepted', 'hired']
    : ['active', 'featured'];
  return positiveStatuses.includes(status?.toLowerCase());
};

export const isNegativeStatus = (status, type = 'application') => {
  const negativeStatuses = type === 'application'
    ? ['rejected', 'withdrawn', 'archived']
    : ['closed', 'expired'];
  return negativeStatuses.includes(status?.toLowerCase());
};

export default JobStatusBadge;