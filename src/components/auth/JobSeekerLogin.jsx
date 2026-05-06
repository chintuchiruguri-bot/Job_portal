// ================================================================
// ULTIMATE JOBSEEKER LOGIN PAGE - ENHANCED EDITION
// Professional & Commercial Grade UI with Advanced Features
// Multi-Provider OAuth | Real-time Validation | Premium Design
// Version: 6.0 - Enhanced Professional Edition
// ================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box, Container, Paper, Typography, TextField, Button, Stack,
  IconButton, InputAdornment, Divider, Link, Alert, Checkbox,
  FormControlLabel, Chip, Avatar, Card, CardContent, Fade, Slide,
  CircularProgress, Tooltip, useTheme, useMediaQuery, alpha, Grid,
  List, ListItem, ListItemIcon, ListItemText, Zoom, Badge, Dialog,
  DialogTitle, DialogContent, DialogActions, AvatarGroup, LinearProgress, Collapse,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Visibility, VisibilityOff, PersonOutline, LockOutlined, Google, GitHub,
  LinkedIn, Email, CheckCircle, Security, Speed, Verified, TrendingUp,
  ArrowForward, Close, Info, Facebook, Twitter, Apple, Microsoft, Language,
  WorkOutline, Star, EmojiEvents, AutoAwesome, Rocket, Psychology,
  Groups, BusinessCenter, LocalOffer, Timer, Bolt, FlashOn, ChatBubble,
  Notifications, TrendingDown, ErrorOutline, Warning,
} from '@mui/icons-material';

// Custom Naukri Icon
const NaukriIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
  </svg>
);

// ============================================
// ENHANCED ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const gradientShift = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const scaleIn = keyframes`
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

// ============================================
// ENHANCED STYLED COMPONENTS
// ============================================
const StyledContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
      radial-gradient(circle at 20% 30%, rgba(102, 126, 234, 0.2) 0%, transparent 50%),
      radial-gradient(circle at 80% 70%, rgba(118, 75, 162, 0.2) 0%, transparent 50%)
    `,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    opacity: 0.3,
  },
}));

const FloatingElement = styled(Box)(({ delay }) => ({
  position: 'absolute',
  animation: `${float} 6s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  opacity: 0.15,
  pointerEvents: 'none',
}));

const LoginCard = styled(Paper)(({ theme }) => ({
  maxWidth: 480,
  width: '100%',
  padding: theme.spacing(5),
  borderRadius: 24,
  background: '#fff',
  boxShadow: '0 30px 90px rgba(0, 0, 0, 0.3)',
  position: 'relative',
  zIndex: 1,
  animation: `${fadeIn} 0.6s ease-out`,
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
    maxWidth: '100%',
  },
}));

const InfoCard = styled(Card)(({ theme }) => ({
  maxWidth: 480,
  width: '100%',
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(20px)',
  borderRadius: 24,
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: '#fff',
  position: 'relative',
  zIndex: 1,
  animation: `${slideInLeft} 0.8s ease-out`,
  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}));

const SocialButton = styled(Button)(({ theme, provider }) => {
  const colors = {
    google: { main: '#DB4437', hover: '#C33D2E', bg: '#FFF' },
    linkedin: { main: '#0A66C2', hover: '#004182', bg: '#FFF' },
    github: { main: '#24292e', hover: '#1a1e22', bg: '#FFF' },
    naukri: { main: '#4A90E2', hover: '#357ABD', bg: '#FFF' },
    apple: { main: '#000000', hover: '#333333', bg: '#FFF' },
    microsoft: { main: '#00A4EF', hover: '#008CCC', bg: '#FFF' },
  };

  const color = colors[provider] || colors.google;

  return {
    padding: theme.spacing(1.5),
    borderRadius: 12,
    border: `2px solid ${alpha(color.main, 0.2)}`,
    color: color.main,
    fontWeight: 600,
    textTransform: 'none',
    backgroundColor: color.bg,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      borderColor: color.main,
      backgroundColor: alpha(color.main, 0.05),
      transform: 'translateY(-2px)',
      boxShadow: `0 8px 20px ${alpha(color.main, 0.25)}`,
    },
  };
});

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    transition: 'all 0.3s',
    '&:hover': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.primary.main,
      },
    },
    '&.Mui-focused': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: 2,
      },
    },
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.8),
  borderRadius: 12,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  fontWeight: 700,
  fontSize: '1.05rem',
  textTransform: 'none',
  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
  backgroundSize: '200% 200%',
  animation: `${gradientShift} 3s ease infinite`,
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
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
    transition: 'left 0.5s',
  },
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 35px rgba(102, 126, 234, 0.6)',
    '&::before': {
      left: '100%',
    },
  },
  '&:active': {
    transform: 'translateY(-1px)',
  },
}));

const FeatureChip = styled(Chip)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  color: '#fff',
  fontWeight: 600,
  padding: theme.spacing(2, 1),
  '& .MuiChip-icon': {
    color: '#fff',
    animation: `${pulse} 2s ease-in-out infinite`,
  },
}));

const QuickLoginCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid',
  borderColor: alpha(theme.palette.primary.main, 0.2),
  marginBottom: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================
const UltimateJobSeekerLoginEnhanced = () => {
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
  const [demoDialog, setDemoDialog] = useState(false);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation for touched fields
    if (touched[name]) {
      validateField(name, value);
    }
    
    if (error) setError('');
  };

  // Handle Blur
  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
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
        errorMsg = 'Email is required';
      } else if (!validateEmail(value)) {
        errorMsg = 'Please enter a valid email address';
      }
    } else if (field === 'password') {
      if (!value) {
        errorMsg = 'Password is required';
      } else if (value.length < 6) {
        errorMsg = 'Password must be at least 6 characters';
      }
    }
    
    setErrors(prev => ({ ...prev, [field]: errorMsg }));
    return !errorMsg;
  };

  // Validate Form
  const validateForm = () => {
    const emailValid = validateField('email', formData.email);
    const passwordValid = validateField('password', formData.password);
    return emailValid && passwordValid;
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Mark all as touched
    setTouched({ email: true, password: true });
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSuccess('✓ Login successful! Redirecting to dashboard...');
      
      setTimeout(() => {
        navigate('/app/dashboard');
      }, 1500);
      
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OAuth Login
  const handleOAuthLogin = async (provider) => {
    setLoading(true);
    setError('');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log(`Initiating ${provider} OAuth flow...`);
      setSuccess(`✓ Connecting to ${provider}...`);
      
      setTimeout(() => {
        navigate('/app/dashboard');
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
      jobseeker: { email: 'demo@jobseeker.com', password: 'demo123' },
      recruiter: { email: 'recruiter@company.com', password: 'recruiter123' },
    };
    
    const account = demoAccounts[accountType];
    setFormData(account);
    setTouched({ email: true, password: true });
  };

  // OAuth Providers
  const oauthProviders = [
    { name: 'Google', icon: <Google />, color: 'google', popular: true },
    { name: 'LinkedIn', icon: <LinkedIn />, color: 'linkedin', popular: true },
    { name: 'GitHub', icon: <GitHub />, color: 'github', popular: false },
    { name: 'Naukri', icon: <NaukriIcon />, color: 'naukri', popular: true },
  ];

  const features = [
    { icon: <Bolt />, title: 'Instant Matching', desc: 'IRS finds perfect jobs for you' },
    { icon: <Verified />, title: '50K+ Companies', desc: 'All verified and trusted' },
    { icon: <TrendingUp />, title: 'Career Growth', desc: 'Personalized recommendations' },
    { icon: <Speed />, title: 'Quick Apply', desc: 'One-click applications' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer',
      company: 'TechCorp',
      avatar: 'https://i.pravatar.cc/150?img=5',
      quote: 'Found my dream job in 2 weeks!',
    },
    {
      name: 'Rahul Mehta',
      role: 'Product Manager',
      company: 'StartupXYZ',
      avatar: 'https://i.pravatar.cc/150?img=12',
      quote: 'Amazing platform with great matches.',
    },
  ];

  return (
    <StyledContainer>
      {/* Floating Elements */}
      <FloatingElement delay={0} sx={{ top: '10%', right: '8%' }}>
        <Rocket sx={{ fontSize: 100, color: 'white' }} />
      </FloatingElement>
      <FloatingElement delay={2} sx={{ bottom: '20%', left: '5%' }}>
        <AutoAwesome sx={{ fontSize: 80, color: 'white' }} />
      </FloatingElement>
      <FloatingElement delay={4} sx={{ top: '50%', right: '3%' }}>
        <EmojiEvents sx={{ fontSize: 90, color: 'white' }} />
      </FloatingElement>

      <Container maxWidth="xl">
        <Grid container spacing={6} alignItems="center" sx={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
          {/* Left Side - Info Card (Desktop Only) */}
          {!isMobile && (
            <Grid item md={5}>
              <InfoCard elevation={0}>
                <CardContent sx={{ p: 5 }}>
                  {/* Logo/Brand */}
                  <Box sx={{ mb: 5 }}>
                    <Badge
                      badgeContent="IRA"
                      color="secondary"
                      sx={{
                        '& .MuiBadge-badge': {
                          fontSize: '0.7rem',
                          fontWeight: 900,
                          height: 24,
                          minWidth: 24,
                        },
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 80,
                          height: 80,
                          background: 'rgba(255, 255, 255, 0.2)',
                          backdropFilter: 'blur(10px)',
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          mb: 2,
                          animation: `${pulse} 2s ease-in-out infinite`,
                        }}
                      >
                        <BusinessCenter sx={{ fontSize: 40, color: '#fff' }} />
                      </Avatar>
                    </Badge>
                    <Typography 
                      variant="h3" 
                      sx={{ 
                        fontWeight: 900, 
                        mb: 2,
                        letterSpacing: '-1px',
                      }}
                    >
                      Welcome Back to
                      <br />
                      Your Career Hub
                    </Typography>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        opacity: 0.95,
                        fontWeight: 400,
                        lineHeight: 1.6,
                      }}
                    >
                      Join 2M+ professionals who found their dream jobs with AI-powered matching
                    </Typography>
                  </Box>

                  {/* Features */}
                  <Stack spacing={3}>
                    {features.map((feature, index) => (
                      <Slide key={index} direction="right" in timeout={800 + index * 100}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <Avatar
                            sx={{
                              width: 48,
                              height: 48,
                              background: 'rgba(255, 255, 255, 0.15)',
                              backdropFilter: 'blur(10px)',
                            }}
                          >
                            {feature.icon}
                          </Avatar>
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                              {feature.title}
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9 }}>
                              {feature.desc}
                            </Typography>
                          </Box>
                        </Box>
                      </Slide>
                    ))}
                  </Stack>

                  {/* Stats */}
                  <Zoom in timeout={1200}>
                    <Box sx={{ mt: 5, pt: 4, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                      <Grid container spacing={3}>
                        {[
                          { label: 'Active Users', value: '2M+', icon: <Groups /> },
                          { label: 'Companies', value: '50K+', icon: <BusinessCenter /> },
                          { label: 'Success Rate', value: '98%', icon: <TrendingUp /> },
                        ].map((stat, index) => (
                          <Grid item xs={4} key={index}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Avatar
                                sx={{
                                  width: 48,
                                  height: 48,
                                  bgcolor: 'rgba(255,255,255,0.2)',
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
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Zoom>

                  {/* Testimonials */}
                  <Fade in timeout={1400}>
                    <Box sx={{ mt: 4 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                        💬 What Our Users Say
                      </Typography>
                      {testimonials.map((testimonial, index) => (
                        <Card
                          key={index}
                          sx={{
                            mb: 2,
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: 3,
                          }}
                        >
                          <CardContent sx={{ p: 2 }}>
                            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                              <Avatar src={testimonial.avatar} sx={{ width: 40, height: 40 }} />
                              <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                  {testimonial.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                  {testimonial.role} @ {testimonial.company}
                                </Typography>
                              </Box>
                            </Stack>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
                              "{testimonial.quote}"
                            </Typography>
                            <Stack direction="row" spacing={0.5} sx={{ mt: 1 }}>
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} sx={{ fontSize: 16, color: '#FFD700' }} />
                              ))}
                            </Stack>
                          </CardContent>
                        </Card>
                      ))}
                    </Box>
                  </Fade>

                  {/* Trust Badges */}
                  <Stack direction="row" spacing={1.5} sx={{ mt: 4 }} flexWrap="wrap" useFlexGap>
                    <FeatureChip icon={<Security />} label="ISO Certified" size="small" />
                    <FeatureChip icon={<Verified />} label="GDPR Compliant" size="small" />
                    <FeatureChip icon={<CheckCircle />} label="100% Secure" size="small" />
                  </Stack>
                </CardContent>
              </InfoCard>
            </Grid>
          )}

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={7}>
            <Zoom in timeout={600}>
              <LoginCard elevation={0}>
                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  {isMobile && (
                    <Avatar
                      sx={{
                        width: 64,
                        height: 64,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        margin: '0 auto',
                        mb: 2,
                        animation: `${pulse} 2s ease-in-out infinite`,
                      }}
                    >
                      <PersonOutline sx={{ fontSize: 32 }} />
                    </Avatar>
                  )}
                  
                  <Typography
                    variant="h4"
                    gutterBottom
                    sx={{
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      letterSpacing: '-0.5px',
                    }}
                  >
                    Welcome Back!
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Sign in to continue your job search journey
                  </Typography>

                  {/* Quick Info Banner */}
                  <Slide direction="down" in timeout={800}>
                    <Box
                      sx={{
                        mt: 2,
                        p: 1.5,
                        bgcolor: alpha('#667eea', 0.1),
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: alpha('#667eea', 0.3),
                        cursor: 'pointer',
                      }}
                      onClick={() => setDemoDialog(true)}
                    >
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <Info sx={{ fontSize: 20, color: '#667eea' }} />
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#667eea' }}>
                          💼 New here? Try our demo account
                        </Typography>
                      </Stack>
                    </Box>
                  </Slide>
                </Box>

                {/* Quick Login Options */}
                <Collapse in={showQuickLogin}>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 1, display: 'block' }}>
                      ⚡ Quick Login
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        { type: 'jobseeker', label: 'Job Seeker Demo', icon: <PersonOutline /> },
                        { type: 'recruiter', label: 'Recruiter Demo', icon: <BusinessCenter /> },
                      ].map((account) => (
                        <Grid item xs={6} key={account.type}>
                          <QuickLoginCard onClick={() => handleQuickLogin(account.type)}>
                            <CardContent sx={{ p: 1.5, textAlign: 'center' }}>
                              <Avatar
                                sx={{
                                  width: 40,
                                  height: 40,
                                  bgcolor: alpha('#667eea', 0.1),
                                  color: '#667eea',
                                  mx: 'auto',
                                  mb: 1,
                                }}
                              >
                                {account.icon}
                              </Avatar>
                              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                                {account.label}
                              </Typography>
                            </CardContent>
                          </QuickLoginCard>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Collapse>

                {/* Alerts */}
                {error && (
                  <Fade in timeout={300}>
                    <Alert 
                      severity="error" 
                      sx={{ mb: 3, borderRadius: 2 }}
                      onClose={() => setError('')}
                    >
                      {error}
                    </Alert>
                  </Fade>
                )}

                {success && (
                  <Fade in timeout={300}>
                    <Alert 
                      severity="success" 
                      sx={{ mb: 3, borderRadius: 2 }}
                      icon={<CheckCircle />}
                    >
                      {success}
                    </Alert>
                  </Fade>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit}>
                  <Stack spacing={2.5}>
                    <StyledTextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      error={touched.email && !!errors.email}
                      helperText={touched.email && errors.email}
                      disabled={loading}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email color="action" />
                          </InputAdornment>
                        ),
                        endAdornment: touched.email && !errors.email && formData.email && (
                          <InputAdornment position="end">
                            <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />
                          </InputAdornment>
                        ),
                      }}
                    />

                    <StyledTextField
                      fullWidth
                      label="Password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={() => handleBlur('password')}
                      error={touched.password && !!errors.password}
                      helperText={touched.password && errors.password}
                      disabled={loading}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockOutlined color="action" />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                              disabled={loading}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            disabled={loading}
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
                        to="/jobseeker/forgot-password"
                        underline="hover"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.875rem',
                          color: 'primary.main',
                        }}
                      >
                        Forgot Password?
                      </Link>
                    </Stack>

                    <GradientButton
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading}
                      endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForward />}
                    >
                      {loading ? 'Signing In...' : 'Sign In'}
                    </GradientButton>
                  </Stack>
                </form>

                {/* Divider */}
                <Divider sx={{ my: 3 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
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
                        onClick={() => handleOAuthLogin(provider.name.toLowerCase())}
                        disabled={loading}
                      >
                        {provider.name}
                        {provider.popular && (
                          <Chip
                            label="Popular"
                            size="small"
                            sx={{
                              ml: 0.5,
                              height: 18,
                              fontSize: '0.65rem',
                              fontWeight: 700,
                              bgcolor: alpha('#667eea', 0.1),
                              color: '#667eea',
                            }}
                          />
                        )}
                      </SocialButton>
                    </Grid>
                  ))}
                </Grid>

                {/* Additional OAuth */}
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
                      { name: 'Apple', icon: <Apple />, color: 'apple' },
                      { name: 'Microsoft', icon: <Microsoft />, color: 'microsoft' },
                      { name: 'Facebook', icon: <Facebook />, color: 'facebook' },
                      { name: 'Twitter', icon: <Twitter />, color: 'twitter' },
                    ].map((provider) => (
                      <Tooltip key={provider.name} title={provider.name} arrow>
                        <IconButton
                          sx={{
                            border: '2px solid',
                            borderColor: 'divider',
                            '&:hover': {
                              borderColor: 'primary.main',
                              transform: 'scale(1.1)',
                            },
                            transition: 'all 0.3s',
                          }}
                          onClick={() => handleOAuthLogin(provider.name.toLowerCase())}
                          disabled={loading}
                        >
                          {provider.icon}
                        </IconButton>
                      </Tooltip>
                    ))}
                  </Stack>
                </Box>

                {/* Sign Up Link */}
                <Box sx={{ textAlign: 'center', pt: 2, pb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Don't have an account?{' '}
                    <Link
                      component={RouterLink}
                      to="/signup"
                      underline="hover"
                      sx={{
                        fontWeight: 700,
                        color: 'primary.main',
                      }}
                    >
                      Sign Up Free
                    </Link>
                  </Typography>
                </Box>

                {/* Terms */}
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  sx={{ textAlign: 'center', display: 'block', lineHeight: 1.6 }}
                >
                  By continuing, you agree to our{' '}
                  <Link href="/terms" underline="hover" sx={{ fontWeight: 600 }}>
                    Terms of Service
                  </Link>
                  {' '}and{' '}
                  <Link href="/privacy" underline="hover" sx={{ fontWeight: 600 }}>
                    Privacy Policy
                  </Link>
                </Typography>

                {/* Footer Security Info */}
                <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" useFlexGap>
                    <Chip icon={<Security />} label="256-bit Encryption" size="small" variant="outlined" />
                    <Chip icon={<Verified />} label="GDPR Compliant" size="small" variant="outlined" />
                    <Chip icon={<CheckCircle />} label="100% Safe" size="small" variant="outlined" />
                  </Stack>
                </Box>
              </LoginCard>
            </Zoom>
          </Grid>
        </Grid>
      </Container>

      {/* Demo Dialog */}
      <Dialog
        open={demoDialog}
        onClose={() => setDemoDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: '#667eea' }}>
              <Info />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Try Demo Account
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Experience the platform without signing up
              </Typography>
            </Box>
            <IconButton sx={{ ml: 'auto' }} onClick={() => setDemoDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <List>
            {[
              'Browse 50K+ verified job listings',
              'Try AI-powered job matching',
              'Test the application process',
              'View personalized recommendations',
            ].map((feature, index) => (
              <ListItem key={index}>
                <ListItemIcon>
                  <CheckCircle sx={{ color: '#667eea' }} />
                </ListItemIcon>
                <ListItemText primary={feature} />
              </ListItem>
            ))}
          </List>
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="body2">
              <strong>Quick Tip:</strong> Use the "Quick Login" buttons above the form to auto-fill demo credentials!
            </Typography>
          </Alert>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setDemoDialog(false)}>
            Close
          </Button>
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
            onClick={() => {
              handleQuickLogin('jobseeker');
              setDemoDialog(false);
            }}
          >
            Try Demo Now
          </Button>
        </DialogActions>
      </Dialog>
    </StyledContainer>
  );
};

export default UltimateJobSeekerLoginEnhanced;