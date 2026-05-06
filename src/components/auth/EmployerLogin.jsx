// ================================================================
// EMPLOYER LOGIN PAGE - PREMIUM EDITION
// Professional & Modern UI with Advanced Features
// Multi-Provider OAuth | Real-time Validation | Enterprise Design
// Version: 7.0 - Premium Professional Edition
// ================================================================

import React, { useState } from 'react';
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
  Fade,
  Slide,
  Zoom,
  Grow,
  CircularProgress,
  Tooltip,
  useTheme,
  useMediaQuery,
  alpha,
  Grid,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  AvatarGroup,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Business as BusinessIcon,
  LockOutlined as LockOutlinedIcon,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Email as EmailIcon,
  CheckCircle as CheckCircleIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  Verified as VerifiedIcon,
  TrendingUp as TrendingUpIcon,
  ArrowForward as ArrowForwardIcon,
  Close as CloseIcon,
  Info as InfoIcon,
  Facebook as FacebookIcon,
  Apple as AppleIcon,
  Microsoft as MicrosoftIcon,
  Groups as GroupsIcon,
  Assessment as AssessmentIcon,
  EmojiEvents as EmojiEventsIcon,
  BusinessCenter as BusinessCenterIcon,
  Apartment as ApartmentIcon,
  Rocket as RocketIcon,
  Bolt as BoltIcon,
  CloudUpload as CloudUploadIcon,
  People as PeopleIcon,
  Dashboard as DashboardIcon,
  Analytics as AnalyticsIcon,
  Login as LoginIcon,
  CorporateFare as CorporateFareIcon,
  AlternateEmail as AlternateEmailIcon,
  VpnKey as VpnKeyIcon,
  Shield as ShieldIcon,
  WorkspacePremium as WorkspacePremiumIcon,
  AutoAwesome as AutoAwesomeIcon,
  Fingerprint as FingerprintIcon,
  TaskAlt as TaskAltIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  StarOutline as StarOutlineIcon,
  Psychology as PsychologyIcon,
  SmartToy as SmartToyIcon,
  Handshake as HandshakeIcon,
} from '@mui/icons-material';

// Custom Slack Icon
const SlackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 15a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2h2v2m1 0a2 2 0 0 1 2-2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2a2 2 0 0 1-2-2v-5m2-8a2 2 0 0 1-2-2a2 2 0 0 1 2-2a2 2 0 0 1 2 2v2H9m0 1a2 2 0 0 1 2 2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2a2 2 0 0 1 2-2h5m8 2a2 2 0 0 1 2-2a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-2v-2m-1 0a2 2 0 0 1-2 2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2a2 2 0 0 1 2 2v5m-2 8a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2v-2h2m0-1a2 2 0 0 1-2-2a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2a2 2 0 0 1-2 2h-5z"/>
  </svg>
);

// ==================== ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(60px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-60px); }
  to { opacity: 1; transform: translateX(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.08); opacity: 0.9; }
`;

const gradientShift = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
  50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.5); }
`;

const ripple = keyframes`
  0% { transform: scale(1); opacity: 0.4; }
  100% { transform: scale(2.5); opacity: 0; }
`;

// ==================== DESIGN TOKENS ====================
const DESIGN_TOKENS = {
  colors: {
    primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
    secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
    accent: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2' },
    success: { main: '#10b981', light: '#34d399', dark: '#059669' },
    warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
  },
  gradients: {
    primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
    secondary: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a87 50%, #6366f1 100%)',
    dark: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
    cool: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    glass: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
  },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, full: 9999 },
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
  background: DESIGN_TOKENS.gradients.secondary,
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
      radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 40%),
      radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)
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

const FloatingElement = styled(Box)(({ delay, size }) => ({
  position: 'absolute',
  animation: `${float} ${6 + delay}s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  opacity: 0.12,
  pointerEvents: 'none',
  width: size || 100,
  height: size || 100,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const LoginCard = styled(Paper)(({ theme }) => ({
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

const InfoCard = styled(Card)(({ theme }) => ({
  maxWidth: 500,
  width: '100%',
  background: 'rgba(255, 255, 255, 0.08)',
  backdropFilter: 'blur(20px)',
  borderRadius: DESIGN_TOKENS.borderRadius.xl,
  border: '1px solid rgba(255, 255, 255, 0.15)',
  color: '#fff',
  position: 'relative',
  zIndex: 1,
  animation: `${slideInLeft} 0.8s ease-out`,
  overflow: 'hidden',
  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}));

const IconContainer = styled(Box)(({ theme }) => ({
  width: 90,
  height: 90,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(10px)',
  position: 'relative',
  animation: `${pulse} 3s ease-in-out infinite`,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: -4,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%)',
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
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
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

const SocialButton = styled(Button)(({ theme, provider }) => {
  const colors = {
    google: { main: '#ea4335', bg: '#fff', hover: '#d33426' },
    linkedin: { main: '#0a66c2', bg: '#fff', hover: '#004182' },
    microsoft: { main: '#00a4ef', bg: '#fff', hover: '#0078d4' },
    slack: { main: '#4a154b', bg: '#fff', hover: '#350d36' },
    github: { main: '#24292e', bg: '#fff', hover: '#1a1e22' },
    apple: { main: '#000000', bg: '#fff', hover: '#333333' },
    facebook: { main: '#1877f2', bg: '#fff', hover: '#166fe5' },
  };

  const c = colors[provider] || colors.google;

  return {
    padding: theme.spacing(1.5),
    borderRadius: DESIGN_TOKENS.borderRadius.md,
    border: `2px solid ${alpha(c.main, 0.2)}`,
    color: c.main,
    fontWeight: 600,
    textTransform: 'none',
    backgroundColor: c.bg,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      borderColor: c.main,
      backgroundColor: alpha(c.main, 0.05),
      transform: 'translateY(-2px)',
      boxShadow: `0 6px 20px ${alpha(c.main, 0.2)}`,
    },
  };
});

const QuickLoginCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  border: `2px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 30px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.15)}`,
    borderColor: DESIGN_TOKENS.colors.primary.main,
  },
}));

const FeatureItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.08)',
    transform: 'translateX(8px)',
  },
}));

const FeatureIconBox = styled(Avatar)(({ theme }) => ({
  width: 52,
  height: 52,
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(10px)',
  '& svg': {
    fontSize: 26,
  },
}));

const StatBox = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  padding: theme.spacing(2),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  background: 'rgba(255, 255, 255, 0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.12)',
    transform: 'translateY(-4px)',
  },
}));

const TrustBadge = styled(Chip)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.12)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: '#fff',
  fontWeight: 600,
  '& .MuiChip-icon': {
    color: '#fff',
  },
}));

// ==================== MAIN COMPONENT ====================
const EmployerLogin = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // State Management
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showQuickLogin, setShowQuickLogin] = useState(true);
  const [enterpriseDialog, setEnterpriseDialog] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    companyName: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
    companyName: '',
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
    companyName: false,
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      validateField(name, value);
    }

    if (error) setError('');
  };

  // Handle Blur
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  // Validate Email
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Validate Individual Field
  const validateField = (field, value) => {
    let errorMsg = '';

    if (field === 'email') {
      if (!value) {
        errorMsg = 'Company email is required';
      } else if (!validateEmail(value)) {
        errorMsg = 'Please enter a valid email address';
      }
    } else if (field === 'companyName') {
      if (!value) {
        errorMsg = 'Company name is required';
      } else if (value.length < 2) {
        errorMsg = 'Company name must be at least 2 characters';
      }
    } else if (field === 'password') {
      if (!value) {
        errorMsg = 'Password is required';
      } else if (value.length < 6) {
        errorMsg = 'Password must be at least 6 characters';
      }
    }

    setErrors((prev) => ({ ...prev, [field]: errorMsg }));
    return !errorMsg;
  };

  // Validate Form
  const validateForm = () => {
    const emailValid = validateField('email', formData.email);
    const companyValid = validateField('companyName', formData.companyName);
    const passwordValid = validateField('password', formData.password);
    return emailValid && companyValid && passwordValid;
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({ email: true, password: true, companyName: true });

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSuccess('Login successful! Redirecting to dashboard...');

      setTimeout(() => {
        navigate('/employer-dashboard');
      }, 1500);
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OAuth Login
  const handleOAuthLogin = async (provider) => {
    setLoading(true);
    setError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(`Connecting to ${provider}...`);

      setTimeout(() => {
        navigate('/employer-dashboard');
      }, 1500);
    } catch (err) {
      setError(`Failed to connect with ${provider}. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  // Quick Login with Demo Account
  const handleQuickLogin = (accountType) => {
    const demoAccounts = {
      startup: { email: 'startup@company.com', password: 'startup123', companyName: 'Startup Inc' },
      enterprise: { email: 'enterprise@bigcorp.com', password: 'enterprise123', companyName: 'Big Corp Enterprise' },
    };

    const account = demoAccounts[accountType];
    setFormData(account);
    setTouched({ email: true, password: true, companyName: true });
  };

  // OAuth Providers
  const oauthProviders = [
    { name: 'Google', icon: <GoogleIcon />, color: 'google', popular: true },
    { name: 'LinkedIn', icon: <LinkedInIcon />, color: 'linkedin', popular: true },
    { name: 'Microsoft', icon: <MicrosoftIcon />, color: 'microsoft', popular: true },
    { name: 'Slack', icon: <SlackIcon />, color: 'slack', popular: false },
  ];

  // Features for Info Card
  const features = [
    { icon: <SmartToyIcon />, title: 'IRS-Powered Matching', desc: '100% perfect candidates instantly' },
    { icon: <AssessmentIcon />, title: 'Smart Analytics', desc: 'Track hiring metrics in real-time' },
    { icon: <GroupsIcon />, title: 'Team Collaboration', desc: 'Work seamlessly with your team' },
    { icon: <SpeedIcon />, title: 'Fast Hiring', desc: 'Reduce time-to-hire by 70%' },
  ];

  // Enterprise Features
  const enterpriseFeatures = [
    { icon: <DashboardIcon />, title: 'Custom Dashboards', desc: 'Tailored analytics for your needs' },
    { icon: <PeopleIcon />, title: 'Dedicated Support', desc: '24/7 enterprise-grade support' },
    { icon: <SecurityIcon />, title: 'Enhanced Security', desc: 'SSO, SAML, advanced compliance' },
    { icon: <AnalyticsIcon />, title: 'Advanced Analytics', desc: 'Custom reports and insights' },
    { icon: <CloudUploadIcon />, title: 'API Access', desc: 'Full API integration capabilities' },
    { icon: <GroupsIcon />, title: 'Team Management', desc: 'Unlimited users and permissions' },
  ];

  return (
    <PageContainer>
      {/* Floating Decorative Elements */}
      <FloatingElement delay={0} size={120} sx={{ top: '8%', right: '8%' }}>
        <RocketIcon sx={{ fontSize: 80, color: 'white' }} />
      </FloatingElement>
      <FloatingElement delay={2} size={100} sx={{ bottom: '15%', left: '5%' }}>
        <BusinessCenterIcon sx={{ fontSize: 70, color: 'white' }} />
      </FloatingElement>
      <FloatingElement delay={4} size={90} sx={{ top: '50%', right: '3%' }}>
        <EmojiEventsIcon sx={{ fontSize: 60, color: 'white' }} />
      </FloatingElement>
      <FloatingElement delay={1} size={70} sx={{ top: '25%', left: '10%' }}>
        <AutoAwesomeIcon sx={{ fontSize: 50, color: 'white' }} />
      </FloatingElement>

      <Container maxWidth="xl">
        <Grid
          container
          spacing={6}
          alignItems="center"
          sx={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}
        >
          {/* Left Side - Info Card (Desktop Only) */}
          {!isMobile && (
            <Grid item md={5}>
              <InfoCard elevation={0}>
                <CardContent sx={{ p: 5 }}>
                  {/* Brand Header */}
                  <Box sx={{ mb: 5 }}>
                    <Badge
                      badgeContent="PRO"
                      sx={{
                        '& .MuiBadge-badge': {
                          background: DESIGN_TOKENS.gradients.success,
                          color: '#fff',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          height: 24,
                          minWidth: 36,
                          borderRadius: 12,
                        },
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 80,
                          height: 80,
                          background: 'rgba(255, 255, 255, 0.15)',
                          backdropFilter: 'blur(10px)',
                          border: '2px solid rgba(255, 255, 255, 0.2)',
                          mb: 2,
                        }}
                      >
                        <CorporateFareIcon sx={{ fontSize: 42, color: '#fff' }} />
                      </Avatar>
                    </Badge>
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, letterSpacing: '-1px', lineHeight: 1.2 }}>
                      Hire Top Talent
                      <br />
                      <Box component="span" sx={{ color: alpha('#fff', 0.85) }}>
                        Faster & Smarter
                      </Box>
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400, lineHeight: 1.7 }}>
                      Join 50K+ companies using IRS-powered recruitment to find and hire the best candidates
                    </Typography>
                  </Box>

                  {/* Features List */}
                  <Stack spacing={1} sx={{ mb: 4 }}>
                    {features.map((feature, index) => (
                      <Slide key={index} direction="right" in timeout={600 + index * 100}>
                        <FeatureItem>
                          <FeatureIconBox>{feature.icon}</FeatureIconBox>
                          <Box>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                              {feature.title}
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.85 }}>
                              {feature.desc}
                            </Typography>
                          </Box>
                        </FeatureItem>
                      </Slide>
                    ))}
                  </Stack>

                  {/* Stats Section */}
                  <Zoom in timeout={1000}>
                    <Box sx={{ pt: 3, borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                      <Grid container spacing={2}>
                        {[
                          { label: 'Companies', value: '50K+', icon: <BusinessCenterIcon /> },
                          { label: 'Candidates', value: '2M+', icon: <PeopleIcon /> },
                          { label: 'Success Rate', value: '95%', icon: <TrendingUpIcon /> },
                        ].map((stat, index) => (
                          <Grid item xs={4} key={index}>
                            <StatBox>
                              <Avatar
                                sx={{
                                  width: 44,
                                  height: 44,
                                  bgcolor: 'rgba(255,255,255,0.15)',
                                  mx: 'auto',
                                  mb: 1,
                                }}
                              >
                                {stat.icon}
                              </Avatar>
                              <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
                                {stat.value}
                              </Typography>
                              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                                {stat.label}
                              </Typography>
                            </StatBox>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Zoom>

                  {/* Trust Badges */}
                  <Stack direction="row" spacing={1.5} sx={{ mt: 4 }} flexWrap="wrap" useFlexGap>
                    <TrustBadge icon={<ShieldIcon sx={{ fontSize: 18 }} />} label="Enterprise Grade" size="small" />
                    <TrustBadge icon={<VerifiedIcon sx={{ fontSize: 18 }} />} label="SOC 2 Certified" size="small" />
                    <TrustBadge icon={<TaskAltIcon sx={{ fontSize: 18 }} />} label="GDPR Compliant" size="small" />
                  </Stack>
                </CardContent>
              </InfoCard>
            </Grid>
          )}

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', justifyContent: isMobile ? 'center' : 'flex-start' }}>
              <Zoom in timeout={600}>
                <LoginCard>
                  {/* Card Header */}
                  <CardHeader>
                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                      <IconContainer>
                        <LoginIcon sx={{ fontSize: 45 }} />
                      </IconContainer>
                      <Typography variant="h4" sx={{ fontWeight: 800, mt: 2, mb: 1 }}>
                        Employer Portal
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Access your company's recruitment dashboard
                      </Typography>
                      <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
                        <Chip
                          icon={<BusinessCenterIcon sx={{ fontSize: 18 }} />}
                          label="Employer Access"
                          sx={{
                            bgcolor: 'rgba(255,255,255,0.2)',
                            color: '#fff',
                            fontWeight: 600,
                            '& .MuiChip-icon': { color: '#fff' },
                          }}
                        />
                      </Stack>
                    </Box>
                  </CardHeader>

                  {/* Card Body */}
                  <CardBody>
                    {/* Quick Login Toggle */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                        ⚡ Quick Demo Access
                      </Typography>
                      <Chip
                        label={showQuickLogin ? 'Hide' : 'Show'}
                        size="small"
                        onClick={() => setShowQuickLogin(!showQuickLogin)}
                        sx={{
                          cursor: 'pointer',
                          bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                          color: DESIGN_TOKENS.colors.primary.main,
                          fontWeight: 600,
                          '&:hover': {
                            bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.2),
                          },
                        }}
                      />
                    </Stack>

                    {/* Quick Login Options */}
                    {showQuickLogin && (
                      <Fade in timeout={300}>
                        <Grid container spacing={2} sx={{ mb: 3 }}>
                          {[
                            { type: 'startup', label: 'Startup Demo', icon: <RocketIcon />, desc: 'Small company' },
                            { type: 'enterprise', label: 'Enterprise Demo', icon: <CorporateFareIcon />, desc: 'Large organization' },
                          ].map((account) => (
                            <Grid item xs={6} key={account.type}>
                              <QuickLoginCard onClick={() => handleQuickLogin(account.type)}>
                                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                                  <Avatar
                                    sx={{
                                      width: 44,
                                      height: 44,
                                      bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                                      color: DESIGN_TOKENS.colors.primary.main,
                                      mx: 'auto',
                                      mb: 1,
                                    }}
                                  >
                                    {account.icon}
                                  </Avatar>
                                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                    {account.label}
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                    {account.desc}
                                  </Typography>
                                </CardContent>
                              </QuickLoginCard>
                            </Grid>
                          ))}
                        </Grid>
                      </Fade>
                    )}

                    {/* Alerts */}
                    {error && (
                      <Fade in timeout={300}>
                        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError('')}>
                          {error}
                        </Alert>
                      </Fade>
                    )}

                    {success && (
                      <Fade in timeout={300}>
                        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} icon={<CheckCircleIcon />}>
                          {success}
                        </Alert>
                      </Fade>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit}>
                      <Stack spacing={2.5}>
                        {/* Company Email */}
                        <StyledTextField
                          fullWidth
                          label="Company Email"
                          name="email"
                          type="email"
                          placeholder="company@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={() => handleBlur('email')}
                          error={touched.email && !!errors.email}
                          helperText={touched.email && errors.email}
                          disabled={loading}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <AlternateEmailIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                              </InputAdornment>
                            ),
                            endAdornment: touched.email && !errors.email && formData.email && (
                              <InputAdornment position="end">
                                <CheckCircleIcon sx={{ color: DESIGN_TOKENS.colors.success.main, fontSize: 20 }} />
                              </InputAdornment>
                            ),
                          }}
                        />

                        {/* Company Name */}
                        <StyledTextField
                          fullWidth
                          label="Company Name"
                          name="companyName"
                          placeholder="Your Company Name"
                          value={formData.companyName}
                          onChange={handleChange}
                          onBlur={() => handleBlur('companyName')}
                          error={touched.companyName && !!errors.companyName}
                          helperText={touched.companyName && errors.companyName}
                          disabled={loading}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <CorporateFareIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                              </InputAdornment>
                            ),
                            endAdornment: touched.companyName && !errors.companyName && formData.companyName && (
                              <InputAdornment position="end">
                                <CheckCircleIcon sx={{ color: DESIGN_TOKENS.colors.success.main, fontSize: 20 }} />
                              </InputAdornment>
                            ),
                          }}
                        />

                        {/* Password */}
                        <StyledTextField
                          fullWidth
                          label="Password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter your password"
                          value={formData.password}
                          onChange={handleChange}
                          onBlur={() => handleBlur('password')}
                          error={touched.password && !!errors.password}
                          helperText={touched.password && errors.password}
                          disabled={loading}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <VpnKeyIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                              </InputAdornment>
                            ),
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={() => setShowPassword(!showPassword)}
                                  edge="end"
                                  disabled={loading}
                                >
                                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />

                        {/* Remember Me & Forgot Password */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                disabled={loading}
                                sx={{
                                  '&.Mui-checked': {
                                    color: DESIGN_TOKENS.colors.primary.main,
                                  },
                                }}
                              />
                            }
                            label={
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                Remember me
                              </Typography>
                            }
                          />
                          <Link
                            component={RouterLink}
                            to="/employer-forgot"
                            underline="hover"
                            sx={{
                              fontWeight: 600,
                              fontSize: '0.875rem',
                              color: DESIGN_TOKENS.colors.primary.main,
                            }}
                          >
                            Forgot Password?
                          </Link>
                        </Stack>

                        {/* Submit Button */}
                        <PrimaryButton
                          type="submit"
                          fullWidth
                          disabled={loading}
                          endIcon={
                            loading ? (
                              <CircularProgress size={20} color="inherit" />
                            ) : (
                              <ArrowForwardIcon />
                            )
                          }
                        >
                          {loading ? 'Signing In...' : 'Sign In as Employer'}
                        </PrimaryButton>
                      </Stack>
                    </form>

                    {/* Divider */}
                    <Divider sx={{ my: 3 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, px: 2 }}>
                        OR CONTINUE WITH
                      </Typography>
                    </Divider>

                    {/* OAuth Buttons */}
                    <Grid container spacing={2} sx={{ mb: 3 }}>
                      {oauthProviders.map((provider) => (
                        <Grid item xs={6} key={provider.name}>
                          <SocialButton
                            fullWidth
                            variant="outlined"
                            startIcon={provider.icon}
                            provider={provider.color}
                            onClick={() => handleOAuthLogin(provider.name)}
                            disabled={loading}
                          >
                            {provider.name}
                          </SocialButton>
                        </Grid>
                      ))}
                    </Grid>

                    {/* More OAuth Options */}
                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', textAlign: 'center', mb: 1.5, fontWeight: 600 }}
                      >
                        More options
                      </Typography>
                      <Stack direction="row" spacing={1.5} justifyContent="center">
                        {[
                          { name: 'Apple', icon: <AppleIcon /> },
                          { name: 'GitHub', icon: <GitHubIcon /> },
                          { name: 'Facebook', icon: <FacebookIcon /> },
                        ].map((provider) => (
                          <Tooltip key={provider.name} title={provider.name} arrow>
                            <IconButton
                              sx={{
                                border: '2px solid',
                                borderColor: alpha('#000', 0.1),
                                '&:hover': {
                                  borderColor: DESIGN_TOKENS.colors.primary.main,
                                  bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.05),
                                  transform: 'scale(1.1)',
                                },
                                transition: 'all 0.3s ease',
                              }}
                              onClick={() => handleOAuthLogin(provider.name)}
                              disabled={loading}
                            >
                              {provider.icon}
                            </IconButton>
                          </Tooltip>
                        ))}
                      </Stack>
                    </Box>

                    {/* Sign Up Link */}
                    <Box sx={{ textAlign: 'center', pt: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        New to our platform?{' '}
                        <Link
                          component={RouterLink}
                          to="/employer-signup"
                          underline="hover"
                          sx={{
                            fontWeight: 700,
                            color: DESIGN_TOKENS.colors.primary.main,
                          }}
                        >
                          Register your company
                        </Link>
                      </Typography>
                    </Box>

                    {/* Enterprise Solutions Banner */}
                    <Box
                      onClick={() => setEnterpriseDialog(true)}
                      sx={{
                        mt: 3,
                        p: 2.5,
                        borderRadius: DESIGN_TOKENS.borderRadius.md,
                        background: alpha(DESIGN_TOKENS.colors.primary.main, 0.04),
                        border: `1px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: DESIGN_TOKENS.colors.primary.main,
                          transform: 'translateY(-2px)',
                          boxShadow: `0 8px 24px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.15)}`,
                        },
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                            color: DESIGN_TOKENS.colors.primary.main,
                          }}
                        >
                          <WorkspacePremiumIcon />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: DESIGN_TOKENS.colors.primary.main }}>
                            Enterprise Solutions
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Advanced features • Dedicated support
                          </Typography>
                        </Box>
                        <KeyboardArrowRightIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                      </Stack>
                    </Box>

                    {/* Footer Security Badges */}
                    <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                      <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" useFlexGap>
                        <Chip
                          icon={<ShieldIcon sx={{ fontSize: 16 }} />}
                          label="Enterprise Security"
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                        <Chip
                          icon={<VerifiedIcon sx={{ fontSize: 16 }} />}
                          label="SOC 2 Certified"
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                        <Chip
                          icon={<TaskAltIcon sx={{ fontSize: 16 }} />}
                          label="GDPR Compliant"
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                      </Stack>
                    </Box>
                  </CardBody>
                </LoginCard>
              </Zoom>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Enterprise Dialog */}
      <Dialog
        open={enterpriseDialog}
        onClose={() => setEnterpriseDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: DESIGN_TOKENS.borderRadius.lg } }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              sx={{
                bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                color: DESIGN_TOKENS.colors.primary.main,
              }}
            >
              <WorkspacePremiumIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Enterprise Solutions
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Unlock the full power of our platform
              </Typography>
            </Box>
            <IconButton sx={{ ml: 'auto' }} onClick={() => setEnterpriseDialog(false)}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {enterpriseFeatures.map((feature, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card
                  variant="outlined"
                  sx={{
                    height: '100%',
                    borderRadius: DESIGN_TOKENS.borderRadius.md,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: DESIGN_TOKENS.colors.primary.main,
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 24px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
                    },
                  }}
                >
                  <CardContent>
                    <Avatar
                      sx={{
                        bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                        color: DESIGN_TOKENS.colors.primary.main,
                        mb: 2,
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setEnterpriseDialog(false)}>Close</Button>
          <PrimaryButton onClick={() => setEnterpriseDialog(false)}>
            Contact Sales Team
          </PrimaryButton>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default EmployerLogin;