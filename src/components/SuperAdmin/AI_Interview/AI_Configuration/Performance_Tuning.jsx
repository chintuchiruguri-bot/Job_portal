/**
 * ============================================================
 * ⚡ PERFORMANCE TUNING - SUPER ADMIN AI CONFIGURATION
 * ============================================================
 * Complete performance optimization with:
 * - Resource allocation and limits
 * - Response time optimization
 * - Caching strategies
 * - Load balancing configuration
 * - Queue management
 * - Batch processing settings
 * - Rate limiting
 * - Connection pooling
 * - Performance monitoring
 * - Cost optimization
 * - Latency reduction
 * - Throughput management
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Dialog, DialogTitle, DialogContent, DialogActions, FormControl,
  InputLabel, Select, MenuItem, Slider, Switch, Tabs, Tab, LinearProgress,
  List, ListItem, ListItemText, ListItemAvatar, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, ToggleButtonGroup, ToggleButton,
  Accordion, AccordionSummary, AccordionDetails, FormControlLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Speed, Save, Close, ExpandMore, Refresh, TrendingUp, TrendingDown,
  Memory, Storage, Timer, Cloud, Assessment, BarChart, ShowChart,
  Timeline, Analytics, Dashboard, Insights, MonetizationOn, Warning,
  CheckCircle, Error as ErrorIcon, Info, Settings, Tune, Engineering,
  DataUsage, CloudQueue, NetworkCheck, CachedOutlined, Queue,
  CompareArrows, SwapVert, SyncAlt, Autorenew, FlashOn, BoltOutlined,
  GraphicEq, MultilineChart, StackedLineChart, Gradient, Opacity,
  Compress, AccountTree, Hub, DeviceHub, Router, Dns, Public,
  Webhook, IntegrationInstructions, Api, Http, Code, DeveloperMode,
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
    background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main, trend }) => ({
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

const MetricCard = styled(Paper)(({ status }) => {
  const getStatusColor = () => {
    if (status === 'excellent') return COLORS.success.main;
    if (status === 'good') return COLORS.info.main;
    if (status === 'warning') return COLORS.warning.main;
    return COLORS.error.main;
  };
  const color = getStatusColor();

  return {
    background: COLORS.background.paper,
    borderRadius: RADIUS.lg,
    padding: '20px',
    border: `2px solid ${color}`,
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
  };
});

const PerformanceSlider = styled(Slider)({
  color: COLORS.success.main,
  height: 8,
  '& .MuiSlider-thumb': {
    width: 20,
    height: 20,
    background: COLORS.success.main,
    '&:hover': {
      boxShadow: `0 0 0 8px ${alpha(COLORS.success.main, 0.16)}`,
    },
  },
  '& .MuiSlider-track': {
    background: GRADIENTS.success,
  },
  '& .MuiSlider-rail': {
    background: COLORS.background.secondary,
  },
});

const ProgressBar = styled(Box)(({ progress, color = COLORS.primary.main }) => ({
  width: '100%',
  height: 12,
  borderRadius: RADIUS.sm,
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

const TrendChip = styled(Chip)(({ trend }) => ({
  background: trend === 'up' ? alpha(COLORS.success.main, 0.15) : alpha(COLORS.error.main, 0.15),
  color: trend === 'up' ? COLORS.success.main : COLORS.error.main,
  border: `1px solid ${trend === 'up' ? COLORS.success.main : COLORS.error.main}`,
  fontWeight: 700,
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

// Performance Metrics Data
const PERFORMANCE_METRICS = {
  avgResponseTime: { value: 245, target: 300, unit: 'ms', trend: 'down', change: -12 },
  throughput: { value: 1250, target: 1000, unit: 'req/min', trend: 'up', change: 15 },
  errorRate: { value: 0.8, target: 1.0, unit: '%', trend: 'down', change: -0.3 },
  cacheHitRate: { value: 87, target: 85, unit: '%', trend: 'up', change: 5 },
  cpuUsage: { value: 62, target: 80, unit: '%', trend: 'up', change: 8 },
  memoryUsage: { value: 58, target: 75, unit: '%', trend: 'up', change: 3 },
  queueLength: { value: 23, target: 50, unit: 'requests', trend: 'down', change: -15 },
  activeConnections: { value: 142, target: 200, unit: 'connections', trend: 'up', change: 12 },
};

const RESPONSE_TIME_DATA = [
  { time: '00:00', p50: 180, p95: 320, p99: 450 },
  { time: '04:00', p50: 165, p95: 295, p99: 420 },
  { time: '08:00', p50: 220, p95: 380, p99: 520 },
  { time: '12:00', p50: 245, p95: 420, p99: 580 },
  { time: '16:00', p50: 230, p95: 390, p99: 540 },
  { time: '20:00', p50: 190, p95: 330, p99: 470 },
];

const RESOURCE_ALLOCATION = {
  maxConcurrentRequests: { current: 100, default: 100, min: 10, max: 500 },
  maxQueueSize: { current: 1000, default: 1000, min: 100, max: 5000 },
  requestTimeout: { current: 30, default: 30, min: 5, max: 120 },
  connectionPoolSize: { current: 50, default: 50, min: 10, max: 200 },
  workerThreads: { current: 8, default: 8, min: 2, max: 32 },
  memoryLimit: { current: 2048, default: 2048, min: 512, max: 8192 },
};

const CACHING_STRATEGIES = [
  {
    id: 'redis',
    name: 'Redis Cache',
    type: 'In-Memory',
    enabled: true,
    hitRate: 87,
    size: '2.4 GB',
    ttl: 3600,
    entries: 45230,
  },
  {
    id: 'cdn',
    name: 'CDN Cache',
    type: 'Edge',
    enabled: true,
    hitRate: 92,
    size: '5.8 GB',
    ttl: 7200,
    entries: 128450,
  },
  {
    id: 'browser',
    name: 'Browser Cache',
    type: 'Client-Side',
    enabled: true,
    hitRate: 78,
    size: 'Varies',
    ttl: 1800,
    entries: 0,
  },
];

const OPTIMIZATION_RECOMMENDATIONS = [
  {
    id: 1,
    category: 'Caching',
    title: 'Increase Cache TTL for Static Content',
    impact: 'High',
    effort: 'Low',
    description: 'Static content cache TTL can be increased from 1 hour to 6 hours, reducing API calls by ~30%',
    estimatedSavings: '$245/month',
    priority: 'high',
  },
  {
    id: 2,
    category: 'Load Balancing',
    title: 'Enable Auto-Scaling During Peak Hours',
    impact: 'High',
    effort: 'Medium',
    description: 'Configure auto-scaling rules to handle peak traffic (9AM-5PM) more efficiently',
    estimatedSavings: '$180/month',
    priority: 'high',
  },
  {
    id: 3,
    category: 'Database',
    title: 'Implement Query Result Caching',
    impact: 'Medium',
    effort: 'Medium',
    description: 'Cache frequently executed database queries to reduce load and improve response times',
    estimatedSavings: '$120/month',
    priority: 'medium',
  },
  {
    id: 4,
    category: 'Network',
    title: 'Enable HTTP/2 Server Push',
    impact: 'Medium',
    effort: 'Low',
    description: 'Reduce latency by pushing critical resources before they are requested',
    estimatedSavings: '$85/month',
    priority: 'medium',
  },
  {
    id: 5,
    category: 'Compression',
    title: 'Enable Brotli Compression',
    impact: 'Low',
    effort: 'Low',
    description: 'Replace gzip with Brotli for better compression ratios and faster transfers',
    estimatedSavings: '$45/month',
    priority: 'low',
  },
];

// Main Component
const PerformanceTuning = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [resourceLimits, setResourceLimits] = useState(RESOURCE_ALLOCATION);
  const [autoScalingEnabled, setAutoScalingEnabled] = useState(true);
  const [loadBalancingMode, setLoadBalancingMode] = useState('round-robin');

  // Performance Status
  const performanceStatus = useMemo(() => {
    const metrics = Object.values(PERFORMANCE_METRICS);
    const excellentCount = metrics.filter(m => 
      (m.trend === 'down' && m.value < m.target) || 
      (m.trend === 'up' && m.value > m.target)
    ).length;
    
    if (excellentCount >= 6) return 'excellent';
    if (excellentCount >= 4) return 'good';
    if (excellentCount >= 2) return 'warning';
    return 'critical';
  }, []);

  // Handlers
  const handleResourceChange = (resource, value) => {
    setResourceLimits(prev => ({
      ...prev,
      [resource]: { ...prev[resource], current: value },
    }));
  };

  const handleResetResources = () => {
    const resetLimits = Object.entries(resourceLimits).reduce((acc, [key, limit]) => ({
      ...acc,
      [key]: { ...limit, current: limit.default },
    }), {});
    setResourceLimits(resetLimits);
    setSnackbar({ open: true, message: 'Resource limits reset to defaults', severity: 'info' });
  };

  const handleSaveConfiguration = () => {
    setSnackbar({ open: true, message: 'Performance configuration saved successfully!', severity: 'success' });
  };

  const handleOptimizeNow = () => {
    setSnackbar({ open: true, message: 'Running optimization... This may take a few minutes', severity: 'info' });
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
                  <Speed sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Performance Tuning
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Optimize system performance and resource utilization
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleResetResources}>
                  Reset
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSaveConfiguration}>
                  Save Config
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Performance Overview */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Avg Response Time', 
              metric: PERFORMANCE_METRICS.avgResponseTime,
              icon: <Timer />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Throughput', 
              metric: PERFORMANCE_METRICS.throughput,
              icon: <TrendingUp />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Error Rate', 
              metric: PERFORMANCE_METRICS.errorRate,
              icon: <ErrorIcon />, 
              color: COLORS.error.main,
            },
            { 
              label: 'Cache Hit Rate', 
              metric: PERFORMANCE_METRICS.cacheHitRate,
              icon: <CachedOutlined />, 
              color: COLORS.info.main,
            },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 44, height: 44, background: alpha(stat.color, 0.15), color: stat.color }}>
                    {stat.icon}
                  </Avatar>
                  <TrendChip 
                    label={`${stat.metric.change > 0 ? '+' : ''}${stat.metric.change}${stat.metric.unit === '%' ? 'pp' : '%'}`}
                    trend={stat.metric.trend}
                    size="small"
                    icon={stat.metric.trend === 'up' ? <TrendingUp sx={{ fontSize: 14 }} /> : <TrendingDown sx={{ fontSize: 14 }} />}
                  />
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {stat.metric.value}{stat.metric.unit}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {stat.label}
                </Typography>
                <Box sx={{ mt: 1.5 }}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      Target: {stat.metric.target}{stat.metric.unit}
                    </Typography>
                  </Stack>
                  <ProgressBar 
                    progress={(stat.metric.value / stat.metric.target) * 100} 
                    color={stat.color}
                  />
                </Box>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* System Health */}
        <GlassCard sx={{ p: 3, mb: 4 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                System Health
              </Typography>
              <Chip 
                label={performanceStatus.toUpperCase()}
                sx={{ 
                  background: performanceStatus === 'excellent' ? COLORS.success.bg : 
                             performanceStatus === 'good' ? COLORS.info.bg :
                             performanceStatus === 'warning' ? COLORS.warning.bg : COLORS.error.bg,
                  color: performanceStatus === 'excellent' ? COLORS.success.main : 
                        performanceStatus === 'good' ? COLORS.info.main :
                        performanceStatus === 'warning' ? COLORS.warning.main : COLORS.error.main,
                  fontWeight: 700,
                }}
              />
            </Stack>
            <PrimaryButton startIcon={<FlashOn />} onClick={handleOptimizeNow}>
              Optimize Now
            </PrimaryButton>
          </Stack>

          <Grid container spacing={2}>
            {[
              { label: 'CPU Usage', metric: PERFORMANCE_METRICS.cpuUsage, icon: <Memory /> },
              { label: 'Memory Usage', metric: PERFORMANCE_METRICS.memoryUsage, icon: <Storage /> },
              { label: 'Queue Length', metric: PERFORMANCE_METRICS.queueLength, icon: <Queue /> },
              { label: 'Active Connections', metric: PERFORMANCE_METRICS.activeConnections, icon: <Hub /> },
            ].map((item, i) => (
              <Grid item xs={6} md={3} key={i}>
                <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                    {React.cloneElement(item.icon, { sx: { fontSize: 20, color: COLORS.text.tertiary } })}
                    <Typography variant="body2" sx={{ color: COLORS.text.secondary }}>
                      {item.label}
                    </Typography>
                  </Stack>
                  <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                    {item.metric.value}{item.metric.unit}
                  </Typography>
                  <ProgressBar 
                    progress={(item.metric.value / item.metric.target) * 100}
                    color={item.metric.value < item.metric.target ? COLORS.success.main : COLORS.warning.main}
                  />
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mt: 0.5, display: 'block' }}>
                    Target: {item.metric.target}{item.metric.unit}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </GlassCard>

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
            <Tab label="Resource Limits" />
            <Tab label="Caching" />
            <Tab label="Load Balancing" />
            <Tab label="Optimization" />
          </Tabs>

          {/* Resource Limits Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Resource Allocation & Limits
                </Typography>

                <Grid container spacing={3}>
                  {Object.entries(resourceLimits).map(([key, limit], i) => {
                    const labels = {
                      maxConcurrentRequests: { name: 'Max Concurrent Requests', icon: <CompareArrows /> },
                      maxQueueSize: { name: 'Max Queue Size', icon: <Queue /> },
                      requestTimeout: { name: 'Request Timeout (seconds)', icon: <Timer /> },
                      connectionPoolSize: { name: 'Connection Pool Size', icon: <Hub /> },
                      workerThreads: { name: 'Worker Threads', icon: <Engineering /> },
                      memoryLimit: { name: 'Memory Limit (MB)', icon: <Memory /> },
                    };

                    return (
                      <Grid item xs={12} md={6} key={key}>
                        <ConfigCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                          <Stack spacing={2.5}>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              {React.cloneElement(labels[key].icon, { sx: { color: COLORS.primary.main } })}
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {labels[key].name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Current: {limit.current} • Default: {limit.default}
                                </Typography>
                              </Box>
                              <Chip 
                                label={limit.current}
                                sx={{ 
                                  background: COLORS.primary.bg, 
                                  color: COLORS.primary.main,
                                  fontWeight: 700,
                                  minWidth: 70,
                                }}
                              />
                            </Stack>

                            <PerformanceSlider
                              value={limit.current}
                              onChange={(e, v) => handleResourceChange(key, v)}
                              min={limit.min}
                              max={limit.max}
                              step={key === 'memoryLimit' ? 256 : key === 'requestTimeout' ? 5 : 1}
                              marks={[
                                { value: limit.min, label: limit.min },
                                { value: limit.max, label: limit.max },
                              ]}
                            />
                          </Stack>
                        </ConfigCard>
                      </Grid>
                    );
                  })}
                </Grid>

                <Alert severity="info" icon={<Tune />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Auto-Scaling</AlertTitle>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2">
                      Automatically adjust resources based on demand
                    </Typography>
                    <Switch 
                      checked={autoScalingEnabled}
                      onChange={(e) => setAutoScalingEnabled(e.target.checked)}
                    />
                  </Stack>
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Caching Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Caching Strategies
                </Typography>

                <Grid container spacing={3}>
                  {CACHING_STRATEGIES.map((cache, i) => (
                    <Grid item xs={12} md={4} key={cache.id}>
                      <ConfigCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.info.main, 0.15), color: COLORS.info.main }}>
                                <CachedOutlined />
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {cache.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {cache.type}
                                </Typography>
                              </Box>
                            </Stack>
                            <Switch checked={cache.enabled} />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Hit Rate
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                {cache.hitRate}%
                              </Typography>
                            </Stack>
                            <ProgressBar progress={cache.hitRate} color={COLORS.success.main} />
                          </Box>

                          <Grid container spacing={1.5}>
                            {[
                              { label: 'Size', value: cache.size },
                              { label: 'TTL', value: `${cache.ttl}s` },
                              { label: 'Entries', value: cache.entries > 0 ? cache.entries.toLocaleString() : 'N/A' },
                            ].map((item, idx) => (
                              <Grid item xs={4} key={idx}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  {item.label}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                  {item.value}
                                </Typography>
                              </Grid>
                            ))}
                          </Grid>
                        </Stack>
                      </ConfigCard>
                    </Grid>
                  ))}
                </Grid>

                <ConfigCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Cache Configuration
                  </Typography>
                  <Stack spacing={2.5}>
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Enable Cache Preloading</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Preload frequently accessed data on startup
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch defaultChecked />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Cache Compression</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Compress cached data to save memory
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={<Switch />}
                      label={
                        <Stack>
                          <Typography sx={{ color: '#fff' }}>Stale-While-Revalidate</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Serve stale content while refreshing in background
                          </Typography>
                        </Stack>
                      }
                    />
                  </Stack>
                </ConfigCard>
              </Stack>
            </Box>
          )}

          {/* Load Balancing Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Load Balancing Configuration
                </Typography>

                <ConfigCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Load Balancing Algorithm
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      value={loadBalancingMode}
                      onChange={(e) => setLoadBalancingMode(e.target.value)}
                      sx={{
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      <MenuItem value="round-robin">
                        <Stack>
                          <Typography>Round Robin</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Distribute requests evenly across all servers
                          </Typography>
                        </Stack>
                      </MenuItem>
                      <MenuItem value="least-connections">
                        <Stack>
                          <Typography>Least Connections</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Route to server with fewest active connections
                          </Typography>
                        </Stack>
                      </MenuItem>
                      <MenuItem value="ip-hash">
                        <Stack>
                          <Typography>IP Hash</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Maintain session affinity based on client IP
                          </Typography>
                        </Stack>
                      </MenuItem>
                      <MenuItem value="weighted">
                        <Stack>
                          <Typography>Weighted Round Robin</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Distribute based on server capacity weights
                          </Typography>
                        </Stack>
                      </MenuItem>
                    </Select>
                  </FormControl>
                </ConfigCard>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <ConfigCard>
                      <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Health Checks
                      </Typography>
                      <Stack spacing={2}>
                        <ModernTextField
                          fullWidth
                          size="small"
                          label="Health Check Interval"
                          type="number"
                          defaultValue="30"
                          InputProps={{ endAdornment: <Typography sx={{ color: COLORS.text.tertiary }}>seconds</Typography> }}
                        />
                        <ModernTextField
                          fullWidth
                          size="small"
                          label="Health Check Timeout"
                          type="number"
                          defaultValue="5"
                          InputProps={{ endAdornment: <Typography sx={{ color: COLORS.text.tertiary }}>seconds</Typography> }}
                        />
                        <ModernTextField
                          fullWidth
                          size="small"
                          label="Failure Threshold"
                          type="number"
                          defaultValue="3"
                          InputProps={{ endAdornment: <Typography sx={{ color: COLORS.text.tertiary }}>attempts</Typography> }}
                        />
                      </Stack>
                    </ConfigCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <ConfigCard>
                      <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Circuit Breaker
                      </Typography>
                      <Stack spacing={2.5}>
                        <FormControlLabel
                          control={<Switch defaultChecked />}
                          label={
                            <Stack>
                              <Typography sx={{ color: '#fff' }}>Enable Circuit Breaker</Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Protect system from cascading failures
                              </Typography>
                            </Stack>
                          }
                        />
                        <ModernTextField
                          fullWidth
                          size="small"
                          label="Error Threshold"
                          type="number"
                          defaultValue="50"
                          InputProps={{ endAdornment: <Typography sx={{ color: COLORS.text.tertiary }}>%</Typography> }}
                        />
                        <ModernTextField
                          fullWidth
                          size="small"
                          label="Recovery Timeout"
                          type="number"
                          defaultValue="60"
                          InputProps={{ endAdornment: <Typography sx={{ color: COLORS.text.tertiary }}>seconds</Typography> }}
                        />
                      </Stack>
                    </ConfigCard>
                  </Grid>
                </Grid>

                <Alert severity="success" icon={<CheckCircle />} sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Load Balancer Status</AlertTitle>
                  All servers are healthy and responding. Current algorithm: {loadBalancingMode}
                </Alert>
              </Stack>
            </Box>
          )}

          {/* Optimization Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Optimization Recommendations
                  </Typography>
                  <Chip 
                    label={`${OPTIMIZATION_RECOMMENDATIONS.length} Recommendations`}
                    sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontWeight: 700 }}
                  />
                </Stack>

                <Stack spacing={2}>
                  {OPTIMIZATION_RECOMMENDATIONS.map((rec, i) => (
                    <ConfigCard key={rec.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                            <Avatar sx={{ 
                              width: 48, 
                              height: 48, 
                              background: rec.priority === 'high' ? alpha(COLORS.error.main, 0.15) : 
                                         rec.priority === 'medium' ? alpha(COLORS.warning.main, 0.15) : alpha(COLORS.info.main, 0.15),
                              color: rec.priority === 'high' ? COLORS.error.main : 
                                    rec.priority === 'medium' ? COLORS.warning.main : COLORS.info.main,
                            }}>
                              <FlashOn />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                {rec.title}
                              </Typography>
                              <Typography variant="body2" sx={{ color: COLORS.text.secondary, mb: 1 }}>
                                {rec.description}
                              </Typography>
                              <Stack direction="row" spacing={1}>
                                <Chip label={rec.category} size="small" sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }} />
                                <Chip 
                                  label={`Impact: ${rec.impact}`}
                                  size="small"
                                  sx={{ 
                                    background: rec.impact === 'High' ? COLORS.error.bg : rec.impact === 'Medium' ? COLORS.warning.bg : COLORS.info.bg,
                                    color: rec.impact === 'High' ? COLORS.error.main : rec.impact === 'Medium' ? COLORS.warning.main : COLORS.info.main,
                                  }}
                                />
                                <Chip 
                                  label={`Effort: ${rec.effort}`}
                                  size="small"
                                  sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                                />
                              </Stack>
                            </Box>
                          </Stack>
                          <Paper sx={{ p: 1.5, background: alpha(COLORS.success.main, 0.05), border: `1px solid ${COLORS.success.main}` }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              Est. Savings
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {rec.estimatedSavings}
                            </Typography>
                          </Paper>
                        </Stack>

                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <SecondaryButton size="small">
                            Dismiss
                          </SecondaryButton>
                          <PrimaryButton size="small" startIcon={<CheckCircle />}>
                            Apply
                          </PrimaryButton>
                        </Stack>
                      </Stack>
                    </ConfigCard>
                  ))}
                </Stack>

                <Alert severity="info" icon={<Insights />} sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Total Potential Savings</AlertTitle>
                  Implementing all recommendations could save approximately $675/month in operational costs
                </Alert>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Response Time Chart */}
        <GlassCard sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
            Response Time Distribution (Last 24 Hours)
          </Typography>
          <Box sx={{ height: 250 }}>
            <Stack spacing={2}>
              {RESPONSE_TIME_DATA.map((data, i) => (
                <Box key={i}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, minWidth: 60 }}>
                      {data.time}
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ flex: 1, justifyContent: 'flex-end' }}>
                      <Typography variant="caption" sx={{ color: COLORS.success.main }}>
                        P50: {data.p50}ms
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.warning.main }}>
                        P95: {data.p95}ms
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.error.main }}>
                        P99: {data.p99}ms
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="row" spacing={0.5} sx={{ height: 24 }}>
                    <Box sx={{ 
                      width: `${(data.p50 / 600) * 100}%`, 
                      background: GRADIENTS.success, 
                      borderRadius: RADIUS.xs,
                    }} />
                    <Box sx={{ 
                      width: `${((data.p95 - data.p50) / 600) * 100}%`, 
                      background: GRADIENTS.warning, 
                      borderRadius: RADIUS.xs,
                    }} />
                    <Box sx={{ 
                      width: `${((data.p99 - data.p95) / 600) * 100}%`, 
                      background: GRADIENTS.error, 
                      borderRadius: RADIUS.xs,
                    }} />
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>
        </GlassCard>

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

export default PerformanceTuning;