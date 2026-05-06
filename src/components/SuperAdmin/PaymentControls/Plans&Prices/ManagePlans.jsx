/**
 * ============================================================
 * ⚙️ MANAGE PLANS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive plan management with:
 * - Create new plans
 * - Edit existing plans
 * - Configure pricing
 * - Set usage limits
 * - Manage features
 * - Plan activation/deactivation
 * - Bulk operations
 * - Plan templates
 * - Version control
 * - Preview changes
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TextField, InputAdornment, Switch, FormControlLabel, Stepper, Step,
  StepLabel, Dialog, DialogTitle, DialogContent, DialogActions, List,
  ListItem, ListItemIcon, ListItemText, ListItemSecondaryAction, Checkbox,
  Radio, RadioGroup, FormLabel, OutlinedInput, InputLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Settings, Add, Edit, Delete, Save, Cancel, Preview, History,
  ContentCopy, CheckCircle, Warning, Info, AttachMoney, People,
  GridView, Speed, Storage, Psychology, LockOutlined, LockOpenOutlined,
  Refresh, CloudDownload, DragIndicator, VisibilityOff, Visibility,
  KeyboardArrowUp, KeyboardArrowDown, MoreVert, Description,
  Category, Label, FormatListNumbered, Extension, Schedule,
} from '@mui/icons-material';

// Design System (reusing from previous files)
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
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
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

const FormCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
});

const PlanRow = styled(TableRow)({
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: COLORS.background.secondary,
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

// Mock Plans Data
const MANAGED_PLANS = [
  {
    id: 'plan-001',
    name: 'Standard',
    description: 'Perfect for small teams getting started',
    status: 'active',
    version: '2.1',
    lastModified: '2024-12-15T10:30:00',
    modifiedBy: 'Admin: Sarah Johnson',
    subscribers: 1876,
    monthlyPrice: 2700,
    annualPrice: 27000,
    features: 10,
    limits: { interviews: 50, storage: 500, users: 5 },
  },
  {
    id: 'plan-002',
    name: 'Business',
    description: 'Ideal for growing companies',
    status: 'active',
    version: '2.3',
    lastModified: '2024-12-20T14:15:00',
    modifiedBy: 'Admin: Mike Chen',
    subscribers: 1245,
    monthlyPrice: 5000,
    annualPrice: 50000,
    features: 10,
    limits: { interviews: 150, storage: 2000, users: 15 },
  },
  {
    id: 'plan-003',
    name: 'Premium Plus',
    description: 'Advanced features for enterprises',
    status: 'active',
    version: '3.0',
    lastModified: '2024-12-22T09:45:00',
    modifiedBy: 'Admin: Sarah Johnson',
    subscribers: 934,
    monthlyPrice: 12000,
    annualPrice: 120000,
    features: 10,
    limits: { interviews: 500, storage: 10000, users: 50 },
  },
  {
    id: 'plan-004',
    name: 'Enterprise Pro',
    description: 'Ultimate solution for large organizations',
    status: 'active',
    version: '3.1',
    lastModified: '2024-12-25T16:20:00',
    modifiedBy: 'Admin: Mike Chen',
    subscribers: 567,
    monthlyPrice: 25000,
    annualPrice: 250000,
    features: 10,
    limits: { interviews: -1, storage: -1, users: -1 },
  },
  {
    id: 'plan-005',
    name: 'Startup',
    description: 'Budget-friendly for startups',
    status: 'draft',
    version: '1.0',
    lastModified: '2024-12-28T11:00:00',
    modifiedBy: 'Admin: Sarah Johnson',
    subscribers: 0,
    monthlyPrice: 1500,
    annualPrice: 15000,
    features: 8,
    limits: { interviews: 25, storage: 250, users: 3 },
  },
];

const FEATURE_CATEGORIES = [
  { id: 'interviews', name: 'AI Interviews', icon: <Psychology /> },
  { id: 'storage', name: 'Storage & Data', icon: <Storage /> },
  { id: 'analytics', name: 'Analytics', icon: <GridView /> },
  { id: 'support', name: 'Support', icon: <People /> },
  { id: 'advanced', name: 'Advanced Features', icon: <Extension /> },
];

const AVAILABLE_FEATURES = [
  { id: 'f1', category: 'interviews', name: 'AI Interviews per Month', type: 'limit', unit: 'interviews' },
  { id: 'f2', category: 'interviews', name: 'AI Question Generation', type: 'boolean' },
  { id: 'f3', category: 'interviews', name: 'Adaptive Difficulty', type: 'boolean' },
  { id: 'f4', category: 'interviews', name: 'Multi-language Support', type: 'boolean' },
  { id: 'f5', category: 'storage', name: 'Candidate Storage', type: 'limit', unit: 'candidates' },
  { id: 'f6', category: 'storage', name: 'Video Storage', type: 'limit', unit: 'GB' },
  { id: 'f7', category: 'storage', name: 'Data Retention Period', type: 'limit', unit: 'months' },
  { id: 'f8', category: 'analytics', name: 'Basic Analytics', type: 'boolean' },
  { id: 'f9', category: 'analytics', name: 'Advanced Reports', type: 'boolean' },
  { id: 'f10', category: 'analytics', name: 'Custom Dashboards', type: 'boolean' },
  { id: 'f11', category: 'support', name: 'Email Support', type: 'text' },
  { id: 'f12', category: 'support', name: 'Phone Support', type: 'boolean' },
  { id: 'f13', category: 'support', name: 'Dedicated Account Manager', type: 'boolean' },
  { id: 'f14', category: 'advanced', name: 'Custom Branding', type: 'text' },
  { id: 'f15', category: 'advanced', name: 'API Access', type: 'text' },
];

const PLAN_TEMPLATES = [
  { id: 'template-1', name: 'Basic Template', description: 'Minimal features for entry-level plans' },
  { id: 'template-2', name: 'Growth Template', description: 'Balanced features for mid-tier plans' },
  { id: 'template-3', name: 'Enterprise Template', description: 'Full features for premium plans' },
];

const PLAN_HISTORY = [
  { id: 'h1', timestamp: '2024-12-25T16:20:00', action: 'Updated', field: 'Pricing', oldValue: '₹20,000', newValue: '₹25,000', user: 'Admin: Mike Chen' },
  { id: 'h2', timestamp: '2024-12-22T09:45:00', action: 'Added', field: 'Feature', oldValue: null, newValue: 'Advanced Analytics', user: 'Admin: Sarah Johnson' },
  { id: 'h3', timestamp: '2024-12-20T14:15:00', action: 'Updated', field: 'Storage Limit', oldValue: '1500', newValue: '2000', user: 'Admin: Mike Chen' },
  { id: 'h4', timestamp: '2024-12-15T10:30:00', action: 'Created', field: 'Plan', oldValue: null, newValue: 'Standard Plan v2.1', user: 'Admin: Sarah Johnson' },
];

// Main Component
const ManagePlans = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
  
  // Form state
  const [planForm, setPlanForm] = useState({
    name: '',
    description: '',
    monthlyPrice: '',
    annualPrice: '',
    status: 'draft',
    features: [],
    limits: {
      interviews: '',
      storage: '',
      users: '',
    },
  });

  const handleEditPlan = (plan) => {
    setSelectedPlan(plan);
    setPlanForm({
      name: plan.name,
      description: plan.description,
      monthlyPrice: plan.monthlyPrice,
      annualPrice: plan.annualPrice,
      status: plan.status,
      features: [],
      limits: plan.limits,
    });
    setEditDialogOpen(true);
  };

  const handleCreatePlan = () => {
    setPlanForm({
      name: '',
      description: '',
      monthlyPrice: '',
      annualPrice: '',
      status: 'draft',
      features: [],
      limits: { interviews: '', storage: '', users: '' },
    });
    setActiveStep(0);
    setCreateDialogOpen(true);
  };

  const handleSavePlan = () => {
    setSnackbar({ open: true, message: 'Plan saved successfully', severity: 'success' });
    setEditDialogOpen(false);
    setCreateDialogOpen(false);
  };

  const handleDeletePlan = (plan) => {
    setSnackbar({ open: true, message: `Plan "${plan.name}" deleted`, severity: 'success' });
  };

  const handleClonePlan = (plan) => {
    setSnackbar({ open: true, message: `Plan "${plan.name}" cloned`, severity: 'success' });
  };

  const handleToggleStatus = (plan) => {
    const newStatus = plan.status === 'active' ? 'inactive' : 'active';
    setSnackbar({ open: true, message: `Plan ${newStatus}`, severity: 'success' });
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const steps = ['Basic Info', 'Pricing', 'Features', 'Limits', 'Review'];

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <Settings sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Manage Plans
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Create, edit, and configure subscription plans
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />} onClick={handleCreatePlan}>
                  Create Plan
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Active Plans', value: 4, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Draft Plans', value: 1, icon: <Edit />, color: COLORS.warning.main },
            { label: 'Total Subscribers', value: 4622, icon: <People />, color: COLORS.primary.main },
            { label: 'Pending Changes', value: 3, icon: <Schedule />, color: COLORS.info.main },
          ].map((stat, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {stat.label}
                    </Typography>
                  </Box>
                  <Avatar sx={{ width: 56, height: 56, background: alpha(stat.color, 0.15), color: stat.color }}>
                    {stat.icon}
                  </Avatar>
                </Stack>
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
            <Tab label="All Plans" />
            <Tab label="Active Plans" />
            <Tab label="Draft Plans" />
          </Tabs>

          {/* Plans Table */}
          <Box sx={{ p: 3 }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ background: COLORS.background.secondary }}>
                    <TableCell padding="checkbox">
                      <Checkbox sx={{ color: COLORS.text.tertiary }} />
                    </TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Plan Name</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Version</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Subscribers</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Pricing</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Features</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Last Modified</TableCell>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {MANAGED_PLANS
                    .filter(plan => 
                      activeTab === 0 ? true :
                      activeTab === 1 ? plan.status === 'active' :
                      plan.status === 'draft'
                    )
                    .map((plan, i) => (
                      <PlanRow key={plan.id} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <TableCell padding="checkbox">
                          <Checkbox sx={{ color: COLORS.text.tertiary }} />
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {plan.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {plan.description}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Chip 
                              label={plan.status}
                              size="small"
                              sx={{ 
                                background: plan.status === 'active' ? COLORS.success.bg : 
                                           plan.status === 'draft' ? COLORS.warning.bg :
                                           COLORS.error.bg,
                                color: plan.status === 'active' ? COLORS.success.main : 
                                       plan.status === 'draft' ? COLORS.warning.main :
                                       COLORS.error.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                            <Switch 
                              checked={plan.status === 'active'}
                              onChange={() => handleToggleStatus(plan)}
                              size="small"
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: COLORS.success.main },
                              }}
                            />
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                            v{plan.version}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {plan.subscribers.toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              ₹{(plan.monthlyPrice / 1000).toFixed(1)}K/mo
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              ₹{(plan.annualPrice / 1000).toFixed(0)}K/yr
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${plan.features} features`}
                            size="small"
                            sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                          />
                        </TableCell>
                        <TableCell>
                          <Box>
                            <Typography variant="caption" sx={{ color: '#fff', display: 'block' }}>
                              {new Date(plan.lastModified).toLocaleDateString()}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {plan.modifiedBy}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="Edit">
                              <IconButton 
                                size="small" 
                                onClick={() => handleEditPlan(plan)}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <Edit sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Clone">
                              <IconButton 
                                size="small"
                                onClick={() => handleClonePlan(plan)}
                                sx={{ color: COLORS.info.main }}
                              >
                                <ContentCopy sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="History">
                              <IconButton 
                                size="small"
                                onClick={() => {
                                  setSelectedPlan(plan);
                                  setHistoryDialogOpen(true);
                                }}
                                sx={{ color: COLORS.warning.main }}
                              >
                                <History sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton 
                                size="small"
                                onClick={() => handleDeletePlan(plan)}
                                sx={{ color: COLORS.error.main }}
                              >
                                <Delete sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </PlanRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </GlassCard>

        {/* Quick Actions */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <GlassCard sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                    <Description />
                  </Avatar>
                  <Box>
                    <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                      Plan Templates
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      Start from template
                    </Typography>
                  </Box>
                </Stack>
                <List>
                  {PLAN_TEMPLATES.map((template) => (
                    <ListItem 
                      key={template.id}
                      button
                      sx={{ 
                        borderRadius: RADIUS.md,
                        mb: 1,
                        background: COLORS.background.secondary,
                        '&:hover': { background: alpha(COLORS.primary.main, 0.1) },
                      }}
                    >
                      <ListItemText
                        primary={template.name}
                        secondary={template.description}
                        primaryTypographyProps={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}
                        secondaryTypographyProps={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </GlassCard>
          </Grid>

          <Grid item xs={12} md={4}>
            <GlassCard sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.success.main, 0.15), color: COLORS.success.main }}>
                    <GridView />
                  </Avatar>
                  <Box>
                    <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                      Feature Library
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {AVAILABLE_FEATURES.length} available
                    </Typography>
                  </Box>
                </Stack>
                <Stack spacing={1}>
                  {FEATURE_CATEGORIES.map((category) => (
                    <Chip 
                      key={category.id}
                      icon={category.icon}
                      label={`${category.name} (${AVAILABLE_FEATURES.filter(f => f.category === category.id).length})`}
                      sx={{ 
                        background: COLORS.background.secondary,
                        color: '#fff',
                        justifyContent: 'flex-start',
                      }}
                    />
                  ))}
                </Stack>
              </Stack>
            </GlassCard>
          </Grid>

          <Grid item xs={12} md={4}>
            <GlassCard sx={{ p: 3 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 48, height: 48, background: alpha(COLORS.warning.main, 0.15), color: COLORS.warning.main }}>
                    <Info />
                  </Avatar>
                  <Box>
                    <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                      Best Practices
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      Plan management tips
                    </Typography>
                  </Box>
                </Stack>
                <List dense>
                  {[
                    'Keep plan names clear and descriptive',
                    'Set competitive pricing based on value',
                    'Limit features to encourage upgrades',
                    'Test changes before activating',
                    'Monitor subscriber feedback',
                  ].map((tip, idx) => (
                    <ListItem key={idx} sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircle sx={{ fontSize: 16, color: COLORS.success.main }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={tip}
                        primaryTypographyProps={{ fontSize: '0.875rem', color: '#fff' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Create Plan Dialog */}
        <Dialog
          open={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
            Create New Plan
          </DialogTitle>
          <DialogContent sx={{ mt: 3 }}>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    sx={{
                      '& .MuiStepLabel-label': { color: COLORS.text.tertiary },
                      '& .MuiStepLabel-label.Mui-active': { color: COLORS.primary.main },
                      '& .MuiStepLabel-label.Mui-completed': { color: COLORS.success.main },
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            {/* Step 1: Basic Info */}
            {activeStep === 0 && (
              <Stack spacing={3}>
                <TextField
                  label="Plan Name"
                  value={planForm.name}
                  onChange={(e) => setPlanForm({...planForm, name: e.target.value})}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                  }}
                />
                <TextField
                  label="Description"
                  value={planForm.description}
                  onChange={(e) => setPlanForm({...planForm, description: e.target.value})}
                  multiline
                  rows={3}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                  }}
                />
                <FormControl fullWidth>
                  <FormLabel sx={{ color: COLORS.text.tertiary, mb: 1 }}>Status</FormLabel>
                  <RadioGroup
                    value={planForm.status}
                    onChange={(e) => setPlanForm({...planForm, status: e.target.value})}
                  >
                    <FormControlLabel 
                      value="draft" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="Draft"
                      sx={{ color: '#fff' }}
                    />
                    <FormControlLabel 
                      value="active" 
                      control={<Radio sx={{ color: COLORS.primary.main }} />} 
                      label="Active"
                      sx={{ color: '#fff' }}
                    />
                  </RadioGroup>
                </FormControl>
              </Stack>
            )}

            {/* Step 2: Pricing */}
            {activeStep === 1 && (
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  Set competitive pricing based on the features and value provided
                </Alert>
                <TextField
                  label="Monthly Price (₹)"
                  type="number"
                  value={planForm.monthlyPrice}
                  onChange={(e) => setPlanForm({...planForm, monthlyPrice: e.target.value})}
                  fullWidth
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                  }}
                />
                <TextField
                  label="Annual Price (₹)"
                  type="number"
                  value={planForm.annualPrice}
                  onChange={(e) => setPlanForm({...planForm, annualPrice: e.target.value})}
                  fullWidth
                  helperText="Typically 15-20% discount on annual billing"
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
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
                {planForm.monthlyPrice && planForm.annualPrice && (
                  <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                      Annual Savings
                    </Typography>
                    <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                      ₹{((planForm.monthlyPrice * 12) - planForm.annualPrice).toLocaleString()} 
                      ({(((planForm.monthlyPrice * 12) - planForm.annualPrice) / (planForm.monthlyPrice * 12) * 100).toFixed(1)}% discount)
                    </Typography>
                  </Paper>
                )}
              </Stack>
            )}

            {/* Step 3: Features */}
            {activeStep === 2 && (
              <Stack spacing={3}>
                <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary }}>
                  Select features to include in this plan
                </Typography>
                {FEATURE_CATEGORIES.map((category) => (
                  <FormCard key={category.id}>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Avatar sx={{ width: 40, height: 40, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                        {category.icon}
                      </Avatar>
                      <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                        {category.name}
                      </Typography>
                    </Stack>
                    <List dense>
                      {AVAILABLE_FEATURES.filter(f => f.category === category.id).map((feature) => (
                        <ListItem key={feature.id} sx={{ px: 0 }}>
                          <ListItemIcon>
                            <Checkbox sx={{ color: COLORS.primary.main }} />
                          </ListItemIcon>
                          <ListItemText
                            primary={feature.name}
                            secondary={`Type: ${feature.type}${feature.unit ? ` (${feature.unit})` : ''}`}
                            primaryTypographyProps={{ color: '#fff', fontSize: '0.875rem' }}
                            secondaryTypographyProps={{ color: COLORS.text.tertiary, fontSize: '0.75rem' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </FormCard>
                ))}
              </Stack>
            )}

            {/* Step 4: Limits */}
            {activeStep === 3 && (
              <Stack spacing={3}>
                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  Set usage limits to control resource consumption. Use -1 for unlimited.
                </Alert>
                <TextField
                  label="Monthly Interviews Limit"
                  type="number"
                  value={planForm.limits.interviews}
                  onChange={(e) => setPlanForm({...planForm, limits: {...planForm.limits, interviews: e.target.value}})}
                  fullWidth
                  helperText="Number of AI interviews per month (-1 for unlimited)"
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
                  label="Candidate Storage Limit"
                  type="number"
                  value={planForm.limits.storage}
                  onChange={(e) => setPlanForm({...planForm, limits: {...planForm.limits, storage: e.target.value}})}
                  fullWidth
                  helperText="Number of candidates that can be stored (-1 for unlimited)"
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
                  label="User Seats Limit"
                  type="number"
                  value={planForm.limits.users}
                  onChange={(e) => setPlanForm({...planForm, limits: {...planForm.limits, users: e.target.value}})}
                  fullWidth
                  helperText="Number of user accounts allowed (-1 for unlimited)"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />
              </Stack>
            )}

            {/* Step 5: Review */}
            {activeStep === 4 && (
              <Stack spacing={3}>
                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Review your plan configuration</AlertTitle>
                  Please verify all details before creating the plan
                </Alert>
                <FormCard>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Plan Details
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Name
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {planForm.name || 'Not set'}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Status
                      </Typography>
                      <Chip 
                        label={planForm.status}
                        size="small"
                        sx={{ 
                          background: planForm.status === 'active' ? COLORS.success.bg : COLORS.warning.bg,
                          color: planForm.status === 'active' ? COLORS.success.main : COLORS.warning.main,
                          textTransform: 'capitalize',
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Description
                      </Typography>
                      <Typography sx={{ color: '#fff' }}>
                        {planForm.description || 'Not set'}
                      </Typography>
                    </Grid>
                  </Grid>
                </FormCard>

                <FormCard>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Pricing
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Monthly
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.2rem' }}>
                        ₹{planForm.monthlyPrice ? parseInt(planForm.monthlyPrice).toLocaleString() : '0'}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Annual
                      </Typography>
                      <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.2rem' }}>
                        ₹{planForm.annualPrice ? parseInt(planForm.annualPrice).toLocaleString() : '0'}
                      </Typography>
                    </Grid>
                  </Grid>
                </FormCard>

                <FormCard>
                  <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                    Usage Limits
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Interviews
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {planForm.limits.interviews === '-1' ? 'Unlimited' : planForm.limits.interviews || '0'}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Storage
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {planForm.limits.storage === '-1' ? 'Unlimited' : planForm.limits.storage || '0'}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                        Users
                      </Typography>
                      <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                        {planForm.limits.users === '-1' ? 'Unlimited' : planForm.limits.users || '0'}
                      </Typography>
                    </Grid>
                  </Grid>
                </FormCard>
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
            <SecondaryButton onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            {activeStep > 0 && (
              <SecondaryButton onClick={handleBack}>
                Back
              </SecondaryButton>
            )}
            {activeStep < steps.length - 1 ? (
              <PrimaryButton onClick={handleNext}>
                Next
              </PrimaryButton>
            ) : (
              <PrimaryButton startIcon={<Save />} onClick={handleSavePlan}>
                Create Plan
              </PrimaryButton>
            )}
          </DialogActions>
        </Dialog>

        {/* Edit Plan Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
            Edit Plan: {selectedPlan?.name}
          </DialogTitle>
          <DialogContent sx={{ mt: 3 }}>
            <Stack spacing={3}>
              <TextField
                label="Plan Name"
                value={planForm.name}
                onChange={(e) => setPlanForm({...planForm, name: e.target.value})}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
              <TextField
                label="Description"
                value={planForm.description}
                onChange={(e) => setPlanForm({...planForm, description: e.target.value})}
                multiline
                rows={3}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Monthly Price (₹)"
                    type="number"
                    value={planForm.monthlyPrice}
                    onChange={(e) => setPlanForm({...planForm, monthlyPrice: e.target.value})}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Annual Price (₹)"
                    type="number"
                    value={planForm.annualPrice}
                    onChange={(e) => setPlanForm({...planForm, annualPrice: e.target.value})}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />
                </Grid>
              </Grid>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setEditDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton startIcon={<Save />} onClick={handleSavePlan}>
              Save Changes
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* History Dialog */}
        <Dialog
          open={historyDialogOpen}
          onClose={() => setHistoryDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
            Plan Change History
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <List>
              {PLAN_HISTORY.map((entry, i) => (
                <ListItem 
                  key={entry.id}
                  sx={{ 
                    px: 0,
                    borderLeft: `2px solid ${
                      entry.action === 'Created' ? COLORS.success.main :
                      entry.action === 'Updated' ? COLORS.primary.main :
                      entry.action === 'Added' ? COLORS.info.main :
                      COLORS.error.main
                    }`,
                    pl: 2,
                    mb: 2,
                  }}
                >
                  <ListItemText
                    primary={
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip 
                          label={entry.action}
                          size="small"
                          sx={{ 
                            background: entry.action === 'Created' ? COLORS.success.bg :
                                       entry.action === 'Updated' ? COLORS.primary.bg :
                                       entry.action === 'Added' ? COLORS.info.bg :
                                       COLORS.error.bg,
                            color: entry.action === 'Created' ? COLORS.success.main :
                                   entry.action === 'Updated' ? COLORS.primary.main :
                                   entry.action === 'Added' ? COLORS.info.main :
                                   COLORS.error.main,
                          }}
                        />
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {entry.field}
                        </Typography>
                      </Stack>
                    }
                    secondary={
                      <Stack spacing={0.5} sx={{ mt: 1 }}>
                        {entry.oldValue && (
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            From: {entry.oldValue}
                          </Typography>
                        )}
                        {entry.newValue && (
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            To: {entry.newValue}
                          </Typography>
                        )}
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {new Date(entry.timestamp).toLocaleString()} • {entry.user}
                        </Typography>
                      </Stack>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setHistoryDialogOpen(false)}>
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

export default ManagePlans;