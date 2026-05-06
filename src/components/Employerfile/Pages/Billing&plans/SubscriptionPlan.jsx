// ================================================================
// SUBSCRIPTION PLAN PAGE - ULTRA PROFESSIONAL VERSION
// Enterprise-grade subscription management with premium design
// Features: Dynamic pricing, Usage analytics, Payment flow, Comparisons
// ================================================================

import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Stack,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  LinearProgress,
  Paper,
  IconButton,
  Tooltip,
  TextField,
  Radio,
  RadioGroup,
  FormControl,
  Tabs,
  Tab,
  Collapse,
  alpha,
  Avatar,
  ToggleButton,
  ToggleButtonGroup,
  Stepper,
  Step,
  StepLabel,
  Badge,
  Breadcrumbs,
  Link,
  Fade,
  Zoom,
  Slide,
  Grow,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  Star as StarIcon,
  CheckCircle as CheckIcon,
  Close as CloseIcon,
  Upgrade as UpgradeIcon,
  Download as DownloadIcon,
  Receipt as ReceiptIcon,
  CreditCard as CardIcon,
  AccountBalance as BankIcon,
  AutoAwesome as PremiumIcon,
  TrendingUp as TrendingUpIcon,
  Info as InfoIcon,
  ArrowForward as ArrowIcon,
  Verified as VerifiedIcon,
  Timer as TimerIcon,
  People as PeopleIcon,
  Work as WorkIcon,
  Message as MessageIcon,
  Support as SupportIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  Cloud as CloudIcon,
  Analytics as AnalyticsIcon,
  CardMembership as MembershipIcon,
  LocalOffer as OfferIcon,
  Campaign as CampaignIcon,
  Bolt as BoltIcon,
  EmojiEvents as TrophyIcon,
  Diamond as DiamondIcon,
  WorkspacePremium as WorkspaceIcon,
  Shield as ShieldIcon,
  Rocket as RocketIcon,
  CompareArrows as CompareIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  Business as BusinessIcon,
  Cancel as CancelIcon,
  CheckCircleOutline as CheckOutlineIcon,
  RadioButtonUnchecked as UncheckedIcon,
  Sync as SyncIcon,
  AttachMoney as MoneyIcon,
  DateRange as DateRangeIcon,
} from '@mui/icons-material';
import { styled, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.4); }
  50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.8); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const PlanCard = styled(Card)(({ theme, featured, current }) => ({
  borderRadius: 24,
  position: 'relative',
  height: '100%',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  border: featured 
    ? '3px solid transparent'
    : current
    ? `2px solid ${theme.palette.primary.main}`
    : `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  background: featured
    ? 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #667eea 0%, #764ba2 100%) border-box'
    : 'white',
  boxShadow: featured 
    ? '0 20px 60px rgba(102, 126, 234, 0.2)' 
    : '0 4px 20px rgba(0, 0, 0, 0.08)',
  transform: featured ? 'scale(1.05) translateY(-10px)' : 'scale(1)',
  zIndex: featured ? 2 : 1,
  '&::before': featured ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    padding: '3px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
  } : {},
  '&:hover': {
    transform: featured ? 'scale(1.07) translateY(-15px)' : 'scale(1.03) translateY(-5px)',
    boxShadow: featured
      ? '0 25px 70px rgba(102, 126, 234, 0.3)'
      : '0 12px 40px rgba(0, 0, 0, 0.15)',
  },
  animation: `${fadeIn} 0.6s ease-out`,
}));

const FeaturedBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: -16,
  left: '50%',
  transform: 'translateX(-50%)',
  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  color: 'white',
  padding: '8px 24px',
  borderRadius: 20,
  fontWeight: 800,
  fontSize: '0.75rem',
  boxShadow: '0 8px 24px rgba(245, 158, 11, 0.4)',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  animation: `${pulse} 2s infinite`,
  zIndex: 3,
}));

const CurrentBadge = styled(Chip)(({ theme }) => ({
  position: 'absolute',
  top: 20,
  right: 20,
  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  color: 'white',
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 32,
  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
}));

const PriceDisplay = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'baseline',
  gap: theme.spacing(1),
  marginTop: theme.spacing(3),
  marginBottom: theme.spacing(3),
}));

const UsageCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 20,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  background: 'white',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
  },
}));

const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  background: gradient || 'white',
  color: gradient ? 'white' : 'inherit',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    transition: 'all 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)',
  },
  '&:hover::before': {
    top: -30,
    right: -30,
    width: 200,
    height: 200,
  },
}));

const GradientButton = styled(Button)(({ gradient }) => ({
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 32px',
  textTransform: 'none',
  fontSize: '1rem',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
    background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
}));

const ComparisonTable = styled(TableContainer)(({ theme }) => ({
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  '& .MuiTableCell-head': {
    fontWeight: 700,
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
  },
}));

const FeatureItem = styled(ListItem)(({ theme }) => ({
  padding: theme.spacing(1.5, 0),
  transition: 'all 0.2s ease',
  '&:hover': {
    transform: 'translateX(8px)',
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: 20,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
}));

// ============================================
// MAIN COMPONENT
// ============================================
const PremiumSubscriptionPlan = () => {
  // State Management
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [upgradeDialogOpen, setUpgradeDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [activeTab, setActiveTab] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [showComparison, setShowComparison] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Current Subscription Data
  const currentSubscription = {
    plan: 'Professional',
    status: 'active',
    billingCycle: 'monthly',
    amount: 199,
    nextBillingDate: '2024-12-21',
    daysRemaining: 30,
    startDate: '2024-01-01',
    jobPostsUsed: 15,
    jobPostsTotal: 50,
    applicantsViewed: 234,
    applicantsTotal: 1000,
    messagesUsed: 450,
    messagesTotal: 'unlimited',
    featuredJobsUsed: 2,
    featuredJobsTotal: 5,
    teamMembers: 5,
    storageUsed: 2.4,
    storageTotal: 10,
  };

  // Enhanced Plan Data
  const plans = [
    {
      id: 'free',
      name: 'Free',
      tagline: 'Perfect for trying out',
      description: 'Get started with basic features',
      price: { monthly: 0, yearly: 0 },
      popular: false,
      color: '#6b7280',
      icon: <RocketIcon />,
      features: [
        { text: '5 Job Posts per month', included: true, highlight: false },
        { text: '50 Candidate Views', included: true, highlight: false },
        { text: 'Basic Analytics', included: true, highlight: false },
        { text: 'Email Support (48h response)', included: true, highlight: false },
        { text: 'Standard Job Listing', included: true, highlight: false },
        { text: 'Mobile App Access', included: true, highlight: false },
        { text: 'Featured Jobs', included: false, highlight: false },
        { text: 'Priority Support', included: false, highlight: false },
        { text: 'Advanced Analytics', included: false, highlight: false },
        { text: 'Team Collaboration', included: false, highlight: false },
        { text: 'Custom Branding', included: false, highlight: false },
        { text: 'API Access', included: false, highlight: false },
      ],
      limits: {
        jobPosts: 5,
        candidateViews: 50,
        messages: 100,
        featuredJobs: 0,
        teamMembers: 1,
        storage: 1,
      },
    },
    {
      id: 'starter',
      name: 'Starter',
      tagline: 'Great for small teams',
      description: 'Essential features for growing companies',
      price: { monthly: 99, yearly: 990 },
      popular: false,
      color: '#3b82f6',
      icon: <BoltIcon />,
      features: [
        { text: '20 Job Posts per month', included: true, highlight: true },
        { text: '500 Candidate Views', included: true, highlight: true },
        { text: 'Advanced Analytics Dashboard', included: true, highlight: false },
        { text: 'Priority Email Support (24h)', included: true, highlight: false },
        { text: 'Standard + Premium Listings', included: true, highlight: false },
        { text: '2 Featured Jobs', included: true, highlight: true },
        { text: 'Basic Team Tools (3 members)', included: true, highlight: false },
        { text: '5GB Cloud Storage', included: true, highlight: false },
        { text: 'Custom Branding', included: false, highlight: false },
        { text: 'Dedicated Support', included: false, highlight: false },
        { text: 'API Access', included: false, highlight: false },
        { text: 'White Label', included: false, highlight: false },
      ],
      limits: {
        jobPosts: 20,
        candidateViews: 500,
        messages: 1000,
        featuredJobs: 2,
        teamMembers: 3,
        storage: 5,
      },
    },
    {
      id: 'professional',
      name: 'Professional',
      tagline: 'Most Popular Choice',
      description: 'Complete solution for serious recruiters',
      price: { monthly: 199, yearly: 1990 },
      popular: true,
      color: '#667eea',
      icon: <DiamondIcon />,
      features: [
        { text: '50 Job Posts per month', included: true, highlight: true },
        { text: 'Unlimited Candidate Views', included: true, highlight: true },
        { text: 'Advanced Analytics + Custom Reports', included: true, highlight: true },
        { text: 'Priority Support 24/7 (Chat + Email)', included: true, highlight: false },
        { text: 'All Listing Types + Sponsored', included: true, highlight: false },
        { text: '5 Featured Jobs', included: true, highlight: true },
        { text: 'Advanced Team Tools (10 members)', included: true, highlight: false },
        { text: 'Custom Branding + Company Page', included: true, highlight: true },
        { text: 'Dedicated Account Manager', included: true, highlight: true },
        { text: '10GB Cloud Storage', included: true, highlight: false },
        { text: 'API Access (Basic)', included: true, highlight: false },
        { text: 'White Label Options', included: false, highlight: false },
      ],
      limits: {
        jobPosts: 50,
        candidateViews: 'unlimited',
        messages: 'unlimited',
        featuredJobs: 5,
        teamMembers: 10,
        storage: 10,
      },
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tagline: 'For large organizations',
      description: 'Unlimited everything with premium support',
      price: { monthly: 499, yearly: 4990 },
      popular: false,
      color: '#8b5cf6',
      icon: <TrophyIcon />,
      features: [
        { text: 'Unlimited Job Posts', included: true, highlight: true },
        { text: 'Unlimited Everything', included: true, highlight: true },
        { text: 'Custom Analytics Dashboard + BI Tools', included: true, highlight: true },
        { text: 'Dedicated Support Team 24/7/365', included: true, highlight: true },
        { text: 'All Features + Custom Solutions', included: true, highlight: true },
        { text: 'Unlimited Featured Jobs', included: true, highlight: true },
        { text: 'Enterprise Team Tools (Unlimited)', included: true, highlight: true },
        { text: 'White-Label Solution', included: true, highlight: true },
        { text: 'Custom Integrations + Workflows', included: true, highlight: true },
        { text: 'Unlimited Cloud Storage', included: true, highlight: true },
        { text: 'Full API Access + Webhooks', included: true, highlight: true },
        { text: 'SLA Guarantee + Training', included: true, highlight: true },
      ],
      limits: {
        jobPosts: 'unlimited',
        candidateViews: 'unlimited',
        messages: 'unlimited',
        featuredJobs: 'unlimited',
        teamMembers: 'unlimited',
        storage: 'unlimited',
      },
      contact: true,
    },
  ];

  // Calculate savings
  const calculateSavings = (price) => {
    if (billingCycle === 'yearly') {
      const monthlyTotal = price.monthly * 12;
      const yearlySavings = monthlyTotal - price.yearly;
      const percentSavings = ((yearlySavings / monthlyTotal) * 100).toFixed(0);
      return { amount: yearlySavings, percent: percentSavings };
    }
    return null;
  };

  // Apply promo code
  const handleApplyPromo = () => {
    const validCodes = {
      'SAVE20': 0.20,
      'WELCOME10': 0.10,
      'ANNUAL30': 0.30,
    };
    
    if (validCodes[promoCode.toUpperCase()]) {
      setPromoApplied(validCodes[promoCode.toUpperCase()]);
    }
  };

  // Get price with promo
  const getPriceWithPromo = (price) => {
    if (promoApplied) {
      return price * (1 - promoApplied);
    }
    return price;
  };

  // Handle plan select
  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setUpgradeDialogOpen(true);
    setActiveStep(0);
  };

  // Handle payment
  const handleConfirmUpgrade = async () => {
    setProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setProcessing(false);
    setUpgradeDialogOpen(false);
    // Show success message
  };

  // Usage percentage calculations
  const usageStats = useMemo(() => {
    return {
      jobPosts: (currentSubscription.jobPostsUsed / currentSubscription.jobPostsTotal) * 100,
      applicants: (currentSubscription.applicantsViewed / currentSubscription.applicantsTotal) * 100,
      featuredJobs: (currentSubscription.featuredJobsUsed / currentSubscription.featuredJobsTotal) * 100,
      storage: (currentSubscription.storageUsed / currentSubscription.storageTotal) * 100,
    };
  }, [currentSubscription]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          sx={{ mb: 3 }}
        >
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
            Dashboard
          </Link>
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <BusinessIcon sx={{ mr: 0.5 }} fontSize="small" />
            Settings
          </Link>
          <Typography
            sx={{ display: 'flex', alignItems: 'center' }}
            color="text.primary"
            fontWeight={600}
          >
            <MembershipIcon sx={{ mr: 0.5 }} fontSize="small" />
            Subscription
          </Typography>
        </Breadcrumbs>

        {/* Header with CTA */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          justifyContent="space-between" 
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          sx={{ mb: 5 }}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
              <Avatar
                sx={{
                  width: 64,
                  height: 64,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                }}
              >
                <MembershipIcon fontSize="large" />
              </Avatar>
              <Box>
                <Typography variant="h3" fontWeight={900} gutterBottom>
                  Subscription Plans
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Choose the perfect plan for your hiring needs • Upgrade or downgrade anytime
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<CompareIcon />}
              onClick={() => setShowComparison(!showComparison)}
              sx={{ 
                borderRadius: 3, 
                textTransform: 'none', 
                fontWeight: 600,
                borderWidth: 2,
              }}
            >
              Compare Plans
            </Button>
            <GradientButton
              startIcon={<OfferIcon />}
            >
              Special Offers
            </GradientButton>
          </Stack>
        </Stack>

        {/* Navigation Tabs */}
        <GlassCard sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{
              '& .MuiTab-root': { 
                py: 2.5, 
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'none',
              },
              '& .Mui-selected': {
                color: '#667eea',
              },
            }}
          >
            <Tab 
              label="Current Plan & Usage" 
              icon={<MembershipIcon />} 
              iconPosition="start" 
            />
            <Tab 
              label="All Plans & Pricing" 
              icon={<CampaignIcon />} 
              iconPosition="start" 
            />
            <Tab 
              label="Billing History" 
              icon={<ReceiptIcon />} 
              iconPosition="start" 
            />
          </Tabs>
        </GlassCard>

        {/* Tab 1: Current Plan & Usage */}
        {activeTab === 0 && (
          <Fade in timeout={500}>
            <Box>
              {/* Quick Stats Row */}
              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Zoom in timeout={300}>
                    <StatsCard gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                          <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                            <StarIcon fontSize="large" />
                          </Avatar>
                          <Chip 
                            label="ACTIVE" 
                            size="small" 
                            sx={{ 
                              bgcolor: 'rgba(255, 255, 255, 0.2)',
                              color: 'white',
                              fontWeight: 700,
                            }} 
                          />
                        </Stack>
                        <Typography variant="h5" fontWeight={900} gutterBottom>
                          {currentSubscription.plan}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Your current plan
                        </Typography>
                      </CardContent>
                    </StatsCard>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Zoom in timeout={400}>
                    <StatsCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                          <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                            <MoneyIcon fontSize="large" />
                          </Avatar>
                          <Typography variant="caption" sx={{ opacity: 0.9 }}>
                            /month
                          </Typography>
                        </Stack>
                        <Typography variant="h4" fontWeight={900} gutterBottom>
                          ${currentSubscription.amount}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Current billing amount
                        </Typography>
                      </CardContent>
                    </StatsCard>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Zoom in timeout={500}>
                    <StatsCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                          <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                            <DateRangeIcon fontSize="large" />
                          </Avatar>
                          <Chip 
                            label={`${currentSubscription.daysRemaining} days`}
                            size="small" 
                            sx={{ 
                              bgcolor: 'rgba(255, 255, 255, 0.2)',
                              color: 'white',
                              fontWeight: 700,
                            }} 
                          />
                        </Stack>
                        <Typography variant="h6" fontWeight={900} gutterBottom>
                          Dec 21, 2024
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Next billing date
                        </Typography>
                      </CardContent>
                    </StatsCard>
                  </Zoom>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Zoom in timeout={600}>
                    <StatsCard gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)">
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                          <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                            <PeopleIcon fontSize="large" />
                          </Avatar>
                          <Typography variant="caption" sx={{ opacity: 0.9 }}>
                            members
                          </Typography>
                        </Stack>
                        <Typography variant="h4" fontWeight={900} gutterBottom>
                          {currentSubscription.teamMembers}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Team members active
                        </Typography>
                      </CardContent>
                    </StatsCard>
                  </Zoom>
                </Grid>
              </Grid>

              {/* Detailed Usage Statistics */}
              <Grid container spacing={3}>
                {/* Usage Overview */}
                <Grid item xs={12} lg={8}>
                  <UsageCard>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                      <Box>
                        <Typography variant="h5" fontWeight={800} gutterBottom>
                          Usage Statistics
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Track your monthly usage and plan limits
                        </Typography>
                      </Box>
                      <Chip 
                        label="This Month" 
                        icon={<AnalyticsIcon />}
                        sx={{ fontWeight: 700 }}
                      />
                    </Stack>
                    
                    <Grid container spacing={3}>
                      {/* Job Posts Usage */}
                      <Grid item xs={12} sm={6}>
                        <Paper 
                          elevation={0}
                          sx={{ 
                            p: 3, 
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: alpha('#667eea', 0.2),
                            background: alpha('#667eea', 0.02),
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: '#667eea',
                              background: alpha('#667eea', 0.05),
                              transform: 'translateY(-4px)',
                            }
                          }}
                        >
                          <Stack spacing={2}>
                            <Stack direction="row" alignItems="center" spacing={1.5}>
                              <Avatar 
                                sx={{ 
                                  bgcolor: alpha('#667eea', 0.1),
                                  color: '#667eea',
                                  width: 48,
                                  height: 48,
                                }}
                              >
                                <WorkIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                  Job Posts
                                </Typography>
                                <Typography variant="h6" fontWeight={900}>
                                  {currentSubscription.jobPostsUsed} / {currentSubscription.jobPostsTotal}
                                </Typography>
                              </Box>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={usageStats.jobPosts}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: alpha('#667eea', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  borderRadius: 5,
                                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                                }
                              }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {(100 - usageStats.jobPosts).toFixed(0)}% remaining this month
                            </Typography>
                          </Stack>
                        </Paper>
                      </Grid>

                      {/* Candidate Views */}
                      <Grid item xs={12} sm={6}>
                        <Paper 
                          elevation={0}
                          sx={{ 
                            p: 3, 
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: alpha('#10b981', 0.2),
                            background: alpha('#10b981', 0.02),
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: '#10b981',
                              background: alpha('#10b981', 0.05),
                              transform: 'translateY(-4px)',
                            }
                          }}
                        >
                          <Stack spacing={2}>
                            <Stack direction="row" alignItems="center" spacing={1.5}>
                              <Avatar 
                                sx={{ 
                                  bgcolor: alpha('#10b981', 0.1),
                                  color: '#10b981',
                                  width: 48,
                                  height: 48,
                                }}
                              >
                                <PeopleIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                  Candidate Views
                                </Typography>
                                <Typography variant="h6" fontWeight={900}>
                                  {currentSubscription.applicantsViewed} / {currentSubscription.applicantsTotal}
                                </Typography>
                              </Box>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={usageStats.applicants}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: alpha('#10b981', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  borderRadius: 5,
                                  bgcolor: '#10b981',
                                }
                              }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {(100 - usageStats.applicants).toFixed(0)}% remaining this month
                            </Typography>
                          </Stack>
                        </Paper>
                      </Grid>

                      {/* Featured Jobs */}
                      <Grid item xs={12} sm={6}>
                        <Paper 
                          elevation={0}
                          sx={{ 
                            p: 3, 
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: alpha('#f59e0b', 0.2),
                            background: alpha('#f59e0b', 0.02),
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: '#f59e0b',
                              background: alpha('#f59e0b', 0.05),
                              transform: 'translateY(-4px)',
                            }
                          }}
                        >
                          <Stack spacing={2}>
                            <Stack direction="row" alignItems="center" spacing={1.5}>
                              <Avatar 
                                sx={{ 
                                  bgcolor: alpha('#f59e0b', 0.1),
                                  color: '#f59e0b',
                                  width: 48,
                                  height: 48,
                                }}
                              >
                                <StarIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                  Featured Jobs
                                </Typography>
                                <Typography variant="h6" fontWeight={900}>
                                  {currentSubscription.featuredJobsUsed} / {currentSubscription.featuredJobsTotal}
                                </Typography>
                              </Box>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={usageStats.featuredJobs}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: alpha('#f59e0b', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  borderRadius: 5,
                                  bgcolor: '#f59e0b',
                                }
                              }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {(100 - usageStats.featuredJobs).toFixed(0)}% remaining this month
                            </Typography>
                          </Stack>
                        </Paper>
                      </Grid>

                      {/* Storage */}
                      <Grid item xs={12} sm={6}>
                        <Paper 
                          elevation={0}
                          sx={{ 
                            p: 3, 
                            borderRadius: 3,
                            border: '2px solid',
                            borderColor: alpha('#3b82f6', 0.2),
                            background: alpha('#3b82f6', 0.02),
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: '#3b82f6',
                              background: alpha('#3b82f6', 0.05),
                              transform: 'translateY(-4px)',
                            }
                          }}
                        >
                          <Stack spacing={2}>
                            <Stack direction="row" alignItems="center" spacing={1.5}>
                              <Avatar 
                                sx={{ 
                                  bgcolor: alpha('#3b82f6', 0.1),
                                  color: '#3b82f6',
                                  width: 48,
                                  height: 48,
                                }}
                              >
                                <CloudIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                  Cloud Storage
                                </Typography>
                                <Typography variant="h6" fontWeight={900}>
                                  {currentSubscription.storageUsed}GB / {currentSubscription.storageTotal}GB
                                </Typography>
                              </Box>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={usageStats.storage}
                              sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: alpha('#3b82f6', 0.1),
                                '& .MuiLinearProgress-bar': {
                                  borderRadius: 5,
                                  bgcolor: '#3b82f6',
                                }
                              }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {(100 - usageStats.storage).toFixed(0)}% storage available
                            </Typography>
                          </Stack>
                        </Paper>
                      </Grid>
                    </Grid>
                  </UsageCard>
                </Grid>

                {/* Plan Details & Actions */}
                <Grid item xs={12} lg={4}>
                  <Stack spacing={3}>
                    {/* Current Plan Card */}
                    <UsageCard>
                      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                        <Avatar
                          sx={{
                            width: 64,
                            height: 64,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          }}
                        >
                          <DiamondIcon fontSize="large" />
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={800}>
                            {currentSubscription.plan} Plan
                          </Typography>
                          <Chip
                            label={currentSubscription.status.toUpperCase()}
                            size="small"
                            color="success"
                            icon={<VerifiedIcon />}
                            sx={{ mt: 0.5, fontWeight: 700 }}
                          />
                        </Box>
                      </Stack>
                      
                      <Divider sx={{ my: 2 }} />
                      
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" color="text.secondary">
                            Billing Cycle
                          </Typography>
                          <Typography variant="body2" fontWeight={700}>
                            Monthly
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" color="text.secondary">
                            Monthly Price
                          </Typography>
                          <Typography variant="body1" fontWeight={900} color="primary">
                            ${currentSubscription.amount}
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" color="text.secondary">
                            Next Billing
                          </Typography>
                          <Typography variant="body2" fontWeight={700}>
                            {currentSubscription.nextBillingDate}
                          </Typography>
                        </Stack>
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" color="text.secondary">
                            Member Since
                          </Typography>
                          <Typography variant="body2" fontWeight={700}>
                            {currentSubscription.startDate}
                          </Typography>
                        </Stack>
                      </Stack>

                      <GradientButton
                        fullWidth
                        startIcon={<UpgradeIcon />}
                        sx={{ mt: 3 }}
                        onClick={() => setActiveTab(1)}
                      >
                        Upgrade Plan
                      </GradientButton>
                    </UsageCard>

                    {/* Quick Actions */}
                    <Paper 
                      sx={{ 
                        p: 3, 
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                        Quick Actions
                      </Typography>
                      <Stack spacing={1.5} sx={{ mt: 2 }}>
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<ReceiptIcon />}
                          sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                          onClick={() => setActiveTab(2)}
                        >
                          View Billing History
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<CardIcon />}
                          sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                        >
                          Update Payment Method
                        </Button>
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<CancelIcon />}
                          color="error"
                          sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
                        >
                          Cancel Subscription
                        </Button>
                      </Stack>
                    </Paper>

                    {/* Benefits Alert */}
                    <Alert 
                      severity="info" 
                      icon={<StarIcon />}
                      sx={{ borderRadius: 3 }}
                    >
                      <Typography variant="body2" fontWeight={600} gutterBottom>
                        Your Plan Benefits
                      </Typography>
                      <Typography variant="caption">
                        ✓ 50 monthly posts<br/>
                        ✓ Unlimited views<br/>
                        ✓ Priority support 24/7<br/>
                        ✓ Custom branding
                      </Typography>
                    </Alert>
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          </Fade>
        )}

        {/* Tab 2: All Plans & Pricing */}
        {activeTab === 1 && (
          <Fade in timeout={500}>
            <Box>
              {/* Billing Cycle Toggle - Enhanced */}
              <Stack 
                direction="row" 
                alignItems="center" 
                justifyContent="center" 
                sx={{ mb: 6 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 1,
                    borderRadius: 5,
                    bgcolor: alpha('#667eea', 0.05),
                    border: '2px solid',
                    borderColor: alpha('#667eea', 0.1),
                  }}
                >
                  <ToggleButtonGroup
                    value={billingCycle}
                    exclusive
                    onChange={(e, value) => value && setBillingCycle(value)}
                    sx={{
                      '& .MuiToggleButton-root': {
                        px: 4,
                        py: 1.5,
                        borderRadius: 4,
                        textTransform: 'none',
                        fontWeight: 700,
                        border: 'none',
                        '&.Mui-selected': {
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          }
                        }
                      }
                    }}
                  >
                    <ToggleButton value="monthly">
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography fontWeight={700}>Monthly</Typography>
                      </Stack>
                    </ToggleButton>
                    <ToggleButton value="yearly">
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography fontWeight={700}>Yearly</Typography>
                        <Chip 
                          label="Save 17%" 
                          size="small" 
                          color="success"
                          sx={{ 
                            height: 22,
                            fontWeight: 700,
                            fontSize: '0.7rem',
                          }}
                        />
                      </Stack>
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Paper>
              </Stack>

              {/* Plans Grid - Enhanced */}
              <Grid container spacing={4} sx={{ mb: 6 }}>
                {plans.map((plan, index) => {
                  const isCurrent = plan.name === currentSubscription.plan;
                  const savings = calculateSavings(plan.price);
                  const price = billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly;
                  
                  return (
                    <Grid item xs={12} md={6} lg={3} key={plan.id}>
                      <Grow in timeout={400 + index * 100}>
                        <Box sx={{ position: 'relative' }}>
                          <PlanCard featured={plan.popular} current={isCurrent}>
                            {plan.popular && (
                              <FeaturedBadge>
                                <StarIcon sx={{ fontSize: 18 }} />
                                MOST POPULAR
                              </FeaturedBadge>
                            )}
                            {isCurrent && !plan.popular && (
                              <CurrentBadge
                                label="CURRENT"
                                icon={<CheckIcon />}
                              />
                            )}

                            <CardContent sx={{ p: 4 }}>
                              {/* Plan Icon & Name */}
                              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                                <Avatar
                                  sx={{
                                    width: 56,
                                    height: 56,
                                    bgcolor: alpha(plan.color, 0.1),
                                    color: plan.color,
                                  }}
                                >
                                  {plan.icon}
                                </Avatar>
                                <Box>
                                  <Typography variant="h5" fontWeight={900}>
                                    {plan.name}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary" fontWeight={600}>
                                    {plan.tagline}
                                  </Typography>
                                </Box>
                              </Stack>

                              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                {plan.description}
                              </Typography>

                              {/* Price Display */}
                              {!plan.contact ? (
                                <>
                                  <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 1 }}>
                                    <Typography 
                                      variant="h3" 
                                      fontWeight={900}
                                      sx={{
                                        background: `linear-gradient(135deg, ${plan.color} 0%, ${alpha(plan.color, 0.7)} 100%)`,
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                      }}
                                    >
                                      ${price}
                                    </Typography>
                                    <Typography variant="h6" color="text.secondary">
                                      /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                                    </Typography>
                                  </Stack>
                                  {billingCycle === 'yearly' && savings && savings.amount > 0 && (
                                    <Chip
                                      label={`Save $${savings.amount} (${savings.percent}%)`}
                                      size="small"
                                      sx={{
                                        bgcolor: alpha('#10b981', 0.1),
                                        color: '#10b981',
                                        fontWeight: 700,
                                        mb: 2,
                                      }}
                                    />
                                  )}
                                </>
                              ) : (
                                <Stack spacing={1} sx={{ mb: 3 }}>
                                  <Typography variant="h4" fontWeight={900} color={plan.color}>
                                    Custom
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    Contact us for pricing
                                  </Typography>
                                </Stack>
                              )}

                              <Divider sx={{ my: 3 }} />

                              {/* Features List */}
                              <List dense sx={{ mb: 2 }}>
                                {plan.features.map((feature, idx) => (
                                  <FeatureItem key={idx} disablePadding>
                                    <ListItemIcon sx={{ minWidth: 32 }}>
                                      {feature.included ? (
                                        <CheckIcon
                                          sx={{
                                            fontSize: 20,
                                            color: feature.highlight ? plan.color : 'success.main',
                                          }}
                                        />
                                      ) : (
                                        <CancelIcon
                                          sx={{
                                            fontSize: 20,
                                            color: 'action.disabled',
                                          }}
                                        />
                                      )}
                                    </ListItemIcon>
                                    <ListItemText
                                      primary={feature.text}
                                      primaryTypographyProps={{
                                        variant: 'body2',
                                        fontWeight: feature.highlight ? 700 : 400,
                                        color: feature.included ? 'text.primary' : 'text.disabled',
                                      }}
                                    />
                                  </FeatureItem>
                                ))}
                              </List>
                            </CardContent>

                            <CardActions sx={{ p: 4, pt: 0 }}>
                              {isCurrent ? (
                                <Button
                                  fullWidth
                                  variant="outlined"
                                  disabled
                                  startIcon={<CheckIcon />}
                                  sx={{ 
                                    py: 1.5,
                                    borderRadius: 3,
                                    fontWeight: 700,
                                    borderWidth: 2,
                                  }}
                                >
                                  Current Plan
                                </Button>
                              ) : plan.contact ? (
                                <GradientButton
                                  fullWidth
                                  startIcon={<SupportIcon />}
                                  gradient={`linear-gradient(135deg, ${plan.color} 0%, ${alpha(plan.color, 0.8)} 100%)`}
                                >
                                  Contact Sales
                                </GradientButton>
                              ) : (
                                <GradientButton
                                  fullWidth
                                  startIcon={plan.price.monthly > currentSubscription.amount ? <UpgradeIcon /> : <SyncIcon />}
                                  onClick={() => handlePlanSelect(plan)}
                                  gradient={`linear-gradient(135deg, ${plan.color} 0%, ${alpha(plan.color, 0.8)} 100%)`}
                                >
                                  {plan.price.monthly > currentSubscription.amount ? 'Upgrade Now' : 'Switch Plan'}
                                </GradientButton>
                              )}
                            </CardActions>
                          </PlanCard>
                        </Box>
                      </Grow>
                    </Grid>
                  );
                })}
              </Grid>

              {/* Comparison Table - Collapsible */}
              <Collapse in={showComparison}>
                <Paper sx={{ p: 4, borderRadius: 4, mb: 4 }}>
                  <Typography variant="h5" fontWeight={800} gutterBottom>
                    Detailed Plan Comparison
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Compare all features side-by-side
                  </Typography>
                  
                  <ComparisonTable component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Feature</TableCell>
                          {plans.map(plan => (
                            <TableCell key={plan.id} align="center">
                              <Typography fontWeight={700}>{plan.name}</Typography>
                            </TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {[
                          { label: 'Job Posts', key: 'jobPosts' },
                          { label: 'Candidate Views', key: 'candidateViews' },
                          { label: 'Messages', key: 'messages' },
                          { label: 'Featured Jobs', key: 'featuredJobs' },
                          { label: 'Team Members', key: 'teamMembers' },
                          { label: 'Storage', key: 'storage' },
                        ].map((row) => (
                          <TableRow key={row.key} hover>
                            <TableCell>
                              <Typography fontWeight={600}>{row.label}</Typography>
                            </TableCell>
                            {plans.map(plan => (
                              <TableCell key={plan.id} align="center">
                                <Typography variant="body2">
                                  {typeof plan.limits[row.key] === 'number' 
                                    ? plan.limits[row.key]
                                    : plan.limits[row.key]}
                                  {row.key === 'storage' && typeof plan.limits[row.key] === 'number' && 'GB'}
                                </Typography>
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ComparisonTable>
                </Paper>
              </Collapse>

              {/* FAQ Section */}
              <GlassCard sx={{ p: 5 }}>
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  Frequently Asked Questions
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                  Everything you need to know about our pricing and plans
                </Typography>
                
                <Grid container spacing={4}>
                  {[
                    {
                      q: 'Can I change plans anytime?',
                      a: 'Yes! Upgrade or downgrade instantly. Upgrades are immediate, downgrades take effect at the next billing cycle. No penalties or fees.'
                    },
                    {
                      q: 'What payment methods do you accept?',
                      a: 'We accept all major credit cards (Visa, Mastercard, Amex), debit cards, bank transfers, and PayPal. Enterprise plans support invoicing.'
                    },
                    {
                      q: 'Is there a free trial?',
                      a: 'Yes! All paid plans include a 14-day free trial with full access to all features. No credit card required to start.'
                    },
                    {
                      q: 'What happens when I hit my limit?',
                      a: 'We\'ll notify you at 80% and 100% usage. You can upgrade anytime or purchase add-ons. We never interrupt your service.'
                    },
                    {
                      q: 'Can I cancel my subscription?',
                      a: 'Yes, cancel anytime with no penalties. You\'ll have access until the end of your billing period. All your data is safely stored.'
                    },
                    {
                      q: 'Do you offer refunds?',
                      a: 'Yes! 30-day money-back guarantee on all plans. If you\'re not satisfied, we\'ll refund your payment, no questions asked.'
                    },
                  ].map((faq, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 3, 
                          borderRadius: 3,
                          border: '1px solid',
                          borderColor: 'divider',
                          height: '100%',
                        }}
                      >
                        <Stack direction="row" spacing={2}>
                          <Avatar sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea' }}>
                            <InfoIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                              {faq.q}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {faq.a}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </GlassCard>
            </Box>
          </Fade>
        )}

        {/* Tab 3: Billing History */}
        {activeTab === 2 && (
          <Fade in timeout={500}>
            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                  <Typography variant="h5" fontWeight={800} gutterBottom>
                    Billing History
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    View and download all your invoices
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 600 }}
                >
                  Export All
                </Button>
              </Stack>

              <GlassCard>
                <List>
                  {[
                    { date: '2024-11-21', amount: 199, status: 'Paid', invoice: 'INV-2024-001', method: 'Visa ••4242' },
                    { date: '2024-10-21', amount: 199, status: 'Paid', invoice: 'INV-2024-002', method: 'Visa ••4242' },
                    { date: '2024-09-21', amount: 199, status: 'Paid', invoice: 'INV-2024-003', method: 'Visa ••4242' },
                    { date: '2024-08-21', amount: 199, status: 'Paid', invoice: 'INV-2024-004', method: 'Visa ••4242' },
                    { date: '2024-07-21', amount: 199, status: 'Paid', invoice: 'INV-2024-005', method: 'Visa ••4242' },
                  ].map((item, index) => (
                    <React.Fragment key={index}>
                      <ListItem 
                        sx={{ 
                          py: 3,
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            bgcolor: alpha('#667eea', 0.02),
                          }
                        }}
                      >
                        <ListItemIcon>
                          <Avatar sx={{ bgcolor: alpha('#10b981', 0.1), color: '#10b981' }}>
                            <ReceiptIcon />
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="body1" fontWeight={700}>
                              {item.invoice}
                            </Typography>
                          }
                          secondary={
                            <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(item.date).toLocaleDateString('en-US', {
                                  month: 'long',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                • {item.method}
                              </Typography>
                            </Stack>
                          }
                        />
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Typography variant="h6" fontWeight={900}>
                            ${item.amount}
                          </Typography>
                          <Chip
                            label={item.status}
                            size="small"
                            color="success"
                            icon={<CheckIcon />}
                            sx={{ minWidth: 90, fontWeight: 700 }}
                          />
                          <Tooltip title="Download PDF">
                            <IconButton
                              sx={{
                                '&:hover': {
                                  bgcolor: alpha('#667eea', 0.1),
                                  color: '#667eea',
                                }
                              }}
                            >
                              <DownloadIcon />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </ListItem>
                      {index < 4 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </GlassCard>
            </Box>
          </Fade>
        )}
      </Container>

      {/* Upgrade/Downgrade Dialog - Enhanced */}
      <Dialog
        open={upgradeDialogOpen}
        onClose={() => !processing && setUpgradeDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
          },
        }}
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                <UpgradeIcon />
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight={800}>
                  Upgrade to {selectedPlan?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Step {activeStep + 1} of 2
                </Typography>
              </Box>
            </Stack>
            <IconButton onClick={() => setUpgradeDialogOpen(false)} disabled={processing}>
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <Divider />

        <DialogContent sx={{ pt: 3 }}>
          {selectedPlan && (
            <Box>
              <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                <Step>
                  <StepLabel>Plan Details</StepLabel>
                </Step>
                <Step>
                  <StepLabel>Payment</StepLabel>
                </Step>
              </Stepper>

              {activeStep === 0 ? (
                <Stack spacing={3}>
                  {/* Plan Summary */}
                  <Paper 
                    sx={{ 
                      p: 3, 
                      borderRadius: 3,
                      background: alpha('#667eea', 0.05),
                      border: '2px solid',
                      borderColor: alpha('#667eea', 0.2),
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography variant="caption" color="text.secondary" gutterBottom>
                          Selected Plan
                        </Typography>
                        <Typography variant="h5" fontWeight={900}>
                          {selectedPlan.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Billed {billingCycle}
                        </Typography>
                      </Box>
                      <Box textAlign="right">
                        <Typography 
                          variant="h4" 
                          fontWeight={900}
                          sx={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          ${getPriceWithPromo(billingCycle === 'monthly' ? selectedPlan.price.monthly : selectedPlan.price.yearly)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          /{billingCycle === 'monthly' ? 'month' : 'year'}
                        </Typography>
                      </Box>
                    </Stack>
                    
                    {promoApplied && (
                      <Alert severity="success" sx={{ mt: 2 }}>
                        <Typography variant="body2" fontWeight={600}>
                          🎉 Promo code applied! You save ${((billingCycle === 'monthly' ? selectedPlan.price.monthly : selectedPlan.price.yearly) * promoApplied).toFixed(0)}
                        </Typography>
                      </Alert>
                    )}
                  </Paper>

                  {/* Promo Code */}
                  <Box>
                    <Typography variant="body2" fontWeight={600} gutterBottom>
                      Have a promo code?
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <TextField
                        fullWidth
                        size="small"
                        placeholder="Enter promo code (e.g., SAVE20)"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        disabled={promoApplied}
                        sx={{ borderRadius: 2 }}
                      />
                      <Button
                        variant="contained"
                        onClick={handleApplyPromo}
                        disabled={promoApplied || !promoCode}
                        sx={{ minWidth: 100 }}
                      >
                        Apply
                      </Button>
                    </Stack>
                  </Box>

                  {/* Feature Highlights */}
                  <Paper elevation={0} sx={{ p: 2, bgcolor: alpha('#10b981', 0.05), borderRadius: 2 }}>
                    <Typography variant="body2" fontWeight={600} gutterBottom>
                      ✨ What you'll get:
                    </Typography>
                    <List dense>
                      {selectedPlan.features.slice(0, 5).filter(f => f.included).map((feature, idx) => (
                        <ListItem key={idx} disablePadding>
                          <ListItemIcon sx={{ minWidth: 28 }}>
                            <CheckIcon sx={{ fontSize: 18, color: '#10b981' }} />
                          </ListItemIcon>
                          <ListItemText 
                            primary={feature.text}
                            primaryTypographyProps={{ variant: 'body2' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Paper>
                </Stack>
              ) : (
                <Stack spacing={3}>
                  {/* Payment Method Selection */}
                  <Box>
                    <Typography variant="body2" fontWeight={600} gutterBottom>
                      Select Payment Method
                    </Typography>
                    <FormControl component="fieldset" fullWidth>
                      <RadioGroup 
                        value={paymentMethod} 
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        <Stack spacing={2}>
                          <Paper 
                            sx={{ 
                              p: 2.5, 
                              cursor: 'pointer',
                              border: '2px solid',
                              borderColor: paymentMethod === 'card' ? '#667eea' : 'divider',
                              borderRadius: 3,
                              transition: 'all 0.2s ease',
                            }} 
                            onClick={() => setPaymentMethod('card')}
                          >
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <Radio value="card" />
                              <Avatar sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea' }}>
                                <CardIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" fontWeight={700}>
                                  Credit/Debit Card
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Visa, Mastercard, Amex
                                </Typography>
                              </Box>
                            </Stack>
                          </Paper>
                          
                          <Paper 
                            sx={{ 
                              p: 2.5, 
                              cursor: 'pointer',
                              border: '2px solid',
                              borderColor: paymentMethod === 'bank' ? '#667eea' : 'divider',
                              borderRadius: 3,
                              transition: 'all 0.2s ease',
                            }} 
                            onClick={() => setPaymentMethod('bank')}
                          >
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <Radio value="bank" />
                              <Avatar sx={{ bgcolor: alpha('#3b82f6', 0.1), color: '#3b82f6' }}>
                                <BankIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" fontWeight={700}>
                                  Bank Transfer
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Direct bank payment
                                </Typography>
                              </Box>
                            </Stack>
                          </Paper>
                        </Stack>
                      </RadioGroup>
                    </FormControl>
                  </Box>

                  {/* Order Summary */}
                  <Paper elevation={0} sx={{ p: 3, bgcolor: 'grey.50', borderRadius: 3 }}>
                    <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                      Order Summary
                    </Typography>
                    <Stack spacing={1.5} sx={{ mt: 2 }}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          {selectedPlan.name} Plan ({billingCycle})
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          ${billingCycle === 'monthly' ? selectedPlan.price.monthly : selectedPlan.price.yearly}
                        </Typography>
                      </Stack>
                      {promoApplied && (
                        <Stack direction="row" justifyContent="space-between">
                          <Typography variant="body2" sx={{ color: 'success.main' }}>
                            Promo Discount
                          </Typography>
                          <Typography variant="body2" fontWeight={600} sx={{ color: 'success.main' }}>
                            -${((billingCycle === 'monthly' ? selectedPlan.price.monthly : selectedPlan.price.yearly) * promoApplied).toFixed(0)}
                          </Typography>
                        </Stack>
                      )}
                      <Divider />
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="subtitle1" fontWeight={700}>
                          Total Due Today
                        </Typography>
                        <Typography variant="h6" fontWeight={900} color="primary">
                          ${getPriceWithPromo(billingCycle === 'monthly' ? selectedPlan.price.monthly : selectedPlan.price.yearly).toFixed(0)}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Paper>

                  {/* Terms */}
                  <Alert severity="info" icon={<ShieldIcon />}>
                    <Typography variant="body2">
                      By confirming, you agree to our Terms of Service. Your payment is secured with 256-bit SSL encryption.
                    </Typography>
                  </Alert>
                </Stack>
              )}
            </Box>
          )}
        </DialogContent>

        <Divider />

        <DialogActions sx={{ p: 3 }}>
          {activeStep === 0 ? (
            <>
              <Button 
                onClick={() => setUpgradeDialogOpen(false)}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Cancel
              </Button>
              <GradientButton
                onClick={() => setActiveStep(1)}
                endIcon={<ArrowIcon />}
              >
                Continue to Payment
              </GradientButton>
            </>
          ) : (
            <>
              <Button 
                onClick={() => setActiveStep(0)}
                disabled={processing}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Back
              </Button>
              <GradientButton
                onClick={handleConfirmUpgrade}
                disabled={processing}
                startIcon={processing ? <CircularProgress size={20} color="inherit" /> : <CheckIcon />}
              >
                {processing ? 'Processing...' : 'Confirm & Pay'}
              </GradientButton>
            </>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PremiumSubscriptionPlan;