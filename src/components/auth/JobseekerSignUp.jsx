// ================================================================
// JOBSEEKER REGISTRATION PAGE - PREMIUM EDITION
// Professional UI with OTP Verification for Email & Phone
// 4-Step Wizard | Real-time Validation | Modern Design
// Version: 7.0 - Premium Professional Edition
// ================================================================

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  InputAdornment,
  Divider,
  Link,
  Alert,
  Checkbox,
  FormControlLabel,
  Chip,
  Avatar,
  Card,
  CardContent,
  CircularProgress,
  useTheme,
  useMediaQuery,
  alpha,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  Fade,
  Zoom,
  Slide,
  Grow,
  LinearProgress,
  Grid,
  Badge,
  AvatarGroup,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Lock as LockIcon,
  CheckCircle as CheckCircleIcon,
  Google as GoogleIcon,
  LinkedIn as LinkedInIcon,
  GitHub as GitHubIcon,
  Apple as AppleIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  Verified as VerifiedIcon,
  Security as SecurityIcon,
  Timer as TimerIcon,
  Refresh as RefreshIcon,
  Celebration as CelebrationIcon,
  Info as InfoIcon,
  ErrorOutline as ErrorOutlineIcon,
  MarkEmailRead as MarkEmailReadIcon,
  PhoneAndroid as PhoneAndroidIcon,
  Key as KeyIcon,
  Badge as BadgeIcon,
  AccountCircle as AccountCircleIcon,
  AlternateEmail as AlternateEmailIcon,
  ContactPhone as ContactPhoneIcon,
  Smartphone as SmartphoneIcon,
  VerifiedUser as VerifiedUserIcon,
  TaskAlt as TaskAltIcon,
  Fingerprint as FingernrintIcon,
  Shield as ShieldIcon,
  Rocket as RocketIcon,
  AutoAwesome as AutoAwesomeIcon,
  EmojiEvents as EmojiEventsIcon,
  Psychology as PsychologyIcon,
  Speed as SpeedIcon,
  TrendingUp as TrendingUpIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Star as StarIcon,
  StarOutline as StarOutlineIcon,
  BusinessCenter as BusinessCenterIcon,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeInScale = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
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
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
`;

const successBounce = keyframes`
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
`;

// ==================== DESIGN TOKENS ====================
const DESIGN_TOKENS = {
  colors: {
    primary: { main: '#667eea', light: '#818cf8', dark: '#5a67d8' },
    secondary: { main: '#764ba2', light: '#9f7aea', dark: '#6b46c1' },
    success: { main: '#10b981', light: '#34d399', dark: '#059669' },
    warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
    info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2' },
  },
  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    secondary: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #9f7aea 100%)',
  },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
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
      radial-gradient(circle at 10% 20%, rgba(102, 126, 234, 0.2) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(118, 75, 162, 0.2) 0%, transparent 40%),
      radial-gradient(circle at 50% 50%, rgba(159, 122, 234, 0.15) 0%, transparent 60%)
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

const FloatingShape = styled(Box)(({ size, top, left, delay }) => ({
  position: 'absolute',
  width: size,
  height: size,
  borderRadius: '50%',
  background: 'rgba(255, 255, 255, 0.1)',
  top: top,
  left: left,
  animation: `${float} ${4 + delay}s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 0,
}));

const FloatingIcon = styled(Box)(({ delay }) => ({
  position: 'absolute',
  animation: `${float} ${5 + delay}s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  opacity: 0.15,
  pointerEvents: 'none',
}));

const RegistrationCard = styled(Paper)(({ theme }) => ({
  maxWidth: 580,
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
  padding: theme.spacing(4),
  color: '#fff',
  textAlign: 'center',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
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
      boxShadow: `0 0 0 3px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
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

const OTPInput = styled(TextField)(({ theme, isError, isSuccess }) => ({
  width: 52,
  '& .MuiOutlinedInput-root': {
    borderRadius: DESIGN_TOKENS.borderRadius.md,
    backgroundColor: isSuccess 
      ? alpha(DESIGN_TOKENS.colors.success.main, 0.05) 
      : isError 
        ? alpha(DESIGN_TOKENS.colors.error.main, 0.05)
        : alpha('#f8fafc', 0.8),
    transition: 'all 0.3s ease',
    animation: isError ? `${shake} 0.5s ease` : 'none',
    '& input': {
      textAlign: 'center',
      fontSize: '1.5rem',
      fontWeight: 700,
      padding: '14px 8px',
      color: isSuccess 
        ? DESIGN_TOKENS.colors.success.main 
        : isError 
          ? DESIGN_TOKENS.colors.error.main 
          : theme.palette.text.primary,
    },
    '&.Mui-focused': {
      backgroundColor: '#fff',
      transform: 'scale(1.05)',
      boxShadow: `0 0 0 3px ${alpha(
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
          : 'rgba(0,0,0,0.15)',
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
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 12px 35px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.45)}`,
  },
  '&:active': {
    transform: 'translateY(0)',
  },
  '&.Mui-disabled': {
    background: alpha('#000', 0.12),
    color: alpha('#000', 0.26),
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.75, 4),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '1rem',
  border: `2px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.3)}`,
  color: DESIGN_TOKENS.colors.primary.main,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: DESIGN_TOKENS.colors.primary.main,
    backgroundColor: alpha(DESIGN_TOKENS.colors.primary.main, 0.05),
  },
}));

const SocialButton = styled(Button)(({ theme, provider }) => {
  const colors = {
    google: { bg: '#fff', hover: '#f8f8f8', text: '#ea4335', border: '#ea4335' },
    linkedin: { bg: '#0077b5', hover: '#006699', text: '#fff', border: '#0077b5' },
    github: { bg: '#24292e', hover: '#1a1e22', text: '#fff', border: '#24292e' },
    apple: { bg: '#000', hover: '#333', text: '#fff', border: '#000' },
  };
  const c = colors[provider] || colors.google;
  
  return {
    borderRadius: DESIGN_TOKENS.borderRadius.md,
    padding: theme.spacing(1.5),
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '0.95rem',
    backgroundColor: c.bg,
    color: c.text,
    border: `2px solid ${alpha(c.border, 0.3)}`,
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: c.hover,
      borderColor: c.border,
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    },
  };
});

const StepIconContainer = styled(Box)(({ active, completed }) => ({
  width: 44,
  height: 44,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: completed 
    ? DESIGN_TOKENS.gradients.success 
    : active 
      ? DESIGN_TOKENS.gradients.primary 
      : alpha('#000', 0.08),
  color: completed || active ? '#fff' : alpha('#000', 0.4),
  fontWeight: 700,
  fontSize: '1rem',
  transition: 'all 0.3s ease',
  boxShadow: completed || active 
    ? `0 4px 14px ${alpha(completed ? DESIGN_TOKENS.colors.success.main : DESIGN_TOKENS.colors.primary.main, 0.4)}` 
    : 'none',
}));

const CustomStepConnector = styled(StepConnector)(({ theme }) => ({
  '& .MuiStepConnector-line': {
    borderColor: alpha('#000', 0.1),
    borderTopWidth: 3,
    borderRadius: 2,
  },
  '&.Mui-active .MuiStepConnector-line': {
    borderColor: DESIGN_TOKENS.colors.primary.main,
  },
  '&.Mui-completed .MuiStepConnector-line': {
    borderColor: DESIGN_TOKENS.colors.success.main,
  },
}));

const SuccessAnimation = styled(Box)(({ theme }) => ({
  width: 120,
  height: 120,
  borderRadius: '50%',
  background: DESIGN_TOKENS.gradients.success,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
  animation: `${successBounce} 0.6s ease-out`,
  boxShadow: `0 20px 50px ${alpha(DESIGN_TOKENS.colors.success.main, 0.4)}`,
}));

const FeatureChip = styled(Chip)(({ theme }) => ({
  borderRadius: 20,
  fontWeight: 600,
  fontSize: '0.75rem',
  height: 28,
  backgroundColor: alpha('#fff', 0.2),
  color: '#fff',
  '& .MuiChip-icon': {
    color: '#fff',
  },
}));

const BenefitCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateX(8px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
}));

// ==================== STEP ICONS ====================
const StepIcon = ({ active, completed, step }) => {
  const icons = {
    1: <PersonIcon />,
    2: <MarkEmailReadIcon />,
    3: <PhoneAndroidIcon />,
    4: <LockIcon />,
  };

  return (
    <StepIconContainer active={active} completed={completed}>
      {completed ? <CheckCircleIcon /> : icons[step]}
    </StepIconContainer>
  );
};

// ==================== MAIN COMPONENT ====================
const JobseekerSignUp = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Step Management
  const [activeStep, setActiveStep] = useState(0);
  const steps = ['Personal Details', 'Verify Email', 'Verify Phone', 'Set Password'];

  // Loading & Status States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showBenefits, setShowBenefits] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  // OTP States
  const [emailOTP, setEmailOTP] = useState(['', '', '', '', '', '']);
  const [phoneOTP, setPhoneOTP] = useState(['', '', '', '', '', '']);
  const [emailOTPSent, setEmailOTPSent] = useState(false);
  const [phoneOTPSent, setPhoneOTPSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [emailTimer, setEmailTimer] = useState(0);
  const [phoneTimer, setPhoneTimer] = useState(0);
  const [otpError, setOtpError] = useState('');

  // Password States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeNewsletter, setAgreeNewsletter] = useState(true);

  // Validation Errors
  const [errors, setErrors] = useState({});

  // OTP Input Refs
  const emailOTPRefs = useRef([]);
  const phoneOTPRefs = useRef([]);

  // Show benefits after delay
  useEffect(() => {
    const timer = setTimeout(() => setShowBenefits(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Timer Effects
  useEffect(() => {
    let interval;
    if (emailTimer > 0) {
      interval = setInterval(() => {
        setEmailTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [emailTimer]);

  useEffect(() => {
    let interval;
    if (phoneTimer > 0) {
      interval = setInterval(() => {
        setPhoneTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phoneTimer]);

  // Format Timer
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Validate Step 1
  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    else if (formData.fullName.trim().length < 2) newErrors.fullName = 'Name must be at least 2 characters';
    
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) 
      newErrors.email = 'Please enter a valid email address';
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone.replace(/\s/g, ''))) 
      newErrors.phone = 'Please enter a valid phone number';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate Password Step
  const validatePassword = () => {
    const newErrors = {};
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password))
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    
    if (!agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Send Email OTP
  const sendEmailOTP = async () => {
    setLoading(true);
    setError('');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setEmailOTPSent(true);
      setEmailTimer(120);
      setSuccess('OTP sent to your email successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Send Phone OTP
  const sendPhoneOTP = async () => {
    setLoading(true);
    setError('');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setPhoneOTPSent(true);
      setPhoneTimer(120);
      setSuccess('OTP sent to your phone successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Verify Email OTP
  const verifyEmailOTP = async () => {
    const otp = emailOTP.join('');
    if (otp.length !== 6) {
      setOtpError('Please enter complete OTP');
      return;
    }

    setLoading(true);
    setOtpError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (otp.length === 6) {
        setEmailVerified(true);
        setSuccess('Email verified successfully!');
        setTimeout(() => {
          setSuccess('');
          setActiveStep(2);
        }, 1500);
      } else {
        setOtpError('Invalid OTP. Please try again.');
      }
    } catch (err) {
      setOtpError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Verify Phone OTP
  const verifyPhoneOTP = async () => {
    const otp = phoneOTP.join('');
    if (otp.length !== 6) {
      setOtpError('Please enter complete OTP');
      return;
    }

    setLoading(true);
    setOtpError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (otp.length === 6) {
        setPhoneVerified(true);
        setSuccess('Phone verified successfully!');
        setTimeout(() => {
          setSuccess('');
          setActiveStep(3);
        }, 1500);
      } else {
        setOtpError('Invalid OTP. Please try again.');
      }
    } catch (err) {
      setOtpError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP Input Change
  const handleOTPChange = (type, index, value) => {
    if (!/^\d*$/.test(value)) return;

    const otp = type === 'email' ? [...emailOTP] : [...phoneOTP];
    otp[index] = value.slice(-1);

    if (type === 'email') {
      setEmailOTP(otp);
      if (value && index < 5) {
        emailOTPRefs.current[index + 1]?.focus();
      }
    } else {
      setPhoneOTP(otp);
      if (value && index < 5) {
        phoneOTPRefs.current[index + 1]?.focus();
      }
    }
    setOtpError('');
  };

  // Handle OTP Key Down
  const handleOTPKeyDown = (type, index, e) => {
    if (e.key === 'Backspace') {
      const otp = type === 'email' ? [...emailOTP] : [...phoneOTP];
      if (!otp[index] && index > 0) {
        const refs = type === 'email' ? emailOTPRefs : phoneOTPRefs;
        refs.current[index - 1]?.focus();
      }
    }
  };

  // Handle OTP Paste
  const handleOTPPaste = (type, e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const otp = pastedData.split('');
    
    if (type === 'email') {
      setEmailOTP([...otp, ...Array(6 - otp.length).fill('')].slice(0, 6));
    } else {
      setPhoneOTP([...otp, ...Array(6 - otp.length).fill('')].slice(0, 6));
    }
  };

  // Handle Next Step
  const handleNext = async () => {
    setError('');
    
    if (activeStep === 0) {
      if (validateStep1()) {
        setActiveStep(1);
        sendEmailOTP();
      }
    } else if (activeStep === 1) {
      verifyEmailOTP();
    } else if (activeStep === 2) {
      if (!phoneOTPSent) {
        sendPhoneOTP();
      } else {
        verifyPhoneOTP();
      }
    } else if (activeStep === 3) {
      if (validatePassword()) {
        handleSubmit();
      }
    }
  };

  // Handle Back
  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setError('');
    setOtpError('');
  };

  // Handle Final Submit
  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setActiveStep(4);
      // After successful account creation, navigate to the Jobseeker Dashboard
      navigate('/app/dashboard');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OAuth Sign Up
  const handleOAuthSignUp = async (provider) => {
    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      navigate('/app/dashboard');
    } catch (err) {
      setError(`Failed to sign up with ${provider}.`);
    } finally {
      setLoading(false);
    }
  };

  // Password Strength
  const getPasswordStrength = () => {
    const password = formData.password;
    if (!password) return { strength: 0, label: '', color: '' };
    
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 15;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 10;

    if (strength < 50) return { strength, label: 'Weak', color: DESIGN_TOKENS.colors.error.main };
    if (strength < 75) return { strength, label: 'Medium', color: DESIGN_TOKENS.colors.warning.main };
    return { strength: Math.min(strength, 100), label: 'Strong', color: DESIGN_TOKENS.colors.success.main };
  };

  const passwordStrength = getPasswordStrength();

  // Benefits Data
  const benefits = [
    { icon: <RocketIcon />, title: 'IRS Job Matching', desc: '100% accuracy rate' },
    { icon: <PsychologyIcon />, title: 'Smart Resume', desc: 'IRS-optimized builder' },
    { icon: <SpeedIcon />, title: 'Quick Apply', desc: 'One-click applications' },
    { icon: <TrendingUpIcon />, title: 'Career Growth', desc: 'Personalized insights' },
  ];

  // ==================== RENDER STEP CONTENT ====================

  // Step 1: Personal Details
  const renderPersonalDetails = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={3}>
          {/* Full Name */}
          <StyledTextField
            fullWidth
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            error={!!errors.fullName}
            helperText={errors.fullName}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <BadgeIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Email */}
          <StyledTextField
            fullWidth
            label="Email Address"
            placeholder="you@example.com"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            error={!!errors.email}
            helperText={errors.email}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AlternateEmailIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Phone */}
          <StyledTextField
            fullWidth
            label="Phone Number"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            error={!!errors.phone}
            helperText={errors.phone}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <ContactPhoneIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </InputAdornment>
              ),
            }}
          />
        </Stack>
      </Box>
    </Fade>
  );

  // Step 2: Email OTP Verification
  const renderEmailVerification = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={4} alignItems="center">
          <Avatar
            sx={{
              width: 80,
              height: 80,
              background: emailVerified ? DESIGN_TOKENS.gradients.success : DESIGN_TOKENS.gradients.primary,
              animation: emailVerified ? `${successBounce} 0.5s ease` : 'none',
            }}
          >
            {emailVerified ? (
              <VerifiedIcon sx={{ fontSize: 45 }} />
            ) : (
              <MarkEmailReadIcon sx={{ fontSize: 45 }} />
            )}
          </Avatar>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {emailVerified ? 'Email Verified!' : 'Verify Your Email'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {emailVerified 
                ? 'Your email has been verified successfully.' 
                : `We've sent a 6-digit OTP to`}
            </Typography>
            {!emailVerified && (
              <Typography variant="body1" sx={{ fontWeight: 600, color: DESIGN_TOKENS.colors.primary.main, mt: 0.5 }}>
                {formData.email}
              </Typography>
            )}
          </Box>

          {!emailVerified && (
            <>
              <Stack 
                direction="row" 
                spacing={1.5} 
                justifyContent="center"
                onPaste={(e) => handleOTPPaste('email', e)}
              >
                {emailOTP.map((digit, index) => (
                  <OTPInput
                    key={index}
                    value={digit}
                    onChange={(e) => handleOTPChange('email', index, e.target.value)}
                    onKeyDown={(e) => handleOTPKeyDown('email', index, e)}
                    inputRef={(el) => (emailOTPRefs.current[index] = el)}
                    inputProps={{ maxLength: 1 }}
                    isError={!!otpError}
                    isSuccess={emailVerified}
                    disabled={loading}
                  />
                ))}
              </Stack>

              {otpError && (
                <Alert severity="error" sx={{ width: '100%', borderRadius: 2 }}>
                  {otpError}
                </Alert>
              )}

              <Stack direction="row" spacing={2} alignItems="center">
                {emailTimer > 0 ? (
                  <Chip
                    icon={<TimerIcon />}
                    label={`Resend in ${formatTime(emailTimer)}`}
                    variant="outlined"
                    sx={{ fontWeight: 600 }}
                  />
                ) : (
                  <Button
                    startIcon={<RefreshIcon />}
                    onClick={sendEmailOTP}
                    disabled={loading}
                    sx={{ fontWeight: 600, textTransform: 'none' }}
                  >
                    Resend OTP
                  </Button>
                )}
              </Stack>

              <Alert severity="info" sx={{ width: '100%', borderRadius: 2 }} icon={<InfoIcon />}>
                <Typography variant="body2">
                  Check your inbox and spam folder. OTP expires in 2 minutes.
                </Typography>
              </Alert>
            </>
          )}
        </Stack>
      </Box>
    </Fade>
  );

  // Step 3: Phone OTP Verification
  const renderPhoneVerification = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={4} alignItems="center">
          <Avatar
            sx={{
              width: 80,
              height: 80,
              background: phoneVerified ? DESIGN_TOKENS.gradients.success : DESIGN_TOKENS.gradients.primary,
              animation: phoneVerified ? `${successBounce} 0.5s ease` : 'none',
            }}
          >
            {phoneVerified ? (
              <VerifiedIcon sx={{ fontSize: 45 }} />
            ) : (
              <PhoneAndroidIcon sx={{ fontSize: 45 }} />
            )}
          </Avatar>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {phoneVerified ? 'Phone Verified!' : 'Verify Your Phone'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {phoneVerified 
                ? 'Your phone number has been verified successfully.' 
                : phoneOTPSent 
                  ? `We've sent a 6-digit OTP to` 
                  : 'Click below to receive OTP on your phone'}
            </Typography>
            {!phoneVerified && (
              <Typography variant="body1" sx={{ fontWeight: 600, color: DESIGN_TOKENS.colors.primary.main, mt: 0.5 }}>
                {formData.phone}
              </Typography>
            )}
          </Box>

          {!phoneVerified && (
            <>
              {phoneOTPSent ? (
                <>
                  <Stack 
                    direction="row" 
                    spacing={1.5} 
                    justifyContent="center"
                    onPaste={(e) => handleOTPPaste('phone', e)}
                  >
                    {phoneOTP.map((digit, index) => (
                      <OTPInput
                        key={index}
                        value={digit}
                        onChange={(e) => handleOTPChange('phone', index, e.target.value)}
                        onKeyDown={(e) => handleOTPKeyDown('phone', index, e)}
                        inputRef={(el) => (phoneOTPRefs.current[index] = el)}
                        inputProps={{ maxLength: 1 }}
                        isError={!!otpError}
                        isSuccess={phoneVerified}
                        disabled={loading}
                      />
                    ))}
                  </Stack>

                  {otpError && (
                    <Alert severity="error" sx={{ width: '100%', borderRadius: 2 }}>
                      {otpError}
                    </Alert>
                  )}

                  <Stack direction="row" spacing={2} alignItems="center">
                    {phoneTimer > 0 ? (
                      <Chip
                        icon={<TimerIcon />}
                        label={`Resend in ${formatTime(phoneTimer)}`}
                        variant="outlined"
                        sx={{ fontWeight: 600 }}
                      />
                    ) : (
                      <Button
                        startIcon={<RefreshIcon />}
                        onClick={sendPhoneOTP}
                        disabled={loading}
                        sx={{ fontWeight: 600, textTransform: 'none' }}
                      >
                        Resend OTP
                      </Button>
                    )}
                  </Stack>
                </>
              ) : (
                <PrimaryButton
                  onClick={sendPhoneOTP}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SmartphoneIcon />}
                  fullWidth
                  sx={{ maxWidth: 300 }}
                >
                  {loading ? 'Sending...' : 'Send OTP to Phone'}
                </PrimaryButton>
              )}

              <Alert severity="info" sx={{ width: '100%', borderRadius: 2 }} icon={<InfoIcon />}>
                <Typography variant="body2">
                  Standard SMS rates may apply. OTP expires in 2 minutes.
                </Typography>
              </Alert>
            </>
          )}
        </Stack>
      </Box>
    </Fade>
  );

  // Step 4: Set Password
  const renderPasswordSetup = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={3}>
          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 2 }}>
            <Chip icon={<VerifiedIcon />} label="Email Verified" color="success" sx={{ fontWeight: 600 }} />
            <Chip icon={<VerifiedIcon />} label="Phone Verified" color="success" sx={{ fontWeight: 600 }} />
          </Stack>

          <Box>
            <StyledTextField
              fullWidth
              label="Create Password"
              placeholder="Enter a strong password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              error={!!errors.password}
              helperText={errors.password}
              disabled={loading}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <KeyIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} disabled={loading} edge="end">
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {formData.password && (
              <Box sx={{ mt: 1.5 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">Password Strength</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600, color: passwordStrength.color }}>
                    {passwordStrength.label}
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={passwordStrength.strength}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: alpha('#000', 0.08),
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 3,
                      backgroundColor: passwordStrength.color,
                    },
                  }}
                />
              </Box>
            )}
          </Box>

          <StyledTextField
            fullWidth
            label="Confirm Password"
            placeholder="Re-enter your password"
            type={showConfirmPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} disabled={loading} edge="end">
                    {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: alpha('#f8fafc', 0.5) }}>
            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', display: 'block', mb: 1 }}>
              PASSWORD REQUIREMENTS
            </Typography>
            <Grid container spacing={1}>
              {[
                { label: 'At least 8 characters', check: formData.password.length >= 8 },
                { label: 'One uppercase letter', check: /[A-Z]/.test(formData.password) },
                { label: 'One lowercase letter', check: /[a-z]/.test(formData.password) },
                { label: 'One number', check: /\d/.test(formData.password) },
              ].map((req, idx) => (
                <Grid item xs={6} key={idx}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {req.check ? (
                      <CheckCircleIcon sx={{ fontSize: 16, color: DESIGN_TOKENS.colors.success.main }} />
                    ) : (
                      <ErrorOutlineIcon sx={{ fontSize: 16, color: alpha('#000', 0.3) }} />
                    )}
                    <Typography variant="caption" sx={{ color: req.check ? DESIGN_TOKENS.colors.success.main : 'text.secondary', fontWeight: req.check ? 600 : 400 }}>
                      {req.label}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  disabled={loading}
                  sx={{ '&.Mui-checked': { color: DESIGN_TOKENS.colors.primary.main } }}
                />
              }
              label={
                <Typography variant="body2">
                  I agree to the{' '}
                  <Link href="/terms" underline="hover" sx={{ fontWeight: 600 }}>Terms of Service</Link>
                  {' '}and{' '}
                  <Link href="/privacy" underline="hover" sx={{ fontWeight: 600 }}>Privacy Policy</Link>
                </Typography>
              }
            />
            {errors.agreeTerms && (
              <Typography variant="caption" sx={{ color: 'error.main', ml: 4 }}>{errors.agreeTerms}</Typography>
            )}
          </Box>

          <FormControlLabel
            control={
              <Checkbox
                checked={agreeNewsletter}
                onChange={(e) => setAgreeNewsletter(e.target.checked)}
                disabled={loading}
                sx={{ '&.Mui-checked': { color: DESIGN_TOKENS.colors.primary.main } }}
              />
            }
            label={
              <Typography variant="body2">
                Send me job alerts, career tips, and exclusive offers
              </Typography>
            }
          />
        </Stack>
      </Box>
    </Fade>
  );

  // Success Step
  const renderSuccess = () => (
    <Fade in timeout={500}>
      <Box>
        <Stack spacing={4} alignItems="center" sx={{ py: 4 }}>
          <SuccessAnimation>
            <CelebrationIcon sx={{ fontSize: 60, color: '#fff' }} />
          </SuccessAnimation>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              Welcome Aboard! 🎉
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Your account has been created successfully. Start your job search journey!
            </Typography>
          </Box>

          <Paper 
            sx={{ 
              p: 3, 
              borderRadius: 3, 
              bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.02),
              border: `1px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
              width: '100%',
            }}
          >
            <Stack spacing={2}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: DESIGN_TOKENS.colors.primary.main }}>
                  <AccountCircleIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{formData.fullName}</Typography>
                  <Typography variant="caption" color="text.secondary">{formData.email}</Typography>
                </Box>
              </Stack>
              <Divider />
              <Stack direction="row" spacing={3}>
                <Chip icon={<VerifiedIcon />} label="Email Verified" color="success" size="small" />
                <Chip icon={<VerifiedIcon />} label="Phone Verified" color="success" size="small" />
              </Stack>
            </Stack>
          </Paper>

          <PrimaryButton fullWidth onClick={() => navigate('/app/dashboard')} endIcon={<ArrowForwardIcon />}>
            Explore Jobs
          </PrimaryButton>
        </Stack>
      </Box>
    </Fade>
  );

  // Get step content
  const getStepContent = (step) => {
    switch (step) {
      case 0: return renderPersonalDetails();
      case 1: return renderEmailVerification();
      case 2: return renderPhoneVerification();
      case 3: return renderPasswordSetup();
      case 4: return renderSuccess();
      default: return null;
    }
  };

  // Get button text
  const getButtonText = () => {
    if (loading) return 'Please wait...';
    switch (activeStep) {
      case 0: return 'Continue';
      case 1: return emailVerified ? 'Continue' : 'Verify Email';
      case 2: return phoneVerified ? 'Continue' : phoneOTPSent ? 'Verify Phone' : 'Send OTP';
      case 3: return 'Create Account';
      default: return 'Continue';
    }
  };

  return (
    <PageContainer>
      {/* Floating Decorations */}
      <FloatingShape size={100} top="10%" left="5%" delay={0} />
      <FloatingShape size={60} top="20%" left="80%" delay={1} />
      <FloatingShape size={80} top="70%" left="10%" delay={2} />
      <FloatingShape size={50} top="80%" left="85%" delay={0.5} />

      <FloatingIcon delay={0} sx={{ top: '8%', right: '10%' }}>
        <RocketIcon sx={{ fontSize: 80, color: 'white' }} />
      </FloatingIcon>
      <FloatingIcon delay={2} sx={{ bottom: '15%', left: '5%' }}>
        <AutoAwesomeIcon sx={{ fontSize: 60, color: 'white' }} />
      </FloatingIcon>
      <FloatingIcon delay={4} sx={{ top: '50%', right: '5%' }}>
        <EmojiEventsIcon sx={{ fontSize: 70, color: 'white' }} />
      </FloatingIcon>

      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center" sx={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
          {/* Left Side - Benefits (Desktop) */}
          {!isMobile && (
            <Grid item md={5}>
              <Fade in timeout={800}>
                <Box>
                  <Box sx={{ mb: 5, textAlign: 'center' }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: 'white',
                        color: DESIGN_TOKENS.colors.primary.main,
                        mx: 'auto',
                        mb: 2,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                      }}
                    >
                      <WorkIcon sx={{ fontSize: 42 }} />
                    </Avatar>
                    <Typography variant="h4" sx={{ color: 'white', fontWeight: 900 }}>
                      Find Your Dream Job
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mt: 1 }}>
                      Join 2M+ professionals finding careers
                    </Typography>
                  </Box>

                  {benefits.map((benefit, index) => (
                    <Slide key={index} direction="right" in={showBenefits} timeout={500 + index * 100}>
                      <BenefitCard>
                        <CardContent sx={{ py: 2 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1), color: DESIGN_TOKENS.colors.primary.main }}>
                              {benefit.icon}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{benefit.title}</Typography>
                              <Typography variant="caption" color="text.secondary">{benefit.desc}</Typography>
                            </Box>
                          </Stack>
                        </CardContent>
                      </BenefitCard>
                    </Slide>
                  ))}

                  <Zoom in={showBenefits} timeout={1000}>
                    <Grid container spacing={2} sx={{ mt: 3 }}>
                      {[
                        { label: 'Active Jobs', value: '50K+' },
                        { label: 'Companies', value: '10K+' },
                        { label: 'Success Rate', value: '98%' },
                      ].map((stat, index) => (
                        <Grid item xs={4} key={index}>
                          <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', borderRadius: 3 }}>
                            <Typography variant="h5" sx={{ color: 'white', fontWeight: 900 }}>{stat.value}</Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.9)' }}>{stat.label}</Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Zoom>

                  <Fade in={showBenefits} timeout={1200}>
                    <Card sx={{ mt: 3, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderRadius: 3 }}>
                      <CardContent>
                        <Stack direction="row" spacing={2} sx={{ mb: 1.5 }}>
                          <AvatarGroup max={3}>
                            <Avatar src="https://i.pravatar.cc/150?img=1" />
                            <Avatar src="https://i.pravatar.cc/150?img=2" />
                            <Avatar src="https://i.pravatar.cc/150?img=3" />
                          </AvatarGroup>
                          <Box>
                            <Stack direction="row" spacing={0.5}>
                              {[1, 2, 3, 4, 5].map((star) => (
                                <StarIcon key={star} sx={{ fontSize: 16, color: '#FFD700' }} />
                              ))}
                            </Stack>
                            <Typography variant="caption" color="text.secondary">2M+ Users Trust Us</Typography>
                          </Box>
                        </Stack>
                        <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                          "Found my dream job in just 2 weeks! The IRS matching is incredibly accurate."
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 700, mt: 1, display: 'block' }}>
                          — Priya S., Software Engineer
                        </Typography>
                      </CardContent>
                    </Card>
                  </Fade>
                </Box>
              </Fade>
            </Grid>
          )}

          {/* Right Side - Registration Form */}
          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', justifyContent: isMobile ? 'center' : 'flex-end' }}>
              <RegistrationCard>
                <CardHeader>
                  <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Badge
                      badgeContent="FREE"
                      sx={{
                        '& .MuiBadge-badge': {
                          background: DESIGN_TOKENS.colors.success.main,
                          color: '#fff',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          height: 22,
                          minWidth: 40,
                          borderRadius: 11,
                        },
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 70,
                          height: 70,
                          bgcolor: 'rgba(255, 255, 255, 0.2)',
                          margin: '0 auto 16px',
                          backdropFilter: 'blur(10px)',
                        }}
                      >
                        <PersonIcon sx={{ fontSize: 40 }} />
                      </Avatar>
                    </Badge>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                      Create Your Account
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>
                      Join millions finding their dream careers
                    </Typography>
                    <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                      <FeatureChip icon={<VerifiedUserIcon sx={{ fontSize: 16 }} />} label="Verified Profile" size="small" />
                      <FeatureChip icon={<SecurityIcon sx={{ fontSize: 16 }} />} label="Secure Process" size="small" />
                    </Stack>
                  </Box>
                </CardHeader>

                <CardBody>
                  {activeStep < 4 && (
                    <Stepper activeStep={activeStep} alternativeLabel connector={<CustomStepConnector />} sx={{ mb: 4 }}>
                      {steps.map((label, index) => (
                        <Step key={label}>
                          <StepLabel StepIconComponent={(props) => <StepIcon {...props} step={index + 1} />}>
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                fontWeight: activeStep === index ? 700 : 500,
                                color: activeStep === index ? DESIGN_TOKENS.colors.primary.main : 'text.secondary',
                              }}
                            >
                              {label}
                            </Typography>
                          </StepLabel>
                        </Step>
                      ))}
                    </Stepper>
                  )}

                  {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}
                  {success && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>{success}</Alert>}

                  {getStepContent(activeStep)}

                  {activeStep < 4 && (
                    <Stack direction="row" spacing={2} sx={{ mt: 4 }} justifyContent={activeStep === 0 ? 'flex-end' : 'space-between'}>
                      {activeStep > 0 && activeStep < 4 && (
                        <SecondaryButton onClick={handleBack} startIcon={<ArrowBackIcon />} disabled={loading}>
                          Back
                        </SecondaryButton>
                      )}
                      <PrimaryButton
                        onClick={handleNext}
                        endIcon={loading ? null : <ArrowForwardIcon />}
                        disabled={loading || (activeStep === 1 && emailVerified) || (activeStep === 2 && phoneVerified)}
                        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
                        sx={{ minWidth: 160 }}
                      >
                        {getButtonText()}
                      </PrimaryButton>
                    </Stack>
                  )}

                  {activeStep === 0 && (
                    <>
                      <Divider sx={{ my: 4 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, px: 2 }}>
                          OR CONTINUE WITH
                        </Typography>
                      </Divider>

                      <Grid container spacing={2}>
                        {[
                          { name: 'Google', icon: <GoogleIcon />, provider: 'google' },
                          { name: 'LinkedIn', icon: <LinkedInIcon />, provider: 'linkedin' },
                          { name: 'GitHub', icon: <GitHubIcon />, provider: 'github' },
                          { name: 'Apple', icon: <AppleIcon />, provider: 'apple' },
                        ].map((social) => (
                          <Grid item xs={6} key={social.name}>
                            <SocialButton
                              fullWidth
                              provider={social.provider}
                              startIcon={social.icon}
                              onClick={() => handleOAuthSignUp(social.name)}
                              disabled={loading}
                            >
                              {social.name}
                            </SocialButton>
                          </Grid>
                        ))}
                      </Grid>
                    </>
                  )}

                  {activeStep < 4 && (
                    <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                      <Typography variant="body2" color="text.secondary">
                        Already have an account?{' '}
                        <Link component={RouterLink} to="/login/jobseeker" underline="hover" sx={{ fontWeight: 700, color: DESIGN_TOKENS.colors.primary.main }}>
                          Sign In Here
                        </Link>
                      </Typography>
                    </Box>
                  )}

                  {activeStep === 0 && (
                    <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                      <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
                        <Chip icon={<SecurityIcon sx={{ fontSize: 16 }} />} label="256-bit Encryption" size="small" variant="outlined" />
                        <Chip icon={<VerifiedUserIcon sx={{ fontSize: 16 }} />} label="GDPR Compliant" size="small" variant="outlined" />
                        <Chip icon={<CheckCircleIcon sx={{ fontSize: 16 }} />} label="Free Forever" size="small" variant="outlined" />
                      </Stack>
                    </Box>
                  )}
                </CardBody>
              </RegistrationCard>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </PageContainer>
  );
};

export default JobseekerSignUp;