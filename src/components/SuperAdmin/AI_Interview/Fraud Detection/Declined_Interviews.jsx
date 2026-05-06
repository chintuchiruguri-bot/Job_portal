/**
 * ============================================================
 * ❌ DECLINED CASES - SUPER ADMIN FRAUD DETECTION
 * ============================================================
 * Complete declined fraud cases management with:
 * - False positive tracking
 * - Decline reason categorization
 * - Learning system for AI improvement
 * - Investigation summaries
 * - Feedback mechanism to AI models
 * - Pattern whitelisting
 * - Decision review capability
 * - Analytics on decline reasons
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Divider, Tooltip, Card, CardContent,
  CardActions, Alert, AlertTitle, Snackbar, Dialog, DialogTitle, DialogContent,
  DialogActions, FormControl, InputLabel, Select, MenuItem, ToggleButtonGroup,
  ToggleButton, Accordion, AccordionSummary, AccordionDetails, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Cancel, CheckCircle, ErrorOutline, TrendingDown, Science, Person,
  Business, CalendarToday, Flag, Search, FilterList, Refresh, CloudDownload,
  Close, ExpandMore, Visibility, Edit, Delete, RestorePage, Psychology,
  Assessment, Timeline, InfoOutlined, Warning, Block, Security, Category,
  LocalOffer, BarChart, InsertChart, ShowChart, CompareArrows, Feedback,
  Engineering, Update, VerifiedUser, Settings, Code, DataUsage, TrendingUp,
  ThumbDown, ThumbUp, Comment, AttachFile, AccountCircle, AdminPanelSettings,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;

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
  info: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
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
    background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)',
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

const DeclinedCaseCard = styled(Card)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  border: `2px solid ${COLORS.success.main}`,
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
    background: COLORS.success.main,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 24px ${alpha(COLORS.success.main, 0.25)}`,
  },
});

const DeclineReasonChip = styled(Chip)(({ reason }) => {
  const getReasonColor = () => {
    if (reason === 'false-positive') return COLORS.success.main;
    if (reason === 'insufficient-evidence') return COLORS.warning.main;
    if (reason === 'technical-issue') return COLORS.info.main;
    return COLORS.secondary.main;
  };
  const color = getReasonColor();
  
  return {
    background: alpha(color, 0.15),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
    fontWeight: 600,
  };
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

// Decline Reasons
const DECLINE_REASONS = {
  'false-positive': {
    name: 'False Positive (AI Error)',
    color: COLORS.success.main,
    icon: <CheckCircle />,
    description: 'AI incorrectly flagged legitimate behavior',
  },
  'insufficient-evidence': {
    name: 'Insufficient Evidence',
    color: COLORS.warning.main,
    icon: <ErrorOutline />,
    description: 'Not enough evidence to confirm fraud',
  },
  'explainable-behavior': {
    name: 'Explainable Behavior',
    color: COLORS.info.main,
    icon: <InfoOutlined />,
    description: 'Suspicious activity has valid explanation',
  },
  'technical-issue': {
    name: 'Technical Issue',
    color: COLORS.secondary.main,
    icon: <Engineering />,
    description: 'Camera, microphone, or connection problems',
  },
  'environmental-factor': {
    name: 'Environmental Factor',
    color: COLORS.primary.main,
    icon: <LocalOffer />,
    description: 'Background noise, lighting, or setup issues',
  },
  'policy-exception': {
    name: 'Policy Exception',
    color: COLORS.warning.light,
    icon: <Security />,
    description: 'Approved exception to standard policy',
  },
  'admin-override': {
    name: 'Admin Override',
    color: COLORS.error.main,
    icon: <AdminPanelSettings />,
    description: 'Manual override by administrator',
  },
};

// Mock Declined Cases
const generateMockDeclinedCases = () => {
  const candidates = [
    'Ananya Gupta', 'Rohan Verma', 'Meera Shah', 'Karthik Nair', 'Divya Menon',
    'Sanjay Reddy', 'Priya Iyer', 'Arjun Desai', 'Neha Kapoor', 'Vivek Sharma',
  ];
  const companies = ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra', 'HCL', 'Accenture'];
  const originalFraudTypes = [
    'Eye Movement Patterns',
    'Background Noise Detection',
    'Poor Video Quality',
    'Tab Switching',
    'Unusual Response Timing',
    'Environmental Distraction',
  ];
  const declineReasonKeys = Object.keys(DECLINE_REASONS);
  
  return Array.from({ length: 12 }, (_, i) => ({
    id: `DEC-2024-${String(i + 1).padStart(3, '0')}`,
    originalCaseId: `FRAUD-2024-${String(i + 20).padStart(4, '0')}`,
    candidateName: candidates[i % candidates.length],
    candidateInitials: candidates[i % candidates.length].split(' ').map(n => n[0]).join(''),
    companyName: companies[i % companies.length],
    originalFraudType: originalFraudTypes[i % originalFraudTypes.length],
    declineReason: declineReasonKeys[i % declineReasonKeys.length],
    declinedBy: i % 2 === 0 ? 'Admin Sarah' : 'Admin Mike',
    declineDate: new Date(Date.now() - (i + 1) * 2 * 24 * 60 * 60 * 1000).toISOString(),
    originalDetectionDate: new Date(Date.now() - (i + 2) * 2 * 24 * 60 * 60 * 1000).toISOString(),
    originalConfidence: Math.floor(Math.random() * 30) + 50, // 50-80%
    investigationSummary: 'After thorough review, the flagged behavior was determined to be caused by environmental factors rather than fraudulent intent. Candidate provided reasonable explanations.',
    lessonsLearned: [
      'AI needs better context awareness for environmental factors',
      'Detection threshold should be adjusted for specific scenarios',
      'Human review crucial for edge cases',
    ],
    aiImprovements: [
      'Update detection model to ignore ambient noise patterns',
      'Improve lighting condition analysis',
      'Add contextual awareness layer',
    ],
    feedback: i % 3 === 0 ? 'submitted' : 'pending',
  }));
};

const MOCK_DECLINED_CASES = generateMockDeclinedCases();

// Main Component
const DeclinedCases = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [reasonFilter, setReasonFilter] = useState('all');
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [viewMode, setViewMode] = useState('grid');

  // Statistics
  const stats = useMemo(() => {
    const total = MOCK_DECLINED_CASES.length;
    const falsePositiveRate = Math.floor((MOCK_DECLINED_CASES.filter(c => c.declineReason === 'false-positive').length / total) * 100);
    const mostCommon = Object.entries(
      MOCK_DECLINED_CASES.reduce((acc, c) => {
        acc[c.declineReason] = (acc[c.declineReason] || 0) + 1;
        return acc;
      }, {})
    ).sort((a, b) => b[1] - a[1])[0];
    const improvementNeeded = 3; // Mock: 3 areas

    return { total, falsePositiveRate, mostCommon: mostCommon ? DECLINE_REASONS[mostCommon[0]].name : 'N/A', improvementNeeded };
  }, []);

  // Filtered Cases
  const filteredCases = useMemo(() => {
    let filtered = [...MOCK_DECLINED_CASES];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(c =>
        c.id.toLowerCase().includes(q) ||
        c.candidateName.toLowerCase().includes(q) ||
        c.companyName.toLowerCase().includes(q)
      );
    }

    if (reasonFilter !== 'all') {
      filtered = filtered.filter(c => c.declineReason === reasonFilter);
    }

    return filtered;
  }, [searchQuery, reasonFilter]);

  // Handlers
  const handleReviewDecision = (declinedCase) => {
    setSelectedCase(declinedCase);
    setReviewModalOpen(true);
  };

  const handleReopenCase = () => {
    setSnackbar({ open: true, message: `Case ${selectedCase?.id} reopened for investigation`, severity: 'info' });
    setReviewModalOpen(false);
  };

  const handleProvideFeedback = () => {
    setSnackbar({ open: true, message: 'Feedback submitted to AI model training system', severity: 'success' });
  };

  const handleWhitelistPattern = () => {
    setSnackbar({ open: true, message: 'Pattern whitelisted - Will not trigger future alerts', severity: 'success' });
  };

  // Render Review Modal
  const renderReviewModal = () => {
    if (!selectedCase) return null;
    
    return (
    <Dialog
      open={reviewModalOpen}
      onClose={() => setReviewModalOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: COLORS.background.paper,
          borderRadius: RADIUS.xl,
          border: `1px solid ${COLORS.border.main}`,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack spacing={0.5}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
              Declined Case Review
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

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          {/* Original Detection */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Original Fraud Detection
            </Typography>
            <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Grid container spacing={2}>
                {[
                  { label: 'Case ID', value: selectedCase?.originalCaseId },
                  { label: 'Fraud Type', value: selectedCase?.originalFraudType },
                  { label: 'AI Confidence', value: `${selectedCase?.originalConfidence}%` },
                  { label: 'Detection Date', value: new Date(selectedCase?.originalDetectionDate).toLocaleDateString() },
                ].map((item, i) => (
                  <Grid item xs={6} key={i}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {item.value}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Box>

          {/* Decline Information */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Decline Information
            </Typography>
            <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ background: alpha(DECLINE_REASONS[selectedCase?.declineReason]?.color, 0.15), color: DECLINE_REASONS[selectedCase?.declineReason]?.color }}>
                    {DECLINE_REASONS[selectedCase?.declineReason]?.icon}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                      {DECLINE_REASONS[selectedCase?.declineReason]?.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {DECLINE_REASONS[selectedCase?.declineReason]?.description}
                    </Typography>
                  </Box>
                </Stack>
                <Divider sx={{ borderColor: COLORS.border.main }} />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                      Declined By
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {selectedCase?.declinedBy}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                      Decline Date
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {new Date(selectedCase?.declineDate).toLocaleDateString()}
                    </Typography>
                  </Grid>
                </Grid>
              </Stack>
            </Paper>
          </Box>

          {/* Investigation Summary */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Investigation Summary
            </Typography>
            <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                {selectedCase?.investigationSummary}
              </Typography>
            </Paper>
          </Box>

          {/* Lessons Learned */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Lessons Learned
            </Typography>
            <Stack spacing={1}>
              {selectedCase?.lessonsLearned?.map((lesson, i) => (
                <Paper key={i} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ width: 32, height: 32, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                      {i + 1}
                    </Avatar>
                    <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                      {lesson}
                    </Typography>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>

          {/* AI Improvements */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Recommended AI Improvements
            </Typography>
            <Stack spacing={1}>
              {selectedCase?.aiImprovements?.map((improvement, i) => (
                <Paper key={i} sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Science sx={{ color: COLORS.primary.main }} />
                    <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                      {improvement}
                    </Typography>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>

          {/* Feedback Status */}
          <Alert
            severity={selectedCase?.feedback === 'submitted' ? 'success' : 'warning'}
            sx={{ background: selectedCase?.feedback === 'submitted' ? alpha(COLORS.success.main, 0.1) : alpha(COLORS.warning.main, 0.1) }}
          >
            <AlertTitle>AI Model Feedback</AlertTitle>
            {selectedCase?.feedback === 'submitted'
              ? 'Feedback has been submitted to the AI training system'
              : 'Feedback pending - Click "Provide AI Feedback" to submit'}
          </Alert>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setReviewModalOpen(false)}>
          Close
        </SecondaryButton>
        <SecondaryButton startIcon={<RestorePage />} onClick={handleReopenCase}>
          Reopen Case
        </SecondaryButton>
        <PrimaryButton startIcon={<Feedback />} onClick={handleProvideFeedback}>
          Provide AI Feedback
        </PrimaryButton>
      </DialogActions>
    </Dialog>
    );
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <CheckCircle sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Declined Cases
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    False positives and dismissed fraud alerts with AI learning feedback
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
            { label: 'Total Declined', value: stats.total, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'False Positive Rate', value: `${stats.falsePositiveRate}%`, icon: <TrendingDown />, color: COLORS.warning.main },
            { label: 'Most Common Reason', value: stats.mostCommon, icon: <Category />, color: COLORS.info.main, subtitle: true },
            { label: 'Areas for Improvement', value: stats.improvementNeeded, icon: <Science />, color: COLORS.secondary.main },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Avatar sx={{ width: 44, height: 44, background: alpha(stat.color, 0.15), color: stat.color, mb: 1.5 }}>
                  {stat.icon}
                </Avatar>
                {stat.subtitle ? (
                  <>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {stat.value}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    {stat.value}
                  </Typography>
                )}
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
                placeholder="Search declined cases..."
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
              <FormControl size="small" sx={{ minWidth: 200 }}>
                <Select
                  value={reasonFilter}
                  onChange={(e) => setReasonFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Reasons</MenuItem>
                  {Object.entries(DECLINE_REASONS).map(([key, reason]) => (
                    <MenuItem key={key} value={key}>{reason.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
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
                <ToggleButton value="table">Table</ToggleButton>
              </ToggleButtonGroup>
              <Chip
                label={`${filteredCases.length} cases`}
                sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 600 }}
              />
            </Stack>
          </Stack>
        </GlassCard>

        {/* Declined Cases Grid */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {filteredCases.map((declinedCase, i) => (
              <Grid item xs={12} md={6} lg={4} key={declinedCase.id}>
                <DeclinedCaseCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                  <CardContent>
                    <Stack spacing={2}>
                      {/* Header */}
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar sx={{ width: 40, height: 40, background: COLORS.success.main }}>
                            {declinedCase.candidateInitials}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700 }}>
                              {declinedCase.id}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {new Date(declinedCase.declineDate).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Stack>
                        <Chip
                          icon={declinedCase.feedback === 'submitted' ? <ThumbUp /> : <ThumbDown />}
                          label={declinedCase.feedback}
                          size="small"
                          sx={{
                            background: declinedCase.feedback === 'submitted' ? COLORS.success.bg : COLORS.warning.bg,
                            color: declinedCase.feedback === 'submitted' ? COLORS.success.main : COLORS.warning.main,
                          }}
                        />
                      </Stack>

                      <Divider sx={{ borderColor: COLORS.border.main }} />

                      {/* Original Fraud Type */}
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                          ORIGINAL DETECTION
                        </Typography>
                        <Chip
                          label={declinedCase.originalFraudType}
                          sx={{
                            width: '100%',
                            background: alpha(COLORS.error.main, 0.15),
                            color: COLORS.error.main,
                            fontWeight: 600,
                          }}
                        />
                      </Box>

                      {/* Decline Reason */}
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                          DECLINE REASON
                        </Typography>
                        <DeclineReasonChip
                          label={DECLINE_REASONS[declinedCase.declineReason].name}
                          reason={declinedCase.declineReason}
                          sx={{ width: '100%' }}
                        />
                      </Box>

                      {/* Candidate & Company */}
                      <Stack spacing={1}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Person sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                          <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                            {declinedCase.candidateName}
                          </Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Business sx={{ fontSize: 16, color: COLORS.text.tertiary }} />
                          <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                            {declinedCase.companyName}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Admin Info */}
                      <Paper sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <AdminPanelSettings sx={{ fontSize: 16, color: COLORS.primary.main }} />
                          <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                            Declined by: <span style={{ color: '#fff', fontWeight: 600 }}>{declinedCase.declinedBy}</span>
                          </Typography>
                        </Stack>
                      </Paper>
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                      <PrimaryButton
                        fullWidth
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => handleReviewDecision(declinedCase)}
                      >
                        Review
                      </PrimaryButton>
                      <Tooltip title="More Actions">
                        <IconButton size="small" sx={{ color: '#fff', border: `1px solid ${COLORS.border.main}` }}>
                          <Security />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </CardActions>
                </DeclinedCaseCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <GlassCard>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ background: COLORS.background.secondary }}>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Case ID</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Candidate</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Original Type</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Decline Reason</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Declined By</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feedback</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCases.map((declinedCase) => (
                    <TableRow key={declinedCase.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                      <TableCell sx={{ color: COLORS.primary.main, fontWeight: 600 }}>{declinedCase.id}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar sx={{ width: 32, height: 32, background: COLORS.success.main, fontSize: '0.75rem' }}>
                            {declinedCase.candidateInitials}
                          </Avatar>
                          <Typography variant="body2" sx={{ color: '#fff' }}>
                            {declinedCase.candidateName}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={declinedCase.originalFraudType}
                          size="small"
                          sx={{ background: COLORS.error.bg, color: COLORS.error.main }}
                        />
                      </TableCell>
                      <TableCell>
                        <DeclineReasonChip
                          label={DECLINE_REASONS[declinedCase.declineReason].name}
                          reason={declinedCase.declineReason}
                          size="small"
                        />
                      </TableCell>
                      <TableCell sx={{ color: COLORS.text.secondary }}>{declinedCase.declinedBy}</TableCell>
                      <TableCell sx={{ color: COLORS.text.tertiary }}>
                        {new Date(declinedCase.declineDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={declinedCase.feedback}
                          size="small"
                          sx={{
                            background: declinedCase.feedback === 'submitted' ? COLORS.success.bg : COLORS.warning.bg,
                            color: declinedCase.feedback === 'submitted' ? COLORS.success.main : COLORS.warning.main,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={0.5}>
                          <Tooltip title="Review">
                            <IconButton size="small" onClick={() => handleReviewDecision(declinedCase)} sx={{ color: COLORS.primary.main }}>
                              <Visibility />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Provide Feedback">
                            <IconButton size="small" onClick={handleProvideFeedback} sx={{ color: COLORS.success.main }}>
                              <Feedback />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassCard>
        )}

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

export default DeclinedCases;