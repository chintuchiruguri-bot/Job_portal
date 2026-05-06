/**
 * ============================================================
 * 🚨 DETECTED CASES - SUPER ADMIN FRAUD DETECTION
 * ============================================================
 * Complete fraud detection system with:
 * - Multiple fraud categories (Impersonation/Cheating/Technical/AI)
 * - Evidence display with timestamps
 * - AI confidence scoring
 * - Severity levels (Critical/High/Medium/Low)
 * - Investigation assignment
 * - Review and decision workflow
 * - Ban/Warning actions
 * - Advanced filtering
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Badge, Dialog, DialogTitle, DialogContent,
  DialogActions, Divider, List, ListItem, ListItemText, Tooltip, Card,
  CardContent, CardActions, Alert, AlertTitle, Snackbar, Drawer, FormControl,
  InputLabel, Select, MenuItem, Tabs, Tab, LinearProgress, ToggleButtonGroup,
  ToggleButton, Accordion, AccordionSummary, AccordionDetails, Stepper, Step,
  StepLabel, Radio, RadioGroup, FormControlLabel, Autocomplete,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Security, Warning, Error as ErrorIcon, CheckCircle, Block, Visibility,
  PersonOff, Videocam, Mic, ScreenShare, RemoveRedEye, Psychology, Analytics,
  Assignment, Send, Delete, Close, ExpandMore, Person, Business, CalendarToday,
  AccessTime, Flag, Assessment, Timeline, AttachFile, Image, GraphicEq,
  Search, FilterList, Refresh, CloudDownload, DoneAll, HourglassEmpty,
  PriorityHigh, LocalOffer, Category, TrendingUp, Speed, VerifiedUser,
  Science, CompareArrows, InsertChart, Ballot, Report, AccountCircle,
  AdminPanelSettings, PlayArrow, VolumeUp, Headset, FiberManualRecord,
  Notifications, Email, Sms, Edit, MoreVert, CheckBox, Clear,
} from '@mui/icons-material';

// Design System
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

const FraudCaseCard = styled(Card)(({ severity }) => {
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
    if (severity === 'critical') return { color: COLORS.error.dark, bg: alpha(COLORS.error.dark, 0.15) };
    if (severity === 'high') return { color: COLORS.error.main, bg: alpha(COLORS.error.main, 0.15) };
    if (severity === 'medium') return { color: COLORS.warning.main, bg: alpha(COLORS.warning.main, 0.15) };
    return { color: COLORS.info.main, bg: alpha(COLORS.info.main, 0.15) };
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

const EvidenceChip = styled(Chip)({
  background: alpha(COLORS.error.main, 0.15),
  border: `1px solid ${alpha(COLORS.error.main, 0.3)}`,
  color: COLORS.error.main,
  fontWeight: 600,
  cursor: 'pointer',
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

const FilterDrawer = styled(Drawer)({
  '& .MuiDrawer-paper': {
    width: 400,
    background: COLORS.background.paper,
    borderLeft: `1px solid ${COLORS.border.main}`,
  },
});

// Fraud Categories
const FRAUD_CATEGORIES = {
  impersonation: {
    name: 'Impersonation/Proxy',
    color: COLORS.error.dark,
    icon: <PersonOff />,
    types: [
      'Multiple Persons Detected',
      'Face Mismatch',
      'Voice Mismatch',
      'Behavioral Differences',
      'Identity Verification Failed',
    ],
  },
  cheating: {
    name: 'Cheating Methods',
    color: COLORS.error.main,
    icon: <Block />,
    types: [
      'Screen Sharing Detected',
      'External Assistance',
      'Copy-Paste from Sources',
      'Answer Pattern Matching',
      'Unrealistic Typing Speed',
      'AI-Generated Answers',
    ],
  },
  technical: {
    name: 'Technical Fraud',
    color: COLORS.warning.main,
    icon: <Security />,
    types: [
      'Multiple Devices Detected',
      'Virtual Camera Usage',
      'Audio Manipulation',
      'Background Replacement',
      'Browser Extensions Detected',
      'Screen Recording Software',
    ],
  },
  behavioral: {
    name: 'Behavioral Anomalies',
    color: COLORS.secondary.main,
    icon: <Psychology />,
    types: [
      'Eye Movement Patterns',
      'Unusual Response Timing',
      'Identical Answers Across Candidates',
      'Coaching Detected',
      'Repeated Phrases',
      'Attention Deviation',
    ],
  },
};

// Mock Data
const generateMockFraudCases = () => {
  const candidates = [
    'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Reddy', 'Vikram Singh',
    'Ananya Gupta', 'Karthik Nair', 'Divya Menon', 'Rohan Verma', 'Meera Shah',
  ];
  const companies = ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra', 'HCL'];
  
  return [
    {
      id: 'FRAUD-2024-001',
      candidateName: candidates[0],
      candidateInitials: 'RK',
      candidateEmail: 'rajesh.k@email.com',
      companyName: companies[0],
      jobTitle: 'Senior Software Engineer',
      interviewDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      fraudType: 'Multiple Persons Detected',
      fraudCategory: 'impersonation',
      severity: 'critical',
      confidence: 98,
      evidenceCount: 12,
      status: 'new',
      assignedTo: null,
      detectedBy: 'AI System',
      detectionDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'AI detected multiple different faces in the video feed at various timestamps. High confidence of proxy interview attempt. Primary face changed completely at 24:12 mark.',
      evidenceTimestamps: ['05:23', '12:34', '18:45', '24:12', '31:08', '35:22', '38:15', '40:03', '41:30', '45:12', '52:08', '58:45'],
      evidenceDetails: [
        { time: '05:23', type: 'Face Detection', description: 'Secondary face detected in background', confidence: 87, severity: 'medium' },
        { time: '12:34', type: 'Face Detection', description: 'Secondary face detected in background', confidence: 92, severity: 'high' },
        { time: '18:45', type: 'Voice Analysis', description: 'Different voice pattern detected', confidence: 88, severity: 'high' },
        { time: '24:12', type: 'Face Detection', description: 'Primary face changed completely - CRITICAL', confidence: 98, severity: 'critical' },
        { time: '31:08', type: 'Behavioral Analysis', description: 'Typing pattern mismatch', confidence: 75, severity: 'medium' },
        { time: '35:22', type: 'Face Detection', description: 'Original face returned briefly', confidence: 94, severity: 'high' },
      ],
      aiAnalysis: {
        fraudProbability: 98,
        primaryIndicators: ['Face swap detected', 'Voice mismatch', 'Multiple identity patterns'],
        detectionMethods: ['Facial Recognition AI', 'Voice Biometrics', 'Behavioral Analysis'],
        similarCases: 3,
        recommendation: 'Ban candidate immediately - Clear proxy interview',
      },
      candidateHistory: {
        totalInterviews: 1,
        previousFlags: 0,
        accountAge: '3 months',
      },
    },
    {
      id: 'FRAUD-2024-002',
      candidateName: candidates[1],
      candidateInitials: 'PS',
      candidateEmail: 'priya.s@email.com',
      companyName: companies[1],
      jobTitle: 'Data Scientist',
      interviewDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      fraudType: 'Screen Sharing Detected',
      fraudCategory: 'cheating',
      severity: 'high',
      confidence: 92,
      evidenceCount: 8,
      status: 'under-review',
      assignedTo: 'Admin Sarah',
      detectedBy: 'AI System',
      detectionDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Multiple instances of screen sharing activity detected. External window reflections visible in glasses. Mouse movements suggest external control.',
      evidenceTimestamps: ['08:15', '15:30', '22:45', '28:10', '34:55', '41:20', '48:30', '52:18'],
      evidenceDetails: [
        { time: '08:15', type: 'Screen Analysis', description: 'External screen reflection detected in glasses', confidence: 85, severity: 'high' },
        { time: '15:30', type: 'Mouse Movement', description: 'Cursor movement pattern inconsistent with visible actions', confidence: 78, severity: 'medium' },
        { time: '22:45', type: 'Tab Switching', description: 'Rapid tab switching detected - 15 switches in 30 seconds', confidence: 92, severity: 'high' },
        { time: '28:10', type: 'Screen Analysis', description: 'Another screen visible in background', confidence: 88, severity: 'high' },
      ],
      aiAnalysis: {
        fraudProbability: 92,
        primaryIndicators: ['Screen sharing', 'External assistance', 'Suspicious mouse patterns'],
        detectionMethods: ['Screen Reflection Analysis', 'Mouse Tracking', 'Tab Switch Detection'],
        similarCases: 7,
        recommendation: 'Investigate further - Strong evidence of cheating',
      },
      candidateHistory: {
        totalInterviews: 2,
        previousFlags: 1,
        accountAge: '8 months',
      },
    },
    {
      id: 'FRAUD-2024-003',
      candidateName: candidates[2],
      candidateInitials: 'AP',
      candidateEmail: 'amit.p@email.com',
      companyName: companies[2],
      jobTitle: 'Frontend Developer',
      interviewDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      fraudType: 'AI-Generated Answers',
      fraudCategory: 'cheating',
      severity: 'medium',
      confidence: 78,
      evidenceCount: 5,
      status: 'new',
      assignedTo: null,
      detectedBy: 'AI System',
      detectionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Candidate responses show unusual patterns consistent with AI-generated content. Multiple technical answers were perfect but lacked personal context and contained phrases typical of GPT models.',
      evidenceTimestamps: ['10:20', '18:45', '25:30', '34:10', '42:55'],
      evidenceDetails: [
        { time: '10:20', type: 'Text Analysis', description: 'Response matches ChatGPT patterns - 82% similarity', confidence: 82, severity: 'high' },
        { time: '18:45', type: 'Text Analysis', description: 'Identical phrasing to known AI models', confidence: 75, severity: 'medium' },
        { time: '25:30', type: 'Response Pattern', description: 'Perfect answer but zero personal experience', confidence: 70, severity: 'medium' },
      ],
      aiAnalysis: {
        fraudProbability: 78,
        primaryIndicators: ['AI-like patterns', 'Lack of personalization', 'Perfect technical answers'],
        detectionMethods: ['NLP Analysis', 'Pattern Matching', 'Response Timing'],
        similarCases: 12,
        recommendation: 'Monitor - Possibly using AI assistance',
      },
      candidateHistory: {
        totalInterviews: 1,
        previousFlags: 0,
        accountAge: '2 months',
      },
    },
    {
      id: 'FRAUD-2024-004',
      candidateName: candidates[3],
      candidateInitials: 'SR',
      candidateEmail: 'sneha.r@email.com',
      companyName: companies[3],
      jobTitle: 'Backend Engineer',
      interviewDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      fraudType: 'Voice Mismatch',
      fraudCategory: 'impersonation',
      severity: 'critical',
      confidence: 95,
      evidenceCount: 6,
      status: 'confirmed',
      assignedTo: 'Admin Mike',
      detectedBy: 'AI System',
      detectionDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Voice biometric analysis shows complete mismatch with registration voice sample. Different gender voice detected. Confirmed fraud case.',
      evidenceTimestamps: ['00:30', '05:45', '12:20', '18:50', '25:15', '32:40'],
      evidenceDetails: [
        { time: '00:30', type: 'Voice Biometrics', description: 'Male voice detected - Registration was female', confidence: 98, severity: 'critical' },
        { time: '05:45', type: 'Voice Analysis', description: 'Voice pitch and tone completely different', confidence: 95, severity: 'critical' },
        { time: '12:20', type: 'Voice Biometrics', description: 'Voice pattern match: 0% with registration', confidence: 97, severity: 'critical' },
      ],
      aiAnalysis: {
        fraudProbability: 95,
        primaryIndicators: ['Voice gender mismatch', 'Zero biometric match', 'Different person confirmed'],
        detectionMethods: ['Voice Biometrics', 'Gender Detection', 'Pattern Analysis'],
        similarCases: 2,
        recommendation: 'Ban immediately - Confirmed impersonation',
      },
      candidateHistory: {
        totalInterviews: 1,
        previousFlags: 0,
        accountAge: '1 month',
      },
    },
    {
      id: 'FRAUD-2024-005',
      candidateName: candidates[4],
      candidateInitials: 'VS',
      candidateEmail: 'vikram.s@email.com',
      companyName: companies[4],
      jobTitle: 'DevOps Engineer',
      interviewDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      fraudType: 'Eye Movement Patterns',
      fraudCategory: 'behavioral',
      severity: 'low',
      confidence: 65,
      evidenceCount: 4,
      status: 'new',
      assignedTo: null,
      detectedBy: 'AI System',
      detectionDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Eye tracking shows candidate frequently looking away from screen during technical questions. Possibly reading from external source.',
      evidenceTimestamps: ['14:20', '22:35', '31:50', '39:15'],
      evidenceDetails: [
        { time: '14:20', type: 'Eye Tracking', description: 'Eyes focused on left side (off-screen) for 45 seconds', confidence: 68, severity: 'low' },
        { time: '22:35', type: 'Eye Tracking', description: 'Reading pattern detected - left to right sweeps', confidence: 62, severity: 'low' },
      ],
      aiAnalysis: {
        fraudProbability: 65,
        primaryIndicators: ['Unusual eye movement', 'Reading patterns', 'Attention deviation'],
        detectionMethods: ['Eye Tracking', 'Attention Analysis', 'Gaze Detection'],
        similarCases: 18,
        recommendation: 'Review manually - Could be environmental factors',
      },
      candidateHistory: {
        totalInterviews: 3,
        previousFlags: 1,
        accountAge: '11 months',
      },
    },
  ];
};

const MOCK_FRAUD_CASES = generateMockFraudCases();

// Main Component
const DetectedCases = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState('grid');

  // Filters
  const [filters, setFilters] = useState({
    category: 'all',
    severity: 'all',
    status: 'all',
    confidence: [0, 100],
  });

  // Statistics
  const stats = useMemo(() => {
    const total = MOCK_FRAUD_CASES.length;
    const active = MOCK_FRAUD_CASES.filter(c => c.status === 'under-review').length;
    const confirmed = MOCK_FRAUD_CASES.filter(c => c.status === 'confirmed').length;
    const falsePositives = Math.floor(total * 0.15); // Mock: 15% false positive rate
    const banned = MOCK_FRAUD_CASES.filter(c => c.status === 'confirmed').length;
    const preventionRate = 92; // Mock prevention rate

    return { total, active, confirmed, falsePositives, banned, preventionRate };
  }, []);

  // Filtered Cases
  const filteredCases = useMemo(() => {
    let filtered = [...MOCK_FRAUD_CASES];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(c =>
        c.id.toLowerCase().includes(q) ||
        c.candidateName.toLowerCase().includes(q) ||
        c.companyName.toLowerCase().includes(q) ||
        c.fraudType.toLowerCase().includes(q)
      );
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter(c => c.fraudCategory === filters.category);
    }

    if (filters.severity !== 'all') {
      filtered = filtered.filter(c => c.severity === filters.severity);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(c => c.status === filters.status);
    }

    filtered = filtered.filter(c =>
      c.confidence >= filters.confidence[0] &&
      c.confidence <= filters.confidence[1]
    );

    return filtered;
  }, [searchQuery, filters]);

  // Handlers
  const handleReviewCase = (fraudCase) => {
    setSelectedCase(fraudCase);
    setReviewModalOpen(true);
  };

  const handleConfirmFraud = (fraudCase) => {
    setSnackbar({ open: true, message: `Fraud confirmed for ${fraudCase.id} - Candidate banned`, severity: 'error' });
  };

  const handleDismissFraud = (fraudCase) => {
    setSnackbar({ open: true, message: `Case ${fraudCase.id} dismissed as false positive`, severity: 'success' });
  };

  const handleEscalate = (fraudCase) => {
    setSnackbar({ open: true, message: `${fraudCase.id} escalated to investigation queue`, severity: 'warning' });
  };

  const handleBanCandidate = () => {
    setSnackbar({ open: true, message: `Candidate ${selectedCase?.candidateName} permanently banned`, severity: 'error' });
    setReviewModalOpen(false);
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
          {/* Category */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
              Fraud Category
            </Typography>
            <Stack spacing={1}>
              {['all', ...Object.keys(FRAUD_CATEGORIES)].map(cat => (
                <Chip
                  key={cat}
                  label={cat === 'all' ? 'All Categories' : FRAUD_CATEGORIES[cat].name}
                  icon={cat !== 'all' ? FRAUD_CATEGORIES[cat].icon : undefined}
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

          {/* Severity */}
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

          {/* Status */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
              Case Status
            </Typography>
            <Stack spacing={1}>
              {[
                { value: 'all', label: 'All Status' },
                { value: 'new', label: 'New Cases' },
                { value: 'under-review', label: 'Under Review' },
                { value: 'confirmed', label: 'Confirmed' },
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
              Review Fraud Case
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              {selectedCase?.id} • {selectedCase?.candidateName}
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
          <Tab label="AI Analysis" />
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
                      FRAUD TYPE
                    </Typography>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      {FRAUD_CATEGORIES[selectedCase?.fraudCategory]?.icon}
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                        {selectedCase?.fraudType}
                      </Typography>
                    </Stack>
                  </Box>

                  <Divider sx={{ borderColor: COLORS.border.main }} />

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      SEVERITY & CONFIDENCE
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <SeverityBadge label={selectedCase?.severity?.toUpperCase()} severity={selectedCase?.severity} />
                      <Stack sx={{ flex: 1 }}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            AI Confidence
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                            {selectedCase?.confidence}%
                          </Typography>
                        </Stack>
                        <ConfidenceBar confidence={selectedCase?.confidence} />
                      </Stack>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      DESCRIPTION
                    </Typography>
                    <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                        {selectedCase?.description}
                      </Typography>
                    </Paper>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      DETECTION INFO
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        { label: 'Detected By', value: selectedCase?.detectedBy },
                        { label: 'Evidence Count', value: selectedCase?.evidenceCount },
                        { label: 'Detection Date', value: new Date(selectedCase?.detectionDate).toLocaleDateString() },
                        { label: 'Status', value: selectedCase?.status },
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
                      CANDIDATE DETAILS
                    </Typography>
                    <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ width: 48, height: 48, background: COLORS.error.main }}>
                            {selectedCase?.candidateInitials}
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>{selectedCase?.candidateName}</Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>{selectedCase?.candidateEmail}</Typography>
                          </Box>
                        </Stack>
                        <Divider sx={{ borderColor: COLORS.border.main }} />
                        <Grid container spacing={1}>
                          {[
                            { label: 'Company', value: selectedCase?.companyName },
                            { label: 'Position', value: selectedCase?.jobTitle },
                            { label: 'Interview Date', value: new Date(selectedCase?.interviewDate).toLocaleDateString() },
                            { label: 'Account Age', value: selectedCase?.candidateHistory?.accountAge },
                            { label: 'Total Interviews', value: selectedCase?.candidateHistory?.totalInterviews },
                            { label: 'Previous Flags', value: selectedCase?.candidateHistory?.previousFlags },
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
                      <SecondaryButton fullWidth startIcon={<Assessment />}>
                        View Full Report
                      </SecondaryButton>
                      <SecondaryButton fullWidth startIcon={<Email />}>
                        Contact Candidate
                      </SecondaryButton>
                      <SecondaryButton fullWidth startIcon={<Business />}>
                        Notify Company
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
              Evidence Details ({selectedCase?.evidenceCount} items)
            </Typography>
            <Stack spacing={2}>
              {selectedCase?.evidenceDetails?.map((evidence, i) => (
                <Paper key={i} sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                  <Stack direction="row" spacing={2.5}>
                    <EvidenceChip label={evidence.time} />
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
                        <Stack direction="row" spacing={1} alignItems="center">
                          <SeverityBadge label={evidence.severity} severity={evidence.severity} size="small" />
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {evidence.confidence}% confidence
                          </Typography>
                        </Stack>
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
                {selectedCase?.evidenceTimestamps?.map((time, i) => (
                  <EvidenceChip key={i} label={time} size="small" />
                ))}
              </Stack>
            </Box>
          </Box>
        )}

        {/* AI Analysis Tab */}
        {activeTab === 2 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3, fontWeight: 700 }}>
              AI Analysis Report
            </Typography>
            <Stack spacing={3}>
              <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `2px solid ${COLORS.error.main}` }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 56, height: 56, background: alpha(COLORS.error.main, 0.15), color: COLORS.error.main }}>
                    <Psychology sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h4" sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                      {selectedCase?.aiAnalysis?.fraudProbability}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      Fraud Probability Score
                    </Typography>
                  </Box>
                </Stack>
                <ConfidenceBar confidence={selectedCase?.aiAnalysis?.fraudProbability} />
              </Paper>

              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                  Primary Indicators
                </Typography>
                <Stack spacing={1}>
                  {selectedCase?.aiAnalysis?.primaryIndicators?.map((indicator, i) => (
                    <Paper key={i} sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Warning sx={{ color: COLORS.error.main, fontSize: 18 }} />
                        <Typography variant="body2" sx={{ color: '#fff' }}>{indicator}</Typography>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                  Detection Methods Used
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {selectedCase?.aiAnalysis?.detectionMethods?.map((method, i) => (
                    <Chip
                      key={i}
                      label={method}
                      sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}
                    />
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                  Similar Cases Found
                </Typography>
                <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                      <CompareArrows />
                    </Avatar>
                    <Box>
                      <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                        {selectedCase?.aiAnalysis?.similarCases} cases
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        with similar fraud patterns detected
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Box>

              <Alert severity="error" sx={{ background: alpha(COLORS.error.main, 0.1), border: `1px solid ${COLORS.error.main}` }}>
                <AlertTitle sx={{ fontWeight: 700 }}>AI Recommendation</AlertTitle>
                {selectedCase?.aiAnalysis?.recommendation}
              </Alert>
            </Stack>
          </Box>
        )}

        {/* Decision Tab */}
        {activeTab === 3 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3, fontWeight: 700 }}>
              Make Decision
            </Typography>
            <Stack spacing={3}>
              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                <AlertTitle>Important</AlertTitle>
                This decision will be logged and is permanent. Please review all evidence carefully.
              </Alert>

              <Stack direction="row" spacing={2}>
                <DangerButton fullWidth startIcon={<Block />} onClick={handleBanCandidate}>
                  Ban Candidate Permanently
                </DangerButton>
                <SecondaryButton fullWidth startIcon={<Warning />}>
                  Issue Warning Only
                </SecondaryButton>
              </Stack>

              <Stack direction="row" spacing={2}>
                <SecondaryButton fullWidth startIcon={<CheckCircle />} onClick={() => handleDismissFraud(selectedCase)}>
                  Dismiss as False Positive
                </SecondaryButton>
                <SecondaryButton fullWidth startIcon={<Assignment />} onClick={() => handleEscalate(selectedCase)}>
                  Escalate to Investigation
                </SecondaryButton>
              </Stack>
            </Stack>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setReviewModalOpen(false)}>
          Cancel
        </SecondaryButton>
        <PrimaryButton startIcon={<Send />}>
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.error, animation: `${shake} 3s infinite` }}>
                  <Security sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      Detected Fraud Cases
                    </Typography>
                    <Badge badgeContent={stats.total} sx={{ '& .MuiBadge-badge': { background: COLORS.error.main } }} />
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    AI-detected fraud cases requiring review and action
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
            { label: 'Total Detected', value: stats.total, icon: <Security />, color: COLORS.error.main },
            { label: 'Active Investigations', value: stats.active, icon: <HourglassEmpty />, color: COLORS.warning.main },
            { label: 'Confirmed Fraud', value: stats.confirmed, icon: <CheckCircle />, color: COLORS.error.dark },
            { label: 'False Positives', value: stats.falsePositives, icon: <ErrorIcon />, color: COLORS.info.main },
            { label: 'Candidates Banned', value: stats.banned, icon: <PersonOff />, color: COLORS.error.main },
            { label: 'Prevention Rate', value: `${stats.preventionRate}%`, icon: <VerifiedUser />, color: COLORS.success.main },
          ].map((stat, i) => (
            <Grid item xs={6} sm={4} md={2} key={i}>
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
                placeholder="Search fraud cases..."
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
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, v) => v && setViewMode(v)}
                size="small"
                sx={{
                  '& .MuiToggleButton-root': {
                    color: '#fff',
                    borderColor: COLORS.border.main,
                    '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                  },
                }}
              >
                <ToggleButton value="grid">Grid</ToggleButton>
                <ToggleButton value="list">List</ToggleButton>
              </ToggleButtonGroup>
              <Chip
                label={`${filteredCases.length} cases`}
                sx={{ background: COLORS.error.bg, color: COLORS.error.main, fontWeight: 600 }}
              />
            </Stack>
          </Stack>
        </GlassCard>

        {/* Fraud Cases Grid */}
        <Grid container spacing={3}>
          {filteredCases.map((fraudCase, i) => (
            <Grid item xs={12} md={6} lg={4} key={fraudCase.id}>
              <FraudCaseCard severity={fraudCase.severity} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <CardContent>
                  <Stack spacing={2}>
                    {/* Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 40, height: 40, background: FRAUD_CATEGORIES[fraudCase.fraudCategory].color }}>
                          {FRAUD_CATEGORIES[fraudCase.fraudCategory].icon}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700 }}>
                            {fraudCase.id}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {new Date(fraudCase.detectionDate).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Stack>
                      <SeverityBadge label={fraudCase.severity.toUpperCase()} severity={fraudCase.severity} size="small" />
                    </Stack>

                    <Divider sx={{ borderColor: COLORS.border.main }} />

                    {/* Fraud Type */}
                    <Box>
                      <Chip
                        label={fraudCase.fraudType}
                        sx={{
                          width: '100%',
                          height: 'auto',
                          py: 1,
                          background: alpha(FRAUD_CATEGORIES[fraudCase.fraudCategory].color, 0.15),
                          color: FRAUD_CATEGORIES[fraudCase.fraudCategory].color,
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
                          {fraudCase.candidateName}
                        </Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Business sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                        <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                          {fraudCase.companyName}
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Confidence */}
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          AI Confidence
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                          {fraudCase.confidence}%
                        </Typography>
                      </Stack>
                      <ConfidenceBar confidence={fraudCase.confidence} />
                    </Box>

                    {/* Evidence & Status */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Chip
                        icon={<AttachFile sx={{ fontSize: 14 }} />}
                        label={`${fraudCase.evidenceCount} evidence`}
                        size="small"
                        sx={{ background: COLORS.background.secondary, color: '#fff' }}
                      />
                      <Chip
                        label={fraudCase.status}
                        size="small"
                        sx={{
                          background: fraudCase.status === 'confirmed' ? COLORS.error.bg : fraudCase.status === 'under-review' ? COLORS.warning.bg : COLORS.info.bg,
                          color: fraudCase.status === 'confirmed' ? COLORS.error.main : fraudCase.status === 'under-review' ? COLORS.warning.main : COLORS.info.main,
                        }}
                      />
                    </Stack>

                    {fraudCase.assignedTo && (
                      <Paper sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <AdminPanelSettings sx={{ fontSize: 16, color: COLORS.primary.main }} />
                          <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                            Assigned to: <span style={{ color: '#fff', fontWeight: 600 }}>{fraudCase.assignedTo}</span>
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
                      onClick={() => handleReviewCase(fraudCase)}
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
              </FraudCaseCard>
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

export default DetectedCases;