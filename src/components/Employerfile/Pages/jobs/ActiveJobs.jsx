import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Chip,
  Button,
  IconButton,
  Stack,
  Tooltip,
  Badge,
  Alert,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Tabs,
  Tab,
  Checkbox,
  ListItemIcon,
  ListItemText,
  Drawer,
  List,
  ListItem,
  ToggleButtonGroup,
  ToggleButton,
  Slider,
  FormGroup,
  FormControlLabel,
  RadioGroup,
  Radio,
  CircularProgress,
  LinearProgress,
  Breadcrumbs,
  Fade,
  Grow,
  Zoom,
  Collapse,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Search,
  FilterList,
  ViewList,
  ViewModule,
  ViewComfy,
  Sort,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  Share,
  ContentCopy,
  Pause,
  PlayArrow,
  Archive,
  LocationOn,
  AttachMoney,
  AccessTime,
  People,
  TrendingUp,
  Work,
  BusinessCenter,
  CheckCircle,
  Warning,
  Add,
  Refresh,
  Close,
  FiberManualRecord,
  Star,
  Campaign,
  Home,
  NavigateNext,
  GetApp,
  FilterAlt,
  Bolt,
  AutoAwesome,
  Timeline,
  Speed,
  Celebration,
} from '@mui/icons-material';

// ============================================================================
// DESIGN SYSTEM - ULTRA PREMIUM 2024
// ============================================================================

// Color Palette - Sophisticated & Modern
const COLORS = {
  primary: {
    main: '#6366f1',
    light: '#818cf8',
    dark: '#4f46e5',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  success: {
    main: '#10b981',
    light: '#34d399',
    dark: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
  warning: {
    main: '#f59e0b',
    light: '#fbbf24',
    dark: '#d97706',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
  error: {
    main: '#ef4444',
    light: '#f87171',
    dark: '#dc2626',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  },
  info: {
    main: '#06b6d4',
    light: '#22d3ee',
    dark: '#0891b2',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  },
  pink: {
    main: '#ec4899',
    light: '#f472b6',
    dark: '#db2777',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
  },
  purple: {
    main: '#a855f7',
    light: '#c084fc',
    dark: '#9333ea',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
  },
  orange: {
    main: '#f97316',
    light: '#fb923c',
    dark: '#ea580c',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  },
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
};

// Gradients
const GRADIENTS = {
  primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  info: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  pink: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
  purple: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
  orange: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  mesh: `
    radial-gradient(at 0% 0%, ${alpha('#667eea', 0.3)} 0px, transparent 50%),
    radial-gradient(at 100% 0%, ${alpha('#764ba2', 0.3)} 0px, transparent 50%),
    radial-gradient(at 100% 100%, ${alpha('#f093fb', 0.2)} 0px, transparent 50%),
    radial-gradient(at 0% 100%, ${alpha('#667eea', 0.2)} 0px, transparent 50%)
  `,
};

// Border Radius System
const RADIUS = {
  sm: '10px',
  md: '14px',
  lg: '18px',
  xl: '24px',
  xxl: '32px',
  full: '9999px',
};

// Shadow System
const SHADOWS = {
  sm: '0 2px 4px rgba(0, 0, 0, 0.04)',
  md: '0 6px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 12px 24px rgba(0, 0, 0, 0.12)',
  xl: '0 24px 48px rgba(0, 0, 0, 0.16)',
  xxl: '0 32px 64px rgba(0, 0, 0, 0.20)',
  card: '0 8px 32px rgba(0, 0, 0, 0.08)',
  cardHover: '0 20px 60px rgba(0, 0, 0, 0.15)',
  glass: '0 8px 32px rgba(31, 38, 135, 0.15)',
  glow: (color) => `0 0 40px ${alpha(color, 0.4)}`,
};

// ============================================================================
// ANIMATIONS - SOPHISTICATED & SMOOTH
// ============================================================================

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeInScale = keyframes`
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const slideInFromRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const scaleUp = keyframes`
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.85;
    transform: scale(0.98);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const bounceIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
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

const countUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// ============================================================================
// STYLED COMPONENTS - ULTRA PREMIUM
// ============================================================================

// Page Container with Gradient Background
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `
    ${GRADIENTS.mesh},
    linear-gradient(135deg, ${alpha('#f9fafb', 0.9)} 0%, ${alpha('#ffffff', 0.95)} 100%)
  `,
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(6),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '400px',
    background: GRADIENTS.hero,
    opacity: 0.05,
    animation: `${shimmer} 20s linear infinite`,
    backgroundSize: '1000px 100%',
  },
}));

// Content Wrapper
const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
}));

// Glass Card - Premium glassmorphism effect
const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.7)',
  backdropFilter: 'blur(32px) saturate(180%)',
  WebkitBackdropFilter: 'blur(32px) saturate(180%)',
  borderRadius: RADIUS.xxl,
  border: `1px solid ${alpha('#ffffff', 0.4)}`,
  boxShadow: SHADOWS.glass,
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  animation: `${fadeInUp} 0.7s ease-out`,
  '&:hover': {
    boxShadow: SHADOWS.cardHover,
    transform: 'translateY(-4px)',
    borderColor: alpha(COLORS.primary.main, 0.3),
  },
}));

// Statistic Card with Gradient Background
const StatCard = styled(GlassCard)(({ gradient, theme }) => ({
  background: gradient || GRADIENTS.primary,
  color: '#ffffff',
  padding: theme.spacing(3),
  position: 'relative',
  overflow: 'hidden',
  border: 'none',
  animation: `${fadeInScale} 0.6s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-50%',
    right: '-20%',
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    animation: `${float} 6s ease-in-out infinite`,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-30%',
    left: '-10%',
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    animation: `${float} 8s ease-in-out infinite`,
    animationDelay: '1s',
  },
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: `${SHADOWS.xl}, ${SHADOWS.glow(COLORS.primary.main)}`,
  },
}));

// Job Card with Advanced Styling
const JobCard = styled(GlassCard)(({ featured, urgent, theme }) => ({
  position: 'relative',
  overflow: 'visible',
  minHeight: '420px',
  border: featured
    ? `3px solid ${COLORS.warning.main}`
    : urgent
    ? `3px solid ${COLORS.error.main}`
    : `1px solid ${alpha('#ffffff', 0.4)}`,
  background: featured
    ? `linear-gradient(135deg, ${alpha(COLORS.warning.main, 0.05)} 0%, rgba(255, 255, 255, 0.7) 100%)`
    : urgent
    ? `linear-gradient(135deg, ${alpha(COLORS.error.main, 0.05)} 0%, rgba(255, 255, 255, 0.7) 100%)`
    : 'rgba(255, 255, 255, 0.7)',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: featured
      ? `${SHADOWS.cardHover}, ${SHADOWS.glow(COLORS.warning.main)}`
      : urgent
      ? `${SHADOWS.cardHover}, ${SHADOWS.glow(COLORS.error.main)}`
      : SHADOWS.cardHover,
    '& .job-card-icon': {
      transform: 'scale(1.1) rotate(5deg)',
    },
  },
}));

// Badge with Pulse Animation
const PulseBadge = styled(Chip)(({ color, theme }) => ({
  position: 'absolute',
  top: -12,
  right: 16,
  height: 28,
  fontSize: '0.75rem',
  fontWeight: 800,
  background: color === 'warning' ? GRADIENTS.warning : GRADIENTS.error,
  color: '#ffffff',
  border: '3px solid #ffffff',
  boxShadow: SHADOWS.lg,
  animation: `${pulse} 2s ease-in-out infinite`,
  zIndex: 10,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: RADIUS.full,
    border: `2px solid ${color === 'warning' ? COLORS.warning.main : COLORS.error.main}`,
    animation: `${ripple} 2.5s cubic-bezier(0, 0, 0.2, 1) infinite`,
  },
}));

// Status Badge with Gradient
const StatusBadge = styled(Chip)(({ status, theme }) => {
  const statusColors = {
    active: { gradient: GRADIENTS.success, color: '#ffffff' },
    paused: { gradient: GRADIENTS.warning, color: '#ffffff' },
    closed: { gradient: GRADIENTS.gray, color: '#ffffff' },
    draft: { gradient: `linear-gradient(135deg, ${COLORS.gray[400]} 0%, ${COLORS.gray[500]} 100%)`, color: '#ffffff' },
    expired: { gradient: GRADIENTS.error, color: '#ffffff' },
  };

  const statusStyle = statusColors[status] || statusColors.active;

  return {
    background: statusStyle.gradient,
    color: statusStyle.color,
    fontWeight: 800,
    fontSize: '0.75rem',
    height: 28,
    border: '2px solid #ffffff',
    boxShadow: SHADOWS.sm,
    '& .MuiChip-icon': {
      color: statusStyle.color,
    },
  };
});

// Search Bar with Glass Effect
const SearchBar = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: RADIUS.xl,
    background: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(20px)',
    border: `1px solid ${alpha('#ffffff', 0.4)}`,
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
    '& fieldset': {
      border: 'none',
    },
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.85)',
      boxShadow: SHADOWS.md,
      transform: 'translateY(-2px)',
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 0.95)',
      boxShadow: `${SHADOWS.lg}, ${SHADOWS.glow(COLORS.primary.main)}`,
      transform: 'translateY(-2px)',
      border: `1px solid ${COLORS.primary.main}`,
    },
  },
}));

// Filter Drawer with Premium Styling
const FilterDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 360,
    padding: theme.spacing(3),
    borderRadius: `${RADIUS.xxl} 0 0 ${RADIUS.xxl}`,
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(40px)',
    borderLeft: `1px solid ${alpha('#ffffff', 0.4)}`,
    boxShadow: SHADOWS.xxl,
  },
}));

// Action Button with Gradient
const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: RADIUS.lg,
  padding: '10px 24px',
  fontWeight: 800,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: GRADIENTS.primary,
  color: '#ffffff',
  border: 'none',
  boxShadow: SHADOWS.md,
  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  '&:hover': {
    background: GRADIENTS.primary,
    transform: 'translateY(-3px) scale(1.02)',
    boxShadow: `${SHADOWS.xl}, ${SHADOWS.glow(COLORS.primary.main)}`,
  },
}));

// Icon Wrapper with Gradient
const IconWrapper = styled(Box)(({ gradient, theme }) => ({
  width: 72,
  height: 72,
  borderRadius: RADIUS.xl,
  background: gradient || GRADIENTS.primary,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  boxShadow: SHADOWS.md,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: -3,
    borderRadius: RADIUS.xl,
    padding: 3,
    background: gradient || GRADIENTS.primary,
    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
    animation: `${rotate} 4s linear infinite`,
  },
}));

// Tabs Container with Glass Effect
const TabsContainer = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(1.5),
  marginBottom: theme.spacing(3),
  '& .MuiTabs-indicator': {
    height: 4,
    borderRadius: RADIUS.full,
    background: GRADIENTS.primary,
  },
  '& .MuiTab-root': {
    borderRadius: RADIUS.lg,
    fontWeight: 700,
    textTransform: 'none',
    fontSize: '0.95rem',
    minHeight: 48,
    transition: 'all 0.3s ease',
    '&.Mui-selected': {
      color: COLORS.primary.main,
      background: alpha(COLORS.primary.main, 0.08),
    },
    '&:hover': {
      background: alpha(COLORS.primary.main, 0.04),
    },
  },
}));

// List View Card
const ListViewCard = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(2),
  animation: `${fadeInUp} 0.5s ease-out`,
  '&:hover': {
    transform: 'translateX(8px)',
    borderColor: COLORS.primary.main,
    '& .MuiAvatar-root': {
      transform: 'scale(1.1) rotate(5deg)',
    },
  },
}));

// Info Alert with Campaign Icon
const InfoAlert = styled(Alert)(({ theme }) => ({
  borderRadius: RADIUS.xl,
  background: alpha(COLORS.info.main, 0.08),
  border: `1px solid ${alpha(COLORS.info.main, 0.2)}`,
  marginBottom: theme.spacing(3),
  '& .MuiAlert-icon': {
    fontSize: 28,
  },
}));

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ActiveJobs = () => {
  const navigate = useNavigate();

  // State Management
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobDetailsDialog, setJobDetailsDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [bulkActionAnchor, setBulkActionAnchor] = useState(null);
  const [tabValue, setTabValue] = useState(0);

  // Filter States
  const [filters, setFilters] = useState({
    status: [],
    department: [],
    location: [],
    jobType: [],
    experience: [],
    salaryRange: [0, 200000],
    featured: false,
    urgent: false,
    remote: false,
    postedDate: 'all',
  });

  // Statistics
  const [statistics, setStatistics] = useState({
    total: 0,
    active: 0,
    paused: 0,
    applications: 0,
    avgViews: 0,
    conversionRate: 0,
  });

  // Mock Data - 12 Premium Jobs
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    setTimeout(() => {
      const mockJobs = [
        {
          id: 1,
          title: 'Senior Full Stack Developer',
          department: 'Engineering',
          location: 'San Francisco, CA',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 120000, max: 180000 },
          experience: 'Senior',
          applications: 127,
          views: 542,
          postedDate: new Date('2025-11-20'),
          featured: true,
          urgent: true,
          skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker'],
          description: 'We are seeking an exceptional Full Stack Developer to join our engineering team and build next-generation web applications.',
          requirements: ['5+ years of full-stack development', 'Expert in React and Node.js', 'Strong system design skills', 'Experience with cloud platforms'],
          benefits: ['Competitive salary', 'Equity package', 'Health insurance', 'Remote work', 'Learning budget'],
          company: 'TechCorp',
          logo: 'TC',
        },
        {
          id: 2,
          title: 'Senior Product Manager',
          department: 'Product',
          location: 'Remote',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 140000, max: 190000 },
          experience: 'Senior',
          applications: 156,
          views: 789,
          postedDate: new Date('2025-11-18'),
          featured: true,
          urgent: false,
          skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Stakeholder Management'],
          description: 'Lead product strategy and execution for our flagship products, working with cross-functional teams.',
          requirements: ['7+ years product management', 'Technical background', 'B2B SaaS experience', 'Data-driven mindset'],
          benefits: ['Top-tier compensation', 'Stock options', 'Full remote', 'Unlimited PTO', 'Professional development'],
          company: 'InnovateCo',
          logo: 'IC',
        },
        {
          id: 3,
          title: 'Lead UX/UI Designer',
          department: 'Design',
          location: 'New York, NY',
          remote: false,
          type: 'Full-time',
          status: 'active',
          salary: { min: 110000, max: 150000 },
          experience: 'Senior',
          applications: 89,
          views: 423,
          postedDate: new Date('2025-11-16'),
          featured: false,
          urgent: false,
          skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
          description: 'Create beautiful, intuitive interfaces and lead design initiatives across our product suite.',
          requirements: ['5+ years UX/UI design', 'Portfolio required', 'Design system experience', 'User research skills'],
          benefits: ['Competitive salary', 'Creative freedom', 'Latest design tools', 'Conference budget'],
          company: 'DesignStudio',
          logo: 'DS',
        },
        {
          id: 4,
          title: 'Senior Data Scientist',
          department: 'Data Science',
          location: 'Austin, TX',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 130000, max: 170000 },
          experience: 'Senior',
          applications: 78,
          views: 367,
          postedDate: new Date('2025-11-15'),
          featured: false,
          urgent: true,
          skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
          description: 'Build and deploy machine learning models to drive business insights and automation.',
          requirements: ['PhD or Masters in relevant field', '5+ years ML experience', 'Production ML systems', 'Strong communication'],
          benefits: ['Excellent compensation', 'Research time', 'Latest hardware', 'Conference travel'],
          company: 'DataTech',
          logo: 'DT',
        },
        {
          id: 5,
          title: 'DevOps Engineer',
          department: 'Engineering',
          location: 'Seattle, WA',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 115000, max: 155000 },
          experience: 'Mid-level',
          applications: 56,
          views: 289,
          postedDate: new Date('2025-11-14'),
          featured: false,
          urgent: false,
          skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'CI/CD'],
          description: 'Maintain and scale our cloud infrastructure, implementing DevOps best practices.',
          requirements: ['4+ years DevOps experience', 'Kubernetes expert', 'Cloud platform knowledge', 'Security awareness'],
          benefits: ['Great salary', 'Remote flexibility', 'Learning budget', 'Health coverage'],
          company: 'CloudOps',
          logo: 'CO',
        },
        {
          id: 6,
          title: 'Marketing Manager',
          department: 'Marketing',
          location: 'Los Angeles, CA',
          remote: false,
          type: 'Full-time',
          status: 'paused',
          salary: { min: 95000, max: 130000 },
          experience: 'Senior',
          applications: 94,
          views: 478,
          postedDate: new Date('2025-11-12'),
          featured: false,
          urgent: false,
          skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics'],
          description: 'Lead marketing campaigns and grow brand awareness across digital channels.',
          requirements: ['5+ years marketing', 'Digital expertise', 'Team management', 'Data-driven approach'],
          benefits: ['Competitive pay', 'Creative freedom', 'Team events', 'Health insurance'],
          company: 'BrandHub',
          logo: 'BH',
        },
        {
          id: 7,
          title: 'Sales Executive',
          department: 'Sales',
          location: 'Chicago, IL',
          remote: false,
          type: 'Full-time',
          status: 'active',
          salary: { min: 85000, max: 140000 },
          experience: 'Mid-level',
          applications: 198,
          views: 687,
          postedDate: new Date('2025-11-10'),
          featured: true,
          urgent: false,
          skills: ['B2B Sales', 'CRM', 'Negotiation', 'Presentation'],
          description: 'Drive revenue growth by building relationships and closing enterprise deals.',
          requirements: ['3+ years B2B sales', 'Proven track record', 'Self-motivated', 'Excellent communication'],
          benefits: ['Base + commission', 'Uncapped earnings', 'Travel opportunities', 'Career growth'],
          company: 'SalesPro',
          logo: 'SP',
        },
        {
          id: 8,
          title: 'Backend Developer',
          department: 'Engineering',
          location: 'Boston, MA',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 105000, max: 145000 },
          experience: 'Mid-level',
          applications: 84,
          views: 356,
          postedDate: new Date('2025-11-08'),
          featured: false,
          urgent: false,
          skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'REST APIs'],
          description: 'Build robust backend services and APIs that power our applications.',
          requirements: ['4+ years backend development', 'Python/Django expertise', 'Database design', 'API development'],
          benefits: ['Competitive salary', 'Remote work', 'Tech stack choice', 'Learning budget'],
          company: 'BackendTech',
          logo: 'BT',
        },
        {
          id: 9,
          title: 'HR Manager',
          department: 'Human Resources',
          location: 'Miami, FL',
          remote: false,
          type: 'Full-time',
          status: 'active',
          salary: { min: 90000, max: 120000 },
          experience: 'Senior',
          applications: 67,
          views: 312,
          postedDate: new Date('2025-11-06'),
          featured: false,
          urgent: false,
          skills: ['Talent Acquisition', 'Employee Relations', 'HR Strategy', 'Compliance'],
          description: 'Shape our people strategy and create an outstanding employee experience.',
          requirements: ['6+ years HR experience', 'Leadership skills', 'HR certifications', 'Strategic thinking'],
          benefits: ['Good compensation', 'People-first culture', 'Professional development', 'Work-life balance'],
          company: 'PeopleCo',
          logo: 'PC',
        },
        {
          id: 10,
          title: 'Mobile App Developer',
          department: 'Engineering',
          location: 'Remote',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 120000, max: 160000 },
          experience: 'Senior',
          applications: 103,
          views: 467,
          postedDate: new Date('2025-11-22'),
          featured: true,
          urgent: true,
          skills: ['React Native', 'iOS', 'Android', 'Firebase', 'Mobile UI/UX'],
          description: 'Develop beautiful, performant mobile applications for iOS and Android platforms.',
          requirements: ['5+ years mobile development', 'React Native expert', 'Published apps', 'UI/UX sensibility'],
          benefits: ['Top salary', 'Latest devices', 'Full remote', 'Stock options', 'Conference budget'],
          company: 'MobileTech',
          logo: 'MT',
        },
        {
          id: 11,
          title: 'QA Engineer',
          department: 'Engineering',
          location: 'Denver, CO',
          remote: true,
          type: 'Full-time',
          status: 'active',
          salary: { min: 90000, max: 120000 },
          experience: 'Mid-level',
          applications: 52,
          views: 234,
          postedDate: new Date('2025-11-04'),
          featured: false,
          urgent: false,
          skills: ['Test Automation', 'Selenium', 'Jest', 'CI/CD', 'Quality Assurance'],
          description: 'Ensure exceptional quality across our products through comprehensive testing strategies.',
          requirements: ['3+ years QA experience', 'Test automation skills', 'CI/CD knowledge', 'Attention to detail'],
          benefits: ['Competitive pay', 'Remote flexibility', 'Learning budget', 'Health coverage'],
          company: 'QualityFirst',
          logo: 'QF',
        },
        {
          id: 12,
          title: 'Business Analyst',
          department: 'Business',
          location: 'Atlanta, GA',
          remote: false,
          type: 'Full-time',
          status: 'active',
          salary: { min: 95000, max: 125000 },
          experience: 'Mid-level',
          applications: 71,
          views: 328,
          postedDate: new Date('2025-11-02'),
          featured: false,
          urgent: false,
          skills: ['Business Analysis', 'SQL', 'Data Visualization', 'Requirements Gathering'],
          description: 'Bridge business needs with technical solutions through insightful analysis.',
          requirements: ['4+ years BA experience', 'Strong analytical skills', 'SQL proficiency', 'Stakeholder management'],
          benefits: ['Good salary', 'Career growth', 'Training programs', 'Health benefits'],
          company: 'BizAnalytics',
          logo: 'BA',
        },
      ];

      setJobs(mockJobs);
      calculateStatistics(mockJobs);
      setLoading(false);
    }, 1000);
  };

  const calculateStatistics = (jobList) => {
    const stats = {
      total: jobList.length,
      active: jobList.filter((j) => j.status === 'active').length,
      paused: jobList.filter((j) => j.status === 'paused').length,
      applications: jobList.reduce((sum, j) => sum + j.applications, 0),
      avgViews: Math.round(jobList.reduce((sum, j) => sum + j.views, 0) / jobList.length),
      conversionRate: 0,
    };

    const totalViews = jobList.reduce((sum, j) => sum + j.views, 0);
    stats.conversionRate = totalViews > 0 ? ((stats.applications / totalViews) * 100).toFixed(1) : 0;

    setStatistics(stats);
  };

  // Apply Filters and Sorting
  const filteredJobs = useMemo(() => {
    let filtered = [...jobs];

    // Tab filter
    if (tabValue === 1) {
      filtered = filtered.filter((job) => job.featured);
    } else if (tabValue === 2) {
      filtered = filtered.filter((job) => job.urgent);
    }

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.department.toLowerCase().includes(query) ||
          job.location.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.skills.some((skill) => skill.toLowerCase().includes(query))
      );
    }

    // Filters
    if (filters.status.length > 0) {
      filtered = filtered.filter((job) => filters.status.includes(job.status));
    }
    if (filters.department.length > 0) {
      filtered = filtered.filter((job) => filters.department.includes(job.department));
    }
    if (filters.location.length > 0) {
      filtered = filtered.filter((job) => filters.location.includes(job.location));
    }
    if (filters.jobType.length > 0) {
      filtered = filtered.filter((job) => filters.jobType.includes(job.type));
    }
    if (filters.experience.length > 0) {
      filtered = filtered.filter((job) => filters.experience.includes(job.experience));
    }
    filtered = filtered.filter(
      (job) =>
        job.salary.min >= filters.salaryRange[0] && job.salary.max <= filters.salaryRange[1]
    );
    if (filters.featured) {
      filtered = filtered.filter((job) => job.featured);
    }
    if (filters.urgent) {
      filtered = filtered.filter((job) => job.urgent);
    }
    if (filters.remote) {
      filtered = filtered.filter((job) => job.remote);
    }

    // Posted Date
    const now = new Date();
    if (filters.postedDate !== 'all') {
      filtered = filtered.filter((job) => {
        const daysDiff = Math.floor((now - job.postedDate) / (1000 * 60 * 60 * 24));
        if (filters.postedDate === 'today') return daysDiff === 0;
        if (filters.postedDate === 'week') return daysDiff <= 7;
        if (filters.postedDate === 'month') return daysDiff <= 30;
        if (filters.postedDate === '3months') return daysDiff <= 90;
        return true;
      });
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.postedDate - a.postedDate);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.postedDate - b.postedDate);
        break;
      case 'applications':
        filtered.sort((a, b) => b.applications - a.applications);
        break;
      case 'views':
        filtered.sort((a, b) => b.views - a.views);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'salary':
        filtered.sort((a, b) => b.salary.max - a.salary.max);
        break;
      default:
        break;
    }

    return filtered;
  }, [jobs, searchQuery, sortBy, filters, tabValue]);

  // Pagination
  const paginatedJobs = useMemo(() => {
    return filteredJobs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredJobs, page, rowsPerPage]);

  // Handlers
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const handleSelectJob = (jobId) => {
    setSelectedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const handleSelectAll = () => {
    if (selectedJobs.length === filteredJobs.length) {
      setSelectedJobs([]);
    } else {
      setSelectedJobs(filteredJobs.map((job) => job.id));
    }
  };

  const handleMenuOpen = (event, job) => {
    setAnchorEl(event.currentTarget);
    setSelectedJob(job);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewDetails = (job) => {
    navigate(`/employer-dashboard/jobs/${job.id}`, { state: { job } });
  };

  const handleDelete = () => {
    setDeleteDialog(true);
    handleMenuClose();
  };

  const confirmDelete = () => {
    setJobs((prev) => prev.filter((job) => job.id !== selectedJob.id));
    setDeleteDialog(false);
  };

  const handleDuplicate = () => {
    const newJob = { ...selectedJob, id: Date.now(), title: `${selectedJob.title} (Copy)` };
    setJobs((prev) => [newJob, ...prev]);
    handleMenuClose();
  };

  const handleStatusChange = (status) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === selectedJob.id ? { ...job, status } : job))
    );
    handleMenuClose();
  };

  const handleBulkAction = (action) => {
    switch (action) {
      case 'delete':
        setJobs((prev) => prev.filter((job) => !selectedJobs.includes(job.id)));
        break;
      case 'pause':
        setJobs((prev) =>
          prev.map((job) =>
            selectedJobs.includes(job.id) ? { ...job, status: 'paused' } : job
          )
        );
        break;
      case 'activate':
        setJobs((prev) =>
          prev.map((job) =>
            selectedJobs.includes(job.id) ? { ...job, status: 'active' } : job
          )
        );
        break;
      case 'archive':
        setJobs((prev) =>
          prev.map((job) =>
            selectedJobs.includes(job.id) ? { ...job, status: 'closed' } : job
          )
        );
        break;
      default:
        break;
    }
    setSelectedJobs([]);
    setBulkActionAnchor(null);
  };

  const clearFilters = () => {
    setFilters({
      status: [],
      department: [],
      location: [],
      jobType: [],
      experience: [],
      salaryRange: [0, 200000],
      featured: false,
      urgent: false,
      remote: false,
      postedDate: 'all',
    });
  };

  // Get unique values
  const uniqueDepartments = [...new Set(jobs.map((job) => job.department))];
  const uniqueLocations = [...new Set(jobs.map((job) => job.location))];
  const uniqueTypes = [...new Set(jobs.map((job) => job.type))];
  const uniqueExperience = [...new Set(jobs.map((job) => job.experience))];

  // Active filters count
  const activeFiltersCount =
    filters.status.length +
    filters.department.length +
    filters.location.length +
    filters.jobType.length +
    filters.experience.length +
    (filters.featured ? 1 : 0) +
    (filters.urgent ? 1 : 0) +
    (filters.remote ? 1 : 0);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          background: `${GRADIENTS.mesh}, linear-gradient(135deg, ${alpha('#f9fafb', 0.9)} 0%, ${alpha('#ffffff', 0.95)} 100%)`,
        }}
      >
        <Stack spacing={3} alignItems="center">
          <CircularProgress size={64} thickness={4} sx={{ color: COLORS.primary.main }} />
          <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
            Loading Active Jobs...
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Preparing your premium job management experience
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <ContentWrapper maxWidth="xl">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" />}
          sx={{ mb: 3, animation: `${fadeInUp} 0.5s ease-out` }}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ cursor: 'pointer' }}>
            <Home sx={{ fontSize: 20 }} />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Home
            </Typography>
          </Stack>
          <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS.primary.main }}>
            Active Jobs
          </Typography>
        </Breadcrumbs>

        {/* Header Section */}
        <Box sx={{ mb: 5, animation: `${fadeInUp} 0.6s ease-out` }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'center' }}
            spacing={3}
          >
            <Stack direction="row" spacing={3} alignItems="center">
              <IconWrapper gradient={GRADIENTS.primary}>
                <Work sx={{ fontSize: 36, color: '#ffffff' }} className="job-card-icon" />
              </IconWrapper>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    mb: 1,
                    background: GRADIENTS.primary,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Active Jobs
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                  Manage and track all your active job postings
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2}>
              <Tooltip title="Refresh jobs">
                <IconButton
                  onClick={loadJobs}
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: RADIUS.lg,
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${alpha('#ffffff', 0.4)}`,
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.9)',
                      transform: 'rotate(180deg)',
                      transition: 'all 0.6s ease',
                    },
                  }}
                >
                  <Refresh />
                </IconButton>
              </Tooltip>
              <ActionButton startIcon={<Add />} onClick={() => navigate('/employer-dashboard/post-new-jobs')}>
                Post New Job
              </ActionButton>
            </Stack>
          </Stack>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4} lg={2}>
            <StatCard gradient={GRADIENTS.primary} sx={{ animationDelay: '0s' }}>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Work sx={{ fontSize: 24, opacity: 0.9 }} />
                  <Typography variant="caption" sx={{ opacity: 0.95, fontWeight: 700, fontSize: '0.8rem' }}>
                    TOTAL JOBS
                  </Typography>
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 900, animation: `${countUp} 0.8s ease-out` }}>
                  {statistics.total}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <TrendingUp sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    All postings
                  </Typography>
                </Stack>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={2}>
            <StatCard gradient={GRADIENTS.success} sx={{ animationDelay: '0.1s' }}>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckCircle sx={{ fontSize: 24, opacity: 0.9 }} />
                  <Typography variant="caption" sx={{ opacity: 0.95, fontWeight: 700, fontSize: '0.8rem' }}>
                    ACTIVE
                  </Typography>
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 900, animation: `${countUp} 0.8s ease-out` }}>
                  {statistics.active}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <AutoAwesome sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Live now
                  </Typography>
                </Stack>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={2}>
            <StatCard gradient={GRADIENTS.warning} sx={{ animationDelay: '0.2s' }}>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Pause sx={{ fontSize: 24, opacity: 0.9 }} />
                  <Typography variant="caption" sx={{ opacity: 0.95, fontWeight: 700, fontSize: '0.8rem' }}>
                    PAUSED
                  </Typography>
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 900, animation: `${countUp} 0.8s ease-out` }}>
                  {statistics.paused}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <AccessTime sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    On hold
                  </Typography>
                </Stack>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={2}>
            <StatCard gradient={GRADIENTS.info} sx={{ animationDelay: '0.3s' }}>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <People sx={{ fontSize: 24, opacity: 0.9 }} />
                  <Typography variant="caption" sx={{ opacity: 0.95, fontWeight: 700, fontSize: '0.8rem' }}>
                    APPLICATIONS
                  </Typography>
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 900, animation: `${countUp} 0.8s ease-out` }}>
                  {statistics.applications}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <TrendingUp sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Total received
                  </Typography>
                </Stack>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={2}>
            <StatCard gradient={GRADIENTS.purple} sx={{ animationDelay: '0.4s' }}>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Visibility sx={{ fontSize: 24, opacity: 0.9 }} />
                  <Typography variant="caption" sx={{ opacity: 0.95, fontWeight: 700, fontSize: '0.8rem' }}>
                    AVG. VIEWS
                  </Typography>
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 900, animation: `${countUp} 0.8s ease-out` }}>
                  {statistics.avgViews}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <Timeline sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Per job
                  </Typography>
                </Stack>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={4} lg={2}>
            <StatCard gradient={GRADIENTS.pink} sx={{ animationDelay: '0.5s' }}>
              <Stack spacing={1.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Speed sx={{ fontSize: 24, opacity: 0.9 }} />
                  <Typography variant="caption" sx={{ opacity: 0.95, fontWeight: 700, fontSize: '0.8rem' }}>
                    CONV. RATE
                  </Typography>
                </Stack>
                <Typography variant="h3" sx={{ fontWeight: 900, animation: `${countUp} 0.8s ease-out` }}>
                  {statistics.conversionRate}%
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <Celebration sx={{ fontSize: 16 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Success rate
                  </Typography>
                </Stack>
              </Stack>
            </StatCard>
          </Grid>
        </Grid>

        {/* Performance Alert */}
        <InfoAlert
          icon={<Campaign sx={{ fontSize: 32 }} />}
          severity="info"
          sx={{ animation: `${fadeInUp} 0.7s ease-out 0.6s backwards` }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.5 }}>
                🚀 Excellent Performance!
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Your conversion rate of {statistics.conversionRate}% is above industry average. Keep up the great work!
              </Typography>
            </Box>
            <Chip
              label="View Analytics"
              sx={{
                height: 36,
                fontWeight: 800,
                background: GRADIENTS.info,
                color: '#ffffff',
                '&:hover': {
                  background: GRADIENTS.info,
                  transform: 'scale(1.05)',
                },
              }}
              onClick={() => navigate('/employer-dashboard/analytics')}
            />
          </Stack>
        </InfoAlert>

        {/* Tabs */}
        <TabsContainer sx={{ animationDelay: '0.7s' }}>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => setTabValue(newValue)}
            sx={{ minHeight: 56 }}
          >
            <Tab
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography sx={{ fontWeight: 700 }}>All Jobs</Typography>
                  <Chip
                    label={jobs.length}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      bgcolor: tabValue === 0 ? alpha(COLORS.primary.main, 0.15) : alpha(COLORS.gray[500], 0.1),
                    }}
                  />
                </Stack>
              }
            />
            <Tab
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <Star sx={{ fontSize: 20, color: COLORS.warning.main }} />
                  <Typography sx={{ fontWeight: 700 }}>Featured</Typography>
                  <Chip
                    label={jobs.filter((j) => j.featured).length}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      bgcolor: tabValue === 1 ? alpha(COLORS.warning.main, 0.15) : alpha(COLORS.gray[500], 0.1),
                    }}
                  />
                </Stack>
              }
            />
            <Tab
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <Bolt sx={{ fontSize: 20, color: COLORS.error.main }} />
                  <Typography sx={{ fontWeight: 700 }}>Urgent</Typography>
                  <Chip
                    label={jobs.filter((j) => j.urgent).length}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      bgcolor: tabValue === 2 ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.gray[500], 0.1),
                    }}
                  />
                </Stack>
              }
            />
          </Tabs>
        </TabsContainer>

        {/* Search, Filter, and View Controls */}
        <GlassCard sx={{ p: 3, mb: 3, animationDelay: '0.8s' }}>
          <Grid container spacing={2} alignItems="center">
            {/* Search */}
            <Grid item xs={12} md={4}>
              <SearchBar
                fullWidth
                placeholder="Search jobs, skills, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: COLORS.gray[500] }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <Close sx={{ fontSize: 20 }} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Sort */}
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  displayEmpty
                  sx={{
                    borderRadius: RADIUS.lg,
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(20px)',
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: `1px solid ${alpha('#ffffff', 0.4)}`,
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: alpha(COLORS.primary.main, 0.3),
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: COLORS.primary.main,
                    },
                  }}
                  startAdornment={
                    <InputAdornment position="start">
                      <Sort sx={{ color: COLORS.gray[500], ml: 1 }} />
                    </InputAdornment>
                  }
                >
                  <MenuItem value="recent">Most Recent</MenuItem>
                  <MenuItem value="oldest">Oldest First</MenuItem>
                  <MenuItem value="applications">Most Applications</MenuItem>
                  <MenuItem value="views">Most Views</MenuItem>
                  <MenuItem value="title">Title (A-Z)</MenuItem>
                  <MenuItem value="salary">Highest Salary</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            {/* View Mode Toggle */}
            <Grid item xs={12} sm={6} md={2}>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, newMode) => newMode && setViewMode(newMode)}
                fullWidth
                sx={{
                  borderRadius: RADIUS.lg,
                  background: 'rgba(255, 255, 255, 0.7)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${alpha('#ffffff', 0.4)}`,
                  '& .MuiToggleButton-root': {
                    border: 'none',
                    borderRadius: `${RADIUS.lg} !important`,
                    '&.Mui-selected': {
                      background: GRADIENTS.primary,
                      color: '#ffffff',
                      '&:hover': {
                        background: GRADIENTS.primary,
                      },
                    },
                  },
                }}
              >
                <ToggleButton value="grid">
                  <Tooltip title="Grid View">
                    <ViewModule />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="list">
                  <Tooltip title="List View">
                    <ViewList />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="table">
                  <Tooltip title="Table View">
                    <ViewComfy />
                  </Tooltip>
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>

            {/* Filter and Bulk Actions */}
            <Grid item xs={12} md={3}>
              <Stack direction="row" spacing={1.5}>
                <Button
                  variant="outlined"
                  startIcon={<FilterAlt />}
                  onClick={() => setFilterDrawerOpen(true)}
                  fullWidth
                  sx={{
                    borderRadius: RADIUS.lg,
                    fontWeight: 700,
                    borderColor: alpha(COLORS.primary.main, 0.3),
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(20px)',
                    '&:hover': {
                      borderColor: COLORS.primary.main,
                      background: alpha(COLORS.primary.main, 0.08),
                    },
                  }}
                  endAdornment={
                    activeFiltersCount > 0 && (
                      <Chip
                        label={activeFiltersCount}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          ml: 1,
                          background: GRADIENTS.primary,
                          color: '#ffffff',
                        }}
                      />
                    )
                  }
                >
                  Filters
                </Button>

                {selectedJobs.length > 0 && (
                  <Button
                    variant="contained"
                    onClick={(e) => setBulkActionAnchor(e.currentTarget)}
                    sx={{
                      borderRadius: RADIUS.lg,
                      fontWeight: 800,
                      background: GRADIENTS.info,
                      minWidth: 100,
                      '&:hover': {
                        background: GRADIENTS.info,
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    Bulk ({selectedJobs.length})
                  </Button>
                )}
              </Stack>
            </Grid>
          </Grid>

          {/* Active Filters Display */}
          {activeFiltersCount > 0 && (
            <Collapse in={activeFiltersCount > 0}>
              <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${alpha(COLORS.gray[300], 0.5)}` }}>
                <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
                  <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS.gray[600] }}>
                    Active Filters:
                  </Typography>
                  {filters.status.map((status) => (
                    <Chip
                      key={status}
                      label={status.toUpperCase()}
                      size="small"
                      onDelete={() =>
                        handleFilterChange(
                          'status',
                          filters.status.filter((s) => s !== status)
                        )
                      }
                      sx={{
                        fontWeight: 700,
                        bgcolor: alpha(COLORS.primary.main, 0.12),
                        color: COLORS.primary.dark,
                      }}
                    />
                  ))}
                  {filters.department.map((dept) => (
                    <Chip
                      key={dept}
                      label={dept}
                      size="small"
                      onDelete={() =>
                        handleFilterChange(
                          'department',
                          filters.department.filter((d) => d !== dept)
                        )
                      }
                      sx={{
                        fontWeight: 700,
                        bgcolor: alpha(COLORS.success.main, 0.12),
                        color: COLORS.success.dark,
                      }}
                    />
                  ))}
                  {filters.location.map((loc) => (
                    <Chip
                      key={loc}
                      label={loc}
                      size="small"
                      onDelete={() =>
                        handleFilterChange(
                          'location',
                          filters.location.filter((l) => l !== loc)
                        )
                      }
                      sx={{
                        fontWeight: 700,
                        bgcolor: alpha(COLORS.info.main, 0.12),
                        color: COLORS.info.dark,
                      }}
                    />
                  ))}
                  {filters.featured && (
                    <Chip
                      icon={<Star sx={{ fontSize: 16 }} />}
                      label="Featured"
                      size="small"
                      onDelete={() => handleFilterChange('featured', false)}
                      sx={{
                        fontWeight: 700,
                        bgcolor: alpha(COLORS.warning.main, 0.12),
                        color: COLORS.warning.dark,
                      }}
                    />
                  )}
                  {filters.urgent && (
                    <Chip
                      icon={<Bolt sx={{ fontSize: 16 }} />}
                      label="Urgent"
                      size="small"
                      onDelete={() => handleFilterChange('urgent', false)}
                      sx={{
                        fontWeight: 700,
                        bgcolor: alpha(COLORS.error.main, 0.12),
                        color: COLORS.error.dark,
                      }}
                    />
                  )}
                  {filters.remote && (
                    <Chip
                      label="Remote"
                      size="small"
                      onDelete={() => handleFilterChange('remote', false)}
                      sx={{
                        fontWeight: 700,
                        bgcolor: alpha(COLORS.purple.main, 0.12),
                        color: COLORS.purple.dark,
                      }}
                    />
                  )}
                  <Button
                    size="small"
                    onClick={clearFilters}
                    sx={{
                      fontWeight: 700,
                      color: COLORS.error.main,
                      '&:hover': {
                        bgcolor: alpha(COLORS.error.main, 0.08),
                      },
                    }}
                  >
                    Clear All
                  </Button>
                </Stack>
              </Box>
            </Collapse>
          )}
        </GlassCard>

        {/* Results Count */}
        <Box sx={{ mb: 3, animation: `${fadeInUp} 0.9s ease-out` }}>
          <Typography variant="body1" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
            Showing <span style={{ color: COLORS.primary.main }}>{paginatedJobs.length}</span> of{' '}
            <span style={{ color: COLORS.primary.main }}>{filteredJobs.length}</span> jobs
            {selectedJobs.length > 0 && (
              <Chip
                label={`${selectedJobs.length} selected`}
                size="small"
                sx={{
                  ml: 2,
                  fontWeight: 800,
                  background: GRADIENTS.success,
                  color: '#ffffff',
                }}
              />
            )}
          </Typography>
        </Box>

        {/* TO BE CONTINUED IN PART 2... */}
        {/* Grid View, List View, Table View, Dialogs, Menus will be added in the next part */}
       

        {/* JOB LISTINGS - GRID VIEW */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {paginatedJobs.length === 0 ? (
              <Grid item xs={12}>
                <GlassCard
                  sx={{
                    p: 8,
                    textAlign: 'center',
                    border: `2px dashed ${alpha(COLORS.gray[300], 0.6)}`,
                  }}
                >
                  <Work sx={{ fontSize: 80, color: COLORS.gray[400], mb: 3 }} />
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: COLORS.gray[700] }}>
                    No Jobs Found
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: COLORS.gray[500], mb: 4 }}>
                    Try adjusting your filters or search query
                  </Typography>
                  <ActionButton startIcon={<Add />} onClick={() => navigate('/employer-dashboard/post-new-jobs')}>
                    Post Your First Job
                  </ActionButton>
                </GlassCard>
              </Grid>
            ) : (
              paginatedJobs.map((job, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={job.id}>
                  <JobCard
                    featured={job.featured}
                    urgent={job.urgent}
                    sx={{
                      animation: `${fadeInScale} 0.5s ease-out`,
                      animationDelay: `${0.05 * index}s`,
                      animationFillMode: 'backwards',
                    }}
                  >
                    {/* Featured/Urgent Badges */}
                    {job.featured && (
                      <PulseBadge
                        icon={<Star sx={{ fontSize: 14 }} />}
                        label="FEATURED"
                        color="warning"
                      />
                    )}
                    {job.urgent && !job.featured && (
                      <PulseBadge
                        icon={<Bolt sx={{ fontSize: 14 }} />}
                        label="URGENT"
                        color="error"
                        sx={{ top: -12, left: 16, right: 'auto' }}
                      />
                    )}

                    <CardContent sx={{ pb: 2 }}>
                      {/* Header with Checkbox and Actions */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        sx={{ mb: 2.5 }}
                      >
                        <Checkbox
                          checked={selectedJobs.includes(job.id)}
                          onChange={() => handleSelectJob(job.id)}
                          size="small"
                          sx={{
                            '&.Mui-checked': {
                              color: COLORS.primary.main,
                            },
                          }}
                        />
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, job)}
                          sx={{
                            '&:hover': {
                              background: alpha(COLORS.primary.main, 0.08),
                              transform: 'rotate(90deg)',
                              transition: 'all 0.3s ease',
                            },
                          }}
                        >
                          <MoreVert />
                        </IconButton>
                      </Stack>

                      {/* Company Avatar */}
                      <Box sx={{ mb: 2.5, display: 'flex', justifyContent: 'center' }}>
                        <Avatar
                          sx={{
                            width: 72,
                            height: 72,
                            background: GRADIENTS.primary,
                            fontSize: '1.75rem',
                            fontWeight: 900,
                            boxShadow: SHADOWS.md,
                            transition: 'all 0.3s ease',
                          }}
                          className="job-card-icon"
                        >
                          {job.logo}
                        </Avatar>
                      </Box>

                      {/* Job Title */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 800,
                          mb: 1,
                          textAlign: 'center',
                          minHeight: 56,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          color: COLORS.gray[800],
                          '&:hover': {
                            color: COLORS.primary.main,
                          },
                        }}
                        onClick={() => handleViewDetails(job)}
                      >
                        {job.title}
                      </Typography>

                      {/* Company Name */}
                      <Typography
                        variant="body2"
                        sx={{
                          textAlign: 'center',
                          mb: 2.5,
                          fontWeight: 700,
                          color: COLORS.gray[600],
                        }}
                      >
                        {job.company}
                      </Typography>

                      {/* Job Details */}
                      <Stack spacing={1.5} sx={{ mb: 2.5 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <LocationOn sx={{ fontSize: 18, color: COLORS.primary.main }} />
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              color: COLORS.gray[700],
                              flex: 1,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {job.location}
                          </Typography>
                          {job.remote && (
                            <Chip
                              label="Remote"
                              size="small"
                              sx={{
                                height: 20,
                                fontSize: '0.7rem',
                                fontWeight: 800,
                                bgcolor: alpha(COLORS.success.main, 0.12),
                                color: COLORS.success.dark,
                              }}
                            />
                          )}
                        </Stack>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <AttachMoney sx={{ fontSize: 18, color: COLORS.success.main }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
                            ${(job.salary.min / 1000).toFixed(0)}k - ${(job.salary.max / 1000).toFixed(0)}k
                          </Typography>
                        </Stack>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <AccessTime sx={{ fontSize: 18, color: COLORS.warning.main }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[700] }}>
                            {job.type} • {job.experience}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Stats */}
                      <Stack
                        direction="row"
                        spacing={2}
                        sx={{
                          p: 2,
                          borderRadius: RADIUS.lg,
                          bgcolor: alpha(COLORS.gray[100], 0.5),
                          mb: 2.5,
                        }}
                      >
                        <Stack 
                          direction="row" 
                          spacing={0.5} 
                          alignItems="center" 
                          sx={{ 
                            flex: 1, 
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'scale(1.05)',
                              color: COLORS.info.main,
                            }
                          }}
                          onClick={() => handleViewDetails(job)}
                        >
                          <People sx={{ fontSize: 18, color: COLORS.info.main }} />
                          <Typography variant="body2" sx={{ fontWeight: 800 }}>
                            {job.applications}
                          </Typography>
                        </Stack>
                        <Divider orientation="vertical" flexItem />
                        <Stack 
                          direction="row" 
                          spacing={0.5} 
                          alignItems="center" 
                          sx={{ 
                            flex: 1,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'scale(1.05)',
                              color: COLORS.purple.main,
                            }
                          }}
                          onClick={() => handleViewDetails(job)}
                        >
                          <Visibility sx={{ fontSize: 18, color: COLORS.purple.main }} />
                          <Typography variant="body2" sx={{ fontWeight: 800 }}>
                            {job.views}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Status and Department */}
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <StatusBadge
                          label={job.status.toUpperCase()}
                          size="small"
                          status={job.status}
                          icon={<FiberManualRecord sx={{ fontSize: 10 }} />}
                        />
                        <Chip
                          label={job.department}
                          size="small"
                          sx={{
                            fontWeight: 800,
                            bgcolor: alpha(COLORS.info.main, 0.12),
                            color: COLORS.info.dark,
                          }}
                        />
                      </Stack>
                    </CardContent>

                    <CardActions sx={{ px: 2, pb: 2 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={() => handleViewDetails(job)}
                        sx={{
                          borderRadius: RADIUS.lg,
                          fontWeight: 800,
                          background: GRADIENTS.primary,
                          '&:hover': {
                            background: GRADIENTS.primary,
                            transform: 'translateY(-2px)',
                            boxShadow: SHADOWS.lg,
                          },
                        }}
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </JobCard>
                </Grid>
              ))
            )}
          </Grid>
        )}

        {/* JOB LISTINGS - LIST VIEW */}
        {viewMode === 'list' && (
          <Stack spacing={2.5}>
            {paginatedJobs.length === 0 ? (
              <GlassCard
                sx={{
                  p: 8,
                  textAlign: 'center',
                  border: `2px dashed ${alpha(COLORS.gray[300], 0.6)}`,
                }}
              >
                <Work sx={{ fontSize: 80, color: COLORS.gray[400], mb: 3 }} />
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: COLORS.gray[700] }}>
                  No Jobs Found
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: COLORS.gray[500], mb: 4 }}>
                  Try adjusting your filters or search query
                </Typography>
                <ActionButton startIcon={<Add />} onClick={() => navigate('/employer-dashboard/post-new-jobs')}>
                  Post Your First Job
                </ActionButton>
              </GlassCard>
            ) : (
              paginatedJobs.map((job, index) => (
                <ListViewCard
                  key={job.id}
                  sx={{
                    animationDelay: `${0.05 * index}s`,
                    animationFillMode: 'backwards',
                  }}
                >
                  <Grid container spacing={3} alignItems="center">
                    {/* Checkbox */}
                    <Grid item xs="auto">
                      <Checkbox
                        checked={selectedJobs.includes(job.id)}
                        onChange={() => handleSelectJob(job.id)}
                        sx={{
                          '&.Mui-checked': {
                            color: COLORS.primary.main,
                          },
                        }}
                      />
                    </Grid>

                    {/* Avatar */}
                    <Grid item xs="auto">
                      <Avatar
                        sx={{
                          width: 64,
                          height: 64,
                          background: GRADIENTS.primary,
                          fontSize: '1.5rem',
                          fontWeight: 900,
                          boxShadow: SHADOWS.md,
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {job.logo}
                      </Avatar>
                    </Grid>

                    {/* Job Info */}
                    <Grid item xs>
                      <Stack spacing={1.5}>
                        <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              cursor: 'pointer',
                              color: COLORS.gray[800],
                              '&:hover': {
                                color: COLORS.primary.main,
                              },
                            }}
                            onClick={() => handleViewDetails(job)}
                          >
                            {job.title}
                          </Typography>
                          {job.featured && (
                            <Chip
                              icon={<Star sx={{ fontSize: 16 }} />}
                              label="FEATURED"
                              size="small"
                              sx={{
                                height: 24,
                                fontWeight: 800,
                                background: GRADIENTS.warning,
                                color: '#ffffff',
                                animation: `${pulse} 2s ease-in-out infinite`,
                              }}
                            />
                          )}
                          {job.urgent && (
                            <Chip
                              icon={<Bolt sx={{ fontSize: 16 }} />}
                              label="URGENT"
                              size="small"
                              sx={{
                                height: 24,
                                fontWeight: 800,
                                background: GRADIENTS.error,
                                color: '#ffffff',
                                animation: `${pulse} 2s ease-in-out infinite`,
                              }}
                            />
                          )}
                        </Stack>

                        <Stack direction="row" spacing={2.5} flexWrap="wrap">
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <BusinessCenter sx={{ fontSize: 16, color: COLORS.gray[500] }} />
                            <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
                              {job.company}
                            </Typography>
                          </Stack>

                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <LocationOn sx={{ fontSize: 16, color: COLORS.gray[500] }} />
                            <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[700] }}>
                              {job.location}
                            </Typography>
                          </Stack>

                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <AttachMoney sx={{ fontSize: 16, color: COLORS.gray[500] }} />
                            <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
                              ${(job.salary.min / 1000).toFixed(0)}k - ${(job.salary.max / 1000).toFixed(0)}k
                            </Typography>
                          </Stack>

                          <Chip
                            label={job.type}
                            size="small"
                            sx={{
                              fontWeight: 800,
                              bgcolor: alpha(COLORS.primary.main, 0.12),
                              color: COLORS.primary.dark,
                            }}
                          />
                          <Chip
                            label={job.department}
                            size="small"
                            sx={{
                              fontWeight: 800,
                              bgcolor: alpha(COLORS.info.main, 0.12),
                              color: COLORS.info.dark,
                            }}
                          />
                          {job.remote && (
                            <Chip
                              label="Remote"
                              size="small"
                              sx={{
                                fontWeight: 800,
                                bgcolor: alpha(COLORS.success.main, 0.12),
                                color: COLORS.success.dark,
                              }}
                            />
                          )}
                        </Stack>

                        <Stack direction="row" spacing={3}>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <People sx={{ fontSize: 16, color: COLORS.info.main }} />
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>
                              {job.applications} applications
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Visibility sx={{ fontSize: 16, color: COLORS.purple.main }} />
                            <Typography variant="body2" sx={{ fontWeight: 800 }}>
                              {job.views} views
                            </Typography>
                          </Stack>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[500] }}>
                            Posted {Math.floor((new Date() - job.postedDate) / (1000 * 60 * 60 * 24))}d ago
                          </Typography>
                        </Stack>
                      </Stack>
                    </Grid>

                    {/* Status */}
                    <Grid item xs="auto">
                      <StatusBadge
                        label={job.status.toUpperCase()}
                        status={job.status}
                        icon={<FiberManualRecord sx={{ fontSize: 10 }} />}
                      />
                    </Grid>

                    {/* Actions */}
                    <Grid item xs="auto">
                      <Stack direction="row" spacing={1}>
                        <Tooltip title="View Details">
                          <IconButton
                            onClick={() => handleViewDetails(job)}
                            sx={{
                              color: COLORS.primary.main,
                              '&:hover': {
                                background: alpha(COLORS.primary.main, 0.08),
                                transform: 'scale(1.1)',
                              },
                            }}
                          >
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Job">
                          <IconButton
                            onClick={() => navigate(`/employer-dashboard/jobs/${job.id}/edit`)}
                            sx={{
                              color: COLORS.info.main,
                              '&:hover': {
                                background: alpha(COLORS.info.main, 0.08),
                                transform: 'scale(1.1)',
                              },
                            }}
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <IconButton
                          onClick={(e) => handleMenuOpen(e, job)}
                          sx={{
                            '&:hover': {
                              background: alpha(COLORS.gray[500], 0.08),
                              transform: 'rotate(90deg)',
                            },
                          }}
                        >
                          <MoreVert />
                        </IconButton>
                      </Stack>
                    </Grid>
                  </Grid>
                </ListViewCard>
              ))
            )}
          </Stack>
        )}

        {/* JOB LISTINGS - TABLE VIEW */}
        {viewMode === 'table' && (
          <GlassCard sx={{ overflow: 'hidden' }}>
            {paginatedJobs.length === 0 ? (
              <Box sx={{ p: 8, textAlign: 'center' }}>
                <Work sx={{ fontSize: 80, color: COLORS.gray[400], mb: 3 }} />
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: COLORS.gray[700] }}>
                  No Jobs Found
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: COLORS.gray[500], mb: 4 }}>
                  Try adjusting your filters or search query
                </Typography>
                <ActionButton startIcon={<Add />} onClick={() => navigate('/employer-dashboard/post-new-jobs')}>
                  Post Your First Job
                </ActionButton>
              </Box>
            ) : (
              <>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow
                        sx={{
                          background: alpha(COLORS.primary.main, 0.08),
                          '& .MuiTableCell-head': {
                            fontWeight: 800,
                            color: COLORS.gray[800],
                            borderBottom: `2px solid ${alpha(COLORS.primary.main, 0.2)}`,
                          },
                        }}
                      >
                        <TableCell padding="checkbox">
                          <Checkbox
                            checked={
                              selectedJobs.length === filteredJobs.length && filteredJobs.length > 0
                            }
                            indeterminate={
                              selectedJobs.length > 0 && selectedJobs.length < filteredJobs.length
                            }
                            onChange={handleSelectAll}
                            sx={{
                              '&.Mui-checked': {
                                color: COLORS.primary.main,
                              },
                            }}
                          />
                        </TableCell>
                        <TableCell>Job Title</TableCell>
                        <TableCell>Company</TableCell>
                        <TableCell>Location</TableCell>
                        <TableCell>Department</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Applications</TableCell>
                        <TableCell>Views</TableCell>
                        <TableCell>Posted</TableCell>
                        <TableCell align="center">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {paginatedJobs.map((job) => (
                        <TableRow
                          key={job.id}
                          hover
                          selected={selectedJobs.includes(job.id)}
                          sx={{
                            '&:hover': {
                              bgcolor: alpha(COLORS.primary.main, 0.04),
                            },
                            '&.Mui-selected': {
                              bgcolor: alpha(COLORS.primary.main, 0.08),
                              '&:hover': {
                                bgcolor: alpha(COLORS.primary.main, 0.12),
                              },
                            },
                          }}
                        >
                          <TableCell padding="checkbox">
                            <Checkbox
                              checked={selectedJobs.includes(job.id)}
                              onChange={() => handleSelectJob(job.id)}
                              sx={{
                                '&.Mui-checked': {
                                  color: COLORS.primary.main,
                                },
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 800,
                                  cursor: 'pointer',
                                  '&:hover': {
                                    color: COLORS.primary.main,
                                  },
                                }}
                                onClick={() => handleViewDetails(job)}
                              >
                                {job.title}
                              </Typography>
                              {job.featured && (
                                <Tooltip title="Featured Job">
                                  <Star sx={{ fontSize: 16, color: COLORS.warning.main }} />
                                </Tooltip>
                              )}
                              {job.urgent && (
                                <Tooltip title="Urgent Hiring">
                                  <Bolt sx={{ fontSize: 16, color: COLORS.error.main }} />
                                </Tooltip>
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              {job.company}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={0.5}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.location}
                              </Typography>
                              {job.remote && (
                                <Chip
                                  label="Remote"
                                  size="small"
                                  sx={{
                                    height: 18,
                                    fontSize: '0.65rem',
                                    fontWeight: 800,
                                    bgcolor: alpha(COLORS.success.main, 0.12),
                                    color: COLORS.success.dark,
                                  }}
                                />
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={job.department}
                              size="small"
                              sx={{
                                fontWeight: 800,
                                bgcolor: alpha(COLORS.info.main, 0.12),
                                color: COLORS.info.dark,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              {job.type}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <StatusBadge
                              label={job.status.toUpperCase()}
                              size="small"
                              status={job.status}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <People sx={{ fontSize: 16, color: COLORS.info.main }} />
                              <Typography variant="body2" sx={{ fontWeight: 800 }}>
                                {job.applications}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Visibility sx={{ fontSize: 16, color: COLORS.purple.main }} />
                              <Typography variant="body2" sx={{ fontWeight: 800 }}>
                                {job.views}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                              {Math.floor((new Date() - job.postedDate) / (1000 * 60 * 60 * 24))}d ago
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Stack direction="row" justifyContent="center">
                              <Tooltip title="View Details">
                                <IconButton size="small" onClick={() => handleViewDetails(job)}>
                                  <Visibility fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <IconButton size="small" onClick={(e) => handleMenuOpen(e, job)}>
                                <MoreVert fontSize="small" />
                              </IconButton>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <TablePagination
                  component="div"
                  count={filteredJobs.length}
                  page={page}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  rowsPerPageOptions={[12, 24, 48, 96]}
                  sx={{
                    borderTop: `1px solid ${alpha(COLORS.gray[300], 0.3)}`,
                    '& .MuiTablePagination-toolbar': {
                      fontWeight: 700,
                    },
                  }}
                />
              </>
            )}
          </GlassCard>
        )}

      </ContentWrapper>

      {/* FILTER DRAWER */}
      <FilterDrawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
        <Stack spacing={3}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" sx={{ fontWeight: 900 }}>
              Filters
            </Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)} size="small">
              <Close />
            </IconButton>
          </Stack>

          <Divider />

          {/* Status Filter */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[700] }}>
              Status
            </Typography>
            <FormGroup>
              {['active', 'paused', 'closed', 'draft', 'expired'].map((status) => (
                <FormControlLabel
                  key={status}
                  control={
                    <Checkbox
                      checked={filters.status.includes(status)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('status', [...filters.status, status]);
                        } else {
                          handleFilterChange(
                            'status',
                            filters.status.filter((s) => s !== status)
                          );
                        }
                      }}
                      sx={{
                        '&.Mui-checked': {
                          color: COLORS.primary.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Typography>
                  }
                />
              ))}
            </FormGroup>
          </Box>

          <Divider />

          {/* Department Filter */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[700] }}>
              Department
            </Typography>
            <FormGroup>
              {uniqueDepartments.map((dept) => (
                <FormControlLabel
                  key={dept}
                  control={
                    <Checkbox
                      checked={filters.department.includes(dept)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('department', [...filters.department, dept]);
                        } else {
                          handleFilterChange(
                            'department',
                            filters.department.filter((d) => d !== dept)
                          );
                        }
                      }}
                      sx={{
                        '&.Mui-checked': {
                          color: COLORS.primary.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>{dept}</Typography>
                  }
                />
              ))}
            </FormGroup>
          </Box>

          <Divider />

          {/* Job Type Filter */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[700] }}>
              Job Type
            </Typography>
            <FormGroup>
              {uniqueTypes.map((type) => (
                <FormControlLabel
                  key={type}
                  control={
                    <Checkbox
                      checked={filters.jobType.includes(type)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('jobType', [...filters.jobType, type]);
                        } else {
                          handleFilterChange(
                            'jobType',
                            filters.jobType.filter((t) => t !== type)
                          );
                        }
                      }}
                      sx={{
                        '&.Mui-checked': {
                          color: COLORS.primary.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>{type}</Typography>
                  }
                />
              ))}
            </FormGroup>
          </Box>

          <Divider />

          {/* Experience Filter */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[700] }}>
              Experience Level
            </Typography>
            <FormGroup>
              {uniqueExperience.map((exp) => (
                <FormControlLabel
                  key={exp}
                  control={
                    <Checkbox
                      checked={filters.experience.includes(exp)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleFilterChange('experience', [...filters.experience, exp]);
                        } else {
                          handleFilterChange(
                            'experience',
                            filters.experience.filter((e) => e !== exp)
                          );
                        }
                      }}
                      sx={{
                        '&.Mui-checked': {
                          color: COLORS.primary.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>{exp}</Typography>
                  }
                />
              ))}
            </FormGroup>
          </Box>

          <Divider />

          {/* Salary Range */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 800, color: COLORS.gray[700] }}>
              Salary Range
            </Typography>
            <Slider
              value={filters.salaryRange}
              onChange={(e, newValue) => handleFilterChange('salaryRange', newValue)}
              valueLabelDisplay="auto"
              valueLabelFormat={(value) => `$${(value / 1000).toFixed(0)}k`}
              min={0}
              max={200000}
              step={10000}
              sx={{
                color: COLORS.primary.main,
                '& .MuiSlider-thumb': {
                  '&:hover, &.Mui-focusVisible': {
                    boxShadow: `0 0 0 8px ${alpha(COLORS.primary.main, 0.16)}`,
                  },
                },
              }}
            />
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                ${(filters.salaryRange[0] / 1000).toFixed(0)}k
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                ${(filters.salaryRange[1] / 1000).toFixed(0)}k
              </Typography>
            </Stack>
          </Box>

          <Divider />

          {/* Quick Filters */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[700] }}>
              Quick Filters
            </Typography>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={filters.featured}
                    onChange={(e) => handleFilterChange('featured', e.target.checked)}
                    sx={{
                      '&.Mui-checked': {
                        color: COLORS.warning.main,
                      },
                    }}
                  />
                }
                label={
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <Star sx={{ fontSize: 18, color: COLORS.warning.main }} />
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      Featured Jobs
                    </Typography>
                  </Stack>
                }
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={filters.urgent}
                    onChange={(e) => handleFilterChange('urgent', e.target.checked)}
                    sx={{
                      '&.Mui-checked': {
                        color: COLORS.error.main,
                      },
                    }}
                  />
                }
                label={
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <Bolt sx={{ fontSize: 18, color: COLORS.error.main }} />
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      Urgent Hiring
                    </Typography>
                  </Stack>
                }
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={filters.remote}
                    onChange={(e) => handleFilterChange('remote', e.target.checked)}
                    sx={{
                      '&.Mui-checked': {
                        color: COLORS.success.main,
                      },
                    }}
                  />
                }
                label={
                  <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                    Remote Only
                  </Typography>
                }
              />
            </FormGroup>
          </Box>

          <Divider />

          {/* Posted Date */}
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[700] }}>
              Posted Date
            </Typography>
            <RadioGroup
              value={filters.postedDate}
              onChange={(e) => handleFilterChange('postedDate', e.target.value)}
            >
              {[
                { value: 'all', label: 'Any Time' },
                { value: 'today', label: 'Today' },
                { value: 'week', label: 'Last Week' },
                { value: 'month', label: 'Last Month' },
                { value: '3months', label: 'Last 3 Months' },
              ].map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={
                    <Radio
                      sx={{
                        '&.Mui-checked': {
                          color: COLORS.primary.main,
                        },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      {option.label}
                    </Typography>
                  }
                />
              ))}
            </RadioGroup>
          </Box>

          <Divider />

          {/* Action Buttons */}
          <Stack spacing={2}>
            <ActionButton fullWidth onClick={() => setFilterDrawerOpen(false)}>
              Apply Filters
            </ActionButton>
            <Button
              variant="outlined"
              fullWidth
              onClick={clearFilters}
              sx={{
                borderRadius: RADIUS.lg,
                fontWeight: 800,
                borderColor: alpha(COLORS.error.main, 0.3),
                color: COLORS.error.main,
                '&:hover': {
                  borderColor: COLORS.error.main,
                  background: alpha(COLORS.error.main, 0.08),
                },
              }}
            >
              Clear All Filters
            </Button>
          </Stack>
        </Stack>
      </FilterDrawer>

      {/* JOB ACTIONS MENU */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            borderRadius: RADIUS.xl,
            minWidth: 220,
            boxShadow: SHADOWS.xl,
          },
        }}
      >
        <MenuItem onClick={() => handleViewDetails(selectedJob)}>
          <ListItemIcon>
            <Visibility fontSize="small" sx={{ color: COLORS.primary.main }} />
          </ListItemIcon>
          <ListItemText
            primary={<Typography sx={{ fontWeight: 700 }}>View Details</Typography>}
          />
        </MenuItem>
        <MenuItem onClick={() => navigate(`/employer-dashboard/jobs/${selectedJob?.id}/edit`)}>
          <ListItemIcon>
            <Edit fontSize="small" sx={{ color: COLORS.info.main }} />
          </ListItemIcon>
          <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Edit Job</Typography>} />
        </MenuItem>
        <MenuItem onClick={handleDuplicate}>
          <ListItemIcon>
            <ContentCopy fontSize="small" sx={{ color: COLORS.purple.main }} />
          </ListItemIcon>
          <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Duplicate</Typography>} />
        </MenuItem>
        <MenuItem onClick={() => {}}>
          <ListItemIcon>
            <Share fontSize="small" sx={{ color: COLORS.success.main }} />
          </ListItemIcon>
          <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Share</Typography>} />
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        {selectedJob?.status === 'active' ? (
          <MenuItem onClick={() => handleStatusChange('paused')}>
            <ListItemIcon>
              <Pause fontSize="small" sx={{ color: COLORS.warning.main }} />
            </ListItemIcon>
            <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Pause Job</Typography>} />
          </MenuItem>
        ) : (
          <MenuItem onClick={() => handleStatusChange('active')}>
            <ListItemIcon>
              <PlayArrow fontSize="small" sx={{ color: COLORS.success.main }} />
            </ListItemIcon>
            <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Activate Job</Typography>} />
          </MenuItem>
        )}
        <MenuItem onClick={() => handleStatusChange('closed')}>
          <ListItemIcon>
            <Archive fontSize="small" sx={{ color: COLORS.gray[600] }} />
          </ListItemIcon>
          <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Archive</Typography>} />
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={handleDelete} sx={{ color: COLORS.error.main }}>
          <ListItemIcon>
            <Delete fontSize="small" sx={{ color: COLORS.error.main }} />
          </ListItemIcon>
          <ListItemText primary={<Typography sx={{ fontWeight: 700 }}>Delete</Typography>} />
        </MenuItem>
      </Menu>

      {/* BULK ACTIONS MENU */}
      <Menu
        anchorEl={bulkActionAnchor}
        open={Boolean(bulkActionAnchor)}
        onClose={() => setBulkActionAnchor(null)}
        PaperProps={{
          sx: {
            borderRadius: RADIUS.xl,
            minWidth: 200,
            boxShadow: SHADOWS.xl,
          },
        }}
      >
        <MenuItem onClick={() => handleBulkAction('activate')}>
          <ListItemIcon>
            <PlayArrow fontSize="small" sx={{ color: COLORS.success.main }} />
          </ListItemIcon>
          <ListItemText
            primary={<Typography sx={{ fontWeight: 700 }}>Activate Selected</Typography>}
          />
        </MenuItem>
        <MenuItem onClick={() => handleBulkAction('pause')}>
          <ListItemIcon>
            <Pause fontSize="small" sx={{ color: COLORS.warning.main }} />
          </ListItemIcon>
          <ListItemText
            primary={<Typography sx={{ fontWeight: 700 }}>Pause Selected</Typography>}
          />
        </MenuItem>
        <MenuItem onClick={() => handleBulkAction('archive')}>
          <ListItemIcon>
            <Archive fontSize="small" sx={{ color: COLORS.gray[600] }} />
          </ListItemIcon>
          <ListItemText
            primary={<Typography sx={{ fontWeight: 700 }}>Archive Selected</Typography>}
          />
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={() => handleBulkAction('delete')} sx={{ color: COLORS.error.main }}>
          <ListItemIcon>
            <Delete fontSize="small" sx={{ color: COLORS.error.main }} />
          </ListItemIcon>
          <ListItemText
            primary={<Typography sx={{ fontWeight: 700 }}>Delete Selected</Typography>}
          />
        </MenuItem>
      </Menu>

      {/* JOB DETAILS DIALOG */}
      <Dialog
        open={jobDetailsDialog}
        onClose={() => setJobDetailsDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: RADIUS.xxl,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(40px)',
            boxShadow: SHADOWS.xxl,
          },
        }}
      >
        {selectedJob && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h4" sx={{ fontWeight: 900, color: COLORS.gray[800] }}>
                  {selectedJob.title}
                </Typography>
                <IconButton
                  onClick={() => setJobDetailsDialog(false)}
                  sx={{
                    '&:hover': {
                      background: alpha(COLORS.error.main, 0.08),
                      color: COLORS.error.main,
                    },
                  }}
                >
                  <Close />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: alpha(COLORS.gray[300], 0.3) }}>
              <Stack spacing={4}>
                {/* Company */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Company
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        fontSize: '1.25rem',
                        fontWeight: 900,
                        background: GRADIENTS.primary,
                        boxShadow: SHADOWS.md,
                      }}
                    >
                      {selectedJob.logo}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: COLORS.gray[800] }}>
                      {selectedJob.company}
                    </Typography>
                  </Stack>
                </Box>

                {/* Location */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Location
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <LocationOn sx={{ color: COLORS.primary.main }} />
                    <Typography variant="body1" sx={{ fontWeight: 700, color: COLORS.gray[800] }}>
                      {selectedJob.location}
                    </Typography>
                    {selectedJob.remote && (
                      <Chip
                        label="Remote"
                        size="small"
                        sx={{
                          fontWeight: 800,
                          bgcolor: alpha(COLORS.success.main, 0.12),
                          color: COLORS.success.dark,
                        }}
                      />
                    )}
                  </Stack>
                </Box>

                {/* Salary */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Salary Range
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: COLORS.success.main }}>
                    ${selectedJob.salary.min.toLocaleString()} - ${selectedJob.salary.max.toLocaleString()}
                  </Typography>
                </Box>

                {/* Description */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Description
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600, lineHeight: 1.8, color: COLORS.gray[700] }}>
                    {selectedJob.description}
                  </Typography>
                </Box>

                {/* Skills */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Required Skills
                  </Typography>
                  <Stack direction="row" spacing={1.5} flexWrap="wrap">
                    {selectedJob.skills.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        size="medium"
                        sx={{
                          fontWeight: 800,
                          bgcolor: alpha(COLORS.primary.main, 0.12),
                          color: COLORS.primary.dark,
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                {/* Requirements */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Requirements
                  </Typography>
                  <List dense>
                    {selectedJob.requirements.map((req, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckCircle sx={{ color: COLORS.success.main }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={req}
                          primaryTypographyProps={{
                            fontWeight: 700,
                            color: COLORS.gray[700],
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>

                {/* Benefits */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 800, color: COLORS.gray[600] }}>
                    Benefits
                  </Typography>
                  <Stack direction="row" spacing={1.5} flexWrap="wrap">
                    {selectedJob.benefits.map((benefit) => (
                      <Chip
                        key={benefit}
                        label={benefit}
                        size="medium"
                        variant="outlined"
                        sx={{
                          fontWeight: 800,
                          borderColor: COLORS.success.main,
                          color: COLORS.success.dark,
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                {/* Statistics */}
                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 800, color: COLORS.gray[600] }}>
                    Statistics
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper
                        sx={{
                          p: 3,
                          textAlign: 'center',
                          background: alpha(COLORS.info.main, 0.08),
                          borderRadius: RADIUS.xl,
                          border: `2px solid ${alpha(COLORS.info.main, 0.2)}`,
                        }}
                      >
                        <Typography variant="h3" sx={{ fontWeight: 900, color: COLORS.info.main }}>
                          {selectedJob.applications}
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: COLORS.gray[600] }}>
                          Applications
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper
                        sx={{
                          p: 3,
                          textAlign: 'center',
                          background: alpha(COLORS.purple.main, 0.08),
                          borderRadius: RADIUS.xl,
                          border: `2px solid ${alpha(COLORS.purple.main, 0.2)}`,
                        }}
                      >
                        <Typography variant="h3" sx={{ fontWeight: 900, color: COLORS.purple.main }}>
                          {selectedJob.views}
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: COLORS.gray[600] }}>
                          Views
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
              <Button
                onClick={() => setJobDetailsDialog(false)}
                sx={{
                  borderRadius: RADIUS.lg,
                  fontWeight: 800,
                  color: COLORS.gray[600],
                }}
              >
                Close
              </Button>
              <ActionButton
                startIcon={<Edit />}
                onClick={() => navigate(`/employer-dashboard/jobs/${selectedJob.id}/edit`)}
              >
                Edit Job
              </ActionButton>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: RADIUS.xxl,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(40px)',
            boxShadow: SHADOWS.xxl,
          },
        }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: RADIUS.lg,
                background: GRADIENTS.error,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Warning sx={{ color: '#fff', fontSize: 28 }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 900, color: COLORS.gray[800] }}>
              Delete Job?
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
            Are you sure you want to delete "<strong>{selectedJob?.title}</strong>"? This action cannot be
            undone and all associated data will be permanently removed.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setDeleteDialog(false)}
            sx={{
              borderRadius: RADIUS.lg,
              fontWeight: 800,
              color: COLORS.gray[600],
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={confirmDelete}
            sx={{
              borderRadius: RADIUS.lg,
              fontWeight: 900,
              background: GRADIENTS.error,
              '&:hover': {
                background: GRADIENTS.error,
                transform: 'translateY(-2px)',
                boxShadow: `${SHADOWS.lg}, ${SHADOWS.glow(COLORS.error.main)}`,
              },
            }}
          >
            Delete Job
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default ActiveJobs;
