// ================================================================
// DRAFT JOBS - ULTRA PREMIUM 2024 VERSION
// Enterprise-Grade Draft Management System
// Latest UI/UX: Glassmorphism, Advanced Animations, AI Auto-save
// ================================================================

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Box, Container, Grid, Paper, Typography, Card, CardContent, CardActions,
  Avatar, Chip, Button, IconButton, Stack, Tooltip, Badge, Alert, Menu,
  MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Select, FormControl, InputLabel, InputAdornment, Divider, LinearProgress,
  List, ListItem, ListItemIcon, ListItemText, Checkbox, ListItemSecondaryAction,
  Stepper, Step, StepLabel, StepContent, CircularProgress, Collapse,
  ToggleButtonGroup, ToggleButton, Breadcrumbs, Link, Fade, Grow, Zoom, Slide,
  AvatarGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Search, FilterList, ViewList, ViewModule, Sort, MoreVert, Edit, Delete,
  Publish, ContentCopy, SaveAs, PlayArrow, CheckCircle, RadioButtonUnchecked,
  Circle, Warning, Info, Add, Refresh, Close, DraftsOutlined, Schedule,
  AccessTime, Description, Assignment, Work, Business, LocationOn, AttachMoney,
  People, Category, Timer, CloudUpload, Archive, Unarchive, Share, Launch,
  Visibility, VisibilityOff, BookmarkBorder, Bookmark, FiberManualRecord,
  TrendingUp, Speed, CheckCircleOutline, ErrorOutline, ExpandMore, ExpandLess,
  FolderOpen, DriveFileMove, Home, NavigateNext, AutoAwesome, Psychology,
  RocketLaunch, Lightbulb, Bolt, FlashOn, Whatshot, EmojiEvents,
  TrendingDown, ShowChart, BarChart, DataUsage, AutoFixHigh, InsertDriveFile,
  CloudDone, CloudQueue, Pending, HourglassEmpty, Flag, BookmarkAdded,
} from '@mui/icons-material';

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

const slideIn = keyframes`
  from { 
    transform: translateX(-30px);
    opacity: 0;
  }
  to { 
    transform: translateX(0);
    opacity: 1;
  }
`;

const scaleUp = keyframes`
  from { 
    transform: scale(0.9);
    opacity: 0;
  }
  to { 
    transform: scale(1);
    opacity: 1;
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

const float = keyframes`
  0%, 100% { 
    transform: translateY(0px) rotate(0deg);
  }
  50% { 
    transform: translateY(-12px) rotate(3deg);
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

// ============================================
// DESIGN SYSTEM - 2024 COLOR PALETTE
// ============================================
const COLORS = {
  primary: {
    main: '#6366f1',
    light: '#818cf8',
    dark: '#4f46e5',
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
  success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  info: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 40%, #f093fb 100%)',
  mesh: 'radial-gradient(at 40% 20%, hsla(240, 91%, 69%, 0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189, 100%, 56%, 0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355, 85%, 63%, 0.08) 0px, transparent 50%)',
};

const SHADOWS = {
  sm: '0 2px 4px rgba(0, 0, 0, 0.05)',
  md: '0 6px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 12px 24px rgba(0, 0, 0, 0.1)',
  xl: '0 24px 48px rgba(0, 0, 0, 0.12)',
  xxl: '0 32px 64px rgba(0, 0, 0, 0.15)',
  card: '0 8px 32px rgba(0, 0, 0, 0.08)',
  cardHover: '0 20px 60px rgba(0, 0, 0, 0.15)',
  glass: '0 8px 32px rgba(31, 38, 135, 0.15)',
  glow: (color) => `0 0 30px ${alpha(color, 0.5)}, 0 0 60px ${alpha(color, 0.25)}`,
};

const RADIUS = {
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

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(32px) saturate(180%)',
  borderRadius: RADIUS.xxl,
  border: '1px solid rgba(255, 255, 255, 0.6)',
  boxShadow: SHADOWS.glass,
  overflow: 'hidden',
  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: `${fadeInUp} 0.7s ease-out`,
  animationFillMode: 'both',
  '&:hover': {
    boxShadow: SHADOWS.cardHover,
  },
}));

const StatCard = styled(Paper)(({ theme, gradient }) => ({
  padding: theme.spacing(4),
  borderRadius: RADIUS.xl,
  background: gradient || GRADIENTS.primary,
  color: '#fff',
  animation: `${fadeInUp} 0.6s ease-out`,
  animationFillMode: 'both',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  boxShadow: SHADOWS.lg,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.15)',
    transition: 'all 0.5s ease',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -40,
    left: -40,
    width: 120,
    height: 120,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.1)',
    transition: 'all 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: SHADOWS.xxl,
  },
  '&:hover::before': {
    top: -30,
    right: -30,
    width: 200,
    height: 200,
  },
  '&:hover::after': {
    bottom: -20,
    left: -20,
    width: 160,
    height: 160,
  },
}));

const DraftCard = styled(Card)(({ theme, completion }) => {
  const getBorderColor = () => {
    if (completion >= 80) return COLORS.success.main;
    if (completion >= 50) return COLORS.warning.main;
    return COLORS.error.main;
  };

  return {
    borderRadius: RADIUS.xxl,
    boxShadow: SHADOWS.card,
    transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
    animation: `${scaleUp} 0.5s ease-out`,
    animationFillMode: 'both',
    position: 'relative',
    overflow: 'visible',
    border: `3px solid ${alpha(getBorderColor(), 0.25)}`,
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    '&:hover': {
      boxShadow: SHADOWS.cardHover,
      transform: 'translateY(-12px) scale(1.02)',
      borderColor: getBorderColor(),
      '& .completion-badge': {
        transform: 'scale(1.1) rotate(-5deg)',
      },
      '& .card-icon': {
        transform: 'scale(1.15) rotate(8deg)',
      },
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 6,
      background: `linear-gradient(90deg, ${getBorderColor()} 0%, ${alpha(getBorderColor(), 0.7)} 100%)`,
      borderRadius: `${RADIUS.xxl}px ${RADIUS.xxl}px 0 0`,
      boxShadow: `0 4px 12px ${alpha(getBorderColor(), 0.3)}`,
    },
  };
});

const CompletionCircle = styled(Box)(({ completion, theme }) => {
  const getColor = () => {
    if (completion >= 80) return COLORS.success.main;
    if (completion >= 50) return COLORS.warning.main;
    return COLORS.error.main;
  };

  return {
    width: 80,
    height: 80,
    borderRadius: '50%',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `conic-gradient(${getColor()} ${completion * 3.6}deg, ${alpha(getColor(), 0.12)} 0deg)`,
    transition: 'all 0.4s ease',
    boxShadow: `0 8px 24px ${alpha(getColor(), 0.25)}`,
    '&::before': {
      content: '""',
      position: 'absolute',
      width: 64,
      height: 64,
      borderRadius: '50%',
      backgroundColor: theme.palette.background.paper,
      boxShadow: `inset 0 2px 8px ${alpha('#000', 0.05)}`,
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      width: 90,
      height: 90,
      borderRadius: '50%',
      border: `2px solid ${alpha(getColor(), 0.15)}`,
      animation: `${ripple} 2s infinite`,
    },
  };
});

const SearchBar = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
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

const AutoSaveIndicator = styled(Chip)(({ theme, saving }) => ({
  animation: saving ? `${pulse} 1.5s ease-in-out infinite` : 'none',
  backgroundColor: saving ? alpha(COLORS.info.main, 0.12) : alpha(COLORS.success.main, 0.12),
  color: saving ? COLORS.info.main : COLORS.success.main,
  fontWeight: 800,
  height: 32,
  fontSize: '0.8rem',
  borderRadius: RADIUS.md,
  border: `2px solid ${saving ? alpha(COLORS.info.main, 0.3) : alpha(COLORS.success.main, 0.3)}`,
  boxShadow: saving ? `0 4px 12px ${alpha(COLORS.info.main, 0.2)}` : 'none',
}));

const FilterButton = styled(Button)(({ theme, selected }) => ({
  borderRadius: RADIUS.lg,
  padding: theme.spacing(1.5, 3),
  fontWeight: 700,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: selected ? GRADIENTS.primary : alpha(COLORS.gray[200], 0.5),
  color: selected ? '#fff' : COLORS.gray[700],
  border: `2px solid ${selected ? 'transparent' : 'transparent'}`,
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  '&:hover': {
    background: selected ? GRADIENTS.primary : alpha(COLORS.primary.main, 0.12),
    color: selected ? '#fff' : COLORS.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: selected ? SHADOWS.lg : SHADOWS.md,
  },
}));

const ActionButton = styled(Button)(({ theme, gradient }) => ({
  borderRadius: RADIUS.lg,
  padding: theme.spacing(1.5, 3.5),
  fontWeight: 800,
  fontSize: '0.9rem',
  textTransform: 'none',
  background: gradient || GRADIENTS.primary,
  color: '#fff',
  boxShadow: SHADOWS.md,
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  border: '2px solid rgba(255, 255, 255, 0.3)',
  '&:hover': {
    transform: 'translateY(-4px) scale(1.05)',
    boxShadow: SHADOWS.xl,
    filter: 'brightness(1.1)',
  },
}));

const CompletionBadge = styled(Chip)(({ theme, level }) => {
  const colors = {
    high: { bg: COLORS.success.main, text: '#fff' },
    medium: { bg: COLORS.warning.main, text: '#fff' },
    low: { bg: COLORS.error.main, text: '#fff' },
  };
  const color = colors[level] || colors.medium;

  return {
    height: 36,
    fontSize: '0.85rem',
    fontWeight: 900,
    borderRadius: RADIUS.md,
    background: `linear-gradient(135deg, ${color.bg} 0%, ${alpha(color.bg, 0.8)} 100%)`,
    color: color.text,
    border: `2px solid rgba(255, 255, 255, 0.4)`,
    boxShadow: `0 8px 20px ${alpha(color.bg, 0.35)}`,
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  };
});

const SectionIndicator = styled(Box)(({ theme, completed }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  background: completed ? COLORS.success.main : alpha(COLORS.gray[400], 0.3),
  border: `2px solid ${completed ? COLORS.success.light : COLORS.gray[300]}`,
  transition: 'all 0.3s ease',
  boxShadow: completed ? `0 0 12px ${alpha(COLORS.success.main, 0.5)}` : 'none',
  position: 'relative',
  '&::after': completed ? {
    content: '""',
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: '50%',
    border: `2px solid ${alpha(COLORS.success.main, 0.3)}`,
    top: -6,
    left: -6,
    animation: `${ripple} 2s infinite`,
  } : {},
}));

const MissingFieldTag = styled(Chip)(({ theme }) => ({
  height: 28,
  fontSize: '0.75rem',
  fontWeight: 700,
  borderRadius: RADIUS.sm,
  backgroundColor: alpha(COLORS.error.main, 0.12),
  color: COLORS.error.dark,
  border: `1px solid ${alpha(COLORS.error.main, 0.25)}`,
  '& .MuiChip-icon': {
    color: COLORS.error.main,
    fontSize: 16,
  },
}));

const HeaderIcon = styled(Box)(({ theme }) => ({
  width: 72,
  height: 72,
  borderRadius: RADIUS.xl,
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
    borderRadius: RADIUS.xl,
    background: `conic-gradient(from 180deg, transparent 0deg, ${alpha(COLORS.primary.main, 0.3)} 180deg, transparent 360deg)`,
    animation: `${rotate} 4s linear infinite`,
    zIndex: -1,
  },
}));

const InfoAlert = styled(Alert)(({ theme }) => ({
  borderRadius: RADIUS.xl,
  backgroundColor: alpha(COLORS.info.main, 0.08),
  border: `2px solid ${alpha(COLORS.info.main, 0.2)}`,
  backdropFilter: 'blur(10px)',
  '& .MuiAlert-icon': {
    color: COLORS.info.main,
  },
}));

const ListViewCard = styled(Paper)(({ theme, selected }) => ({
  padding: theme.spacing(3),
  borderRadius: RADIUS.xl,
  border: `2px solid ${selected ? COLORS.primary.main : 'transparent'}`,
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(20px)',
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  animation: `${slideIn} 0.5s ease-out`,
  animationFillMode: 'both',
  '&:hover': {
    boxShadow: SHADOWS.lg,
    transform: 'translateX(8px)',
    borderColor: alpha(COLORS.primary.main, 0.5),
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================
const DraftJobs = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [drafts, setDrafts] = useState([]);
  const [filteredDrafts, setFilteredDrafts] = useState([]);
  const [selectedDrafts, setSelectedDrafts] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDraft, setSelectedDraft] = useState(null);
  const [publishDialog, setPublishDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [templateDialog, setTemplateDialog] = useState(false);
  const [detailsDialog, setDetailsDialog] = useState(false);
  const [bulkActionAnchor, setBulkActionAnchor] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterBy, setFilterBy] = useState('all');
  const [autoSaving, setAutoSaving] = useState({});

  const [statistics, setStatistics] = useState({
    total: 0,
    almostComplete: 0,
    needsWork: 0,
    avgCompletion: 0,
    lastEdited: null,
    autoSaved: 0,
  });

  // Load Drafts
  useEffect(() => {
    loadDrafts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [drafts, searchQuery, sortBy, filterBy]);

  const loadDrafts = async () => {
    setLoading(true);
    setTimeout(() => {
      const mockDrafts = [
        {
          id: 1,
          title: 'Senior Full Stack Developer',
          department: 'Engineering',
          location: 'San Francisco, CA',
          remote: true,
          type: 'Full-time',
          salary: { min: 140000, max: 180000 },
          experience: 'Senior',
          completionPercentage: 92,
          lastEdited: new Date('2025-12-05T10:30:00'),
          createdDate: new Date('2025-12-03'),
          autoSaved: true,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department', 'location'] },
            jobDetails: { completed: true, fields: ['description', 'responsibilities'] },
            requirements: { completed: true, fields: ['skills', 'experience'] },
            compensation: { completed: true, fields: ['salary', 'benefits'] },
            additional: { completed: true, fields: ['deadline'] },
          },
          missingFields: ['team_size'],
          skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
          description: 'We are looking for an experienced Full Stack developer...',
          status: 'draft',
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
          salary: { min: 150000, max: 190000 },
          experience: 'Senior',
          completionPercentage: 78,
          lastEdited: new Date('2025-12-04T15:45:00'),
          createdDate: new Date('2025-12-02'),
          autoSaved: true,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department', 'location'] },
            jobDetails: { completed: true, fields: ['description'] },
            requirements: { completed: true, fields: ['skills'] },
            compensation: { completed: true, fields: ['salary'] },
            additional: { completed: false, fields: [] },
          },
          missingFields: ['benefits', 'experience_level', 'responsibilities'],
          skills: ['Product Strategy', 'Agile', 'Roadmap Planning'],
          description: 'Join our product team...',
          status: 'draft',
          company: 'InnovateCo',
          logo: 'IC',
        },
        {
          id: 3,
          title: 'Lead UX Designer',
          department: 'Design',
          location: 'New York, NY',
          remote: false,
          type: 'Full-time',
          salary: { min: 110000, max: 145000 },
          experience: 'Mid-level',
          completionPercentage: 45,
          lastEdited: new Date('2025-12-03T09:20:00'),
          createdDate: new Date('2025-12-01'),
          autoSaved: false,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department'] },
            jobDetails: { completed: false, fields: [] },
            requirements: { completed: false, fields: [] },
            compensation: { completed: true, fields: ['salary'] },
            additional: { completed: false, fields: [] },
          },
          missingFields: ['location', 'description', 'responsibilities', 'skills', 'benefits', 'experience'],
          skills: ['Figma', 'User Research'],
          description: '',
          status: 'draft',
          company: 'DesignHub',
          logo: 'DH',
        },
        {
          id: 4,
          title: 'Senior Data Scientist',
          department: 'Analytics',
          location: 'Austin, TX',
          remote: true,
          type: 'Full-time',
          salary: { min: 130000, max: 170000 },
          experience: 'Senior',
          completionPercentage: 88,
          lastEdited: new Date('2025-12-05T14:10:00'),
          createdDate: new Date('2025-12-04'),
          autoSaved: true,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department', 'location'] },
            jobDetails: { completed: true, fields: ['description', 'responsibilities'] },
            requirements: { completed: true, fields: ['skills', 'experience'] },
            compensation: { completed: true, fields: ['salary', 'benefits'] },
            additional: { completed: false, fields: [] },
          },
          missingFields: ['team_structure', 'interview_process'],
          skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow'],
          description: 'Analyze complex data and build predictive models...',
          status: 'draft',
          company: 'DataTech',
          logo: 'DT',
        },
        {
          id: 5,
          title: 'DevOps Engineer',
          department: 'Engineering',
          location: 'Seattle, WA',
          remote: true,
          type: 'Contract',
          salary: { min: 120000, max: 155000 },
          experience: 'Mid-level',
          completionPercentage: 62,
          lastEdited: new Date('2025-12-02T11:30:00'),
          createdDate: new Date('2025-11-30'),
          autoSaved: true,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department', 'location'] },
            jobDetails: { completed: true, fields: ['description'] },
            requirements: { completed: false, fields: [] },
            compensation: { completed: true, fields: ['salary'] },
            additional: { completed: false, fields: [] },
          },
          missingFields: ['responsibilities', 'required_skills', 'benefits'],
          skills: ['Docker', 'Kubernetes', 'AWS'],
          description: 'Maintain and improve our infrastructure...',
          status: 'draft',
          company: 'CloudSys',
          logo: 'CS',
        },
        {
          id: 6,
          title: 'Marketing Manager',
          department: 'Marketing',
          location: 'Los Angeles, CA',
          remote: false,
          type: 'Full-time',
          salary: { min: 105000, max: 140000 },
          experience: 'Senior',
          completionPercentage: 85,
          lastEdited: new Date('2025-12-01T16:50:00'),
          createdDate: new Date('2025-11-29'),
          autoSaved: true,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department', 'location'] },
            jobDetails: { completed: true, fields: ['description', 'responsibilities'] },
            requirements: { completed: true, fields: ['skills', 'experience'] },
            compensation: { completed: true, fields: ['salary'] },
            additional: { completed: false, fields: [] },
          },
          missingFields: ['benefits', 'team_structure'],
          skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics'],
          description: 'Lead our marketing efforts...',
          status: 'draft',
          company: 'BrandCo',
          logo: 'BC',
        },
        {
          id: 7,
          title: 'Sales Executive',
          department: 'Sales',
          location: 'Chicago, IL',
          remote: false,
          type: 'Full-time',
          salary: { min: 90000, max: 140000 },
          experience: 'Entry-level',
          completionPercentage: 38,
          lastEdited: new Date('2025-11-30T08:15:00'),
          createdDate: new Date('2025-11-28'),
          autoSaved: false,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department'] },
            jobDetails: { completed: false, fields: [] },
            requirements: { completed: false, fields: [] },
            compensation: { completed: false, fields: [] },
            additional: { completed: false, fields: [] },
          },
          missingFields: ['location', 'description', 'responsibilities', 'skills', 'salary', 'benefits'],
          skills: [],
          description: '',
          status: 'draft',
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
          salary: { min: 125000, max: 160000 },
          experience: 'Mid-level',
          completionPercentage: 95,
          lastEdited: new Date('2025-12-05T12:00:00'),
          createdDate: new Date('2025-12-03'),
          autoSaved: true,
          sections: {
            basicInfo: { completed: true, fields: ['title', 'department', 'location'] },
            jobDetails: { completed: true, fields: ['description', 'responsibilities'] },
            requirements: { completed: true, fields: ['skills', 'experience'] },
            compensation: { completed: true, fields: ['salary', 'benefits'] },
            additional: { completed: true, fields: ['deadline'] },
          },
          missingFields: [],
          skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
          description: 'Build scalable backend services...',
          status: 'draft',
          company: 'BackendTech',
          logo: 'BT',
        },
      ];

      setDrafts(mockDrafts);
      calculateStatistics(mockDrafts);
      setLoading(false);
    }, 1000);
  };

  const calculateStatistics = (draftList) => {
    const stats = {
      total: draftList.length,
      almostComplete: draftList.filter((d) => d.completionPercentage >= 80).length,
      needsWork: draftList.filter((d) => d.completionPercentage < 50).length,
      avgCompletion: Math.round(draftList.reduce((sum, d) => sum + d.completionPercentage, 0) / draftList.length) || 0,
      lastEdited: draftList.length > 0 ? draftList[0].lastEdited : null,
      autoSaved: draftList.filter((d) => d.autoSaved).length,
    };
    setStatistics(stats);
  };

  const applyFilters = () => {
    let filtered = [...drafts];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (draft) =>
          draft.title.toLowerCase().includes(query) ||
          draft.department.toLowerCase().includes(query) ||
          draft.company.toLowerCase().includes(query)
      );
    }

    if (filterBy === 'incomplete') {
      filtered = filtered.filter((d) => d.completionPercentage < 100);
    } else if (filterBy === 'almostDone') {
      filtered = filtered.filter((d) => d.completionPercentage >= 80);
    } else if (filterBy === 'needsWork') {
      filtered = filtered.filter((d) => d.completionPercentage < 50);
    }

    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.lastEdited - a.lastEdited);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.createdDate - b.createdDate);
        break;
      case 'completion':
        filtered.sort((a, b) => b.completionPercentage - a.completionPercentage);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    setFilteredDrafts(filtered);
  };

  const getCompletionLevel = (percentage) => {
    if (percentage >= 80) return 'high';
    if (percentage >= 50) return 'medium';
    return 'low';
  };

  const getCompletionLabel = (percentage) => {
    if (percentage >= 80) return 'Almost Done';
    if (percentage >= 50) return 'In Progress';
    return 'Needs Work';
  };

  const formatLastEdited = (date) => {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Stack spacing={3} alignItems="center">
          <CircularProgress size={80} thickness={4} sx={{ color: COLORS.primary.main }} />
          <Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
            Loading Draft Jobs...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <ContentWrapper maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3, animation: `${fadeInUp} 0.6s ease-out` }}>
          <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
            <Link underline="hover" sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', color: COLORS.gray[600], fontWeight: 600, fontSize: '0.9rem', '&:hover': { color: COLORS.primary.main } }}>
              <Home sx={{ mr: 0.5, fontSize: 20 }} />
              Dashboard
            </Link>
            <Typography sx={{ display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: '0.9rem', color: COLORS.primary.main }}>
              <DraftsOutlined sx={{ mr: 0.5, fontSize: 20 }} />
              Draft Jobs
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <Box sx={{ mb: 5, animation: `${fadeInUp} 0.6s ease-out 0.1s`, animationFillMode: 'both' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={3}>
            <Stack direction="row" alignItems="center" spacing={3}>
              <HeaderIcon>
                <DraftsOutlined />
              </HeaderIcon>
              <Box>
                <Typography variant="h3" sx={{ fontWeight: 900, color: COLORS.gray[800], letterSpacing: '-0.8px', lineHeight: 1.2 }}>
                  Draft Jobs
                </Typography>
                <Typography variant="body1" sx={{ color: COLORS.gray[500], mt: 0.8, fontWeight: 600 }}>
                  Continue working on your {statistics.total} unpublished job postings
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<Refresh />} onClick={loadDrafts} sx={{ borderRadius: RADIUS.lg, borderWidth: 2, fontWeight: 700, '&:hover': { borderWidth: 2 } }}>
                Refresh
              </Button>
              <ActionButton startIcon={<Add />}>
                New Draft
              </ActionButton>
            </Stack>
          </Stack>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { label: 'Total Drafts', value: statistics.total, icon: <DraftsOutlined />, gradient: GRADIENTS.primary, delay: 0 },
            { label: 'Almost Complete', value: statistics.almostComplete, icon: <CheckCircle />, gradient: GRADIENTS.success, delay: 0.1 },
            { label: 'Needs Work', value: statistics.needsWork, icon: <Warning />, gradient: GRADIENTS.warning, delay: 0.2 },
            { label: 'Avg. Completion', value: `${statistics.avgCompletion}%`, icon: <Speed />, gradient: GRADIENTS.info, delay: 0.3 },
          ].map((stat, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Zoom in timeout={600 + stat.delay * 100}>
                <StatCard gradient={stat.gradient} sx={{ animationDelay: `${stat.delay}s` }}>
                  <Stack spacing={2}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Box sx={{ fontSize: 36, opacity: 0.9 }}>
                        {stat.icon}
                      </Box>
                      <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 700 }}>
                        {stat.label}
                      </Typography>
                    </Stack>
                    <Typography variant="h3" sx={{ fontWeight: 900, position: 'relative', zIndex: 1, animation: `${countUp} 0.8s ease-out` }}>
                      {stat.value}
                    </Typography>
                  </Stack>
                </StatCard>
              </Zoom>
            </Grid>
          ))}
        </Grid>

        {/* Info Alert */}
        <InfoAlert severity="info" icon={<AutoAwesome />} sx={{ mb: 4, animation: `${fadeInUp} 0.7s ease-out 0.4s`, animationFillMode: 'both' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 800, mb: 0.5 }}>
                AI Auto-save Enabled
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                Your changes are automatically saved every 2 minutes • {statistics.autoSaved} drafts auto-saved
              </Typography>
            </Box>
            <AutoSaveIndicator label={`${statistics.autoSaved} Auto-saved`} icon={<CloudDone sx={{ fontSize: 18 }} />} />
          </Stack>
        </InfoAlert>

        {/* Search, Filter, Sort Bar */}
        <GlassCard sx={{ p: 4, mb: 4, animation: `${fadeInUp} 0.7s ease-out 0.5s`, animationFillMode: 'both' }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <SearchBar
                fullWidth
                placeholder="Search drafts by title, department, or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: COLORS.gray[400] }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <Close />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12} sm={4} md={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ fontWeight: 700 }}>Filter By</InputLabel>
                <Select
                  value={filterBy}
                  label="Filter By"
                  onChange={(e) => setFilterBy(e.target.value)}
                  sx={{ borderRadius: RADIUS.lg, fontWeight: 700 }}
                >
                  <MenuItem value="all">All Drafts</MenuItem>
                  <MenuItem value="almostDone">Almost Done (80%+)</MenuItem>
                  <MenuItem value="needsWork">Needs Work (&lt;50%)</MenuItem>
                  <MenuItem value="incomplete">Incomplete</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4} md={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ fontWeight: 700 }}>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ borderRadius: RADIUS.lg, fontWeight: 700 }}
                >
                  <MenuItem value="recent">Recently Edited</MenuItem>
                  <MenuItem value="oldest">Oldest First</MenuItem>
                  <MenuItem value="completion">Completion %</MenuItem>
                  <MenuItem value="title">Title (A-Z)</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4} md={2}>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, v) => v && setViewMode(v)}
                fullWidth
                sx={{
                  '& .MuiToggleButton-root': {
                    borderRadius: RADIUS.md,
                    fontWeight: 700,
                    border: 'none',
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
              </ToggleButtonGroup>
            </Grid>
          </Grid>

          {selectedDrafts.length > 0 && (
            <Box sx={{ mt: 3, pt: 3, borderTop: `2px dashed ${alpha(COLORS.gray[300], 0.5)}` }}>
              <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                <Typography variant="body1" sx={{ fontWeight: 700, color: COLORS.gray[700] }}>
                  {selectedDrafts.length} selected
                </Typography>
                <ActionButton size="small" gradient={GRADIENTS.secondary} onClick={(e) => setBulkActionAnchor(e.currentTarget)}>
                  Bulk Actions
                </ActionButton>
                <Button size="small" onClick={() => setSelectedDrafts([])} sx={{ fontWeight: 700, borderRadius: RADIUS.md }}>
                  Clear Selection
                </Button>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Results Count */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="body1" sx={{ fontWeight: 700, color: COLORS.gray[600] }}>
            Showing {filteredDrafts.length} of {drafts.length} drafts
          </Typography>
        </Box>

        {/* Draft Listings - Grid View */}
        {viewMode === 'grid' && (
          <Grid container spacing={4}>
            {filteredDrafts.map((draft, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={draft.id}>
                <DraftCard completion={draft.completionPercentage} sx={{ animationDelay: `${index * 0.05}s` }}>
                  <CardContent sx={{ pb: 2 }}>
                    {/* Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
                      <Checkbox
                        checked={selectedDrafts.includes(draft.id)}
                        onChange={() => setSelectedDrafts(prev => prev.includes(draft.id) ? prev.filter(id => id !== draft.id) : [...prev, draft.id])}
                        size="small"
                      />
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        {draft.autoSaved && (
                          <Tooltip title="Auto-saved">
                            <CloudDone sx={{ fontSize: 18, color: COLORS.success.main }} />
                          </Tooltip>
                        )}
                        <IconButton size="small" onClick={(e) => { setAnchorEl(e.currentTarget); setSelectedDraft(draft); }}>
                          <MoreVert />
                        </IconButton>
                      </Stack>
                    </Stack>

                    {/* Completion Circle */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                      <CompletionCircle completion={draft.completionPercentage} className="completion-badge">
                        <Typography variant="h5" sx={{ fontWeight: 900, position: 'relative', zIndex: 1 }}>
                          {draft.completionPercentage}%
                        </Typography>
                      </CompletionCircle>
                    </Box>

                    {/* Completion Badge */}
                    <Box sx={{ textAlign: 'center', mb: 2.5 }}>
                      <CompletionBadge label={getCompletionLabel(draft.completionPercentage)} level={getCompletionLevel(draft.completionPercentage)} />
                    </Box>

                    {/* Job Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        mb: 1.5,
                        textAlign: 'center',
                        minHeight: 50,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        color: COLORS.gray[800],
                      }}
                    >
                      {draft.title}
                    </Typography>

                    {/* Company */}
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} sx={{ mb: 2.5 }}>
                      <Avatar
                        sx={{
                          width: 28,
                          height: 28,
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          background: GRADIENTS.primary,
                        }}
                      >
                        {draft.logo}
                      </Avatar>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: COLORS.gray[600] }}>
                        {draft.company}
                      </Typography>
                    </Stack>

                    {/* Details */}
                    <Stack spacing={1.5} sx={{ mb: 2.5 }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Category sx={{ fontSize: 18, color: COLORS.gray[400] }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                          {draft.department}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <AccessTime sx={{ fontSize: 18, color: COLORS.gray[400] }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                          {formatLastEdited(draft.lastEdited)}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <ErrorOutline sx={{ fontSize: 18, color: COLORS.error.main }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.error.main }}>
                          {draft.missingFields.length} missing fields
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Progress Bar */}
                    <Box sx={{ mb: 2.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={draft.completionPercentage}
                        sx={{
                          height: 8,
                          borderRadius: RADIUS.full,
                          bgcolor: alpha(COLORS.gray[300], 0.2),
                          '& .MuiLinearProgress-bar': {
                            borderRadius: RADIUS.full,
                            background: draft.completionPercentage >= 80 ? GRADIENTS.success : draft.completionPercentage >= 50 ? GRADIENTS.warning : GRADIENTS.error,
                          },
                        }}
                      />
                    </Box>

                    {/* Section Indicators */}
                    <Stack direction="row" spacing={1.5} justifyContent="center" flexWrap="wrap">
                      {Object.entries(draft.sections).map(([key, section]) => (
                        <Tooltip key={key} title={key.replace(/([A-Z])/g, ' $1').trim()}>
                          <SectionIndicator completed={section.completed} />
                        </Tooltip>
                      ))}
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ px: 2.5, pb: 2.5 }}>
                    <Stack spacing={1.5} sx={{ width: '100%' }}>
                      <ActionButton
                        fullWidth
                        startIcon={<Edit />}
                        onClick={() => console.log('Edit', draft.id)}
                      >
                        Continue Editing
                      </ActionButton>
                      {draft.completionPercentage >= 80 && (
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<Publish />}
                          onClick={() => { setSelectedDraft(draft); setPublishDialog(true); }}
                          sx={{
                            borderRadius: RADIUS.lg,
                            borderWidth: 2,
                            fontWeight: 800,
                            borderColor: COLORS.success.main,
                            color: COLORS.success.main,
                            '&:hover': {
                              borderWidth: 2,
                              background: alpha(COLORS.success.main, 0.08),
                            },
                          }}
                        >
                          Publish Now
                        </Button>
                      )}
                    </Stack>
                  </CardActions>
                </DraftCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Draft Listings - List View */}
        {viewMode === 'list' && (
          <Stack spacing={3}>
            {filteredDrafts.map((draft, index) => (
              <ListViewCard key={draft.id} selected={selectedDrafts.includes(draft.id)} sx={{ animationDelay: `${index * 0.05}s` }}>
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs="auto">
                    <Checkbox
                      checked={selectedDrafts.includes(draft.id)}
                      onChange={() => setSelectedDrafts(prev => prev.includes(draft.id) ? prev.filter(id => id !== draft.id) : [...prev, draft.id])}
                    />
                  </Grid>

                  <Grid item xs="auto">
                    <CompletionCircle completion={draft.completionPercentage}>
                      <Typography variant="body1" sx={{ fontWeight: 900, position: 'relative', zIndex: 1 }}>
                        {draft.completionPercentage}%
                      </Typography>
                    </CompletionCircle>
                  </Grid>

                  <Grid item xs>
                    <Stack spacing={1.5}>
                      <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap">
                        <Typography variant="h6" sx={{ fontWeight: 800, color: COLORS.gray[800] }}>
                          {draft.title}
                        </Typography>
                        <CompletionBadge label={getCompletionLabel(draft.completionPercentage)} level={getCompletionLevel(draft.completionPercentage)} />
                        {draft.autoSaved && (
                          <AutoSaveIndicator label="Auto-saved" icon={<CloudDone sx={{ fontSize: 16 }} />} />
                        )}
                      </Stack>

                      <Stack direction="row" spacing={3} flexWrap="wrap">
                        <Stack direction="row" spacing={0.8} alignItems="center">
                          <Business sx={{ fontSize: 18, color: COLORS.gray[400] }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                            {draft.company}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={0.8} alignItems="center">
                          <Category sx={{ fontSize: 18, color: COLORS.gray[400] }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                            {draft.department}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={0.8} alignItems="center">
                          <AccessTime sx={{ fontSize: 18, color: COLORS.gray[400] }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.gray[600] }}>
                            {formatLastEdited(draft.lastEdited)}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={0.8} alignItems="center">
                          <ErrorOutline sx={{ fontSize: 18, color: COLORS.error.main }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: COLORS.error.main }}>
                            {draft.missingFields.length} missing
                          </Typography>
                        </Stack>
                      </Stack>

                      <Box sx={{ maxWidth: 500 }}>
                        <LinearProgress
                          variant="determinate"
                          value={draft.completionPercentage}
                          sx={{
                            height: 8,
                            borderRadius: RADIUS.full,
                            bgcolor: alpha(COLORS.gray[300], 0.2),
                            '& .MuiLinearProgress-bar': {
                              borderRadius: RADIUS.full,
                              background: draft.completionPercentage >= 80 ? GRADIENTS.success : draft.completionPercentage >= 50 ? GRADIENTS.warning : GRADIENTS.error,
                            },
                          }}
                        />
                      </Box>
                    </Stack>
                  </Grid>

                  <Grid item xs="auto">
                    <Stack direction="row" spacing={1.5}>
                      <ActionButton startIcon={<Edit />} onClick={() => console.log('Edit', draft.id)}>
                        Edit
                      </ActionButton>
                      {draft.completionPercentage >= 80 && (
                        <Button
                          variant="outlined"
                          startIcon={<Publish />}
                          onClick={() => { setSelectedDraft(draft); setPublishDialog(true); }}
                          sx={{
                            borderRadius: RADIUS.lg,
                            borderWidth: 2,
                            fontWeight: 800,
                            borderColor: COLORS.success.main,
                            color: COLORS.success.main,
                            '&:hover': {
                              borderWidth: 2,
                              background: alpha(COLORS.success.main, 0.08),
                            },
                          }}
                        >
                          Publish
                        </Button>
                      )}
                      <IconButton onClick={(e) => { setAnchorEl(e.currentTarget); setSelectedDraft(draft); }}>
                        <MoreVert />
                      </IconButton>
                    </Stack>
                  </Grid>
                </Grid>
              </ListViewCard>
            ))}
          </Stack>
        )}

        {/* Empty State */}
        {filteredDrafts.length === 0 && (
          <GlassCard sx={{ p: 8, textAlign: 'center' }}>
            <DraftsOutlined sx={{ fontSize: 100, color: COLORS.gray[300], mb: 3 }} />
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, color: COLORS.gray[800] }}>
              No Draft Jobs Found
            </Typography>
            <Typography variant="body1" sx={{ color: COLORS.gray[600], mb: 4, fontWeight: 600 }}>
              {searchQuery || filterBy !== 'all' ? 'Try adjusting your filters or search query' : "You don't have any draft jobs yet"}
            </Typography>
            <ActionButton startIcon={<Add />}>
              Create New Draft
            </ActionButton>
          </GlassCard>
        )}
      </ContentWrapper>

      {/* Draft Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        PaperProps={{ sx: { borderRadius: RADIUS.xl, minWidth: 240, boxShadow: SHADOWS.xl } }}
      >
        <MenuItem onClick={() => console.log('Edit')}>
          <ListItemIcon><Edit fontSize="small" /></ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontWeight: 700 }}>Continue Editing</ListItemText>
        </MenuItem>
        {selectedDraft?.completionPercentage >= 80 && (
          <MenuItem onClick={() => { setPublishDialog(true); setAnchorEl(null); }}>
            <ListItemIcon><Publish fontSize="small" sx={{ color: COLORS.success.main }} /></ListItemIcon>
            <ListItemText primaryTypographyProps={{ fontWeight: 700, color: COLORS.success.main }}>Publish Job</ListItemText>
          </MenuItem>
        )}
        <MenuItem onClick={() => setDetailsDialog(true)}>
          <ListItemIcon><Visibility fontSize="small" /></ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontWeight: 700 }}>View Details</ListItemText>
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={() => console.log('Duplicate')}>
          <ListItemIcon><ContentCopy fontSize="small" /></ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontWeight: 700 }}>Duplicate</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => setTemplateDialog(true)}>
          <ListItemIcon><SaveAs fontSize="small" /></ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontWeight: 700 }}>Save as Template</ListItemText>
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={() => { setDeleteDialog(true); setAnchorEl(null); }} sx={{ color: COLORS.error.main }}>
          <ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontWeight: 700 }}>Delete Draft</ListItemText>
        </MenuItem>
      </Menu>
    </PageContainer>
  );
};

export default DraftJobs;

// Note: This is the Draft Jobs component. 
// The Active Jobs component has been created separately as ActiveJobs_Premium.jsx