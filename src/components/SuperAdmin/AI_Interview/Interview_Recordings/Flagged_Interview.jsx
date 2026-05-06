/**
 * ============================================================
 * 🚩 FLAGGED INTERVIEWS - SUPER ADMIN AI INTERVIEWS
 * ============================================================
 * Complete flagged recordings management with:
 * - Flag categories and severity levels
 * - Evidence panel with timestamps
 * - Review workflow and decision system
 * - AI confidence scoring
 * - Multiple flag types (Behavior/Policy/Quality/AI)
 * - Admin assignment and investigation
 * - Accept/Reject/Escalate actions
 * - Detailed review modal
 * - Communication tools
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Badge, Dialog, DialogTitle, DialogContent,
  DialogActions, Divider, List, ListItem, ListItemText, ListItemAvatar, Tooltip,
  Card, CardContent, CardActions, Accordion, AccordionSummary, AccordionDetails,
  Alert, AlertTitle, Snackbar, Drawer, FormControlLabel, Radio, RadioGroup,
  LinearProgress, Stepper, Step, StepLabel, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, MenuItem, Select, FormControl, InputLabel,
  Tabs, Tab,
} from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineContent, TimelineDot, TimelineOppositeContent,
} from '@mui/lab';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Flag, Warning, Error as ErrorIcon, CheckCircle, Block, Visibility, Schedule,
  PlayArrow, Close, ExpandMore, Person, Business, CalendarToday, AccessTime,
  Assignment, Send, Delete, Edit, MoreVert, Search, FilterList, Refresh,
  CloudDownload, Assessment, Psychology, Security, Videocam, Mic, ScreenShare,
  RemoveRedEye, Notifications, Email, Sms, PersonOff, VideoLibrary, Description,
  TrendingUp, CheckBox, Report, AccountCircle, AdminPanelSettings, Speed,
  Headset, NavigateNext, Comment, AttachFile, InfoOutlined, DoneAll, HourglassEmpty,
  PriorityHigh, Category, LocalOffer, GraphicEq, Image, Analytics, CompareArrows,
  Timeline as TimelineIcon, Ballot, InsertChart, Science, VerifiedUser,
} from '@mui/icons-material';

// Design System (Same as AllRecordings)
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.5}`;
const shake = keyframes`0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}`;

const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', bg: 'rgba(6,182,212,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8' },
  background: { default: '#0a0a0f', paper: '#1a1a2e', secondary: '#16162a' },
  border: { main: 'rgba(255,255,255,0.1)', light: 'rgba(255,255,255,0.05)' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  critical: 'linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%)',
};

const RADIUS = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 };

// Styled Components
const PageContainer = styled(Box)({
  minHeight: '100vh',
  background: COLORS.background.default,
  padding: '24px 0',
});

const PageHeader = styled(Box)({
  background: `linear-gradient(135deg, ${COLORS.background.paper} 0%, ${COLORS.background.secondary} 100%)`,
  borderRadius: RADIUS.xl,
  padding: '32px',
  marginBottom: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(239,68,68,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: color,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
  },
}));

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const FlaggedCard = styled(Card)(({ severity }) => {
  const getSeverityColor = () => {
    if (severity === 'critical') return COLORS.error.dark;
    if (severity === 'high') return COLORS.error.main;
    if (severity === 'medium') return COLORS.warning.main;
    return COLORS.info.main;
  };
  const color = getSeverityColor();
  
  return {
    background: COLORS.background.paper,
    borderRadius: RADIUS.lg,
    border: `2px solid ${color}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      background: color,
    },
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: `0 12px 24px ${alpha(color, 0.25)}`,
    },
  };
});

const SeverityBadge = styled(Chip)(({ severity }) => {
  const getSeverityConfig = () => {
    if (severity === 'critical') return { color: COLORS.error.dark, bg: alpha(COLORS.error.dark, 0.15), icon: '🔴' };
    if (severity === 'high') return { color: COLORS.error.main, bg: alpha(COLORS.error.main, 0.15), icon: '🟠' };
    if (severity === 'medium') return { color: COLORS.warning.main, bg: alpha(COLORS.warning.main, 0.15), icon: '🟡' };
    return { color: COLORS.info.main, bg: alpha(COLORS.info.main, 0.15), icon: '🔵' };
  };
  const config = getSeverityConfig();
  
  return {
    height: 28,
    borderRadius: RADIUS.sm,
    fontWeight: 700,
    fontSize: '0.75rem',
    background: config.bg,
    color: config.color,
    border: `1px solid ${alpha(config.color, 0.3)}`,
    animation: severity === 'critical' ? `${pulse} 2s infinite` : 'none',
  };
});

const StatusChip = styled(Chip)(({ status }) => {
  const getColor = () => {
    if (status === 'resolved') return COLORS.success.main;
    if (status === 'in-review') return COLORS.warning.main;
    if (status === 'pending') return COLORS.info.main;
    return COLORS.error.main;
  };
  const color = getColor();
  
  return {
    height: 26,
    borderRadius: RADIUS.sm,
    fontWeight: 600,
    fontSize: '0.75rem',
    background: alpha(color, 0.1),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
  };
});

const ConfidenceBar = styled(Box)(({ confidence }) => ({
  width: '100%',
  height: 8,
  borderRadius: RADIUS.xs,
  background: COLORS.background.secondary,
  overflow: 'hidden',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: `${confidence}%`,
    height: '100%',
    background: confidence >= 80 ? GRADIENTS.error : confidence >= 60 ? GRADIENTS.warning : GRADIENTS.success,
    transition: 'width 0.5s ease',
  },
}));

const EvidenceTimestamp = styled(Box)({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 12px',
  borderRadius: RADIUS.sm,
  background: alpha(COLORS.error.main, 0.15),
  border: `1px solid ${alpha(COLORS.error.main, 0.3)}`,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: alpha(COLORS.error.main, 0.25),
    transform: 'scale(1.05)',
  },
});

const ModernTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: RADIUS.md,
    background: COLORS.background.secondary,
    color: '#fff',
    '& fieldset': { borderColor: COLORS.border.main },
    '&:hover fieldset': { borderColor: COLORS.border.light },
    '&.Mui-focused fieldset': { borderColor: COLORS.primary.main, borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
  '& .MuiInputBase-input': { color: '#fff' },
});

const PrimaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.primary,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.primary.main, 0.3)}` },
});

const SecondaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  color: '#fff',
  border: `2px solid ${COLORS.border.main}`,
  '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
});

const DangerButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.error,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.error.main, 0.3)}` },
});

const WarningButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.warning,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.warning.main, 0.3)}` },
});

const FilterDrawer = styled(Drawer)({
  '& .MuiDrawer-paper': {
    width: 400,
    background: COLORS.background.paper,
    borderLeft: `1px solid ${COLORS.border.main}`,
  },
});

// Mock Data
const FLAG_CATEGORIES = {
  suspicious: {
    name: 'Suspicious Behavior',
    color: COLORS.error.main,
    icon: <Security />,
    types: [
      'Multiple Persons Detected',
      'Screen Sharing Detected',
      'Background Noise/Voices',
      'Eye Movement Patterns',
      'Tab Switching Detected',
      'Unusual Mouse Movement',
    ],
  },
  policy: {
    name: 'Policy Violations',
    color: COLORS.warning.main,
    icon: <Report />,
    types: [
      'Prohibited Content',
      'Inappropriate Language',
      'Harassment/Discrimination',
      'Cheating Detected',
      'Contract Violation',
    ],
  },
  quality: {
    name: 'Quality Issues',
    color: COLORS.info.main,
    icon: <Assessment />,
    types: [
      'Poor Video Quality',
      'Audio Problems',
      'Connection Issues',
      'Incomplete Recording',
      'Corrupted File',
    ],
  },
  ai: {
    name: 'AI Anomalies',
    color: COLORS.secondary.main,
    icon: <Psychology />,
    types: [
      'Unusual Response Patterns',
      'Copy-Paste Detected',
      'External Assistance Suspected',
      'AI-Generated Answers',
      'Coaching Detected',
    ],
  },
};

const generateMockFlaggedRecordings = () => {
  const candidates = ['Rajesh Kumar', 'Priya Sharma', 'Amit Patel'];
  const companies = ['TCS', 'Infosys', 'Wipro'];
  
  return [
    {
      id: 'REC-2024-0023',
      candidateName: candidates[0],
      candidateInitials: 'RK',
      companyName: companies[0],
      interviewType: 'AI-Powered',
      difficulty: 'Intermediate',
      duration: '42:15',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      flagReason: 'Multiple Persons Detected',
      flagCategory: 'suspicious',
      severity: 'critical',
      flaggedBy: 'AI System',
      flagDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      reviewStatus: 'pending',
      assignedTo: null,
      confidence: 95,
      evidenceCount: 8,
      evidenceTimestamps: ['12:34', '18:45', '24:12', '31:08', '35:22', '38:15', '40:03', '41:30'],
      aiScore: 8.7,
      description: 'AI detected multiple faces in the video feed at various timestamps. High confidence of proxy interview attempt.',
      evidenceDetails: [
        { time: '12:34', type: 'Face Detection', description: 'Secondary face detected in background', confidence: 92 },
        { time: '18:45', type: 'Voice Analysis', description: 'Different voice pattern detected', confidence: 88 },
        { time: '24:12', type: 'Face Detection', description: 'Primary face changed', confidence: 98 },
      ],
    },
    {
      id: 'REC-2024-0045',
      candidateName: candidates[1],
      candidateInitials: 'PS',
      companyName: companies[1],
      interviewType: 'Live Video',
      difficulty: 'Advanced',
      duration: '58:30',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      flagReason: 'Unusual Response Patterns',
      flagCategory: 'ai',
      severity: 'medium',
      flaggedBy: 'AI System',
      flagDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      reviewStatus: 'in-review',
      assignedTo: 'Admin Sarah',
      confidence: 78,
      evidenceCount: 5,
      evidenceTimestamps: ['15:20', '22:45', '34:10', '41:55', '52:18'],
      aiScore: 9.2,
      description: 'Candidate responses show unusual patterns consistent with AI-generated content. Multiple technical answers were perfect but lacked personal context.',
      evidenceDetails: [
        { time: '15:20', type: 'Text Analysis', description: 'AI-generated response pattern detected', confidence: 82 },
        { time: '22:45', type: 'Text Analysis', description: 'Identical phrasing to known AI models', confidence: 75 },
      ],
    },
    {
      id: 'REC-2024-0067',
      candidateName: candidates[2],
      candidateInitials: 'AP',
      companyName: companies[2],
      interviewType: 'Document-Based',
      difficulty: 'Basic',
      duration: '28:45',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      flagReason: 'Poor Video Quality',
      flagCategory: 'quality',
      severity: 'low',
      flaggedBy: 'System',
      flagDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      reviewStatus: 'pending',
      assignedTo: null,
      confidence: 65,
      evidenceCount: 3,
      evidenceTimestamps: ['05:12', '14:33', '23:45'],
      aiScore: 7.1,
      description: 'Video quality dropped below acceptable threshold multiple times. May require re-interview.',
      evidenceDetails: [
        { time: '05:12', type: 'Video Quality', description: 'Resolution dropped to 240p', confidence: 100 },
        { time: '14:33', type: 'Connection', description: 'Network interruption detected', confidence: 95 },
      ],
    },
  ];
};

const MOCK_FLAGGED = generateMockFlaggedRecordings();

// Main Component
const FlaggedInterviews = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedFlag, setSelectedFlag] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [reviewDecision, setReviewDecision] = useState('');
  const [reviewNotes, setReviewNotes] = useState('');
  const [selectedAction, setSelectedAction] = useState('');

  // Filters
  const [filters, setFilters] = useState({
    category: 'all',
    severity: 'all',
    status: 'all',
    assignedTo: 'all',
  });

  // Statistics
  const stats = useMemo(() => {
    const total = MOCK_FLAGGED.length;
    const pending = MOCK_FLAGGED.filter(f => f.reviewStatus === 'pending').length;
    const inReview = MOCK_FLAGGED.filter(f => f.reviewStatus === 'in-review').length;
    const resolved = MOCK_FLAGGED.filter(f => f.reviewStatus === 'resolved').length;
    const critical = MOCK_FLAGGED.filter(f => f.severity === 'critical').length;

    return { total, pending, inReview, resolved, critical };
  }, []);

  // Filtered Flags
  const filteredFlags = useMemo(() => {
    let filtered = [...MOCK_FLAGGED];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(f =>
        f.id.toLowerCase().includes(q) ||
        f.candidateName.toLowerCase().includes(q) ||
        f.companyName.toLowerCase().includes(q) ||
        f.flagReason.toLowerCase().includes(q)
      );
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter(f => f.flagCategory === filters.category);
    }

    if (filters.severity !== 'all') {
      filtered = filtered.filter(f => f.severity === filters.severity);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(f => f.reviewStatus === filters.status);
    }

    return filtered;
  }, [searchQuery, filters]);

  // Handlers
  const handleReviewFlag = (flag) => {
    setSelectedFlag(flag);
    setReviewModalOpen(true);
  };

  const handleAcceptFlag = useCallback((flag) => {
    setSnackbar({ open: true, message: `Flag confirmed for ${flag.id}`, severity: 'error' });
  }, []);

  const handleRejectFlag = useCallback((flag) => {
    setSnackbar({ open: true, message: `Flag rejected as false positive for ${flag.id}`, severity: 'success' });
  }, []);

  const handleEscalate = useCallback((flag) => {
    setSnackbar({ open: true, message: `${flag.id} escalated to investigation`, severity: 'warning' });
  }, []);

  const handleSubmitReview = () => {
    if (!reviewDecision) {
      setSnackbar({ open: true, message: 'Please select a decision', severity: 'warning' });
      return;
    }
    setSnackbar({ open: true, message: `Review submitted for ${selectedFlag.id}`, severity: 'success' });
    setReviewModalOpen(false);
    setReviewDecision('');
    setReviewNotes('');
    setSelectedAction('');
  };

  // Render Filter Drawer
  const renderFilterDrawer = () => (
    <FilterDrawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
      <Box sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>Filters</Typography>
          <IconButton onClick={() => setFilterDrawerOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>

        <Stack spacing={3}>
          {/* Category Filter */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
              Flag Category
            </Typography>
            <Stack spacing={1}>
              {['all', 'suspicious', 'policy', 'quality', 'ai'].map(cat => (
                <Chip
                  key={cat}
                  label={cat === 'all' ? 'All Categories' : FLAG_CATEGORIES[cat].name}
                  icon={cat !== 'all' ? FLAG_CATEGORIES[cat].icon : undefined}
                  onClick={() => setFilters(prev => ({ ...prev, category: cat }))}
                  sx={{
                    justifyContent: 'flex-start',
                    background: filters.category === cat ? alpha(COLORS.primary.main, 0.2) : 'transparent',
                    border: `1px solid ${filters.category === cat ? COLORS.primary.main : COLORS.border.main}`,
                    color: filters.category === cat ? COLORS.primary.main : '#fff',
                    '&:hover': { background: alpha(COLORS.primary.main, 0.1) },
                  }}
                />
              ))}
            </Stack>
          </Box>

          {/* Severity Filter */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
              Severity Level
            </Typography>
            <Stack spacing={1}>
              {[
                { value: 'all', label: 'All Levels', color: '#fff' },
                { value: 'critical', label: 'Critical', color: COLORS.error.dark },
                { value: 'high', label: 'High', color: COLORS.error.main },
                { value: 'medium', label: 'Medium', color: COLORS.warning.main },
                { value: 'low', label: 'Low', color: COLORS.info.main },
              ].map(sev => (
                <Chip
                  key={sev.value}
                  label={sev.label}
                  onClick={() => setFilters(prev => ({ ...prev, severity: sev.value }))}
                  sx={{
                    justifyContent: 'flex-start',
                    background: filters.severity === sev.value ? alpha(sev.color, 0.2) : 'transparent',
                    border: `1px solid ${filters.severity === sev.value ? sev.color : COLORS.border.main}`,
                    color: filters.severity === sev.value ? sev.color : '#fff',
                    '&:hover': { background: alpha(sev.color, 0.1) },
                  }}
                />
              ))}
            </Stack>
          </Box>

          {/* Status Filter */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
              Review Status
            </Typography>
            <Stack spacing={1}>
              {[
                { value: 'all', label: 'All Status' },
                { value: 'pending', label: 'Pending Review' },
                { value: 'in-review', label: 'In Review' },
                { value: 'resolved', label: 'Resolved' },
              ].map(status => (
                <Chip
                  key={status.value}
                  label={status.label}
                  onClick={() => setFilters(prev => ({ ...prev, status: status.value }))}
                  sx={{
                    justifyContent: 'flex-start',
                    background: filters.status === status.value ? alpha(COLORS.success.main, 0.2) : 'transparent',
                    border: `1px solid ${filters.status === status.value ? COLORS.success.main : COLORS.border.main}`,
                    color: filters.status === status.value ? COLORS.success.main : '#fff',
                    '&:hover': { background: alpha(COLORS.success.main, 0.1) },
                  }}
                />
              ))}
            </Stack>
          </Box>
        </Stack>
      </Box>
    </FilterDrawer>
  );

  // Render Review Modal
  const renderReviewModal = () => (
    <Dialog
      open={reviewModalOpen}
      onClose={() => setReviewModalOpen(false)}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          background: COLORS.background.paper,
          borderRadius: RADIUS.xl,
          border: `1px solid ${COLORS.border.main}`,
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack spacing={0.5}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
              Review Flagged Recording
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              {selectedFlag?.id} • {selectedFlag?.candidateName}
            </Typography>
          </Stack>
          <IconButton onClick={() => setReviewModalOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        <Tabs
          value={activeTab}
          onChange={(e, v) => setActiveTab(v)}
          sx={{
            borderBottom: `1px solid ${COLORS.border.main}`,
            '& .MuiTab-root': { color: COLORS.text.tertiary, textTransform: 'none', fontWeight: 600 },
            '& .Mui-selected': { color: COLORS.primary.main },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Evidence" />
          <Tab label="Timeline" />
          <Tab label="Decision" />
        </Tabs>

        {/* Overview Tab */}
        {activeTab === 0 && (
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 0.5, display: 'block' }}>
                      FLAG REASON
                    </Typography>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      {FLAG_CATEGORIES[selectedFlag?.flagCategory]?.icon}
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                        {selectedFlag?.flagReason}
                      </Typography>
                    </Stack>
                  </Box>

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      SEVERITY & CONFIDENCE
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <SeverityBadge label={selectedFlag?.severity.toUpperCase()} severity={selectedFlag?.severity} />
                      <Stack sx={{ flex: 1 }}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            AI Confidence
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                            {selectedFlag?.confidence}%
                          </Typography>
                        </Stack>
                        <ConfidenceBar confidence={selectedFlag?.confidence} />
                      </Stack>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      DESCRIPTION
                    </Typography>
                    <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                        {selectedFlag?.description}
                      </Typography>
                    </Paper>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      DETECTION INFO
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        { label: 'Flagged By', value: selectedFlag?.flaggedBy },
                        { label: 'Evidence Count', value: selectedFlag?.evidenceCount },
                        { label: 'Flag Date', value: new Date(selectedFlag?.flagDate).toLocaleDateString() },
                        { label: 'Review Status', value: selectedFlag?.reviewStatus },
                      ].map((item, i) => (
                        <Grid item xs={6} key={i}>
                          <Paper sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              {item.label}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                              {item.value}
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Stack>
              </Grid>

              <Grid item xs={12} md={6}>
                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      RECORDING DETAILS
                    </Typography>
                    <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ width: 48, height: 48, background: COLORS.primary.main }}>
                            {selectedFlag?.candidateInitials}
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedFlag?.candidateName}</Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>{selectedFlag?.companyName}</Typography>
                          </Box>
                        </Stack>
                        <Divider sx={{ borderColor: COLORS.border.main }} />
                        <Grid container spacing={1}>
                          {[
                            { label: 'Recording ID', value: selectedFlag?.id },
                            { label: 'Type', value: selectedFlag?.interviewType },
                            { label: 'Difficulty', value: selectedFlag?.difficulty },
                            { label: 'Duration', value: selectedFlag?.duration },
                            { label: 'AI Score', value: `${selectedFlag?.aiScore}/10` },
                            { label: 'Date', value: new Date(selectedFlag?.date).toLocaleDateString() },
                          ].map((item, i) => (
                            <Grid item xs={6} key={i}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                {item.label}
                              </Typography>
                              <Typography variant="body2" sx={{ color: '#fff' }}>{item.value}</Typography>
                            </Grid>
                          ))}
                        </Grid>
                      </Stack>
                    </Paper>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      QUICK ACTIONS
                    </Typography>
                    <Stack spacing={1.5}>
                      <PrimaryButton fullWidth startIcon={<PlayArrow />}>
                        Play Recording
                      </PrimaryButton>
                      <SecondaryButton fullWidth startIcon={<Description />}>
                        View Transcript
                      </SecondaryButton>
                      <SecondaryButton fullWidth startIcon={<Assessment />}>
                        AI Analysis Report
                      </SecondaryButton>
                    </Stack>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Evidence Tab */}
        {activeTab === 1 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
              Evidence Timeline ({selectedFlag?.evidenceCount} items)
            </Typography>
            <Stack spacing={2}>
              {selectedFlag?.evidenceDetails?.map((evidence, i) => (
                <Paper key={i} sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                  <Stack direction="row" spacing={2.5}>
                    <EvidenceTimestamp>
                      <AccessTime sx={{ fontSize: 16, mr: 0.5 }} />
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{evidence.time}</Typography>
                    </EvidenceTimestamp>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Chip
                          label={evidence.type}
                          size="small"
                          sx={{
                            background: alpha(COLORS.error.main, 0.15),
                            color: COLORS.error.main,
                            fontWeight: 600,
                          }}
                        />
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Confidence: <span style={{ color: '#fff', fontWeight: 700 }}>{evidence.confidence}%</span>
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                        {evidence.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </Stack>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                All Evidence Timestamps
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={1}>
                {selectedFlag?.evidenceTimestamps?.map((time, i) => (
                  <EvidenceTimestamp key={i}>
                    <PlayArrow sx={{ fontSize: 14, mr: 0.5 }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>{time}</Typography>
                  </EvidenceTimestamp>
                ))}
              </Stack>
            </Box>
          </Box>
        )}

        {/* Timeline Tab */}
        {activeTab === 2 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3, fontWeight: 700 }}>
              Event Timeline
            </Typography>
            <Timeline position="right">
              <TimelineItem>
                <TimelineOppositeContent sx={{ color: COLORS.text.tertiary }}>
                  {new Date(selectedFlag?.date).toLocaleString()}
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot sx={{ background: COLORS.success.main }}>
                    <Videocam />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>Interview Conducted</Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    {selectedFlag?.interviewType} interview completed
                  </Typography>
                </TimelineContent>
              </TimelineItem>

              <TimelineItem>
                <TimelineOppositeContent sx={{ color: COLORS.text.tertiary }}>
                  {new Date(selectedFlag?.flagDate).toLocaleString()}
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot sx={{ background: COLORS.error.main }}>
                    <Flag />
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>Recording Flagged</Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    {selectedFlag?.flagReason} - by {selectedFlag?.flaggedBy}
                  </Typography>
                </TimelineContent>
              </TimelineItem>

              {selectedFlag?.assignedTo && (
                <TimelineItem>
                  <TimelineOppositeContent sx={{ color: COLORS.text.tertiary }}>
                    {new Date(Date.now() - 1000000).toLocaleString()}
                  </TimelineOppositeContent>
                  <TimelineSeparator>
                    <TimelineDot sx={{ background: COLORS.warning.main }}>
                      <Assignment />
                    </TimelineDot>
                    <TimelineConnector />
                  </TimelineSeparator>
                  <TimelineContent>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>Assigned for Review</Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      Assigned to {selectedFlag?.assignedTo}
                    </Typography>
                  </TimelineContent>
                </TimelineItem>
              )}

              <TimelineItem>
                <TimelineOppositeContent sx={{ color: COLORS.text.tertiary }}>
                  Now
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot sx={{ background: COLORS.info.main }}>
                    <HourglassEmpty />
                  </TimelineDot>
                </TimelineSeparator>
                <TimelineContent>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>Under Review</Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    Awaiting decision
                  </Typography>
                </TimelineContent>
              </TimelineItem>
            </Timeline>
          </Box>
        )}

        {/* Decision Tab */}
        {activeTab === 3 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3, fontWeight: 700 }}>
              Review Decision
            </Typography>

            <Stack spacing={3}>
              <FormControl fullWidth>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                  Decision *
                </Typography>
                <RadioGroup value={reviewDecision} onChange={(e) => setReviewDecision(e.target.value)}>
                  <Stack spacing={1.5}>
                    {[
                      { value: 'accept', label: 'Accept Flag - Confirm Violation', color: COLORS.error.main, desc: 'Confirmed violation, take action' },
                      { value: 'reject', label: 'Reject Flag - False Positive', color: COLORS.success.main, desc: 'No violation found, clear candidate' },
                      { value: 'escalate', label: 'Escalate - Needs Investigation', color: COLORS.warning.main, desc: 'Send to investigation team' },
                      { value: 'monitor', label: 'Monitor - Add Warning', color: COLORS.info.main, desc: 'Issue warning, monitor future activity' },
                    ].map(option => (
                      <Paper
                        key={option.value}
                        sx={{
                          p: 2,
                          background: reviewDecision === option.value ? alpha(option.color, 0.1) : COLORS.background.secondary,
                          border: `2px solid ${reviewDecision === option.value ? option.color : COLORS.border.main}`,
                          cursor: 'pointer',
                          '&:hover': { borderColor: option.color },
                        }}
                        onClick={() => setReviewDecision(option.value)}
                      >
                        <FormControlLabel
                          value={option.value}
                          control={<Radio sx={{ color: option.color }} />}
                          label={
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>{option.label}</Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>{option.desc}</Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    ))}
                  </Stack>
                </RadioGroup>
              </FormControl>

              {reviewDecision === 'accept' && (
                <FormControl fullWidth>
                  <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                    Action to Take *
                  </Typography>
                  <Select
                    value={selectedAction}
                    onChange={(e) => setSelectedAction(e.target.value)}
                    sx={{
                      background: COLORS.background.secondary,
                      color: '#fff',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    }}
                  >
                    <MenuItem value="ban">Ban Candidate Permanently</MenuItem>
                    <MenuItem value="invalidate">Invalidate Recording Only</MenuItem>
                    <MenuItem value="warning">Issue Final Warning</MenuItem>
                    <MenuItem value="notify">Notify Company</MenuItem>
                  </Select>
                </FormControl>
              )}

              <FormControl fullWidth>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                  Review Notes
                </Typography>
                <ModernTextField
                  multiline
                  rows={4}
                  placeholder="Add detailed notes about your decision..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                />
              </FormControl>

              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1), border: `1px solid ${COLORS.info.main}` }}>
                <AlertTitle sx={{ fontWeight: 700 }}>Important</AlertTitle>
                All decisions are logged and auditable. Make sure to provide clear reasoning in your notes.
              </Alert>
            </Stack>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setReviewModalOpen(false)}>
          Cancel
        </SecondaryButton>
        <PrimaryButton onClick={handleSubmitReview} startIcon={<CheckCircle />}>
          Submit Decision
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.error }}>
                  <Flag sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      Flagged Interviews
                    </Typography>
                    <Badge badgeContent={stats.total} sx={{ '& .MuiBadge-badge': { background: COLORS.error.main } }} />
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Review and investigate flagged recordings requiring attention
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />}>Refresh</SecondaryButton>
                <PrimaryButton startIcon={<CloudDownload />}>Export</PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Flagged', value: stats.total, icon: <Flag />, color: COLORS.error.main },
            { label: 'Pending Review', value: stats.pending, icon: <HourglassEmpty />, color: COLORS.warning.main },
            { label: 'In Review', value: stats.inReview, icon: <Visibility />, color: COLORS.info.main },
            { label: 'Resolved', value: stats.resolved, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Critical', value: stats.critical, icon: <PriorityHigh />, color: COLORS.error.dark },
          ].map((stat, i) => (
            <Grid item xs={6} sm={4} md={2.4} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Avatar sx={{ width: 44, height: 44, background: alpha(stat.color, 0.15), color: stat.color, mb: 1.5 }}>
                  {stat.icon}
                </Avatar>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {stat.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Toolbar */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} alignItems={{ lg: 'center' }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <ModernTextField
                size="small"
                placeholder="Search flagged recordings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: COLORS.text.tertiary }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 300 }}
              />
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                onClick={() => setFilterDrawerOpen(true)}
                sx={{
                  borderRadius: RADIUS.md,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderColor: COLORS.border.main,
                  color: '#fff',
                  '&:hover': { borderColor: COLORS.primary.main },
                }}
              >
                Filters
              </Button>
              <Chip
                label={`${filteredFlags.length} flagged`}
                sx={{ background: COLORS.error.bg, color: COLORS.error.main, fontWeight: 600 }}
              />
            </Stack>
          </Stack>
        </GlassCard>

        {/* Flagged Recordings Grid */}
        <Grid container spacing={3}>
          {filteredFlags.map((flag, i) => (
            <Grid item xs={12} md={6} lg={4} key={flag.id}>
              <FlaggedCard severity={flag.severity} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <CardContent>
                  <Stack spacing={2}>
                    {/* Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 40, height: 40, background: FLAG_CATEGORIES[flag.flagCategory].color }}>
                          {FLAG_CATEGORIES[flag.flagCategory].icon}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700 }}>
                            {flag.id}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {new Date(flag.date).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Stack>
                      <SeverityBadge label={flag.severity.toUpperCase()} severity={flag.severity} size="small" />
                    </Stack>

                    <Divider sx={{ borderColor: COLORS.border.main }} />

                    {/* Flag Reason */}
                    <Box>
                      <Chip
                        label={flag.flagReason}
                        sx={{
                          width: '100%',
                          height: 'auto',
                          py: 1,
                          background: alpha(FLAG_CATEGORIES[flag.flagCategory].color, 0.15),
                          color: FLAG_CATEGORIES[flag.flagCategory].color,
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          '& .MuiChip-label': { whiteSpace: 'normal' },
                        }}
                      />
                    </Box>

                    {/* Candidate & Company */}
                    <Stack spacing={1}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Person sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                        <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                          {flag.candidateName}
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Business sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                        <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                          {flag.companyName}
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Confidence & Evidence */}
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          AI Confidence
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                          {flag.confidence}%
                        </Typography>
                      </Stack>
                      <ConfidenceBar confidence={flag.confidence} />
                    </Box>

                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={1}>
                        <Chip
                          icon={<AttachFile sx={{ fontSize: 14 }} />}
                          label={`${flag.evidenceCount} evidence`}
                          size="small"
                          sx={{ background: COLORS.background.secondary, color: '#fff' }}
                        />
                        <StatusChip label={flag.reviewStatus} status={flag.reviewStatus} size="small" />
                      </Stack>
                    </Stack>

                    {flag.assignedTo && (
                      <Paper sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <AdminPanelSettings sx={{ fontSize: 16, color: COLORS.primary.main }} />
                          <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                            Assigned to: <span style={{ color: '#fff', fontWeight: 600 }}>{flag.assignedTo}</span>
                          </Typography>
                        </Stack>
                      </Paper>
                    )}
                  </Stack>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                    <PrimaryButton
                      fullWidth
                      size="small"
                      startIcon={<Visibility />}
                      onClick={() => handleReviewFlag(flag)}
                    >
                      Review
                    </PrimaryButton>
                    <Tooltip title="Quick Actions">
                      <IconButton size="small" sx={{ color: '#fff', border: `1px solid ${COLORS.border.main}` }}>
                        <MoreVert />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </CardActions>
              </FlaggedCard>
            </Grid>
          ))}
        </Grid>

        {/* Filter Drawer */}
        {renderFilterDrawer()}

        {/* Review Modal */}
        {renderReviewModal()}

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default FlaggedInterviews;