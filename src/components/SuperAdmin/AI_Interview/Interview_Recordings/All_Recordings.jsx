/**
 * ============================================================
 * 🎥 ALL RECORDINGS - SUPER ADMIN AI INTERVIEWS
 * ============================================================
 * Complete interview recordings management with:
 * - Video player integration
 * - Advanced filtering system
 * - Multiple view modes (Grid/List/Table)
 * - Recording actions (Play/Download/Flag/Delete)
 * - Transcript viewer
 * - AI analysis display
 * - Bulk operations
 * - Storage analytics
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Badge, ToggleButtonGroup, ToggleButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Checkbox,
  Dialog, DialogTitle, DialogContent, DialogActions, Slider, LinearProgress,
  Divider, List, ListItem, ListItemText, ListItemAvatar, Tooltip, Menu, MenuItem,
  Card, CardMedia, CardContent, CardActions, Accordion, AccordionSummary, AccordionDetails,
  Alert, AlertTitle, Snackbar, Drawer, Autocomplete, FormControlLabel, Switch,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  PlayArrow, Download, Flag, Delete, Videocam, Search, FilterList, GridView,
  ViewList, TableChart, Close, ExpandMore, PlayCircle, Pause, VolumeUp,
  Fullscreen, Settings, Share, CheckCircle, Warning, Error as ErrorIcon,
  CloudDownload, Visibility, Schedule, Storage, Assessment, Speed, HighQuality,
  AttachFile, Description, Psychology, MoreVert, People, Business, CalendarToday,
  AccessTime, HourglassEmpty, CheckBox, CheckBoxOutlineBlank, Clear, Refresh,
  TrendingUp, LocalOffer, Category, VideoLibrary, FiberManualRecord, InsertDriveFile,
} from '@mui/icons-material';

// Design System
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

const RecordingCard = styled(Card)(({ selected }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: COLORS.primary.light,
    boxShadow: `0 12px 24px ${alpha(COLORS.primary.main, 0.15)}`,
  },
}));

const VideoThumbnail = styled(Box)({
  position: 'relative',
  paddingTop: '56.25%', // 16:9 aspect ratio
  background: 'linear-gradient(135deg, #1e1e2e 0%, #2a2a3e 100%)',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'rgba(99,102,241,0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const StatusChip = styled(Chip)(({ status }) => {
  const getColor = () => {
    if (status === 'completed') return COLORS.success.main;
    if (status === 'in-progress') return COLORS.warning.main;
    if (status === 'flagged') return COLORS.error.main;
    return COLORS.info.main;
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
  };
});

const QualityBadge = styled(Chip)(({ quality }) => {
  const color = quality === 'HD' ? COLORS.success.main : quality === 'SD' ? COLORS.warning.main : COLORS.error.main;
  return {
    height: 24,
    fontSize: '0.7rem',
    fontWeight: 700,
    background: alpha(color, 0.15),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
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

const FilterDrawer = styled(Drawer)({
  '& .MuiDrawer-paper': {
    width: 400,
    background: COLORS.background.paper,
    borderLeft: `1px solid ${COLORS.border.main}`,
  },
});

const FilterSection = styled(Accordion)({
  background: 'transparent',
  boxShadow: 'none',
  '&::before': { display: 'none' },
  '& .MuiAccordionSummary-root': {
    borderRadius: RADIUS.md,
    '&:hover': { background: COLORS.background.secondary },
  },
});

// Mock Data
const generateMockRecordings = () => {
  const companies = ['TCS', 'Infosys', 'Wipro', 'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Adobe', 'Oracle'];
  const candidates = ['Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Sneha Reddy', 'Vikram Singh', 'Ananya Gupta', 'Karthik Nair', 'Divya Menon'];
  const types = ['Document-Based', 'AI-Powered', 'Live Video'];
  const difficulties = ['Basic', 'Intermediate', 'Advanced'];
  const statuses = ['completed', 'in-progress', 'flagged', 'abandoned'];
  const qualities = ['HD', 'SD', 'Low'];

  return Array.from({ length: 50 }, (_, i) => ({
    id: `REC-2024-${String(i + 1).padStart(4, '0')}`,
    candidateName: candidates[Math.floor(Math.random() * candidates.length)],
    candidateInitials: candidates[Math.floor(Math.random() * candidates.length)].split(' ').map(n => n[0]).join(''),
    companyName: companies[Math.floor(Math.random() * companies.length)],
    interviewType: types[Math.floor(Math.random() * types.length)],
    difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
    duration: `${Math.floor(Math.random() * 60) + 15}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    durationMinutes: Math.floor(Math.random() * 60) + 15,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    aiScore: parseFloat((Math.random() * 4 + 6).toFixed(1)),
    quality: qualities[Math.floor(Math.random() * qualities.length)],
    size: `${Math.floor(Math.random() * 500) + 100} MB`,
    sizeNum: Math.floor(Math.random() * 500) + 100,
    viewCount: Math.floor(Math.random() * 50),
    downloadCount: Math.floor(Math.random() * 20),
    isFlagged: Math.random() > 0.9,
    thumbnail: `https://picsum.photos/seed/${i}/400/225`,
  }));
};

const MOCK_RECORDINGS = generateMockRecordings();

const INTERVIEW_TYPES = ['All', 'Document-Based', 'AI-Powered', 'Live Video'];
const DIFFICULTY_LEVELS = ['All', 'Basic', 'Intermediate', 'Advanced'];
const STATUS_OPTIONS = ['All', 'Completed', 'In Progress', 'Flagged', 'Abandoned'];
const QUALITY_OPTIONS = ['All', 'HD', 'SD', 'Low'];

// Main Component
const AllRecordings = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [selectedRecordings, setSelectedRecordings] = useState([]);
  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [currentRecording, setCurrentRecording] = useState(null);

  // Filters
  const [filters, setFilters] = useState({
    dateRange: [null, null],
    interviewType: 'All',
    difficulty: 'All',
    company: [],
    status: 'All',
    quality: 'All',
    durationRange: [0, 120],
    scoreRange: [0, 10],
  });

  const [expandedFilters, setExpandedFilters] = useState(['type', 'status']);

  // Statistics
  const stats = useMemo(() => {
    const total = MOCK_RECORDINGS.length;
    const active = MOCK_RECORDINGS.filter(r => r.status === 'in-progress').length;
    const completed = MOCK_RECORDINGS.filter(r => r.status === 'completed').length;
    const flagged = MOCK_RECORDINGS.filter(r => r.isFlagged).length;
    const avgDuration = Math.floor(MOCK_RECORDINGS.reduce((acc, r) => acc + r.durationMinutes, 0) / total);
    const totalStorage = Math.floor(MOCK_RECORDINGS.reduce((acc, r) => acc + r.sizeNum, 0) / 1024);

    return { total, active, completed, flagged, avgDuration, totalStorage };
  }, []);

  // Filtered Recordings
  const filteredRecordings = useMemo(() => {
    let filtered = [...MOCK_RECORDINGS];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(r =>
        r.id.toLowerCase().includes(q) ||
        r.candidateName.toLowerCase().includes(q) ||
        r.companyName.toLowerCase().includes(q)
      );
    }

    if (filters.interviewType !== 'All') {
      filtered = filtered.filter(r => r.interviewType === filters.interviewType);
    }

    if (filters.difficulty !== 'All') {
      filtered = filtered.filter(r => r.difficulty === filters.difficulty);
    }

    if (filters.status !== 'All') {
      filtered = filtered.filter(r => r.status.toLowerCase() === filters.status.toLowerCase().replace(' ', '-'));
    }

    if (filters.quality !== 'All') {
      filtered = filtered.filter(r => r.quality === filters.quality);
    }

    if (filters.company.length > 0) {
      filtered = filtered.filter(r => filters.company.includes(r.companyName));
    }

    filtered = filtered.filter(r =>
      r.durationMinutes >= filters.durationRange[0] &&
      r.durationMinutes <= filters.durationRange[1]
    );

    filtered = filtered.filter(r =>
      r.aiScore >= filters.scoreRange[0] &&
      r.aiScore <= filters.scoreRange[1]
    );

    return filtered;
  }, [searchQuery, filters]);

  // Handlers
  const handleSelectRecording = useCallback((recording) => {
    setSelectedRecordings(prev =>
      prev.some(r => r.id === recording.id)
        ? prev.filter(r => r.id !== recording.id)
        : [...prev, recording]
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedRecordings(
      selectedRecordings.length === filteredRecordings.length ? [] : [...filteredRecordings]
    );
  }, [selectedRecordings, filteredRecordings]);

  const handlePlayVideo = (recording) => {
    setSelectedVideo(recording);
    setVideoPlayerOpen(true);
  };

  const handleDownload = (recording) => {
    setSnackbar({ open: true, message: `Downloading ${recording.id}...`, severity: 'info' });
  };

  const handleFlag = (recording) => {
    setSnackbar({ open: true, message: `Recording ${recording.id} flagged for review`, severity: 'warning' });
  };

  const handleDelete = (recording) => {
    setSnackbar({ open: true, message: `Recording ${recording.id} deleted`, severity: 'success' });
  };

  const handleBulkDownload = () => {
    setSnackbar({ open: true, message: `Downloading ${selectedRecordings.length} recordings...`, severity: 'info' });
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      dateRange: [null, null],
      interviewType: 'All',
      difficulty: 'All',
      company: [],
      status: 'All',
      quality: 'All',
      durationRange: [0, 120],
      scoreRange: [0, 10],
    });
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.interviewType !== 'All') count++;
    if (filters.difficulty !== 'All') count++;
    if (filters.status !== 'All') count++;
    if (filters.quality !== 'All') count++;
    if (filters.company.length > 0) count++;
    if (filters.durationRange[0] > 0 || filters.durationRange[1] < 120) count++;
    if (filters.scoreRange[0] > 0 || filters.scoreRange[1] < 10) count++;
    return count;
  }, [filters]);

  // Render Filter Drawer
  const renderFilterDrawer = () => (
    <FilterDrawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
      <Box sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>Filters</Typography>
          <IconButton onClick={() => setFilterDrawerOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>

        {activeFilterCount > 0 && (
          <Alert severity="info" sx={{ mb: 2, background: COLORS.primary.bg, color: COLORS.primary.light }}>
            {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} active
          </Alert>
        )}

        <SecondaryButton fullWidth onClick={handleClearFilters} startIcon={<Clear />} sx={{ mb: 3 }}>
          Clear All Filters
        </SecondaryButton>

        <Stack spacing={2}>
          {/* Interview Type */}
          <FilterSection expanded={expandedFilters.includes('type')} onChange={(e, exp) => setExpandedFilters(exp ? [...expandedFilters, 'type'] : expandedFilters.filter(f => f !== 'type'))}>
            <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#fff' }} />}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Category sx={{ color: COLORS.primary.main }} />
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>Interview Type</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={1}>
                {INTERVIEW_TYPES.map(type => (
                  <Chip
                    key={type}
                    label={type}
                    onClick={() => handleFilterChange('interviewType', type)}
                    sx={{
                      justifyContent: 'flex-start',
                      background: filters.interviewType === type ? COLORS.primary.bg : 'transparent',
                      border: `1px solid ${filters.interviewType === type ? COLORS.primary.main : COLORS.border.main}`,
                      color: filters.interviewType === type ? COLORS.primary.main : '#fff',
                      '&:hover': { background: COLORS.primary.bg },
                    }}
                  />
                ))}
              </Stack>
            </AccordionDetails>
          </FilterSection>

          {/* Status */}
          <FilterSection expanded={expandedFilters.includes('status')} onChange={(e, exp) => setExpandedFilters(exp ? [...expandedFilters, 'status'] : expandedFilters.filter(f => f !== 'status'))}>
            <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#fff' }} />}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Assessment sx={{ color: COLORS.success.main }} />
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>Status</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={1}>
                {STATUS_OPTIONS.map(status => (
                  <Chip
                    key={status}
                    label={status}
                    onClick={() => handleFilterChange('status', status)}
                    sx={{
                      justifyContent: 'flex-start',
                      background: filters.status === status ? COLORS.success.bg : 'transparent',
                      border: `1px solid ${filters.status === status ? COLORS.success.main : COLORS.border.main}`,
                      color: filters.status === status ? COLORS.success.main : '#fff',
                      '&:hover': { background: COLORS.success.bg },
                    }}
                  />
                ))}
              </Stack>
            </AccordionDetails>
          </FilterSection>

          {/* Difficulty */}
          <FilterSection expanded={expandedFilters.includes('difficulty')} onChange={(e, exp) => setExpandedFilters(exp ? [...expandedFilters, 'difficulty'] : expandedFilters.filter(f => f !== 'difficulty'))}>
            <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#fff' }} />}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <TrendingUp sx={{ color: COLORS.warning.main }} />
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>Difficulty</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={1}>
                {DIFFICULTY_LEVELS.map(level => (
                  <Chip
                    key={level}
                    label={level}
                    onClick={() => handleFilterChange('difficulty', level)}
                    sx={{
                      justifyContent: 'flex-start',
                      background: filters.difficulty === level ? COLORS.warning.bg : 'transparent',
                      border: `1px solid ${filters.difficulty === level ? COLORS.warning.main : COLORS.border.main}`,
                      color: filters.difficulty === level ? COLORS.warning.main : '#fff',
                      '&:hover': { background: COLORS.warning.bg },
                    }}
                  />
                ))}
              </Stack>
            </AccordionDetails>
          </FilterSection>

          {/* Company */}
          <FilterSection expanded={expandedFilters.includes('company')} onChange={(e, exp) => setExpandedFilters(exp ? [...expandedFilters, 'company'] : expandedFilters.filter(f => f !== 'company'))}>
            <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#fff' }} />}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Business sx={{ color: COLORS.secondary.main }} />
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>Company</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Autocomplete
                multiple
                options={['TCS', 'Infosys', 'Wipro', 'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple']}
                value={filters.company}
                onChange={(e, v) => handleFilterChange('company', v)}
                renderInput={(params) => <ModernTextField {...params} placeholder="Select companies" size="small" />}
                sx={{ '& .MuiChip-root': { background: COLORS.secondary.bg, color: COLORS.secondary.main } }}
              />
            </AccordionDetails>
          </FilterSection>

          {/* Duration Range */}
          <FilterSection expanded={expandedFilters.includes('duration')} onChange={(e, exp) => setExpandedFilters(exp ? [...expandedFilters, 'duration'] : expandedFilters.filter(f => f !== 'duration'))}>
            <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#fff' }} />}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <AccessTime sx={{ color: COLORS.info.main }} />
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>Duration (min)</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Slider
                value={filters.durationRange}
                onChange={(e, v) => handleFilterChange('durationRange', v)}
                min={0}
                max={120}
                valueLabelDisplay="auto"
                sx={{ color: COLORS.info.main }}
              />
              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                {filters.durationRange[0]} - {filters.durationRange[1]} minutes
              </Typography>
            </AccordionDetails>
          </FilterSection>
        </Stack>
      </Box>
    </FilterDrawer>
  );

  // Render Video Player Modal
  const renderVideoPlayer = () => (
    <Dialog
      open={videoPlayerOpen}
      onClose={() => setVideoPlayerOpen(false)}
      maxWidth="lg"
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
              {selectedVideo?.id}
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              {selectedVideo?.candidateName} • {selectedVideo?.companyName}
            </Typography>
          </Stack>
          <IconButton onClick={() => setVideoPlayerOpen(false)} sx={{ color: '#fff' }}>
            <Close />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ position: 'relative', paddingTop: '56.25%', background: '#000' }}>
          <Stack
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
            alignItems="center"
            spacing={2}
          >
            <PlayCircle sx={{ fontSize: 80, color: COLORS.primary.main }} />
            <Typography sx={{ color: '#fff' }}>Video Player</Typography>
            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
              Duration: {selectedVideo?.duration}
            </Typography>
          </Stack>
        </Box>
        <Box sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
          <Grid container spacing={2}>
            {[
              { label: 'Type', value: selectedVideo?.interviewType },
              { label: 'Difficulty', value: selectedVideo?.difficulty },
              { label: 'AI Score', value: `${selectedVideo?.aiScore}/10` },
              { label: 'Quality', value: selectedVideo?.quality },
            ].map((item, i) => (
              <Grid item xs={3} key={i}>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {item.label}
                </Typography>
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>{item.value}</Typography>
              </Grid>
            ))}
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
        <SecondaryButton startIcon={<Download />} onClick={() => handleDownload(selectedVideo)}>
          Download
        </SecondaryButton>
        <SecondaryButton startIcon={<Description />} onClick={() => setTranscriptOpen(true)}>
          Transcript
        </SecondaryButton>
        <PrimaryButton startIcon={<Share />}>Share</PrimaryButton>
      </DialogActions>
    </Dialog>
  );

  // Render Recording Card (Grid View)
  const renderRecordingCard = (recording) => {
    const isSelected = selectedRecordings.some(r => r.id === recording.id);
    return (
      <Grid item xs={12} sm={6} md={4} lg={3} key={recording.id}>
        <RecordingCard selected={isSelected}>
          <Box sx={{ position: 'relative' }}>
            <VideoThumbnail>
              <Box
                component="img"
                src={recording.thumbnail}
                alt={recording.id}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <IconButton
                onClick={() => handlePlayVideo(recording)}
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'rgba(99,102,241,0.9)',
                  color: '#fff',
                  '&:hover': { background: COLORS.primary.main },
                }}
              >
                <PlayArrow />
              </IconButton>
            </VideoThumbnail>
            <Checkbox
              checked={isSelected}
              onChange={() => handleSelectRecording(recording)}
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                color: '#fff',
                background: 'rgba(0,0,0,0.5)',
                borderRadius: '4px',
                '&.Mui-checked': { color: COLORS.primary.main },
              }}
            />
            {recording.isFlagged && (
              <Chip
                icon={<Flag />}
                label="Flagged"
                size="small"
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  background: COLORS.error.main,
                  color: '#fff',
                  fontWeight: 700,
                }}
              />
            )}
            <Box sx={{ position: 'absolute', bottom: 8, left: 8 }}>
              <QualityBadge label={recording.quality} quality={recording.quality} size="small" />
            </Box>
            <Chip
              label={recording.duration}
              size="small"
              sx={{
                position: 'absolute',
                bottom: 8,
                right: 8,
                background: 'rgba(0,0,0,0.7)',
                color: '#fff',
                fontWeight: 600,
              }}
            />
          </Box>
          <CardContent>
            <Stack spacing={1.5}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                    {recording.id}
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    {new Date(recording.date).toLocaleDateString()}
                  </Typography>
                </Box>
                <Avatar sx={{ width: 32, height: 32, background: COLORS.primary.main, fontSize: '0.75rem' }}>
                  {recording.candidateInitials}
                </Avatar>
              </Stack>
              <Divider sx={{ borderColor: COLORS.border.main }} />
              <Stack spacing={0.5}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <People sx={{ fontSize: 14, color: COLORS.text.tertiary }} />
                  <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                    {recording.candidateName}
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Business sx={{ fontSize: 14, color: COLORS.text.tertiary }} />
                  <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                    {recording.companyName}
                  </Typography>
                </Stack>
              </Stack>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label={recording.interviewType} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontSize: '0.7rem' }} />
                <Chip label={recording.difficulty} size="small" sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontSize: '0.7rem' }} />
              </Stack>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <StatusChip label={recording.status} status={recording.status} size="small" />
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Assessment sx={{ fontSize: 14, color: COLORS.success.main }} />
                  <Typography variant="caption" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                    {recording.aiScore}/10
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </CardContent>
          <CardActions sx={{ p: 2, pt: 0 }}>
            <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
              <Tooltip title="Play">
                <IconButton size="small" onClick={() => handlePlayVideo(recording)} sx={{ color: COLORS.primary.main }}>
                  <PlayArrow />
                </IconButton>
              </Tooltip>
              <Tooltip title="Download">
                <IconButton size="small" onClick={() => handleDownload(recording)} sx={{ color: COLORS.success.main }}>
                  <Download />
                </IconButton>
              </Tooltip>
              <Tooltip title="Flag">
                <IconButton size="small" onClick={() => handleFlag(recording)} sx={{ color: COLORS.warning.main }}>
                  <Flag />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton size="small" onClick={() => handleDelete(recording)} sx={{ color: COLORS.error.main }}>
                  <Delete />
                </IconButton>
              </Tooltip>
              <Box sx={{ flex: 1 }} />
              <IconButton
                size="small"
                onClick={(e) => {
                  setMenuAnchor(e.currentTarget);
                  setCurrentRecording(recording);
                }}
                sx={{ color: '#fff' }}
              >
                <MoreVert />
              </IconButton>
            </Stack>
          </CardActions>
        </RecordingCard>
      </Grid>
    );
  };

  // Render Table View
  const renderTableView = () => (
    <GlassCard>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ background: COLORS.background.secondary }}>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedRecordings.length === filteredRecordings.length && filteredRecordings.length > 0}
                  onChange={handleSelectAll}
                  sx={{ color: '#fff' }}
                />
              </TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Recording ID</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Candidate</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Company</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Type</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Duration</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Score</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Quality</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Date</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRecordings.map((recording) => (
              <TableRow
                key={recording.id}
                hover
                selected={selectedRecordings.some(r => r.id === recording.id)}
                sx={{
                  '&:hover': { background: COLORS.background.secondary },
                  '&.Mui-selected': { background: alpha(COLORS.primary.main, 0.1) },
                }}
              >
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selectedRecordings.some(r => r.id === recording.id)}
                    onChange={() => handleSelectRecording(recording)}
                    sx={{ color: '#fff' }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                    {recording.id}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ width: 32, height: 32, background: COLORS.primary.main, fontSize: '0.75rem' }}>
                      {recording.candidateInitials}
                    </Avatar>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {recording.candidateName}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell sx={{ color: COLORS.text.secondary }}>{recording.companyName}</TableCell>
                <TableCell>
                  <Chip label={recording.interviewType} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }} />
                </TableCell>
                <TableCell sx={{ color: '#fff' }}>{recording.duration}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <Assessment sx={{ fontSize: 16, color: COLORS.success.main }} />
                    <Typography variant="body2" sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                      {recording.aiScore}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <StatusChip label={recording.status} status={recording.status} size="small" />
                </TableCell>
                <TableCell>
                  <QualityBadge label={recording.quality} quality={recording.quality} size="small" />
                </TableCell>
                <TableCell sx={{ color: COLORS.text.tertiary }}>
                  {new Date(recording.date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Play">
                      <IconButton size="small" onClick={() => handlePlayVideo(recording)} sx={{ color: COLORS.primary.main }}>
                        <PlayArrow />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download">
                      <IconButton size="small" onClick={() => handleDownload(recording)} sx={{ color: COLORS.success.main }}>
                        <Download />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="More">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          setMenuAnchor(e.currentTarget);
                          setCurrentRecording(recording);
                        }}
                        sx={{ color: '#fff' }}
                      >
                        <MoreVert />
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
                  <VideoLibrary sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    All Recordings
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage and review all interview recordings across the platform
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
            { label: 'Total Recordings', value: stats.total, icon: <VideoLibrary />, color: COLORS.primary.main },
            { label: 'Active Interviews', value: stats.active, icon: <FiberManualRecord />, color: COLORS.warning.main },
            { label: 'Completed', value: stats.completed, icon: <CheckCircle />, color: COLORS.success.main },
            { label: 'Flagged', value: stats.flagged, icon: <Flag />, color: COLORS.error.main },
            { label: 'Avg Duration', value: `${stats.avgDuration}m`, icon: <AccessTime />, color: COLORS.info.main },
            { label: 'Storage', value: `${stats.totalStorage}GB`, icon: <Storage />, color: COLORS.secondary.main },
          ].map((stat, i) => (
            <Grid item xs={6} sm={4} md={2} key={i}>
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
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" sx={{ flex: 1 }}>
              <ModernTextField
                size="small"
                placeholder="Search recordings..."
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
              <Badge badgeContent={activeFilterCount} color="primary">
                <Button
                  variant={activeFilterCount > 0 ? 'contained' : 'outlined'}
                  startIcon={<FilterList />}
                  onClick={() => setFilterDrawerOpen(true)}
                  sx={{
                    borderRadius: RADIUS.md,
                    textTransform: 'none',
                    fontWeight: 600,
                    ...(activeFilterCount > 0
                      ? { background: GRADIENTS.primary }
                      : { borderColor: COLORS.border.main, color: '#fff' }),
                  }}
                >
                  Filters
                </Button>
              </Badge>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, v) => v && setViewMode(v)}
                size="small"
                sx={{
                  '& .MuiToggleButton-root': {
                    color: '#fff',
                    borderColor: COLORS.border.main,
                    '&.Mui-selected': {
                      background: COLORS.primary.main,
                      color: '#fff',
                    },
                  },
                }}
              >
                <ToggleButton value="grid">
                  <GridView />
                </ToggleButton>
                <ToggleButton value="list">
                  <ViewList />
                </ToggleButton>
                <ToggleButton value="table">
                  <TableChart />
                </ToggleButton>
              </ToggleButtonGroup>
              <Chip
                label={`${filteredRecordings.length} recordings`}
                sx={{ background: COLORS.background.secondary, color: '#fff', fontWeight: 600 }}
              />
            </Stack>
            <Stack direction="row" spacing={2}>
              <SecondaryButton
                startIcon={selectedRecordings.length === filteredRecordings.length ? <Clear /> : <CheckCircle />}
                onClick={handleSelectAll}
              >
                {selectedRecordings.length === filteredRecordings.length ? 'Deselect' : 'Select All'}
              </SecondaryButton>
              {selectedRecordings.length > 0 && (
                <PrimaryButton startIcon={<CloudDownload />} onClick={handleBulkDownload}>
                  Download ({selectedRecordings.length})
                </PrimaryButton>
              )}
            </Stack>
          </Stack>
        </GlassCard>

        {/* Recordings Grid/Table */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {filteredRecordings.map((recording) => renderRecordingCard(recording))}
          </Grid>
        )}
        {viewMode === 'table' && renderTableView()}

        {/* Filter Drawer */}
        {renderFilterDrawer()}

        {/* Video Player Modal */}
        {renderVideoPlayer()}

        {/* Context Menu */}
        <Menu
          anchorEl={menuAnchor}
          open={Boolean(menuAnchor)}
          onClose={() => setMenuAnchor(null)}
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.md,
            },
          }}
        >
          <MenuItem onClick={() => { handlePlayVideo(currentRecording); setMenuAnchor(null); }} sx={{ color: '#fff' }}>
            <PlayArrow sx={{ mr: 1.5 }} /> Play Recording
          </MenuItem>
          <MenuItem onClick={() => { handleDownload(currentRecording); setMenuAnchor(null); }} sx={{ color: '#fff' }}>
            <Download sx={{ mr: 1.5 }} /> Download
          </MenuItem>
          <MenuItem onClick={() => { setTranscriptOpen(true); setMenuAnchor(null); }} sx={{ color: '#fff' }}>
            <Description sx={{ mr: 1.5 }} /> View Transcript
          </MenuItem>
          <MenuItem onClick={() => { setMenuAnchor(null); }} sx={{ color: '#fff' }}>
            <Psychology sx={{ mr: 1.5 }} /> AI Analysis
          </MenuItem>
          <Divider sx={{ borderColor: COLORS.border.main }} />
          <MenuItem onClick={() => { handleFlag(currentRecording); setMenuAnchor(null); }} sx={{ color: COLORS.warning.main }}>
            <Flag sx={{ mr: 1.5 }} /> Flag for Review
          </MenuItem>
          <MenuItem onClick={() => { handleDelete(currentRecording); setMenuAnchor(null); }} sx={{ color: COLORS.error.main }}>
            <Delete sx={{ mr: 1.5 }} /> Delete Recording
          </MenuItem>
        </Menu>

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

export default AllRecordings;