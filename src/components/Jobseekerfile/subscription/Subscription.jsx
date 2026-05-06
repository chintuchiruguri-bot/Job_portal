// ================================================================
// JOBSEEKER SUBSCRIPTION PAGE - PREMIUM EDITION
// Professional UI with Enhanced Payment Flow & Modern Design
// Multi-Step Checkout | Promo System | Payment Status Handling
// Version: 2.0 - Premium Professional Edition
// ================================================================

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Stack,
  Divider,
  TextField,
  InputAdornment,
  Radio,
  RadioGroup,
  FormControlLabel,
  Alert,
  CircularProgress,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  Collapse,
  Card,
  CardContent,
  Avatar,
  Badge,
  Fade,
  Zoom,
  Slide,
  Grow,
  LinearProgress,
  Tooltip,
  useTheme,
  useMediaQuery,
  alpha,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

// ==================== ICONS ====================
import {
  Star as StarIcon,
  StarOutline as StarOutlineIcon,
  Verified as VerifiedIcon,
  EmojiEvents as EmojiEventsIcon,
  AutoFixHigh as AutoFixHighIcon,
  CheckCircle as CheckCircleIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  SupportAgent as SupportAgentIcon,
  CreditCard as CreditCardIcon,
  AccountBalance as AccountBalanceIcon,
  PhoneAndroid as PhoneAndroidIcon,
  QrCode as QrCodeIcon,
  LocalOffer as LocalOfferIcon,
  Close as CloseIcon,
  Error as ErrorIcon,
  ErrorOutline as ErrorOutlineIcon,
  Pending as PendingIcon,
  Lock as LockIcon,
  ExpandMore as ExpandMoreIcon,
  ContentCopy as ContentCopyIcon,
  Rocket as RocketIcon,
  Psychology as PsychologyIcon,
  Speed as SpeedIcon,
  WorkspacePremium as WorkspacePremiumIcon,
  Diamond as DiamondIcon,
  Bolt as BoltIcon,
  AutoAwesome as AutoAwesomeIcon,
  Celebration as CelebrationIcon,
  Shield as ShieldIcon,
  VerifiedUser as VerifiedUserIcon,
  Insights as InsightsIcon,
  Assessment as AssessmentIcon,
  School as SchoolIcon,
  Groups as GroupsIcon,
  Person as PersonIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon,
  CardGiftcard as CardGiftcardIcon,
  Savings as SavingsIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
  Smartphone as SmartphoneIcon,
  Fingerprint as FingerprintIcon,
  TaskAlt as TaskAltIcon,
  Timer as TimerIcon,
  Discount as DiscountIcon,
  Redeem as RedeemIcon,
  ConfirmationNumber as ConfirmationNumberIcon,
  CreditScore as CreditScoreIcon,
  PriceCheck as PriceCheckIcon,
  AttachMoney as AttachMoneyIcon,
  MonetizationOn as MonetizationOnIcon,
  Business as BusinessIcon,
  Language as LanguageIcon,
  Public as PublicIcon,
  Headphones as HeadphonesIcon,
  SentimentVerySatisfied as SentimentVerySatisfiedIcon,
  ThumbUp as ThumbUpIcon,
  Grade as GradeIcon,
  MilitaryTech as MilitaryTechIcon,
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
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(3deg); }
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

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
  50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
`;

const sparkle = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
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
    gold: { main: '#f59e0b', light: '#fcd34d', dark: '#b45309' },
    platinum: { main: '#a855f7', light: '#c084fc', dark: '#7e22ce' },
    silver: { main: '#64748b', light: '#94a3b8', dark: '#475569' },
  },
  gradients: {
    primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    secondary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    gold: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    platinum: 'linear-gradient(135deg, #a855f7 0%, #c084fc 100%)',
    silver: 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)',
    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)',
    hero: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
  },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, full: 9999 },
};

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: DESIGN_TOKENS.gradients.background,
  position: 'relative',
  overflow: 'hidden',
}));

const HeroSection = styled(Box)(({ theme }) => ({
  background: DESIGN_TOKENS.gradients.hero,
  backgroundSize: '200% 200%',
  animation: `${gradientShift} 10s ease infinite`,
  padding: theme.spacing(8, 0, 12),
  position: 'relative',
  color: '#fff',
  textAlign: 'center',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.08) 0%, transparent 40%)
    `,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -50,
    left: 0,
    right: 0,
    height: 100,
    background: DESIGN_TOKENS.gradients.background,
    borderRadius: '50% 50% 0 0',
  },
}));

const FloatingIcon = styled(Box)(({ delay }) => ({
  position: 'absolute',
  animation: `${float} ${5 + delay}s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  opacity: 0.15,
  pointerEvents: 'none',
}));

const PlanCard = styled(Paper)(({ theme, recommended, planType }) => {
  const getGradient = () => {
    switch (planType) {
      case 'gold': return DESIGN_TOKENS.gradients.gold;
      case 'platinum': return DESIGN_TOKENS.gradients.platinum;
      case 'silver': return DESIGN_TOKENS.gradients.silver;
      default: return 'transparent';
    }
  };

  return {
    padding: theme.spacing(4),
    borderRadius: DESIGN_TOKENS.borderRadius.xl,
    position: 'relative',
    overflow: 'visible',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    border: recommended ? `3px solid ${DESIGN_TOKENS.colors.primary.main}` : '1px solid #e2e8f0',
    boxShadow: recommended 
      ? `0 20px 50px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.25)}` 
      : '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    backgroundColor: '#ffffff',
    animation: recommended ? `${glow} 3s ease-in-out infinite` : 'none',
    transform: recommended ? 'scale(1.02)' : 'scale(1)',
    '&:hover': {
      transform: recommended ? 'translateY(-8px) scale(1.02)' : 'translateY(-8px)',
      boxShadow: recommended 
        ? `0 30px 60px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.35)}` 
        : '0 12px 40px rgba(0, 0, 0, 0.15)',
    },
  };
});

const RecommendedBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: -16,
  left: '50%',
  transform: 'translateX(-50%)',
  background: DESIGN_TOKENS.gradients.gold,
  color: '#1f2937',
  padding: '10px 24px',
  borderRadius: DESIGN_TOKENS.borderRadius.full,
  fontWeight: 800,
  fontSize: '0.8rem',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  boxShadow: `0 8px 20px ${alpha(DESIGN_TOKENS.colors.gold.main, 0.4)}`,
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  whiteSpace: 'nowrap',
}));

const PlanIconBox = styled(Box)(({ planType }) => {
  const getColors = () => {
    switch (planType) {
      case 'gold': return { bg: alpha(DESIGN_TOKENS.colors.gold.main, 0.1), color: DESIGN_TOKENS.colors.gold.main };
      case 'platinum': return { bg: alpha(DESIGN_TOKENS.colors.platinum.main, 0.1), color: DESIGN_TOKENS.colors.platinum.main };
      case 'silver': return { bg: alpha(DESIGN_TOKENS.colors.silver.main, 0.1), color: DESIGN_TOKENS.colors.silver.main };
      default: return { bg: alpha('#6b7280', 0.1), color: '#6b7280' };
    }
  };
  const colors = getColors();

  return {
    width: 64,
    height: 64,
    borderRadius: DESIGN_TOKENS.borderRadius.lg,
    backgroundColor: colors.bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    color: colors.color,
  };
});

const PriceTag = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'baseline',
  gap: 4,
  marginBottom: 8,
}));

const FeatureItem = styled(ListItem)(({ theme }) => ({
  padding: '8px 0',
  '& .MuiListItemIcon-root': {
    minWidth: 32,
  },
}));

const BillingToggle = styled(ToggleButtonGroup)(({ theme }) => ({
  backgroundColor: '#ffffff',
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  padding: 4,
  '& .MuiToggleButtonGroup-grouped': {
    border: 'none',
    borderRadius: `${DESIGN_TOKENS.borderRadius.md}px !important`,
    margin: 4,
    padding: '12px 32px',
    fontWeight: 600,
    textTransform: 'none',
    transition: 'all 0.3s ease',
    '&.Mui-selected': {
      background: DESIGN_TOKENS.gradients.primary,
      color: '#ffffff',
      boxShadow: `0 4px 15px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.4)}`,
      '&:hover': {
        background: DESIGN_TOKENS.gradients.primary,
      },
    },
  },
}));

const AddOnCard = styled(Paper)(({ theme, selected }) => ({
  padding: 24,
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  border: selected ? `2px solid ${DESIGN_TOKENS.colors.primary.main}` : '1px solid #e2e8f0',
  backgroundColor: selected ? alpha(DESIGN_TOKENS.colors.primary.main, 0.02) : '#ffffff',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  '&:hover': {
    borderColor: DESIGN_TOKENS.colors.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 25px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.15)}`,
  },
}));

const PaymentMethodCard = styled(Paper)(({ theme, selected }) => ({
  padding: 20,
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  border: selected ? `2px solid ${DESIGN_TOKENS.colors.primary.main}` : '1px solid #e2e8f0',
  backgroundColor: selected ? alpha(DESIGN_TOKENS.colors.primary.main, 0.03) : '#ffffff',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  textAlign: 'center',
  '&:hover': {
    borderColor: DESIGN_TOKENS.colors.primary.main,
    boxShadow: `0 4px 15px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.15)}`,
  },
}));

const OfferCard = styled(Paper)(({ theme }) => ({
  padding: 16,
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  border: `2px dashed ${alpha(DESIGN_TOKENS.colors.success.main, 0.4)}`,
  backgroundColor: alpha(DESIGN_TOKENS.colors.success.main, 0.03),
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: DESIGN_TOKENS.colors.success.main,
    backgroundColor: alpha(DESIGN_TOKENS.colors.success.main, 0.08),
    transform: 'translateY(-2px)',
  },
}));

const TrustBadge = styled(Paper)(({ theme }) => ({
  padding: 24,
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  textAlign: 'center',
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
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

const SuccessButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.75, 4),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  background: DESIGN_TOKENS.gradients.success,
  color: '#fff',
  fontWeight: 700,
  fontSize: '1rem',
  textTransform: 'none',
  boxShadow: `0 8px 25px ${alpha(DESIGN_TOKENS.colors.success.main, 0.35)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 12px 35px ${alpha(DESIGN_TOKENS.colors.success.main, 0.45)}`,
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
}));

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
  width: 100,
  height: 100,
  borderRadius: '50%',
  background: DESIGN_TOKENS.gradients.success,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
  animation: `${successBounce} 0.6s ease-out`,
  boxShadow: `0 20px 50px ${alpha(DESIGN_TOKENS.colors.success.main, 0.4)}`,
}));

// ==================== STEP ICON ====================
const StepIcon = ({ active, completed, step }) => {
  const icons = {
    1: <ReceiptIcon />,
    2: <PaymentIcon />,
    3: <TaskAltIcon />,
  };

  return (
    <StepIconContainer active={active} completed={completed}>
      {completed ? <CheckCircleIcon /> : icons[step]}
    </StepIconContainer>
  );
};

// ==================== DATA ====================
const plans = [
  {
    id: 'free',
    name: 'Basic',
    priceMonthly: 0,
    priceYearly: 0,
    tag: 'Free Forever',
    planType: 'free',
    icon: <PersonIcon sx={{ fontSize: 32 }} />,
    description: 'Perfect for getting started with your job search',
    features: [
      { text: '5 job applications / month', included: true },
      { text: 'Basic job alerts', included: true },
      { text: 'Simple resume builder', included: true },
      { text: 'Community access', included: true },
      { text: 'AI features', included: false },
      { text: 'Priority support', included: false },
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    priceMonthly: 199,
    priceYearly: 1990,
    tag: 'Career Starter',
    planType: 'silver',
    icon: <MilitaryTechIcon sx={{ fontSize: 32 }} />,
    description: 'Accelerate your job search journey',
    features: [
      { text: 'Unlimited applications', included: true },
      { text: 'AI Resume Builder Pro', included: true },
      { text: 'Resume Scanner (ATS)', included: true },
      { text: 'Smart job alerts', included: true },
      { text: 'Priority email support', included: true },
      { text: 'AI Interview Practice', included: false },
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    priceMonthly: 499,
    priceYearly: 4990,
    tag: 'Most Popular',
    recommended: true,
    planType: 'gold',
    icon: <EmojiEventsIcon sx={{ fontSize: 32 }} />,
    description: 'Most comprehensive package for serious job seekers',
    features: [
      { text: 'Everything in Silver', included: true },
      { text: 'AI Interview Practice', included: true },
      { text: 'Skill Gap Analysis', included: true },
      { text: 'Profile Highlight Badge', included: true },
      { text: 'Advanced Analytics', included: true },
      { text: 'Dedicated Manager', included: true },
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    priceMonthly: 899,
    priceYearly: 8990,
    tag: 'Enterprise Grade',
    planType: 'platinum',
    icon: <DiamondIcon sx={{ fontSize: 32 }} />,
    description: 'Ultimate career acceleration package',
    features: [
      { text: 'Everything in Gold', included: true },
      { text: 'AI Career Coach', included: true },
      { text: 'Verified Profile Badge', included: true },
      { text: '24/7 Priority Support', included: true },
      { text: 'Exclusive Events', included: true },
      { text: 'Career Consultation', included: true },
    ],
  },
];

const addons = [
  { 
    id: 'scanner', 
    label: 'AI Resume Scanner', 
    sublabel: 'One-time deep ATS analysis', 
    price: 49, 
    icon: <AssessmentIcon sx={{ fontSize: 28 }} />,
    color: DESIGN_TOKENS.colors.primary.main,
  },
  { 
    id: 'mockpro', 
    label: 'AI Mock Interview Pro', 
    sublabel: '15-min AI practice session', 
    price: 99, 
    icon: <PsychologyIcon sx={{ fontSize: 28 }} />,
    color: DESIGN_TOKENS.colors.secondary.main,
  },
  { 
    id: 'report', 
    label: 'Career Report PDF', 
    sublabel: 'Comprehensive insights report', 
    price: 149, 
    icon: <InsightsIcon sx={{ fontSize: 28 }} />,
    color: DESIGN_TOKENS.colors.success.main,
  },
  { 
    id: 'tracker', 
    label: 'Skill Tracker Pro', 
    sublabel: 'Monthly progress tracking', 
    price: 79, 
    icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
    color: DESIGN_TOKENS.colors.warning.main,
  },
];

const offers = [
  { code: 'FIRST50', discount: 50, type: 'flat', label: 'First Time User', sublabel: '₹50 OFF on first purchase', minAmount: 199, icon: <CardGiftcardIcon /> },
  { code: 'GOLD20', discount: 20, type: 'percent', label: 'Gold Special', sublabel: '20% OFF on Gold Plan', minAmount: 499, planIds: ['gold'], icon: <EmojiEventsIcon /> },
  { code: 'CAREER100', discount: 100, type: 'flat', label: 'Career Boost', sublabel: '₹100 OFF on ₹499+', minAmount: 499, icon: <RocketIcon /> },
  { code: 'YEARLY15', discount: 15, type: 'percent', label: 'Yearly Bonus', sublabel: '15% OFF on yearly plans', minAmount: 1000, yearlyOnly: true, icon: <SavingsIcon /> },
];

const paymentMethods = [
  { id: 'card', label: 'Credit/Debit Card', icon: <CreditCardIcon sx={{ fontSize: 32 }} />, sublabel: 'Visa, Mastercard, RuPay' },
  { id: 'upi', label: 'UPI', icon: <SmartphoneIcon sx={{ fontSize: 32 }} />, sublabel: 'GPay, PhonePe, Paytm' },
  { id: 'netbanking', label: 'Net Banking', icon: <AccountBalanceIcon sx={{ fontSize: 32 }} />, sublabel: 'All major banks' },
  { id: 'wallet', label: 'Wallet', icon: <AccountBalanceWalletIcon sx={{ fontSize: 32 }} />, sublabel: 'Paytm, Amazon Pay' },
];

const bankOptions = [
  { id: 'hdfc', name: 'HDFC Bank', icon: '🏦' },
  { id: 'icici', name: 'ICICI Bank', icon: '🏦' },
  { id: 'sbi', name: 'SBI', icon: '🏦' },
  { id: 'axis', name: 'Axis Bank', icon: '🏦' },
  { id: 'kotak', name: 'Kotak', icon: '🏦' },
  { id: 'yes', name: 'Yes Bank', icon: '🏦' },
];

// ==================== MAIN COMPONENT ====================
export default function JobseekerSubscription() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // State Management
  const [billing, setBilling] = useState('monthly');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [showPlans, setShowPlans] = useState(false);

  // Payment Fields
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [appliedOffer, setAppliedOffer] = useState(null);
  const [showOffers, setShowOffers] = useState(false);

  // Payment Status
  const [processing, setProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [transactionId, setTransactionId] = useState('');
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);

  const steps = ['Review Selection', 'Payment Details', 'Confirmation'];

  // Show plans animation
  useEffect(() => {
    const timer = setTimeout(() => setShowPlans(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Handlers
  const handleBillingChange = (_, newBilling) => {
    if (newBilling) setBilling(newBilling);
  };

  const formatPrice = (plan) => {
    const price = billing === 'monthly' ? plan.priceMonthly : plan.priceYearly;
    return price === 0 ? 'Free' : `₹${price.toLocaleString()}`;
  };

  const openSubscribe = (plan) => {
    setSelectedPlan(plan);
    setActiveStep(0);
    setDialogOpen(true);
  };

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) => 
      prev.find(a => a.id === addon.id) 
        ? prev.filter(a => a.id !== addon.id) 
        : [...prev, addon]
    );
  };

  const calculateTotal = () => {
    if (!selectedPlan) return 0;
    const addonTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
    const planPrice = billing === 'monthly' ? selectedPlan.priceMonthly : selectedPlan.priceYearly;
    let total = planPrice + addonTotal;

    if (appliedOffer) {
      if (appliedOffer.type === 'flat') {
        total = Math.max(0, total - appliedOffer.discount);
      } else {
        total = total * (1 - appliedOffer.discount / 100);
      }
    }

    return Math.round(total);
  };

  const calculateSavings = () => {
    if (!selectedPlan || !appliedOffer) return 0;
    const planPrice = billing === 'monthly' ? selectedPlan.priceMonthly : selectedPlan.priceYearly;
    const addonTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
    const subtotal = planPrice + addonTotal;

    if (appliedOffer.type === 'flat') {
      return appliedOffer.discount;
    } else {
      return Math.round(subtotal * appliedOffer.discount / 100);
    }
  };

  const applyPromoCode = (code) => {
    const offer = offers.find(o => o.code === code.toUpperCase());

    if (!offer) {
      alert('Invalid promo code');
      return;
    }

    const planPrice = billing === 'monthly' ? selectedPlan.priceMonthly : selectedPlan.priceYearly;
    const addonTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
    const subtotal = planPrice + addonTotal;

    if (offer.minAmount && subtotal < offer.minAmount) {
      alert(`Minimum amount ₹${offer.minAmount} required for this offer`);
      return;
    }

    if (offer.planIds && !offer.planIds.includes(selectedPlan.id)) {
      alert('This offer is not applicable for selected plan');
      return;
    }

    if (offer.yearlyOnly && billing !== 'yearly') {
      alert('This offer is only for yearly plans');
      return;
    }

    setAppliedOffer(offer);
    setPromoCode('');
    setShowOffers(false);
  };

  const handleNext = () => {
    if (activeStep === 0) {
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (paymentMethod === 'card') {
        if (!cardNumber || !cardName || !cardExpiry || !cardCVV) {
          alert('Please fill all card details');
          return;
        }
        if (cardNumber.replace(/\s/g, '').length !== 16) {
          alert('Invalid card number');
          return;
        }
      } else if (paymentMethod === 'upi') {
        if (!upiId) {
          alert('Please enter UPI ID');
          return;
        }
      } else if (paymentMethod === 'netbanking') {
        if (!selectedBank) {
          alert('Please select a bank');
          return;
        }
      }
      setActiveStep(2);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const processPayment = () => {
    setProcessing(true);

    setTimeout(() => {
      const random = Math.random();
      const txnId = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
      setTransactionId(txnId);

      if (random > 0.85) {
        setPaymentStatus('failed');
      } else if (random > 0.70) {
        setPaymentStatus('pending');
      } else {
        setPaymentStatus('success');
      }

      setProcessing(false);
      setDialogOpen(false);
      setStatusDialogOpen(true);
    }, 3000);
  };

  const handleRetryPayment = () => {
    setStatusDialogOpen(false);
    setDialogOpen(true);
    setActiveStep(1);
  };

  const resetPayment = () => {
    setSelectedPlan(null);
    setSelectedAddons([]);
    setActiveStep(0);
    setPaymentMethod('card');
    setCardNumber('');
    setCardName('');
    setCardExpiry('');
    setCardCVV('');
    setUpiId('');
    setSelectedBank('');
    setPromoCode('');
    setAppliedOffer(null);
    setPaymentStatus(null);
    setTransactionId('');
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : cleaned;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // ==================== RENDER ====================
  return (
    <PageContainer>
      {/* Hero Section */}
      <HeroSection>
        <FloatingIcon delay={0} sx={{ top: '10%', left: '5%' }}>
          <RocketIcon sx={{ fontSize: 60, color: 'white' }} />
        </FloatingIcon>
        <FloatingIcon delay={2} sx={{ top: '20%', right: '8%' }}>
          <AutoAwesomeIcon sx={{ fontSize: 50, color: 'white' }} />
        </FloatingIcon>
        <FloatingIcon delay={4} sx={{ bottom: '30%', left: '10%' }}>
          <EmojiEventsIcon sx={{ fontSize: 55, color: 'white' }} />
        </FloatingIcon>
        <FloatingIcon delay={1} sx={{ bottom: '25%', right: '5%' }}>
          <DiamondIcon sx={{ fontSize: 45, color: 'white' }} />
        </FloatingIcon>

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Fade in timeout={800}>
            <Box>
              <Chip
                icon={<WorkspacePremiumIcon sx={{ fontSize: 18 }} />}
                label="Premium Plans"
                sx={{
                  mb: 3,
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  backdropFilter: 'blur(10px)',
                  '& .MuiChip-icon': { color: '#fff' },
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  mb: 2,
                  fontSize: { xs: '2rem', md: '3rem' },
                  textShadow: '0 2px 20px rgba(0,0,0,0.2)',
                }}
              >
                Upgrade Your Career with Pro
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  opacity: 0.9,
                  maxWidth: 600,
                  mx: 'auto',
                  mb: 4,
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                Unlock AI-powered tools and exclusive features to accelerate your job search and land your dream role faster.
              </Typography>

              {/* Billing Toggle */}
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <BillingToggle value={billing} exclusive onChange={handleBillingChange}>
                  <ToggleButton value="monthly">Monthly</ToggleButton>
                  <ToggleButton value="yearly">
                    Yearly
                    <Chip
                      label="Save 17%"
                      size="small"
                      sx={{
                        ml: 1,
                        height: 22,
                        bgcolor: DESIGN_TOKENS.colors.success.main,
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '0.7rem',
                      }}
                    />
                  </ToggleButton>
                </BillingToggle>

                <Chip
                  icon={<TrendingUpIcon sx={{ fontSize: 16 }} />}
                  label="85% choose Gold"
                  sx={{
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    color: '#fff',
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)',
                    '& .MuiChip-icon': { color: '#fff' },
                  }}
                />
              </Box>
            </Box>
          </Fade>
        </Container>
      </HeroSection>

      {/* Plans Section */}
      <Container maxWidth="xl" sx={{ mt: -6, position: 'relative', zIndex: 2, pb: 8 }}>
        <Grid container spacing={3} sx={{ mb: 8 }}>
          {plans.map((plan, index) => (
            <Grid item xs={12} sm={6} lg={3} key={plan.id}>
              <Grow in={showPlans} timeout={500 + index * 150}>
                <Box sx={{ height: '100%' }}>
                  <PlanCard recommended={plan.recommended} planType={plan.planType}>
                    {plan.recommended && (
                      <RecommendedBadge>
                        <StarIcon sx={{ fontSize: 16 }} />
                        Best Value
                      </RecommendedBadge>
                    )}

                    <PlanIconBox planType={plan.planType}>
                      {plan.icon}
                    </PlanIconBox>

                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>
                      {plan.name}
                    </Typography>
                    <Chip
                      label={plan.tag}
                      size="small"
                      sx={{
                        mb: 2,
                        fontWeight: 600,
                        fontSize: '0.7rem',
                        bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                        color: DESIGN_TOKENS.colors.primary.main,
                      }}
                    />

                    <PriceTag>
                      <Typography variant="h3" sx={{ fontWeight: 900 }}>
                        {formatPrice(plan)}
                      </Typography>
                      {plan.priceMonthly > 0 && (
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          /{billing === 'monthly' ? 'mo' : 'yr'}
                        </Typography>
                      )}
                    </PriceTag>

                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, minHeight: 40 }}>
                      {plan.description}
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ flex: 1, mb: 3 }}>
                      <List dense disablePadding>
                        {plan.features.map((feature, idx) => (
                          <FeatureItem key={idx} disablePadding>
                            <ListItemIcon>
                              {feature.included ? (
                                <CheckCircleIcon sx={{ fontSize: 20, color: DESIGN_TOKENS.colors.success.main }} />
                              ) : (
                                <CheckCircleOutlineIcon sx={{ fontSize: 20, color: alpha('#000', 0.2) }} />
                              )}
                            </ListItemIcon>
                            <ListItemText
                              primary={feature.text}
                              primaryTypographyProps={{
                                variant: 'body2',
                                sx: {
                                  color: feature.included ? 'text.primary' : 'text.disabled',
                                  fontWeight: feature.included ? 500 : 400,
                                },
                              }}
                            />
                          </FeatureItem>
                        ))}
                      </List>
                    </Box>

                    {plan.recommended ? (
                      <PrimaryButton fullWidth onClick={() => openSubscribe(plan)}>
                        Get Started
                        <ArrowForwardIcon sx={{ ml: 1, fontSize: 20 }} />
                      </PrimaryButton>
                    ) : (
                      <SecondaryButton fullWidth onClick={() => openSubscribe(plan)}>
                        {plan.priceMonthly === 0 ? 'Start Free' : 'Subscribe'}
                      </SecondaryButton>
                    )}
                  </PlanCard>
                </Box>
              </Grow>
            </Grid>
          ))}
        </Grid>

        {/* Add-ons Section */}
        <Box sx={{ mb: 8 }}>
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Chip
              icon={<BoltIcon sx={{ fontSize: 16 }} />}
              label="Power-ups"
              sx={{
                mb: 2,
                bgcolor: alpha(DESIGN_TOKENS.colors.warning.main, 0.1),
                color: DESIGN_TOKENS.colors.warning.main,
                fontWeight: 700,
                '& .MuiChip-icon': { color: DESIGN_TOKENS.colors.warning.main },
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              Premium Add-ons
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
              Enhance your subscription with powerful tools to supercharge your career journey.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {addons.map((addon, index) => (
              <Grid item xs={12} sm={6} md={3} key={addon.id}>
                <Fade in timeout={600 + index * 100}>
                  <Box sx={{ height: '100%' }}>
                    <AddOnCard
                      selected={selectedAddons.find(a => a.id === addon.id)}
                      onClick={() => toggleAddon(addon)}
                      elevation={0}
                    >
                      <Avatar
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: alpha(addon.color, 0.1),
                          color: addon.color,
                          mb: 2,
                        }}
                      >
                        {addon.icon}
                      </Avatar>

                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {addon.label}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flex: 1 }}>
                        {addon.sublabel}
                      </Typography>

                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                          ₹{addon.price}
                        </Typography>
                        <Chip
                          label={selectedAddons.find(a => a.id === addon.id) ? 'Added ✓' : 'Add'}
                          size="small"
                          sx={{
                            fontWeight: 700,
                            bgcolor: selectedAddons.find(a => a.id === addon.id)
                              ? DESIGN_TOKENS.colors.success.main
                              : alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                            color: selectedAddons.find(a => a.id === addon.id)
                              ? '#fff'
                              : DESIGN_TOKENS.colors.primary.main,
                          }}
                        />
                      </Stack>
                    </AddOnCard>
                  </Box>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Trust Section */}
        <Box sx={{ mb: 6 }}>
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              Trusted by 50,000+ Job Seekers
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Join thousands of professionals who've accelerated their careers with us.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {[
              { icon: <VerifiedUserIcon sx={{ fontSize: 48 }} />, title: 'Verified & Secure', desc: 'Enterprise-grade security for your data', color: DESIGN_TOKENS.colors.primary.main },
              { icon: <TrendingUpIcon sx={{ fontSize: 48 }} />, title: 'Proven Results', desc: '3x faster job placements on average', color: DESIGN_TOKENS.colors.success.main },
              { icon: <HeadphonesIcon sx={{ fontSize: 48 }} />, title: '24/7 Support', desc: 'Expert help whenever you need it', color: DESIGN_TOKENS.colors.secondary.main },
              { icon: <ThumbUpIcon sx={{ fontSize: 48 }} />, title: '98% Satisfaction', desc: 'Highly rated by our community', color: DESIGN_TOKENS.colors.warning.main },
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <TrustBadge elevation={0}>
                  <Avatar
                    sx={{
                      width: 72,
                      height: 72,
                      bgcolor: alpha(item.color, 0.1),
                      color: item.color,
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.desc}
                  </Typography>
                </TrustBadge>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* ==================== PAYMENT DIALOG ==================== */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: DESIGN_TOKENS.borderRadius.xl,
            overflow: 'hidden',
          },
        }}
      >
        <DialogTitle sx={{ p: 0 }}>
          <Box
            sx={{
              background: DESIGN_TOKENS.gradients.primary,
              p: 3,
              color: '#fff',
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                  <PaymentIcon />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    Complete Your Subscription
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Secure checkout powered by 256-bit encryption
                  </Typography>
                </Box>
              </Stack>
              <IconButton onClick={() => setDialogOpen(false)} sx={{ color: '#fff' }}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </Box>

          <Box sx={{ px: 3, py: 2, bgcolor: '#f8fafc' }}>
            <Stepper activeStep={activeStep} connector={<CustomStepConnector />}>
              {steps.map((label, index) => (
                <Step key={label}>
                  <StepLabel StepIconComponent={(props) => <StepIcon {...props} step={index + 1} />}>
                    <Typography variant="caption" sx={{ fontWeight: activeStep === index ? 700 : 500 }}>
                      {label}
                    </Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          {selectedPlan && (
            <Box>
              {/* Step 1: Review Selection */}
              {activeStep === 0 && (
                <Fade in timeout={400}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Review Your Selection
                    </Typography>

                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        borderRadius: DESIGN_TOKENS.borderRadius.lg,
                        bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.03),
                        border: `1px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.1)}`,
                        mb: 3,
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                        <PlanIconBox planType={selectedPlan.planType} sx={{ mb: 0 }}>
                          {selectedPlan.icon}
                        </PlanIconBox>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h5" sx={{ fontWeight: 800 }}>
                            {selectedPlan.name} Plan
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {billing === 'monthly' ? 'Monthly' : 'Yearly'} Billing
                          </Typography>
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: DESIGN_TOKENS.colors.primary.main }}>
                          {formatPrice(selectedPlan)}
                        </Typography>
                      </Stack>

                      <Divider sx={{ my: 2 }} />

                      <Grid container spacing={1}>
                        {selectedPlan.features.filter(f => f.included).map((feature, idx) => (
                          <Grid item xs={6} key={idx}>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <CheckCircleIcon sx={{ fontSize: 16, color: DESIGN_TOKENS.colors.success.main }} />
                              <Typography variant="body2">{feature.text}</Typography>
                            </Stack>
                          </Grid>
                        ))}
                      </Grid>
                    </Paper>

                    {selectedAddons.length > 0 && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                          Selected Add-ons ({selectedAddons.length})
                        </Typography>
                        <Stack spacing={1.5}>
                          {selectedAddons.map((addon) => (
                            <Paper
                              key={addon.id}
                              elevation={0}
                              sx={{
                                p: 2,
                                borderRadius: DESIGN_TOKENS.borderRadius.md,
                                bgcolor: '#f8fafc',
                                border: '1px solid #e2e8f0',
                              }}
                            >
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="row" spacing={2} alignItems="center">
                                  <Avatar sx={{ bgcolor: alpha(addon.color, 0.1), color: addon.color, width: 40, height: 40 }}>
                                    {addon.icon}
                                  </Avatar>
                                  <Box>
                                    <Typography sx={{ fontWeight: 600 }}>{addon.label}</Typography>
                                    <Typography variant="caption" color="text.secondary">{addon.sublabel}</Typography>
                                  </Box>
                                </Stack>
                                <Typography sx={{ fontWeight: 700 }}>₹{addon.price}</Typography>
                              </Stack>
                            </Paper>
                          ))}
                        </Stack>
                      </Box>
                    )}
                  </Box>
                </Fade>
              )}

              {/* Step 2: Payment Method */}
              {activeStep === 1 && (
                <Fade in timeout={400}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Choose Payment Method
                    </Typography>

                    <Grid container spacing={2} sx={{ mb: 3 }}>
                      {paymentMethods.map((method) => (
                        <Grid item xs={6} md={3} key={method.id}>
                          <PaymentMethodCard
                            selected={paymentMethod === method.id}
                            onClick={() => setPaymentMethod(method.id)}
                            elevation={0}
                          >
                            <Box sx={{ color: paymentMethod === method.id ? DESIGN_TOKENS.colors.primary.main : '#6b7280' }}>
                              {method.icon}
                            </Box>
                            <Typography sx={{ fontWeight: 600, mt: 1, fontSize: '0.9rem' }}>
                              {method.label}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {method.sublabel}
                            </Typography>
                          </PaymentMethodCard>
                        </Grid>
                      ))}
                    </Grid>

                    {/* Card Payment Form */}
                    {paymentMethod === 'card' && (
                      <Paper elevation={0} sx={{ p: 3, borderRadius: DESIGN_TOKENS.borderRadius.lg, bgcolor: '#f8fafc' }}>
                        <Stack spacing={2.5}>
                          <StyledTextField
                            fullWidth
                            label="Card Number"
                            placeholder="1234 5678 9012 3456"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16)))}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <CreditCardIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                                </InputAdornment>
                              ),
                            }}
                          />
                          <StyledTextField
                            fullWidth
                            label="Cardholder Name"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <PersonIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                                </InputAdornment>
                              ),
                            }}
                          />
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <StyledTextField
                                fullWidth
                                label="Expiry Date"
                                placeholder="MM/YY"
                                value={cardExpiry}
                                onChange={(e) => {
                                  let value = e.target.value.replace(/\D/g, '');
                                  if (value.length >= 2) {
                                    value = value.slice(0, 2) + '/' + value.slice(2, 4);
                                  }
                                  setCardExpiry(value);
                                }}
                              />
                            </Grid>
                            <Grid item xs={6}>
                              <StyledTextField
                                fullWidth
                                label="CVV"
                                placeholder="123"
                                type="password"
                                value={cardCVV}
                                onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 3))}
                                InputProps={{
                                  startAdornment: (
                                    <InputAdornment position="start">
                                      <LockIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                                    </InputAdornment>
                                  ),
                                }}
                              />
                            </Grid>
                          </Grid>
                        </Stack>
                      </Paper>
                    )}

                    {/* UPI Payment */}
                    {paymentMethod === 'upi' && (
                      <Paper elevation={0} sx={{ p: 3, borderRadius: DESIGN_TOKENS.borderRadius.lg, bgcolor: '#f8fafc' }}>
                        <StyledTextField
                          fullWidth
                          label="UPI ID"
                          placeholder="yourname@upi"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <SmartphoneIcon sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                              </InputAdornment>
                            ),
                          }}
                        />
                        <Box sx={{ mt: 2, p: 2, bgcolor: '#fff', borderRadius: 2, textAlign: 'center' }}>
                          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                            Supported UPI Apps
                          </Typography>
                          <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
                            {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                              <Chip key={app} label={app} size="small" variant="outlined" />
                            ))}
                          </Stack>
                        </Box>
                      </Paper>
                    )}

                    {/* Net Banking */}
                    {paymentMethod === 'netbanking' && (
                      <Paper elevation={0} sx={{ p: 3, borderRadius: DESIGN_TOKENS.borderRadius.lg, bgcolor: '#f8fafc' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                          Select Your Bank
                        </Typography>
                        <Grid container spacing={2}>
                          {bankOptions.map((bank) => (
                            <Grid item xs={6} md={4} key={bank.id}>
                              <Paper
                                elevation={0}
                                onClick={() => setSelectedBank(bank.id)}
                                sx={{
                                  p: 2,
                                  cursor: 'pointer',
                                  borderRadius: DESIGN_TOKENS.borderRadius.md,
                                  border: selectedBank === bank.id
                                    ? `2px solid ${DESIGN_TOKENS.colors.primary.main}`
                                    : '1px solid #e2e8f0',
                                  bgcolor: selectedBank === bank.id ? alpha(DESIGN_TOKENS.colors.primary.main, 0.05) : '#fff',
                                  transition: 'all 0.2s ease',
                                  '&:hover': {
                                    borderColor: DESIGN_TOKENS.colors.primary.main,
                                  },
                                }}
                              >
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <Radio checked={selectedBank === bank.id} size="small" />
                                  <Typography sx={{ fontWeight: 600 }}>{bank.icon} {bank.name}</Typography>
                                </Stack>
                              </Paper>
                            </Grid>
                          ))}
                        </Grid>
                      </Paper>
                    )}

                    {/* Wallet */}
                    {paymentMethod === 'wallet' && (
                      <Paper elevation={0} sx={{ p: 3, borderRadius: DESIGN_TOKENS.borderRadius.lg, bgcolor: '#f8fafc' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                          Select Wallet
                        </Typography>
                        <Grid container spacing={2}>
                          {['Paytm', 'PhonePe', 'Amazon Pay', 'Mobikwik'].map((wallet) => (
                            <Grid item xs={6} key={wallet}>
                              <SecondaryButton fullWidth>
                                {wallet}
                              </SecondaryButton>
                            </Grid>
                          ))}
                        </Grid>
                      </Paper>
                    )}

                    {/* Promo Code Section */}
                    <Box sx={{ mt: 3 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<LocalOfferIcon />}
                        onClick={() => setShowOffers(!showOffers)}
                        endIcon={<ExpandMoreIcon sx={{ transform: showOffers ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />}
                        sx={{
                          textTransform: 'none',
                          fontWeight: 600,
                          justifyContent: 'space-between',
                          py: 1.5,
                          borderRadius: DESIGN_TOKENS.borderRadius.md,
                          color: DESIGN_TOKENS.colors.success.main,
                          borderColor: DESIGN_TOKENS.colors.success.main,
                          '&:hover': {
                            bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.05),
                            borderColor: DESIGN_TOKENS.colors.success.main,
                          },
                        }}
                      >
                        Have a Promo Code? Click to view offers
                      </Button>

                      <Collapse in={showOffers}>
                        <Box sx={{ mt: 2 }}>
                          <StyledTextField
                            fullWidth
                            placeholder="Enter promo code"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <ConfirmationNumberIcon sx={{ color: DESIGN_TOKENS.colors.success.main }} />
                                </InputAdornment>
                              ),
                              endAdornment: (
                                <InputAdornment position="end">
                                  <Button
                                    variant="contained"
                                    size="small"
                                    onClick={() => applyPromoCode(promoCode)}
                                    disabled={!promoCode}
                                    sx={{
                                      bgcolor: DESIGN_TOKENS.colors.success.main,
                                      '&:hover': { bgcolor: DESIGN_TOKENS.colors.success.dark },
                                    }}
                                  >
                                    Apply
                                  </Button>
                                </InputAdornment>
                              ),
                            }}
                            sx={{ mb: 2 }}
                          />

                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                            Available Offers
                          </Typography>
                          <Stack spacing={1.5}>
                            {offers.filter((o) => {
                              const planPrice = billing === 'monthly' ? selectedPlan.priceMonthly : selectedPlan.priceYearly;
                              const subtotal = planPrice + selectedAddons.reduce((s, a) => s + a.price, 0);
                              if (o.minAmount && subtotal < o.minAmount) return false;
                              if (o.planIds && !o.planIds.includes(selectedPlan.id)) return false;
                              if (o.yearlyOnly && billing !== 'yearly') return false;
                              return true;
                            }).map((offer) => (
                              <OfferCard
                                key={offer.code}
                                elevation={0}
                                onClick={() => {
                                  setPromoCode(offer.code);
                                  applyPromoCode(offer.code);
                                }}
                              >
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                  <Stack direction="row" spacing={2} alignItems="center">
                                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.1), color: DESIGN_TOKENS.colors.success.main }}>
                                      {offer.icon}
                                    </Avatar>
                                    <Box>
                                      <Typography sx={{ fontWeight: 700 }}>{offer.label}</Typography>
                                      <Typography variant="caption" color="text.secondary">{offer.sublabel}</Typography>
                                      <Chip
                                        label={offer.code}
                                        size="small"
                                        sx={{ ml: 1, height: 20, fontSize: '0.65rem', fontWeight: 700 }}
                                      />
                                    </Box>
                                  </Stack>
                                  <IconButton size="small" onClick={(e) => { e.stopPropagation(); copyToClipboard(offer.code); }}>
                                    <ContentCopyIcon fontSize="small" />
                                  </IconButton>
                                </Stack>
                              </OfferCard>
                            ))}
                          </Stack>
                        </Box>
                      </Collapse>

                      {appliedOffer && (
                        <Alert
                          severity="success"
                          sx={{ mt: 2, borderRadius: DESIGN_TOKENS.borderRadius.md }}
                          action={
                            <IconButton size="small" onClick={() => setAppliedOffer(null)}>
                              <CloseIcon fontSize="small" />
                            </IconButton>
                          }
                          icon={<CelebrationIcon />}
                        >
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {appliedOffer.label} applied! You save ₹{calculateSavings()}
                          </Typography>
                        </Alert>
                      )}
                    </Box>
                  </Box>
                </Fade>
              )}

              {/* Step 3: Confirmation */}
              {activeStep === 2 && (
                <Fade in timeout={400}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Review & Confirm Payment
                    </Typography>

                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        borderRadius: DESIGN_TOKENS.borderRadius.lg,
                        bgcolor: '#f8fafc',
                        mb: 3,
                      }}
                    >
                      <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
                        Order Summary
                      </Typography>

                      <Divider sx={{ my: 2 }} />

                      <Stack spacing={1.5}>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography>{selectedPlan.name} Plan ({billing})</Typography>
                          <Typography sx={{ fontWeight: 600 }}>
                            ₹{billing === 'monthly' ? selectedPlan.priceMonthly : selectedPlan.priceYearly}
                          </Typography>
                        </Stack>

                        {selectedAddons.map((addon) => (
                          <Stack key={addon.id} direction="row" justifyContent="space-between">
                            <Typography variant="body2" color="text.secondary">{addon.label}</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>₹{addon.price}</Typography>
                          </Stack>
                        ))}

                        {appliedOffer && (
                          <>
                            <Divider />
                            <Stack direction="row" justifyContent="space-between">
                              <Typography sx={{ color: DESIGN_TOKENS.colors.success.main, fontWeight: 600 }}>
                                Discount ({appliedOffer.code})
                              </Typography>
                              <Typography sx={{ color: DESIGN_TOKENS.colors.success.main, fontWeight: 600 }}>
                                - ₹{calculateSavings()}
                              </Typography>
                            </Stack>
                          </>
                        )}

                        <Divider />

                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 800 }}>
                            Total Amount
                          </Typography>
                          <Typography variant="h4" sx={{ fontWeight: 900, color: DESIGN_TOKENS.colors.primary.main }}>
                            ₹{calculateTotal()}
                          </Typography>
                        </Stack>
                      </Stack>

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
                        Payment Method
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                        {paymentMethod === 'card' && <CreditCardIcon />}
                        {paymentMethod === 'upi' && <SmartphoneIcon />}
                        {paymentMethod === 'netbanking' && <AccountBalanceIcon />}
                        {paymentMethod === 'wallet' && <AccountBalanceWalletIcon />}
                        <Typography sx={{ fontWeight: 600 }}>
                          {paymentMethod === 'card' && `Card ending in ${cardNumber.slice(-4)}`}
                          {paymentMethod === 'upi' && upiId}
                          {paymentMethod === 'netbanking' && bankOptions.find((b) => b.id === selectedBank)?.name}
                          {paymentMethod === 'wallet' && 'Digital Wallet'}
                        </Typography>
                      </Stack>
                    </Paper>

                    <Alert
                      severity="info"
                      icon={<ShieldIcon />}
                      sx={{ borderRadius: DESIGN_TOKENS.borderRadius.md }}
                    >
                      <Typography variant="body2">
                        Your payment is secured with 256-bit SSL encryption. By confirming, you agree to our Terms of Service.
                      </Typography>
                    </Alert>
                  </Box>
                </Fade>
              )}
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: '1px solid #e2e8f0' }}>
          <SecondaryButton onClick={activeStep === 0 ? () => setDialogOpen(false) : handleBack}>
            {activeStep === 0 ? 'Cancel' : 'Back'}
          </SecondaryButton>

          {activeStep < 2 ? (
            <PrimaryButton onClick={handleNext} endIcon={<ArrowForwardIcon />}>
              Continue
            </PrimaryButton>
          ) : (
            <SuccessButton
              onClick={processPayment}
              disabled={processing}
              startIcon={processing ? <CircularProgress size={20} color="inherit" /> : <LockIcon />}
            >
              {processing ? 'Processing...' : `Pay ₹${calculateTotal()}`}
            </SuccessButton>
          )}
        </DialogActions>
      </Dialog>

      {/* ==================== PAYMENT STATUS DIALOG ==================== */}
      <Dialog
        open={statusDialogOpen}
        onClose={() => setStatusDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: DESIGN_TOKENS.borderRadius.xl,
            textAlign: 'center',
            overflow: 'hidden',
          },
        }}
      >
        <DialogContent sx={{ p: 5 }}>
          {paymentStatus === 'success' && (
            <Fade in timeout={500}>
              <Box>
                <SuccessAnimation>
                  <CelebrationIcon sx={{ fontSize: 50, color: '#fff' }} />
                </SuccessAnimation>

                <Typography variant="h4" sx={{ fontWeight: 900, mt: 3, mb: 1, color: DESIGN_TOKENS.colors.success.main }}>
                  Payment Successful! 🎉
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Your subscription has been activated successfully.
                </Typography>

                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: DESIGN_TOKENS.borderRadius.md,
                    bgcolor: '#f8fafc',
                    mb: 3,
                  }}
                >
                  <Typography variant="caption" color="text.secondary">Transaction ID</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{transactionId}</Typography>
                </Paper>

                <Alert severity="success" sx={{ borderRadius: DESIGN_TOKENS.borderRadius.md }}>
                  A confirmation email has been sent to your registered email address.
                </Alert>
              </Box>
            </Fade>
          )}

          {paymentStatus === 'pending' && (
            <Fade in timeout={500}>
              <Box>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    bgcolor: alpha(DESIGN_TOKENS.colors.warning.main, 0.1),
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  <PendingIcon sx={{ fontSize: 50, color: DESIGN_TOKENS.colors.warning.main }} />
                </Avatar>

                <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: DESIGN_TOKENS.colors.warning.main }}>
                  Payment Pending
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  Your payment is being processed. This may take a few minutes.
                </Typography>

                <Paper elevation={0} sx={{ p: 2, borderRadius: DESIGN_TOKENS.borderRadius.md, bgcolor: '#f8fafc', mb: 3 }}>
                  <Typography variant="caption" color="text.secondary">Transaction ID</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{transactionId}</Typography>
                </Paper>

                <Alert severity="warning" sx={{ textAlign: 'left', borderRadius: DESIGN_TOKENS.borderRadius.md }}>
                  You will receive a confirmation once the payment is completed. Don't worry, your money is safe!
                </Alert>
              </Box>
            </Fade>
          )}

          {paymentStatus === 'failed' && (
            <Fade in timeout={500}>
              <Box>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    bgcolor: alpha(DESIGN_TOKENS.colors.error.main, 0.1),
                    mx: 'auto',
                    mb: 3,
                  }}
                >
                  <ErrorOutlineIcon sx={{ fontSize: 50, color: DESIGN_TOKENS.colors.error.main }} />
                </Avatar>

                <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: DESIGN_TOKENS.colors.error.main }}>
                  Payment Failed
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                  We couldn't process your payment. Please try again.
                </Typography>

                <Paper elevation={0} sx={{ p: 2, borderRadius: DESIGN_TOKENS.borderRadius.md, bgcolor: '#f8fafc', mb: 3 }}>
                  <Typography variant="caption" color="text.secondary">Transaction ID</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{transactionId}</Typography>
                </Paper>

                <Alert severity="error" sx={{ textAlign: 'left', borderRadius: DESIGN_TOKENS.borderRadius.md }}>
                  Possible reasons: Insufficient balance, Card expired, Network error
                </Alert>
              </Box>
            </Fade>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, justifyContent: 'center', borderTop: '1px solid #e2e8f0' }}>
          {paymentStatus === 'success' && (
            <SuccessButton
              onClick={() => {
                setStatusDialogOpen(false);
                resetPayment();
              }}
              endIcon={<ArrowForwardIcon />}
            >
              Go to Dashboard
            </SuccessButton>
          )}

          {paymentStatus === 'pending' && (
            <Stack direction="row" spacing={2}>
              <SecondaryButton onClick={() => { setStatusDialogOpen(false); resetPayment(); }}>
                Cancel
              </SecondaryButton>
              <PrimaryButton onClick={() => alert('Checking payment status...')}>
                Check Status
              </PrimaryButton>
            </Stack>
          )}

          {paymentStatus === 'failed' && (
            <Stack direction="row" spacing={2}>
              <SecondaryButton onClick={() => { setStatusDialogOpen(false); resetPayment(); }}>
                Cancel
              </SecondaryButton>
              <PrimaryButton onClick={handleRetryPayment}>
                Try Again
              </PrimaryButton>
            </Stack>
          )}
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
}