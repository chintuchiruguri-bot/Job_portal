/**
 * ============================================================
 * 📥 EXPORT DATA - SUPER ADMIN AI INTERVIEWS
 * ============================================================
 * Comprehensive data export system with:
 * - Multiple export types (Video/Audio/Transcript/Metadata)
 * - Export configuration and customization
 * - Scheduled/recurring exports
 * - Export queue with progress tracking
 * - Cloud storage integration
 * - Compliance and encryption options
 * - Export history and analytics
 * - Batch processing
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, Divider, List, ListItem, ListItemText, ListItemAvatar,
  Tooltip, Card, CardContent, CardActions, Alert, AlertTitle, Snackbar,
  Dialog, DialogTitle, DialogContent, DialogActions, FormControl, InputLabel,
  Select, MenuItem, Checkbox, FormControlLabel, Radio, RadioGroup, Stepper,
  Step, StepLabel, LinearProgress, Switch, Autocomplete, Slider, ToggleButton,
  ToggleButtonGroup, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Tabs, Tab,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  CloudDownload, Videocam, AudioFile, Description, InsertChart, Schedule,
  CloudQueue, Storage, Lock, CheckCircle, HourglassEmpty, Error as ErrorIcon,
  PlayArrow, Pause, Cancel, Delete, Refresh, FileDownload, FolderZip,
  CalendarToday, AccessTime, Settings, Business, Category, TrendingUp,
  BarChart, PieChart, Timeline, Assessment, Security, VpnKey, Shield,
  SaveAlt, Close, Edit, Share, Email, Notifications, ExpandMore, Info,
  Warning, FiberManualRecord, Speed, Event, Restore, GetApp, MoreVert,
  CloudUpload, Folder, InsertDriveFile, Movie, MusicNote, Article,
  DataUsage, Code, TableChart, PictureAsPdf, Image as ImageIcon,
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
    background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)',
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

const ExportTypeCard = styled(Paper)(({ selected }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  '&::before': selected ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: GRADIENTS.primary,
  } : {},
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: COLORS.primary.light,
    boxShadow: `0 12px 24px ${alpha(COLORS.primary.main, 0.15)}`,
  },
}));

const ExportQueueCard = styled(Card)(({ status }) => {
  const getStatusColor = () => {
    if (status === 'completed') return COLORS.success.main;
    if (status === 'processing') return COLORS.warning.main;
    if (status === 'failed') return COLORS.error.main;
    return COLORS.info.main;
  };
  const color = getStatusColor();
  
  return {
    background: COLORS.background.paper,
    borderRadius: RADIUS.lg,
    border: `1px solid ${COLORS.border.main}`,
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '4px',
      height: '100%',
      background: color,
    },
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

const StatusChip = styled(Chip)(({ status }) => {
  const getColor = () => {
    if (status === 'completed') return COLORS.success.main;
    if (status === 'processing') return COLORS.warning.main;
    if (status === 'failed') return COLORS.error.main;
    if (status === 'queued') return COLORS.info.main;
    return COLORS.text.tertiary;
  };
  const color = getColor();
  
  return {
    height: 26,
    borderRadius: RADIUS.sm,
    fontWeight: 600,
    fontSize: '0.75rem',
    background: alpha(color, 0.1),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
    animation: status === 'processing' ? `${pulse} 2s infinite` : 'none',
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

const SuccessButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.success,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.success.main, 0.3)}` },
});

// Mock Data
const EXPORT_TYPES = [
  {
    id: 'video',
    name: 'Video Export',
    icon: <Movie />,
    color: COLORS.primary.main,
    description: 'Export interview recordings as video files',
    formats: ['MP4', 'AVI', 'MOV', 'WebM'],
    qualities: ['1080p (HD)', '720p (HD)', '480p (SD)', '360p'],
    avgSize: '150 MB',
  },
  {
    id: 'audio',
    name: 'Audio Export',
    icon: <MusicNote />,
    color: COLORS.secondary.main,
    description: 'Extract audio from recordings',
    formats: ['MP3', 'WAV', 'AAC', 'FLAC'],
    qualities: ['320 kbps', '256 kbps', '192 kbps', '128 kbps'],
    avgSize: '25 MB',
  },
  {
    id: 'transcript',
    name: 'Transcript Export',
    icon: <Article />,
    color: COLORS.info.main,
    description: 'Export interview transcripts',
    formats: ['TXT', 'PDF', 'DOCX', 'SRT'],
    qualities: ['Original', 'Formatted', 'Summary'],
    avgSize: '2 MB',
  },
  {
    id: 'metadata',
    name: 'Metadata Export',
    icon: <TableChart />,
    color: COLORS.success.main,
    description: 'Export recording metadata and analytics',
    formats: ['CSV', 'JSON', 'XML', 'Excel'],
    qualities: ['Complete', 'Summary', 'Custom'],
    avgSize: '1 MB',
  },
  {
    id: 'analysis',
    name: 'Analysis Export',
    icon: <Assessment />,
    color: COLORS.warning.main,
    description: 'Export AI analysis and scores',
    formats: ['PDF Report', 'CSV', 'JSON', 'Excel'],
    qualities: ['Detailed', 'Summary', 'Custom'],
    avgSize: '5 MB',
  },
];

const MOCK_EXPORT_QUEUE = [
  {
    id: 'EXP-2024-001',
    name: 'Q4 2024 Interviews - TCS',
    type: 'video',
    format: 'MP4',
    status: 'processing',
    progress: 67,
    itemsTotal: 150,
    itemsProcessed: 100,
    size: '22.5 GB',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    estimatedCompletion: '15 min',
    createdBy: 'Super Admin',
  },
  {
    id: 'EXP-2024-002',
    name: 'November Flagged Cases',
    type: 'metadata',
    format: 'CSV',
    status: 'completed',
    progress: 100,
    itemsTotal: 5,
    itemsProcessed: 5,
    size: '2.3 MB',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    completedAt: new Date(Date.now() - 3600000).toISOString(),
    downloadUrl: '#',
    createdBy: 'Admin Sarah',
  },
  {
    id: 'EXP-2024-003',
    name: 'All Technical Interviews - Last Month',
    type: 'analysis',
    format: 'PDF',
    status: 'queued',
    progress: 0,
    itemsTotal: 320,
    itemsProcessed: 0,
    size: 'Calculating...',
    createdAt: new Date().toISOString(),
    estimatedCompletion: 'Pending',
    createdBy: 'Super Admin',
  },
  {
    id: 'EXP-2024-004',
    name: 'December Transcripts - All Companies',
    type: 'transcript',
    format: 'DOCX',
    status: 'failed',
    progress: 42,
    itemsTotal: 200,
    itemsProcessed: 84,
    size: 'N/A',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    error: 'Storage limit exceeded',
    createdBy: 'Admin Mike',
  },
];

const SCHEDULED_EXPORTS = [
  {
    id: 'SCH-001',
    name: 'Weekly Interview Summary',
    frequency: 'Weekly',
    nextRun: new Date(Date.now() + 86400000 * 2).toISOString(),
    type: 'metadata',
    format: 'CSV',
    active: true,
  },
  {
    id: 'SCH-002',
    name: 'Monthly Performance Report',
    frequency: 'Monthly',
    nextRun: new Date(Date.now() + 86400000 * 15).toISOString(),
    type: 'analysis',
    format: 'PDF',
    active: true,
  },
  {
    id: 'SCH-003',
    name: 'Daily Backup - Critical Recordings',
    frequency: 'Daily',
    nextRun: new Date(Date.now() + 3600000 * 6).toISOString(),
    type: 'video',
    format: 'MP4',
    active: false,
  },
];

// Main Component
const ExportData = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [createExportOpen, setCreateExportOpen] = useState(false);
  const [scheduleExportOpen, setScheduleExportOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Export Configuration State
  const [selectedExportType, setSelectedExportType] = useState(null);
  const [exportName, setExportName] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('');
  const [selectedQuality, setSelectedQuality] = useState('');
  const [compression, setCompression] = useState(true);
  const [encryption, setEncryption] = useState(false);
  const [emailNotification, setEmailNotification] = useState(true);

  // Selection Criteria
  const [dateRange, setDateRange] = useState([null, null]);
  const [selectedCompanies, setSelectedCompanies] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [scoreRange, setScoreRange] = useState([0, 10]);

  // Scheduled Export State
  const [scheduleName, setScheduleName] = useState('');
  const [scheduleFrequency, setScheduleFrequency] = useState('weekly');
  const [scheduleDay, setScheduleDay] = useState('monday');

  const [exportQueue] = useState(MOCK_EXPORT_QUEUE);
  const [scheduledExports] = useState(SCHEDULED_EXPORTS);

  // Statistics
  const stats = useMemo(() => {
    const totalExports = exportQueue.length;
    const processing = exportQueue.filter(e => e.status === 'processing').length;
    const completed = exportQueue.filter(e => e.status === 'completed').length;
    const totalSize = exportQueue.reduce((acc, e) => {
      const size = parseFloat(e.size);
      return isNaN(size) ? acc : acc + size;
    }, 0);

    return { totalExports, processing, completed, totalSize: totalSize.toFixed(1) };
  }, [exportQueue]);

  // Handlers
  const handleCreateExport = () => {
    if (!selectedExportType) {
      setSnackbar({ open: true, message: 'Please select an export type', severity: 'warning' });
      return;
    }
    if (!exportName.trim()) {
      setSnackbar({ open: true, message: 'Please enter an export name', severity: 'warning' });
      return;
    }
    setSnackbar({ open: true, message: 'Export job created successfully!', severity: 'success' });
    setCreateExportOpen(false);
    // Reset form
    setSelectedExportType(null);
    setExportName('');
    setSelectedFormat('');
    setSelectedQuality('');
  };

  const handleScheduleExport = () => {
    if (!scheduleName.trim()) {
      setSnackbar({ open: true, message: 'Please enter a schedule name', severity: 'warning' });
      return;
    }
    setSnackbar({ open: true, message: 'Export schedule created successfully!', severity: 'success' });
    setScheduleExportOpen(false);
    setScheduleName('');
  };

  const handleCancelExport = (exportId) => {
    setSnackbar({ open: true, message: `Export ${exportId} cancelled`, severity: 'info' });
  };

  const handleDownloadExport = (exportItem) => {
    setSnackbar({ open: true, message: `Downloading ${exportItem.name}...`, severity: 'info' });
  };

  const handleDeleteExport = (exportId) => {
    setSnackbar({ open: true, message: `Export ${exportId} deleted`, severity: 'success' });
  };

  // Render Create Export Dialog
  const renderCreateExportDialog = () => (
    <Dialog
      open={createExportOpen}
      onClose={() => setCreateExportOpen(false)}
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
            Create Export Job
          </Typography>
          <IconButton onClick={() => setCreateExportOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3} sx={{ mt: 1 }}>
          {/* Export Type Selection */}
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Select Export Type
            </Typography>
            <Grid container spacing={2}>
              {EXPORT_TYPES.map((type) => (
                <Grid item xs={12} sm={6} key={type.id}>
                  <ExportTypeCard
                    selected={selectedExportType?.id === type.id}
                    onClick={() => {
                      setSelectedExportType(type);
                      setSelectedFormat(type.formats[0]);
                      setSelectedQuality(type.qualities[0]);
                    }}
                  >
                    <Stack spacing={1.5}>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ background: alpha(type.color, 0.15), color: type.color }}>
                          {type.icon}
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>{type.name}</Typography>
                      </Stack>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        {type.description}
                      </Typography>
                      <Chip
                        label={`~${type.avgSize} per file`}
                        size="small"
                        sx={{ background: alpha(type.color, 0.1), color: type.color, width: 'fit-content' }}
                      />
                    </Stack>
                  </ExportTypeCard>
                </Grid>
              ))}
            </Grid>
          </Box>

          {selectedExportType && (
            <>
              {/* Export Name */}
              <ModernTextField
                fullWidth
                label="Export Name"
                placeholder="e.g., Q4 2024 Interviews - TCS"
                value={exportName}
                onChange={(e) => setExportName(e.target.value)}
              />

              {/* Format & Quality */}
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Format</InputLabel>
                    <Select
                      value={selectedFormat}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      sx={{
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      {selectedExportType.formats.map((format) => (
                        <MenuItem key={format} value={format}>{format}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Quality</InputLabel>
                    <Select
                      value={selectedQuality}
                      onChange={(e) => setSelectedQuality(e.target.value)}
                      sx={{
                        borderRadius: RADIUS.md,
                        background: COLORS.background.secondary,
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                      }}
                    >
                      {selectedExportType.qualities.map((quality) => (
                        <MenuItem key={quality} value={quality}>{quality}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Selection Criteria */}
              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                  Selection Criteria
                </Typography>
                <Stack spacing={2}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <ModernTextField fullWidth label="Date From" type="date" InputLabelProps={{ shrink: true }} />
                    </Grid>
                    <Grid item xs={6}>
                      <ModernTextField fullWidth label="Date To" type="date" InputLabelProps={{ shrink: true }} />
                    </Grid>
                  </Grid>
                  <Autocomplete
                    multiple
                    options={['TCS', 'Infosys', 'Wipro', 'Google', 'Microsoft', 'Amazon']}
                    value={selectedCompanies}
                    onChange={(e, v) => setSelectedCompanies(v)}
                    renderInput={(params) => <ModernTextField {...params} label="Companies" />}
                  />
                  <Autocomplete
                    multiple
                    options={['Document-Based', 'AI-Powered', 'Live Video']}
                    value={selectedTypes}
                    onChange={(e, v) => setSelectedTypes(v)}
                    renderInput={(params) => <ModernTextField {...params} label="Interview Types" />}
                  />
                </Stack>
              </Box>

              {/* Options */}
              <Box>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
                  Export Options
                </Typography>
                <Stack spacing={1.5}>
                  <FormControlLabel
                    control={<Switch checked={compression} onChange={(e) => setCompression(e.target.checked)} />}
                    label={
                      <Stack>
                        <Typography sx={{ color: '#fff' }}>Enable Compression (ZIP)</Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Reduce file size by 40-60%
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    control={<Switch checked={encryption} onChange={(e) => setEncryption(e.target.checked)} />}
                    label={
                      <Stack>
                        <Typography sx={{ color: '#fff' }}>Enable Encryption (AES-256)</Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Secure sensitive data
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    control={<Switch checked={emailNotification} onChange={(e) => setEmailNotification(e.target.checked)} />}
                    label={
                      <Stack>
                        <Typography sx={{ color: '#fff' }}>Email Notification</Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Notify when export is ready
                        </Typography>
                      </Stack>
                    }
                  />
                </Stack>
              </Box>

              {/* Estimated Size */}
              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1), border: `1px solid ${COLORS.info.main}` }}>
                <AlertTitle sx={{ fontWeight: 700 }}>Estimated Export Size</AlertTitle>
                Based on current selection: <strong>~2.5 GB</strong> (compressed)
              </Alert>
            </>
          )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setCreateExportOpen(false)}>
          Cancel
        </SecondaryButton>
        <PrimaryButton onClick={handleCreateExport} startIcon={<CloudDownload />}>
          Create Export
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );

  // Render Schedule Export Dialog
  const renderScheduleExportDialog = () => (
    <Dialog
      open={scheduleExportOpen}
      onClose={() => setScheduleExportOpen(false)}
      maxWidth="sm"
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
            Schedule Recurring Export
          </Typography>
          <IconButton onClick={() => setScheduleExportOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <ModernTextField
            fullWidth
            label="Schedule Name"
            placeholder="e.g., Weekly Interview Summary"
            value={scheduleName}
            onChange={(e) => setScheduleName(e.target.value)}
          />
          <FormControl fullWidth>
            <InputLabel sx={{ color: COLORS.text.tertiary }}>Frequency</InputLabel>
            <Select
              value={scheduleFrequency}
              onChange={(e) => setScheduleFrequency(e.target.value)}
              sx={{
                borderRadius: RADIUS.md,
                background: COLORS.background.secondary,
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
              }}
            >
              <MenuItem value="daily">Daily</MenuItem>
              <MenuItem value="weekly">Weekly</MenuItem>
              <MenuItem value="monthly">Monthly</MenuItem>
            </Select>
          </FormControl>
          {scheduleFrequency === 'weekly' && (
            <FormControl fullWidth>
              <InputLabel sx={{ color: COLORS.text.tertiary }}>Day of Week</InputLabel>
              <Select
                value={scheduleDay}
                onChange={(e) => setScheduleDay(e.target.value)}
                sx={{
                  borderRadius: RADIUS.md,
                  background: COLORS.background.secondary,
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                }}
              >
                {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map(day => (
                  <MenuItem key={day} value={day}>{day.charAt(0).toUpperCase() + day.slice(1)}</MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
          <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
            Scheduled exports will run automatically and send notifications when ready.
          </Alert>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton onClick={() => setScheduleExportOpen(false)}>
          Cancel
        </SecondaryButton>
        <PrimaryButton onClick={handleScheduleExport} startIcon={<Schedule />}>
          Create Schedule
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
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.success }}>
                  <CloudDownload sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Export Data
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Bulk export recordings, transcripts, and analytics data
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Schedule />} onClick={() => setScheduleExportOpen(true)}>
                  Schedule
                </SecondaryButton>
                <PrimaryButton startIcon={<CloudDownload />} onClick={() => setCreateExportOpen(true)}>
                  New Export
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Exports', value: stats.totalExports, icon: <InsertDriveFile />, color: COLORS.primary.main },
            { label: 'Processing', value: stats.processing, icon: <HourglassEmpty />, color: COLORS.warning.main },
            { label: 'Completed', value: stats.completed, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Total Size', value: `${stats.totalSize} GB`, icon: <Storage />, color: COLORS.info.main },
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
            <Tab label="Export Queue" />
            <Tab label="Scheduled Exports" />
            <Tab label="Export History" />
          </Tabs>

          {/* Export Queue Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {exportQueue.map((exportItem) => (
                  <ExportQueueCard key={exportItem.id} status={exportItem.status}>
                    <CardContent>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={8}>
                          <Stack spacing={2}>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                              <Stack direction="row" spacing={2} alignItems="center">
                                <Avatar sx={{ background: alpha(EXPORT_TYPES.find(t => t.id === exportItem.type)?.color || COLORS.primary.main, 0.15), color: EXPORT_TYPES.find(t => t.id === exportItem.type)?.color }}>
                                  {EXPORT_TYPES.find(t => t.id === exportItem.type)?.icon}
                                </Avatar>
                                <Box>
                                  <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700 }}>
                                    {exportItem.name}
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    {exportItem.id} • Created {new Date(exportItem.createdAt).toLocaleString()}
                                  </Typography>
                                </Box>
                              </Stack>
                              <StatusChip label={exportItem.status.toUpperCase()} status={exportItem.status} />
                            </Stack>

                            <Divider sx={{ borderColor: COLORS.border.main }} />

                            <Grid container spacing={2}>
                              {[
                                { label: 'Type', value: EXPORT_TYPES.find(t => t.id === exportItem.type)?.name },
                                { label: 'Format', value: exportItem.format },
                                { label: 'Items', value: `${exportItem.itemsProcessed}/${exportItem.itemsTotal}` },
                                { label: 'Size', value: exportItem.size },
                              ].map((item, i) => (
                                <Grid item xs={3} key={i}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                    {item.label}
                                  </Typography>
                                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                                    {item.value}
                                  </Typography>
                                </Grid>
                              ))}
                            </Grid>

                            {exportItem.status === 'processing' && (
                              <Box>
                                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                    Progress
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                                    {exportItem.progress}% • Est. {exportItem.estimatedCompletion}
                                  </Typography>
                                </Stack>
                                <ProgressBar progress={exportItem.progress} color={COLORS.warning.main} />
                              </Box>
                            )}

                            {exportItem.status === 'failed' && (
                              <Alert severity="error" sx={{ background: alpha(COLORS.error.main, 0.1) }}>
                                <AlertTitle>Export Failed</AlertTitle>
                                {exportItem.error}
                              </Alert>
                            )}

                            {exportItem.status === 'completed' && (
                              <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                                <AlertTitle>Export Complete</AlertTitle>
                                Ready for download • Completed {new Date(exportItem.completedAt).toLocaleString()}
                              </Alert>
                            )}
                          </Stack>
                        </Grid>

                        <Grid item xs={12} md={4}>
                          <Stack spacing={1.5}>
                            {exportItem.status === 'completed' && (
                              <SuccessButton fullWidth startIcon={<GetApp />} onClick={() => handleDownloadExport(exportItem)}>
                                Download
                              </SuccessButton>
                            )}
                            {exportItem.status === 'processing' && (
                              <SecondaryButton fullWidth startIcon={<Cancel />} onClick={() => handleCancelExport(exportItem.id)}>
                                Cancel Export
                              </SecondaryButton>
                            )}
                            {exportItem.status === 'failed' && (
                              <PrimaryButton fullWidth startIcon={<Restore />}>
                                Retry Export
                              </PrimaryButton>
                            )}
                            <SecondaryButton fullWidth startIcon={<Share />}>
                              Share Link
                            </SecondaryButton>
                            <SecondaryButton fullWidth startIcon={<Delete />} onClick={() => handleDeleteExport(exportItem.id)}>
                              Delete
                            </SecondaryButton>
                          </Stack>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </ExportQueueCard>
                ))}
              </Stack>
            </Box>
          )}

          {/* Scheduled Exports Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ background: COLORS.background.secondary }}>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Schedule Name</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Frequency</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Next Run</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {scheduledExports.map((schedule) => (
                      <TableRow key={schedule.id} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                        <TableCell>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>{schedule.name}</Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>{schedule.id}</Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={schedule.frequency}
                            size="small"
                            sx={{ background: COLORS.info.bg, color: COLORS.info.main }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Chip label={EXPORT_TYPES.find(t => t.id === schedule.type)?.name} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }} />
                            <Chip label={schedule.format} size="small" sx={{ background: COLORS.secondary.bg, color: COLORS.secondary.main }} />
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Event sx={{ fontSize: 14, color: COLORS.text.tertiary }} />
                            <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                              {new Date(schedule.nextRun).toLocaleString()}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Switch checked={schedule.active} />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="Edit">
                              <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                <Edit />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                <Delete />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Export History Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3, textAlign: 'center', py: 8 }}>
              <InsertChart sx={{ fontSize: 64, color: COLORS.text.tertiary, mb: 2 }} />
              <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                Export History
              </Typography>
              <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                View past exports and analytics
              </Typography>
            </Box>
          )}
        </GlassCard>

        {/* Create Export Dialog */}
        {renderCreateExportDialog()}

        {/* Schedule Export Dialog */}
        {renderScheduleExportDialog()}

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

export default ExportData;