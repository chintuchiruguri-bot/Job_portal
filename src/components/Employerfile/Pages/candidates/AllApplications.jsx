// ================================================================
// CANDIDATES OVERVIEW - ULTRA PREMIUM 2024 VERSION
// Enterprise-Grade Multi-Job Candidate Management
// Latest UI/UX: Glassmorphism, Advanced Animations, AI Insights
// ================================================================

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Paper, Typography, Button, IconButton, Chip, Avatar,
  LinearProgress, Tooltip, Badge, Divider, Card, CardContent,
  Stack, Grid, Container, useTheme, alpha, Fade, Zoom, Grow,
  Collapse, Menu, MenuItem, ListItemIcon, ListItemText,
  ToggleButton, ToggleButtonGroup, TextField, InputAdornment,
  Breadcrumbs, Link, AvatarGroup, Slide,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

// Icons
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import BlockIcon from '@mui/icons-material/Block';
import StarIcon from '@mui/icons-material/Star';
import CancelIcon from '@mui/icons-material/Cancel';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import RefreshIcon from '@mui/icons-material/Refresh';
import FilterListIcon from '@mui/icons-material/FilterList';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import GroupsIcon from '@mui/icons-material/Groups';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import ThumbDownAltIcon from '@mui/icons-material/ThumbDownAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SendIcon from '@mui/icons-material/Send';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import EditNoteIcon from '@mui/icons-material/EditNote';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SpeedIcon from '@mui/icons-material/Speed';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SearchIcon from '@mui/icons-material/Search';
import SortIcon from '@mui/icons-material/Sort';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewListIcon from '@mui/icons-material/ViewList';
import DownloadIcon from '@mui/icons-material/Download';
import ShareIcon from '@mui/icons-material/Share';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeIcon from '@mui/icons-material/Home';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import InsightsIcon from '@mui/icons-material/Insights';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import TimelineIcon from '@mui/icons-material/Timeline';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import BarChartIcon from '@mui/icons-material/BarChart';
import PieChartIcon from '@mui/icons-material/PieChart';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import BoltIcon from '@mui/icons-material/Bolt';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import WhatshotIcon from '@mui/icons-material/Whatshot';

// ============================================
// PREMIUM ANIMATIONS - 2024 STYLE
// ============================================
const fadeInUp = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(40px) scale(0.98);
  }
  to { 
    opacity: 1; 
    transform: translateY(0) scale(1);
  }
`;

const fadeInScale = keyframes`
  from { 
    opacity: 0; 
    transform: scale(0.92);
  }
  to { 
    opacity: 1; 
    transform: scale(1);
  }
`;

const shimmer = keyframes`
  0% { 
    background-position: -1000px 0;
    opacity: 0.4;
  }
  50% {
    opacity: 0.9;
  }
  100% { 
    background-position: 1000px 0;
    opacity: 0.4;
  }
`;

const pulse = keyframes`
  0%, 100% { 
    transform: scale(1);
    opacity: 1;
  }
  50% { 
    transform: scale(1.08);
    opacity: 0.85;
  }
`;

const glow = keyframes`
  0%, 100% { 
    box-shadow: 0 0 25px rgba(99, 102, 241, 0.4), 0 0 50px rgba(99, 102, 241, 0.2);
  }
  50% { 
    box-shadow: 0 0 45px rgba(99, 102, 241, 0.6), 0 0 90px rgba(99, 102, 241, 0.3);
  }
`;

const float = keyframes`
  0%, 100% { 
    transform: translateY(0px) rotate(0deg);
  }
  50% { 
    transform: translateY(-12px) rotate(3deg);
  }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const slideInRight = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(40px);
  }
  to { 
    opacity: 1; 
    transform: translateX(0);
  }
`;

const bounceIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    transform: scale(1.08);
  }
  70% {
    transform: scale(0.95);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const ripple = keyframes`
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(2.8);
    opacity: 0;
  }
`;

const countUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

// ============================================
// DESIGN SYSTEM - 2024 COLOR PALETTE
// ============================================
const COLORS = {
  primary: {
    main: '#6366f1',
    light: '#818cf8',
    dark: '#4f46e5',
    contrast: '#ffffff',
  },
  secondary: {
    main: '#8b5cf6',
    light: '#a78bfa',
    dark: '#7c3aed',
  },
  success: {
    main: '#10b981',
    light: '#34d399',
    dark: '#059669',
  },
  warning: {
    main: '#f59e0b',
    light: '#fbbf24',
    dark: '#d97706',
  },
  error: {
    main: '#ef4444',
    light: '#f87171',
    dark: '#dc2626',
  },
  info: {
    main: '#06b6d4',
    light: '#22d3ee',
    dark: '#0891b2',
  },
  pink: {
    main: '#ec4899',
    light: '#f472b6',
    dark: '#db2777',
  },
  orange: {
    main: '#f97316',
    light: '#fb923c',
    dark: '#ea580c',
  },
  indigo: {
    main: '#6366f1',
    light: '#818cf8',
    dark: '#4f46e5',
  },
  teal: {
    main: '#14b8a6',
    light: '#2dd4bf',
    dark: '#0d9488',
  },
  purple: {
    main: '#a855f7',
    light: '#c084fc',
    dark: '#9333ea',
  },
  cyan: {
    main: '#06b6d4',
    light: '#22d3ee',
    dark: '#0891b2',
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

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  secondary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  info: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  pink: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
  orange: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 40%, #f093fb 100%)',
  dark: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
  glass: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)',
  mesh: 'radial-gradient(at 40% 20%, hsla(240, 91%, 69%, 0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189, 100%, 56%, 0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355, 85%, 63%, 0.08) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(340, 68%, 60%, 0.12) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(22, 95%, 54%, 0.08) 0px, transparent 50%)',
  teal: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
  indigo: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
  purple: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)',
  cyan: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
};

const SHADOWS = {
  sm: '0 2px 4px rgba(0, 0, 0, 0.05)',
  md: '0 6px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 12px 24px rgba(0, 0, 0, 0.1)',
  xl: '0 24px 48px rgba(0, 0, 0, 0.12)',
  xxl: '0 32px 64px rgba(0, 0, 0, 0.15)',
  glow: (color) => `0 0 30px ${alpha(color, 0.5)}, 0 0 60px ${alpha(color, 0.25)}`,
  card: '0 8px 32px rgba(0, 0, 0, 0.08)',
  cardHover: '0 20px 60px rgba(0, 0, 0, 0.15)',
  glass: '0 8px 32px rgba(31, 38, 135, 0.15)',
};

const BORDER_RADIUS = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
  full: 9999,
};

// ============================================
// STYLED COMPONENTS - ULTRA PREMIUM
// ============================================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 500,
    background: GRADIENTS.mesh,
    zIndex: 0,
    animation: `${shimmer} 20s linear infinite`,
    backgroundSize: '200% 200%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: -250,
    right: -250,
    width: 700,
    height: 700,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%)',
    animation: `${float} 25s ease-in-out infinite`,
  },
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(8),
}));

const BreadcrumbsWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  animation: `${fadeInUp} 0.6s ease-out`,
}));

const PageHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: theme.spacing(5),
  animation: `${fadeInUp} 0.6s ease-out 0.1s`,
  animationFillMode: 'both',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(3),
  },
}));

const HeaderTitle = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
}));

const TitleIcon = styled(Box)(({ theme }) => ({
  width: 72,
  height: 72,
  borderRadius: BORDER_RADIUS.xl,
  background: GRADIENTS.primary,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: SHADOWS.glow(COLORS.primary.main),
  border: '3px solid rgba(255, 255, 255, 0.3)',
  animation: `${float} 6s ease-in-out infinite`,
  position: 'relative',
  '& svg': {
    fontSize: 36,
    color: '#fff',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: -8,
    borderRadius: BORDER_RADIUS.xl,
    background: `conic-gradient(from 180deg, transparent 0deg, ${alpha(COLORS.primary.main, 0.3)} 180deg, transparent 360deg)`,
    animation: `${rotate} 4s linear infinite`,
    zIndex: -1,
  },
}));

const HeaderActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  flexWrap: 'wrap',
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(32px) saturate(180%)',
  borderRadius: BORDER_RADIUS.xxl,
  border: '1px solid rgba(255, 255, 255, 0.6)',
  boxShadow: SHADOWS.glass,
  overflow: 'hidden',
  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: `${fadeInUp} 0.7s ease-out`,
  animationFillMode: 'both',
  position: 'relative',
  '&:hover': {
    boxShadow: SHADOWS.cardHover,
    transform: 'translateY(-4px)',
  },
}));

const SectionHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(3.5, 4),
  borderBottom: `1px solid ${alpha(COLORS.gray[200], 0.6)}`,
  background: alpha(COLORS.gray[50], 0.5),
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.25rem',
  fontWeight: 800,
  color: COLORS.gray[800],
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  letterSpacing: '-0.3px',
  '& svg': {
    fontSize: 26,
    color: COLORS.primary.main,
  },
}));

const StatsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(6, 1fr)',
  gap: theme.spacing(3),
  padding: theme.spacing(4),
  [theme.breakpoints.down('lg')]: {
    gridTemplateColumns: 'repeat(3, 1fr)',
  },
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

const StatCard = styled(Box)(({ theme, cardcolor, selected }) => ({
  background: selected 
    ? `linear-gradient(145deg, ${cardcolor} 0%, ${alpha(cardcolor, 0.9)} 100%)`
    : `linear-gradient(145deg, ${alpha(cardcolor || COLORS.primary.main, 0.08)} 0%, ${alpha(cardcolor || COLORS.primary.main, 0.05)} 100%)`,
  borderRadius: BORDER_RADIUS.xl,
  padding: theme.spacing(3.5),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(1),
  cursor: 'pointer',
  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
  border: `2px solid ${selected ? cardcolor : 'transparent'}`,
  position: 'relative',
  overflow: 'hidden',
  animation: `${bounceIn} 0.6s ease-out`,
  animationFillMode: 'both',
  boxShadow: selected ? `0 12px 40px ${alpha(cardcolor, 0.3)}` : 'none',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.03)',
    boxShadow: `0 16px 56px ${alpha(cardcolor || COLORS.primary.main, 0.35)}`,
    background: selected 
      ? `linear-gradient(145deg, ${cardcolor} 0%, ${alpha(cardcolor, 0.9)} 100%)`
      : `linear-gradient(145deg, ${alpha(cardcolor || COLORS.primary.main, 0.15)} 0%, ${alpha(cardcolor || COLORS.primary.main, 0.1)} 100%)`,
    '& .stat-icon': {
      transform: 'scale(1.15) rotate(-8deg)',
    },
    '& .stat-emoji': {
      transform: 'scale(1.2) rotate(12deg)',
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
    transition: 'left 0.7s ease',
  },
  '&:hover::before': {
    left: '100%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: -40,
    right: -40,
    width: 120,
    height: 120,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.15)',
    transition: 'all 0.5s ease',
  },
  '&:hover::after': {
    top: -20,
    right: -20,
    width: 160,
    height: 160,
  },
}));

const StatValue = styled(Typography)(({ theme, selected, textcolor }) => ({
  fontSize: '2.5rem',
  fontWeight: 900,
  color: selected ? '#fff' : textcolor || COLORS.gray[800],
  lineHeight: 1,
  animation: `${countUp} 0.8s ease-out`,
  position: 'relative',
  zIndex: 1,
  textShadow: selected ? '0 2px 8px rgba(0,0,0,0.15)' : 'none',
}));

const StatLabel = styled(Typography)(({ theme, selected, textcolor }) => ({
  fontSize: '0.85rem',
  fontWeight: 700,
  color: selected ? 'rgba(255,255,255,0.95)' : textcolor || COLORS.gray[500],
  textTransform: 'uppercase',
  letterSpacing: '1px',
  position: 'relative',
  zIndex: 1,
  textAlign: 'center',
}));

const StatIcon = styled(Box)(({ theme }) => ({
  transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  position: 'relative',
  zIndex: 1,
}));

const JobsGrid = styled(Box)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
  gap: theme.spacing(4),
  padding: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: '1fr',
  },
}));

const JobCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(20px)',
  borderRadius: BORDER_RADIUS.xxl,
  border: `2px solid ${alpha(COLORS.gray[200], 0.5)}`,
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
  animation: `${fadeInScale} 0.6s ease-out`,
  animationFillMode: 'both',
  position: 'relative',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: SHADOWS.xxl,
    border: `2px solid ${COLORS.primary.main}`,
    '& .job-card-header': {
      background: GRADIENTS.primary,
      '& *': {
        color: '#fff !important',
      },
    },
    '& .job-card-icon': {
      transform: 'scale(1.15) rotate(-8deg)',
    },
    '& .view-btn': {
      background: GRADIENTS.primary,
      color: '#fff',
      transform: 'translateX(6px) scale(1.05)',
    },
  },
}));

const JobCardHeader = styled(Box)(({ theme, gradient }) => ({
  background: gradient || alpha(COLORS.primary.main, 0.08),
  padding: theme.spacing(3.5, 4),
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(2.5),
  transition: 'all 0.5s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: -60,
    right: -60,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.15)',
    transition: 'all 0.5s ease',
  },
  '&:hover::after': {
    top: -40,
    right: -40,
    width: 200,
    height: 200,
  },
}));

const JobIconBox = styled(Box)(({ theme, bgcolor }) => ({
  width: 64,
  height: 64,
  borderRadius: BORDER_RADIUS.xl,
  background: bgcolor || GRADIENTS.primary,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: SHADOWS.lg,
  transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  border: '3px solid rgba(255, 255, 255, 0.4)',
  '& svg': {
    fontSize: 32,
    color: '#fff',
  },
}));

const JobCardContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 4),
}));

const JobTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.25rem',
  fontWeight: 800,
  color: COLORS.gray[800],
  marginBottom: theme.spacing(0.8),
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  letterSpacing: '-0.3px',
  lineHeight: 1.3,
}));

const JobMeta = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2.5),
  marginTop: theme.spacing(1.5),
  flexWrap: 'wrap',
}));

const JobMetaItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.8),
  fontSize: '0.9rem',
  fontWeight: 600,
  color: COLORS.gray[600],
  '& svg': {
    fontSize: 18,
    color: COLORS.gray[400],
  },
}));

const StatsSection = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(3),
  paddingTop: theme.spacing(3),
  borderTop: `2px dashed ${alpha(COLORS.gray[200], 0.6)}`,
}));

const StatRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(1, 0),
  transition: 'all 0.3s ease',
  borderRadius: BORDER_RADIUS.md,
  '&:hover': {
    background: alpha(COLORS.gray[100], 0.5),
    paddingLeft: theme.spacing(1.5),
    paddingRight: theme.spacing(1.5),
  },
  '& .stat-label': {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    fontSize: '0.9rem',
    fontWeight: 600,
    color: COLORS.gray[600],
    '& svg': {
      fontSize: 18,
    },
  },
  '& .stat-value': {
    fontSize: '1rem',
    fontWeight: 800,
    color: COLORS.gray[800],
  },
}));

const ProgressSection = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(3),
  padding: theme.spacing(2.5),
  borderRadius: BORDER_RADIUS.lg,
  background: alpha(COLORS.gray[50], 0.5),
}));

const ProgressLabel = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: theme.spacing(1.2),
}));

const ProgressBar = styled(Box)(({ theme, barcolor, value }) => ({
  height: 10,
  borderRadius: BORDER_RADIUS.full,
  background: alpha(barcolor || COLORS.primary.main, 0.15),
  position: 'relative',
  overflow: 'hidden',
  boxShadow: `inset 0 2px 4px ${alpha('#000', 0.05)}`,
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: `${value}%`,
    borderRadius: BORDER_RADIUS.full,
    background: `linear-gradient(90deg, ${barcolor || COLORS.primary.main}, ${alpha(barcolor || COLORS.primary.main, 0.7)})`,
    transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: `0 0 10px ${alpha(barcolor || COLORS.primary.main, 0.5)}`,
  },
}));

const JobCardFooter = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 4),
  borderTop: `1px solid ${alpha(COLORS.gray[200], 0.5)}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: alpha(COLORS.gray[50], 0.3),
}));

const InterviewBadge = styled(Chip)(({ theme, badgetype }) => ({
  height: 32,
  fontSize: '0.8rem',
  fontWeight: 700,
  borderRadius: BORDER_RADIUS.md,
  background: badgetype === 'auto' 
    ? alpha(COLORS.success.main, 0.12) 
    : alpha(COLORS.warning.main, 0.12),
  color: badgetype === 'auto' ? COLORS.success.dark : COLORS.warning.dark,
  border: `2px solid ${badgetype === 'auto' ? alpha(COLORS.success.main, 0.3) : alpha(COLORS.warning.main, 0.3)}`,
  '& .MuiChip-icon': {
    color: badgetype === 'auto' ? COLORS.success.main : COLORS.warning.main,
    fontSize: 20,
  },
}));

const ViewButton = styled(Button)(({ theme }) => ({
  borderRadius: BORDER_RADIUS.lg,
  padding: theme.spacing(1, 3),
  fontWeight: 700,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: alpha(COLORS.primary.main, 0.1),
  color: COLORS.primary.main,
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  border: `2px solid transparent`,
  '&:hover': {
    background: GRADIENTS.primary,
    color: '#fff',
    transform: 'translateX(6px)',
    border: `2px solid ${COLORS.primary.main}`,
  },
}));

const AttentionCard = styled(Paper)(({ theme }) => ({
  background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 250, 251, 0.98) 100%)',
  backdropFilter: 'blur(32px)',
  borderRadius: BORDER_RADIUS.xxl,
  border: `2px solid ${alpha(COLORS.warning.main, 0.25)}`,
  boxShadow: `0 8px 32px ${alpha(COLORS.warning.main, 0.15)}`,
  overflow: 'hidden',
  animation: `${fadeInUp} 0.7s ease-out 0.4s`,
  animationFillMode: 'both',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
    background: GRADIENTS.warning,
    boxShadow: `0 4px 12px ${alpha(COLORS.warning.main, 0.4)}`,
  },
}));

const AttentionHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(3.5, 4),
  borderBottom: `1px solid ${alpha(COLORS.gray[200], 0.5)}`,
  background: alpha(COLORS.warning.main, 0.03),
}));

const AttentionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.25rem',
  fontWeight: 800,
  color: COLORS.gray[800],
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  letterSpacing: '-0.3px',
  '& svg': {
    fontSize: 28,
    color: COLORS.warning.main,
    animation: `${pulse} 2.5s infinite`,
  },
}));

const AttentionContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 4),
}));

const AlertItem = styled(Box)(({ theme, severity }) => {
  const colors = {
    error: COLORS.error,
    warning: COLORS.warning,
    success: COLORS.success,
    info: COLORS.info,
  };
  const color = colors[severity] || colors.info;
  
  return {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2.5),
    padding: theme.spacing(2.5, 3),
    borderRadius: BORDER_RADIUS.xl,
    background: alpha(color.main, 0.08),
    marginBottom: theme.spacing(2),
    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
    cursor: 'pointer',
    border: `2px solid transparent`,
    animation: `${slideInRight} 0.6s ease-out`,
    animationFillMode: 'both',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      background: alpha(color.main, 0.15),
      border: `2px solid ${alpha(color.main, 0.4)}`,
      transform: 'translateX(12px) scale(1.02)',
      boxShadow: `0 8px 24px ${alpha(color.main, 0.2)}`,
    },
    '&:last-child': {
      marginBottom: 0,
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
      transition: 'left 0.6s ease',
    },
    '&:hover::before': {
      left: '100%',
    },
  };
});

const AlertDot = styled(Box)(({ theme, dotcolor }) => ({
  width: 14,
  height: 14,
  borderRadius: '50%',
  background: dotcolor,
  flexShrink: 0,
  position: 'relative',
  boxShadow: `0 0 10px ${alpha(dotcolor, 0.5)}`,
  '&::after': {
    content: '""',
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: '50%',
    background: alpha(dotcolor, 0.3),
    animation: `${ripple} 1.8s infinite`,
  },
}));

const AlertText = styled(Typography)(({ theme }) => ({
  flex: 1,
  fontSize: '0.95rem',
  fontWeight: 600,
  color: COLORS.gray[700],
  lineHeight: 1.5,
}));

const AlertCount = styled(Box)(({ theme, countcolor }) => ({
  minWidth: 40,
  height: 32,
  borderRadius: BORDER_RADIUS.lg,
  background: alpha(countcolor, 0.18),
  color: countcolor,
  fontWeight: 900,
  fontSize: '0.95rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(0, 1.5),
  boxShadow: `inset 0 2px 4px ${alpha(countcolor, 0.2)}`,
}));

const AttentionActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(3, 4),
  borderTop: `1px solid ${alpha(COLORS.gray[200], 0.5)}`,
  flexWrap: 'wrap',
  background: alpha(COLORS.gray[50], 0.3),
}));

const ActionButton = styled(Button)(({ theme, gradient }) => ({
  borderRadius: BORDER_RADIUS.lg,
  padding: theme.spacing(1.5, 3.5),
  fontWeight: 800,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: gradient || GRADIENTS.primary,
  color: '#fff',
  boxShadow: 'none',
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  border: '2px solid transparent',
  '&:hover': {
    transform: 'translateY(-4px) scale(1.05)',
    boxShadow: SHADOWS.xl,
    filter: 'brightness(1.1)',
  },
}));

const OutlinedActionButton = styled(Button)(({ theme, btncolor }) => ({
  borderRadius: BORDER_RADIUS.lg,
  padding: theme.spacing(1.5, 3.5),
  fontWeight: 800,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: 'transparent',
  color: btncolor || COLORS.primary.main,
  border: `2px solid ${alpha(btncolor || COLORS.primary.main, 0.4)}`,
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  '&:hover': {
    background: alpha(btncolor || COLORS.primary.main, 0.12),
    border: `2px solid ${btncolor || COLORS.primary.main}`,
    transform: 'translateY(-4px)',
  },
}));

const ViewAllLink = styled(Button)(({ theme }) => ({
  fontSize: '0.95rem',
  fontWeight: 700,
  color: COLORS.primary.main,
  textTransform: 'none',
  padding: theme.spacing(1, 2),
  borderRadius: BORDER_RADIUS.md,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: alpha(COLORS.primary.main, 0.1),
  },
  '& svg': {
    fontSize: 20,
    transition: 'transform 0.4s ease',
  },
  '&:hover svg': {
    transform: 'translateX(6px)',
  },
}));

const RefreshButton = styled(IconButton)(({ theme }) => ({
  background: alpha(COLORS.gray[200], 0.5),
  borderRadius: BORDER_RADIUS.lg,
  width: 48,
  height: 48,
  transition: 'all 0.4s ease',
  border: `2px solid transparent`,
  '&:hover': {
    background: alpha(COLORS.primary.main, 0.12),
    border: `2px solid ${alpha(COLORS.primary.main, 0.3)}`,
    '& svg': {
      transform: 'rotate(180deg)',
      color: COLORS.primary.main,
    },
  },
  '& svg': {
    transition: 'all 0.6s ease',
  },
}));

const FilterButton = styled(Button)(({ theme }) => ({
  borderRadius: BORDER_RADIUS.lg,
  padding: theme.spacing(1.5, 3),
  fontWeight: 700,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: alpha(COLORS.gray[200], 0.5),
  color: COLORS.gray[700],
  border: '2px solid transparent',
  height: 48,
  transition: 'all 0.4s ease',
  '&:hover': {
    background: alpha(COLORS.primary.main, 0.12),
    color: COLORS.primary.main,
    border: `2px solid ${alpha(COLORS.primary.main, 0.3)}`,
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    height: 48,
    border: '2px solid transparent',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 1)',
      boxShadow: SHADOWS.md,
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(255, 255, 255, 1)',
      boxShadow: SHADOWS.lg,
      border: `2px solid ${alpha(COLORS.primary.main, 0.3)}`,
    },
  },
}));

const InsightsCard = styled(GlassCard)(({ theme }) => ({
  marginBottom: theme.spacing(5),
  background: 'linear-gradient(145deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.03) 100%)',
  border: `2px solid ${alpha(COLORS.primary.main, 0.15)}`,
  animation: `${fadeInUp} 0.7s ease-out 0.2s`,
  animationFillMode: 'both',
}));

const InsightItem = styled(Box)(({ theme, color }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(2.5),
  borderRadius: BORDER_RADIUS.lg,
  background: alpha(color, 0.08),
  border: `2px solid ${alpha(color, 0.2)}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    background: alpha(color, 0.15),
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
  },
}));

const InsightIcon = styled(Box)(({ theme, color }) => ({
  width: 52,
  height: 52,
  borderRadius: BORDER_RADIUS.lg,
  background: `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.8)} 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: `0 4px 12px ${alpha(color, 0.3)}`,
  '& svg': {
    fontSize: 28,
    color: '#fff',
  },
}));

// ============================================
// MOCK DATA
// ============================================
const mockOverallStats = {
  totalApplied: 156,
  completed: 98,
  inProgress: 35,
  absent: 12,
  shortlisted: 18,
  rejected: 8,
};

const mockJobs = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    locationType: 'remote',
    salary: { min: 18, max: 28, currency: '₹', unit: 'LPA' },
    postedDate: '2025-11-15',
    deadline: '2025-12-15',
    interviewType: 'auto',
    interviewRounds: 3,
    stats: {
      applied: 65,
      completed: 42,
      inProgress: 15,
      absent: 5,
      shortlisted: 8,
      rejected: 3,
      pendingReview: 4,
    },
    completionRate: 65,
    avgScore: 78,
  },
  {
    id: 2,
    title: 'Senior Product Manager',
    department: 'Product',
    location: 'Bangalore',
    locationType: 'onsite',
    salary: { min: 25, max: 35, currency: '₹', unit: 'LPA' },
    postedDate: '2025-11-18',
    deadline: '2025-12-20',
    interviewType: 'manual',
    interviewRounds: 4,
    stats: {
      applied: 48,
      completed: 32,
      inProgress: 10,
      absent: 3,
      shortlisted: 5,
      rejected: 2,
      pendingReview: 3,
    },
    completionRate: 67,
    avgScore: 74,
  },
  {
    id: 3,
    title: 'Lead UI/UX Designer',
    department: 'Design',
    location: 'Hybrid',
    locationType: 'hybrid',
    salary: { min: 15, max: 22, currency: '₹', unit: 'LPA' },
    postedDate: '2025-11-20',
    deadline: '2025-12-25',
    interviewType: 'auto',
    interviewRounds: 2,
    stats: {
      applied: 28,
      completed: 18,
      inProgress: 6,
      absent: 2,
      shortlisted: 3,
      rejected: 1,
      pendingReview: 2,
    },
    completionRate: 64,
    avgScore: 82,
  },
  {
    id: 4,
    title: 'Senior Data Scientist',
    department: 'Analytics',
    location: 'Mumbai',
    locationType: 'onsite',
    salary: { min: 22, max: 32, currency: '₹', unit: 'LPA' },
    postedDate: '2025-11-22',
    deadline: '2025-12-28',
    interviewType: 'auto',
    interviewRounds: 3,
    stats: {
      applied: 38,
      completed: 24,
      inProgress: 8,
      absent: 3,
      shortlisted: 4,
      rejected: 2,
      pendingReview: 3,
    },
    completionRate: 63,
    avgScore: 76,
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Remote',
    locationType: 'remote',
    salary: { min: 20, max: 28, currency: '₹', unit: 'LPA' },
    postedDate: '2025-11-25',
    deadline: '2025-12-30',
    interviewType: 'manual',
    interviewRounds: 3,
    stats: {
      applied: 22,
      completed: 12,
      inProgress: 6,
      absent: 2,
      shortlisted: 2,
      rejected: 1,
      pendingReview: 1,
    },
    completionRate: 55,
    avgScore: 85,
  },
  {
    id: 6,
    title: 'Mobile App Developer',
    department: 'Engineering',
    location: 'Hyderabad',
    locationType: 'onsite',
    salary: { min: 16, max: 24, currency: '₹', unit: 'LPA' },
    postedDate: '2025-11-28',
    deadline: '2025-12-31',
    interviewType: 'auto',
    interviewRounds: 3,
    stats: {
      applied: 30,
      completed: 18,
      inProgress: 8,
      absent: 2,
      shortlisted: 3,
      rejected: 1,
      pendingReview: 2,
    },
    completionRate: 60,
    avgScore: 79,
  },
];

const mockAlerts = [
  {
    id: 1,
    type: 'review',
    severity: 'error',
    message: 'candidates completed interview',
    subMessage: 'Awaiting your immediate review',
    count: 12,
    action: 'Review Now',
  },
  {
    id: 2,
    type: 'deadline',
    severity: 'warning',
    message: 'interview deadlines expiring',
    subMessage: 'In next 48 hours',
    count: 8,
    action: 'Send Reminders',
  },
  {
    id: 3,
    type: 'topPerformer',
    severity: 'success',
    message: 'exceptional candidates (95%+)',
    subMessage: 'Identified today',
    count: 4,
    action: 'View Top Performers',
  },
  {
    id: 4,
    type: 'absent',
    severity: 'info',
    message: 'candidates marked absent',
    subMessage: 'Follow up required',
    count: 6,
    action: 'Follow Up',
  },
];

const mockInsights = [
  {
    id: 1,
    title: 'High Conversion Rate',
    description: 'Your completion rate is 63%, above industry average of 45%',
    icon: <TrendingUpIcon />,
    color: COLORS.success.main,
    trend: '+18%',
  },
  {
    id: 2,
    title: 'Quality Candidates',
    description: 'Average interview score of 78% across all positions',
    icon: <EmojiEventsIcon />,
    color: COLORS.warning.main,
    trend: '+5%',
  },
  {
    id: 3,
    title: 'Fast Hiring Process',
    description: 'Average time-to-hire is 12 days, 40% faster than peers',
    icon: <BoltIcon />,
    color: COLORS.info.main,
    trend: '-40%',
  },
];

// ============================================
// STATS CONFIGURATION
// ============================================
const statsConfig = [
  {
    key: 'totalApplied',
    label: 'Total Applied',
    icon: <GroupsIcon />,
    color: COLORS.primary.main,
    emoji: '👥',
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: <CheckCircleIcon />,
    color: COLORS.success.main,
    emoji: '✅',
  },
  {
    key: 'inProgress',
    label: 'In Progress',
    icon: <HourglassTopIcon />,
    color: COLORS.warning.main,
    emoji: '⏳',
  },
  {
    key: 'absent',
    label: 'Absent',
    icon: <PersonOffIcon />,
    color: COLORS.gray[500],
    emoji: '🚫',
  },
  {
    key: 'shortlisted',
    label: 'Shortlisted',
    icon: <StarIcon />,
    color: COLORS.orange.main,
    emoji: '⭐',
  },
  {
    key: 'rejected',
    label: 'Rejected',
    icon: <CancelIcon />,
    color: COLORS.error.main,
    emoji: '❌',
  },
];

const jobCardColors = [
  { gradient: GRADIENTS.primary, icon: GRADIENTS.primary },
  { gradient: GRADIENTS.secondary, icon: GRADIENTS.secondary },
  { gradient: GRADIENTS.pink, icon: GRADIENTS.pink },
  { gradient: GRADIENTS.teal, icon: GRADIENTS.teal },
  { gradient: GRADIENTS.orange, icon: GRADIENTS.orange },
  { gradient: GRADIENTS.info, icon: GRADIENTS.info },
  { gradient: GRADIENTS.purple, icon: GRADIENTS.purple },
  { gradient: GRADIENTS.cyan, icon: GRADIENTS.cyan },
];

// ============================================
// MAIN COMPONENT
// ============================================
export default function CandidatesOverview() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [selectedStat, setSelectedStat] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('recent');

  // Handlers
  const handleStatClick = useCallback((statKey) => {
    setSelectedStat(prev => prev === statKey ? null : statKey);
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const handleViewCandidates = useCallback((jobId) => {
    navigate(`/employer-dashboard/jobs/${jobId}/candidates`);
  }, [navigate]);

  const handleAlertAction = useCallback((alertType) => {
    console.log('Alert action:', alertType);
  }, []);

  // Computed values
  const totalPendingReview = useMemo(() => {
    return mockJobs.reduce((acc, job) => acc + job.stats.pendingReview, 0);
  }, []);

  const filteredJobs = useMemo(() => {
    let filtered = mockJobs;
    
    if (searchQuery) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Sort
    if (sortBy === 'recent') {
      filtered = [...filtered].sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
    } else if (sortBy === 'completion') {
      filtered = [...filtered].sort((a, b) => b.completionRate - a.completionRate);
    } else if (sortBy === 'applicants') {
      filtered = [...filtered].sort((a, b) => b.stats.applied - a.stats.applied);
    }
    
    return filtered;
  }, [searchQuery, sortBy]);

  return (
    <PageContainer>
      <ContentWrapper maxWidth="xl">
        {/* Breadcrumbs */}
        <BreadcrumbsWrapper>
          <Breadcrumbs 
            separator={<NavigateNextIcon fontSize="small" />}
            sx={{
              '& .MuiBreadcrumbs-separator': {
                color: COLORS.gray[400],
              },
            }}
          >
            <Link
              underline="hover"
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                color: COLORS.gray[600],
                fontWeight: 600,
                fontSize: '0.9rem',
                '&:hover': {
                  color: COLORS.primary.main,
                },
              }}
            >
              <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />
              Dashboard
            </Link>
            <Typography
              sx={{
                display: 'flex',
                alignItems: 'center',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: COLORS.primary.main,
              }}
            >
              <PeopleAltIcon sx={{ mr: 0.5, fontSize: 20 }} />
              Candidates
            </Typography>
          </Breadcrumbs>
        </BreadcrumbsWrapper>

        {/* Page Header */}
        <PageHeader>
          <HeaderTitle>
            <TitleIcon className="header-icon">
              <PeopleAltIcon />
            </TitleIcon>
            <Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 900,
                  color: COLORS.gray[800],
                  letterSpacing: '-0.8px',
                  lineHeight: 1.2,
                }}
              >
                Candidates Overview
              </Typography>
              <Typography
                variant="body1"
                sx={{ 
                  color: COLORS.gray[500], 
                  mt: 0.8,
                  fontWeight: 600,
                }}
              >
                Manage all your job applicants across {mockJobs.length} active positions
              </Typography>
            </Box>
          </HeaderTitle>
          <HeaderActions>
            <SearchField
              placeholder="Search jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: COLORS.gray[400] }} />
                  </InputAdornment>
                ),
              }}
              sx={{ width: 280 }}
            />
            <Tooltip title="Refresh Data">
              <RefreshButton onClick={handleRefresh}>
                <RefreshIcon
                  sx={{
                    animation: refreshing ? `${rotate} 0.6s linear infinite` : 'none',
                  }}
                />
              </RefreshButton>
            </Tooltip>
            <FilterButton startIcon={<FilterListIcon />}>
              Filters
            </FilterButton>
            <FilterButton startIcon={<DownloadIcon />}>
              Export
            </FilterButton>
          </HeaderActions>
        </PageHeader>

        {/* AI Insights Section */}
        <InsightsCard>
          <SectionHeader>
            <SectionTitle>
              <PsychologyIcon />
              AI-Powered Insights
            </SectionTitle>
            <Chip
              label="Live Analytics"
              icon={<AutoAwesomeIcon />}
              size="small"
              sx={{
                bgcolor: alpha(COLORS.primary.main, 0.12),
                color: COLORS.primary.dark,
                fontWeight: 800,
                fontSize: '0.75rem',
                animation: `${pulse} 2s infinite`,
              }}
            />
          </SectionHeader>
          <Box sx={{ p: 4 }}>
            <Grid container spacing={3}>
              {mockInsights.map((insight, idx) => (
                <Grid item xs={12} md={4} key={insight.id}>
                  <Grow in timeout={600 + idx * 100}>
                    <InsightItem color={insight.color}>
                      <InsightIcon color={insight.color}>
                        {insight.icon}
                      </InsightIcon>
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                          <Typography
                            variant="body1"
                            sx={{ fontWeight: 800, color: COLORS.gray[800] }}
                          >
                            {insight.title}
                          </Typography>
                          <Chip
                            label={insight.trend}
                            size="small"
                            sx={{
                              height: 22,
                              fontSize: '0.7rem',
                              fontWeight: 900,
                              bgcolor: alpha(insight.color, 0.15),
                              color: insight.color,
                            }}
                          />
                        </Stack>
                        <Typography
                          variant="body2"
                          sx={{ color: COLORS.gray[600], fontWeight: 500, lineHeight: 1.5 }}
                        >
                          {insight.description}
                        </Typography>
                      </Box>
                    </InsightItem>
                  </Grow>
                </Grid>
              ))}
            </Grid>
          </Box>
        </InsightsCard>

        {/* Overall Stats Section */}
        <GlassCard sx={{ mb: 5 }}>
          <SectionHeader>
            <SectionTitle>
              <SpeedIcon />
              Overall Statistics
            </SectionTitle>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Chip
                label={`Last updated: Just now`}
                size="small"
                sx={{
                  bgcolor: alpha(COLORS.success.main, 0.12),
                  color: COLORS.success.dark,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                }}
              />
              <Chip
                label={`${totalPendingReview} Pending Review`}
                size="small"
                sx={{
                  bgcolor: alpha(COLORS.error.main, 0.12),
                  color: COLORS.error.dark,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  animation: `${pulse} 2s infinite`,
                }}
              />
            </Stack>
          </SectionHeader>
          <StatsGrid>
            {statsConfig.map((stat, index) => (
              <StatCard
                key={stat.key}
                cardcolor={stat.color}
                selected={selectedStat === stat.key}
                onClick={() => handleStatClick(stat.key)}
                sx={{ animationDelay: `${index * 0.1}s` }}
              >
                <StatIcon className="stat-icon">
                  <Typography className="stat-emoji" sx={{ fontSize: '2.2rem', transition: 'all 0.4s ease' }}>
                    {stat.emoji}
                  </Typography>
                </StatIcon>
                <StatValue
                  selected={selectedStat === stat.key}
                  textcolor={stat.color}
                >
                  {mockOverallStats[stat.key]}
                </StatValue>
                <StatLabel selected={selectedStat === stat.key}>
                  {stat.label}
                </StatLabel>
              </StatCard>
            ))}
          </StatsGrid>
        </GlassCard>

        {/* Active Jobs Section */}
        <GlassCard sx={{ mb: 5 }}>
          <SectionHeader>
            <SectionTitle>
              <BusinessCenterIcon />
              Your Active Jobs ({filteredJobs.length})
            </SectionTitle>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <ToggleButtonGroup
                value={sortBy}
                exclusive
                onChange={(e, v) => v && setSortBy(v)}
                size="small"
                sx={{
                  '& .MuiToggleButton-root': {
                    px: 2,
                    py: 0.8,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    textTransform: 'none',
                    border: 'none',
                    borderRadius: BORDER_RADIUS.md,
                    '&.Mui-selected': {
                      background: GRADIENTS.primary,
                      color: '#fff',
                      '&:hover': {
                        background: GRADIENTS.primary,
                      },
                    },
                  },
                }}
              >
                <ToggleButton value="recent">Recent</ToggleButton>
                <ToggleButton value="completion">Completion</ToggleButton>
                <ToggleButton value="applicants">Applicants</ToggleButton>
              </ToggleButtonGroup>
              <ViewAllLink endIcon={<ArrowForwardIcon />}>
                View All Jobs
              </ViewAllLink>
            </Stack>
          </SectionHeader>
          <JobsGrid>
            {filteredJobs.map((job, index) => {
              const colorSet = jobCardColors[index % jobCardColors.length];
              return (
                <JobCard
                  key={job.id}
                  sx={{ animationDelay: `${index * 0.08}s` }}
                  onClick={() => handleViewCandidates(job.id)}
                >
                    <JobCardHeader className="job-card-header" gradient={colorSet.gradient}>
                    <JobIconBox 
                      className="job-card-icon" 
                      bgcolor={colorSet.icon}
                    >
                      <WorkIcon />
                    </JobIconBox>
                    <Box sx={{ flex: 1, zIndex: 1 }}>
                      <JobTitle>{job.title}</JobTitle>
                      <Typography
                        variant="caption"
                        sx={{ 
                          color: COLORS.gray[500], 
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        <BusinessCenterIcon sx={{ fontSize: 14 }} />
                        {job.department}
                      </Typography>
                    </Box>
                  </JobCardHeader>
                  
                  <JobCardContent>
                    <JobMeta>
                      <JobMetaItem>
                        <LocationOnIcon />
                        {job.location}
                      </JobMetaItem>
                      <JobMetaItem>
                        <CurrencyRupeeIcon />
                        {job.salary.min}-{job.salary.max} {job.salary.unit}
                      </JobMetaItem>
                    </JobMeta>
                    
                    <StatsSection>
                      <StatRow>
                        <Box className="stat-label">
                          <GroupsIcon sx={{ color: COLORS.primary.main }} />
                          Applied
                        </Box>
                        <Box className="stat-value">{job.stats.applied}</Box>
                      </StatRow>
                      <StatRow>
                        <Box className="stat-label">
                          <CheckCircleIcon sx={{ color: COLORS.success.main }} />
                          Completed
                        </Box>
                        <Box className="stat-value" sx={{ color: COLORS.success.main }}>
                          {job.stats.completed}
                        </Box>
                      </StatRow>
                      <StatRow>
                        <Box className="stat-label">
                          <HourglassTopIcon sx={{ color: COLORS.warning.main }} />
                          In Progress
                        </Box>
                        <Box className="stat-value" sx={{ color: COLORS.warning.main }}>
                          {job.stats.inProgress}
                        </Box>
                      </StatRow>
                      <StatRow>
                        <Box className="stat-label">
                          <StarIcon sx={{ color: COLORS.orange.main }} />
                          Shortlisted
                        </Box>
                        <Box className="stat-value" sx={{ color: COLORS.orange.main }}>
                          {job.stats.shortlisted}
                        </Box>
                      </StatRow>
                    </StatsSection>
                    
                    <ProgressSection>
                      <ProgressLabel>
                        <Typography
                          variant="caption"
                          sx={{ color: COLORS.gray[600], fontWeight: 700, fontSize: '0.85rem' }}
                        >
                          Completion Rate
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ 
                            color: COLORS.primary.main, 
                            fontWeight: 900,
                            fontSize: '1.1rem',
                          }}
                        >
                          {job.completionRate}%
                        </Typography>
                      </ProgressLabel>
                      <ProgressBar barcolor={COLORS.primary.main} value={job.completionRate} />
                      <Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5 }}>
                        <Typography variant="caption" sx={{ color: COLORS.gray[500], fontWeight: 600, fontSize: '0.75rem' }}>
                          Avg Score: <strong style={{ color: COLORS.success.main }}>{job.avgScore}%</strong>
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.gray[500], fontWeight: 600, fontSize: '0.75rem' }}>
                          {job.interviewRounds} Rounds
                        </Typography>
                      </Stack>
                    </ProgressSection>
                  </JobCardContent>
                  
                  <JobCardFooter>
                    <InterviewBadge
                      badgetype={job.interviewType}
                      icon={job.interviewType === 'auto' ? <SmartToyIcon /> : <EditNoteIcon />}
                      label={job.interviewType === 'auto' ? 'Auto AI' : 'Manual AI'}
                      size="small"
                    />
                    <ViewButton 
                      className="view-btn"
                      endIcon={<ArrowForwardIcon />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewCandidates(job.id);
                      }}
                    >
                      View Candidates
                    </ViewButton>
                  </JobCardFooter>
                </JobCard>
              );
            })}
          </JobsGrid>
        </GlassCard>

        {/* Needs Attention Section */}
        <AttentionCard>
          <AttentionHeader>
            <AttentionTitle>
              <WarningAmberIcon />
              Needs Your Attention
            </AttentionTitle>
            <Chip
              label={`${mockAlerts.reduce((acc, a) => acc + a.count, 0)} items`}
              size="small"
              sx={{
                bgcolor: alpha(COLORS.warning.main, 0.18),
                color: COLORS.warning.dark,
                fontWeight: 900,
                height: 32,
                fontSize: '0.85rem',
                animation: `${pulse} 2.5s infinite`,
              }}
            />
          </AttentionHeader>
          <AttentionContent>
            {mockAlerts.map((alert, index) => {
              const severityColors = {
                error: COLORS.error.main,
                warning: COLORS.warning.main,
                success: COLORS.success.main,
                info: COLORS.info.main,
              };
              return (
                <AlertItem
                  key={alert.id}
                  severity={alert.severity}
                  sx={{ animationDelay: `${index * 0.12}s` }}
                  onClick={() => handleAlertAction(alert.type)}
                >
                  <AlertDot dotcolor={severityColors[alert.severity]} />
                  <AlertText>
                    <strong style={{ fontSize: '1.1rem' }}>{alert.count}</strong> {alert.message}
                    <Typography
                      component="span"
                      sx={{
                        display: 'block',
                        fontSize: '0.8rem',
                        color: COLORS.gray[500],
                        mt: 0.5,
                        fontWeight: 500,
                      }}
                    >
                      {alert.subMessage}
                    </Typography>
                  </AlertText>
                  <AlertCount countcolor={severityColors[alert.severity]}>
                    {alert.count}
                  </AlertCount>
                </AlertItem>
              );
            })}
          </AttentionContent>
          <AttentionActions>
            <ActionButton
              gradient={GRADIENTS.error}
              startIcon={<VisibilityIcon />}
            >
              Review Now
            </ActionButton>
            <ActionButton
              gradient={GRADIENTS.warning}
              startIcon={<SendIcon />}
            >
              Send Reminders
            </ActionButton>
            <OutlinedActionButton
              btncolor={COLORS.success.main}
              startIcon={<EmojiEventsIcon />}
            >
              View Top Performers
            </OutlinedActionButton>
            <OutlinedActionButton
              btncolor={COLORS.info.main}
              startIcon={<RefreshIcon />}
            >
              Follow Up
            </OutlinedActionButton>
          </AttentionActions>
        </AttentionCard>
      </ContentWrapper>
    </PageContainer>
  );
}