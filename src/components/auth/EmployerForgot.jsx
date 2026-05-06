import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  InputAdornment,
  Link,
  Alert,
  Avatar,
  Fade,
  Zoom,
  Grow,
  CircularProgress,
  useTheme,
  useMediaQuery,
  alpha,
  IconButton,
  LinearProgress,
  Chip,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  Grid,
  Divider,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Email as EmailIcon,
  ArrowBack as BackIcon,
  ArrowForward as ForwardIcon,
  CheckCircle as CheckCircleIcon,
  LockReset as LockResetIcon,
  Send as SendIcon,
  VerifiedUser as VerifiedIcon,
  Timer as TimerIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Business as BusinessIcon,
  MarkEmailRead as MarkEmailReadIcon,
  Key as KeyIcon,
  Shield as ShieldIcon,
  Refresh as RefreshIcon,
  Celebration as CelebrationIcon,
  Login as LoginIcon,
  AlternateEmail as AlternateEmailIcon,
  Security as SecurityIcon,
  LockOpen as LockOpenIcon,
  Fingerprint as FingerprintIcon,
  TaskAlt as TaskAltIcon,
  ErrorOutline as ErrorOutlineIcon,
  Info as InfoIcon,
  VpnKey as VpnKeyIcon,
  PasswordOutlined as PasswordIcon,
  SyncLock as SyncLockIcon,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeInScale = keyframes`
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const gradientShift = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
`;

const rotateGlow = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const successBounce = keyframes`
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); opacity: 1; }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
`;

const typewriter = keyframes`
  from { width: 0; }
  to { width: 100%; }
`;

// ==================== DESIGN TOKENS ====================
const DESIGN_TOKENS = {
  colors: {
    primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
    secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
    success: { main: '#10b981', light: '#34d399', dark: '#059669' },
    warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
    info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2' },
  },
  gradients: {
    primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
    secondary: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #8b5cf6 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #6366f1 100%)',
    card: 'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(249,250,251,1) 100%)',
    dark: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)',
  },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
  shadows: {
    sm: '0 4px 12px rgba(0, 0, 0, 0.08)',
    md: '0 8px 24px rgba(0, 0, 0, 0.12)',
    lg: '0 16px 48px rgba(0, 0, 0, 0.16)',
    xl: '0 24px 64px rgba(0, 0, 0, 0.2)',
    glow: (color) => `0 0 40px ${alpha(color, 0.4)}`,
  },
};

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: DESIGN_TOKENS.gradients.background,
  backgroundSize: '400% 400%',
  animation: `${gradientShift} 15s ease infinite`,
  position: 'relative',
  overflow: 'hidden',
  padding: theme.spacing(3),
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 15% 25%, rgba(99, 102, 241, 0.2) 0%, transparent 45%),
      radial-gradient(circle at 85% 75%, rgba(139, 92, 246, 0.2) 0%, transparent 45%),
      radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 60%)
    `,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    opacity: 0.5,
  },
}));

const FloatingShape = styled(Box)(({ size, top, left, delay, shape }) => ({
  position: 'absolute',
  width: size,
  height: size,
  borderRadius: shape === 'circle' ? '50%' : shape === 'square' ? '20%' : '30% 70% 70% 30% / 30% 30% 70% 70%',
  background: 'rgba(255, 255, 255, 0.08)',
  backdropFilter: 'blur(5px)',
  top: top,
  left: left,
  animation: `${float} ${5 + delay}s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 0,
}));

const ForgotPasswordCard = styled(Paper)(({ theme }) => ({
  maxWidth: 480,
  width: '100%',
  borderRadius: DESIGN_TOKENS.borderRadius.xl,
  background: '#fff',
  boxShadow: '0 30px 80px rgba(0, 0, 0, 0.25)',
  position: 'relative',
  zIndex: 1,
  overflow: 'hidden',
  animation: `${fadeIn} 0.8s ease-out`,
}));

const CardHeader = styled(Box)(({ theme }) => ({
  background: DESIGN_TOKENS.gradients.primary,
  padding: theme.spacing(4, 4, 5),
  color: '#fff',
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -60,
    right: -60,
    width: 180,
    height: 180,
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -40,
    left: -40,
    width: 120,
    height: 120,
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '50%',
  },
}));

const CardBody = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
  },
}));

const IconContainer = styled(Box)(({ theme, variant }) => ({
  width: 90,
  height: 90,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
  position: 'relative',
  background: variant === 'success' 
    ? DESIGN_TOKENS.gradients.success 
    : 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(10px)',
  boxShadow: variant === 'success'
    ? `0 15px 40px ${alpha(DESIGN_TOKENS.colors.success.main, 0.4)}`
    : '0 10px 30px rgba(0, 0, 0, 0.1)',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: -3,
    borderRadius: '50%',
    background: variant === 'success'
      ? 'transparent'
      : 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)',
    zIndex: -1,
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: DESIGN_TOKENS.borderRadius.md,
    transition: 'all 0.3s ease',
    backgroundColor: alpha('#f8fafc', 0.5),
    '&:hover': {
      backgroundColor: '#fff',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: DESIGN_TOKENS.colors.primary.main,
      },
    },
    '&.Mui-focused': {
      backgroundColor: '#fff',
      boxShadow: `0 0 0 4px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: 2,
        borderColor: DESIGN_TOKENS.colors.primary.main,
      },
    },
  },
  '& .MuiInputLabel-root': {
    fontWeight: 500,
  },
}));

const OTPInput = styled(TextField)(({ theme, isError, isSuccess, isFilled }) => ({
  width: 54,
  '& .MuiOutlinedInput-root': {
    borderRadius: DESIGN_TOKENS.borderRadius.md,
    backgroundColor: isSuccess 
      ? alpha(DESIGN_TOKENS.colors.success.main, 0.08)
      : isError 
        ? alpha(DESIGN_TOKENS.colors.error.main, 0.08)
        : isFilled
          ? alpha(DESIGN_TOKENS.colors.primary.main, 0.05)
          : alpha('#f8fafc', 0.8),
    transition: 'all 0.3s ease',
    animation: isError ? `${shake} 0.5s ease` : 'none',
    '& input': {
      textAlign: 'center',
      fontSize: '1.6rem',
      fontWeight: 700,
      padding: '14px 8px',
      color: isSuccess 
        ? DESIGN_TOKENS.colors.success.main
        : isError 
          ? DESIGN_TOKENS.colors.error.main
          : DESIGN_TOKENS.colors.primary.dark,
    },
    '&.Mui-focused': {
      backgroundColor: '#fff',
      transform: 'scale(1.05)',
      boxShadow: `0 0 0 4px ${alpha(
        isError ? DESIGN_TOKENS.colors.error.main : DESIGN_TOKENS.colors.primary.main, 
        0.15
      )}`,
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: 2,
        borderColor: isError ? DESIGN_TOKENS.colors.error.main : DESIGN_TOKENS.colors.primary.main,
      },
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: isSuccess 
        ? DESIGN_TOKENS.colors.success.main
        : isError 
          ? DESIGN_TOKENS.colors.error.main
          : isFilled
            ? DESIGN_TOKENS.colors.primary.light
            : 'rgba(0,0,0,0.12)',
      borderWidth: isFilled ? 2 : 1,
    },
  },
}));

const PrimaryButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.75, 4),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  background: DESIGN_TOKENS.gradients.primary,
  color: '#fff',
  fontWeight: 700,
  fontSize: '1rem',
  textTransform: 'none',
  boxShadow: `0 8px 25px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.35)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
    transition: 'left 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: `0 12px 35px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.45)}`,
    '&::before': {
      left: '100%',
    },
  },
  '&:active': {
    transform: 'translateY(-1px)',
  },
  '&.Mui-disabled': {
    background: alpha('#000', 0.12),
    color: alpha('#000', 0.26),
    boxShadow: 'none',
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '0.95rem',
  color: DESIGN_TOKENS.colors.primary.main,
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
  },
}));

const StepIndicator = styled(Box)(({ theme, active, completed }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(1),
  marginBottom: theme.spacing(3),
}));

const StepDot = styled(Box)(({ active, completed }) => ({
  width: active ? 32 : 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: completed 
    ? DESIGN_TOKENS.colors.success.main
    : active 
      ? '#fff'
      : 'rgba(255, 255, 255, 0.3)',
  transition: 'all 0.4s ease',
  boxShadow: active ? '0 0 20px rgba(255,255,255,0.5)' : 'none',
}));

const TimerChip = styled(Chip)(({ theme }) => ({
  backgroundColor: alpha(DESIGN_TOKENS.colors.warning.main, 0.1),
  color: DESIGN_TOKENS.colors.warning.dark,
  fontWeight: 700,
  fontSize: '0.9rem',
  padding: theme.spacing(0.5, 1),
  '& .MuiChip-icon': {
    color: DESIGN_TOKENS.colors.warning.main,
  },
}));

const SuccessContainer = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  animation: `${fadeInScale} 0.6s ease-out`,
}));

const SuccessIconWrapper = styled(Box)(({ theme }) => ({
  width: 120,
  height: 120,
  borderRadius: '50%',
  background: DESIGN_TOKENS.gradients.success,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
  animation: `${successBounce} 0.8s ease-out`,
  boxShadow: `0 20px 50px ${alpha(DESIGN_TOKENS.colors.success.main, 0.4)}`,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: -8,
    borderRadius: '50%',
    border: `3px solid ${alpha(DESIGN_TOKENS.colors.success.main, 0.3)}`,
    animation: `${pulse} 2s ease-in-out infinite`,
  },
}));

const PasswordStrengthBar = styled(Box)(({ strength }) => {
  const colors = {
    weak: DESIGN_TOKENS.colors.error.main,
    medium: DESIGN_TOKENS.colors.warning.main,
    strong: DESIGN_TOKENS.colors.success.main,
  };
  
  return {
    height: 6,
    borderRadius: 3,
    backgroundColor: alpha('#000', 0.08),
    overflow: 'hidden',
    position: 'relative',
    '&::after': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: 0,
      height: '100%',
      width: `${strength}%`,
      backgroundColor: strength < 40 ? colors.weak : strength < 70 ? colors.medium : colors.strong,
      borderRadius: 3,
      transition: 'all 0.3s ease',
    },
  };
});

const RequirementItem = styled(Stack)(({ met }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  color: met ? DESIGN_TOKENS.colors.success.main : alpha('#000', 0.4),
  transition: 'all 0.3s ease',
  '& svg': {
    fontSize: 18,
  },
}));

// ==================== MAIN COMPONENT ====================
const EmployerForgotPassword = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Step Management: 1 = Email, 2 = OTP, 3 = New Password, 4 = Success
  const [step, setStep] = useState(1);
  
  // Form States
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // UI States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [otpVerified, setOtpVerified] = useState(false);

  // Refs for OTP inputs
  const otpRefs = useRef([]);

  // Countdown Timer Effect
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  // Format countdown time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Email validation
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Password strength calculator
  const getPasswordStrength = () => {
    if (!newPassword) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (newPassword.length >= 8) strength += 25;
    if (/[a-z]/.test(newPassword)) strength += 20;
    if (/[A-Z]/.test(newPassword)) strength += 20;
    if (/\d/.test(newPassword)) strength += 20;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(newPassword)) strength += 15;

    if (strength < 40) return { strength, label: 'Weak', color: DESIGN_TOKENS.colors.error.main };
    if (strength < 70) return { strength, label: 'Medium', color: DESIGN_TOKENS.colors.warning.main };
    return { strength: Math.min(strength, 100), label: 'Strong', color: DESIGN_TOKENS.colors.success.main };
  };

  const passwordStrength = getPasswordStrength();

  // Password requirements check
  const passwordRequirements = [
    { label: 'At least 8 characters', met: newPassword.length >= 8 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(newPassword) },
    { label: 'One lowercase letter', met: /[a-z]/.test(newPassword) },
    { label: 'One number', met: /\d/.test(newPassword) },
  ];

  // Handle Send OTP
  const handleSendOTP = async () => {
    setEmailError('');
    setError('');

    if (!email) {
      setEmailError('Email address is required');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStep(2);
      setCountdown(120); // 2 minutes
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP Input Change
  const handleOTPChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOTP = [...otp];
    newOTP[index] = value.slice(-1);
    setOtp(newOTP);
    setOtpError('');

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  // Handle OTP Key Down
  const handleOTPKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Handle OTP Paste
  const handleOTPPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOTP = [...pastedData.split(''), ...Array(6 - pastedData.length).fill('')].slice(0, 6);
    setOtp(newOTP);
    
    // Focus last filled input or first empty
    const lastFilledIndex = newOTP.findLastIndex((d) => d !== '');
    if (lastFilledIndex < 5) {
      otpRefs.current[lastFilledIndex + 1]?.focus();
    }
  };

  // Handle Verify OTP
  const handleVerifyOTP = async () => {
    setOtpError('');
    setError('');

    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setOtpError('Please enter the complete 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setOtpVerified(true);
      setTimeout(() => {
        setStep(3);
      }, 1000);
    } catch (err) {
      setOtpError('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Reset Password
  const handleResetPassword = async () => {
    setPasswordError('');
    setError('');

    if (!newPassword) {
      setPasswordError('Password is required');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
      setPasswordError('Password must include uppercase, lowercase, and number');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setStep(4);
    } catch (err) {
      setError('Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Navigate to login
  const handleBackToLogin = () => {
    navigate('/login/employer');
  };

  // ==================== RENDER STEP CONTENT ====================

  // Step 1: Enter Email
  const renderEmailStep = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={3}>
          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
              Enter Your Email
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              We'll send a 6-digit verification code to your registered email address.
            </Typography>
          </Box>

          <StyledTextField
            fullWidth
            label="Company Email Address"
            type="email"
            placeholder="company@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!emailError}
            helperText={emailError}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AlternateEmailIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </InputAdornment>
              ),
            }}
          />

          <Alert severity="info" sx={{ borderRadius: 2 }} icon={<InfoIcon />}>
            <Typography variant="body2">
              Make sure you have access to this email to receive the OTP.
            </Typography>
          </Alert>

          <PrimaryButton
            fullWidth
            onClick={handleSendOTP}
            disabled={loading || !email}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
          >
            {loading ? 'Sending OTP...' : 'Send Verification Code'}
          </PrimaryButton>

          <SecondaryButton
            fullWidth
            startIcon={<BackIcon />}
            onClick={handleBackToLogin}
          >
            Back to Login
          </SecondaryButton>
        </Stack>
      </Box>
    </Fade>
  );

  // Step 2: Enter OTP
  const renderOTPStep = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={4} alignItems="center">
          {/* OTP Icon */}
          <Avatar
            sx={{
              width: 80,
              height: 80,
              background: otpVerified ? DESIGN_TOKENS.gradients.success : DESIGN_TOKENS.gradients.primary,
              animation: otpVerified ? `${successBounce} 0.5s ease` : 'none',
            }}
          >
            {otpVerified ? (
              <TaskAltIcon sx={{ fontSize: 45 }} />
            ) : (
              <FingerprintIcon sx={{ fontSize: 45 }} />
            )}
          </Avatar>

          {/* Title */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {otpVerified ? 'OTP Verified!' : 'Enter Verification Code'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {otpVerified 
                ? 'Redirecting to password reset...' 
                : `We sent a 6-digit code to`}
            </Typography>
            {!otpVerified && (
              <Typography 
                variant="body1" 
                sx={{ 
                  fontWeight: 600, 
                  color: DESIGN_TOKENS.colors.primary.main,
                  mt: 0.5 
                }}
              >
                {email}
              </Typography>
            )}
          </Box>

          {!otpVerified && (
            <>
              {/* OTP Error */}
              {otpError && (
                <Alert severity="error" sx={{ width: '100%', borderRadius: 2 }}>
                  {otpError}
                </Alert>
              )}

              {/* OTP Inputs */}
              <Stack
                direction="row"
                spacing={1.5}
                justifyContent="center"
                onPaste={handleOTPPaste}
              >
                {otp.map((digit, index) => (
                  <OTPInput
                    key={index}
                    value={digit}
                    onChange={(e) => handleOTPChange(index, e.target.value)}
                    onKeyDown={(e) => handleOTPKeyDown(index, e)}
                    inputRef={(el) => (otpRefs.current[index] = el)}
                    inputProps={{ maxLength: 1 }}
                    isError={!!otpError}
                    isSuccess={otpVerified}
                    isFilled={!!digit}
                    disabled={loading}
                  />
                ))}
              </Stack>

              {/* Timer & Resend */}
              <Box sx={{ textAlign: 'center' }}>
                {countdown > 0 ? (
                  <TimerChip
                    icon={<TimerIcon />}
                    label={`Resend in ${formatTime(countdown)}`}
                  />
                ) : (
                  <Button
                    startIcon={<RefreshIcon />}
                    onClick={handleSendOTP}
                    disabled={loading}
                    sx={{ fontWeight: 600, textTransform: 'none' }}
                  >
                    Resend OTP
                  </Button>
                )}
              </Box>

              {/* Verify Button */}
              <PrimaryButton
                fullWidth
                onClick={handleVerifyOTP}
                disabled={loading || otp.join('').length !== 6}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <VerifiedIcon />}
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </PrimaryButton>

              {/* Change Email */}
              <Button
                variant="text"
                size="small"
                onClick={() => setStep(1)}
                sx={{ textTransform: 'none', color: 'text.secondary' }}
              >
                Wrong email? Change it
              </Button>
            </>
          )}
        </Stack>
      </Box>
    </Fade>
  );

  // Step 3: Create New Password
  const renderPasswordStep = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={3}>
          {/* Verified Badge */}
          <Stack direction="row" justifyContent="center" sx={{ mb: 1 }}>
            <Chip
              icon={<VerifiedIcon />}
              label="Email Verified"
              color="success"
              sx={{ fontWeight: 600 }}
            />
          </Stack>

          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* New Password */}
          <Box>
            <StyledTextField
              fullWidth
              label="New Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              error={!!passwordError}
              helperText={passwordError}
              disabled={loading}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <KeyIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Password Strength */}
            {newPassword && (
              <Box sx={{ mt: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Password Strength
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ fontWeight: 700, color: passwordStrength.color }}
                  >
                    {passwordStrength.label}
                  </Typography>
                </Stack>
                <PasswordStrengthBar strength={passwordStrength.strength} />
              </Box>
            )}
          </Box>

          {/* Confirm Password */}
          <StyledTextField
            fullWidth
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Re-enter your new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={loading}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Password Match Indicator */}
          {confirmPassword && (
            <Stack direction="row" alignItems="center" spacing={1}>
              {newPassword === confirmPassword ? (
                <>
                  <CheckCircleIcon sx={{ color: DESIGN_TOKENS.colors.success.main, fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: DESIGN_TOKENS.colors.success.main, fontWeight: 600 }}>
                    Passwords match
                  </Typography>
                </>
              ) : (
                <>
                  <ErrorOutlineIcon sx={{ color: DESIGN_TOKENS.colors.error.main, fontSize: 20 }} />
                  <Typography variant="body2" sx={{ color: DESIGN_TOKENS.colors.error.main, fontWeight: 600 }}>
                    Passwords don't match
                  </Typography>
                </>
              )}
            </Stack>
          )}

          {/* Password Requirements */}
          <Paper 
            variant="outlined" 
            sx={{ 
              p: 2, 
              borderRadius: 2, 
              bgcolor: alpha('#f8fafc', 0.5),
              borderColor: alpha('#000', 0.08),
            }}
          >
            <Typography 
              variant="caption" 
              sx={{ 
                fontWeight: 700, 
                color: 'text.secondary', 
                display: 'block', 
                mb: 1.5,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              Password Requirements
            </Typography>
            <Grid container spacing={1}>
              {passwordRequirements.map((req, idx) => (
                <Grid item xs={6} key={idx}>
                  <RequirementItem met={req.met}>
                    {req.met ? <CheckCircleIcon /> : <ErrorOutlineIcon />}
                    <Typography variant="caption" sx={{ fontWeight: req.met ? 600 : 400 }}>
                      {req.label}
                    </Typography>
                  </RequirementItem>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Reset Button */}
          <PrimaryButton
            fullWidth
            onClick={handleResetPassword}
            disabled={loading || !newPassword || !confirmPassword || newPassword !== confirmPassword}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SyncLockIcon />}
          >
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </PrimaryButton>
        </Stack>
      </Box>
    </Fade>
  );

  // Step 4: Success
  const renderSuccessStep = () => (
    <SuccessContainer>
      <Stack spacing={4} alignItems="center">
        {/* Success Icon */}
        <SuccessIconWrapper>
          <CelebrationIcon sx={{ fontSize: 60, color: '#fff' }} />
        </SuccessIconWrapper>

        {/* Success Message */}
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: DESIGN_TOKENS.colors.success.main }}>
            Password Reset Complete! 🎉
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Your password has been successfully changed. You can now login with your new password.
          </Typography>
        </Box>

        {/* Security Info */}
        <Paper 
          sx={{ 
            p: 2.5, 
            borderRadius: 2, 
            bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.05),
            border: `1px solid ${alpha(DESIGN_TOKENS.colors.success.main, 0.2)}`,
            width: '100%',
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.1) }}>
              <ShieldIcon sx={{ color: DESIGN_TOKENS.colors.success.main }} />
            </Avatar>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Account Secured
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Your account is now protected with your new password
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Login Button */}
        <PrimaryButton
          fullWidth
          onClick={handleBackToLogin}
          endIcon={<LoginIcon />}
        >
          Continue to Login
        </PrimaryButton>
      </Stack>
    </SuccessContainer>
  );

  // Get step icon for header
  const getStepIcon = () => {
    switch (step) {
      case 1: return <LockResetIcon sx={{ fontSize: 45 }} />;
      case 2: return <MarkEmailReadIcon sx={{ fontSize: 45 }} />;
      case 3: return <VpnKeyIcon sx={{ fontSize: 45 }} />;
      case 4: return <CelebrationIcon sx={{ fontSize: 45 }} />;
      default: return <LockResetIcon sx={{ fontSize: 45 }} />;
    }
  };

  // Get step title for header
  const getStepTitle = () => {
    switch (step) {
      case 1: return 'Reset Password';
      case 2: return 'Verify OTP';
      case 3: return 'Create New Password';
      case 4: return 'Success!';
      default: return 'Reset Password';
    }
  };

  return (
    <PageContainer>
      {/* Floating Decorative Shapes */}
      <FloatingShape size={120} top="8%" left="5%" delay={0} shape="circle" />
      <FloatingShape size={80} top="15%" left="85%" delay={1.5} shape="blob" />
      <FloatingShape size={100} top="70%" left="8%" delay={2} shape="square" />
      <FloatingShape size={60} top="75%" left="88%" delay={0.5} shape="circle" />
      <FloatingShape size={90} top="45%" left="92%" delay={1} shape="blob" />

      <Container maxWidth="sm">
        <ForgotPasswordCard>
          {/* Header */}
          <CardHeader>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              {/* Step Indicators */}
              <StepIndicator>
                {[1, 2, 3, 4].map((s) => (
                  <StepDot key={s} active={step === s} completed={step > s} />
                ))}
              </StepIndicator>

              {/* Icon */}
              <IconContainer variant={step === 4 ? 'success' : 'default'}>
                {getStepIcon()}
              </IconContainer>

              {/* Title */}
              <Typography variant="h5" sx={{ fontWeight: 800, mt: 2 }}>
                {getStepTitle()}
              </Typography>
              {step < 4 && (
                <Typography variant="body2" sx={{ opacity: 0.85, mt: 0.5 }}>
                  Employer Account Recovery
                </Typography>
              )}
            </Box>
          </CardHeader>

          {/* Body */}
          <CardBody>
            {step === 1 && renderEmailStep()}
            {step === 2 && renderOTPStep()}
            {step === 3 && renderPasswordStep()}
            {step === 4 && renderSuccessStep()}

            {/* Footer Links - Only show on steps 1-3 */}
            {step < 4 && (
              <Box 
                sx={{ 
                  mt: 4, 
                  pt: 3, 
                  borderTop: '1px solid', 
                  borderColor: 'divider', 
                  textAlign: 'center' 
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Don't have an account?{' '}
                  <Link
                    component={RouterLink}
                    to="/employer-signup"
                    underline="hover"
                    sx={{ fontWeight: 700, color: DESIGN_TOKENS.colors.primary.main }}
                  >
                    Sign Up Here
                  </Link>
                </Typography>
              </Box>
            )}
          </CardBody>
        </ForgotPasswordCard>
      </Container>
    </PageContainer>
  );
};

export default EmployerForgotPassword;