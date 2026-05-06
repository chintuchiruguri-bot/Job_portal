/**
 * ============================================================
 * 📅 CALENDAR INTEGRATIONS - SUPER ADMIN INTEGRATIONS
 * ============================================================
 * Comprehensive calendar management system with:
 * - Multi-provider calendar support
 * - Google Calendar integration
 * - Microsoft Outlook integration
 * - Apple Calendar support
 * - Sync configuration
 * - Meeting scheduling
 * - Availability management
 * - Event creation and management
 * - Timezone handling
 * - Conflict detection
 * - Automated reminders
 * - Analytics and reporting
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
  CalendarToday, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, TrendingDown,
  CloudDownload, Speed, Assessment, Warning, CheckCircle,
  Error as ErrorIcon, Info, BarChart, ShowChart, PieChart,
  Key, Lock, Cloud, Api, Code, Security, Timer,
  Public, VpnKey, Https, Storage, VerifiedUser,
  Event, Schedule, AccessTime, Today, DateRange,
  Notifications, Sync, SyncProblem, Room, VideoCall,
  People, PersonAdd, ContentCopy, Link as LinkIcon,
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

const CalendarCard = styled(Paper)(({ status }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.xl,
  padding: '24px',
  border: `2px solid ${status === 'synced' ? COLORS.success.main : status === 'syncing' ? COLORS.warning.main : COLORS.border.main}`,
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

// Mock Calendar Data
const CALENDAR_PROVIDERS = [
  {
    id: 'google',
    name: 'Google Calendar',
    logo: '📅',
    type: 'OAuth 2.0',
    status: 'synced',
    connected: true,
    email: 'admin@company.com',
    calendars: 5,
    events: 1234,
    lastSync: '2024-12-28 14:30',
    syncInterval: '5 minutes',
    conflictsDetected: 3,
    upcomingEvents: 45,
    permissions: ['read', 'write', 'delete'],
    twoWaySync: true,
    autoSchedule: true,
  },
  {
    id: 'microsoft',
    name: 'Microsoft Outlook',
    logo: '📧',
    type: 'OAuth 2.0',
    status: 'synced',
    connected: true,
    email: 'admin@company.com',
    calendars: 3,
    events: 856,
    lastSync: '2024-12-28 14:25',
    syncInterval: '10 minutes',
    conflictsDetected: 1,
    upcomingEvents: 32,
    permissions: ['read', 'write'],
    twoWaySync: true,
    autoSchedule: true,
  },
  {
    id: 'apple',
    name: 'Apple Calendar',
    logo: '🍎',
    type: 'CalDAV',
    status: 'syncing',
    connected: true,
    email: 'admin@icloud.com',
    calendars: 2,
    events: 567,
    lastSync: '2024-12-28 14:20',
    syncInterval: '15 minutes',
    conflictsDetected: 0,
    upcomingEvents: 18,
    permissions: ['read', 'write'],
    twoWaySync: false,
    autoSchedule: false,
  },
  {
    id: 'office365',
    name: 'Office 365',
    logo: '📆',
    type: 'OAuth 2.0',
    status: 'error',
    connected: false,
    email: 'team@company.com',
    calendars: 0,
    events: 0,
    lastSync: '2024-12-20 10:15',
    syncInterval: '5 minutes',
    conflictsDetected: 0,
    upcomingEvents: 0,
    permissions: [],
    twoWaySync: false,
    autoSchedule: false,
  },
];

const UPCOMING_EVENTS = [
  {
    id: 'evt-1',
    title: 'Technical Interview - John Doe',
    calendar: 'Google Calendar',
    start: '2024-12-28 15:00',
    end: '2024-12-28 16:00',
    location: 'Virtual',
    attendees: 3,
    status: 'confirmed',
    type: 'interview',
  },
  {
    id: 'evt-2',
    title: 'Team Standup',
    calendar: 'Microsoft Outlook',
    start: '2024-12-29 09:00',
    end: '2024-12-29 09:30',
    location: 'Conference Room A',
    attendees: 8,
    status: 'confirmed',
    type: 'meeting',
  },
  {
    id: 'evt-3',
    title: 'Client Presentation',
    calendar: 'Google Calendar',
    start: '2024-12-29 14:00',
    end: '2024-12-29 15:30',
    location: 'Virtual',
    attendees: 12,
    status: 'tentative',
    type: 'meeting',
  },
  {
    id: 'evt-4',
    title: 'Behavioral Interview - Jane Smith',
    calendar: 'Apple Calendar',
    start: '2024-12-30 10:00',
    end: '2024-12-30 11:00',
    location: 'Virtual',
    attendees: 2,
    status: 'confirmed',
    type: 'interview',
  },
  {
    id: 'evt-5',
    title: 'Project Review',
    calendar: 'Microsoft Outlook',
    start: '2024-12-30 16:00',
    end: '2024-12-30 17:00',
    location: 'Conference Room B',
    attendees: 6,
    status: 'confirmed',
    type: 'meeting',
  },
];

const SYNC_LOGS = [
  {
    timestamp: '2024-12-28 14:30:15',
    provider: 'Google Calendar',
    action: 'Full Sync',
    status: 'success',
    events: 12,
    conflicts: 0,
    duration: '2.3s',
  },
  {
    timestamp: '2024-12-28 14:25:30',
    provider: 'Microsoft Outlook',
    action: 'Incremental Sync',
    status: 'success',
    events: 5,
    conflicts: 1,
    duration: '1.8s',
  },
  {
    timestamp: '2024-12-28 14:20:45',
    provider: 'Apple Calendar',
    action: 'Full Sync',
    status: 'warning',
    events: 8,
    conflicts: 0,
    duration: '3.1s',
  },
  {
    timestamp: '2024-12-28 14:15:20',
    provider: 'Office 365',
    action: 'Connection Test',
    status: 'failed',
    events: 0,
    conflicts: 0,
    duration: '5.0s',
  },
  {
    timestamp: '2024-12-28 14:10:05',
    provider: 'Google Calendar',
    action: 'Event Created',
    status: 'success',
    events: 1,
    conflicts: 0,
    duration: '0.5s',
  },
];

const OVERALL_METRICS = {
  totalProviders: 4,
  connectedProviders: 3,
  totalEvents: 2657,
  upcomingEvents: 95,
  conflictsDetected: 4,
  avgSyncTime: 2.1,
};

const AVAILABILITY_SETTINGS = [
  { day: 'Monday', enabled: true, start: '09:00', end: '17:00', breaks: [{ start: '12:00', end: '13:00' }] },
  { day: 'Tuesday', enabled: true, start: '09:00', end: '17:00', breaks: [{ start: '12:00', end: '13:00' }] },
  { day: 'Wednesday', enabled: true, start: '09:00', end: '17:00', breaks: [{ start: '12:00', end: '13:00' }] },
  { day: 'Thursday', enabled: true, start: '09:00', end: '17:00', breaks: [{ start: '12:00', end: '13:00' }] },
  { day: 'Friday', enabled: true, start: '09:00', end: '17:00', breaks: [{ start: '12:00', end: '13:00' }] },
  { day: 'Saturday', enabled: false, start: '09:00', end: '17:00', breaks: [] },
  { day: 'Sunday', enabled: false, start: '09:00', end: '17:00', breaks: [] },
];

// Main Component
const CalendarIntegrations = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [configDialogOpen, setConfigDialogOpen] = useState(false);
  const [connectDialogOpen, setConnectDialogOpen] = useState(false);
  const [eventDialogOpen, setEventDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Calendar settings saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleConfigureProvider = (provider) => {
    setSelectedProvider(provider);
    setConfigDialogOpen(true);
  };

  const handleSync = (provider) => {
    setSnackbar({ open: true, message: `Syncing ${provider.name}...`, severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: `${provider.name} synced successfully`, severity: 'success' });
    }, 1500);
  };

  const handleDisconnect = (provider) => {
    setSnackbar({ open: true, message: `${provider.name} disconnected`, severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting calendar data...', severity: 'info' });
  };

  const handleSyncAll = () => {
    setSnackbar({ open: true, message: 'Syncing all calendars...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'All calendars synced successfully', severity: 'success' });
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
                  <CalendarToday sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Calendar Integrations
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage calendar connections and scheduling
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Sync />} onClick={handleSyncAll}>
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
                  Connected
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.connectedProviders}/{OVERALL_METRICS.totalProviders}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Events
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalEvents.toLocaleString()}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Upcoming
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.upcomingEvents}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Conflicts
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.conflictsDetected}
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Sync Time
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.avgSyncTime}s
                </Typography>
              </Stack>
            </MetricCard>
          </Grid>

          <Grid item xs={6} md={2}>
            <MetricCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Providers
                </Typography>
                <Typography sx={{ color: COLORS.secondary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {OVERALL_METRICS.totalProviders}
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
            <Tab label="Upcoming Events" />
            <Tab label="Availability" />
            <Tab label="Sync Logs" />
          </Tabs>

          {/* Providers Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Calendar Providers
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <PrimaryButton startIcon={<Add />} onClick={() => setConnectDialogOpen(true)}>
                      Connect Calendar
                    </PrimaryButton>
                  </Stack>
                </Stack>

                <Alert severity={OVERALL_METRICS.conflictsDetected > 0 ? 'warning' : 'success'} sx={{ background: alpha(OVERALL_METRICS.conflictsDetected > 0 ? COLORS.warning.main : COLORS.success.main, 0.1) }}>
                  <AlertTitle>{OVERALL_METRICS.conflictsDetected > 0 ? 'Schedule Conflicts Detected' : 'All Calendars in Sync'}</AlertTitle>
                  {OVERALL_METRICS.conflictsDetected > 0 ? 
                    `${OVERALL_METRICS.conflictsDetected} scheduling conflicts found. Review and resolve conflicts.` :
                    'All calendar integrations are functioning normally with no conflicts.'
                  }
                </Alert>

                <Grid container spacing={3}>
                  {CALENDAR_PROVIDERS.map((provider, i) => (
                    <Grid item xs={12} md={6} key={provider.id}>
                      <CalendarCard 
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
                                {provider.email}
                              </Typography>
                            </Box>
                            <Stack spacing={1} alignItems="flex-end">
                              <Chip
                                icon={
                                  provider.status === 'synced' ? <CheckCircle /> : 
                                  provider.status === 'syncing' ? <Sync /> : 
                                  <SyncProblem />
                                }
                                label={provider.status}
                                sx={{
                                  background: provider.status === 'synced' ? COLORS.success.bg : 
                                             provider.status === 'syncing' ? COLORS.warning.bg : COLORS.error.bg,
                                  color: provider.status === 'synced' ? COLORS.success.main : 
                                         provider.status === 'syncing' ? COLORS.warning.main : COLORS.error.main,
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

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Calendars
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Event sx={{ color: COLORS.primary.main, fontSize: 18 }} />
                                  <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                    {provider.calendars}
                                  </Typography>
                                </Stack>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Total Events
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700 }}>
                                  {provider.events.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Upcoming
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                                  {provider.upcomingEvents}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Conflicts
                                </Typography>
                                <Typography sx={{ color: provider.conflictsDetected > 0 ? COLORS.error.main : COLORS.success.main, fontWeight: 700 }}>
                                  {provider.conflictsDetected}
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Sync Info */}
                          <Box>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Last Sync
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Interval: {provider.syncInterval}
                              </Typography>
                            </Stack>
                            <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                              {provider.lastSync}
                            </Typography>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Features */}
                          <Grid container spacing={1}>
                            <Grid item xs={6}>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                {provider.twoWaySync ? (
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                ) : (
                                  <Cancel sx={{ color: COLORS.text.tertiary, fontSize: 16 }} />
                                )}
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  Two-way Sync
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={6}>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                {provider.autoSchedule ? (
                                  <CheckCircle sx={{ color: COLORS.success.main, fontSize: 16 }} />
                                ) : (
                                  <Cancel sx={{ color: COLORS.text.tertiary, fontSize: 16 }} />
                                )}
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  Auto-schedule
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          {/* Permissions */}
                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Permissions
                            </Typography>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                              {provider.permissions.map((perm, idx) => (
                                <Chip
                                  key={idx}
                                  label={perm}
                                  size="small"
                                  sx={{ 
                                    background: COLORS.secondary.bg, 
                                    color: COLORS.secondary.main,
                                    textTransform: 'capitalize',
                                    fontSize: '0.75rem',
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>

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
                            {provider.connected ? (
                              <>
                                <Button
                                  fullWidth
                                  variant="outlined"
                                  startIcon={<Sync />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleSync(provider);
                                  }}
                                  sx={{
                                    color: COLORS.success.main,
                                    borderColor: COLORS.success.main,
                                    '&:hover': { borderColor: COLORS.success.main, background: COLORS.success.bg },
                                  }}
                                >
                                  Sync
                                </Button>
                              </>
                            ) : (
                              <Button
                                fullWidth
                                variant="outlined"
                                startIcon={<LinkIcon />}
                                sx={{
                                  color: COLORS.warning.main,
                                  borderColor: COLORS.warning.main,
                                  '&:hover': { borderColor: COLORS.warning.main, background: COLORS.warning.bg },
                                }}
                              >
                                Connect
                              </Button>
                            )}
                          </Stack>
                        </Stack>
                      </CalendarCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Upcoming Events Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Upcoming Events
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <PrimaryButton startIcon={<Add />} onClick={() => setEventDialogOpen(true)}>
                      Create Event
                    </PrimaryButton>
                  </Stack>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Event</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Calendar</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Start Time</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Duration</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Location</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Attendees</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {UPCOMING_EVENTS.map((event, i) => (
                        <TableRow 
                          key={event.id}
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          }}
                        >
                          <TableCell>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {event.title}
                              </Typography>
                              <Chip
                                label={event.type}
                                size="small"
                                sx={{ 
                                  background: event.type === 'interview' ? COLORS.primary.bg : COLORS.info.bg,
                                  color: event.type === 'interview' ? COLORS.primary.main : COLORS.info.main,
                                  width: 'fit-content',
                                  textTransform: 'capitalize',
                                }}
                              />
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={event.calendar}
                              size="small"
                              sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {event.start}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {(() => {
                              const start = new Date(event.start);
                              const end = new Date(event.end);
                              const duration = (end - start) / (1000 * 60);
                              return `${duration} min`;
                            })()}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              {event.location === 'Virtual' ? (
                                <VideoCall sx={{ color: COLORS.info.main, fontSize: 16 }} />
                              ) : (
                                <Room sx={{ color: COLORS.warning.main, fontSize: 16 }} />
                              )}
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {event.location}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <People sx={{ color: COLORS.primary.main, fontSize: 16 }} />
                              <Typography sx={{ color: COLORS.text.tertiary }}>
                                {event.attendees}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={event.status}
                              size="small"
                              sx={{
                                background: event.status === 'confirmed' ? COLORS.success.bg : COLORS.warning.bg,
                                color: event.status === 'confirmed' ? COLORS.success.main : COLORS.warning.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="View">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Visibility sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Edit">
                                <IconButton size="small" sx={{ color: COLORS.info.main }}>
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Cancel">
                                <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                  <Cancel sx={{ fontSize: 18 }} />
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

          {/* Availability Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Working Hours & Availability
                </Typography>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Availability Settings</AlertTitle>
                  Configure your working hours to help with automatic scheduling and conflict detection.
                </Alert>

                <Grid container spacing={3}>
                  {/* Timezone Settings */}
                  <Grid item xs={12} md={4}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Timezone Settings
                      </Typography>
                      <Stack spacing={2}>
                        <FormControl fullWidth>
                          <InputLabel sx={{ color: COLORS.text.tertiary }}>Default Timezone</InputLabel>
                          <Select
                            defaultValue="America/Los_Angeles"
                            onChange={() => setHasChanges(true)}
                            sx={{
                              color: '#fff',
                              '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                              '& .MuiSvgIcon-root': { color: '#fff' },
                            }}
                          >
                            <MenuItem value="America/Los_Angeles">Pacific Time (PT)</MenuItem>
                            <MenuItem value="America/New_York">Eastern Time (ET)</MenuItem>
                            <MenuItem value="America/Chicago">Central Time (CT)</MenuItem>
                            <MenuItem value="America/Denver">Mountain Time (MT)</MenuItem>
                            <MenuItem value="Europe/London">GMT/UTC</MenuItem>
                          </Select>
                        </FormControl>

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
                          label={<Typography sx={{ color: '#fff' }}>Auto-detect timezone</Typography>}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Buffer Settings */}
                  <Grid item xs={12} md={4}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Scheduling Buffers
                      </Typography>
                      <Stack spacing={2}>
                        <TextField
                          label="Before Event"
                          type="number"
                          defaultValue={15}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">minutes</InputAdornment>,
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

                        <TextField
                          label="After Event"
                          type="number"
                          defaultValue={10}
                          fullWidth
                          InputProps={{
                            endAdornment: <InputAdornment position="end">minutes</InputAdornment>,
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

                  {/* Auto-scheduling */}
                  <Grid item xs={12} md={4}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Auto-scheduling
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
                          label={<Typography sx={{ color: '#fff' }}>Enable auto-scheduling</Typography>}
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
                          label={<Typography sx={{ color: '#fff' }}>Prevent double-booking</Typography>}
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
                          label={<Typography sx={{ color: '#fff' }}>Allow overbooking</Typography>}
                        />
                      </Stack>
                    </CategoryCard>
                  </Grid>

                  {/* Weekly Schedule */}
                  <Grid item xs={12}>
                    <CategoryCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Weekly Schedule
                      </Typography>
                      <Stack spacing={2}>
                        {AVAILABILITY_SETTINGS.map((day, i) => (
                          <Box key={i} sx={{ 
                            p: 2, 
                            background: COLORS.background.paper, 
                            borderRadius: RADIUS.md,
                            border: `1px solid ${COLORS.border.main}`,
                          }}>
                            <Grid container spacing={2} alignItems="center">
                              <Grid item xs={12} md={2}>
                                <FormControlLabel
                                  control={
                                    <Switch
                                      defaultChecked={day.enabled}
                                      onChange={() => setHasChanges(true)}
                                      sx={{
                                        '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                                      }}
                                    />
                                  }
                                  label={<Typography sx={{ color: '#fff', fontWeight: 600 }}>{day.day}</Typography>}
                                />
                              </Grid>
                              <Grid item xs={12} md={3}>
                                <TextField
                                  label="Start"
                                  type="time"
                                  defaultValue={day.start}
                                  fullWidth
                                  disabled={!day.enabled}
                                  onChange={() => setHasChanges(true)}
                                  sx={{
                                    '& .MuiOutlinedInput-root': {
                                      color: '#fff',
                                      '& fieldset': { borderColor: COLORS.border.main },
                                    },
                                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                                  }}
                                />
                              </Grid>
                              <Grid item xs={12} md={3}>
                                <TextField
                                  label="End"
                                  type="time"
                                  defaultValue={day.end}
                                  fullWidth
                                  disabled={!day.enabled}
                                  onChange={() => setHasChanges(true)}
                                  sx={{
                                    '& .MuiOutlinedInput-root': {
                                      color: '#fff',
                                      '& fieldset': { borderColor: COLORS.border.main },
                                    },
                                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                                  }}
                                />
                              </Grid>
                              <Grid item xs={12} md={4}>
                                {day.breaks.length > 0 && (
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <AccessTime sx={{ color: COLORS.warning.main, fontSize: 18 }} />
                                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                      Break: {day.breaks[0].start} - {day.breaks[0].end}
                                    </Typography>
                                  </Stack>
                                )}
                              </Grid>
                            </Grid>
                          </Box>
                        ))}
                      </Stack>
                    </CategoryCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Sync Logs Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Synchronization Logs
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
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Provider</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Events</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Conflicts</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Duration</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {SYNC_LOGS.map((log, i) => (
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
                          <TableCell>
                            <Chip
                              label={log.provider}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={<Sync />}
                              label={log.action}
                              size="small"
                              sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              icon={
                                log.status === 'success' ? <CheckCircle /> : 
                                log.status === 'warning' ? <Warning /> : 
                                <ErrorIcon />
                              }
                              label={log.status}
                              size="small"
                              sx={{
                                background: log.status === 'success' ? COLORS.success.bg : 
                                           log.status === 'warning' ? COLORS.warning.bg : COLORS.error.bg,
                                color: log.status === 'success' ? COLORS.success.main : 
                                       log.status === 'warning' ? COLORS.warning.main : COLORS.error.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {log.events}
                          </TableCell>
                          <TableCell sx={{ color: log.conflicts > 0 ? COLORS.error.main : COLORS.text.tertiary }}>
                            {log.conflicts}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {log.duration}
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
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Sync Interval</InputLabel>
                    <Select
                      defaultValue="5"
                      onChange={() => setHasChanges(true)}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="5">Every 5 minutes</MenuItem>
                      <MenuItem value="10">Every 10 minutes</MenuItem>
                      <MenuItem value="15">Every 15 minutes</MenuItem>
                      <MenuItem value="30">Every 30 minutes</MenuItem>
                      <MenuItem value="60">Every hour</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedProvider.twoWaySync}
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable two-way sync</Typography>}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedProvider.autoSchedule}
                        onChange={() => setHasChanges(true)}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Enable auto-scheduling</Typography>}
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
                    label={<Typography sx={{ color: '#fff' }}>Sync reminders and notifications</Typography>}
                  />

                  {selectedProvider.connected && (
                    <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                      <AlertTitle>Disconnect Calendar</AlertTitle>
                      Disconnecting will stop all synchronization and may affect scheduled events.
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        sx={{ mt: 1 }}
                        onClick={() => handleDisconnect(selectedProvider)}
                      >
                        Disconnect
                      </Button>
                    </Alert>
                  )}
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
                    setSnackbar({ open: true, message: 'Calendar settings updated', severity: 'success' });
                  }}
                >
                  Save Settings
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Connect Calendar Dialog */}
        <Dialog
          open={connectDialogOpen}
          onClose={() => setConnectDialogOpen(false)}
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
            Connect Calendar
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Typography sx={{ color: COLORS.text.tertiary }}>
                Select a calendar provider to connect:
              </Typography>
              <Stack spacing={2}>
                {['Google Calendar', 'Microsoft Outlook', 'Apple Calendar', 'Office 365'].map((provider, i) => (
                  <Button
                    key={i}
                    fullWidth
                    variant="outlined"
                    sx={{
                      justifyContent: 'flex-start',
                      p: 2,
                      color: '#fff',
                      borderColor: COLORS.border.main,
                      '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
                    }}
                  >
                    {provider}
                  </Button>
                ))}
              </Stack>
              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                You'll be redirected to authenticate with your calendar provider.
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setConnectDialogOpen(false)}>
              Cancel
            </SecondaryButton>
          </DialogActions>
        </Dialog>

        {/* Create Event Dialog */}
        <Dialog
          open={eventDialogOpen}
          onClose={() => setEventDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
            Create Calendar Event
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <TextField
                label="Event Title"
                fullWidth
                placeholder="e.g., Technical Interview - Candidate Name"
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
                    label="Start Date & Time"
                    type="datetime-local"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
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
                    label="End Date & Time"
                    type="datetime-local"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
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

              <FormControl fullWidth>
                <InputLabel sx={{ color: COLORS.text.tertiary }}>Calendar</InputLabel>
                <Select
                  defaultValue="google"
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                    '& .MuiSvgIcon-root': { color: '#fff' },
                  }}
                >
                  {CALENDAR_PROVIDERS.filter(p => p.connected).map((provider) => (
                    <MenuItem key={provider.id} value={provider.id}>
                      {provider.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Location"
                fullWidth
                placeholder="Virtual or Physical location"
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
                multiline
                rows={3}
                fullWidth
                placeholder="Event details..."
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
            <SecondaryButton onClick={() => setEventDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton
              startIcon={<Add />}
              onClick={() => {
                setEventDialogOpen(false);
                setSnackbar({ open: true, message: 'Event created successfully', severity: 'success' });
              }}
            >
              Create Event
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

export default CalendarIntegrations;