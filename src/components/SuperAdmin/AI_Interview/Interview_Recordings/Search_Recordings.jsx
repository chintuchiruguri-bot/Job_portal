/**
 * ============================================================
 * 🔍 SEARCH RECORDINGS - SUPER ADMIN AI INTERVIEWS
 * ============================================================
 * Advanced search interface with:
 * - Basic search (single query)
 * - Advanced search (multiple criteria)
 * - Transcript search (keyword/phrase/semantic)
 * - Saved searches functionality
 * - Search filters and facets
 * - Results ranking and relevance
 * - Export search results
 * - Search analytics
 * ============================================================
 */

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, TextField, InputAdornment, Badge, Accordion, AccordionSummary,
  AccordionDetails, Divider, List, ListItem, ListItemText, ListItemAvatar,
  Tooltip, Card, CardContent, CardActions, Alert, AlertTitle, Snackbar,
  Dialog, DialogTitle, DialogContent, DialogActions, ToggleButtonGroup,
  ToggleButton, FormControl, InputLabel, Select, MenuItem, Checkbox,
  FormControlLabel, Autocomplete, Tabs, Tab, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, LinearProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Search, TrendingUp, History, Bookmark, Close, ExpandMore, FilterList,
  PlayArrow, Download, Visibility, CalendarToday, AccessTime, Person,
  Business, Category, Assessment, Psychology, Videocam, CloudDownload,
  Delete, Edit, Share, Star, StarBorder, Refresh, Clear, SaveAlt,
  LocalOffer, Speed, HighQuality, GridView, ViewList, TableChart,
  ArrowUpward, ArrowDownward, InsertChart, QueryBuilder, SearchOff,
  Autorenew, CheckCircle, Info, Timeline, Description, Tune, Science,
} from '@mui/icons-material';

// Design System (Same as previous files)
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

const SearchBarContainer = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  padding: '32px',
  border: `1px solid ${COLORS.border.main}`,
  marginBottom: '24px',
});

const GiantSearchBox = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: RADIUS.lg,
    background: COLORS.background.secondary,
    color: '#fff',
    fontSize: '1.25rem',
    padding: '8px',
    '& fieldset': { borderColor: COLORS.border.main, borderWidth: 2 },
    '&:hover fieldset': { borderColor: COLORS.primary.light },
    '&.Mui-focused fieldset': {
      borderColor: COLORS.primary.main,
      borderWidth: 2,
      boxShadow: `0 0 0 4px ${alpha(COLORS.primary.main, 0.1)}`,
    },
  },
  '& .MuiInputBase-input': {
    color: '#fff',
    fontSize: '1.25rem',
    padding: '16px 20px',
    '&::placeholder': { color: COLORS.text.tertiary },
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

const ResultCard = styled(Card)(({ relevance }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  border: `2px solid ${COLORS.border.main}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&::before': relevance >= 90 ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: GRADIENTS.success,
  } : {},
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: COLORS.primary.light,
    boxShadow: `0 12px 24px ${alpha(COLORS.primary.main, 0.15)}`,
  },
}));

const RelevanceBadge = styled(Chip)(({ relevance }) => {
  const getColor = () => {
    if (relevance >= 90) return COLORS.success.main;
    if (relevance >= 75) return COLORS.info.main;
    if (relevance >= 60) return COLORS.warning.main;
    return COLORS.error.main;
  };
  const color = getColor();
  
  return {
    height: 24,
    borderRadius: RADIUS.sm,
    fontWeight: 700,
    fontSize: '0.7rem',
    background: alpha(color, 0.15),
    color: color,
    border: `1px solid ${alpha(color, 0.3)}`,
  };
});

const SavedSearchCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.md,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
    background: alpha(COLORS.primary.main, 0.05),
    transform: 'translateX(4px)',
  },
});

const SearchTypeTab = styled(Button)(({ active }) => ({
  borderRadius: RADIUS.md,
  padding: '12px 24px',
  textTransform: 'none',
  fontWeight: 600,
  border: `2px solid ${active ? COLORS.primary.main : COLORS.border.main}`,
  background: active ? alpha(COLORS.primary.main, 0.1) : 'transparent',
  color: active ? COLORS.primary.main : '#fff',
  '&:hover': {
    borderColor: COLORS.primary.main,
    background: alpha(COLORS.primary.main, 0.05),
  },
}));

const HighlightedText = styled('span')(({ highlight }) => ({
  background: highlight ? alpha(COLORS.warning.main, 0.3) : 'transparent',
  color: highlight ? COLORS.warning.light : 'inherit',
  fontWeight: highlight ? 700 : 400,
  padding: highlight ? '2px 4px' : 0,
  borderRadius: 4,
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

// Mock Data
const generateMockResults = (searchQuery) => {
  const candidates = ['Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Sneha Reddy', 'Vikram Singh'];
  const companies = ['TCS', 'Infosys', 'Wipro', 'Google', 'Microsoft', 'Amazon'];
  const types = ['Document-Based', 'AI-Powered', 'Live Video'];
  
  return Array.from({ length: 15 }, (_, i) => ({
    id: `REC-2024-${String(i + 1).padStart(4, '0')}`,
    candidateName: candidates[Math.floor(Math.random() * candidates.length)],
    candidateInitials: candidates[Math.floor(Math.random() * candidates.length)].split(' ').map(n => n[0]).join(''),
    companyName: companies[Math.floor(Math.random() * companies.length)],
    interviewType: types[Math.floor(Math.random() * types.length)],
    difficulty: ['Basic', 'Intermediate', 'Advanced'][Math.floor(Math.random() * 3)],
    duration: `${Math.floor(Math.random() * 60) + 15}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    aiScore: parseFloat((Math.random() * 4 + 6).toFixed(1)),
    relevance: Math.floor(Math.random() * 40) + 60, // 60-100%
    matchedFields: ['Candidate Name', 'Transcript', 'Interview Type'][Math.floor(Math.random() * 3)],
    transcriptSnippet: `...${searchQuery || 'React'} development experience with focus on component architecture and state management...`,
    highlights: searchQuery ? [searchQuery] : ['React'],
  }));
};

const SAVED_SEARCHES = [
  {
    id: 1,
    name: 'High Score Technical Interviews',
    query: 'Technical interviews with score > 8.5',
    filters: { type: 'AI-Powered', scoreMin: 8.5 },
    createdAt: '2024-12-20',
    resultsCount: 142,
  },
  {
    id: 2,
    name: 'Last Week - TCS Candidates',
    query: 'TCS interviews from last 7 days',
    filters: { company: 'TCS', dateRange: 7 },
    createdAt: '2024-12-18',
    resultsCount: 28,
  },
  {
    id: 3,
    name: 'Flagged for Review',
    query: 'All flagged recordings pending review',
    filters: { flagged: true, status: 'pending' },
    createdAt: '2024-12-15',
    resultsCount: 5,
  },
];

const RECENT_SEARCHES = [
  'Senior React Developer',
  'Python Backend Engineer',
  'Machine Learning interviews',
  'TCS technical rounds',
  'High score candidates',
];

// Main Component
const SearchRecordings = () => {
  const [searchMode, setSearchMode] = useState('basic'); // basic, advanced, transcript
  const [basicQuery, setBasicQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [saveSearchOpen, setSaveSearchOpen] = useState(false);
  const [newSearchName, setNewSearchName] = useState('');

  // Advanced Search Filters
  const [advancedFilters, setAdvancedFilters] = useState({
    candidateName: '',
    candidateEmail: '',
    companyName: [],
    interviewType: [],
    difficulty: [],
    dateFrom: null,
    dateTo: null,
    scoreMin: 0,
    scoreMax: 10,
    durationMin: 0,
    durationMax: 120,
  });

  // Transcript Search
  const [transcriptQuery, setTranscriptQuery] = useState('');
  const [transcriptSearchType, setTranscriptSearchType] = useState('keyword'); // keyword, phrase, semantic

  // Statistics
  const stats = useMemo(() => {
    return {
      totalResults: searchResults.length,
      avgRelevance: searchResults.length > 0 ? Math.floor(searchResults.reduce((acc, r) => acc + r.relevance, 0) / searchResults.length) : 0,
      highRelevance: searchResults.filter(r => r.relevance >= 90).length,
      savedSearches: SAVED_SEARCHES.length,
    };
  }, [searchResults]);

  // Handlers
  const handleBasicSearch = useCallback(() => {
    if (!basicQuery.trim()) {
      setSnackbar({ open: true, message: 'Please enter a search query', severity: 'warning' });
      return;
    }
    setIsSearching(true);
    setTimeout(() => {
      const results = generateMockResults(basicQuery);
      setSearchResults(results);
      setIsSearching(false);
      setSnackbar({ open: true, message: `Found ${results.length} results`, severity: 'success' });
    }, 1000);
  }, [basicQuery]);

  const handleAdvancedSearch = useCallback(() => {
    setIsSearching(true);
    setTimeout(() => {
      const results = generateMockResults('advanced');
      setSearchResults(results);
      setIsSearching(false);
      setSnackbar({ open: true, message: `Found ${results.length} results`, severity: 'success' });
    }, 1500);
  }, [advancedFilters]);

  const handleTranscriptSearch = useCallback(() => {
    if (!transcriptQuery.trim()) {
      setSnackbar({ open: true, message: 'Please enter transcript search query', severity: 'warning' });
      return;
    }
    setIsSearching(true);
    setTimeout(() => {
      const results = generateMockResults(transcriptQuery);
      setSearchResults(results);
      setIsSearching(false);
      setSnackbar({ open: true, message: `Found ${results.length} transcript matches`, severity: 'success' });
    }, 1200);
  }, [transcriptQuery, transcriptSearchType]);

  const handleSaveSearch = () => {
    if (!newSearchName.trim()) {
      setSnackbar({ open: true, message: 'Please enter a name for this search', severity: 'warning' });
      return;
    }
    setSnackbar({ open: true, message: `Search saved as "${newSearchName}"`, severity: 'success' });
    setSaveSearchOpen(false);
    setNewSearchName('');
  };

  const handleLoadSavedSearch = (search) => {
    setBasicQuery(search.query);
    setSnackbar({ open: true, message: `Loaded saved search: ${search.name}`, severity: 'info' });
  };

  const handleClearSearch = () => {
    setBasicQuery('');
    setTranscriptQuery('');
    setSearchResults([]);
    setAdvancedFilters({
      candidateName: '',
      candidateEmail: '',
      companyName: [],
      interviewType: [],
      difficulty: [],
      dateFrom: null,
      dateTo: null,
      scoreMin: 0,
      scoreMax: 10,
      durationMin: 0,
      durationMax: 120,
    });
  };

  const sortedResults = useMemo(() => {
    let sorted = [...searchResults];
    if (sortBy === 'relevance') {
      sorted.sort((a, b) => b.relevance - a.relevance);
    } else if (sortBy === 'date') {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'score') {
      sorted.sort((a, b) => b.aiScore - a.aiScore);
    }
    return sorted;
  }, [searchResults, sortBy]);

  // Render Result Card
  const renderResultCard = (result) => (
    <Grid item xs={12} sm={6} md={4} key={result.id}>
      <ResultCard relevance={result.relevance}>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar sx={{ width: 40, height: 40, background: COLORS.primary.main }}>
                  {result.candidateInitials}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700 }}>
                    {result.id}
                  </Typography>
                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                    {new Date(result.date).toLocaleDateString()}
                  </Typography>
                </Box>
              </Stack>
              <RelevanceBadge label={`${result.relevance}%`} relevance={result.relevance} size="small" />
            </Stack>

            <Divider sx={{ borderColor: COLORS.border.main }} />

            <Stack spacing={1}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Person sx={{ fontSize: 14, color: COLORS.text.tertiary }} />
                <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                  {result.candidateName}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Business sx={{ fontSize: 14, color: COLORS.text.tertiary }} />
                <Typography variant="caption" sx={{ color: COLORS.text.secondary }}>
                  {result.companyName}
                </Typography>
              </Stack>
            </Stack>

            <Paper sx={{ p: 1.5, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}` }}>
              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                MATCHED IN: {result.matchedFields}
              </Typography>
              <Typography variant="caption" sx={{ color: COLORS.text.secondary, fontStyle: 'italic', lineHeight: 1.4 }}>
                {result.transcriptSnippet}
              </Typography>
            </Paper>

            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip label={result.interviewType} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontSize: '0.7rem' }} />
              <Chip label={result.difficulty} size="small" sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontSize: '0.7rem' }} />
              <Chip label={`${result.aiScore}/10`} size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontSize: '0.7rem' }} />
            </Stack>
          </Stack>
        </CardContent>
        <CardActions sx={{ p: 2, pt: 0 }}>
          <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
            <Tooltip title="Play">
              <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                <PlayArrow />
              </IconButton>
            </Tooltip>
            <Tooltip title="Download">
              <IconButton size="small" sx={{ color: COLORS.success.main }}>
                <Download />
              </IconButton>
            </Tooltip>
            <Tooltip title="View Details">
              <IconButton size="small" sx={{ color: COLORS.info.main }}>
                <Visibility />
              </IconButton>
            </Tooltip>
          </Stack>
        </CardActions>
      </ResultCard>
    </Grid>
  );

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Search sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Search Recordings
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Advanced search with multiple criteria and transcript analysis
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Clear />} onClick={handleClearSearch}>
                  Clear
                </SecondaryButton>
                <PrimaryButton startIcon={<SaveAlt />} onClick={() => setSaveSearchOpen(true)}>
                  Save Search
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Search Mode Selector */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            <SearchTypeTab
              active={searchMode === 'basic'}
              onClick={() => setSearchMode('basic')}
              startIcon={<Search />}
            >
              Basic Search
            </SearchTypeTab>
            <SearchTypeTab
              active={searchMode === 'advanced'}
              onClick={() => setSearchMode('advanced')}
              startIcon={<Tune />}
            >
              Advanced Search
            </SearchTypeTab>
            <SearchTypeTab
              active={searchMode === 'transcript'}
              onClick={() => setSearchMode('transcript')}
              startIcon={<Description />}
            >
              Transcript Search
            </SearchTypeTab>
          </Stack>
        </GlassCard>

        {/* Basic Search */}
        {searchMode === 'basic' && (
          <SearchBarContainer sx={{ animation: `${fadeIn} 0.4s ease-out` }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
                  Quick Search
                </Typography>
                <Stack direction="row" spacing={2}>
                  <GiantSearchBox
                    fullWidth
                    placeholder="Search by Recording ID, Candidate Name, Company, Skills..."
                    value={basicQuery}
                    onChange={(e) => setBasicQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleBasicSearch()}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search sx={{ fontSize: 28, color: COLORS.primary.main }} />
                        </InputAdornment>
                      ),
                      endAdornment: basicQuery && (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setBasicQuery('')} sx={{ color: COLORS.text.tertiary }}>
                            <Close />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                  <PrimaryButton
                    onClick={handleBasicSearch}
                    disabled={isSearching}
                    sx={{ minWidth: 140, height: 72 }}
                  >
                    {isSearching ? <Autorenew sx={{ animation: `spin 1s linear infinite`, '@keyframes spin': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } } }} /> : 'Search'}
                  </PrimaryButton>
                </Stack>
              </Box>

              {/* Recent Searches */}
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <History sx={{ fontSize: 18, color: COLORS.text.tertiary }} />
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary }}>
                      Recent Searches
                    </Typography>
                  </Stack>
                </Stack>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {RECENT_SEARCHES.map((term, i) => (
                    <Chip
                      key={i}
                      label={term}
                      onClick={() => setBasicQuery(term)}
                      sx={{
                        background: COLORS.background.secondary,
                        color: COLORS.text.secondary,
                        border: `1px solid ${COLORS.border.main}`,
                        '&:hover': { borderColor: COLORS.primary.main, color: COLORS.primary.main },
                      }}
                    />
                  ))}
                </Stack>
              </Box>

              {/* Saved Searches */}
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Bookmark sx={{ fontSize: 18, color: COLORS.text.tertiary }} />
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary }}>
                      Saved Searches
                    </Typography>
                  </Stack>
                </Stack>
                <Grid container spacing={2}>
                  {SAVED_SEARCHES.map((search) => (
                    <Grid item xs={12} md={4} key={search.id}>
                      <SavedSearchCard onClick={() => handleLoadSavedSearch(search)}>
                        <Stack spacing={1}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography sx={{ color: '#fff', fontWeight: 600 }}>{search.name}</Typography>
                            <Star sx={{ fontSize: 18, color: COLORS.warning.main }} />
                          </Stack>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {search.query}
                          </Typography>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Chip
                              label={`${search.resultsCount} results`}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontSize: '0.7rem' }}
                            />
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {new Date(search.createdAt).toLocaleDateString()}
                            </Typography>
                          </Stack>
                        </Stack>
                      </SavedSearchCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Stack>
          </SearchBarContainer>
        )}

        {/* Advanced Search */}
        {searchMode === 'advanced' && (
          <SearchBarContainer sx={{ animation: `${fadeIn} 0.4s ease-out` }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 3, fontWeight: 700 }}>
              Advanced Search Criteria
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Stack spacing={2.5}>
                  <ModernTextField
                    fullWidth
                    label="Candidate Name"
                    value={advancedFilters.candidateName}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, candidateName: e.target.value })}
                  />
                  <ModernTextField
                    fullWidth
                    label="Candidate Email"
                    value={advancedFilters.candidateEmail}
                    onChange={(e) => setAdvancedFilters({ ...advancedFilters, candidateEmail: e.target.value })}
                  />
                  <Autocomplete
                    multiple
                    options={['TCS', 'Infosys', 'Wipro', 'Google', 'Microsoft', 'Amazon']}
                    value={advancedFilters.companyName}
                    onChange={(e, v) => setAdvancedFilters({ ...advancedFilters, companyName: v })}
                    renderInput={(params) => <ModernTextField {...params} label="Company" />}
                  />
                  <Autocomplete
                    multiple
                    options={['Document-Based', 'AI-Powered', 'Live Video']}
                    value={advancedFilters.interviewType}
                    onChange={(e, v) => setAdvancedFilters({ ...advancedFilters, interviewType: v })}
                    renderInput={(params) => <ModernTextField {...params} label="Interview Type" />}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} md={6}>
                <Stack spacing={2.5}>
                  <Autocomplete
                    multiple
                    options={['Basic', 'Intermediate', 'Advanced']}
                    value={advancedFilters.difficulty}
                    onChange={(e, v) => setAdvancedFilters({ ...advancedFilters, difficulty: v })}
                    renderInput={(params) => <ModernTextField {...params} label="Difficulty Level" />}
                  />
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      AI Score Range: {advancedFilters.scoreMin} - {advancedFilters.scoreMax}
                    </Typography>
                    <Box sx={{ px: 2 }}>
                      <Box
                        component="div"
                        sx={{
                          width: '100%',
                          height: 8,
                          background: COLORS.background.secondary,
                          borderRadius: 4,
                          position: 'relative',
                        }}
                      />
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary, mb: 1, display: 'block' }}>
                      Duration Range: {advancedFilters.durationMin} - {advancedFilters.durationMax} min
                    </Typography>
                    <Box sx={{ px: 2 }}>
                      <Box
                        component="div"
                        sx={{
                          width: '100%',
                          height: 8,
                          background: COLORS.background.secondary,
                          borderRadius: 4,
                        }}
                      />
                    </Box>
                  </Box>
                  <Stack direction="row" spacing={2}>
                    <ModernTextField fullWidth label="Date From" type="date" InputLabelProps={{ shrink: true }} />
                    <ModernTextField fullWidth label="Date To" type="date" InputLabelProps={{ shrink: true }} />
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
            <Stack direction="row" spacing={2} sx={{ mt: 3 }} justifyContent="flex-end">
              <SecondaryButton onClick={handleClearSearch}>Clear Filters</SecondaryButton>
              <PrimaryButton onClick={handleAdvancedSearch} startIcon={<Search />} disabled={isSearching}>
                {isSearching ? 'Searching...' : 'Search'}
              </PrimaryButton>
            </Stack>
          </SearchBarContainer>
        )}

        {/* Transcript Search */}
        {searchMode === 'transcript' && (
          <SearchBarContainer sx={{ animation: `${fadeIn} 0.4s ease-out` }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2, fontWeight: 700 }}>
                  Search Within Transcripts
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                  <GiantSearchBox
                    fullWidth
                    placeholder="Enter keywords, phrases, or questions to search in transcripts..."
                    value={transcriptQuery}
                    onChange={(e) => setTranscriptQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleTranscriptSearch()}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Description sx={{ fontSize: 28, color: COLORS.secondary.main }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <PrimaryButton
                    onClick={handleTranscriptSearch}
                    disabled={isSearching}
                    sx={{ minWidth: 140, height: 72 }}
                  >
                    {isSearching ? 'Searching...' : 'Search'}
                  </PrimaryButton>
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 1.5 }}>
                  Search Type
                </Typography>
                <Stack direction="row" spacing={2}>
                  {[
                    { value: 'keyword', label: 'Keyword Match', icon: <LocalOffer />, desc: 'Find exact keyword matches' },
                    { value: 'phrase', label: 'Phrase Search', icon: <Description />, desc: 'Search for exact phrases' },
                    { value: 'semantic', label: 'Semantic Search', icon: <Science />, desc: 'AI-powered meaning search' },
                  ].map((type) => (
                    <Paper
                      key={type.value}
                      onClick={() => setTranscriptSearchType(type.value)}
                      sx={{
                        flex: 1,
                        p: 2,
                        cursor: 'pointer',
                        background: transcriptSearchType === type.value ? alpha(COLORS.secondary.main, 0.1) : COLORS.background.secondary,
                        border: `2px solid ${transcriptSearchType === type.value ? COLORS.secondary.main : COLORS.border.main}`,
                        '&:hover': { borderColor: COLORS.secondary.main },
                      }}
                    >
                      <Stack spacing={1} alignItems="center" textAlign="center">
                        <Avatar sx={{ background: alpha(COLORS.secondary.main, 0.2), color: COLORS.secondary.main }}>
                          {type.icon}
                        </Avatar>
                        <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600 }}>
                          {type.label}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {type.desc}
                        </Typography>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </SearchBarContainer>
        )}

        {/* Statistics */}
        {searchResults.length > 0 && (
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {[
              { label: 'Results Found', value: stats.totalResults, icon: <Search />, color: COLORS.primary.main },
              { label: 'Avg Relevance', value: `${stats.avgRelevance}%`, icon: <TrendingUp />, color: COLORS.success.main },
              { label: 'High Match', value: stats.highRelevance, icon: <Star />, color: COLORS.warning.main },
              { label: 'Search Time', value: '0.8s', icon: <Speed />, color: COLORS.info.main },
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
        )}

        {/* Results Toolbar */}
        {searchResults.length > 0 && (
          <GlassCard sx={{ p: 3, mb: 3 }}>
            <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} alignItems={{ lg: 'center' }} justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>Sort by:</Typography>
                <ToggleButtonGroup
                  value={sortBy}
                  exclusive
                  onChange={(e, v) => v && setSortBy(v)}
                  size="small"
                  sx={{
                    '& .MuiToggleButton-root': {
                      color: '#fff',
                      borderColor: COLORS.border.main,
                      textTransform: 'none',
                      '&.Mui-selected': { background: COLORS.primary.main, color: '#fff' },
                    },
                  }}
                >
                  <ToggleButton value="relevance">Relevance</ToggleButton>
                  <ToggleButton value="date">Date</ToggleButton>
                  <ToggleButton value="score">Score</ToggleButton>
                </ToggleButtonGroup>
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
                  <ToggleButton value="grid"><GridView /></ToggleButton>
                  <ToggleButton value="list"><ViewList /></ToggleButton>
                  <ToggleButton value="table"><TableChart /></ToggleButton>
                </ToggleButtonGroup>
              </Stack>
              <SecondaryButton startIcon={<CloudDownload />}>
                Export Results
              </SecondaryButton>
            </Stack>
          </GlassCard>
        )}

        {/* Search Results */}
        {isSearching ? (
          <GlassCard sx={{ p: 8, textAlign: 'center' }}>
            <Autorenew sx={{ fontSize: 64, color: COLORS.primary.main, animation: `spin 1s linear infinite`, '@keyframes spin': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } }, mb: 2 }} />
            <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
              Searching...
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
              Analyzing {searchMode === 'transcript' ? 'transcripts' : 'recordings'}...
            </Typography>
            <LinearProgress sx={{ mt: 3, borderRadius: 4, height: 6 }} />
          </GlassCard>
        ) : searchResults.length > 0 ? (
          <Grid container spacing={3}>
            {sortedResults.map((result) => renderResultCard(result))}
          </Grid>
        ) : basicQuery || Object.values(advancedFilters).some(v => v && v.length > 0) || transcriptQuery ? (
          <GlassCard sx={{ p: 8, textAlign: 'center' }}>
            <SearchOff sx={{ fontSize: 64, color: COLORS.text.tertiary, mb: 2 }} />
            <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
              No Results Found
            </Typography>
            <Typography variant="body2" sx={{ color: COLORS.text.tertiary, mb: 3 }}>
              Try adjusting your search criteria or use different keywords
            </Typography>
            <SecondaryButton onClick={handleClearSearch}>Clear Search</SecondaryButton>
          </GlassCard>
        ) : null}

        {/* Save Search Dialog */}
        <Dialog
          open={saveSearchOpen}
          onClose={() => setSaveSearchOpen(false)}
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              borderRadius: RADIUS.xl,
              border: `1px solid ${COLORS.border.main}`,
            },
          }}
        >
          <DialogTitle sx={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
              Save Search
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ p: 3 }}>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <ModernTextField
                fullWidth
                label="Search Name"
                placeholder="e.g., High Score Technical Interviews"
                value={newSearchName}
                onChange={(e) => setNewSearchName(e.target.value)}
              />
              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                <AlertTitle>Current Search</AlertTitle>
                {basicQuery || transcriptQuery || 'Advanced search with multiple filters'}
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
            <SecondaryButton onClick={() => setSaveSearchOpen(false)}>Cancel</SecondaryButton>
            <PrimaryButton onClick={handleSaveSearch} startIcon={<SaveAlt />}>
              Save Search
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

export default SearchRecordings;