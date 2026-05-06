import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box, Container, Paper, Typography, TextField, Button, Stack, InputAdornment,
  Alert, Avatar, Fade, CircularProgress, useTheme, useMediaQuery, alpha,
  IconButton, LinearProgress, Chip, Grid, Stepper, Step, StepLabel, Zoom,
  Slide, Card, CardContent, Divider, List, ListItem, ListItemIcon, ListItemText,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Email, ArrowBack, CheckCircle, LockReset, Send, VerifiedUser, Timer,
  Lock, Visibility, VisibilityOff, Security, Shield, Fingerprint,
  VpnKey, Refresh, AutoAwesome, BoltOutlined, StarOutlined,
  LocalPolice, Whatshot, FlashOn, TrendingUp, CheckCircleOutline,
  RadioButtonChecked, FiberManualRecord, Speed, Psychology, Rocket,
} from '@mui/icons-material';

// Advanced Keyframe Animations
const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px) translateX(0px); }
  25% { transform: translateY(-15px) translateX(10px); }
  50% { transform: translateY(-5px) translateX(-10px); }
  75% { transform: translateY(-20px) translateX(5px); }
`;

const pulseGlow = keyframes`
  0%, 100% { 
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.4),
                0 0 40px rgba(102, 126, 234, 0.2),
                0 0 60px rgba(102, 126, 234, 0.1);
  }
  50% { 
    box-shadow: 0 0 30px rgba(102, 126, 234, 0.6),
                0 0 60px rgba(102, 126, 234, 0.4),
                0 0 90px rgba(102, 126, 234, 0.2);
  }
`;

const rotate3D = keyframes`
  0% { transform: rotateY(0deg) rotateX(0deg); }
  50% { transform: rotateY(180deg) rotateX(10deg); }
  100% { transform: rotateY(360deg) rotateX(0deg); }
`;

const shimmerEffect = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const gradientShift = keyframes`
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
`;

const scaleIn = keyframes`
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const slideUp = keyframes`
  0% {
    transform: translateY(30px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`;

const ripple = keyframes`
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(2.4);
    opacity: 0;
  }
`;

const particleFloat = keyframes`
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
  25% {
    transform: translate(10px, -20px) scale(1.2);
    opacity: 0.6;
  }
  50% {
    transform: translate(-10px, -40px) scale(0.9);
    opacity: 0.4;
  }
  75% {
    transform: translate(15px, -30px) scale(1.1);
    opacity: 0.5;
  }
`;

const neonBlink = keyframes`
  0%, 100% {
    text-shadow: 0 0 10px rgba(102, 126, 234, 0.8),
                 0 0 20px rgba(102, 126, 234, 0.6),
                 0 0 30px rgba(102, 126, 234, 0.4);
  }
  50% {
    text-shadow: 0 0 20px rgba(102, 126, 234, 1),
                 0 0 40px rgba(102, 126, 234, 0.8),
                 0 0 60px rgba(102, 126, 234, 0.6);
  }
`;

// Styled Components
const FuturisticContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: `
    radial-gradient(ellipse at top, rgba(102, 126, 234, 0.3) 0%, transparent 50%),
    radial-gradient(ellipse at bottom, rgba(118, 75, 162, 0.3) 0%, transparent 50%),
    linear-gradient(135deg, #0a0e27 0%, #1a1d3a 50%, #0a0e27 100%)
  `,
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
    background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23667eea' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
  },
}));

const ParticleBox = styled(Box)(({ delay, size, left, top }) => ({
  position: 'absolute',
  width: size || '4px',
  height: size || '4px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  animation: `${particleFloat} ${8 + (delay || 0)}s ease-in-out infinite`,
  animationDelay: `${delay || 0}s`,
  left: left || '50%',
  top: top || '50%',
  opacity: 0.4,
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  maxWidth: 520,
  width: '100%',
  padding: theme.spacing(5),
  borderRadius: 32,
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(40px) saturate(180%)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  boxShadow: `
    0 8px 32px 0 rgba(0, 0, 0, 0.37),
    inset 0 0 60px rgba(102, 126, 234, 0.1)
  `,
  position: 'relative',
  zIndex: 1,
  animation: `${scaleIn} 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`,
  overflow: 'hidden',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
    borderRadius: 24,
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
    animation: `${shimmerEffect} 3s infinite`,
  },
}));

const NeonAvatar = styled(Avatar)(({ theme }) => ({
  width: 100,
  height: 100,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  margin: '0 auto',
  marginBottom: theme.spacing(3),
  animation: `${pulseGlow} 2s ease-in-out infinite`,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    borderRadius: '50%',
    filter: 'blur(10px)',
    opacity: 0.5,
    zIndex: -1,
  },
}));

const FuturisticTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 16,
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(102, 126, 234, 0.5)',
      boxShadow: '0 0 20px rgba(102, 126, 234, 0.2)',
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 0.08)',
      border: '1px solid rgba(102, 126, 234, 0.8)',
      boxShadow: '0 0 30px rgba(102, 126, 234, 0.3)',
      '& fieldset': {
        border: 'none',
      },
    },
    '& fieldset': {
      border: 'none',
    },
    '& input': {
      color: '#fff',
      fontSize: '1rem',
      fontWeight: 500,
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
    '&.Mui-focused': {
      color: '#667eea',
    },
  },
  '& .MuiFormHelperText-root': {
    color: 'rgba(255, 255, 255, 0.6)',
  },
}));

const HolographicButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 16,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  fontWeight: 700,
  fontSize: '1.1rem',
  textTransform: 'none',
  backgroundSize: '200% 200%',
  animation: `${gradientShift} 3s ease infinite`,
  position: 'relative',
  overflow: 'hidden',
  boxShadow: `
    0 0 20px rgba(102, 126, 234, 0.5),
    0 8px 32px rgba(102, 126, 234, 0.3)
  `,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
    transform: 'translate(-50%, -50%) scale(0)',
    transition: 'transform 0.5s',
  },
  '&:hover': {
    transform: 'translateY(-4px) scale(1.02)',
    boxShadow: `
      0 0 30px rgba(102, 126, 234, 0.7),
      0 12px 48px rgba(102, 126, 234, 0.5)
    `,
    '&::before': {
      transform: 'translate(-50%, -50%) scale(2)',
    },
  },
  '&:active': {
    transform: 'translateY(-2px) scale(0.98)',
  },
  '&:disabled': {
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'rgba(255, 255, 255, 0.3)',
  },
}));

const OTPInputField = styled(TextField)(({ theme }) => ({
  '& input': {
    textAlign: 'center',
    fontSize: '2rem',
    fontWeight: 800,
    letterSpacing: '1rem',
    color: '#fff',
    textShadow: '0 0 10px rgba(102, 126, 234, 0.5)',
  },
  '& .MuiOutlinedInput-root': {
    borderRadius: 16,
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    border: '2px solid rgba(102, 126, 234, 0.3)',
    '&:hover, &.Mui-focused': {
      border: '2px solid rgba(102, 126, 234, 0.8)',
      boxShadow: '0 0 30px rgba(102, 126, 234, 0.4)',
    },
    '& fieldset': {
      border: 'none',
    },
  },
}));

const NeonText = styled(Typography)(({ theme }) => ({
  fontWeight: 900,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  letterSpacing: '-1px',
  animation: `${neonBlink} 3s ease-in-out infinite`,
  position: 'relative',
}));

const InfoCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.03)',
  backdropFilter: 'blur(20px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2.5),
  marginBottom: theme.spacing(3),
}));

const TimerBox = styled(Box)(({ theme, warning }) => ({
  padding: theme.spacing(2.5),
  borderRadius: 16,
  background: warning 
    ? 'linear-gradient(135deg, rgba(244, 67, 54, 0.1) 0%, rgba(255, 152, 0, 0.1) 100%)'
    : 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(102, 126, 234, 0.1) 100%)',
  border: warning 
    ? '1px solid rgba(244, 67, 54, 0.3)'
    : '1px solid rgba(102, 126, 234, 0.3)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(3),
  animation: warning ? `${pulseGlow} 1s ease-in-out infinite` : 'none',
}));

const StepIndicator = styled(Box)(({ active }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  background: active 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    : 'rgba(255, 255, 255, 0.2)',
  transition: 'all 0.3s',
  boxShadow: active 
    ? '0 0 20px rgba(102, 126, 234, 0.8)'
    : 'none',
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 8,
  borderRadius: 8,
  background: 'rgba(255, 255, 255, 0.1)',
  '& .MuiLinearProgress-bar': {
    borderRadius: 8,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    backgroundSize: '200% 100%',
    animation: `${gradientShift} 2s ease infinite`,
  },
}));

const SuccessBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(5),
  borderRadius: 24,
  background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(102, 126, 234, 0.1) 100%)',
  border: '2px solid rgba(76, 175, 80, 0.3)',
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '200%',
    height: '200%',
    background: 'radial-gradient(circle, rgba(76, 175, 80, 0.2) 0%, transparent 70%)',
    animation: `${ripple} 2s ease-out infinite`,
    transform: 'translate(-50%, -50%)',
  },
}));

const SecurityBadge = styled(Chip)(({ theme }) => ({
  background: 'rgba(102, 126, 234, 0.2)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(102, 126, 234, 0.4)',
  color: '#667eea',
  fontWeight: 700,
  padding: theme.spacing(1.5),
  borderRadius: 12,
  '& .MuiChip-icon': {
    color: '#667eea',
  },
}));

const ForgotPasswordFuturistic = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Password, 4: Success
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const [countdown, setCountdown] = useState(0);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Auto-redirect after success
  useEffect(() => {
    if (step === 4) {
      const timer = setTimeout(() => {
        navigate('/login');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [step, navigate]);

  // OTP Timer
  useEffect(() => {
    let timer;
    if (otpCountdown > 0) {
      timer = setInterval(() => {
        setOtpCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setError('⏰ OTP expired. Please request a new one.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [otpCountdown]);

  // Resend Timer
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  // Password Strength Calculator
  useEffect(() => {
    if (newPassword) {
      let strength = 0;
      if (newPassword.length >= 8) strength += 25;
      if (newPassword.length >= 12) strength += 25;
      if (/[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword)) strength += 25;
      if (/[0-9]/.test(newPassword)) strength += 15;
      if (/[^a-zA-Z0-9]/.test(newPassword)) strength += 10;
      setPasswordStrength(Math.min(strength, 100));
    } else {
      setPasswordStrength(0);
    }
  }, [newPassword]);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 30) return '#f44336';
    if (passwordStrength < 60) return '#ff9800';
    if (passwordStrength < 80) return '#2196f3';
    return '#4caf50';
  };

  const getPasswordStrengthLabel = () => {
    if (passwordStrength < 30) return 'Weak';
    if (passwordStrength < 60) return 'Fair';
    if (passwordStrength < 80) return 'Good';
    return 'Strong';
  };

  // Step 1: Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setEmailError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOTP(otp);
      console.log('🔐 Generated OTP:', otp);
      
      setStep(2);
      setOtpCountdown(60); // 60 seconds
      setCountdown(120); // Can resend after 2 minutes
    } catch (err) {
      setError('❌ Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    if (!otp) {
      setOtpError('Please enter the OTP');
      return;
    }

    if (otp.length !== 6) {
      setOtpError('OTP must be 6 digits');
      return;
    }

    if (otpCountdown === 0) {
      setError('⏰ OTP has expired. Please request a new one.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (otp === generatedOTP) {
        setStep(3);
        setOtpError('');
      } else {
        setOtpError('❌ Invalid OTP. Please try again.');
      }
    } catch (err) {
      setError('❌ Failed to verify OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (!newPassword) {
      setPasswordError('Password is required');
      return;
    }

    if (!validatePassword(newPassword)) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    if (passwordStrength < 60) {
      setPasswordError('Please choose a stronger password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep(4);
    } catch (err) {
      setError('❌ Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (countdown > 0) return;
    
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOTP(newOtp);
      console.log('🔐 New OTP:', newOtp);
      
      setOtp('');
      setOtpError('');
      setError('');
      setOtpCountdown(60);
      setCountdown(120);
    } catch (err) {
      setError('❌ Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setError('');
    setOtpError('');
    setPasswordError('');
  };

  const getStepProgress = () => {
    return (step / 4) * 100;
  };

  // Render particles
  const renderParticles = () => {
    const particles = [];
    for (let i = 0; i < 20; i++) {
      particles.push(
        <ParticleBox
          key={i}
          delay={i * 0.4}
          size={`${Math.random() * 6 + 2}px`}
          left={`${Math.random() * 100}%`}
          top={`${Math.random() * 100}%`}
        />
      );
    }
    return particles;
  };

  return (
    <FuturisticContainer>
      {/* Animated Particles */}
      {renderParticles()}

      <Container maxWidth="sm">
        {/* Progress Indicator */}
        <Fade in timeout={400}>
          <Box sx={{ mb: 3 }}>
            <ProgressBar variant="determinate" value={getStepProgress()} />
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 2, px: 1 }}>
              {['Email', 'Verify', 'Reset', 'Done'].map((label, index) => (
                <Box key={label} sx={{ textAlign: 'center' }}>
                  <StepIndicator active={step >= index + 1} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: step >= index + 1 ? '#667eea' : 'rgba(255,255,255,0.4)',
                      fontWeight: 700,
                      display: 'block',
                      mt: 0.5,
                    }}
                  >
                    {label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Fade>

        <GlassCard elevation={0}>
          {/* Step 1: Email Input */}
          {step === 1 && (
            <Zoom in timeout={500}>
              <Box>
                <NeonAvatar>
                  <LockReset sx={{ fontSize: 50 }} />
                </NeonAvatar>

                <NeonText variant="h3" align="center" gutterBottom>
                  Forgot Password?
                </NeonText>
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{ color: 'rgba(255,255,255,0.7)', mb: 4, fontWeight: 500 }}
                >
                  No worries! We'll send you reset instructions
                </Typography>

                {error && (
                  <Fade in timeout={300}>
                    <Alert
                      severity="error"
                      onClose={() => setError('')}
                      sx={{
                        mb: 3,
                        borderRadius: 3,
                        background: 'rgba(244, 67, 54, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(244, 67, 54, 0.3)',
                        color: '#fff',
                      }}
                    >
                      {error}
                    </Alert>
                  </Fade>
                )}

                <InfoCard>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Security sx={{ fontSize: 32, color: '#667eea' }} />
                    <Box>
                      <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                        Secure Recovery Process
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Enter your email to receive a 6-digit OTP valid for 60 seconds
                      </Typography>
                    </Box>
                  </Stack>
                </InfoCard>

                <form onSubmit={handleSendOTP}>
                  <Stack spacing={3}>
                    <FuturisticTextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setEmailError('');
                        setError('');
                      }}
                      error={!!emailError}
                      helperText={emailError}
                      disabled={loading}
                      placeholder="your.email@example.com"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: 'rgba(255,255,255,0.5)' }} />
                          </InputAdornment>
                        ),
                      }}
                    />

                    <HolographicButton
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading}
                      endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Send />}
                    >
                      {loading ? 'Sending OTP...' : 'Send Reset Code'}
                    </HolographicButton>

                    <Button
                      fullWidth
                      variant="text"
                      startIcon={<ArrowBack />}
                      onClick={() => navigate('/login')}
                      disabled={loading}
                      sx={{
                        color: 'rgba(255,255,255,0.7)',
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: '#667eea',
                        },
                      }}
                    >
                      Back to Login
                    </Button>
                  </Stack>
                </form>

                <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

                <Stack direction="row" spacing={2} justifyContent="center" alignItems="center">
                  <SecurityBadge icon={<Shield />} label="256-bit Encryption" size="small" />
                  <SecurityBadge icon={<VerifiedUser />} label="Verified Secure" size="small" />
                </Stack>
              </Box>
            </Zoom>
          )}

          {/* Step 2: OTP Verification */}
          {step === 2 && (
            <Zoom in timeout={500}>
              <Box>
                <NeonAvatar>
                  <Fingerprint sx={{ fontSize: 50 }} />
                </NeonAvatar>

                <NeonText variant="h3" align="center" gutterBottom>
                  Verify OTP
                </NeonText>
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{ color: 'rgba(255,255,255,0.7)', mb: 4, fontWeight: 500 }}
                >
                  We sent a code to <strong style={{ color: '#667eea' }}>{email}</strong>
                </Typography>

                {error && (
                  <Fade in timeout={300}>
                    <Alert
                      severity="error"
                      onClose={() => setError('')}
                      sx={{
                        mb: 3,
                        borderRadius: 3,
                        background: 'rgba(244, 67, 54, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(244, 67, 54, 0.3)',
                        color: '#fff',
                      }}
                    >
                      {error}
                    </Alert>
                  </Fade>
                )}

                <TimerBox warning={otpCountdown < 20}>
                  <Timer sx={{ fontSize: 32, color: otpCountdown < 20 ? '#f44336' : '#4caf50' }} />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#fff' }}>
                      {Math.floor(otpCountdown / 60)}:{String(otpCountdown % 60).padStart(2, '0')}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {otpCountdown < 20 ? 'Hurry! Code expiring soon' : 'Time remaining'}
                    </Typography>
                  </Box>
                </TimerBox>

                <form onSubmit={handleVerifyOTP}>
                  <Stack spacing={3}>
                    <OTPInputField
                      fullWidth
                      value={otp}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                        setOtp(value);
                        setOtpError('');
                        setError('');
                      }}
                      error={!!otpError}
                      helperText={otpError || 'Enter 6-digit code'}
                      disabled={loading || otpCountdown === 0}
                      placeholder="000000"
                      inputProps={{ maxLength: 6 }}
                    />

                    <HolographicButton
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading || otp.length !== 6 || otpCountdown === 0}
                      endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <CheckCircle />}
                    >
                      {loading ? 'Verifying...' : 'Verify Code'}
                    </HolographicButton>

                    {countdown > 0 ? (
                      <InfoCard>
                        <Typography variant="body2" align="center" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                          Resend code in <strong style={{ color: '#667eea' }}>{countdown}s</strong>
                        </Typography>
                      </InfoCard>
                    ) : (
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={handleResendOTP}
                        disabled={loading}
                        startIcon={<Refresh />}
                        sx={{
                          color: '#667eea',
                          borderColor: 'rgba(102, 126, 234, 0.5)',
                          py: 1.5,
                          borderRadius: 3,
                          textTransform: 'none',
                          fontWeight: 600,
                          borderWidth: 2,
                          '&:hover': {
                            borderWidth: 2,
                            borderColor: '#667eea',
                            background: 'rgba(102, 126, 234, 0.1)',
                          },
                        }}
                      >
                        Resend OTP
                      </Button>
                    )}

                    <Button
                      fullWidth
                      variant="text"
                      startIcon={<ArrowBack />}
                      onClick={handleBack}
                      disabled={loading}
                      sx={{
                        color: 'rgba(255,255,255,0.7)',
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: '#667eea',
                        },
                      }}
                    >
                      Change Email
                    </Button>
                  </Stack>
                </form>

                <Box
                  sx={{
                    mt: 3,
                    p: 2,
                    borderRadius: 3,
                    background: 'rgba(102, 126, 234, 0.05)',
                    border: '1px solid rgba(102, 126, 234, 0.2)',
                  }}
                >
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'block', textAlign: 'center' }}>
                    💡 Demo Mode: Check console or use <strong style={{ color: '#667eea' }}>{generatedOTP}</strong>
                  </Typography>
                </Box>
              </Box>
            </Zoom>
          )}

          {/* Step 3: New Password */}
          {step === 3 && (
            <Zoom in timeout={500}>
              <Box>
                <NeonAvatar>
                  <VpnKey sx={{ fontSize: 50 }} />
                </NeonAvatar>

                <NeonText variant="h3" align="center" gutterBottom>
                  Create New Password
                </NeonText>
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{ color: 'rgba(255,255,255,0.7)', mb: 4, fontWeight: 500 }}
                >
                  Make it strong and memorable
                </Typography>

                {error && (
                  <Fade in timeout={300}>
                    <Alert
                      severity="error"
                      onClose={() => setError('')}
                      sx={{
                        mb: 3,
                        borderRadius: 3,
                        background: 'rgba(244, 67, 54, 0.1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(244, 67, 54, 0.3)',
                        color: '#fff',
                      }}
                    >
                      {error}
                    </Alert>
                  </Fade>
                )}

                {newPassword && (
                  <Fade in timeout={300}>
                    <Box sx={{ mb: 3 }}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                          Password Strength
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: getPasswordStrengthColor(),
                            fontWeight: 700,
                          }}
                        >
                          {getPasswordStrengthLabel()}
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={passwordStrength}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          background: 'rgba(255, 255, 255, 0.1)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 4,
                            background: getPasswordStrengthColor(),
                          },
                        }}
                      />
                    </Box>
                  </Fade>
                )}

                <InfoCard>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700, mb: 1.5 }}>
                    🔐 Password Requirements:
                  </Typography>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      ✓ At least 8 characters
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      ✓ Mix of uppercase & lowercase
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      ✓ Include numbers & special characters
                    </Typography>
                  </Stack>
                </InfoCard>

                <form onSubmit={handleResetPassword}>
                  <Stack spacing={3}>
                    <FuturisticTextField
                      fullWidth
                      label="New Password"
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        setPasswordError('');
                        setError('');
                      }}
                      error={!!passwordError}
                      helperText={passwordError}
                      disabled={loading}
                      placeholder="Enter strong password"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: 'rgba(255,255,255,0.5)' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    <FuturisticTextField
                      fullWidth
                      label="Confirm Password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setPasswordError('');
                        setError('');
                      }}
                      error={!!passwordError && confirmPassword.length > 0}
                      helperText={
                        confirmPassword && newPassword !== confirmPassword
                          ? 'Passwords do not match'
                          : ''
                      }
                      disabled={loading}
                      placeholder="Confirm your password"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: 'rgba(255,255,255,0.5)' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              edge="end"
                              sx={{ color: 'rgba(255,255,255,0.5)' }}
                            >
                              {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    <HolographicButton
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={
                        loading ||
                        !newPassword ||
                        !confirmPassword ||
                        newPassword !== confirmPassword ||
                        passwordStrength < 60
                      }
                      endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <CheckCircle />}
                    >
                      {loading ? 'Resetting Password...' : 'Reset Password'}
                    </HolographicButton>

                    <Button
                      fullWidth
                      variant="text"
                      startIcon={<ArrowBack />}
                      onClick={handleBack}
                      disabled={loading}
                      sx={{
                        color: 'rgba(255,255,255,0.7)',
                        py: 1.5,
                        borderRadius: 3,
                        textTransform: 'none',
                        fontWeight: 600,
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: '#667eea',
                        },
                      }}
                    >
                      Back
                    </Button>
                  </Stack>
                </form>
              </Box>
            </Zoom>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <Zoom in timeout={500}>
              <Box>
                <NeonAvatar sx={{ animation: `${rotate3D} 2s linear infinite` }}>
                  <CheckCircle sx={{ fontSize: 50 }} />
                </NeonAvatar>

                <NeonText variant="h3" align="center" gutterBottom>
                  Success! 🎉
                </NeonText>
                <Typography
                  variant="subtitle1"
                  align="center"
                  sx={{ color: 'rgba(255,255,255,0.7)', mb: 4, fontWeight: 500 }}
                >
                  Your password has been reset successfully
                </Typography>

                <SuccessBox>
                  <CheckCircle sx={{ fontSize: 80, color: '#4caf50', mb: 2 }} />
                  <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    All Set!
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
                    You can now log in with your new password. Your account is secure and ready to use.
                  </Typography>
                </SuccessBox>

                <InfoCard sx={{ mt: 3 }}>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700, mb: 1.5 }}>
                    🛡️ Security Tips:
                  </Typography>
                  <Stack spacing={1}>
                    {[
                      'Never share your password with anyone',
                      'Use unique passwords for each account',
                      'Enable two-factor authentication',
                      'Update passwords regularly',
                    ].map((tip, index) => (
                      <Stack key={index} direction="row" spacing={1} alignItems="center">
                        <CheckCircleOutline sx={{ fontSize: 16, color: '#4caf50' }} />
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                          {tip}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </InfoCard>

                <Stack spacing={2} sx={{ mt: 4 }}>
                  <HolographicButton
                    fullWidth
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/login')}
                    endIcon={<Rocket />}
                  >
                    Go to Login
                  </HolographicButton>

                  <Typography
                    variant="caption"
                    align="center"
                    sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}
                  >
                    Redirecting automatically in 5 seconds...
                  </Typography>
                </Stack>

                <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

                <Stack direction="row" spacing={2} justifyContent="center">
                  <SecurityBadge icon={<LocalPolice />} label="Encrypted" size="small" />
                  <SecurityBadge icon={<VerifiedUser />} label="Verified" size="small" />
                  <SecurityBadge icon={<Security />} label="Secure" size="small" />
                </Stack>
              </Box>
            </Zoom>
          )}
        </GlassCard>

        {/* Footer */}
        <Fade in timeout={1000}>
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 1 }}>
              Having trouble? Contact{' '}
              <span style={{ color: '#667eea', fontWeight: 700, cursor: 'pointer' }}>support@jobseeker.ai</span>
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
              <SecurityBadge icon={<Shield />} label="Bank-Level Security" size="small" />
              <SecurityBadge icon={<Speed />} label="Fast Recovery" size="small" />
            </Stack>
          </Box>
        </Fade>
      </Container>
    </FuturisticContainer>
  );
};

export default ForgotPasswordFuturistic;