/**
 * ============================================================
 * 🔎 INVESTIGATION QUEUE - SUPER ADMIN FRAUD DETECTION
 * ============================================================
 * Complete investigation workflow system with:
 * - Priority-based queue (Critical/High/Medium/Low)
 * - 5-step investigation workflow
 * - Evidence gathering and analysis tools
 * - Team collaboration features
 * - Investigation assignment system
 * - Progress tracking with deadlines
 * - Communication center
 * - Decision workflow with actions
 * - Investigation history and notes
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Divider, List, ListItem, ListItemText,
  ListItemAvatar, Tooltip, Card, CardContent, CardActions, Alert, AlertTitle,
  Snackbar, Dialog, DialogTitle, DialogContent, DialogActions, Stepper, Step,
  StepLabel, StepContent, LinearProgress, FormControl, InputLabel, Select,
  MenuItem, Tabs, Tab, Accordion, AccordionSummary,
  AccordionDetails, Badge, ToggleButtonGroup, ToggleButton, RadioGroup,
  FormControlLabel, Radio, Autocomplete,
} from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineContent, TimelineDot, TimelineOppositeContent,
} from '@mui/lab';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assignment, HourglassEmpty, CheckCircle, Schedule, TrendingUp, Person,
  Business, CalendarToday, AccessTime, PriorityHigh, Warning, Search,
  FilterList, Refresh, CloudDownload, Close, ExpandMore, Visibility,
  Send, Delete, Edit, AttachFile, Comment, Timeline as TimelineIcon,
  Assessment, CompareArrows, Science, Email, Notifications, Psychology,
  Group, PersonAdd, MoreVert, Flag, Security, Block, DoneAll, PlayArrow,
  Pause, Cancel, Forward, AccountCircle, AdminPanelSettings, Speed,
  InfoOutlined, ErrorOutline, InsertChart, Analytics, Ballot, Report,
  VerifiedUser, Navigation, KeyboardArrowRight, Add, Remove, Image,
  Description, GraphicEq, Videocam, BarChart, PieChart, ShowChart,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.5}`;
const spin = keyframes`0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}`;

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
    background: 'radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)',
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

const InvestigationCard = styled(Card)(({ priority }) => {
  const getPriorityColor = () => {
    if (priority === 'critical') return COLORS.error.dark;
    if (priority === 'high') return COLORS.error.main;
    if (priority === 'medium') return COLORS.warning.main;
    return COLORS.success.main;
  };
  const color = getPriorityColor();
  
  return {
    background: COLORS.background.paper,
    borderRadius: RADIUS.lg,
    border: `2px solid ${color}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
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

const PriorityBadge = styled(Chip)(({ priority }) => {
  const getPriorityConfig = () => {
    if (priority === 'critical') return { color: COLORS.error.dark, icon: '🔴', label: 'CRITICAL' };
    if (priority === 'high') return { color: COLORS.error.main, icon: '🟠', label: 'HIGH' };
    if (priority === 'medium') return { color: COLORS.warning.main, icon: '🟡', label: 'MEDIUM' };
    return { color: COLORS.success.main, icon: '🟢', label: 'LOW' };
  };
  const config = getPriorityConfig();
  
  return {
    height: 28,
    borderRadius: RADIUS.sm,
    fontWeight: 700,
    fontSize: '0.75rem',
    background: alpha(config.color, 0.15),
    color: config.color,
    border: `1px solid ${alpha(config.color, 0.3)}`,
    animation: priority === 'critical' ? `${pulse} 2s infinite` : 'none',
  };
});

const ProgressBar = styled(Box)(({ progress, color = COLORS.primary.main }) => ({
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
    width: `${progress}%`,
    height: '100%',
    background: color,
    transition: 'width 0.5s ease',
  },
}));

const DeadlineChip = styled(Chip)(({ urgent }) => ({
  background: urgent ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.info.main, 0.15),
  color: urgent ? COLORS.error.main : COLORS.info.main,
  border: `1px solid ${urgent ? COLORS.error.main : COLORS.info.main}`,
  fontWeight: 600,
  animation: urgent ? `${pulse} 2s infinite` : 'none',
}));

const WorkflowStep = styled(Paper)(({ active, completed }) => ({
  padding: '16px',
  background: active ? alpha(COLORS.primary.main, 0.1) : completed ? alpha(COLORS.success.main, 0.05) : COLORS.background.secondary,
  border: `2px solid ${active ? COLORS.primary.main : completed ? COLORS.success.main : COLORS.border.main}`,
  borderRadius: RADIUS.md,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.light,
    transform: 'translateX(4px)',
  },
}));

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

// Investigation Workflow Steps
const WORKFLOW_STEPS = [
  {
    id: 'initial-review',
    label: 'Initial Review',
    icon: <Visibility />,
    description: 'Review AI evidence and case details',
    tasks: ['Review AI detection report', 'Watch interview recording', 'Check candidate history', 'Verify company feedback'],
  },
  {
    id: 'evidence-gathering',
    label: 'Evidence Gathering',
    icon: <AttachFile />,
    description: 'Collect additional evidence and information',
    tasks: ['Request additional evidence', 'Contact company for input', 'Contact candidate for explanation', 'Cross-reference with other cases'],
  },
  {
    id: 'analysis',
    label: 'Analysis',
    icon: <Assessment />,
    description: 'Expert analysis and pattern matching',
    tasks: ['Expert review', 'Request second opinion', 'Pattern analysis', 'Risk assessment'],
  },
  {
    id: 'decision',
    label: 'Decision',
    icon: <Ballot />,
    description: 'Make final decision on the case',
    tasks: ['Confirm fraud → Ban candidate', 'False positive → Clear candidate', 'Inconclusive → Monitor/Warning', 'Partial violation → Warning + Note'],
  },
  {
    id: 'action',
    label: 'Action',
    icon: <Send />,
    description: 'Execute decision and close case',
    tasks: ['Execute decision', 'Notify parties', 'Update records', 'Close case'],
  },
];

// Mock Investigation Cases
const MOCK_INVESTIGATIONS = [
  {
    id: 'INV-2024-001',
    caseId: 'FRAUD-2024-001',
    candidateName: 'Rajesh Kumar',
    candidateInitials: 'RK',
    companyName: 'TCS',
    fraudType: 'Multiple Persons Detected',
    priority: 'critical',
    assignedTo: 'Admin Sarah',
    assignedToAvatar: 'AS',
    createdDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    deadline: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
    currentStep: 1,
    progress: 40,
    status: 'In Progress',
    evidenceCount: 12,
    confidence: 98,
    notes: 3,
    collaborators: ['Admin Mike', 'Expert John'],
    tags: ['proxy-interview', 'identity-fraud', 'high-risk'],
    timeline: [
      { date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), action: 'Case created from fraud detection', user: 'System' },
      { date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), action: 'Assigned to Admin Sarah', user: 'Super Admin' },
      { date: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), action: 'Initial review completed', user: 'Admin Sarah' },
      { date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), action: 'Requested additional video evidence', user: 'Admin Sarah' },
    ],
    riskScore: 95,
  },
  {
    id: 'INV-2024-002',
    caseId: 'FRAUD-2024-003',
    candidateName: 'Amit Patel',
    candidateInitials: 'AP',
    companyName: 'Wipro',
    fraudType: 'AI-Generated Answers',
    priority: 'high',
    assignedTo: 'Admin Mike',
    assignedToAvatar: 'AM',
    createdDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    deadline: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(), // 18 hours from now
    currentStep: 2,
    progress: 60,
    status: 'Gathering Evidence',
    evidenceCount: 5,
    confidence: 78,
    notes: 5,
    collaborators: ['Admin Sarah'],
    tags: ['ai-assistance', 'technical-fraud'],
    timeline: [
      { date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), action: 'Case created from fraud detection', user: 'System' },
      { date: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(), action: 'Assigned to Admin Mike', user: 'Super Admin' },
      { date: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(), action: 'Contacted company for feedback', user: 'Admin Mike' },
    ],
    riskScore: 78,
  },
  {
    id: 'INV-2024-003',
    caseId: 'FRAUD-2024-005',
    candidateName: 'Vikram Singh',
    candidateInitials: 'VS',
    companyName: 'HCL',
    fraudType: 'Eye Movement Patterns',
    priority: 'medium',
    assignedTo: null,
    assignedToAvatar: null,
    createdDate: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    deadline: new Date(Date.now() + 66 * 60 * 60 * 1000).toISOString(), // 66 hours (3 days) from now
    currentStep: 0,
    progress: 0,
    status: 'Pending Assignment',
    evidenceCount: 4,
    confidence: 65,
    notes: 0,
    collaborators: [],
    tags: ['behavioral', 'low-confidence'],
    timeline: [
      { date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), action: 'Case created from fraud detection', user: 'System' },
    ],
    riskScore: 65,
  },
];

// Main Component
const InvestigationQueue = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [investigationModalOpen, setInvestigationModalOpen] = useState(false);
  const [selectedInvestigation, setSelectedInvestigation] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');

  // Statistics
  const stats = useMemo(() => {
    const inQueue = MOCK_INVESTIGATIONS.length;
    const avgTime = '18h'; // Mock average investigation time
    const oldestCase = Math.floor((Date.now() - new Date(MOCK_INVESTIGATIONS[0].createdDate).getTime()) / (1000 * 60 * 60 * 24));
    const resolvedToday = 2; // Mock resolved count
    const pending = MOCK_INVESTIGATIONS.filter(i => !i.assignedTo).length;

    return { inQueue, avgTime, oldestCase, resolvedToday, pending };
  }, []);

  // Filtered Investigations
  const filteredInvestigations = useMemo(() => {
    let filtered = [...MOCK_INVESTIGATIONS];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(i =>
        i.id.toLowerCase().includes(q) ||
        i.candidateName.toLowerCase().includes(q) ||
        i.companyName.toLowerCase().includes(q)
      );
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(i => i.priority === priorityFilter);
    }

    if (assigneeFilter !== 'all') {
      if (assigneeFilter === 'unassigned') {
        filtered = filtered.filter(i => !i.assignedTo);
      } else {
        filtered = filtered.filter(i => i.assignedTo === assigneeFilter);
      }
    }

    return filtered;
  }, [searchQuery, priorityFilter, assigneeFilter]);

  // Handlers
  const handleOpenInvestigation = (investigation) => {
    setSelectedInvestigation(investigation);
    setInvestigationModalOpen(true);
  };

  const handleAssignToMe = (investigation) => {
    setSnackbar({ open: true, message: `${investigation.id} assigned to you`, severity: 'success' });
  };

  const handleEscalate = (investigation) => {
    setSnackbar({ open: true, message: `${investigation.id} escalated to senior admin`, severity: 'warning' });
  };

  const handleCloseCase = () => {
    setSnackbar({ open: true, message: `Investigation ${selectedInvestigation?.id} closed`, severity: 'success' });
    setInvestigationModalOpen(false);
  };

  const calculateTimeRemaining = (deadline) => {
    const now = new Date();
    const end = new Date(deadline);
    const hours = Math.floor((end - now) / (1000 * 60 * 60));
    const isUrgent = hours < 12;
    return { hours, isUrgent };
  };

  // Render Investigation Modal
  const renderInvestigationModal = () => (
    <Dialog
      open={investigationModalOpen}
      onClose={() => setInvestigationModalOpen(false)}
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
              Investigation: {selectedInvestigation?.id}
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              {selectedInvestigation?.fraudType} • {selectedInvestigation?.candidateName}
            </Typography>
          </Stack>
          <IconButton onClick={() => setInvestigationModalOpen(false)} sx={{ color: '#fff' }}>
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
          <Tab label="Workflow" />
          <Tab label="Evidence" />
          <Tab label="Timeline" />
          <Tab label="Collaboration" />
        </Tabs>

        {/* Workflow Tab */}
        {activeTab === 0 && (
          <Box sx={{ p: 3 }}>
            <Box sx={{ mb: 3 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary }}>
                  Investigation Progress
                </Typography>
                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                  {selectedInvestigation?.progress}% Complete
                </Typography>
              </Stack>
              <ProgressBar progress={selectedInvestigation?.progress} />
            </Box>

            <Stepper activeStep={selectedInvestigation?.currentStep} orientation="vertical">
              {WORKFLOW_STEPS.map((step, index) => (
                <Step key={step.id}>
                  <StepLabel
                    StepIconComponent={() => (
                      <Avatar
                        sx={{
                          width: 40,
                          height: 40,
                          background: index <= selectedInvestigation?.currentStep ? GRADIENTS.primary : COLORS.background.secondary,
                          border: `2px solid ${index === selectedInvestigation?.currentStep ? COLORS.primary.main : COLORS.border.main}`,
                        }}
                      >
                        {step.icon}
                      </Avatar>
                    )}
                  >
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>{step.label}</Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {step.description}
                    </Typography>
                  </StepLabel>
                  <StepContent>
                    <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, mb: 2 }}>
                      <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                        Tasks:
                      </Typography>
                      <Stack spacing={1}>
                        {step.tasks.map((task, i) => (
                          <Stack direction="row" spacing={1} key={i} alignItems="center">
                            <CheckCircle sx={{ fontSize: 16, color: COLORS.success.main }} />
                            <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                              {task}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </Paper>
                    {index === selectedInvestigation?.currentStep && (
                      <Stack direction="row" spacing={1.5}>
                        <PrimaryButton size="small" startIcon={<DoneAll />}>
                          Complete Step
                        </PrimaryButton>
                        <SecondaryButton size="small">Skip</SecondaryButton>
                      </Stack>
                    )}
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </Box>
        )}

        {/* Evidence Tab */}
        {activeTab === 1 && (
          <Box sx={{ p: 3 }}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
                  Investigation Tools
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { title: 'Timeline Builder', icon: <TimelineIcon />, color: COLORS.primary.main, desc: 'Create event timeline' },
                    { title: 'Evidence Comparison', icon: <CompareArrows />, color: COLORS.secondary.main, desc: 'Side-by-side analysis' },
                    { title: 'Pattern Matcher', icon: <Analytics />, color: COLORS.success.main, desc: 'Find similar cases' },
                    { title: 'Risk Calculator', icon: <Assessment />, color: COLORS.warning.main, desc: 'Assess fraud probability' },
                    { title: 'Communication Center', icon: <Email />, color: COLORS.info.main, desc: 'Send/receive messages' },
                    { title: 'Document Upload', icon: <AttachFile />, color: COLORS.error.main, desc: 'Add external evidence' },
                  ].map((tool, i) => (
                    <Grid item xs={12} md={4} key={i}>
                      <Paper
                        sx={{
                          p: 2.5,
                          background: COLORS.background.secondary,
                          border: `1px solid ${COLORS.border.main}`,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: tool.color,
                            transform: 'translateY(-4px)',
                          },
                        }}
                      >
                        <Stack spacing={1.5} alignItems="center" textAlign="center">
                          <Avatar sx={{ width: 48, height: 48, background: alpha(tool.color, 0.15), color: tool.color }}>
                            {tool.icon}
                          </Avatar>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>{tool.title}</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {tool.desc}
                          </Typography>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Divider sx={{ borderColor: COLORS.border.main }} />

              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
                  Evidence Files ({selectedInvestigation?.evidenceCount})
                </Typography>
                <Stack spacing={1.5}>
                  {Array.from({ length: selectedInvestigation?.evidenceCount || 0 }, (_, i) => (
                    <Paper key={i} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                          {i % 3 === 0 ? <Videocam /> : i % 3 === 1 ? <Image /> : <Description />}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            Evidence {i + 1} - {i % 3 === 0 ? 'Video' : i % 3 === 1 ? 'Screenshot' : 'Document'}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Uploaded {Math.floor(Math.random() * 48)} hours ago
                          </Typography>
                        </Box>
                        <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                          <Visibility />
                        </IconButton>
                        <IconButton size="small" sx={{ color: COLORS.success.main }}>
                          <CloudDownload />
                        </IconButton>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Box>
        )}

        {/* Timeline Tab */}
        {activeTab === 2 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3, fontWeight: 700 }}>
              Investigation Timeline
            </Typography>
            <Timeline position="right">
              {selectedInvestigation?.timeline?.map((event, i) => (
                <TimelineItem key={i}>
                  <TimelineOppositeContent sx={{ color: COLORS.text.tertiary, maxWidth: '150px' }}>
                    {new Date(event.date).toLocaleString()}
                  </TimelineOppositeContent>
                  <TimelineSeparator>
                    <TimelineDot sx={{ background: i === 0 ? COLORS.success.main : COLORS.primary.main }}>
                      {i === 0 ? <Add /> : <CheckCircle />}
                    </TimelineDot>
                    {i < selectedInvestigation.timeline.length - 1 && <TimelineConnector />}
                  </TimelineSeparator>
                  <TimelineContent>
                    <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>{event.action}</Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        by {event.user}
                      </Typography>
                    </Paper>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </Box>
        )}

        {/* Collaboration Tab */}
        {activeTab === 3 && (
          <Box sx={{ p: 3 }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
                  Team Collaboration
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Group sx={{ color: COLORS.primary.main }} />
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>Assigned To</Typography>
                        </Stack>
                        {selectedInvestigation?.assignedTo ? (
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ background: COLORS.primary.main }}>
                              {selectedInvestigation.assignedToAvatar}
                            </Avatar>
                            <Typography sx={{ color: '#fff' }}>{selectedInvestigation.assignedTo}</Typography>
                          </Stack>
                        ) : (
                          <Alert severity="warning">Not assigned yet</Alert>
                        )}
                      </Stack>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <PersonAdd sx={{ color: COLORS.secondary.main }} />
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>Collaborators</Typography>
                        </Stack>
                        <Stack spacing={1}>
                          {selectedInvestigation?.collaborators?.map((collab, i) => (
                            <Chip
                              key={i}
                              label={collab}
                              avatar={<Avatar>{collab.split(' ').map(n => n[0]).join('')}</Avatar>}
                              sx={{ background: COLORS.background.paper, color: '#fff' }}
                            />
                          ))}
                          {selectedInvestigation?.collaborators?.length === 0 && (
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              No collaborators yet
                            </Typography>
                          )}
                        </Stack>
                        <PrimaryButton size="small" startIcon={<PersonAdd />}>
                          Add Collaborator
                        </PrimaryButton>
                      </Stack>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ borderColor: COLORS.border.main }} />

              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
                  Internal Notes ({selectedInvestigation?.notes})
                </Typography>
                <Stack spacing={2}>
                  <ModernTextField
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Add investigation notes..."
                  />
                  <Stack direction="row" spacing={2}>
                    <PrimaryButton startIcon={<Comment />}>Add Note</PrimaryButton>
                    <SecondaryButton startIcon={<AttachFile />}>Attach File</SecondaryButton>
                  </Stack>
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1.5, fontWeight: 600 }}>
                  Quick Actions
                </Typography>
                <Stack spacing={1.5}>
                  <SecondaryButton fullWidth startIcon={<Email />}>
                    Request Second Opinion
                  </SecondaryButton>
                  <SecondaryButton fullWidth startIcon={<Notifications />}>
                    Tag Expert (@mention)
                  </SecondaryButton>
                  <SecondaryButton fullWidth startIcon={<Group />}>
                    Create Investigation Group
                  </SecondaryButton>
                </Stack>
              </Box>
            </Stack>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setInvestigationModalOpen(false)}>
          Close
        </SecondaryButton>
        <SecondaryButton startIcon={<Forward />}>
          Escalate
        </SecondaryButton>
        <PrimaryButton startIcon={<DoneAll />} onClick={handleCloseCase}>
          Close Case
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.warning }}>
                  <Assignment sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                      Investigation Queue
                    </Typography>
                    <Badge badgeContent={stats.inQueue} sx={{ '& .MuiBadge-badge': { background: COLORS.warning.main } }} />
                  </Stack>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Active fraud investigations requiring review and decision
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
            { label: 'Cases in Queue', value: stats.inQueue, icon: <HourglassEmpty />, color: COLORS.warning.main },
            { label: 'Avg Investigation Time', value: stats.avgTime, icon: <Speed />, color: COLORS.info.main },
            { label: 'Oldest Case', value: `${stats.oldestCase}d`, icon: <Schedule />, color: COLORS.error.main },
            { label: 'Resolved Today', value: stats.resolvedToday, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Pending Assignment', value: stats.pending, icon: <PersonAdd />, color: COLORS.secondary.main },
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
                placeholder="Search investigations..."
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
              <ToggleButtonGroup
                value={priorityFilter}
                exclusive
                onChange={(e, v) => v && setPriorityFilter(v)}
                size="small"
                sx={{
                  '& .MuiToggleButton-root': {
                    color: '#fff',
                    borderColor: COLORS.border.main,
                    textTransform: 'none',
                    '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                  },
                }}
              >
                <ToggleButton value="all">All</ToggleButton>
                <ToggleButton value="critical">🔴 Critical</ToggleButton>
                <ToggleButton value="high">🟠 High</ToggleButton>
                <ToggleButton value="medium">🟡 Medium</ToggleButton>
                <ToggleButton value="low">🟢 Low</ToggleButton>
              </ToggleButtonGroup>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <Select
                  value={assigneeFilter}
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Assignees</MenuItem>
                  <MenuItem value="unassigned">Unassigned</MenuItem>
                  <MenuItem value="Admin Sarah">Admin Sarah</MenuItem>
                  <MenuItem value="Admin Mike">Admin Mike</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </Stack>
        </GlassCard>

        {/* Investigation Cards */}
        <Grid container spacing={3}>
          {filteredInvestigations.map((investigation, i) => {
            const { hours, isUrgent } = calculateTimeRemaining(investigation.deadline);
            return (
              <Grid item xs={12} key={investigation.id}>
                <InvestigationCard priority={investigation.priority} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <CardContent>
                    <Grid container spacing={3}>
                      {/* Left Column */}
                      <Grid item xs={12} md={8}>
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar sx={{ width: 48, height: 48, background: COLORS.error.main }}>
                                {investigation.candidateInitials}
                              </Avatar>
                              <Box>
                                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                                  {investigation.id}
                                </Typography>
                                <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                                  {investigation.fraudType}
                                </Typography>
                              </Box>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <PriorityBadge label={investigation.priority.toUpperCase()} priority={investigation.priority} />
                              <DeadlineChip
                                icon={<AccessTime />}
                                label={`${hours}h left`}
                                size="small"
                                urgent={isUrgent}
                              />
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Details Grid */}
                          <Grid container spacing={2}>
                            {[
                              { label: 'Candidate', value: investigation.candidateName, icon: <Person /> },
                              { label: 'Company', value: investigation.companyName, icon: <Business /> },
                              { label: 'Case ID', value: investigation.caseId, icon: <Flag /> },
                              { label: 'Status', value: investigation.status, icon: <Assessment /> },
                              { label: 'Evidence', value: `${investigation.evidenceCount} items`, icon: <AttachFile /> },
                              { label: 'Risk Score', value: `${investigation.riskScore}%`, icon: <Security /> },
                            ].map((item, idx) => (
                              <Grid item xs={6} md={4} key={idx}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                  {React.cloneElement(item.icon, { sx: { fontSize: 16, color: COLORS.text.tertiary } })}
                                  <Box>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                      {item.label}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                      {item.value}
                                    </Typography>
                                  </Box>
                                </Stack>
                              </Grid>
                            ))}
                          </Grid>

                          {/* Progress */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Progress: Step {investigation.currentStep + 1} of {WORKFLOW_STEPS.length}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                {investigation.progress}%
                              </Typography>
                            </Stack>
                            <ProgressBar progress={investigation.progress} />
                          </Box>

                          {/* Tags */}
                          <Stack direction="row" spacing={1} flexWrap="wrap">
                            {investigation.tags.map((tag, idx) => (
                              <Chip
                                key={idx}
                                label={tag}
                                size="small"
                                sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                              />
                            ))}
                          </Stack>
                        </Stack>
                      </Grid>

                      {/* Right Column */}
                      <Grid item xs={12} md={4}>
                        <Stack spacing={2}>
                          {/* Assignment */}
                          <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              ASSIGNED TO
                            </Typography>
                            {investigation.assignedTo ? (
                              <Stack direction="row" spacing={1.5} alignItems="center">
                                <Avatar sx={{ width: 32, height: 32, background: COLORS.primary.main }}>
                                  {investigation.assignedToAvatar}
                                </Avatar>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {investigation.assignedTo}
                                </Typography>
                              </Stack>
                            ) : (
                              <Alert severity="warning" sx={{ p: 1 }}>
                                <Typography variant="caption">Unassigned</Typography>
                              </Alert>
                            )}
                          </Paper>

                          {/* Collaborators */}
                          {investigation.collaborators.length > 0 && (
                            <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                                COLLABORATORS
                              </Typography>
                              <Stack direction="row" spacing={0.5}>
                                {investigation.collaborators.map((collab, idx) => (
                                  <Avatar key={idx} sx={{ width: 28, height: 28, fontSize: '0.7rem', background: COLORS.secondary.main }}>
                                    {collab.split(' ').map(n => n[0]).join('')}
                                  </Avatar>
                                ))}
                              </Stack>
                            </Paper>
                          )}

                          {/* Actions */}
                          <Stack spacing={1.5}>
                            <PrimaryButton
                              fullWidth
                              startIcon={<Visibility />}
                              onClick={() => handleOpenInvestigation(investigation)}
                            >
                              Open Investigation
                            </PrimaryButton>
                            {!investigation.assignedTo && (
                              <SecondaryButton
                                fullWidth
                                startIcon={<PersonAdd />}
                                onClick={() => handleAssignToMe(investigation)}
                              >
                                Assign to Me
                              </SecondaryButton>
                            )}
                            <SecondaryButton
                              fullWidth
                              startIcon={<Forward />}
                              onClick={() => handleEscalate(investigation)}
                            >
                              Escalate
                            </SecondaryButton>
                          </Stack>
                        </Stack>
                      </Grid>
                    </Grid>
                  </CardContent>
                </InvestigationCard>
              </Grid>
            );
          })}
        </Grid>

        {/* Investigation Modal */}
        {renderInvestigationModal()}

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

export default InvestigationQueue;