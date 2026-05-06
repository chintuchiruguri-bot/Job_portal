// ================================================================
// AI JOB PORTAL - ULTRA-PREMIUM HOMEPAGE V4.0
// WITH SUPER ADMIN & ADMIN LOGIN BUTTONS
// ================================================================

import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box, Container, Typography, Button, Card, CardContent, Avatar,
  useTheme, useMediaQuery, Paper, Stack, alpha, Chip, Divider,
  TextField, Accordion, AccordionSummary, AccordionDetails, Rating,
  IconButton, Badge, LinearProgress, Tooltip, Fade, Zoom, Slide,
  Alert, InputAdornment, Tabs, Tab, Dialog, DialogTitle, DialogContent,
  DialogActions, Stepper, Step, StepLabel, CardMedia, AvatarGroup, Grow
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { styled, keyframes } from '@mui/material/styles';
import {
  Rocket as RocketIcon, Analytics as AnalyticsIcon, Psychology as PsychologyIcon,
  BusinessCenter as BusinessIcon, Speed as SpeedIcon, Security as SecurityIcon,
  ExpandMore as ExpandMoreIcon, WorkOutline as WorkOutlineIcon, Search as SearchIcon,
  Send as SendIcon, ThumbUp as ThumbUpIcon, Verified as VerifiedIcon, Star as StarIcon,
  TrendingUp as TrendingUpIcon, CheckCircle as CheckCircleIcon, Groups as GroupsIcon,
  EmojiEvents as TrophyIcon, AutoAwesome as SparkleIcon, LocationOn as LocationOnIcon,
  AccessTime as AccessTimeIcon, Bookmark as BookmarkIcon, BookmarkBorder as BookmarkBorderIcon,
  PlayArrow as PlayArrowIcon, Close as CloseIcon, AttachMoney as AttachMoneyIcon,
  CloudUpload as CloudUploadIcon, ArrowForward as ArrowForwardIcon, Language as GlobalIcon,
  School as SchoolIcon, SmartToy as AIIcon, VideoCall as VideoCallIcon,
  Description as DescriptionIcon, Build as BuildIcon, Insights as InsightsIcon,
  AutoFixHigh as MagicIcon, Diamond as DiamondIcon, FlashOn as FlashIcon,
  Whatshot as HotIcon, Category as CategoryIcon, MonetizationOn as MonetizationOnIcon,
  PersonAdd as PersonAddIcon, CompareArrows as CompareArrowsIcon, Schedule as ScheduleIcon,
  Work as WorkIcon, LocalOffer as LocalOfferIcon, Chat as ChatIcon,
  Celebration as CelebrationIcon, Timeline as TimelineIcon, Layers as LayersIcon,
  Email as EmailIcon, Phone as PhoneIcon, LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon, Facebook as FacebookIcon, Instagram as InstagramIcon,
  AdminPanelSettings as AdminIcon,
  SupervisedUserCircle as SuperAdminIcon,
  Shield as ShieldIcon,
} from '@mui/icons-material';

// ============================================
// ADVANCED ANIMATIONS
// ============================================
const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.9; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 30px rgba(33, 150, 243, 0.4); }
  50% { box-shadow: 0 0 50px rgba(33, 150, 243, 0.8), 0 0 80px rgba(33, 150, 243, 0.6); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const gradientShift = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
`;

// ============================================
// PREMIUM STYLED COMPONENTS
// ============================================
const GlassCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  borderRadius: 24,
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    background: 'rgba(255, 255, 255, 0.98)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
  },
}));

const GlassMorphicCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: 24,
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    background: 'rgba(255, 255, 255, 0.15)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
}));

const GradientButton = styled(Button)(({ gradient }) => ({
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  fontWeight: 700,
  borderRadius: 16,
  padding: '16px 40px',
  fontSize: '1.1rem',
  textTransform: 'none',
  boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)',
  backgroundSize: '200% 200%',
  animation: `${gradientShift} 3s ease infinite`,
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
    transform: 'translateY(-4px)',
    boxShadow: '0 15px 50px rgba(102, 126, 234, 0.6)',
  },
  '&:hover::before': {
    left: '100%',
  },
}));

const AnimatedCard = styled(Card)(({ theme }) => ({
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  borderRadius: 20,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
    transition: 'left 0.5s',
  },
  '&:hover': {
    transform: 'translateY(-12px)',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
  },
  '&:hover::before': {
    left: '100%',
  },
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  borderRadius: 24,
  padding: theme.spacing(4),
  background: '#fff',
  border: '2px solid transparent',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #667eea, #764ba2, #f093fb, #f5576c)',
    backgroundSize: '300% 100%',
    animation: `${gradientShift} 3s ease infinite`,
  },
  '&:hover': {
    transform: 'translateY(-16px) scale(1.03)',
    boxShadow: '0 25px 60px rgba(0, 0, 0, 0.15)',
    borderColor: theme?.palette?.primary?.main || '#1976d2',
    '& .feature-icon': {
      transform: 'scale(1.2) rotate(10deg)',
      animation: `${pulse} 2s infinite`,
    },
  },
}));

const StatsCard = styled(Paper)(({ gradient }) => ({
  padding: '48px 32px',
  borderRadius: 24,
  background: gradient,
  color: 'white',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-20px) scale(1.05)',
    boxShadow: '0 35px 80px rgba(0,0,0,0.3)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -150,
    right: -150,
    width: 400,
    height: 400,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.15)',
    transition: 'all 0.7s ease',
  },
  '&:hover::before': {
    top: -80,
    right: -80,
    width: 500,
    height: 500,
  },
}));

const FloatingElement = styled(Box)(({ delay = 0 }) => ({
  animation: `${float} 6s ease-in-out infinite`,
  animationDelay: `${delay}s`,
}));

const GradientText = styled(Typography)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  fontWeight: 900,
}));

// Admin Login Button - Styled Component
const AdminLoginButton = styled(Button)(({ admintype }) => ({
  px: 3,
  py: 1,
  borderRadius: 3,
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.9rem',
  color: 'rgba(255,255,255,0.9)',
  border: '1px solid rgba(255,255,255,0.3)',
  backdropFilter: 'blur(10px)',
  background: admintype === 'super' 
    ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.15) 0%, rgba(255, 165, 0, 0.15) 100%)'
    : 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    color: '#fff',
    background: admintype === 'super'
      ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.3) 0%, rgba(255, 165, 0, 0.3) 100%)'
      : 'linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%)',
    border: admintype === 'super'
      ? '1px solid rgba(255, 215, 0, 0.6)'
      : '1px solid rgba(102, 126, 234, 0.6)',
    transform: 'translateY(-2px)',
    boxShadow: admintype === 'super'
      ? '0 8px 20px rgba(255, 215, 0, 0.3)'
      : '0 8px 20px rgba(102, 126, 234, 0.3)',
  },
}));

// ============================================
// COMPREHENSIVE DATA (keeping existing data)
// ============================================

const platformStats = [
  { 
    number: '2M+', 
    label: 'Active Job Seekers', 
    icon: <GroupsIcon />, 
    color: '#667eea', 
    change: '+25%',
    description: 'Professionals trust our platform'
  },
  { 
    number: '75K+', 
    label: 'Companies Hiring', 
    icon: <BusinessIcon />, 
    color: '#764ba2', 
    change: '+32%',
    description: 'From startups to Fortune 500'
  },
  { 
    number: '350K+', 
    label: 'Jobs Posted', 
    icon: <WorkIcon />, 
    color: '#f093fb', 
    change: '+18%',
    description: 'New opportunities daily'
  },
  { 
    number: '98%', 
    label: 'Success Rate', 
    icon: <TrophyIcon />, 
    color: '#43e97b', 
    change: '+5%',
    description: 'Candidates get hired'
  },
];

const aiFeatures = [
  {
    icon: <AIIcon sx={{ fontSize: 48 }} />,
    title: 'AI Resume Builder Pro',
    description: 'Create ATS-optimized resumes in minutes with AI-powered suggestions, 50+ professional templates, and real-time ATS scoring.',
    color: '#667eea',
    badge: 'New',
    usage: '150K+ users',
  },
  {
    icon: <PsychologyIcon sx={{ fontSize: 48 }} />,
    title: 'Smart Skill Matcher',
    description: 'Our AI analyzes 50+ parameters including skills, experience, culture fit, and career goals to find your perfect match.',
    color: '#764ba2',
    badge: 'Popular',
    usage: '2M+ matches',
  },
  {
    icon: <VideoCallIcon sx={{ fontSize: 48 }} />,
    title: 'AI Interview Coach',
    description: 'Practice with our AI interviewer, get real-time feedback, personalized tips, and confidence-building exercises.',
    color: '#f093fb',
    badge: 'Trending',
    usage: '50K+ sessions',
  },
  {
    icon: <AnalyticsIcon sx={{ fontSize: 48 }} />,
    title: 'Salary Insights Pro',
    description: 'Get AI-powered salary predictions, market trends, negotiation strategies, and compensation benchmarking data.',
    color: '#4facfe',
    usage: '100K+ insights',
  },
  {
    icon: <InsightsIcon sx={{ fontSize: 48 }} />,
    title: 'Career Path Analyzer',
    description: 'Visualize your career trajectory with AI-driven recommendations, skill gap analysis, and personalized learning paths.',
    color: '#43e97b',
    usage: '75K+ paths',
  },
  {
    icon: <MagicIcon sx={{ fontSize: 48 }} />,
    title: 'Auto Apply Magic',
    description: 'Let AI apply to relevant jobs on your behalf with customized cover letters while you focus on interview prep.',
    color: '#fa709a',
    usage: '500K+ applications',
  },
];

const employerBenefits = [
  {
    icon: <SpeedIcon sx={{ fontSize: 48 }} />,
    title: 'Reduce Hiring Time by 70%',
    description: 'AI screens thousands of candidates in seconds, not days. Get pre-vetted matches instantly.',
    color: '#667eea',
    stats: '3 days avg. time-to-hire',
    features: ['Auto-Screening', 'Smart Ranking', 'Bulk Actions']
  },
  {
    icon: <DiamondIcon sx={{ fontSize: 48 }} />,
    title: 'Access Top 1% Talent',
    description: 'Connect with pre-verified candidates with proven track records and validated skills.',
    color: '#f093fb',
    stats: '2M+ qualified candidates',
    features: ['Skill Verification', 'Background Checks', 'Portfolio Reviews']
  },
  {
    icon: <AnalyticsIcon sx={{ fontSize: 48 }} />,
    title: 'Data-Driven Insights',
    description: 'Advanced analytics on hiring metrics, candidate quality, and team performance.',
    color: '#4facfe',
    stats: '50+ metrics tracked',
    features: ['Real-time Dashboards', 'Predictive Analytics', 'ROI Reports']
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 48 }} />,
    title: 'Enterprise-Grade Security',
    description: 'SOC 2 compliant platform with end-to-end encryption and data protection.',
    color: '#43e97b',
    stats: 'ISO 27001 certified',
    features: ['Data Encryption', 'Compliance', 'Audit Trails']
  },
];

const brands = [
  { name: 'TechNova', logo: '🚀', jobs: 45 },
  { name: 'DataMint', logo: '📊', jobs: 32 },
  { name: 'Cloudify', logo: '☁️', jobs: 28 },
  { name: 'FinPeak', logo: '💰', jobs: 19 },
  { name: 'HealthAI', logo: '🏥', jobs: 23 },
  { name: 'EduTech', logo: '🎓', jobs: 37 },
];

// ============================================
// MAIN COMPONENT
// ============================================
const ImprovedHomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  // State Management
  const [activeTab, setActiveTab] = useState('jobseeker');
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [videoDialog, setVideoDialog] = useState(false);
  const [resumeDialog, setResumeDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleBookmark = (jobId) => {
    setBookmarkedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const handleSearch = () => {
    console.log('Searching:', searchQuery, location);
    // Implement search logic
  };

  const handleNewsletterSignup = () => {
    console.log('Newsletter signup:', newsletterEmail);
    // Implement newsletter signup
  };

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* ========================================
          HERO SECTION - Ultra Premium with Admin Logins
      ======================================== */}
      <Box
        sx={{
          minHeight: '100vh',
          position: 'relative',
          background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
          color: 'white',
          pt: { xs: 12, md: 16 },
          pb: { xs: 8, md: 12 },
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 30%, rgba(102, 126, 234, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(240, 147, 251, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, rgba(79, 172, 254, 0.1) 0%, transparent 50%)
            `,
            animation: `${pulse} 8s infinite`,
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            opacity: 0.4,
          },
        }}
      >
        {/* Floating Background Elements */}
        <FloatingElement sx={{ position: 'absolute', top: '10%', right: '5%', opacity: 0.2 }}>
          <RocketIcon sx={{ fontSize: 100, color: 'white' }} />
        </FloatingElement>
        <FloatingElement delay={2} sx={{ position: 'absolute', bottom: '15%', left: '3%', opacity: 0.2 }}>
          <AIIcon sx={{ fontSize: 80, color: 'white' }} />
        </FloatingElement>
        <FloatingElement delay={1} sx={{ position: 'absolute', top: '40%', right: '10%', opacity: 0.15 }}>
          <SparkleIcon sx={{ fontSize: 60, color: 'white' }} />
        </FloatingElement>

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          {/* Audience Toggle */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 0.5,
                borderRadius: 4,
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              <Stack direction="row" spacing={1}>
                <Button
                  onClick={() => setActiveTab('jobseeker')}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    textTransform: 'none',
                    fontWeight: 700,
                    color: activeTab === 'jobseeker' ? '#fff' : 'rgba(255,255,255,0.7)',
                    background: activeTab === 'jobseeker'
                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      : 'transparent',
                    boxShadow: activeTab === 'jobseeker' ? '0 4px 20px rgba(102, 126, 234, 0.4)' : 'none',
                    transition: 'all 0.3s',
                  }}
                  startIcon={<WorkOutlineIcon />}
                >
                  For Job Seekers
                </Button>
                <Button
                  onClick={() => setActiveTab('company')}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    textTransform: 'none',
                    fontWeight: 700,
                    color: activeTab === 'company' ? '#fff' : 'rgba(255,255,255,0.7)',
                    background: activeTab === 'company'
                      ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                      : 'transparent',
                    boxShadow: activeTab === 'company' ? '0 4px 20px rgba(240, 147, 251, 0.4)' : 'none',
                    transition: 'all 0.3s',
                  }}
                  startIcon={<BusinessIcon />}
                >
                  For Employers
                </Button>
              </Stack>
            </Paper>
          </Box>

          {/* ========================================
              NEW: ADMIN LOGIN SECTION
          ======================================== */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Paper
              elevation={0}
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
              }}
            >
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                spacing={2} 
                alignItems="center"
                divider={
                  <Divider 
                    orientation={isMobile ? 'horizontal' : 'vertical'} 
                    flexItem 
                    sx={{ 
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      display: { xs: 'none', sm: 'block' }
                    }} 
                  />
                }
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ShieldIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                    Admin Access:
                  </Typography>
                </Box>
                
                <AdminLoginButton
                  component={RouterLink}
                  to="/super-admin/login"
                  admintype="super"
                  startIcon={<SuperAdminIcon sx={{ fontSize: 18 }} />}
                >
                  Super Admin
                </AdminLoginButton>

                <AdminLoginButton
                  component={RouterLink}
                  to="/admin/login"
                  admintype="admin"
                  startIcon={<AdminIcon sx={{ fontSize: 18 }} />}
                >
                  Admin
                </AdminLoginButton>
              </Stack>
            </Paper>
          </Box>

          {/* Quick Sign-in Links */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4, gap: 3, flexWrap: 'wrap' }}>
            <Button
              component={RouterLink}
              to="/signin"
              variant="text"
              sx={{ 
                color: 'rgba(255,255,255,0.9)', 
                textTransform: 'none', 
                fontWeight: 600,
                '&:hover': {
                  color: '#fff',
                  background: 'rgba(255,255,255,0.1)',
                }
              }}
            >
              Sign in as Job Seeker →
            </Button>
            <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.3)' }} />
            <Button
              component={RouterLink}
              to="/login/employer"
              variant="text"
              sx={{ 
                color: 'rgba(255,255,255,0.9)', 
                textTransform: 'none', 
                fontWeight: 600,
                '&:hover': {
                  color: '#fff',
                  background: 'rgba(255,255,255,0.1)',
                }
              }}
            >
              Sign in as Employer →
            </Button>
          </Box>

          <Grid container spacing={6} alignItems="center">
            <Grid xs={12} md={6}>
              <Fade in timeout={800}>
                <Box sx={{ animation: `${fadeInUp} 0.8s ease-out` }}>
                  {/* Dynamic Badge */}
                  <Chip
                    icon={<SparkleIcon sx={{ fontSize: 18, color: '#fff !important' }} />}
                    label={
                      activeTab === 'jobseeker' 
                        ? "AI-Powered Platform • Trusted by 2M+ Professionals" 
                        : "Enterprise Solution • 75K+ Companies Hiring"
                    }
                    sx={{
                      mb: 3,
                      background: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(10px)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      px: 2,
                      py: 2.5,
                      borderRadius: 3,
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      animation: `${glow} 3s infinite`,
                    }}
                  />

                  {/* Dynamic Content Based on Active Tab */}
                  {activeTab === 'jobseeker' ? (
                    <>
                      <Typography
                        variant="h1"
                        sx={{
                          fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                          fontWeight: 900,
                          mb: 3,
                          lineHeight: 1.1,
                          letterSpacing: '-2px',
                          background: 'linear-gradient(135deg, #fff 0%, #667eea 50%, #f093fb 100%)',
                          backgroundSize: '200% 200%',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          animation: `${gradientShift} 5s ease infinite`,
                        }}
                      >
                        Find Your Dream Job
                        <br />
                        with AI Magic
                      </Typography>
                      <Typography
                        variant="h5"
                        sx={{
                          mb: 5,
                          color: 'rgba(255, 255, 255, 0.95)',
                          lineHeight: 1.8,
                          fontWeight: 400,
                          fontSize: { xs: '1.1rem', md: '1.3rem' },
                        }}
                      >
                        Join 2M+ professionals who found their perfect career match with our revolutionary AI technology. 
                        Get hired 3x faster with intelligent matching, instant applications, and personalized career insights.
                      </Typography>
                    </>
                  ) : (
                    <>
                      <Typography
                        variant="h1"
                        sx={{
                          fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                          fontWeight: 900,
                          mb: 3,
                          lineHeight: 1.1,
                          letterSpacing: '-2px',
                          background: 'linear-gradient(135deg, #fff 0%, #f093fb 50%, #f5576c 100%)',
                          backgroundSize: '200% 200%',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          animation: `${gradientShift} 5s ease infinite`,
                        }}
                      >
                        Hire Top 1% Talent
                        <br />
                        in Just 3 Days
                      </Typography>
                      <Typography
                        variant="h5"
                        sx={{
                          mb: 5,
                          color: 'rgba(255, 255, 255, 0.95)',
                          lineHeight: 1.8,
                          fontWeight: 400,
                          fontSize: { xs: '1.1rem', md: '1.3rem' },
                        }}
                      >
                        75,000+ companies trust our AI-powered platform to find pre-vetted candidates. 
                        Reduce hiring time by 70%, access verified talent, and make data-driven hiring decisions.
                      </Typography>
                    </>
                  )}

                  {/* Advanced Search Bar (Job Seeker) / Quick Post Job (Employer) */}
                  {activeTab === 'jobseeker' ? (
                    <Paper
                      elevation={24}
                      sx={{
                        p: 2,
                        borderRadius: 4,
                        background: 'rgba(255, 255, 255, 0.98)',
                        backdropFilter: 'blur(20px)',
                        mb: 4,
                      }}
                    >
                      <Grid container spacing={2} alignItems="center">
                        <Grid xs={12} sm={5}>
                          <TextField
                            fullWidth
                            placeholder="Job title, skill, or keyword..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <SearchIcon color="primary" />
                                </InputAdornment>
                              ),
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '& fieldset': { border: 'none' },
                              },
                            }}
                          />
                        </Grid>
                        <Grid xs={12} sm={4}>
                          <TextField
                            fullWidth
                            placeholder="Location..."
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <LocationOnIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '& fieldset': { border: 'none' },
                              },
                            }}
                          />
                        </Grid>
                        <Grid xs={12} sm={3}>
                          <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            startIcon={<SearchIcon />}
                            onClick={handleSearch}
                            sx={{
                              py: 1.8,
                              borderRadius: 2,
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                              fontWeight: 700,
                              fontSize: '1rem',
                            }}
                          >
                            Search
                          </Button>
                        </Grid>
                      </Grid>
                      <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
                        <Typography variant="caption" color="text.secondary" sx={{ alignSelf: 'center' }}>
                          Trending:
                        </Typography>
                        {['React Developer', 'Data Scientist', 'Product Manager', 'UI Designer', 'DevOps Engineer'].map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            onClick={() => setSearchQuery(tag)}
                            sx={{
                              cursor: 'pointer',
                              transition: 'all 0.3s',
                              '&:hover': {
                                bgcolor: 'primary.main',
                                color: 'white',
                                transform: 'scale(1.05)',
                              },
                            }}
                          />
                        ))}
                      </Stack>
                    </Paper>
                  ) : (
                    <Paper
                      elevation={24}
                      sx={{
                        p: 3,
                        borderRadius: 4,
                        background: 'rgba(255, 255, 255, 0.98)',
                        backdropFilter: 'blur(20px)',
                        mb: 4,
                      }}
                    >
                      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'text.primary' }}>
                        🚀 Post a Job in 2 Minutes
                      </Typography>
                      <Stack spacing={2}>
                        <TextField
                          fullWidth
                          placeholder="Job Title (e.g., Senior React Developer)"
                          variant="outlined"
                        />
                        <Stack direction="row" spacing={2}>
                          <TextField
                            fullWidth
                            placeholder="Location"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <LocationOnIcon />
                                </InputAdornment>
                              ),
                            }}
                          />
                          <TextField
                            fullWidth
                            placeholder="Salary Range"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <AttachMoneyIcon />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Stack>
                        <Button
                          fullWidth
                          variant="contained"
                          size="large"
                          startIcon={<SendIcon />}
                          component={RouterLink}
                          to="/employer-signup"
                          sx={{
                            py: 2,
                            borderRadius: 2,
                            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                            boxShadow: '0 8px 24px rgba(240, 147, 251, 0.4)',
                            fontWeight: 700,
                            fontSize: '1rem',
                          }}
                        >
                          Post Job Now - Free Trial
                        </Button>
                      </Stack>
                    </Paper>
                  )}

                  {/* CTA Buttons */}
                  <Stack 
                    direction={{ xs: 'column', sm: 'row' }} 
                    spacing={2}
                    sx={{ mb: 4 }}
                  >
                    <GradientButton
                      component={RouterLink}
                      to={activeTab === 'jobseeker' ? '/signup' : '/employer-signup'}
                      size="large"
                      gradient={activeTab === 'jobseeker' 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                      }
                      startIcon={activeTab === 'jobseeker' ? <RocketIcon /> : <BusinessIcon />}
                    >
                      {activeTab === 'jobseeker' ? 'Get Started Free' : 'Start Free Trial'}
                    </GradientButton>
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => setVideoDialog(true)}
                      sx={{
                        px: 4,
                        py: 2,
                        borderRadius: 4,
                        borderWidth: 2,
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        textTransform: 'none',
                        backdropFilter: 'blur(10px)',
                        '&:hover': {
                          borderColor: 'white',
                          background: 'rgba(255, 255, 255, 0.1)',
                          borderWidth: 2,
                        },
                      }}
                      startIcon={<PlayArrowIcon />}
                    >
                      Watch Demo
                    </Button>
                  </Stack>

                  {/* Trust Indicators */}
                  <Stack direction="row" spacing={4} flexWrap="wrap" useFlexGap>
                    {activeTab === 'jobseeker' ? (
                      <>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                            2M+
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Active Users
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                            350K+
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Jobs Available
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                            98%
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Match Accuracy
                          </Typography>
                        </Box>
                      </>
                    ) : (
                      <>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                            75K+
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Companies
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                            70%
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Faster Hiring
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                            3 Days
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Avg. Time-to-Hire
                          </Typography>
                        </Box>
                      </>
                    )}
                  </Stack>
                </Box>
              </Fade>
            </Grid>

            <Grid xs={12} md={6}>
              <Zoom in timeout={1000}>
                <Box
                  sx={{
                    position: 'relative',
                    animation: `${float} 6s ease-in-out infinite`,
                  }}
                >
                  {/* Glassmorphic Cards Preview */}
                  <Box
                    sx={{
                      position: 'relative',
                      height: { xs: 400, md: 600 },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {/* Background Glow */}
                    <Box
                      sx={{
                        position: 'absolute',
                        width: '80%',
                        height: '80%',
                        borderRadius: '50%',
                        background: activeTab === 'jobseeker'
                          ? 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(240, 147, 251, 0.3) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                        animation: `${pulse} 4s infinite`,
                      }}
                    />

                    {/* Dynamic Floating Cards */}
                    {activeTab === 'jobseeker' ? (
                      <>
                        <GlassMorphicCard
                          elevation={0}
                          sx={{
                            position: 'absolute',
                            top: '10%',
                            right: '5%',
                            width: 280,
                            p: 3,
                            animation: `${float} 5s ease-in-out infinite`,
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                            <Avatar
                              sx={{
                                width: 48,
                                height: 48,
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              }}
                            >
                              <CheckCircleIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                                Perfect Match!
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                95% compatibility
                              </Typography>
                            </Box>
                          </Stack>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
                            Senior React Developer
                          </Typography>
                          <Chip 
                            label="₹45-65 LPA" 
                            size="small" 
                            sx={{ 
                              bgcolor: 'rgba(67, 227, 123, 0.2)', 
                              color: '#43e97b',
                              fontWeight: 700 
                            }} 
                          />
                        </GlassMorphicCard>

                        <GlassMorphicCard
                          elevation={0}
                          sx={{
                            position: 'absolute',
                            bottom: '15%',
                            left: '0%',
                            width: 260,
                            p: 3,
                            animation: `${float} 6s ease-in-out infinite`,
                            animationDelay: '1s',
                          }}
                        >
                          <Stack spacing={1.5}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <SparkleIcon sx={{ color: '#FFD700' }} />
                              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700 }}>
                                AI Recommendation
                              </Typography>
                            </Box>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              Based on your profile & preferences
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={92}
                              sx={{
                                height: 8,
                                borderRadius: 4,
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                '& .MuiLinearProgress-bar': {
                                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                                },
                              }}
                            />
                          </Stack>
                        </GlassMorphicCard>

                        <GlassMorphicCard
                          elevation={0}
                          sx={{
                            position: 'absolute',
                            top: '40%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 300,
                            p: 3,
                            animation: `${float} 7s ease-in-out infinite`,
                            animationDelay: '0.5s',
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar
                              sx={{
                                width: 56,
                                height: 56,
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                              }}
                            >
                              <TrendingUpIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 900 }}>
                                ₹42L
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                Your Salary Potential
                              </Typography>
                            </Box>
                          </Stack>
                        </GlassMorphicCard>
                      </>
                    ) : (
                      <>
                        <GlassMorphicCard
                          elevation={0}
                          sx={{
                            position: 'absolute',
                            top: '10%',
                            right: '5%',
                            width: 280,
                            p: 3,
                            animation: `${float} 5s ease-in-out infinite`,
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                            <Avatar
                              sx={{
                                width: 48,
                                height: 48,
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                              }}
                            >
                              <SpeedIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                                Fast Hiring
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                70% faster
                              </Typography>
                            </Box>
                          </Stack>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                            AI screens candidates in seconds
                          </Typography>
                        </GlassMorphicCard>

                        <GlassMorphicCard
                          elevation={0}
                          sx={{
                            position: 'absolute',
                            bottom: '15%',
                            left: '0%',
                            width: 260,
                            p: 3,
                            animation: `${float} 6s ease-in-out infinite`,
                            animationDelay: '1s',
                          }}
                        >
                          <Stack spacing={1.5}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <DiamondIcon sx={{ color: '#FFD700' }} />
                              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700 }}>
                                Top 1% Talent
                              </Typography>
                            </Box>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                              Pre-vetted & verified candidates
                            </Typography>
                            <Stack direction="row" spacing={1}>
                              <Chip label="2M+ Pool" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }} />
                              <Chip label="Verified" size="small" sx={{ bgcolor: 'rgba(67, 227, 123, 0.2)', color: '#43e97b' }} />
                            </Stack>
                          </Stack>
                        </GlassMorphicCard>

                        <GlassMorphicCard
                          elevation={0}
                          sx={{
                            position: 'absolute',
                            top: '40%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 300,
                            p: 3,
                            animation: `${float} 7s ease-in-out infinite`,
                            animationDelay: '0.5s',
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar
                              sx={{
                                width: 56,
                                height: 56,
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              }}
                            >
                              <AnalyticsIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 900 }}>
                                3 Days
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                Avg. Time-to-Hire
                              </Typography>
                            </Box>
                          </Stack>
                        </GlassMorphicCard>
                      </>
                    )}
                  </Box>
                </Box>
              </Zoom>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ========================================
          PLATFORM STATS - Elevated Design
      ======================================== */}
      <Container maxWidth="xl" sx={{ mt: -8, position: 'relative', zIndex: 2 }}>
        <Grid container spacing={3}>
          {platformStats.map((stat, index) => (
            <Grid xs={6} md={3} key={index}>
              <Zoom in timeout={500 + index * 100}>
                <StatsCard
                  elevation={8}
                  gradient={`linear-gradient(135deg, ${stat.color} 0%, ${alpha(stat.color, 0.7)} 100%)`}
                >
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 900,
                      mb: 0.5,
                      textAlign: 'center',
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      fontWeight: 600, 
                      mb: 1, 
                      textAlign: 'center',
                      opacity: 0.95 
                    }}
                  >
                    {stat.label}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      display: 'block',
                      textAlign: 'center',
                      opacity: 0.8,
                      mb: 1
                    }}
                  >
                    {stat.description}
                  </Typography>
                  <Chip
                    label={stat.change}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      display: 'block',
                      mx: 'auto',
                      width: 'fit-content',
                    }}
                  />
                </StatsCard>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ========================================
          TRUSTED BY BRANDS
      ======================================== */}
      <Box sx={{ py: 8, bgcolor: '#f5f7fa', mt: 12 }}>
        <Container maxWidth="lg">
          <Typography
            align="center"
            variant="subtitle1"
            color="text.secondary"
            sx={{ mb: 4, fontWeight: 600 }}
          >
            🏆 Trusted by 75,000+ leading companies worldwide
          </Typography>
          <Grid container spacing={3} justifyContent="center" alignItems="center">
            {brands.map((brand, index) => (
              <Grid xs={6} sm={4} md={2} key={brand.name}>
                <Zoom in timeout={300 + index * 100}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      textAlign: 'center',
                      borderRadius: 3,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
                        borderColor: 'primary.main',
                      },
                    }}
                  >
                    <Typography variant="h3" sx={{ mb: 1 }}>
                      {brand.logo}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={700} display="block">
                      {brand.name}
                    </Typography>
                    <Typography variant="caption" fontWeight={600} sx={{ color: 'primary.main' }}>
                      {brand.jobs} jobs
                    </Typography>
                  </Paper>
                </Zoom>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* AI FEATURES SECTION */}
      <Container maxWidth="xl" sx={{ py: 12 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Chip
            icon={<SparkleIcon />}
            label="AI-Powered Features"
            color="primary"
            sx={{ mb: 2, fontWeight: 700 }}
          />
          <GradientText variant="h2" sx={{ mb: 2, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            {activeTab === 'jobseeker' 
              ? 'Supercharge Your Job Search'
              : 'Hire Smarter, Not Harder'
            }
          </GradientText>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            {activeTab === 'jobseeker'
              ? 'Leverage cutting-edge AI technology to find, apply, and land your dream job faster than ever'
              : 'AI-powered tools to find, screen, and hire top talent in record time'
            }
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {(activeTab === 'jobseeker' ? aiFeatures : employerBenefits).map((feature, index) => (
            <Grid xs={12} sm={6} md={4} key={index}>
              <Grow in timeout={500 + index * 100}>
                <FeatureCard elevation={0}>
                  {feature.badge && (
                    <Chip
                      label={feature.badge}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        bgcolor: feature.color,
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.7rem',
                      }}
                    />
                  )}
                  <Avatar
                    className="feature-icon"
                    sx={{
                      width: 72,
                      height: 72,
                      bgcolor: alpha(feature.color, 0.1),
                      color: feature.color,
                      mb: 2,
                      transition: 'all 0.3s',
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                    {feature.description}
                  </Typography>
                  {feature.usage && (
                    <Chip
                      icon={<TrendingUpIcon />}
                      label={feature.usage}
                      size="small"
                      sx={{
                        bgcolor: alpha(feature.color, 0.1),
                        color: feature.color,
                        fontWeight: 600,
                      }}
                    />
                  )}
                  {feature.stats && (
                    <Chip
                      label={feature.stats}
                      size="small"
                      sx={{
                        bgcolor: alpha(feature.color, 0.1),
                        color: feature.color,
                        fontWeight: 700,
                      }}
                    />
                  )}
                  <Button
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      color: feature.color,
                      fontWeight: 700,
                      mt: 2,
                      '&:hover': {
                        bgcolor: alpha(feature.color, 0.1),
                      },
                    }}
                  >
                    Learn More
                  </Button>
                </FeatureCard>
              </Grow>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FINAL CTA - Dual Audience */}
      <Box
        sx={{
          background: activeTab === 'jobseeker'
            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          color: 'white',
          py: 12,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            opacity: 0.2,
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <Chip
            icon={activeTab === 'jobseeker' ? <RocketIcon /> : <BusinessIcon />}
            label={activeTab === 'jobseeker' ? "Start Your Journey" : "Grow Your Team"}
            sx={{
              mb: 3,
              bgcolor: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontWeight: 700,
              backdropFilter: 'blur(10px)',
            }}
          />
          
          <Typography variant="h2" sx={{ mb: 3, fontWeight: 900, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
            {activeTab === 'jobseeker' 
              ? 'Ready to Land Your Dream Job?'
              : 'Ready to Build Your Dream Team?'
            }
          </Typography>
          
          <Typography variant="h6" sx={{ mb: 5, opacity: 0.95, lineHeight: 1.7 }}>
            {activeTab === 'jobseeker'
              ? 'Join 2 million+ job seekers who trust our AI-powered platform to find better opportunities faster'
              : 'Join 75,000+ companies who trust our platform to hire top 1% talent in record time'
            }
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <GradientButton
              component={RouterLink}
              to={activeTab === 'jobseeker' ? '/signup' : '/employer-signup'}
              size="large"
              gradient="linear-gradient(135deg, white 0%, rgba(255,255,255,0.9) 100%)"
              sx={{ 
                color: activeTab === 'jobseeker' ? '#667eea' : '#f093fb',
                '&:hover': {
                  color: activeTab === 'jobseeker' ? '#667eea' : '#f093fb',
                }
              }}
              startIcon={activeTab === 'jobseeker' ? <RocketIcon /> : <BusinessIcon />}
            >
              {activeTab === 'jobseeker' ? 'Sign Up Free' : 'Start Free Trial'}
            </GradientButton>
            <Button
              variant="outlined"
              size="large"
              component={RouterLink}
              to={activeTab === 'jobseeker' ? '/jobs' : '/employers'}
              startIcon={activeTab === 'jobseeker' ? <SearchIcon /> : <AnalyticsIcon />}
              sx={{
                px: 6,
                py: 2.5,
                borderRadius: 3,
                borderColor: 'white',
                borderWidth: 2,
                color: 'white',
                fontSize: '1.1rem',
                fontWeight: 800,
                textTransform: 'none',
                '&:hover': {
                  borderWidth: 2,
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                },
              }}
            >
              {activeTab === 'jobseeker' ? 'Browse Jobs' : 'View Pricing'}
            </Button>
          </Stack>

          <Typography variant="body2" sx={{ mt: 4, opacity: 0.8 }}>
            ✓ No credit card required  ✓ 100% free to start  ✓ Cancel anytime
          </Typography>
        </Container>
      </Box>

      {/* VIDEO DIALOG */}
      <Dialog
        open={videoDialog}
        onClose={() => setVideoDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
          },
        }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              {activeTab === 'jobseeker' ? 'How It Works - Job Seekers' : 'How It Works - Employers'}
            </Typography>
            <IconButton onClick={() => setVideoDialog(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box
            sx={{
              aspectRatio: '16/9',
              bgcolor: 'grey.200',
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Stack spacing={2} alignItems="center">
              <PlayArrowIcon sx={{ fontSize: 80, color: 'primary.main' }} />
              <Typography variant="h6" color="text.secondary">
                Video Demo Coming Soon
              </Typography>
              <Typography variant="body2" color="text.secondary" align="center">
                Watch how thousands of professionals and companies are using our platform to achieve their goals
              </Typography>
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setVideoDialog(false)}>
            Close
          </Button>
          <Button
            variant="contained"
            component={RouterLink}
            to={activeTab === 'jobseeker' ? '/signup' : '/employer-signup'}
            sx={{
              background: activeTab === 'jobseeker'
                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              fontWeight: 700,
            }}
          >
            Get Started Now
          </Button>
        </DialogActions>
      </Dialog>

      {/* RESUME UPLOAD DIALOG */}
      <Dialog
        open={resumeDialog}
        onClose={() => setResumeDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
          },
        }}
      >
        <DialogTitle>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            Upload Your Resume
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Our AI will extract your information automatically
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box
            sx={{
              border: '2px dashed',
              borderColor: 'primary.main',
              borderRadius: 3,
              p: 6,
              textAlign: 'center',
              bgcolor: alpha(theme.palette.primary.main, 0.05),
              cursor: 'pointer',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'primary.dark',
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                transform: 'scale(1.02)',
              },
            }}
          >
            <CloudUploadIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              Drop your resume here
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              or click to browse (PDF, DOC, DOCX - Max 5MB)
            </Typography>
            <Button variant="contained" sx={{ borderRadius: 2, fontWeight: 700 }}>
              Choose File
            </Button>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block', textAlign: 'center' }}>
            🔒 Your resume is encrypted and 100% secure. We never share your data.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setResumeDialog(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              fontWeight: 700,
            }}
          >
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ImprovedHomePage;