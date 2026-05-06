// ================================================================
// JOBSEEKER CAREER INSIGHTS PAGE - PREMIUM EDITION
// AI-Powered Career Intelligence Dashboard
// Animated Charts | Market Trends | Skill Analysis | Career Path
// Version: 2.0 - Premium Professional Edition (Fixed)
// ================================================================

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Divider,
  Container,
  Avatar,
  Stack,
  IconButton,
  Tooltip,
  Badge,
  Fade,
  Zoom,
  Grow,
  Slide,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled, keyframes, alpha } from '@mui/material/styles';

// ==================== ICONS ====================
import {
  Insights as InsightsIcon,
  AutoAwesome as AutoAwesomeIcon,
  Bolt as BoltIcon,
  RocketLaunch as RocketLaunchIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  ShowChart as ShowChartIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Timeline as TimelineIcon,
  Analytics as AnalyticsIcon,
  Work as WorkIcon,
  WorkOutline as WorkOutlineIcon,
  BusinessCenter as BusinessCenterIcon,
  Badge as BadgeIcon,
  EmojiEvents as EmojiEventsIcon,
  MilitaryTech as MilitaryTechIcon,
  WorkspacePremium as WorkspacePremiumIcon,
  Psychology as PsychologyIcon,
  Code as CodeIcon,
  Cloud as CloudIcon,
  Storage as StorageIcon,
  Security as SecurityIcon,
  SmartToy as SmartToyIcon,
  Terminal as TerminalIcon,
  DataObject as DataObjectIcon,
  Hub as HubIcon,
  Memory as MemoryIcon,
  AttachMoney as AttachMoneyIcon,
  MonetizationOn as MonetizationOnIcon,
  Savings as SavingsIcon,
  AccountBalance as AccountBalanceIcon,
  CurrencyRupee as CurrencyRupeeIcon,
  PriceCheck as PriceCheckIcon,
  Person as PersonIcon,
  Star as StarIcon,
  StarOutline as StarOutlineIcon,
  Stars as StarsIcon,
  Grade as GradeIcon,
  Verified as VerifiedIcon,
  CheckCircle as CheckCircleIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  Description as DescriptionIcon,
  Build as BuildIcon,
  Construction as ConstructionIcon,
  Tune as TuneIcon,
  Settings as SettingsIcon,
  Speed as SpeedIcon,
  Radar as RadarIcon,
  GpsFixed as GpsFixedIcon,
  School as SchoolIcon,
  MenuBook as MenuBookIcon,
  AutoStories as AutoStoriesIcon,
  Lightbulb as LightbulbIcon,
  TipsAndUpdates as TipsAndUpdatesIcon,
  EmojiObjects as EmojiObjectsIcon,
  VideoCall as VideoCallIcon,
  RecordVoiceOver as RecordVoiceOverIcon,
  Forum as ForumIcon,
  QuestionAnswer as QuestionAnswerIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowOutward as ArrowOutwardIcon,
  ChevronRight as ChevronRightIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  OpenInNew as OpenInNewIcon,
  Refresh as RefreshIcon,
  MoreVert as MoreVertIcon,
  FiberManualRecord as FiberManualRecordIcon,
  Circle as CircleIcon,
  RadioButtonChecked as RadioButtonCheckedIcon,
  Pending as PendingIcon,
  Schedule as ScheduleIcon,
  Update as UpdateIcon,
  LocalOffer as LocalOfferIcon,
  Whatshot as WhatshotIcon,
  Favorite as FavoriteIcon,
  ThumbUp as ThumbUpIcon,
  Public as PublicIcon,
  Language as LanguageIcon,
  LocationOn as LocationOnIcon,
  Apartment as ApartmentIcon,
  Diamond as DiamondIcon,
  Inventory as InventoryIcon,
  Category as CategoryIcon,
  FilterAlt as FilterAltIcon,
  Search as SearchIcon,
  Bookmark as BookmarkIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  Celebration as CelebrationIcon,
  LocalFireDepartment as LocalFireDepartmentIcon,
  ElectricBolt as ElectricBoltIcon,
  Flare as FlareIcon,
  WbSunny as WbSunnyIcon,
  NightsStay as NightsStayIcon,
  Info as InfoIcon,
  HelpOutline as HelpOutlineIcon,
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
  50% { transform: translateY(-12px) rotate(3deg); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
  50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
`;

const progressFill = keyframes`
  from { width: 0%; }
  to { width: var(--progress-width); }
`;

const countUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const sparkle = keyframes`
  0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
  50% { opacity: 0.7; transform: scale(1.1) rotate(10deg); }
`;

// ==================== DESIGN TOKENS ====================
const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2' },
  pink: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
  orange: { main: '#f97316', light: '#fb923c', dark: '#ea580c' },
  indigo: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
  teal: { main: '#14b8a6', light: '#2dd4bf', dark: '#0d9488' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  secondary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
  info: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
  pink: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
  orange: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
  hero: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
  dark: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
  glass: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
};

const BORDER_RADIUS = { sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, full: 9999 };

const SHADOWS = {
  sm: '0 2px 8px rgba(0, 0, 0, 0.06)',
  md: '0 4px 20px rgba(0, 0, 0, 0.08)',
  lg: '0 8px 30px rgba(0, 0, 0, 0.12)',
  xl: '0 20px 50px rgba(0, 0, 0, 0.15)',
};

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
  position: 'relative',
  paddingBottom: theme.spacing(6),
}));

const HeroSection = styled(Box)(({ theme }) => ({
  background: GRADIENTS.hero,
  backgroundSize: '200% 200%',
  animation: `${gradientShift} 10s ease infinite`,
  padding: theme.spacing(5, 0, 8),
  position: 'relative',
  color: '#fff',
  marginBottom: theme.spacing(-5),
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 40%)
    `,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 80,
    background: 'linear-gradient(180deg, transparent 0%, #f8fafc 100%)',
  },
}));

const FloatingIcon = styled(Box)(({ delay = 0 }) => ({
  position: 'absolute',
  animation: `${float} ${5 + delay}s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  opacity: 0.12,
  pointerEvents: 'none',
}));

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  backgroundColor: '#ffffff',
  borderRadius: BORDER_RADIUS.xl,
  border: `1px solid ${alpha('#000', 0.06)}`,
  boxShadow: SHADOWS.md,
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  overflow: 'visible',
  position: 'relative',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: SHADOWS.lg,
    borderColor: alpha(COLORS.primary.main, 0.2),
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  borderRadius: BORDER_RADIUS.xl,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
}));

const StatCard = styled(Paper)(({ theme, cardcolor }) => ({
  padding: theme.spacing(3),
  borderRadius: BORDER_RADIUS.lg,
  backgroundColor: alpha(cardcolor || COLORS.primary.main, 0.04),
  border: `1px solid ${alpha(cardcolor || COLORS.primary.main, 0.1)}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 30px ${alpha(cardcolor || COLORS.primary.main, 0.15)}`,
    backgroundColor: alpha(cardcolor || COLORS.primary.main, 0.08),
  },
}));

const IconBox = styled(Box)(({ gradient, size = 56 }) => ({
  width: size,
  height: size,
  borderRadius: BORDER_RADIUS.lg,
  background: gradient || GRADIENTS.primary,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

const IconBoxLight = styled(Box)(({ bgcolor, iconcolor, size = 48 }) => ({
  width: size,
  height: size,
  borderRadius: BORDER_RADIUS.md,
  backgroundColor: bgcolor || alpha(COLORS.primary.main, 0.1),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: iconcolor || COLORS.primary.main,
  transition: 'all 0.3s ease',
}));

const ProgressBar = styled(Box)(({ barcolor, value, animated }) => ({
  height: 10,
  borderRadius: 5,
  backgroundColor: alpha(barcolor || COLORS.primary.main, 0.12),
  overflow: 'hidden',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: `${value}%`,
    borderRadius: 5,
    background: `linear-gradient(90deg, ${barcolor || COLORS.primary.main}, ${alpha(barcolor || COLORS.primary.light || COLORS.primary.main, 0.8)})`,
    transition: animated ? 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
  },
}));

const ActionCard = styled(Paper)(({ theme, cardcolor }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(2.5),
  borderRadius: BORDER_RADIUS.lg,
  cursor: 'pointer',
  border: `1px solid ${alpha('#000', 0.06)}`,
  backgroundColor: '#fff',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    boxShadow: `0 8px 25px ${alpha(cardcolor || COLORS.primary.main, 0.2)}`,
    transform: 'translateX(8px)',
    borderColor: alpha(cardcolor || COLORS.primary.main, 0.3),
  },
}));

const QuickActionCard = styled(Paper)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(4),
  borderRadius: BORDER_RADIUS.xl,
  cursor: 'pointer',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  border: `1px solid ${alpha('#000', 0.06)}`,
  backgroundColor: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: 'transparent',
    transition: 'all 0.3s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: SHADOWS.xl,
    '&::before': {
      background: GRADIENTS.primary,
    },
  },
}));

const PrimaryButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  borderRadius: BORDER_RADIUS.md,
  background: GRADIENTS.primary,
  color: '#fff',
  fontWeight: 700,
  fontSize: '0.9rem',
  textTransform: 'none',
  boxShadow: `0 6px 20px ${alpha(COLORS.primary.main, 0.35)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 10px 30px ${alpha(COLORS.primary.main, 0.45)}`,
    background: GRADIENTS.primary,
  },
}));

const GradientChip = styled(Chip)(({ gradient }) => ({
  background: gradient || GRADIENTS.primary,
  color: '#fff',
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 28,
  '& .MuiChip-icon': {
    color: '#fff',
  },
  '& .MuiChip-label': {
    color: '#fff',
  },
}));

const SkillChip = styled(Chip)(({ chipcolor }) => ({
  backgroundColor: alpha(chipcolor || COLORS.primary.main, 0.1),
  color: chipcolor || COLORS.primary.main,
  fontWeight: 600,
  fontSize: '0.8rem',
  border: `1px solid ${alpha(chipcolor || COLORS.primary.main, 0.2)}`,
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: alpha(chipcolor || COLORS.primary.main, 0.15),
    transform: 'scale(1.02)',
  },
}));

const LiveIndicator = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 12px',
  borderRadius: BORDER_RADIUS.full,
  backgroundColor: alpha(COLORS.success.main, 0.1),
  '& .dot': {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: COLORS.success.main,
    animation: `${pulse} 2s ease-in-out infinite`,
  },
}));

// ==================== ANIMATED SKILL BAR ====================
const AnimatedSkillBar = ({ name, percentage, barcolor, delay = 0, icon }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <Box sx={{ mb: 2.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          {icon && (
            <IconBoxLight bgcolor={alpha(barcolor, 0.1)} iconcolor={barcolor} size={28}>
              {icon}
            </IconBoxLight>
          )}
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#374151' }}>
            {name}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2" sx={{ fontWeight: 700, color: barcolor }}>
            {percentage}%
          </Typography>
          {percentage >= 90 && (
            <WhatshotIcon sx={{ fontSize: 16, color: COLORS.error.main }} />
          )}
        </Stack>
      </Stack>
      <Box
        sx={{
          height: 10,
          borderRadius: 5,
          bgcolor: alpha(barcolor, 0.12),
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: mounted ? `${percentage}%` : '0%',
            background: `linear-gradient(90deg, ${barcolor}, ${alpha(barcolor, 0.7)})`,
            borderRadius: 5,
            transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
            transitionDelay: `${delay}ms`,
          }}
        />
      </Box>
    </Box>
  );
};

// ==================== DATA ====================
const marketStats = [
  {
    icon: <AnalyticsIcon sx={{ fontSize: 28 }} />,
    label: 'Market Health',
    value: '85%',
    trend: '+12%',
    trendUp: true,
    color: COLORS.primary.main,
    gradient: GRADIENTS.primary,
    description: 'Overall job market strength',
  },
  {
    icon: <BusinessCenterIcon sx={{ fontSize: 28 }} />,
    label: 'Active Jobs',
    value: '2,547',
    trend: '+234',
    trendUp: true,
    color: COLORS.success.main,
    gradient: GRADIENTS.success,
    description: 'Matching your profile',
  },
  {
    icon: <CurrencyRupeeIcon sx={{ fontSize: 28 }} />,
    label: 'Salary Range',
    value: '₹8-15L',
    trend: '+18%',
    trendUp: true,
    color: COLORS.secondary.main,
    gradient: GRADIENTS.secondary,
    description: 'For your experience',
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 28 }} />,
    label: 'Your Growth',
    value: '65%',
    trend: '+8%',
    trendUp: true,
    color: COLORS.orange.main,
    gradient: GRADIENTS.orange,
    description: 'Industry growth rate',
  },
];

const topSkills = [
  { name: 'AI/Machine Learning', demand: 95, color: COLORS.secondary.main, icon: <SmartToyIcon sx={{ fontSize: 16 }} /> },
  { name: 'React & TypeScript', demand: 92, color: COLORS.primary.main, icon: <CodeIcon sx={{ fontSize: 16 }} /> },
  { name: 'Python', demand: 88, color: COLORS.success.main, icon: <TerminalIcon sx={{ fontSize: 16 }} /> },
  { name: 'Cloud Architecture', demand: 85, color: COLORS.info.main, icon: <CloudIcon sx={{ fontSize: 16 }} /> },
  { name: 'Cybersecurity', demand: 82, color: COLORS.error.main, icon: <SecurityIcon sx={{ fontSize: 16 }} /> },
  { name: 'DevOps', demand: 78, color: COLORS.orange.main, icon: <HubIcon sx={{ fontSize: 16 }} /> },
];

const recommendedSkills = [
  { name: 'System Design', color: COLORS.primary.main },
  { name: 'Docker & K8s', color: COLORS.info.main },
  { name: 'GraphQL', color: COLORS.pink.main },
  { name: 'Data Engineering', color: COLORS.success.main },
  { name: 'LLM Fine-tuning', color: COLORS.secondary.main },
];

const careerActions = [
  {
    icon: <SchoolIcon sx={{ fontSize: 24 }} />,
    title: 'Complete System Design Course',
    subtitle: 'Recommended next step for career growth',
    action: 'START NOW',
    color: COLORS.primary.main,
    gradient: GRADIENTS.primary,
    progress: 35,
  },
  {
    icon: <CloudIcon sx={{ fontSize: 24 }} />,
    title: 'AWS Cloud Certification',
    subtitle: 'High demand skill in your industry',
    action: 'EXPLORE',
    color: COLORS.info.main,
    gradient: GRADIENTS.info,
    progress: 0,
  },
  {
    icon: <RecordVoiceOverIcon sx={{ fontSize: 24 }} />,
    title: 'IRS Mock Interview Practice',
    subtitle: 'Improve your interview performance',
    action: 'PRACTICE',
    color: COLORS.secondary.main,
    gradient: GRADIENTS.secondary,
    progress: 60,
  },
];

const quickActions = [
  {
    key: 'job-match',
    title: 'IRS Job Match',
    subtitle: 'Find perfect jobs',
    icon: <GpsFixedIcon sx={{ fontSize: 32 }} />,
    path: '../ai-job-match',
    gradient: GRADIENTS.pink,
    color: COLORS.pink.main,
  },
  {
    key: 'resume-scan',
    title: 'Resume Scanner',
    subtitle: 'ATS optimization',
    icon: <RadarIcon sx={{ fontSize: 32 }} />,
    path: '../resume-scan',
    gradient: GRADIENTS.primary,
    color: COLORS.primary.main,
  },
  {
    key: 'salary-insight',
    title: 'Salary Insights',
    subtitle: 'Know your worth',
    icon: <PriceCheckIcon sx={{ fontSize: 32 }} />,
    path: '../salary-insight',
    gradient: GRADIENTS.secondary,
    color: COLORS.secondary.main,
  },
  {
    key: 'skill-gap',
    title: 'Skill Gap Analysis',
    subtitle: 'Strategic upskilling',
    icon: <TuneIcon sx={{ fontSize: 32 }} />,
    path: '../skill-gap',
    gradient: GRADIENTS.warning,
    color: COLORS.warning.main,
  },
];

const industryInsights = [
  {
    icon: <WhatshotIcon sx={{ fontSize: 20 }} />,
    title: 'AI/ML Engineering',
    subtitle: 'Fastest growing role',
    value: '+45% Your',
    color: COLORS.error.main,
  },
  {
    icon: <ApartmentIcon sx={{ fontSize: 20 }} />,
    title: 'Top Hiring Companies',
    subtitle: 'Google, Microsoft, Amazon',
    value: '150+ openings',
    color: COLORS.primary.main,
  },
  {
    icon: <LocationOnIcon sx={{ fontSize: 20 }} />,
    title: 'Hot Locations',
    subtitle: 'Bangalore, Hyderabad, Pune',
    value: '60% of jobs',
    color: COLORS.success.main,
  },
  {
    icon: <MonetizationOnIcon sx={{ fontSize: 20 }} />,
    title: 'Salary Trend',
    subtitle: 'Average increment rate',
    value: '+22% avg',
    color: COLORS.warning.main,
  },
];

const profileItems = [
  { label: 'Basic Info', complete: true },
  { label: 'Experience', complete: true },
  { label: 'Skills', complete: true },
  { label: 'Portfolio', complete: false },
  { label: 'Certifications', complete: false },
];

// ==================== MAIN COMPONENT ====================
const CareerInsights = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [showContent, setShowContent] = useState(false);
  const [profileStrength] = useState(85);
  const [careerProgress] = useState(72);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleActionClick = (path) => {
    if (path) navigate(path);
  };

  return (
    <PageContainer>
      {/* Hero Section */}
      <HeroSection>
        <FloatingIcon delay={0} sx={{ top: '15%', left: '5%' }}>
          <RocketLaunchIcon sx={{ fontSize: 60, color: 'white' }} />
        </FloatingIcon>
        <FloatingIcon delay={2} sx={{ top: '20%', right: '8%' }}>
          <AutoAwesomeIcon sx={{ fontSize: 50, color: 'white' }} />
        </FloatingIcon>
        <FloatingIcon delay={1} sx={{ bottom: '25%', left: '10%' }}>
          <TrendingUpIcon sx={{ fontSize: 45, color: 'white' }} />
        </FloatingIcon>
        <FloatingIcon delay={3} sx={{ bottom: '30%', right: '12%' }}>
          <DiamondIcon sx={{ fontSize: 40, color: 'white' }} />
        </FloatingIcon>

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <Fade in timeout={600}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={3}>
              <Box>
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                  <IconBox gradient={GRADIENTS.primary} size={64}>
                    <InsightsIcon sx={{ fontSize: 32 }} />
                  </IconBox>
                  <Box>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <Typography variant="h3" sx={{ fontWeight: 900, color: '#fff' }}>
                        Career Insights
                      </Typography>
                      <LiveIndicator>
                        <span className="dot" />
                        <Typography variant="caption" sx={{ fontWeight: 700, color: COLORS.success.main }}>
                          Live Data
                        </Typography>
                      </LiveIndicator>
                    </Stack>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mt: 0.5 }}>
                      Personalized intelligence powered by real-time market analysis
                    </Typography>
                  </Box>
                </Stack>
              </Box>

              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.3)',
                    color: '#fff',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  Refresh Data
                </Button>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(10px)',
                    color: '#fff',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.3)',
                    },
                  }}
                >
                  Export Report
                </Button>
              </Stack>
            </Stack>
          </Fade>
        </Container>
      </HeroSection>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={3}>
          {/* Market Overview Stats */}
          <Grid item xs={12}>
            <Fade in={showContent} timeout={800}>
              <Grid container spacing={2.5}>
                {marketStats.map((stat, idx) => (
                  <Grid item xs={12} sm={6} md={3} key={idx}>
                    <Grow in={showContent} timeout={600 + idx * 100}>
                      <Box>
                        <StatCard cardcolor={stat.color} elevation={0}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                              <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: 1 }}>
                                {stat.label}
                              </Typography>
                              <Typography variant="h4" sx={{ fontWeight: 900, color: '#111827', my: 1 }}>
                                {stat.value}
                              </Typography>
                              <Stack direction="row" alignItems="center" spacing={0.5}>
                                {stat.trendUp ? (
                                  <ArrowUpwardIcon sx={{ fontSize: 16, color: COLORS.success.main }} />
                                ) : (
                                  <TrendingDownIcon sx={{ fontSize: 16, color: COLORS.error.main }} />
                                )}
                                <Typography variant="caption" sx={{ fontWeight: 700, color: stat.trendUp ? COLORS.success.main : COLORS.error.main }}>
                                  {stat.trend}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  vs last month
                                </Typography>
                              </Stack>
                            </Box>
                            <IconBox gradient={stat.gradient} size={52}>
                              {stat.icon}
                            </IconBox>
                          </Stack>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
                            {stat.description}
                          </Typography>
                        </StatCard>
                      </Box>
                    </Grow>
                  </Grid>
                ))}
              </Grid>
            </Fade>
          </Grid>

          {/* Profile Strength */}
          <Grid item xs={12} md={4}>
            <Fade in={showContent} timeout={900}>
              <Box sx={{ height: '100%' }}>
                <StyledCard>
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <IconBoxLight bgcolor={alpha(COLORS.warning.main, 0.1)} iconcolor={COLORS.warning.main}>
                          <StarsIcon sx={{ fontSize: 24 }} />
                        </IconBoxLight>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            Profile Strength
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Complete to stand out
                          </Typography>
                        </Box>
                      </Stack>
                      <GradientChip
                        label={`${profileStrength}%`}
                        gradient={GRADIENTS.success}
                        icon={<EmojiEventsIcon sx={{ fontSize: 16, color: '#fff' }} />}
                      />
                    </Stack>

                    {/* Circular Progress */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                        <Box
                          sx={{
                            width: 140,
                            height: 140,
                            borderRadius: '50%',
                            background: `conic-gradient(${COLORS.success.main} ${profileStrength * 3.6}deg, ${alpha(COLORS.success.main, 0.1)} 0deg)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              width: 110,
                              height: 110,
                              borderRadius: '50%',
                              bgcolor: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexDirection: 'column',
                            }}
                          >
                            <Typography variant="h3" sx={{ fontWeight: 900, color: COLORS.success.main }}>
                              {profileStrength}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                              EXCELLENT
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>

                    <Stack spacing={1.5} sx={{ mb: 3 }}>
                      {profileItems.map((item, idx) => (
                        <Stack key={idx} direction="row" alignItems="center" justifyContent="space-between">
                          <Stack direction="row" spacing={1} alignItems="center">
                            {item.complete ? (
                              <CheckCircleIcon sx={{ fontSize: 18, color: COLORS.success.main }} />
                            ) : (
                              <RadioButtonCheckedIcon sx={{ fontSize: 18, color: alpha('#000', 0.2) }} />
                            )}
                            <Typography
                              variant="body2"
                              sx={{
                                color: item.complete ? 'text.primary' : 'text.secondary',
                                fontWeight: item.complete ? 600 : 400,
                              }}
                            >
                              {item.label}
                            </Typography>
                          </Stack>
                          {!item.complete && (
                            <Chip 
                              label="+5%" 
                              size="small" 
                              sx={{ 
                                height: 20, 
                                fontSize: '0.65rem', 
                                fontWeight: 700,
                                bgcolor: alpha(COLORS.primary.main, 0.1),
                                color: COLORS.primary.main,
                              }} 
                            />
                          )}
                        </Stack>
                      ))}
                    </Stack>

                    <PrimaryButton fullWidth endIcon={<ArrowForwardIcon />}>
                      Complete Profile
                    </PrimaryButton>
                  </CardContent>
                </StyledCard>
              </Box>
            </Fade>
          </Grid>

          {/* Top Skills in Demand */}
          <Grid item xs={12} md={8}>
            <Fade in={showContent} timeout={1000}>
              <Box sx={{ height: '100%' }}>
                <StyledCard>
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <IconBoxLight bgcolor={alpha(COLORS.primary.main, 0.1)} iconcolor={COLORS.primary.main}>
                          <ShowChartIcon sx={{ fontSize: 24 }} />
                        </IconBoxLight>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            Top Skills in Demand
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Trending skills in your industry right now
                          </Typography>
                        </Box>
                      </Stack>
                      <Tooltip title="Based on last 30 days data">
                        <IconButton size="small">
                          <InfoIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                    </Stack>

                    <Grid container spacing={2}>
                      {topSkills.map((skill, idx) => (
                        <Grid item xs={12} sm={6} key={skill.name}>
                          <AnimatedSkillBar
                            name={skill.name}
                            percentage={skill.demand}
                            barcolor={skill.color}
                            delay={idx * 100}
                            icon={skill.icon}
                          />
                        </Grid>
                      ))}
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Box>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                        <LightbulbIcon sx={{ fontSize: 20, color: COLORS.warning.main }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          Recommended Skills to Learn
                        </Typography>
                      </Stack>
                      <Stack direction="row" flexWrap="wrap" gap={1}>
                        {recommendedSkills.map((skill) => (
                          <SkillChip key={skill.name} label={skill.name} chipcolor={skill.color} />
                        ))}
                      </Stack>
                    </Box>
                  </CardContent>
                </StyledCard>
              </Box>
            </Fade>
          </Grid>

          {/* Career Progress */}
          <Grid item xs={12} md={6}>
            <Fade in={showContent} timeout={1100}>
              <Box sx={{ height: '100%' }}>
                <StyledCard>
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <IconBoxLight bgcolor={alpha(COLORS.success.main, 0.1)} iconcolor={COLORS.success.main}>
                          <SpeedIcon sx={{ fontSize: 24 }} />
                        </IconBoxLight>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            Your Career Progress
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Track your professional growth
                          </Typography>
                        </Box>
                      </Stack>
                      <GradientChip
                        label={`${careerProgress}%`}
                        gradient={GRADIENTS.success}
                      />
                    </Stack>

                    <Box sx={{ mb: 3 }}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Overall Progress
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: COLORS.success.main }}>
                          Senior Level
                        </Typography>
                      </Stack>
                      <ProgressBar value={careerProgress} barcolor={COLORS.success.main} animated />
                    </Box>

                    <Stack spacing={2}>
                      {careerActions.map((action, idx) => (
                        <ActionCard key={idx} cardcolor={action.color} elevation={0}>
                          <IconBox gradient={action.gradient} size={48}>
                            {action.icon}
                          </IconBox>
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontWeight: 700, color: '#111827', fontSize: '0.95rem' }}>
                              {action.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {action.subtitle}
                            </Typography>
                            {action.progress > 0 && (
                              <Box sx={{ mt: 1 }}>
                                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                                  <Typography variant="caption" color="text.secondary">Progress</Typography>
                                  <Typography variant="caption" sx={{ fontWeight: 700, color: action.color }}>
                                    {action.progress}%
                                  </Typography>
                                </Stack>
                                <ProgressBar value={action.progress} barcolor={action.color} animated />
                              </Box>
                            )}
                          </Box>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{
                              background: action.gradient,
                              textTransform: 'none',
                              fontWeight: 700,
                              minWidth: 100,
                              borderRadius: BORDER_RADIUS.md,
                              color: '#fff',
                              '&:hover': { 
                                opacity: 0.9,
                                background: action.gradient,
                              },
                            }}
                          >
                            {action.action}
                          </Button>
                        </ActionCard>
                      ))}
                    </Stack>
                  </CardContent>
                </StyledCard>
              </Box>
            </Fade>
          </Grid>

          {/* Industry Insights */}
          <Grid item xs={12} md={6}>
            <Fade in={showContent} timeout={1200}>
              <Box sx={{ height: '100%' }}>
                <StyledCard>
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <IconBoxLight bgcolor={alpha(COLORS.info.main, 0.1)} iconcolor={COLORS.info.main}>
                          <PublicIcon sx={{ fontSize: 24 }} />
                        </IconBoxLight>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            Industry Insights
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Key trends in your field
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>

                    <Stack spacing={2.5}>
                      {industryInsights.map((item, idx) => (
                        <Paper
                          key={idx}
                          elevation={0}
                          sx={{
                            p: 2,
                            borderRadius: BORDER_RADIUS.md,
                            bgcolor: alpha(item.color, 0.04),
                            border: `1px solid ${alpha(item.color, 0.1)}`,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              bgcolor: alpha(item.color, 0.08),
                              transform: 'translateX(4px)',
                            },
                          }}
                        >
                          <Stack direction="row" alignItems="center" justifyContent="space-between">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ bgcolor: alpha(item.color, 0.15), color: item.color, width: 40, height: 40 }}>
                                {item.icon}
                              </Avatar>
                              <Box>
                                <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                  {item.title}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {item.subtitle}
                                </Typography>
                              </Box>
                            </Stack>
                            <Chip
                              label={item.value}
                              size="small"
                              sx={{
                                fontWeight: 700,
                                bgcolor: alpha(item.color, 0.1),
                                color: item.color,
                              }}
                            />
                          </Stack>
                        </Paper>
                      ))}
                    </Stack>
                  </CardContent>
                </StyledCard>
              </Box>
            </Fade>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12}>
            <Fade in={showContent} timeout={1300}>
              <Box>
                <StyledCard>
                  <CardContent sx={{ p: 4 }}>
                    <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
                      <IconBox gradient="linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)" size={64}>
                        <ElectricBoltIcon sx={{ fontSize: 32 }} />
                      </IconBox>
                      <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#111827' }}>
                          IRS Career Tools
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Powerful AI-driven tools for career acceleration
                        </Typography>
                      </Box>
                    </Stack>

                    <Grid container spacing={3}>
                      {quickActions.map((action, idx) => (
                        <Grid item xs={12} sm={6} md={3} key={action.key}>
                          <Grow in={showContent} timeout={1000 + idx * 100}>
                            <Box>
                              <QuickActionCard elevation={0} onClick={() => handleActionClick(action.path)}>
                                <IconBox gradient={action.gradient} size={72}>
                                  {action.icon}
                                </IconBox>
                                <Typography sx={{ fontWeight: 700, color: '#111827', mt: 2.5, mb: 0.5, textAlign: 'center' }}>
                                  {action.title}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', mb: 2 }}>
                                  {action.subtitle}
                                </Typography>
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <Typography variant="caption" sx={{ color: action.color, fontWeight: 700 }}>
                                    Explore
                                  </Typography>
                                  <ArrowForwardIcon sx={{ fontSize: 14, color: action.color }} />
                                </Stack>
                              </QuickActionCard>
                            </Box>
                          </Grow>
                        </Grid>
                      ))}
                    </Grid>
                  </CardContent>
                </StyledCard>
              </Box>
            </Fade>
          </Grid>

          {/* AI Recommendations Banner */}
          <Grid item xs={12}>
            <Fade in={showContent} timeout={1400}>
              <Box>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: BORDER_RADIUS.xl,
                    background: GRADIENTS.dark,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -50,
                      right: -50,
                      width: 200,
                      height: 200,
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.05)',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: -80,
                      left: '30%',
                      width: 250,
                      height: 250,
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.03)',
                    }}
                  />

                  <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" justifyContent="space-between" spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Avatar
                        sx={{
                          width: 80,
                          height: 80,
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                        }}
                      >
                        <SmartToyIcon sx={{ fontSize: 40, color: '#fff' }} />
                      </Avatar>
                      <Box>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#fff', mb: 1 }}>
                          🎯 AI Career Recommendation
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', maxWidth: 500 }}>
                          Based on your profile and market trends, consider upskilling in <strong>System Design</strong> and <strong>Cloud Architecture</strong> for 40% better job matches.
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={2}>
                      <Button
                        variant="outlined"
                        sx={{
                          borderColor: 'rgba(255,255,255,0.3)',
                          color: '#fff',
                          fontWeight: 600,
                          textTransform: 'none',
                          '&:hover': {
                            borderColor: '#fff',
                            bgcolor: 'rgba(255,255,255,0.1)',
                          },
                        }}
                      >
                        View Details
                      </Button>
                      <Button
                        variant="contained"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                          bgcolor: '#fff',
                          color: '#1e293b',
                          fontWeight: 700,
                          textTransform: 'none',
                          '&:hover': {
                            bgcolor: 'rgba(255,255,255,0.9)',
                          },
                        }}
                      >
                        Start Learning Path
                      </Button>
                    </Stack>
                  </Stack>
                </Paper>
              </Box>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </PageContainer>
  );
};

export default CareerInsights;