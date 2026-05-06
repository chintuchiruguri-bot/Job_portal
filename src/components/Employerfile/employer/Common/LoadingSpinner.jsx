// ================================================================
// LOADING SPINNER COMPONENT
// Employer Dashboard - Loading States
// Features: Multiple variants, Sizes, Colors, Overlay options
// ================================================================

import React from 'react';
import {
  Box,
  CircularProgress,
  LinearProgress,
  Typography,
  Backdrop,
  alpha,
  keyframes,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  HourglassEmpty as HourglassIcon,
  Sync as SyncIcon,
  CloudUpload as UploadIcon,
  CloudDownload as DownloadIcon,
} from '@mui/icons-material';

// ============================================
// ANIMATIONS
// ============================================

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.95); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const dots = keyframes`
  0%, 20% { content: '.'; }
  40% { content: '..'; }
  60%, 100% { content: '...'; }
`;

// ============================================
// STYLED COMPONENTS
// ============================================

const SpinnerContainer = styled(Box)(({ theme, fullscreen }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(2),
  ...(fullscreen && {
    minHeight: '100vh',
    width: '100%',
  }),
}));

const RotatingIcon = styled(Box)(({ theme }) => ({
  animation: `${rotate} 2s linear infinite`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.primary.main,
}));

const PulsingBox = styled(Box)(({ theme }) => ({
  animation: `${pulse} 1.5s ease-in-out infinite`,
}));

const BouncingDot = styled(Box)(({ theme, delay }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  backgroundColor: theme.palette.primary.main,
  animation: `${bounce} 1.4s ease-in-out ${delay}s infinite`,
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  '&::after': {
    content: '"."',
    animation: `${dots} 1.5s steps(1, end) infinite`,
  },
}));

// ============================================
// LOADING VARIANTS
// ============================================

// 1. Circular Spinner (Default)
export const CircularSpinner = ({ 
  size = 40, 
  color = 'primary',
  thickness = 4,
  text = null,
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <CircularProgress size={size} thickness={thickness} color={color} />
      {text && (
        <Typography variant="body2" color="text.secondary">
          {text}
        </Typography>
      )}
    </Box>
  );
};

// 2. Linear Progress Bar
export const LinearSpinner = ({ 
  text = null,
  value = null,
  color = 'primary',
}) => {
  return (
    <Box sx={{ width: '100%' }}>
      {text && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {text}
        </Typography>
      )}
      <LinearProgress 
        variant={value !== null ? 'determinate' : 'indeterminate'} 
        value={value}
        color={color}
      />
      {value !== null && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
          {Math.round(value)}%
        </Typography>
      )}
    </Box>
  );
};

// 3. Bouncing Dots
export const BouncingDots = ({ color = 'primary' }) => {
  return (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', justifyContent: 'center' }}>
      <BouncingDot delay={0} />
      <BouncingDot delay={0.2} />
      <BouncingDot delay={0.4} />
    </Box>
  );
};

// 4. Rotating Icon
export const RotatingIconSpinner = ({ 
  icon = <SyncIcon sx={{ fontSize: 40 }} />,
  text = null,
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <RotatingIcon>{icon}</RotatingIcon>
      {text && (
        <Typography variant="body2" color="text.secondary">
          {text}
        </Typography>
      )}
    </Box>
  );
};

// 5. Pulsing Spinner
export const PulsingSpinner = ({ 
  size = 60,
  color = 'primary',
  text = null,
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <PulsingBox>
        <Box
          sx={{
            width: size,
            height: size,
            borderRadius: '50%',
            background: (theme) => `linear-gradient(135deg, ${theme.palette[color].main} 0%, ${theme.palette[color].dark} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
          }}
        >
          <HourglassIcon sx={{ fontSize: size * 0.5 }} />
        </Box>
      </PulsingBox>
      {text && (
        <Typography variant="body2" color="text.secondary">
          {text}
        </Typography>
      )}
    </Box>
  );
};

// 6. Skeleton Loader (for content loading)
export const SkeletonLoader = ({ 
  lines = 3,
  height = 20,
  width = '100%',
}) => {
  return (
    <Box sx={{ width }}>
      {Array.from({ length: lines }).map((_, index) => (
        <Box
          key={index}
          sx={{
            height,
            width: index === lines - 1 ? '80%' : '100%',
            borderRadius: 1,
            mb: 1,
            background: (theme) => `linear-gradient(90deg, 
              ${alpha(theme.palette.grey[300], 0.5)} 0%, 
              ${alpha(theme.palette.grey[200], 0.5)} 50%, 
              ${alpha(theme.palette.grey[300], 0.5)} 100%)`,
            backgroundSize: '200% 100%',
            animation: `${keyframes`
              0% { background-position: 200% 0; }
              100% { background-position: -200% 0; }
            `} 1.5s ease-in-out infinite`,
          }}
        />
      ))}
    </Box>
  );
};

// ============================================
// MAIN COMPONENT WITH VARIANTS
// ============================================

const LoadingSpinner = ({
  variant = 'circular', // circular, linear, dots, rotating, pulsing, skeleton
  size = 'medium', // small, medium, large
  color = 'primary',
  text = null,
  fullscreen = false,
  overlay = false,
  transparent = false,
  progress = null, // for determinate progress (0-100)
  icon = null,
  ...props
}) => {
  // Size mapping
  const sizeMap = {
    small: 32,
    medium: 40,
    large: 60,
  };

  const spinnerSize = typeof size === 'number' ? size : sizeMap[size];

  // Render appropriate spinner variant
  const renderSpinner = () => {
    switch (variant) {
      case 'linear':
        return <LinearSpinner text={text} value={progress} color={color} />;
      
      case 'dots':
        return (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <BouncingDots color={color} />
            {text && (
              <LoadingText variant="body2" color="text.secondary">
                {text}
              </LoadingText>
            )}
          </Box>
        );
      
      case 'rotating':
        return <RotatingIconSpinner icon={icon || <SyncIcon sx={{ fontSize: spinnerSize }} />} text={text} />;
      
      case 'pulsing':
        return <PulsingSpinner size={spinnerSize} color={color} text={text} />;
      
      case 'skeleton':
        return <SkeletonLoader />;
      
      case 'circular':
      default:
        return <CircularSpinner size={spinnerSize} color={color} text={text} />;
    }
  };

  // Overlay variant
  if (overlay) {
    return (
      <Backdrop
        open
        sx={{
          color: '#fff',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: transparent ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.7)',
        }}
        {...props}
      >
        <SpinnerContainer>
          {renderSpinner()}
        </SpinnerContainer>
      </Backdrop>
    );
  }

  // Regular variant
  return (
    <SpinnerContainer fullscreen={fullscreen} {...props}>
      {renderSpinner()}
    </SpinnerContainer>
  );
};

// ============================================
// SPECIALIZED LOADING COMPONENTS
// ============================================

// Page Loading
export const PageLoader = ({ text = 'Loading page...' }) => {
  return (
    <LoadingSpinner
      variant="circular"
      size="large"
      text={text}
      fullscreen
    />
  );
};

// Overlay Loading
export const OverlayLoader = ({ text = 'Loading...', transparent = false }) => {
  return (
    <LoadingSpinner
      variant="circular"
      size="large"
      text={text}
      overlay
      transparent={transparent}
    />
  );
};

// Button Loading
export const ButtonLoader = ({ size = 20 }) => {
  return <CircularProgress size={size} color="inherit" />;
};

// Upload Loading
export const UploadLoader = ({ progress = null, text = 'Uploading...' }) => {
  return (
    <Box sx={{ width: '100%', maxWidth: 400 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <RotatingIcon>
          <UploadIcon sx={{ fontSize: 40 }} />
        </RotatingIcon>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            {text}
          </Typography>
          <LinearProgress 
            variant={progress !== null ? 'determinate' : 'indeterminate'} 
            value={progress}
            color="primary"
          />
        </Box>
      </Box>
      {progress !== null && (
        <Typography variant="caption" color="text.secondary" align="center" display="block">
          {Math.round(progress)}% complete
        </Typography>
      )}
    </Box>
  );
};

// Download Loading
export const DownloadLoader = ({ progress = null, text = 'Downloading...' }) => {
  return (
    <Box sx={{ width: '100%', maxWidth: 400 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <RotatingIcon>
          <DownloadIcon sx={{ fontSize: 40 }} />
        </RotatingIcon>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            {text}
          </Typography>
          <LinearProgress 
            variant={progress !== null ? 'determinate' : 'indeterminate'} 
            value={progress}
            color="success"
          />
        </Box>
      </Box>
      {progress !== null && (
        <Typography variant="caption" color="text.secondary" align="center" display="block">
          {Math.round(progress)}% complete
        </Typography>
      )}
    </Box>
  );
};

// Processing Loading
export const ProcessingLoader = ({ text = 'Processing...' }) => {
  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <PulsingSpinner size={80} text={text} />
    </Box>
  );
};

// Inline Loading (for tables, lists)
export const InlineLoader = ({ text = 'Loading...' }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2 }}>
      <CircularProgress size={24} />
      <Typography variant="body2" color="text.secondary">
        {text}
      </Typography>
    </Box>
  );
};

// Card Loading Placeholder
export const CardLoader = () => {
  return (
    <Box sx={{ p: 2 }}>
      <SkeletonLoader lines={4} height={24} />
    </Box>
  );
};

// Table Loading Placeholder
export const TableLoader = ({ rows = 5, columns = 4 }) => {
  return (
    <Box sx={{ width: '100%' }}>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <Box key={rowIndex} sx={{ display: 'flex', gap: 2, mb: 2 }}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <SkeletonLoader key={colIndex} lines={1} height={40} width="100%" />
          ))}
        </Box>
      ))}
    </Box>
  );
};

export default LoadingSpinner;