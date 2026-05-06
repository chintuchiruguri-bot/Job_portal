// ================================================================
// ROUND CONFIGURATION COMPONENT
// Multi-round interview process configuration
// Features: Round setup, Scoring, Interviewers, Pass/Fail criteria
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  Grid,
  Chip,
  Divider,
  Card,
  CardContent,
  Avatar,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Collapse,
  Switch,
  FormControlLabel,
  Slider,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Tooltip,
  Badge,
  AvatarGroup,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
  ExpandMore as ExpandIcon,
  ExpandLess as CollapseIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Person as PersonIcon,
  Timer as TimerIcon,
  Assessment as AssessmentIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Save as SaveIcon,
  Close as CloseIcon,
  ContentCopy as CopyIcon,
  Visibility as ViewIcon,
  VisibilityOff as HideIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  PlayArrow as PlayIcon,
  ArrowUpward as UpIcon,
  ArrowDownward as DownIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha, keyframes } from '@mui/material/styles';

// Professional Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8c9eff',
      dark: '#5568d3',
    },
    secondary: {
      main: '#764ba2',
    },
    success: {
      main: '#10b981',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ef4444',
    },
    info: {
      main: '#3b82f6',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const RoundCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  border: `2px solid ${alpha(theme.palette.divider, 0.1)}`,
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.4s ease-out`,
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const RoundHeader = styled(Box)(({ theme, active }) => ({
  background: active
    ? `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
    : alpha(theme.palette.divider, 0.05),
  color: active ? 'white' : theme.palette.text.primary,
  padding: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: active
      ? `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.main} 100%)`
      : alpha(theme.palette.divider, 0.1),
  },
}));

const ScoreBadge = styled(Chip)(({ theme, score }) => {
  const getColor = () => {
    if (score >= 80) return theme.palette.success.main;
    if (score >= 60) return theme.palette.info.main;
    if (score >= 40) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  return {
    backgroundColor: alpha(getColor(), 0.1),
    color: getColor(),
    border: `2px solid ${getColor()}`,
    fontWeight: 700,
  };
});

// Mock Data
const mockInterviewers = [
  { id: 1, name: 'Alice Williams', role: 'Technical Lead', avatar: null },
  { id: 2, name: 'Bob Martinez', role: 'Senior Developer', avatar: null },
  { id: 3, name: 'Carol Davis', role: 'HR Manager', avatar: null },
  { id: 4, name: 'David Brown', role: 'Engineering Manager', avatar: null },
];

const roundTemplates = [
  {
    name: 'Technical Screening',
    type: 'technical',
    duration: 60,
    description: 'Initial technical assessment covering basic coding and problem-solving',
    passingScore: 70,
  },
  {
    name: 'System Design',
    type: 'technical',
    duration: 90,
    description: 'Architecture and system design discussion',
    passingScore: 75,
  },
  {
    name: 'Behavioral Interview',
    type: 'behavioral',
    duration: 45,
    description: 'Cultural fit and behavioral assessment',
    passingScore: 65,
  },
  {
    name: 'Final Round',
    type: 'final',
    duration: 60,
    description: 'Final evaluation with senior management',
    passingScore: 80,
  },
];

const RoundConfiguration = ({ jobId, onSave }) => {
  // State
  const [rounds, setRounds] = useState([
    {
      id: 1,
      name: 'Round 1: Technical Screening',
      type: 'technical',
      order: 1,
      duration: 60,
      description: 'Initial technical assessment',
      passingScore: 70,
      interviewers: [1, 2],
      scoringCriteria: [
        { id: 1, name: 'Technical Knowledge', weight: 40 },
        { id: 2, name: 'Problem Solving', weight: 30 },
        { id: 3, name: 'Code Quality', weight: 30 },
      ],
      isRequired: true,
      isActive: true,
      autoAdvance: false,
      sendFeedback: true,
    },
  ]);

  const [expandedRound, setExpandedRound] = useState(1);
  const [editingRound, setEditingRound] = useState(null);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [roundToDelete, setRoundToDelete] = useState(null);

  // Handlers
  const handleAddRound = () => {
    const newRound = {
      id: Date.now(),
      name: `Round ${rounds.length + 1}`,
      type: 'technical',
      order: rounds.length + 1,
      duration: 60,
      description: '',
      passingScore: 70,
      interviewers: [],
      scoringCriteria: [
        { id: 1, name: 'Technical Skills', weight: 50 },
        { id: 2, name: 'Communication', weight: 50 },
      ],
      isRequired: true,
      isActive: true,
      autoAdvance: false,
      sendFeedback: true,
    };
    setRounds([...rounds, newRound]);
    setExpandedRound(newRound.id);
  };

  const handleAddFromTemplate = (template) => {
    const newRound = {
      id: Date.now(),
      name: template.name,
      type: template.type,
      order: rounds.length + 1,
      duration: template.duration,
      description: template.description,
      passingScore: template.passingScore,
      interviewers: [],
      scoringCriteria: [
        { id: 1, name: 'Technical Skills', weight: 50 },
        { id: 2, name: 'Communication', weight: 50 },
      ],
      isRequired: true,
      isActive: true,
      autoAdvance: false,
      sendFeedback: true,
    };
    setRounds([...rounds, newRound]);
    setTemplateDialogOpen(false);
    setExpandedRound(newRound.id);
  };

  const handleUpdateRound = (roundId, field, value) => {
    setRounds(rounds.map(round =>
      round.id === roundId ? { ...round, [field]: value } : round
    ));
  };

  const handleDeleteRound = (roundId) => {
    setRounds(rounds.filter(round => round.id !== roundId));
    setDeleteDialogOpen(false);
    setRoundToDelete(null);
  };

  const handleMoveRound = (roundId, direction) => {
    const index = rounds.findIndex(r => r.id === roundId);
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === rounds.length - 1)
    ) {
      return;
    }

    const newRounds = [...rounds];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newRounds[index], newRounds[targetIndex]] = [newRounds[targetIndex], newRounds[index]];
    
    // Update order
    newRounds.forEach((round, idx) => {
      round.order = idx + 1;
    });

    setRounds(newRounds);
  };

  const handleToggleExpanded = (roundId) => {
    setExpandedRound(expandedRound === roundId ? null : roundId);
  };

  const handleAddCriteria = (roundId) => {
    const round = rounds.find(r => r.id === roundId);
    const newCriteria = {
      id: Date.now(),
      name: 'New Criteria',
      weight: 0,
    };
    handleUpdateRound(roundId, 'scoringCriteria', [...round.scoringCriteria, newCriteria]);
  };

  const handleUpdateCriteria = (roundId, criteriaId, field, value) => {
    const round = rounds.find(r => r.id === roundId);
    const updatedCriteria = round.scoringCriteria.map(c =>
      c.id === criteriaId ? { ...c, [field]: value } : c
    );
    handleUpdateRound(roundId, 'scoringCriteria', updatedCriteria);
  };

  const handleDeleteCriteria = (roundId, criteriaId) => {
    const round = rounds.find(r => r.id === roundId);
    const updatedCriteria = round.scoringCriteria.filter(c => c.id !== criteriaId);
    handleUpdateRound(roundId, 'scoringCriteria', updatedCriteria);
  };

  const handleToggleInterviewer = (roundId, interviewerId) => {
    const round = rounds.find(r => r.id === roundId);
    const interviewers = round.interviewers.includes(interviewerId)
      ? round.interviewers.filter(id => id !== interviewerId)
      : [...round.interviewers, interviewerId];
    handleUpdateRound(roundId, 'interviewers', interviewers);
  };

  const handleSave = () => {
    if (onSave) onSave(rounds);
  };

  const getTotalWeight = (criteria) => {
    return criteria.reduce((sum, c) => sum + (c.weight || 0), 0);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Header */}
        <Paper
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
          }}
        >
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Interview Round Configuration
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Configure multiple rounds for your interview process
              </Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setTemplateDialogOpen(true)}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  fontWeight: 700,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                }}
              >
                Add from Template
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddRound}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  fontWeight: 700,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                }}
              >
                Add Custom Round
              </Button>
            </Stack>
          </Stack>
        </Paper>

        {/* Round Summary */}
        <Paper sx={{ p: 3, mb: 3, borderRadius: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" fontWeight={900} sx={{ color: 'primary.main' }}>
                  {rounds.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Rounds
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" fontWeight={900} sx={{ color: 'info.main' }}>
                  {rounds.filter(r => r.isRequired).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Required Rounds
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" fontWeight={900} sx={{ color: 'success.main' }}>
                  {Math.round(rounds.reduce((sum, r) => sum + r.passingScore, 0) / rounds.length)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg. Pass Score
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" fontWeight={900} sx={{ color: 'warning.main' }}>
                  {rounds.reduce((sum, r) => sum + r.duration, 0)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Minutes
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Rounds List */}
        <Stack spacing={2}>
          {rounds.map((round, index) => (
            <RoundCard key={round.id}>
              {/* Round Header */}
              <RoundHeader
                active={expandedRound === round.id}
                onClick={() => handleToggleExpanded(round.id)}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ flex: 1 }}>
                    <Badge badgeContent={round.order} color="secondary">
                      <AssessmentIcon />
                    </Badge>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight={700}>
                        {round.name}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                        <Chip
                          label={round.type}
                          size="small"
                          sx={{
                            bgcolor: expandedRound === round.id ? 'rgba(255,255,255,0.2)' : alpha(theme.palette.primary.main, 0.1),
                            color: expandedRound === round.id ? 'white' : 'primary.main',
                            height: 24,
                          }}
                        />
                        <Chip
                          icon={<TimerIcon sx={{ fontSize: 14 }} />}
                          label={`${round.duration} min`}
                          size="small"
                          sx={{
                            bgcolor: expandedRound === round.id ? 'rgba(255,255,255,0.2)' : alpha(theme.palette.info.main, 0.1),
                            color: expandedRound === round.id ? 'white' : 'info.main',
                            height: 24,
                          }}
                        />
                        <ScoreBadge
                          label={`Pass: ${round.passingScore}%`}
                          size="small"
                          score={round.passingScore}
                        />
                      </Stack>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Move Up">
                      <span>
                        <IconButton
                          size="small"
                          disabled={index === 0}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveRound(round.id, 'up');
                          }}
                          sx={{ color: expandedRound === round.id ? 'white' : 'text.secondary' }}
                        >
                          <UpIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Move Down">
                      <span>
                        <IconButton
                          size="small"
                          disabled={index === rounds.length - 1}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveRound(round.id, 'down');
                          }}
                          sx={{ color: expandedRound === round.id ? 'white' : 'text.secondary' }}
                        >
                          <DownIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Delete Round">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          setRoundToDelete(round.id);
                          setDeleteDialogOpen(true);
                        }}
                        sx={{ color: expandedRound === round.id ? 'white' : 'error.main' }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                    <IconButton size="small" sx={{ color: expandedRound === round.id ? 'white' : 'text.secondary' }}>
                      {expandedRound === round.id ? <CollapseIcon /> : <ExpandIcon />}
                    </IconButton>
                  </Stack>
                </Stack>
              </RoundHeader>

              {/* Round Content */}
              <Collapse in={expandedRound === round.id}>
                <CardContent sx={{ p: 3 }}>
                  <Grid container spacing={3}>
                    {/* Basic Details */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Round Name"
                        value={round.name}
                        onChange={(e) => handleUpdateRound(round.id, 'name', e.target.value)}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Round Type</InputLabel>
                        <Select
                          value={round.type}
                          onChange={(e) => handleUpdateRound(round.id, 'type', e.target.value)}
                          label="Round Type"
                        >
                          <MenuItem value="technical">Technical</MenuItem>
                          <MenuItem value="behavioral">Behavioral</MenuItem>
                          <MenuItem value="system-design">System Design</MenuItem>
                          <MenuItem value="cultural-fit">Cultural Fit</MenuItem>
                          <MenuItem value="hr-screening">HR Screening</MenuItem>
                          <MenuItem value="final">Final Round</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        label="Description"
                        value={round.description}
                        onChange={(e) => handleUpdateRound(round.id, 'description', e.target.value)}
                        placeholder="Describe what this round covers..."
                      />
                    </Grid>

                    {/* Duration & Passing Score */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        type="number"
                        label="Duration (minutes)"
                        value={round.duration}
                        onChange={(e) => handleUpdateRound(round.id, 'duration', parseInt(e.target.value))}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <TimerIcon />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Box>
                        <Typography variant="body2" fontWeight={600} gutterBottom>
                          Passing Score: {round.passingScore}%
                        </Typography>
                        <Slider
                          value={round.passingScore}
                          onChange={(e, value) => handleUpdateRound(round.id, 'passingScore', value)}
                          min={0}
                          max={100}
                          step={5}
                          valueLabelDisplay="auto"
                          marks={[
                            { value: 0, label: '0%' },
                            { value: 50, label: '50%' },
                            { value: 100, label: '100%' },
                          ]}
                        />
                      </Box>
                    </Grid>

                    {/* Scoring Criteria */}
                    <Grid item xs={12}>
                      <Divider sx={{ my: 2 }} />
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Typography variant="h6" fontWeight={700}>
                          Scoring Criteria
                        </Typography>
                        <Button
                          size="small"
                          startIcon={<AddIcon />}
                          onClick={() => handleAddCriteria(round.id)}
                        >
                          Add Criteria
                        </Button>
                      </Stack>

                      <Stack spacing={2}>
                        {round.scoringCriteria.map((criteria) => (
                          <Paper key={criteria.id} sx={{ p: 2, bgcolor: alpha(theme.palette.divider, 0.03) }}>
                            <Grid container spacing={2} alignItems="center">
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  size="small"
                                  label="Criteria Name"
                                  value={criteria.name}
                                  onChange={(e) =>
                                    handleUpdateCriteria(round.id, criteria.id, 'name', e.target.value)
                                  }
                                />
                              </Grid>
                              <Grid item xs={12} sm={4}>
                                <TextField
                                  fullWidth
                                  size="small"
                                  type="number"
                                  label="Weight (%)"
                                  value={criteria.weight}
                                  onChange={(e) =>
                                    handleUpdateCriteria(round.id, criteria.id, 'weight', parseInt(e.target.value))
                                  }
                                  InputProps={{
                                    endAdornment: <InputAdornment position="end">%</InputAdornment>,
                                  }}
                                />
                              </Grid>
                              <Grid item xs={12} sm={2}>
                                <IconButton
                                  size="small"
                                  color="error"
                                  onClick={() => handleDeleteCriteria(round.id, criteria.id)}
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </Grid>
                            </Grid>
                          </Paper>
                        ))}
                        
                        {getTotalWeight(round.scoringCriteria) !== 100 && (
                          <Alert severity="warning">
                            Total weight should be 100%. Current: {getTotalWeight(round.scoringCriteria)}%
                          </Alert>
                        )}
                      </Stack>
                    </Grid>

                    {/* Interviewers */}
                    <Grid item xs={12}>
                      <Divider sx={{ my: 2 }} />
                      <Typography variant="h6" fontWeight={700} gutterBottom>
                        Interviewers ({round.interviewers.length} selected)
                      </Typography>
                      <Grid container spacing={2}>
                        {mockInterviewers.map((interviewer) => (
                          <Grid item xs={12} sm={6} md={3} key={interviewer.id}>
                            <Paper
                              sx={{
                                p: 2,
                                cursor: 'pointer',
                                border: `2px solid ${
                                  round.interviewers.includes(interviewer.id)
                                    ? theme.palette.primary.main
                                    : alpha(theme.palette.divider, 0.1)
                                }`,
                                bgcolor: round.interviewers.includes(interviewer.id)
                                  ? alpha(theme.palette.primary.main, 0.05)
                                  : 'transparent',
                                transition: 'all 0.2s',
                                '&:hover': {
                                  borderColor: theme.palette.primary.main,
                                },
                              }}
                              onClick={() => handleToggleInterviewer(round.id, interviewer.id)}
                            >
                              <Stack direction="row" alignItems="center" spacing={1.5}>
                                <Avatar sx={{ width: 40, height: 40 }}>
                                  {interviewer.name.charAt(0)}
                                </Avatar>
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                  <Typography variant="body2" fontWeight={600} noWrap>
                                    {interviewer.name}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary" noWrap>
                                    {interviewer.role}
                                  </Typography>
                                </Box>
                                {round.interviewers.includes(interviewer.id) && (
                                  <CheckIcon color="primary" />
                                )}
                              </Stack>
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>

                    {/* Settings */}
                    <Grid item xs={12}>
                      <Divider sx={{ my: 2 }} />
                      <Typography variant="h6" fontWeight={700} gutterBottom>
                        Round Settings
                      </Typography>
                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={round.isRequired}
                              onChange={(e) => handleUpdateRound(round.id, 'isRequired', e.target.checked)}
                            />
                          }
                          label="This round is required"
                        />
                        <FormControlLabel
                          control={
                            <Switch
                              checked={round.isActive}
                              onChange={(e) => handleUpdateRound(round.id, 'isActive', e.target.checked)}
                            />
                          }
                          label="Round is active"
                        />
                        <FormControlLabel
                          control={
                            <Switch
                              checked={round.autoAdvance}
                              onChange={(e) => handleUpdateRound(round.id, 'autoAdvance', e.target.checked)}
                            />
                          }
                          label="Auto-advance candidates who pass"
                        />
                        <FormControlLabel
                          control={
                            <Switch
                              checked={round.sendFeedback}
                              onChange={(e) => handleUpdateRound(round.id, 'sendFeedback', e.target.checked)}
                            />
                          }
                          label="Send feedback to candidates"
                        />
                      </Stack>
                    </Grid>
                  </Grid>
                </CardContent>
              </Collapse>
            </RoundCard>
          ))}
        </Stack>

        {/* Save Button */}
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              fontWeight: 700,
              px: 4,
              py: 1.5,
              borderRadius: 3,
            }}
          >
            Save Configuration
          </Button>
        </Box>

        {/* Template Dialog */}
        <Dialog
          open={templateDialogOpen}
          onClose={() => setTemplateDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight={700}>
                Select Round Template
              </Typography>
              <IconButton size="small" onClick={() => setTemplateDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2}>
              {roundTemplates.map((template, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2,
                    cursor: 'pointer',
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                    '&:hover': {
                      borderColor: theme.palette.primary.main,
                      bgcolor: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                  onClick={() => handleAddFromTemplate(template)}
                >
                  <Stack spacing={1}>
                    <Typography variant="h6" fontWeight={700}>
                      {template.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {template.description}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Chip label={template.type} size="small" />
                      <Chip label={`${template.duration} min`} size="small" color="info" />
                      <Chip label={`Pass: ${template.passingScore}%`} size="small" color="success" />
                    </Stack>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <WarningIcon color="error" />
              <Typography variant="h6" fontWeight={600}>
                Confirm Delete
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Alert severity="error">
              Are you sure you want to delete this round? This action cannot be undone.
            </Alert>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => handleDeleteRound(roundToDelete)}
              startIcon={<DeleteIcon />}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default RoundConfiguration;