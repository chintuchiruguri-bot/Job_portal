// ================================================================
// NOTIFICATION BADGE COMPONENT
// Employer Dashboard - Badge Indicators
// Features: Multiple variants, Positions, Animations, Custom content
// ================================================================

import React from 'react';
import {
  Badge,
  Box,
  IconButton,
  Tooltip,
  Typography,
  alpha,
  keyframes,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Notifications as NotificationsIcon,
  Message as MessageIcon,
  Mail as MailIcon,
  Circle as DotIcon,
  FiberManualRecord as RecordIcon,
} from '@mui/icons-material';

// ============================================
// ANIMATIONS
// ============================================

const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const ping = keyframes`
  75%, 100% {
    transform: scale(2);
    opacity: 0;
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

const shimmer = keyframes`
  0% {
    background-position: -100% 0;
  }
  100% {
    background-position: 100% 0;
  }
`;

// ============================================
// STYLED COMPONENTS
// ============================================

const StyledBadge = styled(Badge)(({ theme, variant, animate }) => {
  const getColor = () => {
    switch (variant) {
      case 'error':
        return theme?.palette?.error?.main || '#d32f2f';
      case 'warning':
        return theme?.palette?.warning?.main || '#f57c00';
      case 'success':
        return theme?.palette?.success?.main || '#388e3c';
      case 'info':
        return theme?.palette?.info?.main || '#1976d2';
      case 'primary':
        return theme?.palette?.primary?.main || '#1976d2';
      case 'secondary':
        return theme?.palette?.secondary?.main || '#dc004e';
      default:
        return theme?.palette?.error?.main || '#d32f2f';
    }
  };

  return {
    '& .MuiBadge-badge': {
      backgroundColor: getColor(),
      color: theme?.palette?.common?.white || '#ffffff',
      fontWeight: 700,
      fontSize: '0.75rem',
      minWidth: 20,
      height: 20,
      padding: '0 6px',
      ...(animate === 'pulse' && {
        animation: `${pulse} 2s ease-in-out infinite`,
      }),
      ...(animate === 'bounce' && {
        animation: `${bounce} 1s ease-in-out infinite`,
      }),
    },
  };
});

const AnimatedDot = styled(Box)(({ theme, variant }) => {
  const getColor = () => {
    switch (variant) {
      case 'error':
        return theme?.palette?.error?.main || '#d32f2f';
      case 'warning':
        return theme?.palette?.warning?.main || '#f57c00';
      case 'success':
        return theme?.palette?.success?.main || '#388e3c';
      case 'info':
        return theme?.palette?.info?.main || '#1976d2';
      case 'primary':
        return theme?.palette?.primary?.main || '#1976d2';
      default:
        return theme?.palette?.error?.main || '#d32f2f';
    }
  };

  return {
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      backgroundColor: getColor(),
      animation: `${ping} 2s cubic-bezier(0, 0, 0.2, 1) infinite`,
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      backgroundColor: getColor(),
    },
  };
});

const GlowingBadge = styled(Badge)(({ theme, variant }) => {
  const getColor = () => {
    switch (variant) {
      case 'error':
        return theme?.palette?.error?.main || '#d32f2f';
      case 'warning':
        return theme?.palette?.warning?.main || '#f57c00';
      case 'success':
        return theme?.palette?.success?.main || '#388e3c';
      case 'info':
        return theme?.palette?.info?.main || '#1976d2';
      case 'primary':
        return theme?.palette?.primary?.main || '#1976d2';
      default:
        return theme?.palette?.error?.main || '#d32f2f';
    }
  };

  return {
    '& .MuiBadge-badge': {
      backgroundColor: getColor(),
      color: theme?.palette?.common?.white || '#ffffff',
      boxShadow: `0 0 0 2px ${theme?.palette?.background?.paper || '#ffffff'}, 0 0 8px ${alpha(getColor(), 0.6)}`,
      fontWeight: 700,
      animation: `${pulse} 2s ease-in-out infinite`,
    },
  };
});

const ShimmerBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    background: `linear-gradient(90deg, 
      ${theme?.palette?.error?.main || '#d32f2f'} 0%, 
      ${theme?.palette?.error?.light || '#ef5350'} 50%, 
      ${theme?.palette?.error?.main || '#d32f2f'} 100%)`,
    backgroundSize: '200% 100%',
    animation: `${shimmer} 2s linear infinite`,
    color: theme?.palette?.common?.white || '#ffffff',
    fontWeight: 700,
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================

const NotificationBadge = ({
  children,
  count = 0,
  max = 99,
  variant = 'error', // error, warning, success, info, primary, secondary
  showZero = false,
  invisible = false,
  animate = null, // null, 'pulse', 'bounce', 'glow', 'shimmer', 'ping'
  position = 'top-right', // top-right, top-left, bottom-right, bottom-left
  size = 'medium', // small, medium, large
  dot = false, // Show as dot instead of number
  tooltip = null,
  overlap = 'rectangular', // rectangular, circular
  onClick = null,
  ...props
}) => {
  // Determine badge content
  const badgeContent = dot ? ' ' : count > max ? `${max}+` : count;

  // Determine if badge should be shown
  const shouldShow = !invisible && (count > 0 || showZero);

  // Get anchor origin based on position
  const getAnchorOrigin = () => {
    switch (position) {
      case 'top-left':
        return { vertical: 'top', horizontal: 'left' };
      case 'bottom-right':
        return { vertical: 'bottom', horizontal: 'right' };
      case 'bottom-left':
        return { vertical: 'bottom', horizontal: 'left' };
      case 'top-right':
      default:
        return { vertical: 'top', horizontal: 'right' };
    }
  };

  // Get badge size styles
  const getBadgeSize = () => {
    switch (size) {
      case 'small':
        return { minWidth: 16, height: 16, fontSize: '0.625rem', padding: '0 4px' };
      case 'large':
        return { minWidth: 24, height: 24, fontSize: '0.875rem', padding: '0 8px' };
      case 'medium':
      default:
        return { minWidth: 20, height: 20, fontSize: '0.75rem', padding: '0 6px' };
    }
  };

  // Render different badge types based on animation
  const renderBadge = () => {
    const anchorOrigin = getAnchorOrigin();
    const badgeSize = getBadgeSize();

    // Ping animation (dot with ripple)
    if (animate === 'ping') {
      return (
        <Badge
          badgeContent={
            <AnimatedDot
              variant={variant}
              sx={{
                width: dot ? 8 : badgeSize.minWidth,
                height: dot ? 8 : badgeSize.height,
              }}
            />
          }
          anchorOrigin={anchorOrigin}
          overlap={overlap}
          invisible={!shouldShow}
          {...props}
        >
          {children}
        </Badge>
      );
    }

    // Glowing badge
    if (animate === 'glow') {
      return (
        <GlowingBadge
          badgeContent={badgeContent}
          max={max}
          showZero={showZero}
          variant={variant}
          anchorOrigin={anchorOrigin}
          overlap={overlap}
          invisible={!shouldShow}
          sx={{
            '& .MuiBadge-badge': badgeSize,
          }}
          {...props}
        >
          {children}
        </GlowingBadge>
      );
    }

    // Shimmer badge
    if (animate === 'shimmer') {
      return (
        <ShimmerBadge
          badgeContent={badgeContent}
          max={max}
          showZero={showZero}
          anchorOrigin={anchorOrigin}
          overlap={overlap}
          invisible={!shouldShow}
          sx={{
            '& .MuiBadge-badge': badgeSize,
          }}
          {...props}
        >
          {children}
        </ShimmerBadge>
      );
    }

    // Standard or animated (pulse, bounce)
    return (
      <StyledBadge
        badgeContent={badgeContent}
        max={max}
        showZero={showZero}
        variant={variant}
        animate={animate}
        anchorOrigin={anchorOrigin}
        overlap={overlap}
        invisible={!shouldShow}
        sx={{
          '& .MuiBadge-badge': badgeSize,
        }}
        {...props}
      >
        {children}
      </StyledBadge>
    );
  };

  const badge = renderBadge();

  // Wrap with tooltip if provided
  if (tooltip) {
    return (
      <Tooltip title={tooltip} arrow>
        {onClick ? (
          <Box component="span" onClick={onClick} sx={{ cursor: 'pointer' }}>
            {badge}
          </Box>
        ) : (
          badge
        )}
      </Tooltip>
    );
  }

  // Wrap with clickable box if onClick provided
  if (onClick) {
    return (
      <Box component="span" onClick={onClick} sx={{ cursor: 'pointer' }}>
        {badge}
      </Box>
    );
  }

  return badge;
};

// ============================================
// PRESET VARIANTS
// ============================================

// Notification Badge (with icon)
export const NotificationIconBadge = ({
  count = 0,
  onClick,
  tooltip = 'Notifications',
  ...props
}) => {
  return (
    <NotificationBadge
      count={count}
      variant="error"
      animate="pulse"
      tooltip={count > 0 ? `${count} new notifications` : tooltip}
      onClick={onClick}
      {...props}
    >
      <IconButton color="inherit">
        <NotificationsIcon />
      </IconButton>
    </NotificationBadge>
  );
};

// Message Badge
export const MessageBadge = ({
  count = 0,
  onClick,
  tooltip = 'Messages',
  ...props
}) => {
  return (
    <NotificationBadge
      count={count}
      variant="primary"
      animate="bounce"
      tooltip={count > 0 ? `${count} unread messages` : tooltip}
      onClick={onClick}
      {...props}
    >
      <IconButton color="inherit">
        <MessageIcon />
      </IconButton>
    </NotificationBadge>
  );
};

// Email Badge
export const EmailBadge = ({
  count = 0,
  onClick,
  tooltip = 'Emails',
  ...props
}) => {
  return (
    <NotificationBadge
      count={count}
      variant="info"
      animate="glow"
      tooltip={count > 0 ? `${count} new emails` : tooltip}
      onClick={onClick}
      {...props}
    >
      <IconButton color="inherit">
        <MailIcon />
      </IconButton>
    </NotificationBadge>
  );
};

// Status Dot Badge
export const StatusDotBadge = ({
  status = 'offline', // online, offline, busy, away
  children,
  size = 'medium',
  position = 'bottom-right',
  ...props
}) => {
  const getVariant = () => {
    switch (status) {
      case 'online':
        return 'success';
      case 'busy':
        return 'error';
      case 'away':
        return 'warning';
      case 'offline':
      default:
        return 'error';
    }
  };

  return (
    <NotificationBadge
      dot
      variant={getVariant()}
      animate="ping"
      position={position}
      size={size}
      overlap="circular"
      invisible={status === 'offline'}
      {...props}
    >
      {children}
    </NotificationBadge>
  );
};

// Custom Text Badge
export const TextBadge = ({
  text = 'NEW',
  children,
  variant = 'error',
  ...props
}) => {
  return (
    <Badge
      badgeContent={
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.625rem',
            fontWeight: 800,
            letterSpacing: 0.5,
          }}
        >
          {text}
        </Typography>
      }
      color={variant}
      {...props}
    >
      {children}
    </Badge>
  );
};

// Premium Badge
export const PremiumBadge = ({ children, ...props }) => {
  return (
    <Badge
      badgeContent="PRO"
      sx={{
        '& .MuiBadge-badge': {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          fontWeight: 800,
          fontSize: '0.625rem',
          letterSpacing: 0.5,
          padding: '0 6px',
          minWidth: 32,
          height: 18,
        },
      }}
      {...props}
    >
      {children}
    </Badge>
  );
};

// Count Badge (simple number)
export const CountBadge = ({
  count = 0,
  children,
  variant = 'primary',
  max = 999,
  ...props
}) => {
  return (
    <NotificationBadge
      count={count}
      max={max}
      variant={variant}
      showZero={false}
      {...props}
    >
      {children}
    </NotificationBadge>
  );
};

// New Item Badge
export const NewBadge = ({ children, show = true, ...props }) => {
  return (
    <Badge
      badgeContent="NEW"
      invisible={!show}
      sx={{
        '& .MuiBadge-badge': {
          backgroundColor: 'error.main',
          color: 'white',
          fontWeight: 800,
          fontSize: '0.625rem',
          letterSpacing: 0.5,
          padding: '0 6px',
          minWidth: 32,
          height: 18,
          animation: `${pulse} 2s ease-in-out infinite`,
        },
      }}
      {...props}
    >
      {children}
    </Badge>
  );
};

export default NotificationBadge;