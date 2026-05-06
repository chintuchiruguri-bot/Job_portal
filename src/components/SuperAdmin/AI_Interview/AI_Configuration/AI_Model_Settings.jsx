/**
 * ============================================================
 * 🤖 MODEL SETTINGS - SUPER ADMIN AI CONFIGURATION
 * ============================================================
 * Complete AI model configuration with:
 * - Model selection (GPT-4, Claude, Gemini, etc.)
 * - Model parameters (temperature, tokens, etc.)
 * - Language processing settings
 * - Speech recognition configuration
 * - Computer vision settings
 * - Model versioning and updates
 * - API endpoints and credentials
 * - Resource allocation
 * - Fine-tuning options
 * - Cost optimization
 * - Performance monitoring
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Dialog, DialogTitle, DialogContent, DialogActions, FormControl,
  InputLabel, Select, MenuItem, Slider, Switch, Tabs, Tab, LinearProgress,
  List, ListItem, ListItemText, ListItemAvatar, ListItemSecondaryAction,
  Accordion, AccordionSummary, AccordionDetails, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Radio, RadioGroup, FormControlLabel,
  InputAdornment, ToggleButtonGroup, ToggleButton,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Psychology, Save, Close, ExpandMore, Refresh, Settings, Speed,
  Memory, Cloud, Code, Language, Mic, Videocam, Science, TrendingUp,
  MonetizationOn, Assessment, CheckCircle, Warning, Error as ErrorIcon,
  Info, Storage, Timer, Tune, AutoFixHigh, Engineering, Analytics,
  CloudQueue, DataUsage, Dashboard, BarChart, ShowChart, Timeline,
  Visibility, VisibilityOff, VpnKey, Lock, LockOpen, Api, Http,
  Extension, IntegrationInstructions, BubbleChart, AccountTree,
  SmartToy, RecordVoiceOver, ImageSearch, PhotoCamera, SettingsApplications,
  Edit, Delete, Add, ContentCopy, PlayArrow, Pause, Stop, Cached,
} from '@mui/icons-material';

// Design System (same as previous pages)
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const pulse = keyframes`0%,100%{opacity:1}50%{opacity:0.5}`;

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
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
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

const ConfigCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.light,
  },
});

const ModelCard = styled(Card)(({ selected }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    borderColor: COLORS.primary.light,
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 24px ${alpha(COLORS.primary.main, 0.25)}`,
  },
}));

const ParameterSlider = styled(Slider)({
  color: COLORS.primary.main,
  height: 8,
  '& .MuiSlider-thumb': {
    width: 20,
    height: 20,
    background: COLORS.primary.main,
    '&:hover': {
      boxShadow: `0 0 0 8px ${alpha(COLORS.primary.main, 0.16)}`,
    },
  },
  '& .MuiSlider-track': {
    background: GRADIENTS.primary,
  },
  '& .MuiSlider-rail': {
    background: COLORS.background.secondary,
  },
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

// AI Models Data
const AI_MODELS = [
  {
    id: 'gpt-4',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    icon: <SmartToy />,
    color: COLORS.primary.main,
    description: 'Most capable model for complex reasoning and coding',
    version: '4.0-turbo',
    contextWindow: '128K tokens',
    costPer1K: '$0.01',
    speed: 'Fast',
    accuracy: 98,
    capabilities: ['Text', 'Code', 'Analysis', 'Vision'],
    recommended: true,
  },
  {
    id: 'claude-3',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    icon: <Psychology />,
    color: COLORS.secondary.main,
    description: 'Strong reasoning with long context understanding',
    version: '3.0-opus',
    contextWindow: '200K tokens',
    costPer1K: '$0.015',
    speed: 'Medium',
    accuracy: 97,
    capabilities: ['Text', 'Code', 'Analysis', 'Vision'],
    recommended: false,
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    icon: <AutoFixHigh />,
    color: COLORS.info.main,
    description: 'Multimodal model with strong coding abilities',
    version: '1.5-pro',
    contextWindow: '1M tokens',
    costPer1K: '$0.007',
    speed: 'Very Fast',
    accuracy: 96,
    capabilities: ['Text', 'Code', 'Analysis', 'Vision', 'Audio'],
    recommended: false,
  },
];

const MODEL_PARAMETERS = {
  temperature: {
    name: 'Temperature',
    description: 'Controls randomness in responses (0 = deterministic, 2 = creative)',
    min: 0,
    max: 2,
    step: 0.1,
    default: 0.7,
    current: 0.7,
  },
  maxTokens: {
    name: 'Max Tokens',
    description: 'Maximum length of generated response',
    min: 100,
    max: 4000,
    step: 100,
    default: 2000,
    current: 2000,
  },
  topP: {
    name: 'Top P (Nucleus Sampling)',
    description: 'Controls diversity via nucleus sampling',
    min: 0,
    max: 1,
    step: 0.05,
    default: 0.9,
    current: 0.9,
  },
  frequencyPenalty: {
    name: 'Frequency Penalty',
    description: 'Reduces repetition of tokens',
    min: 0,
    max: 2,
    step: 0.1,
    default: 0.5,
    current: 0.5,
  },
  presencePenalty: {
    name: 'Presence Penalty',
    description: 'Encourages talking about new topics',
    min: 0,
    max: 2,
    step: 0.1,
    default: 0.3,
    current: 0.3,
  },
};

const SPEECH_RECOGNITION_MODELS = [
  {
    id: 'whisper-1',
    name: 'Whisper v3',
    provider: 'OpenAI',
    accuracy: 96,
    languages: 50,
    features: ['Multilingual', 'Noise Reduction', 'Punctuation'],
    active: true,
  },
  {
    id: 'google-speech',
    name: 'Google Speech-to-Text',
    provider: 'Google Cloud',
    accuracy: 95,
    languages: 125,
    features: ['Real-time', 'Speaker Diarization', 'Profanity Filter'],
    active: false,
  },
  {
    id: 'azure-speech',
    name: 'Azure Speech Services',
    provider: 'Microsoft',
    accuracy: 94,
    languages: 100,
    features: ['Custom Models', 'Pronunciation Assessment', 'Translation'],
    active: false,
  },
];

const VISION_MODELS = [
  {
    id: 'gpt-4-vision',
    name: 'GPT-4 Vision',
    provider: 'OpenAI',
    capabilities: ['Object Detection', 'OCR', 'Scene Understanding', 'Face Detection'],
    accuracy: 94,
    active: true,
  },
  {
    id: 'claude-vision',
    name: 'Claude 3 Vision',
    provider: 'Anthropic',
    capabilities: ['Document Analysis', 'Chart Reading', 'Image Description'],
    accuracy: 93,
    active: false,
  },
];

// Main Component
const ModelSettings = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [apiKeyVisible, setApiKeyVisible] = useState(false);
  const [parameters, setParameters] = useState(MODEL_PARAMETERS);
  const [testModalOpen, setTestModalOpen] = useState(false);

  // Statistics
  const stats = useMemo(() => {
    const activeModel = AI_MODELS.find(m => m.id === selectedModel);
    return {
      modelName: activeModel?.name || 'N/A',
      accuracy: activeModel?.accuracy || 0,
      costPer1K: activeModel?.costPer1K || '$0',
      contextWindow: activeModel?.contextWindow || 'N/A',
    };
  }, [selectedModel]);

  // Handlers
  const handleParameterChange = (param, value) => {
    setParameters(prev => ({
      ...prev,
      [param]: { ...prev[param], current: value },
    }));
  };

  const handleResetParameters = () => {
    const resetParams = Object.entries(parameters).reduce((acc, [key, param]) => ({
      ...acc,
      [key]: { ...param, current: param.default },
    }), {});
    setParameters(resetParams);
    setSnackbar({ open: true, message: 'Parameters reset to defaults', severity: 'info' });
  };

  const handleSaveConfiguration = () => {
    setSnackbar({ open: true, message: 'Model configuration saved successfully!', severity: 'success' });
  };

  const handleTestModel = () => {
    setTestModalOpen(true);
  };

  // Render Test Model Dialog
  const renderTestModelDialog = () => (
    <Dialog
      open={testModalOpen}
      onClose={() => setTestModalOpen(false)}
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
            Test AI Model
          </Typography>
          <IconButton onClick={() => setTestModalOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
            <AlertTitle>Testing {stats.modelName}</AlertTitle>
            Send a test prompt to verify model configuration and response quality
          </Alert>

          <ModernTextField
            fullWidth
            multiline
            rows={4}
            label="Test Prompt"
            placeholder="Enter a test question or prompt..."
          />

          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Current Configuration
            </Typography>
            <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Grid container spacing={2}>
                {[
                  { label: 'Temperature', value: parameters.temperature.current },
                  { label: 'Max Tokens', value: parameters.maxTokens.current },
                  { label: 'Top P', value: parameters.topP.current },
                  { label: 'Model', value: stats.modelName },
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
              Response
            </Typography>
            <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, minHeight: 150 }}>
              <Typography variant="body2" sx={{ color: COLORS.text.tertiary, fontStyle: 'italic' }}>
                Response will appear here after sending the test prompt...
              </Typography>
            </Paper>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setTestModalOpen(false)}>
          Close
        </SecondaryButton>
        <PrimaryButton startIcon={<PlayArrow />}>
          Send Test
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
                  <Psychology sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    AI Model Settings
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure AI models, parameters, and API settings
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<PlayArrow />} onClick={handleTestModel}>
                  Test Model
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSaveConfiguration}>
                  Save Config
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Active Model', value: stats.modelName, icon: <SmartToy />, color: COLORS.primary.main },
            { label: 'Model Accuracy', value: `${stats.accuracy}%`, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Cost per 1K Tokens', value: stats.costPer1K, icon: <MonetizationOn />, color: COLORS.warning.main },
            { label: 'Context Window', value: stats.contextWindow, icon: <Memory />, color: COLORS.info.main },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Avatar sx={{ width: 44, height: 44, background: alpha(stat.color, 0.15), color: stat.color, mb: 1.5 }}>
                  {stat.icon}
                </Avatar>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5, fontSize: stat.label === 'Active Model' ? '1.3rem' : '2rem' }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {stat.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <GlassCard sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              borderBottom: `1px solid ${COLORS.border.main}`,
              '& .MuiTab-root': { color: COLORS.text.tertiary, textTransform: 'none', fontWeight: 600 },
              '& .Mui-selected': { color: COLORS.primary.main },
            }}
          >
            <Tab label="Language Models" />
            <Tab label="Model Parameters" />
            <Tab label="Speech Recognition" />
            <Tab label="Computer Vision" />
          </Tabs>

          {/* Language Models Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Select Primary Language Model
                </Typography>

                <Grid container spacing={3}>
                  {AI_MODELS.map((model, i) => (
                    <Grid item xs={12} md={4} key={model.id}>
                      <ModelCard 
                        selected={selectedModel === model.id}
                        onClick={() => setSelectedModel(model.id)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <CardContent>
                          <Stack spacing={2}>
                            {/* Header */}
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                              <Stack direction="row" spacing={1.5} alignItems="center">
                                <Avatar sx={{ width: 48, height: 48, background: alpha(model.color, 0.15), color: model.color }}>
                                  {model.icon}
                                </Avatar>
                                <Box>
                                  <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                    {model.name}
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    {model.provider}
                                  </Typography>
                                </Box>
                              </Stack>
                              {model.recommended && (
                                <Chip 
                                  label="Recommended" 
                                  size="small"
                                  sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                                />
                              )}
                            </Stack>

                            <Divider sx={{ borderColor: COLORS.border.main }} />

                            <Typography variant="body2" sx={{ color: COLORS.text.secondary, minHeight: 40 }}>
                              {model.description}
                            </Typography>

                            {/* Specs */}
                            <Grid container spacing={1}>
                              {[
                                { label: 'Version', value: model.version },
                                { label: 'Context', value: model.contextWindow },
                                { label: 'Speed', value: model.speed },
                                { label: 'Accuracy', value: `${model.accuracy}%` },
                              ].map((spec, idx) => (
                                <Grid item xs={6} key={idx}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                    {spec.label}
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                    {spec.value}
                                  </Typography>
                                </Grid>
                              ))}
                            </Grid>

                            {/* Capabilities */}
                            <Box>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                                Capabilities
                              </Typography>
                              <Stack direction="row" spacing={0.5} flexWrap="wrap">
                                {model.capabilities.map((cap, idx) => (
                                  <Chip 
                                    key={idx}
                                    label={cap}
                                    size="small"
                                    sx={{ 
                                      background: alpha(model.color, 0.15), 
                                      color: model.color,
                                      mb: 0.5,
                                    }}
                                  />
                                ))}
                              </Stack>
                            </Box>

                            {/* Cost */}
                            <Paper sx={{ p: 1.5, background: alpha(COLORS.warning.main, 0.05), border: `1px solid ${COLORS.warning.main}` }}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Cost per 1K tokens
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  {model.costPer1K}
                                </Typography>
                              </Stack>
                            </Paper>
                          </Stack>
                        </CardContent>
                      </ModelCard>
                    </Grid>
                  ))}
                </Grid>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                {/* API Configuration */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    API Configuration
                  </Typography>
                  <ConfigCard>
                    <Stack spacing={3}>
                      <ModernTextField
                        fullWidth
                        label="API Endpoint"
                        defaultValue="https://api.openai.com/v1"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Api sx={{ color: COLORS.text.tertiary }} />
                            </InputAdornment>
                          ),
                        }}
                      />

                      <ModernTextField
                        fullWidth
                        label="API Key"
                        type={apiKeyVisible ? 'text' : 'password'}
                        defaultValue="sk-proj-xxxxxxxxxxxxxxxxxxxxx"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <VpnKey sx={{ color: COLORS.text.tertiary }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={() => setApiKeyVisible(!apiKeyVisible)} sx={{ color: COLORS.text.tertiary }}>
                                {apiKeyVisible ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />

                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <ModernTextField
                            fullWidth
                            label="Organization ID"
                            placeholder="org-xxxxxxxxxxxxxxxx"
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <ModernTextField
                            fullWidth
                            label="Rate Limit (req/min)"
                            type="number"
                            defaultValue="60"
                          />
                        </Grid>
                      </Grid>

                      <Alert severity="warning" icon={<Lock />} sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                        <AlertTitle>Security Notice</AlertTitle>
                        API keys are encrypted and stored securely. Never share your API keys publicly.
                      </Alert>
                    </Stack>
                  </ConfigCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Model Parameters Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Model Parameters
                  </Typography>
                  <SecondaryButton startIcon={<Refresh />} onClick={handleResetParameters}>
                    Reset to Defaults
                  </SecondaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {Object.entries(parameters).map(([key, param], i) => (
                    <Grid item xs={12} md={6} key={key}>
                      <ConfigCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2.5}>
                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {param.name}
                              </Typography>
                              <Chip 
                                label={param.current}
                                sx={{ 
                                  background: COLORS.primary.bg, 
                                  color: COLORS.primary.main,
                                  fontWeight: 700,
                                  minWidth: 60,
                                }}
                              />
                            </Stack>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {param.description}
                            </Typography>
                          </Box>

                          <ParameterSlider
                            value={param.current}
                            onChange={(e, v) => handleParameterChange(key, v)}
                            min={param.min}
                            max={param.max}
                            step={param.step}
                            marks={[
                              { value: param.min, label: param.min },
                              { value: param.max, label: param.max },
                            ]}
                          />

                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Default: {param.default}
                            </Typography>
                            <Button 
                              size="small"
                              onClick={() => handleParameterChange(key, param.default)}
                              sx={{ color: COLORS.primary.main, textTransform: 'none' }}
                            >
                              Reset
                            </Button>
                          </Stack>
                        </Stack>
                      </ConfigCard>
                    </Grid>
                  ))}
                </Grid>

                <Alert severity="info" icon={<Science />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Parameter Guide</AlertTitle>
                  <Typography variant="body2">
                    <strong>Temperature:</strong> Higher values (0.8-2.0) make output more random, lower values (0.0-0.3) more focused and deterministic.<br/>
                    <strong>Top P:</strong> Alternative to temperature. 0.9 means only tokens comprising top 90% probability mass are considered.<br/>
                    <strong>Penalties:</strong> Reduce repetition and encourage diversity in responses.
                  </Typography>
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Speech Recognition Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Speech Recognition Models
                </Typography>

                <TableContainer component={GlassCard}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Model</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Provider</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Accuracy</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Languages</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Features</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {SPEECH_RECOGNITION_MODELS.map((model) => (
                        <TableRow key={model.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 36, height: 36, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                                <Mic />
                              </Avatar>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {model.name}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.secondary }}>{model.provider}</TableCell>
                          <TableCell>
                            <Stack spacing={0.5}>
                              <Stack direction="row" justifyContent="space-between">
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Accuracy
                                </Typography>
                                <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                  {model.accuracy}%
                                </Typography>
                              </Stack>
                              <ProgressBar 
                                progress={model.accuracy} 
                                color={model.accuracy >= 95 ? COLORS.success.main : COLORS.warning.main}
                              />
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{model.languages}+</TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap">
                              {model.features.slice(0, 2).map((feature, idx) => (
                                <Chip 
                                  key={idx}
                                  label={feature}
                                  size="small"
                                  sx={{ 
                                    background: COLORS.secondary.bg, 
                                    color: COLORS.secondary.main,
                                    fontSize: '0.7rem',
                                    mb: 0.5,
                                  }}
                                />
                              ))}
                              {model.features.length > 2 && (
                                <Chip 
                                  label={`+${model.features.length - 2}`}
                                  size="small"
                                  sx={{ background: COLORS.background.secondary, fontSize: '0.7rem' }}
                                />
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Switch checked={model.active} />
                          </TableCell>
                          <TableCell>
                            <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                              <Settings />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                <ConfigCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Speech Recognition Settings
                  </Typography>
                  <Stack spacing={2.5}>
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Enable Real-time Transcription</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Transcribe audio during live interviews
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Auto Punctuation</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Automatically add punctuation to transcripts
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Profanity Filter</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Filter inappropriate language from transcripts
                          </Typography>
                        </Stack>
                      }
                    />
                  </Stack>
                </ConfigCard>
              </Stack>
            </Box>
          )}

          {/* Computer Vision Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Computer Vision Models
                </Typography>

                <Grid container spacing={3}>
                  {VISION_MODELS.map((model, i) => (
                    <Grid item xs={12} md={6} key={model.id}>
                      <ConfigCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                                <PhotoCamera />
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {model.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {model.provider}
                                </Typography>
                              </Box>
                            </Stack>
                            <Switch checked={model.active} />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Accuracy
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                {model.accuracy}%
                              </Typography>
                            </Stack>
                            <ProgressBar progress={model.accuracy} color={COLORS.success.main} />
                          </Box>

                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Capabilities
                            </Typography>
                            <Stack spacing={1}>
                              {model.capabilities.map((cap, idx) => (
                                <Paper key={idx} sx={{ p: 1, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <CheckCircle sx={{ fontSize: 16, color: COLORS.success.main }} />
                                    <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                                      {cap}
                                    </Typography>
                                  </Stack>
                                </Paper>
                              ))}
                            </Stack>
                          </Box>
                        </Stack>
                      </ConfigCard>
                    </Grid>
                  ))}
                </Grid>

                <ConfigCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Vision Model Settings
                  </Typography>
                  <Stack spacing={2.5}>
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Face Detection & Tracking</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Monitor candidate's face during interview
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Multiple Person Detection</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Alert if multiple people are detected
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Eye Gaze Tracking</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Monitor eye movement patterns
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Object Detection</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Detect prohibited objects in frame
                          </Typography>
                        </Stack>
                      }
                    />
                  </Stack>
                </ConfigCard>

                <Alert severity="success" icon={<ImageSearch />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Fraud Prevention</AlertTitle>
                  Computer vision models help detect suspicious behavior including multiple persons, screen sharing attempts, and unusual eye movements.
                </Alert>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Test Model Dialog */}
        {renderTestModelDialog()}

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

export default ModelSettings;