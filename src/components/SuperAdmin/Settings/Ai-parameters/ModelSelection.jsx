/**
 * ============================================================
 * 🤖 MODEL SELECTION - SUPER ADMIN AI PARAMETERS
 * ============================================================
 * Comprehensive AI model management with:
 * - Multi-provider model selection
 * - Model performance comparison
 * - Cost optimization
 * - Response time monitoring
 * - Accuracy tracking
 * - Model versioning
 * - Fine-tuning configuration
 * - Deployment management
 * - A/B testing setup
 * - Model health monitoring
 * - Token usage tracking
 * - Provider failover
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Select, MenuItem, FormControl, InputLabel,
  InputAdornment, LinearProgress, Radio, RadioGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Memory, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Timer, AttachMoney,
  Error as ErrorIcon, Warning, CheckCircle, Info, Science,
  Psychology, Computer, Cloud, CompareArrows, BarChart,
  ShowChart, PieChart, Bolt, Star, Verified, Code,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;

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
  gold: 'linear-gradient(135deg, #f59e0b 0%, #eab308 100%)',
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

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const ModelCard = styled(Paper)(({ active, recommended }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${active ? COLORS.primary.main : recommended ? COLORS.warning.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 32px ${alpha(COLORS.primary.main, 0.3)}`,
  },
}));

const MetricCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const ProviderCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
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

// Mock AI Model Data
const AI_MODELS = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    version: '1106-preview',
    description: 'Most capable model for complex interview scenarios',
    category: 'Premium',
    contextWindow: 128000,
    maxTokens: 4096,
    costPer1kTokens: { input: 0.01, output: 0.03 },
    avgResponseTime: 2.3,
    accuracy: 96.5,
    usageCount: 145678,
    monthlySpend: 18234,
    status: 'active',
    active: true,
    recommended: true,
    features: [
      'Advanced reasoning',
      'Code generation',
      'Multi-turn conversations',
      'Function calling',
      'Vision capabilities',
    ],
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    version: '0613',
    description: 'Highly capable for technical interviews',
    category: 'Premium',
    contextWindow: 8192,
    maxTokens: 4096,
    costPer1kTokens: { input: 0.03, output: 0.06 },
    avgResponseTime: 3.5,
    accuracy: 95.2,
    usageCount: 89234,
    monthlySpend: 15678,
    status: 'active',
    active: false,
    recommended: false,
    features: [
      'High accuracy',
      'Complex reasoning',
      'Code understanding',
      'Multi-language support',
    ],
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    version: '0125',
    description: 'Fast and cost-effective for basic interviews',
    category: 'Standard',
    contextWindow: 16385,
    maxTokens: 4096,
    costPer1kTokens: { input: 0.0005, output: 0.0015 },
    avgResponseTime: 1.2,
    accuracy: 89.8,
    usageCount: 234567,
    monthlySpend: 4567,
    status: 'active',
    active: false,
    recommended: false,
    features: [
      'Fast responses',
      'Cost-effective',
      'Good accuracy',
      'Function calling',
    ],
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    version: '20240229',
    description: 'Excellent for behavioral and situational questions',
    category: 'Premium',
    contextWindow: 200000,
    maxTokens: 4096,
    costPer1kTokens: { input: 0.015, output: 0.075 },
    avgResponseTime: 2.8,
    accuracy: 96.8,
    usageCount: 67890,
    monthlySpend: 12345,
    status: 'active',
    active: false,
    recommended: false,
    features: [
      'Largest context window',
      'Nuanced understanding',
      'Strong reasoning',
      'Safety-focused',
    ],
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    provider: 'Anthropic',
    version: '20240229',
    description: 'Balanced performance and cost',
    category: 'Standard',
    contextWindow: 200000,
    maxTokens: 4096,
    costPer1kTokens: { input: 0.003, output: 0.015 },
    avgResponseTime: 2.1,
    accuracy: 93.4,
    usageCount: 123456,
    monthlySpend: 7890,
    status: 'active',
    active: false,
    recommended: false,
    features: [
      'Large context window',
      'Balanced speed',
      'Cost-effective',
      'Strong performance',
    ],
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    provider: 'Google',
    version: '1.5',
    description: 'Versatile model with multimodal capabilities',
    category: 'Standard',
    contextWindow: 32000,
    maxTokens: 8192,
    costPer1kTokens: { input: 0.0005, output: 0.0015 },
    avgResponseTime: 1.8,
    accuracy: 91.2,
    usageCount: 98765,
    monthlySpend: 3456,
    status: 'active',
    active: false,
    recommended: false,
    features: [
      'Multimodal',
      'Fast responses',
      'Cost-effective',
      'Image understanding',
    ],
  },
];

const PROVIDERS = [
  {
    name: 'OpenAI',
    logo: '🤖',
    models: 3,
    totalUsage: 469479,
    monthlySpend: 38479,
    avgResponseTime: 2.3,
    reliability: 99.7,
    status: 'active',
  },
  {
    name: 'Anthropic',
    logo: '🧠',
    models: 2,
    totalUsage: 191346,
    monthlySpend: 20235,
    avgResponseTime: 2.4,
    reliability: 99.8,
    status: 'active',
  },
  {
    name: 'Google',
    logo: '🔍',
    models: 1,
    totalUsage: 98765,
    monthlySpend: 3456,
    avgResponseTime: 1.8,
    reliability: 99.5,
    status: 'active',
  },
];

const MODEL_ANALYTICS = {
  totalRequests: 759590,
  totalTokens: 456789012,
  totalCost: 62170,
  avgLatency: 2.1,
  errorRate: 0.3,
  activeModels: 6,
};

const DEPLOYMENT_CONFIG = [
  {
    environment: 'Production',
    model: 'gpt-4-turbo',
    traffic: 100,
    status: 'deployed',
    lastDeployed: '2024-12-28 14:30',
  },
  {
    environment: 'Staging',
    model: 'claude-3-opus',
    traffic: 100,
    status: 'deployed',
    lastDeployed: '2024-12-27 10:15',
  },
  {
    environment: 'Development',
    model: 'gpt-3.5-turbo',
    traffic: 100,
    status: 'deployed',
    lastDeployed: '2024-12-28 09:00',
  },
];

const FINE_TUNING_JOBS = [
  {
    id: 'ft-001',
    baseModel: 'gpt-3.5-turbo',
    name: 'Technical Interview Specialist',
    datasetSize: 5000,
    status: 'completed',
    accuracy: 94.2,
    createdAt: '2024-12-15',
    completedAt: '2024-12-16',
  },
  {
    id: 'ft-002',
    baseModel: 'gpt-4',
    name: 'Behavioral Assessment v2',
    datasetSize: 3500,
    status: 'in-progress',
    accuracy: null,
    createdAt: '2024-12-26',
    completedAt: null,
  },
  {
    id: 'ft-003',
    baseModel: 'claude-3-sonnet',
    name: 'System Design Expert',
    datasetSize: 4200,
    status: 'queued',
    accuracy: null,
    createdAt: '2024-12-28',
    completedAt: null,
  },
];

// Main Component
const ModelSelection = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gpt-4-turbo');
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [compareDialogOpen, setCompareDialogOpen] = useState(false);
  const [selectedModels, setSelectedModels] = useState([]);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Model configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleModelSelect = (modelId) => {
    setSelectedModel(modelId);
    setHasChanges(true);
  };

  const handleConfigureModel = (model) => {
    setSelectedModel(model.id);
    setConfigDialogOpen(true);
  };

  const handleCompare = () => {
    if (selectedModels.length < 2) {
      setSnackbar({ open: true, message: 'Select at least 2 models to compare', severity: 'warning' });
      return;
    }
    setCompareDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting model analytics...', severity: 'info' });
  };

  const toggleModelSelection = (modelId) => {
    setSelectedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId)
        : [...prev, modelId]
    );
  };

  const activeModel = AI_MODELS.find(m => m.id === selectedModel);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Memory sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Model Selection
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Configure and manage AI models for interview processing
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<CompareArrows />} onClick={handleCompare}>
                  Compare
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Model Analytics Overview */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Requests
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {MODEL_ANALYTICS.totalRequests.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Tokens
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {(MODEL_ANALYTICS.totalTokens / 1000000).toFixed(1)}M
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Monthly Cost
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${MODEL_ANALYTICS.totalCost.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Latency
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {MODEL_ANALYTICS.avgLatency}s
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Error Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {MODEL_ANALYTICS.errorRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Models
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {MODEL_ANALYTICS.activeModels}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>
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
            <Tab label="Available Models" />
            <Tab label="Providers" />
            <Tab label="Deployment" />
            <Tab label="Fine-Tuning" />
          </Tabs>

          {/* Available Models Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    AI Models
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export Analytics
                    </SecondaryButton>
                  </Stack>
                </Stack>

                {/* Current Active Model */}
                {activeModel && (
                  <Alert 
                    severity="success" 
                    icon={<CheckCircle />}
                    sx={{ background: alpha(COLORS.success.main, 0.1) }}
                  >
                    <AlertTitle sx={{ fontWeight: 700 }}>Currently Active Model</AlertTitle>
                    <Typography variant="body2">
                      {activeModel.name} ({activeModel.provider}) is currently handling all production interviews.
                    </Typography>
                  </Alert>
                )}

                <Grid container spacing={3}>
                  {AI_MODELS.map((model, i) => (
                    <Grid item xs={12} md={6} key={model.id}>
                      <ModelCard 
                        active={model.id === selectedModel}
                        recommended={model.recommended}
                        onClick={() => handleModelSelect(model.id)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        {model.recommended && (
                          <Chip
                            icon={<Star />}
                            label="Recommended"
                            sx={{
                              position: 'absolute',
                              top: 16,
                              right: 16,
                              background: GRADIENTS.gold,
                              color: '#fff',
                              fontWeight: 700,
                            }}
                          />
                        )}

                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg, color: COLORS.primary.main }}>
                              <Memory sx={{ fontSize: 28 }} />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {model.name}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Chip
                                  label={model.provider}
                                  size="small"
                                  sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontWeight: 700 }}
                                />
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  v{model.version}
                                </Typography>
                              </Stack>
                            </Box>
                            <FormControlLabel
                              control={
                                <Radio
                                  checked={model.id === selectedModel}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleModelSelect(model.id);
                                  }}
                                  sx={{
                                    color: COLORS.border.main,
                                    '&.Mui-checked': { color: COLORS.primary.main },
                                  }}
                                />
                              }
                              label=""
                              sx={{ m: 0 }}
                            />
                          </Stack>

                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {model.description}
                          </Typography>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Specifications */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Context Window
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {model.contextWindow.toLocaleString()} tokens
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Max Tokens
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {model.maxTokens.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Cost (Input)
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                  ${model.costPer1kTokens.input}/1K
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Cost (Output)
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                  ${model.costPer1kTokens.output}/1K
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Performance Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Accuracy
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                    {model.accuracy}%
                                  </Typography>
                                  <TrendingUp sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Speed
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                  {model.avgResponseTime}s
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Category
                                </Typography>
                                <Chip
                                  label={model.category}
                                  size="small"
                                  sx={{
                                    background: model.category === 'Premium' ? COLORS.secondary.bg : COLORS.info.bg,
                                    color: model.category === 'Premium' ? COLORS.secondary.main : COLORS.info.main,
                                    fontWeight: 700,
                                  }}
                                />
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Features */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Key Features
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                              {model.features.slice(0, 3).map((feature, idx) => (
                                <Chip
                                  key={idx}
                                  label={feature}
                                  size="small"
                                  sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                                />
                              ))}
                              {model.features.length > 3 && (
                                <Chip
                                  label={`+${model.features.length - 3} more`}
                                  size="small"
                                  sx={{ background: COLORS.border.main, color: COLORS.text.tertiary }}
                                />
                              )}
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Usage Stats */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Usage This Month
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {model.usageCount.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Monthly Spend
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  ${model.monthlySpend.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Settings />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleConfigureModel(model);
                              }}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              Configure
                            </Button>
                            <Tooltip title="Compare">
                              <IconButton
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleModelSelection(model.id);
                                }}
                                sx={{
                                  color: selectedModels.includes(model.id) ? COLORS.primary.main : COLORS.text.tertiary,
                                  border: `2px solid ${selectedModels.includes(model.id) ? COLORS.primary.main : COLORS.border.main}`,
                                }}
                              >
                                <CompareArrows />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      </ModelCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Providers Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  AI Providers
                </Typography>

                <Grid container spacing={3}>
                  {PROVIDERS.map((provider, i) => (
                    <Grid item xs={12} md={4} key={i}>
                      <ProviderCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 64, height: 64, background: COLORS.primary.bg, fontSize: '2rem' }}>
                              {provider.logo}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                {provider.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {provider.models} models available
                              </Typography>
                            </Box>
                            <Chip
                              label={provider.status}
                              sx={{
                                background: COLORS.success.bg,
                                color: COLORS.success.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Usage
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                  {provider.totalUsage.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Monthly Spend
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                  ${provider.monthlySpend.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Response
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {provider.avgResponseTime}s
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Reliability
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {provider.reliability}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Settings />}
                            sx={{
                              color: COLORS.primary.main,
                              borderColor: COLORS.primary.main,
                              '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                            }}
                          >
                            Configure API
                          </Button>
                        </Stack>
                      </ProviderCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Deployment Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Model Deployment
                </Typography>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Environment Configuration</AlertTitle>
                  Different models can be deployed to different environments for testing and optimization.
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Environment</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Model</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Traffic</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Last Deployed</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {DEPLOYMENT_CONFIG.map((config, i) => (
                        <TableRow 
                          key={i}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell>
                            <Chip
                              label={config.environment}
                              sx={{
                                background: config.environment === 'Production' ? COLORS.success.bg : 
                                           config.environment === 'Staging' ? COLORS.warning.bg : COLORS.info.bg,
                                color: config.environment === 'Production' ? COLORS.success.main : 
                                       config.environment === 'Staging' ? COLORS.warning.main : COLORS.info.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {AI_MODELS.find(m => m.id === config.model)?.name || config.model}
                          </TableCell>
                          <TableCell>
                            <Stack spacing={1}>
                              <Stack direction="row" justifyContent="space-between">
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {config.traffic}%
                                </Typography>
                              </Stack>
                              <LinearProgress
                                variant="determinate"
                                value={config.traffic}
                                sx={{
                                  height: 6,
                                  borderRadius: RADIUS.xs,
                                  background: COLORS.background.paper,
                                  '& .MuiLinearProgress-bar': { background: COLORS.primary.main },
                                }}
                              />
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={<CheckCircle />}
                              label={config.status}
                              size="small"
                              sx={{
                                background: COLORS.success.bg,
                                color: COLORS.success.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {config.lastDeployed}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Configure">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Settings sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Rollback">
                                <IconButton size="small" sx={{ color: COLORS.warning.main }}>
                                  <Refresh sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Fine-Tuning Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Fine-Tuning Jobs
                  </Typography>
                  <PrimaryButton startIcon={<Add />}>
                    New Fine-Tune
                  </PrimaryButton>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Custom Model Training</AlertTitle>
                  Fine-tune base models with your interview data to improve accuracy for specific use cases.
                </Alert>

                <Grid container spacing={3}>
                  {FINE_TUNING_JOBS.map((job, i) => (
                    <Grid item xs={12} key={job.id}>
                      <ProviderCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={3}>
                            <Stack spacing={1}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Science sx={{ color: COLORS.secondary.main, fontSize: 20 }} />
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {job.name}
                                </Typography>
                              </Stack>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                Base: {job.baseModel}
                              </Typography>
                              <Chip
                                label={`${job.datasetSize} samples`}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main, width: 'fit-content' }}
                              />
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Status
                              </Typography>
                              <Chip
                                label={job.status}
                                sx={{
                                  background: job.status === 'completed' ? COLORS.success.bg :
                                             job.status === 'in-progress' ? COLORS.warning.bg : COLORS.info.bg,
                                  color: job.status === 'completed' ? COLORS.success.main :
                                         job.status === 'in-progress' ? COLORS.warning.main : COLORS.info.main,
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Accuracy
                              </Typography>
                              <Typography sx={{ color: job.accuracy ? COLORS.success.main : COLORS.text.tertiary, fontWeight: 700 }}>
                                {job.accuracy ? `${job.accuracy}%` : 'Pending'}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Started
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {job.createdAt}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Completed
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {job.completedAt || 'In progress'}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={1}>
                            <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                              <Tooltip title="View Details">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Visibility sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              {job.status === 'completed' && (
                                <Tooltip title="Deploy">
                                  <IconButton size="small" sx={{ color: COLORS.success.main }}>
                                    <Cloud sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Stack>
                          </Grid>
                        </Grid>
                      </ProviderCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Configure Model Dialog */}
        <Dialog
          open={configDialogOpen}
          onClose={() => setConfigDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          {activeModel && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Configure: {activeModel.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Temperature"
                    type="number"
                    defaultValue={0.7}
                    fullWidth
                    helperText="Controls randomness (0-2)"
                    InputProps={{
                      inputProps: { min: 0, max: 2, step: 0.1 },
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                      '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Max Tokens"
                    type="number"
                    defaultValue={activeModel.maxTokens}
                    fullWidth
                    helperText="Maximum tokens in response"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                      '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Top P"
                    type="number"
                    defaultValue={1.0}
                    fullWidth
                    helperText="Nucleus sampling parameter (0-1)"
                    InputProps={{
                      inputProps: { min: 0, max: 1, step: 0.1 },
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                      '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Retry Strategy</InputLabel>
                    <Select
                      defaultValue="exponential"
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="exponential">Exponential Backoff</MenuItem>
                      <MenuItem value="linear">Linear Backoff</MenuItem>
                      <MenuItem value="none">No Retry</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable streaming</Typography>}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Log requests for analysis</Typography>}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setConfigDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setConfigDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Model configuration updated', severity: 'success' });
                  }}
                >
                  Save Configuration
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Compare Models Dialog */}
        <Dialog
          open={compareDialogOpen}
          onClose={() => setCompareDialogOpen(false)}
          maxWidth="lg"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
            Model Comparison
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Metric</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: '#fff', fontWeight: 700 }}>
                          {model?.name}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Provider</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: '#fff' }}>
                          {model?.provider}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Context Window</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: '#fff' }}>
                          {model?.contextWindow.toLocaleString()} tokens
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Cost (Input)</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          ${model?.costPer1kTokens.input}/1K
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Cost (Output)</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          ${model?.costPer1kTokens.output}/1K
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Accuracy</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                          {model?.accuracy}%
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Response Time</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                          {model?.avgResponseTime}s
                        </TableCell>
                      );
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ color: COLORS.text.tertiary }}>Monthly Spend</TableCell>
                    {selectedModels.map(modelId => {
                      const model = AI_MODELS.find(m => m.id === modelId);
                      return (
                        <TableCell key={modelId} sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                          ${model?.monthlySpend.toLocaleString()}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setCompareDialogOpen(false)}>
              Close
            </SecondaryButton>
          </DialogActions>
        </Dialog>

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

export default ModelSelection;