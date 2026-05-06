/**
 * ============================================================
 * 📋 TEMPLATES - SUPER ADMIN AI CONFIGURATION
 * ============================================================
 * Complete interview template management with:
 * - Template library (Document-Based/AI-Powered/Live Video)
 * - Template creation wizard with step-by-step flow
 * - Template categories and filtering
 * - Question assignment and ordering
 * - Difficulty level configuration
 * - Time limits and scoring settings
 * - Template preview and testing
 * - Clone, edit, activate/deactivate templates
 * - Usage statistics and analytics
 * - Template versioning
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Divider, Tooltip, Card, CardContent,
  CardActions, Alert, AlertTitle, Snackbar, Dialog, DialogTitle, DialogContent,
  DialogActions, FormControl, InputLabel, Select, MenuItem, Stepper, Step,
  StepLabel, StepContent, Switch, ToggleButtonGroup, ToggleButton, Tabs, Tab,
  List, ListItem, ListItemText, ListItemAvatar, ListItemSecondaryAction,
  Accordion, AccordionSummary, AccordionDetails, Radio, RadioGroup,
  FormControlLabel, Slider, Badge,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Description, Add, Search, FilterList, Refresh, CloudDownload, Close,
  ExpandMore, Visibility, Edit, Delete, ContentCopy, PlayArrow, CheckCircle,
  Schedule, Assessment, Category, Code, Psychology, Videocam, Settings,
  TrendingUp, Group, QuestionAnswer, Timer, Star, BarChart, Timeline,
  Public, Business, School, Work, Speed, Tune, Science, DragIndicator,
  ArrowUpward, ArrowDownward, Save, Cancel, MoreVert, Flag, Lock,
  LockOpen, Publish, Unpublished, FileCopy, Preview, Share, GetApp,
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
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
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
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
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

const TemplateCard = styled(Card)(({ templatetype }) => {
  const getTypeColor = () => {
    if (templatetype === 'document') return COLORS.info.main;
    if (templatetype === 'ai-powered') return COLORS.primary.main;
    if (templatetype === 'live-video') return COLORS.secondary.main;
    return COLORS.success.main;
  };
  const color = getTypeColor();
  
  return {
    background: COLORS.background.paper,
    borderRadius: RADIUS.lg,
    border: `2px solid ${COLORS.border.main}`,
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
      borderColor: color,
      boxShadow: `0 12px 24px ${alpha(color, 0.25)}`,
    },
  };
});

const TypeChip = styled(Chip)(({ templatetype }) => {
  const getTypeColor = () => {
    if (templatetype === 'document') return COLORS.info.main;
    if (templatetype === 'ai-powered') return COLORS.primary.main;
    if (templatetype === 'live-video') return COLORS.secondary.main;
    return COLORS.success.main;
  };
  const color = getTypeColor();
  
  return {
    background: alpha(color, 0.15),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
    fontWeight: 600,
  };
});

const DifficultyChip = styled(Chip)(({ difficulty }) => {
  const getDifficultyColor = () => {
    if (difficulty === 'expert') return COLORS.error.main;
    if (difficulty === 'advanced') return COLORS.warning.main;
    if (difficulty === 'intermediate') return COLORS.info.main;
    return COLORS.success.main;
  };
  const color = getDifficultyColor();
  
  return {
    background: alpha(color, 0.15),
    color: color,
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

// Template Types
const TEMPLATE_TYPES = {
  'document': {
    name: 'Document-Based',
    icon: <Description />,
    color: COLORS.info.main,
    description: 'Resume and document analysis interviews',
  },
  'ai-powered': {
    name: 'AI-Powered',
    icon: <Psychology />,
    color: COLORS.primary.main,
    description: 'Adaptive AI-driven interview questions',
  },
  'live-video': {
    name: 'Live Video',
    icon: <Videocam />,
    color: COLORS.secondary.main,
    description: 'Real-time video interview sessions',
  },
};

// Mock Templates Data
const generateMockTemplates = () => {
  const categories = ['Technical', 'Behavioral', 'System Design', 'Coding', 'Case Study'];
  const difficulties = ['beginner', 'intermediate', 'advanced', 'expert'];
  const types = ['document', 'ai-powered', 'live-video'];
  
  return [
    {
      id: 'TMPL-001',
      name: 'Full Stack Developer Assessment',
      type: 'ai-powered',
      category: 'Technical',
      difficulty: 'advanced',
      description: 'Comprehensive assessment for full stack developer positions covering frontend, backend, and database skills',
      questionsCount: 25,
      duration: 90,
      passScore: 70,
      active: true,
      usageCount: 145,
      avgScore: 72.5,
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      version: '2.1',
      tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    },
    {
      id: 'TMPL-002',
      name: 'Senior Data Scientist Interview',
      type: 'document',
      category: 'Technical',
      difficulty: 'expert',
      description: 'Advanced data science interview template with ML algorithms, statistics, and real-world problem solving',
      questionsCount: 30,
      duration: 120,
      passScore: 75,
      active: true,
      usageCount: 89,
      avgScore: 68.3,
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      version: '1.5',
      tags: ['Python', 'ML', 'Statistics', 'Deep Learning'],
    },
    {
      id: 'TMPL-003',
      name: 'Behavioral Leadership Assessment',
      type: 'live-video',
      category: 'Behavioral',
      difficulty: 'intermediate',
      description: 'Evaluates leadership qualities, team management, and decision-making skills',
      questionsCount: 15,
      duration: 60,
      passScore: 65,
      active: true,
      usageCount: 234,
      avgScore: 75.8,
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      version: '3.0',
      tags: ['Leadership', 'Team Management', 'Communication'],
    },
    {
      id: 'TMPL-004',
      name: 'System Design - Scalability Focus',
      type: 'ai-powered',
      category: 'System Design',
      difficulty: 'expert',
      description: 'High-level system design interview focusing on scalability and distributed systems',
      questionsCount: 10,
      duration: 90,
      passScore: 80,
      active: false,
      usageCount: 67,
      avgScore: 71.2,
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      version: '1.0',
      tags: ['Microservices', 'Load Balancing', 'Caching', 'Database'],
    },
    {
      id: 'TMPL-005',
      name: 'Junior Developer Screening',
      type: 'document',
      category: 'Coding',
      difficulty: 'beginner',
      description: 'Entry-level coding assessment with basic algorithms and data structures',
      questionsCount: 20,
      duration: 45,
      passScore: 60,
      active: true,
      usageCount: 412,
      avgScore: 68.7,
      createdBy: 'Admin Sarah',
      createdDate: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      version: '4.2',
      tags: ['JavaScript', 'Arrays', 'Strings', 'Loops'],
    },
    {
      id: 'TMPL-006',
      name: 'Product Manager Case Study',
      type: 'live-video',
      category: 'Case Study',
      difficulty: 'advanced',
      description: 'Real-world product case studies and strategic thinking assessment',
      questionsCount: 8,
      duration: 75,
      passScore: 70,
      active: true,
      usageCount: 156,
      avgScore: 73.4,
      createdBy: 'Admin Mike',
      createdDate: new Date(Date.now() - 75 * 24 * 60 * 60 * 1000).toISOString(),
      lastModified: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      version: '2.0',
      tags: ['Product Strategy', 'Metrics', 'User Research'],
    },
  ];
};

const MOCK_TEMPLATES = generateMockTemplates();

// Main Component
const Templates = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [viewMode, setViewMode] = useState('grid');

  // Create Template Wizard State
  const [activeStep, setActiveStep] = useState(0);
  const [templateName, setTemplateName] = useState('');
  const [templateType, setTemplateType] = useState('ai-powered');
  const [templateCategory, setTemplateCategory] = useState('Technical');
  const [templateDifficulty, setTemplateDifficulty] = useState('intermediate');
  const [templateDuration, setTemplateDuration] = useState(60);
  const [templatePassScore, setTemplatePassScore] = useState(70);

  // Statistics
  const stats = useMemo(() => {
    const total = MOCK_TEMPLATES.length;
    const active = MOCK_TEMPLATES.filter(t => t.active).length;
    const totalUsage = MOCK_TEMPLATES.reduce((acc, t) => acc + t.usageCount, 0);
    const avgScore = (MOCK_TEMPLATES.reduce((acc, t) => acc + t.avgScore, 0) / total).toFixed(1);

    return { total, active, totalUsage, avgScore };
  }, []);

  // Filtered Templates
  const filteredTemplates = useMemo(() => {
    let filtered = [...MOCK_TEMPLATES];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(t => t.type === typeFilter);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === categoryFilter);
    }

    if (statusFilter === 'active') {
      filtered = filtered.filter(t => t.active);
    } else if (statusFilter === 'inactive') {
      filtered = filtered.filter(t => !t.active);
    }

    return filtered;
  }, [searchQuery, typeFilter, categoryFilter, statusFilter]);

  // Handlers
  const handleCreateTemplate = () => {
    setSnackbar({ open: true, message: 'Template created successfully!', severity: 'success' });
    setCreateModalOpen(false);
    setActiveStep(0);
    setTemplateName('');
  };

  const handleCloneTemplate = (template) => {
    setSnackbar({ open: true, message: `Template "${template.name}" cloned successfully`, severity: 'success' });
  };

  const handleToggleStatus = (template) => {
    const newStatus = !template.active;
    setSnackbar({ 
      open: true, 
      message: `Template ${newStatus ? 'activated' : 'deactivated'}`, 
      severity: newStatus ? 'success' : 'warning' 
    });
  };

  const handleDeleteTemplate = (template) => {
    setSnackbar({ open: true, message: `Template "${template.name}" deleted`, severity: 'error' });
  };

  const handlePreview = (template) => {
    setSelectedTemplate(template);
    setPreviewModalOpen(true);
  };

  const wizardSteps = [
    'Basic Information',
    'Configuration',
    'Questions & Scoring',
    'Review & Create',
  ];

  // Render Create Template Wizard
  const renderCreateWizard = () => (
    <Dialog
      open={createModalOpen}
      onClose={() => setCreateModalOpen(false)}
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
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            Create New Template
          </Typography>
          <IconButton onClick={() => setCreateModalOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} orientation="vertical">
          {wizardSteps.map((label, index) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
              <StepContent>
                {/* Step 0: Basic Information */}
                {index === 0 && (
                  <Stack spacing={3} sx={{ mt: 2 }}>
                    <ModernTextField
                      fullWidth
                      label="Template Name"
                      placeholder="e.g., Full Stack Developer Assessment"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                    />
                    <ModernTextField
                      fullWidth
                      multiline
                      rows={3}
                      label="Description"
                      placeholder="Describe the purpose and scope of this template"
                    />
                    <FormControl fullWidth>
                      <InputLabel sx={{ color: COLORS.text.tertiary }}>Template Type</InputLabel>
                      <Select
                        value={templateType}
                        onChange={(e) => setTemplateType(e.target.value)}
                        sx={{
                          borderRadius: RADIUS.md,
                          background: COLORS.background.secondary,
                          color: '#fff',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        }}
                      >
                        {Object.entries(TEMPLATE_TYPES).map(([key, type]) => (
                          <MenuItem key={key} value={key}>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              {type.icon}
                              <Box>
                                <Typography>{type.name}</Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {type.description}
                                </Typography>
                              </Box>
                            </Stack>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Stack>
                )}

                {/* Step 1: Configuration */}
                {index === 1 && (
                  <Stack spacing={3} sx={{ mt: 2 }}>
                    <FormControl fullWidth>
                      <InputLabel sx={{ color: COLORS.text.tertiary }}>Category</InputLabel>
                      <Select
                        value={templateCategory}
                        onChange={(e) => setTemplateCategory(e.target.value)}
                        sx={{
                          borderRadius: RADIUS.md,
                          background: COLORS.background.secondary,
                          color: '#fff',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        }}
                      >
                        {['Technical', 'Behavioral', 'System Design', 'Coding', 'Case Study'].map(cat => (
                          <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel sx={{ color: COLORS.text.tertiary }}>Difficulty Level</InputLabel>
                      <Select
                        value={templateDifficulty}
                        onChange={(e) => setTemplateDifficulty(e.target.value)}
                        sx={{
                          borderRadius: RADIUS.md,
                          background: COLORS.background.secondary,
                          color: '#fff',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        }}
                      >
                        {['beginner', 'intermediate', 'advanced', 'expert'].map(diff => (
                          <MenuItem key={diff} value={diff}>
                            {diff.charAt(0).toUpperCase() + diff.slice(1)}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <Box>
                      <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>
                        Duration: {templateDuration} minutes
                      </Typography>
                      <Slider
                        value={templateDuration}
                        onChange={(e, v) => setTemplateDuration(v)}
                        min={15}
                        max={180}
                        step={15}
                        marks
                        sx={{
                          color: COLORS.primary.main,
                          '& .MuiSlider-thumb': { background: COLORS.primary.main },
                          '& .MuiSlider-track': { background: COLORS.primary.main },
                        }}
                      />
                    </Box>
                  </Stack>
                )}

                {/* Step 2: Questions & Scoring */}
                {index === 2 && (
                  <Stack spacing={3} sx={{ mt: 2 }}>
                    <ModernTextField
                      fullWidth
                      type="number"
                      label="Number of Questions"
                      defaultValue={20}
                    />
                    <Box>
                      <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>
                        Pass Score: {templatePassScore}%
                      </Typography>
                      <Slider
                        value={templatePassScore}
                        onChange={(e, v) => setTemplatePassScore(v)}
                        min={40}
                        max={90}
                        step={5}
                        marks
                        sx={{
                          color: COLORS.success.main,
                          '& .MuiSlider-thumb': { background: COLORS.success.main },
                          '& .MuiSlider-track': { background: COLORS.success.main },
                        }}
                      />
                    </Box>
                    <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                      Questions will be selected from the Question Bank in the next step
                    </Alert>
                  </Stack>
                )}

                {/* Step 3: Review */}
                {index === 3 && (
                  <Stack spacing={2} sx={{ mt: 2 }}>
                    <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                      <Grid container spacing={2}>
                        {[
                          { label: 'Name', value: templateName || 'Not set' },
                          { label: 'Type', value: TEMPLATE_TYPES[templateType].name },
                          { label: 'Category', value: templateCategory },
                          { label: 'Difficulty', value: templateDifficulty },
                          { label: 'Duration', value: `${templateDuration} minutes` },
                          { label: 'Pass Score', value: `${templatePassScore}%` },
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
                    <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                      Template is ready to be created!
                    </Alert>
                  </Stack>
                )}

                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  {index > 0 && (
                    <SecondaryButton onClick={() => setActiveStep(index - 1)}>
                      Back
                    </SecondaryButton>
                  )}
                  {index < wizardSteps.length - 1 ? (
                    <PrimaryButton onClick={() => setActiveStep(index + 1)}>
                      Continue
                    </PrimaryButton>
                  ) : (
                    <PrimaryButton onClick={handleCreateTemplate} startIcon={<Save />}>
                      Create Template
                    </PrimaryButton>
                  )}
                </Stack>
              </StepContent>
            </Step>
          ))}
        </Stepper>
      </DialogContent>
    </Dialog>
  );

  // Render Preview Modal
  const renderPreviewModal = () => (
    <Dialog
      open={previewModalOpen}
      onClose={() => setPreviewModalOpen(false)}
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
              Template Preview
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              {selectedTemplate?.name}
            </Typography>
          </Stack>
          <IconButton onClick={() => setPreviewModalOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Template Details
            </Typography>
            <Paper sx={{ p: 2.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Grid container spacing={2}>
                {[
                  { label: 'Template ID', value: selectedTemplate?.id },
                  { label: 'Type', value: TEMPLATE_TYPES[selectedTemplate?.type]?.name },
                  { label: 'Category', value: selectedTemplate?.category },
                  { label: 'Difficulty', value: selectedTemplate?.difficulty },
                  { label: 'Questions', value: selectedTemplate?.questionsCount },
                  { label: 'Duration', value: `${selectedTemplate?.duration} min` },
                  { label: 'Pass Score', value: `${selectedTemplate?.passScore}%` },
                  { label: 'Version', value: selectedTemplate?.version },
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

          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Description
            </Typography>
            <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                {selectedTemplate?.description}
              </Typography>
            </Paper>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Usage Statistics
            </Typography>
            <Grid container spacing={2}>
              {[
                { label: 'Times Used', value: selectedTemplate?.usageCount, icon: <TrendingUp />, color: COLORS.primary.main },
                { label: 'Avg Score', value: `${selectedTemplate?.avgScore}%`, icon: <Assessment />, color: COLORS.success.main },
              ].map((stat, i) => (
                <Grid item xs={6} key={i}>
                  <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar sx={{ width: 40, height: 40, background: alpha(stat.color, 0.15), color: stat.color }}>
                        {stat.icon}
                      </Avatar>
                      <Box>
                        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                          {stat.value}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {stat.label}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Tags
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {selectedTemplate?.tags?.map((tag, i) => (
                <Chip
                  key={i}
                  label={tag}
                  sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main, mb: 1 }}
                />
              ))}
            </Stack>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setPreviewModalOpen(false)}>
          Close
        </SecondaryButton>
        <PrimaryButton startIcon={<Edit />}>
          Edit Template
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
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Description sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Interview Templates
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage and configure AI interview templates
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />}>Refresh</SecondaryButton>
                <PrimaryButton startIcon={<Add />} onClick={() => setCreateModalOpen(true)}>
                  New Template
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Templates', value: stats.total, icon: <Description />, color: COLORS.primary.main },
            { label: 'Active Templates', value: stats.active, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Total Usage', value: stats.totalUsage, icon: <TrendingUp />, color: COLORS.info.main },
            { label: 'Avg Score', value: `${stats.avgScore}%`, icon: <Assessment />, color: COLORS.warning.main },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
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
                placeholder="Search templates..."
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
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  {Object.entries(TEMPLATE_TYPES).map(([key, type]) => (
                    <MenuItem key={key} value={key}>{type.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <Select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {['Technical', 'Behavioral', 'System Design', 'Coding', 'Case Study'].map(cat => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  sx={{
                    borderRadius: RADIUS.md,
                    background: COLORS.background.secondary,
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                  }}
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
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
                <ToggleButton value="list">List</ToggleButton>
              </ToggleButtonGroup>
              <Chip
                label={`${filteredTemplates.length} templates`}
                sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}
              />
            </Stack>
          </Stack>
        </GlassCard>

        {/* Templates Grid */}
        <Grid container spacing={3}>
          {filteredTemplates.map((template, i) => (
            <Grid item xs={12} md={6} lg={4} key={template.id}>
              <TemplateCard templatetype={template.type} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <CardContent>
                  <Stack spacing={2}>
                    {/* Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 40, height: 40, background: alpha(TEMPLATE_TYPES[template.type].color, 0.15), color: TEMPLATE_TYPES[template.type].color }}>
                          {TEMPLATE_TYPES[template.type].icon}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700 }}>
                            {template.id}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            v{template.version}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        {template.active ? (
                          <Chip icon={<CheckCircle />} label="Active" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                        ) : (
                          <Chip icon={<Cancel />} label="Inactive" size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                        )}
                      </Stack>
                    </Stack>

                    <Divider sx={{ borderColor: COLORS.border.main }} />

                    {/* Name & Description */}
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                        {template.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        {template.description}
                      </Typography>
                    </Box>

                    {/* Type & Difficulty */}
                    <Stack direction="row" spacing={1}>
                      <TypeChip label={TEMPLATE_TYPES[template.type].name} templatetype={template.type} size="small" />
                      <DifficultyChip label={template.difficulty} difficulty={template.difficulty} size="small" />
                    </Stack>

                    {/* Stats */}
                    <Grid container spacing={1}>
                      {[
                        { label: 'Questions', value: template.questionsCount, icon: <QuestionAnswer /> },
                        { label: 'Duration', value: `${template.duration}m`, icon: <Timer /> },
                        { label: 'Pass Score', value: `${template.passScore}%`, icon: <Star /> },
                        { label: 'Used', value: template.usageCount, icon: <TrendingUp /> },
                      ].map((stat, idx) => (
                        <Grid item xs={6} key={idx}>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            {React.cloneElement(stat.icon, { sx: { fontSize: 14, color: COLORS.text.tertiary } })}
                            <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                              {stat.label}: <span style={{ color: '#fff', fontWeight: 600 }}>{stat.value}</span>
                            </Typography>
                          </Stack>
                        </Grid>
                      ))}
                    </Grid>

                    {/* Tags */}
                    <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ minHeight: 28 }}>
                      {template.tags.slice(0, 3).map((tag, idx) => (
                        <Chip
                          key={idx}
                          label={tag}
                          size="small"
                          sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main, fontSize: '0.65rem' }}
                        />
                      ))}
                      {template.tags.length > 3 && (
                        <Chip label={`+${template.tags.length - 3}`} size="small" sx={{ background: COLORS.background.secondary, color: COLORS.text.tertiary }} />
                      )}
                    </Stack>
                  </Stack>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                    <Tooltip title="Preview">
                      <IconButton size="small" onClick={() => handlePreview(template)} sx={{ color: COLORS.primary.main }}>
                        <Visibility />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton size="small" sx={{ color: COLORS.info.main }}>
                        <Edit />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Clone">
                      <IconButton size="small" onClick={() => handleCloneTemplate(template)} sx={{ color: COLORS.success.main }}>
                        <ContentCopy />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title={template.active ? "Deactivate" : "Activate"}>
                      <IconButton size="small" onClick={() => handleToggleStatus(template)} sx={{ color: template.active ? COLORS.warning.main : COLORS.success.main }}>
                        {template.active ? <LockOpen /> : <Lock />}
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" onClick={() => handleDeleteTemplate(template)} sx={{ color: COLORS.error.main }}>
                        <Delete />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </CardActions>
              </TemplateCard>
            </Grid>
          ))}
        </Grid>

        {/* Create Template Wizard */}
        {renderCreateWizard()}

        {/* Preview Modal */}
        {renderPreviewModal()}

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

export default Templates;