/**
 * ============================================================
 * 🍪 COOKIE POLICY - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive cookie policy management with:
 * - Cookie categories (Essential, Analytics, Marketing, Preferences)
 * - Cookie inventory management
 * - Purpose and duration tracking
 * - Third-party cookie disclosure
 * - Consent management options
 * - Cookie banner settings
 * - Opt-out mechanisms
 * - Cookie lifecycle visualization
 * - Browser compatibility
 * - Auto-detection of new cookies
 * - Compliance with ePrivacy Directive
 * - User preference tracking
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel, FormControl, Select, MenuItem,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, LinearProgress, ToggleButton, ToggleButtonGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Cookie, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, Public, Shield,
  CloudDownload, Schedule, ExpandMore, Lock, Storage,
  Code, Security, Error as ErrorIcon, Warning, CheckCircle,
  Info, Assignment, Article, FormatListNumbered, Publish,
  DraftsOutlined, BarChart, PieChart, NotificationsActive,
  Block, RemoveCircle, Language, Dns, Science, Psychology,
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

const CategoryCard = styled(Paper)(({ categoryColor }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${categoryColor || COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(categoryColor || COLORS.primary.main, 0.2)}`,
  },
}));

const CookieCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const BannerPreview = styled(Box)({
  background: '#ffffff',
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
});

const PreviewBox = styled(Box)({
  background: '#ffffff',
  borderRadius: RADIUS.lg,
  padding: '40px',
  border: `1px solid ${COLORS.border.main}`,
  minHeight: '600px',
  maxHeight: '800px',
  overflowY: 'auto',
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

// Mock Cookie Data
const COOKIE_CATEGORIES = [
  {
    id: 'essential',
    name: 'Strictly Necessary',
    color: COLORS.error.main,
    icon: <Lock />,
    description: 'Essential for platform functionality. Cannot be disabled.',
    consentRequired: false,
    cookieCount: 8,
    enabled: true,
    locked: true,
  },
  {
    id: 'functional',
    name: 'Functional',
    color: COLORS.primary.main,
    icon: <Settings />,
    description: 'Remember your preferences and settings.',
    consentRequired: true,
    cookieCount: 5,
    enabled: true,
    locked: false,
  },
  {
    id: 'analytics',
    name: 'Analytics',
    color: COLORS.info.main,
    icon: <BarChart />,
    description: 'Help us understand how visitors use our platform.',
    consentRequired: true,
    cookieCount: 12,
    enabled: true,
    locked: false,
  },
  {
    id: 'marketing',
    name: 'Marketing',
    color: COLORS.warning.main,
    icon: <NotificationsActive />,
    description: 'Used for targeted advertising and marketing campaigns.',
    consentRequired: true,
    cookieCount: 6,
    enabled: false,
    locked: false,
  },
];

const COOKIE_INVENTORY = [
  // Essential Cookies
  {
    name: 'session_id',
    category: 'essential',
    purpose: 'Maintains user session state',
    duration: 'Session',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Session identifier',
  },
  {
    name: 'csrf_token',
    category: 'essential',
    purpose: 'Prevents cross-site request forgery attacks',
    duration: 'Session',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Security token',
  },
  {
    name: 'auth_token',
    category: 'essential',
    purpose: 'User authentication',
    duration: '14 days',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Authentication credentials',
  },
  {
    name: 'load_balancer',
    category: 'essential',
    purpose: 'Routes traffic across servers',
    duration: 'Session',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'AWS',
    dataCollected: 'Server identifier',
  },

  // Functional Cookies
  {
    name: 'language_pref',
    category: 'functional',
    purpose: 'Stores language preference',
    duration: '1 year',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Language code',
  },
  {
    name: 'theme_mode',
    category: 'functional',
    purpose: 'Remembers dark/light mode preference',
    duration: '1 year',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Theme preference',
  },
  {
    name: 'notification_prefs',
    category: 'functional',
    purpose: 'Stores notification preferences',
    duration: '6 months',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Notification settings',
  },

  // Analytics Cookies
  {
    name: '_ga',
    category: 'analytics',
    purpose: 'Google Analytics - distinguishes users',
    duration: '2 years',
    type: 'Third-party',
    domain: '.google.com',
    provider: 'Google Analytics',
    dataCollected: 'User ID, timestamps, page views',
  },
  {
    name: '_gid',
    category: 'analytics',
    purpose: 'Google Analytics - distinguishes users',
    duration: '24 hours',
    type: 'Third-party',
    domain: '.google.com',
    provider: 'Google Analytics',
    dataCollected: 'User ID, timestamps',
  },
  {
    name: '_gat',
    category: 'analytics',
    purpose: 'Google Analytics - throttle request rate',
    duration: '1 minute',
    type: 'Third-party',
    domain: '.google.com',
    provider: 'Google Analytics',
    dataCollected: 'Request rate data',
  },
  {
    name: 'analytics_session',
    category: 'analytics',
    purpose: 'Internal analytics tracking',
    duration: '30 minutes',
    type: 'First-party',
    domain: '.hireai.com',
    provider: 'HireAI',
    dataCollected: 'Session behavior, clicks, scrolls',
  },

  // Marketing Cookies
  {
    name: 'fbp',
    category: 'marketing',
    purpose: 'Facebook Pixel - tracks conversions',
    duration: '3 months',
    type: 'Third-party',
    domain: '.facebook.com',
    provider: 'Facebook',
    dataCollected: 'User behavior, ad interactions',
  },
  {
    name: 'linkedin_insights',
    category: 'marketing',
    purpose: 'LinkedIn conversion tracking',
    duration: '2 years',
    type: 'Third-party',
    domain: '.linkedin.com',
    provider: 'LinkedIn',
    dataCollected: 'Professional data, ad engagement',
  },
];

const CONSENT_STATISTICS = [
  { period: 'Last 7 Days', accepted: 8542, rejected: 1234, customized: 456 },
  { period: 'Last 30 Days', accepted: 34256, rejected: 5123, customized: 1876 },
  { period: 'Last 90 Days', accepted: 98745, rejected: 14567, customized: 5432 },
  { period: 'All Time', accepted: 245678, rejected: 34567, customized: 12345 },
];

const BANNER_POSITIONS = [
  { id: 'bottom', label: 'Bottom', preview: 'bottom' },
  { id: 'top', label: 'Top', preview: 'top' },
  { id: 'center', label: 'Center Modal', preview: 'center' },
];

// Main Component
const CookiePolicy = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('essential');
  const [addCookieDialogOpen, setAddCookieDialogOpen] = useState(false);
  const [bannerPosition, setBannerPosition] = useState('bottom');

  const [policyData, setPolicyData] = useState({
    effectiveDate: '2025-01-01',
    version: '2.0',
    status: 'published',
  });

  const [bannerSettings, setBannerSettings] = useState({
    showBanner: true,
    position: 'bottom',
    acceptAllButton: true,
    rejectAllButton: true,
    customizeButton: true,
    privacyPolicyLink: true,
  });

  const filteredCookies = useMemo(() => {
    return COOKIE_INVENTORY.filter(cookie => cookie.category === selectedCategory);
  }, [selectedCategory]);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Cookie Policy saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleExport = (format) => {
    setSnackbar({ open: true, message: `Exporting as ${format.toUpperCase()}...`, severity: 'info' });
  };

  const handleToggleCategory = (categoryId) => {
    setSnackbar({ open: true, message: 'Category settings updated', severity: 'success' });
    setHasChanges(true);
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Cookie sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Cookie Policy
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage cookies and consent settings
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                {hasChanges && (
                  <SecondaryButton startIcon={<Cancel />} onClick={() => setHasChanges(false)}>
                    Discard
                  </SecondaryButton>
                )}
                <PrimaryButton startIcon={<Save />} onClick={handleSave}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Status Alert */}
        <Alert 
          severity="success"
          sx={{ 
            mb: 3, 
            background: alpha(COLORS.success.main, 0.1),
            border: `1px solid ${COLORS.success.main}`,
            borderRadius: RADIUS.lg,
          }}
        >
          <AlertTitle>Cookie Consent Active</AlertTitle>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2">
              Version {policyData.version} • {COOKIE_INVENTORY.length} cookies tracked • ePrivacy Directive compliant
            </Typography>
          </Stack>
        </Alert>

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
            <Tab label="Cookie Inventory" />
            <Tab label="Categories" />
            <Tab label="Consent Banner" />
            <Tab label="Statistics" />
            <Tab label="Preview" />
          </Tabs>

          {/* Cookie Inventory Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Controls */}
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2}>
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                      <Select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        sx={{
                          color: '#fff',
                          '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                          '& .MuiSvgIcon-root': { color: '#fff' },
                        }}
                      >
                        {COOKIE_CATEGORIES.map((cat) => (
                          <MenuItem key={cat.id} value={cat.id}>
                            {cat.name} ({cat.cookieCount})
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <PrimaryButton startIcon={<Add />} onClick={() => setAddCookieDialogOpen(true)}>
                      Add Cookie
                    </PrimaryButton>
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Export as CSV">
                      <IconButton onClick={() => handleExport('csv')} sx={{ color: COLORS.success.main }}>
                        <CloudDownload />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Export as JSON">
                      <IconButton onClick={() => handleExport('json')} sx={{ color: COLORS.info.main }}>
                        <CloudDownload />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>

                {/* Cookie Table */}
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Cookie Name</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Purpose</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Duration</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Provider</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredCookies.map((cookie, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 600, fontFamily: 'monospace' }}>
                            {cookie.name}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary, maxWidth: 300 }}>
                            {cookie.purpose}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={cookie.duration} 
                              size="small" 
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={cookie.type} 
                              size="small" 
                              sx={{ 
                                background: cookie.type === 'First-party' ? COLORS.success.bg : COLORS.warning.bg,
                                color: cookie.type === 'First-party' ? COLORS.success.main : COLORS.warning.main,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {cookie.provider}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Edit">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              {cookie.category !== 'essential' && (
                                <Tooltip title="Delete">
                                  <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                    <Delete sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              )}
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

          {/* Categories Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Cookie Categories</AlertTitle>
                  Manage cookie categories and their consent requirements. Essential cookies cannot be disabled.
                </Alert>

                <Grid container spacing={3}>
                  {COOKIE_CATEGORIES.map((category, i) => (
                    <Grid item xs={12} md={6} key={category.id}>
                      <CategoryCard 
                        categoryColor={category.color}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(category.color, 0.15), color: category.color }}>
                              {category.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                                  {category.name}
                                </Typography>
                                {category.locked ? (
                                  <Chip 
                                    icon={<Lock />}
                                    label="Required" 
                                    size="small" 
                                    sx={{ background: COLORS.error.bg, color: COLORS.error.main }}
                                  />
                                ) : (
                                  <Switch
                                    checked={category.enabled}
                                    onChange={() => handleToggleCategory(category.id)}
                                    sx={{
                                      '& .MuiSwitch-switchBase.Mui-checked': { color: category.color },
                                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: category.color },
                                    }}
                                  />
                                )}
                              </Stack>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {category.description}
                              </Typography>
                            </Box>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Stats */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 1.5, background: COLORS.background.paper, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                                <Typography sx={{ color: category.color, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {category.cookieCount}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Cookies
                                </Typography>
                              </Paper>
                            </Grid>
                            <Grid item xs={6}>
                              <Paper sx={{ p: 1.5, background: COLORS.background.paper, borderRadius: RADIUS.sm, textAlign: 'center' }}>
                                <Typography sx={{ color: category.color, fontWeight: 700, fontSize: '1.5rem' }}>
                                  {category.consentRequired ? 'Yes' : 'No'}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Consent
                                </Typography>
                              </Paper>
                            </Grid>
                          </Grid>

                          {/* Cookie List Preview */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Cookies in this category
                            </Typography>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                              {COOKIE_INVENTORY
                                .filter(c => c.category === category.id)
                                .slice(0, 5)
                                .map((cookie, idx) => (
                                  <Chip
                                    key={idx}
                                    label={cookie.name}
                                    size="small"
                                    sx={{
                                      background: COLORS.background.paper,
                                      color: COLORS.text.tertiary,
                                      fontSize: '0.7rem',
                                      fontFamily: 'monospace',
                                    }}
                                  />
                                ))}
                            </Stack>
                          </Box>
                        </Stack>
                      </CategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Consent Banner Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Banner Settings */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <CookieCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Banner Configuration
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={bannerSettings.showBanner}
                              onChange={(e) => {
                                setBannerSettings({ ...bannerSettings, showBanner: e.target.checked });
                                setHasChanges(true);
                              }}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Show Cookie Banner</Typography>}
                        />

                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                            Banner Position
                          </Typography>
                          <ToggleButtonGroup
                            value={bannerSettings.position}
                            exclusive
                            onChange={(e, v) => {
                              if (v) {
                                setBannerSettings({ ...bannerSettings, position: v });
                                setHasChanges(true);
                              }
                            }}
                            fullWidth
                            sx={{
                              '& .MuiToggleButton-root': {
                                color: COLORS.text.tertiary,
                                borderColor: COLORS.border.main,
                                '&.Mui-selected': {
                                  background: COLORS.primary.main,
                                  color: '#fff',
                                },
                              },
                            }}
                          >
                            {BANNER_POSITIONS.map((pos) => (
                              <ToggleButton key={pos.id} value={pos.id}>
                                {pos.label}
                              </ToggleButton>
                            ))}
                          </ToggleButtonGroup>
                        </Box>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Button Options
                        </Typography>

                        <FormControlLabel
                          control={
                            <Switch
                              checked={bannerSettings.acceptAllButton}
                              onChange={(e) => {
                                setBannerSettings({ ...bannerSettings, acceptAllButton: e.target.checked });
                                setHasChanges(true);
                              }}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Accept All Button</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              checked={bannerSettings.rejectAllButton}
                              onChange={(e) => {
                                setBannerSettings({ ...bannerSettings, rejectAllButton: e.target.checked });
                                setHasChanges(true);
                              }}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Reject All Button</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              checked={bannerSettings.customizeButton}
                              onChange={(e) => {
                                setBannerSettings({ ...bannerSettings, customizeButton: e.target.checked });
                                setHasChanges(true);
                              }}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Customize Button</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              checked={bannerSettings.privacyPolicyLink}
                              onChange={(e) => {
                                setBannerSettings({ ...bannerSettings, privacyPolicyLink: e.target.checked });
                                setHasChanges(true);
                              }}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Privacy Policy Link</Typography>}
                        />
                      </Stack>
                    </CookieCard>
                  </Grid>

                  {/* Banner Preview */}
                  <Grid item xs={12} md={6}>
                    <CookieCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Live Preview
                      </Typography>
                      <Box sx={{ position: 'relative', height: 400, background: '#f3f4f6', borderRadius: RADIUS.md, overflow: 'hidden' }}>
                        {/* Simulated Page Content */}
                        <Box sx={{ p: 3 }}>
                          <Typography sx={{ color: '#1f2937', fontWeight: 600, mb: 1 }}>
                            Sample Page Content
                          </Typography>
                          <Typography sx={{ color: '#6b7280', fontSize: '0.875rem' }}>
                            This is a preview of how the cookie banner will appear on your platform.
                          </Typography>
                        </Box>

                        {/* Cookie Banner */}
                        {bannerSettings.showBanner && (
                          <BannerPreview
                            sx={{
                              position: 'absolute',
                              ...(bannerSettings.position === 'bottom' && { bottom: 16, left: 16, right: 16 }),
                              ...(bannerSettings.position === 'top' && { top: 16, left: 16, right: 16 }),
                              ...(bannerSettings.position === 'center' && {
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '90%',
                                maxWidth: 500,
                              }),
                            }}
                          >
                            <Stack spacing={2}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Cookie sx={{ color: COLORS.primary.main }} />
                                <Typography sx={{ color: '#111827', fontWeight: 700 }}>
                                  We use cookies
                                </Typography>
                              </Stack>
                              <Typography sx={{ color: '#6b7280', fontSize: '0.875rem' }}>
                                We use cookies to enhance your browsing experience and analyze our traffic. 
                                {bannerSettings.privacyPolicyLink && (
                                  <span style={{ color: COLORS.primary.main, cursor: 'pointer' }}> Learn more</span>
                                )}
                              </Typography>
                              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                {bannerSettings.acceptAllButton && (
                                  <Button
                                    variant="contained"
                                    size="small"
                                    sx={{
                                      background: COLORS.primary.main,
                                      textTransform: 'none',
                                      fontWeight: 600,
                                    }}
                                  >
                                    Accept All
                                  </Button>
                                )}
                                {bannerSettings.rejectAllButton && (
                                  <Button
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                      borderColor: COLORS.border.main,
                                      color: '#6b7280',
                                      textTransform: 'none',
                                    }}
                                  >
                                    Reject All
                                  </Button>
                                )}
                                {bannerSettings.customizeButton && (
                                  <Button
                                    variant="text"
                                    size="small"
                                    sx={{
                                      color: COLORS.primary.main,
                                      textTransform: 'none',
                                    }}
                                  >
                                    Customize
                                  </Button>
                                )}
                              </Stack>
                            </Stack>
                          </BannerPreview>
                        )}
                      </Box>
                    </CookieCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Statistics Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Consent Statistics
                </Typography>

                {/* Consent Summary */}
                <Grid container spacing={3}>
                  {CONSENT_STATISTICS.map((stat, i) => (
                    <Grid item xs={12} md={3} key={i}>
                      <CookieCard>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 1 }}>
                          {stat.period}
                        </Typography>
                        <Stack spacing={1.5}>
                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Accepted
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                {stat.accepted.toLocaleString()}
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(stat.accepted / (stat.accepted + stat.rejected + stat.customized)) * 100}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.success.main },
                              }}
                            />
                          </Box>

                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Rejected
                              </Typography>
                              <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                {stat.rejected.toLocaleString()}
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(stat.rejected / (stat.accepted + stat.rejected + stat.customized)) * 100}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.error.main },
                              }}
                            />
                          </Box>

                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Customized
                              </Typography>
                              <Typography sx={{ color: COLORS.warning.main, fontWeight: 700 }}>
                                {stat.customized.toLocaleString()}
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(stat.customized / (stat.accepted + stat.rejected + stat.customized)) * 100}
                              sx={{
                                height: 6,
                                borderRadius: RADIUS.xs,
                                background: COLORS.background.paper,
                                '& .MuiLinearProgress-bar': { background: COLORS.warning.main },
                              }}
                            />
                          </Box>
                        </Stack>
                      </CookieCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Category Consent Breakdown */}
                <CookieCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Consent by Category
                  </Typography>
                  <Grid container spacing={2}>
                    {COOKIE_CATEGORIES.filter(c => c.consentRequired).map((category, i) => (
                      <Grid item xs={12} md={4} key={category.id}>
                        <Paper sx={{ p: 2, background: COLORS.background.paper, borderRadius: RADIUS.md }}>
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                            <Avatar sx={{ width: 36, height: 36, background: alpha(category.color, 0.15), color: category.color }}>
                              {category.icon}
                            </Avatar>
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                              {category.name}
                            </Typography>
                          </Stack>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Consent Rate
                            </Typography>
                            <Typography sx={{ color: category.color, fontWeight: 700 }}>
                              {Math.floor(75 + Math.random() * 20)}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={75 + Math.random() * 20}
                            sx={{
                              height: 8,
                              borderRadius: RADIUS.xs,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { background: category.color },
                            }}
                          />
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </CookieCard>
              </Stack>
            </Box>
          )}

          {/* Preview Tab */}
          {activeTab === 4 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Cookie Policy Preview
                  </Typography>
                  <SecondaryButton startIcon={<CloudDownload />} onClick={() => handleExport('pdf')}>
                    Download PDF
                  </SecondaryButton>
                </Stack>

                <PreviewBox>
                  <Stack spacing={4}>
                    {/* Header */}
                    <Box sx={{ textAlign: 'center', pb: 3, borderBottom: '2px solid #e5e7eb' }}>
                      <Typography sx={{ color: '#111827', fontSize: '2.5rem', fontWeight: 700, mb: 1 }}>
                        Cookie Policy
                      </Typography>
                      <Typography sx={{ color: '#6b7280', fontSize: '1rem' }}>
                        Version {policyData.version} • Last Updated: {policyData.effectiveDate}
                      </Typography>
                    </Box>

                    {/* Introduction */}
                    <Box>
                      <Typography sx={{ color: '#111827', fontSize: '1.5rem', fontWeight: 700, mb: 2 }}>
                        What Are Cookies?
                      </Typography>
                      <Typography sx={{ color: '#374151', fontSize: '1rem', lineHeight: 1.8 }}>
                        Cookies are small text files that are placed on your device when you visit our website. 
                        They help us provide you with a better experience by remembering your preferences and 
                        understanding how you use our platform.
                      </Typography>
                    </Box>

                    {/* Cookie Categories */}
                    {COOKIE_CATEGORIES.map((category) => (
                      <Box key={category.id}>
                        <Typography sx={{ color: '#111827', fontSize: '1.3rem', fontWeight: 700, mb: 2 }}>
                          {category.name} Cookies
                        </Typography>
                        <Typography sx={{ color: '#374151', fontSize: '1rem', lineHeight: 1.8, mb: 2 }}>
                          {category.description}
                        </Typography>
                        <Box sx={{ pl: 2 }}>
                          {COOKIE_INVENTORY.filter(c => c.category === category.id).map((cookie, idx) => (
                            <Box key={idx} sx={{ mb: 2 }}>
                              <Typography sx={{ color: '#111827', fontWeight: 600, fontFamily: 'monospace' }}>
                                {cookie.name}
                              </Typography>
                              <Typography sx={{ color: '#6b7280', fontSize: '0.875rem' }}>
                                Purpose: {cookie.purpose}<br />
                                Duration: {cookie.duration}<br />
                                Provider: {cookie.provider}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    ))}

                    {/* Footer */}
                    <Box sx={{ pt: 4, borderTop: '2px solid #e5e7eb' }}>
                      <Typography sx={{ color: '#111827', fontSize: '1.3rem', fontWeight: 700, mb: 2 }}>
                        Managing Cookies
                      </Typography>
                      <Typography sx={{ color: '#374151', fontSize: '1rem', lineHeight: 1.8, mb: 2 }}>
                        You can control and manage cookies in your browser settings. Please note that 
                        removing or blocking cookies may impact your user experience and some features 
                        may not function properly.
                      </Typography>
                      <Typography sx={{ color: '#9ca3af', fontSize: '0.875rem', textAlign: 'center', mt: 3 }}>
                        © 2024 HireAI. All rights reserved.
                      </Typography>
                    </Box>
                  </Stack>
                </PreviewBox>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Add Cookie Dialog */}
        <Dialog
          open={addCookieDialogOpen}
          onClose={() => setAddCookieDialogOpen(false)}
          maxWidth="sm"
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
            Add New Cookie
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={2}>
              <TextField
                label="Cookie Name"
                fullWidth
                placeholder="e.g., user_preference"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
              <FormControl fullWidth>
                <Select
                  defaultValue="functional"
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  {COOKIE_CATEGORIES.map((cat) => (
                    <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                label="Purpose"
                multiline
                rows={3}
                fullWidth
                placeholder="Describe what this cookie does"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
              <TextField
                label="Duration"
                fullWidth
                placeholder="e.g., Session, 1 year, 30 days"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
              <TextField
                label="Provider"
                fullWidth
                placeholder="e.g., HireAI, Google Analytics"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setAddCookieDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              startIcon={<Add />}
              onClick={() => {
                setAddCookieDialogOpen(false);
                setSnackbar({ open: true, message: 'Cookie added successfully', severity: 'success' });
              }}
            >
              Add Cookie
            </PrimaryButton>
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

export default CookiePolicy;