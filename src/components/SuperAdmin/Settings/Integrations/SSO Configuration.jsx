/**
 * ============================================================
 * 🔐 SSO CONFIGURATION - SUPER ADMIN INTEGRATIONS
 * ============================================================
 * Comprehensive SSO management system with:
 * - Multi-provider SSO support
 * - SAML 2.0 configuration
 * - OAuth 2.0 / OpenID Connect
 * - Domain mapping and verification
 * - User provisioning (SCIM)
 * - Attribute mapping
 * - Role assignment rules
 * - Connection testing
 * - Activity monitoring
 * - Session management
 * - Security policies
 * - Analytics dashboard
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
  InputAdornment, LinearProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Security, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Key, Lock, Cloud, Api, Code, VpnKey, Https, Storage, VerifiedUser,
  Domain, People, AccountCircle, Badge, Person, Group,
  Business, VpnLock, Shield, AdminPanelSettings, Login,
  Logout, PersonAdd, ContentCopy, Link as LinkIcon,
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

const SSOCard = styled(Paper)(({ status }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${status === 'active' ? COLORS.success.main : status === 'pending' ? COLORS.warning.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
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

const CategoryCard = styled(Paper)({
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

// Mock SSO Data
const SSO_PROVIDERS = [
  {
    id: 'google',
    name: 'Google Workspace',
    logo: '🔵',
    type: 'OAuth 2.0',
    status: 'active',
    protocol: 'OAuth 2.0 / OIDC',
    domains: ['company.com', 'enterprise.com'],
    users: 1234,
    lastSync: '2024-12-28 14:30',
    loginUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    clientId: 'client-id-...xyz123',
    provisioning: true,
    autoCreateUsers: true,
    attributeMapping: { email: 'email', name: 'name', role: 'custom:role' },
    successfulLogins: 45678,
    failedLogins: 23,
  },
  {
    id: 'microsoft',
    name: 'Microsoft Azure AD',
    logo: '🟦',
    type: 'SAML 2.0',
    status: 'active',
    protocol: 'SAML 2.0',
    domains: ['company.com'],
    users: 856,
    lastSync: '2024-12-28 14:25',
    loginUrl: 'https://login.microsoftonline.com/.../saml2',
    entityId: 'https://sts.windows.net/.../saml2',
    provisioning: true,
    autoCreateUsers: true,
    attributeMapping: { email: 'emailAddress', name: 'displayName', role: 'jobTitle' },
    successfulLogins: 32456,
    failedLogins: 18,
  },
  {
    id: 'okta',
    name: 'Okta',
    logo: '🟨',
    type: 'SAML 2.0',
    status: 'active',
    protocol: 'SAML 2.0',
    domains: ['enterprise.com'],
    users: 567,
    lastSync: '2024-12-28 14:20',
    loginUrl: 'https://company.okta.com/app/.../sso/saml',
    entityId: 'http://www.okta.com/...',
    provisioning: true,
    autoCreateUsers: false,
    attributeMapping: { email: 'email', name: 'fullName', role: 'department' },
    successfulLogins: 23456,
    failedLogins: 12,
  },
  {
    id: 'auth0',
    name: 'Auth0',
    logo: '🟧',
    type: 'OAuth 2.0',
    status: 'pending',
    protocol: 'OAuth 2.0 / OIDC',
    domains: ['startup.com'],
    users: 234,
    lastSync: '2024-12-20 10:15',
    loginUrl: 'https://company.auth0.com/authorize',
    clientId: 'client-id-...abc456',
    provisioning: false,
    autoCreateUsers: true,
    attributeMapping: { email: 'email', name: 'nickname', role: 'app_metadata.role' },
    successfulLogins: 8234,
    failedLogins: 45,
  },
];

const DOMAIN_MAPPINGS = [
  { domain: 'company.com', provider: 'Google Workspace', verified: true, users: 1234, added: '2024-01-15' },
  { domain: 'enterprise.com', provider: 'Google Workspace', verified: true, users: 567, added: '2024-02-20' },
  { domain: 'startup.com', provider: 'Auth0', verified: false, users: 234, added: '2024-11-10' },
];

const SSO_LOGS = [
  {
    timestamp: '2024-12-28 14:30:15',
    user: 'john.doe@company.com',
    provider: 'Google Workspace',
    action: 'login',
    status: 'success',
    ip: '192.168.1.100',
    location: 'San Francisco, CA',
  },
  {
    timestamp: '2024-12-28 14:25:30',
    user: 'jane.smith@company.com',
    provider: 'Microsoft Azure AD',
    action: 'login',
    status: 'success',
    ip: '192.168.1.105',
    location: 'New York, NY',
  },
  {
    timestamp: '2024-12-28 14:20:45',
    user: 'bob.wilson@enterprise.com',
    provider: 'Okta',
    action: 'login',
    status: 'success',
    ip: '192.168.1.110',
    location: 'Chicago, IL',
  },
  {
    timestamp: '2024-12-28 14:15:20',
    user: 'alice.brown@startup.com',
    provider: 'Auth0',
    action: 'login',
    status: 'failed',
    ip: '192.168.1.115',
    location: 'Austin, TX',
  },
  {
    timestamp: '2024-12-28 14:10:05',
    user: 'charlie.davis@company.com',
    provider: 'Google Workspace',
    action: 'provision',
    status: 'success',
    ip: '192.168.1.120',
    location: 'Seattle, WA',
  },
];

const OVERALL_METRICS = {
  totalProviders: 4,
  activeProviders: 3,
  totalUsers: 2891,
  todayLogins: 1567,
  successRate: 99.7,
  avgLoginTime: 1.2,
};

const ATTRIBUTE_MAPPINGS = [
  { source: 'email', target: 'email', required: true, example: 'john.doe@company.com' },
  { source: 'name', target: 'full_name', required: true, example: 'John Doe' },
  { source: 'given_name', target: 'first_name', required: false, example: 'John' },
  { source: 'family_name', target: 'last_name', required: false, example: 'Doe' },
  { source: 'role', target: 'user_role', required: false, example: 'Admin' },
  { source: 'department', target: 'department', required: false, example: 'Engineering' },
];

// Main Component
const SSOConfiguration = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [addProviderDialogOpen, setAddProviderDialogOpen] = useState(false);
  const [domainDialogOpen, setDomainDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'SSO configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleConfigureProvider = (provider) => {
    setSelectedProvider(provider);
    setConfigDialogOpen(true);
  };

  const handleTestConnection = (provider) => {
    setSnackbar({ open: true, message: `Testing connection to ${provider.name}...`, severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: `${provider.name} connection successful`, severity: 'success' });
    }, 1500);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting SSO logs...', severity: 'info' });
  };

  const handleVerifyDomain = (domain) => {
    setSnackbar({ open: true, message: `Verifying domain ${domain}...`, severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Domain verified successfully', severity: 'success' });
    }, 2000);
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
                  <Security sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    SSO Configuration
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage Single Sign-On providers and authentication
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />}>
                  Sync All
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Overall Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Active Providers
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.activeProviders}/{OVERALL_METRICS.totalProviders}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  SSO Users
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalUsers.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Today's Logins
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.todayLogins.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Success Rate
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.successRate}%
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Login Time
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgLoginTime}s
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Domains
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {DOMAIN_MAPPINGS.length}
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
            <Tab label="Providers" />
            <Tab label="Domain Mapping" />
            <Tab label="User Provisioning" />
            <Tab label="Activity Logs" />
          </Tabs>

          {/* Providers Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    SSO Providers
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <PrimaryButton startIcon={<Add />} onClick={() => setAddProviderDialogOpen(true)}>
                      Add Provider
                    </PrimaryButton>
                  </Stack>
                </Stack>

                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Secure Authentication</AlertTitle>
                  All SSO connections use industry-standard protocols with encryption.
                </Alert>

                <Grid container spacing={3}>
                  {SSO_PROVIDERS.map((provider, i) => (
                    <Grid item xs={12} md={6} key={provider.id}>
                      <SSOCard 
                        status={provider.status}
                        onClick={() => handleConfigureProvider(provider)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg, fontSize: '2rem' }}>
                              {provider.logo}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                                {provider.name}
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {provider.protocol}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                icon={provider.status === 'active' ? <CheckCircle /> : <Warning />}
                                label={provider.status}
                                sx={{
                                  background: provider.status === 'active' ? COLORS.success.bg : COLORS.warning.bg,
                                  color: provider.status === 'active' ? COLORS.success.main : COLORS.warning.main,
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                              <Chip
                                label={provider.type}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                              />
                            </Stack>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Domains */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              MAPPED DOMAINS ({provider.domains.length})
                            </Typography>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                              {provider.domains.map((domain, idx) => (
                                <Chip
                                  key={idx}
                                  icon={<Domain />}
                                  label={domain}
                                  size="small"
                                  sx={{ 
                                    background: COLORS.secondary.bg, 
                                    color: COLORS.secondary.main,
                                    fontFamily: 'monospace',
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Users
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <People sx={{ color: COLORS.primary.main, fontSize: 18 }} />
                                  <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                    {provider.users.toLocaleString()}
                                  </Typography>
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Success Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {((provider.successfulLogins / (provider.successfulLogins + provider.failedLogins)) * 100).toFixed(1)}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Successful Logins
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {provider.successfulLogins.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Failed Logins
                                </Typography>
                                <Typography sx={{ color: COLORS.error.main, fontWeight: 700 }}>
                                  {provider.failedLogins}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Features */}
                          <Grid container spacing={1}>
                            <Grid item xs={6}>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                {provider.provisioning ? (
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                ) : (
                                  <Cancel sx={{ color: COLORS.text.tertiary, fontSize: 16 }} />
                                )}
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  Provisioning
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                {provider.autoCreateUsers ? (
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                ) : (
                                  <Cancel sx={{ color: COLORS.text.tertiary, fontSize: 16 }} />
                                )}
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  Auto-create Users
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Settings />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleConfigureProvider(provider);
                              }}
                              sx={{
                                color: COLORS.primary.main,
                                borderColor: COLORS.primary.main,
                                '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                              }}
                            >
                              Configure
                            </Button>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<Refresh />}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleTestConnection(provider);
                              }}
                              sx={{
                                color: COLORS.success.main,
                                borderColor: COLORS.success.main,
                                '&:hover': { borderColor: COLORS.success.main, background: COLORS.success.bg },
                              }}
                            >
                              Test
                            </Button>
                          </Stack>
                        </Stack>
                      </SSOCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Domain Mapping Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Domain Mappings
                  </Typography>
                  <PrimaryButton startIcon={<Add />} onClick={() => setDomainDialogOpen(true)}>
                    Add Domain
                  </PrimaryButton>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Domain Verification Required</AlertTitle>
                  Verify domain ownership by adding a TXT record to your DNS settings.
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Domain</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>SSO Provider</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Users</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date Added</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {DOMAIN_MAPPINGS.map((mapping, i) => (
                        <TableRow 
                          key={i}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Domain sx={{ color: COLORS.primary.main }} />
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontFamily: 'monospace' }}>
                                {mapping.domain}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={mapping.provider}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={mapping.verified ? <CheckCircle /> : <Warning />}
                              label={mapping.verified ? 'Verified' : 'Pending'}
                              size="small"
                              sx={{
                                background: mapping.verified ? COLORS.success.bg : COLORS.warning.bg,
                                color: mapping.verified ? COLORS.success.main : COLORS.warning.main,
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {mapping.users.toLocaleString()}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {mapping.added}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              {!mapping.verified && (
                                <Tooltip title="Verify Domain">
                                  <IconButton 
                                    size="small" 
                                    sx={{ color: COLORS.success.main }}
                                    onClick={() => handleVerifyDomain(mapping.domain)}
                                  >
                                    <CheckCircle sx={{ fontSize: 18 }} />
                                  </IconButton>
                                </Tooltip>
                              )}
                              <Tooltip title="Edit">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                  <Delete sx={{ fontSize: 18 }} />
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

          {/* User Provisioning Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  User Provisioning Settings
                </Typography>

                <Grid container spacing={3}>
                  {/* Provisioning Settings */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Provisioning Options
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Auto-create users on first login</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Update user profile on login</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked={false}
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Enable SCIM provisioning</Typography>}
                        />

                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Default User Role</InputLabel>
                          <Select
                            defaultValue="user"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="user">User</MenuItem>
                            <MenuItem value="admin">Admin</MenuItem>
                            <MenuItem value="manager">Manager</MenuItem>
                          </Select>
                        </FormControl>
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Deprovisioning */}
                  <Grid item xs={12} md={6}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Deprovisioning
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Suspend users removed from IdP</Typography>}
                        />

                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked={false}
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Auto-delete suspended users</Typography>}
                        />

                        <TextField
                          label="Deletion Grace Period"
                          type="number"
                          defaultValue={30}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">days</InputAdornment>,
                          }}
                          onChange={() => setHasChanges(true)}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Attribute Mapping */}
                  <Grid item xs={12}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Attribute Mapping
                      </Typography>
                      <TableContainer>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ background: COLORS.background.paper }}>
                              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Source Attribute</TableCell>
                              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Target Field</TableCell>
                              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Required</TableCell>
                              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Example</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {ATTRIBUTE_MAPPINGS.map((mapping, i) => (
                              <TableRow key={i}>
                                <TableCell sx={{ color: '#fff', fontFamily: 'monospace' }}>
                                  {mapping.source}
                                </TableCell>
                                <TableCell sx={{ color: COLORS.primary.main, fontFamily: 'monospace' }}>
                                  {mapping.target}
                                </TableCell>
                                <TableCell>
                                  {mapping.required ? (
                                    <Chip label="Required" size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                                  ) : (
                                    <Chip label="Optional" size="small" sx={{ background: COLORS.info.bg, color: COLORS.info.main }} />
                                  )}
                                </TableCell>
                                <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {mapping.example}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Activity Logs Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    SSO Activity Logs
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Logs
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Timestamp</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>User</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Provider</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>IP Address</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Location</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {SSO_LOGS.map((log, i) => (
                        <TableRow 
                          key={i}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {log.timestamp}
                          </TableCell>
                          <TableCell sx={{ color: '#fff' }}>
                            {log.user}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={log.provider}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={log.action === 'login' ? <Login /> : <PersonAdd />}
                              label={log.action}
                              size="small"
                              sx={{ 
                                background: COLORS.secondary.bg, 
                                color: COLORS.secondary.main,
                                textTransform: 'capitalize',
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={log.status === 'success' ? <CheckCircle /> : <ErrorIcon />}
                              label={log.status}
                              size="small"
                              sx={{
                                background: log.status === 'success' ? COLORS.success.bg : COLORS.error.bg,
                                color: log.status === 'success' ? COLORS.success.main : COLORS.error.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary, fontFamily: 'monospace' }}>
                            {log.ip}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {log.location}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Configure Provider Dialog */}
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
          {selectedProvider && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Configure: {selectedProvider.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {selectedProvider.type === 'OAuth 2.0' ? (
                    <>
                      <TextField
                        label="Client ID"
                        defaultValue={selectedProvider.clientId}
                        fullWidth
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />

                      <TextField
                        label="Client Secret"
                        type="password"
                        defaultValue="••••••••••••••••"
                        fullWidth
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />

                      <TextField
                        label="Authorization URL"
                        defaultValue={selectedProvider.loginUrl}
                        fullWidth
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <TextField
                        label="Entity ID"
                        defaultValue={selectedProvider.entityId}
                        fullWidth
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />

                      <TextField
                        label="SSO URL"
                        defaultValue={selectedProvider.loginUrl}
                        fullWidth
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </>
                  )}

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedProvider.status === 'active'}
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable this provider</Typography>}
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
                    setSnackbar({ open: true, message: 'Provider configuration updated', severity: 'success' });
                  }}
                >
                  Save Configuration
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Add Provider Dialog */}
        <Dialog
          open={addProviderDialogOpen}
          onClose={() => setAddProviderDialogOpen(false)}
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
            Add SSO Provider
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Provider Type</InputLabel>
                <Select
                  defaultValue=""
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  <MenuItem value="google">Google Workspace</MenuItem>
                  <MenuItem value="microsoft">Microsoft Azure AD</MenuItem>
                  <MenuItem value="okta">Okta</MenuItem>
                  <MenuItem value="auth0">Auth0</MenuItem>
                  <MenuItem value="onelogin">OneLogin</MenuItem>
                  <MenuItem value="custom">Custom SAML 2.0</MenuItem>
                </Select>
              </FormControl>

              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Setup Instructions</AlertTitle>
                You'll need configuration details from your identity provider to complete setup.
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setAddProviderDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              startIcon={<Add />}
              onClick={() => {
                setAddProviderDialogOpen(false);
                setSnackbar({ open: true, message: 'Provider added successfully', severity: 'success' });
              }}
            >
              Continue
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* Add Domain Dialog */}
        <Dialog
          open={domainDialogOpen}
          onClose={() => setDomainDialogOpen(false)}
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
            Add Domain
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Domain Name"
                placeholder="example.com"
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
                <InputLabel sx={{ color: COLORS.text.tertiary }}>SSO Provider</InputLabel>
                <Select
                  defaultValue=""
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  {SSO_PROVIDERS.map((provider) => (
                    <MenuItem key={provider.id} value={provider.id}>
                      {provider.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                <AlertTitle>Verification Required</AlertTitle>
                Add the following TXT record to your DNS:
                <Typography sx={{ fontFamily: 'monospace', mt: 1, color: COLORS.warning.main }}>
                  verification-code-xyz123
                </Typography>
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setDomainDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              startIcon={<Add />}
              onClick={() => {
                setDomainDialogOpen(false);
                setSnackbar({ open: true, message: 'Domain added. Verification pending.', severity: 'info' });
              }}
            >
              Add Domain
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

export default SSOConfiguration;