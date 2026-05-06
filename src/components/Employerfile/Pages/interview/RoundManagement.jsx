import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  Tooltip,
  LinearProgress,
  CircularProgress,
  Breadcrumbs,
  Link,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  StepButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Badge,
  AvatarGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ArrowBack,
  ArrowForward,
  Add,
  Edit,
  Delete,
  CheckCircle,
  Cancel,
  Schedule,
  Assignment,
  Person,
  Group,
  Timeline,
  TrendingUp,
  Flag,
  Info,
  Warning,
  Error as ErrorIcon,
  PlayArrow,
  Pause,
  Stop,
  Refresh,
  Settings,
  Visibility,
  DragIndicator,
  Save,
  Close,
  Phone,
  VideoCall,
  Business,
  Code,
  Psychology,
  EmojiEvents,
  Star,
  ThumbUp,
  ThumbDown,
  MoreVert,
  Launch,
  Download,
  Share,
  FilterList,
  Sort,
  Search,
  DateRange,
  AccessTime,
  Timer,
  Speed,
  Assessment,
  Insights,
  AutoAwesome,
  LocationOn,
  Event,
  CalendarToday,
} from '@mui/icons-material';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(4),
  background: `linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const SectionCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const RoundCard = styled(Card)(({ theme, active, status }) => ({
  borderRadius: '12px',
  border: `2px solid ${
    active ? theme.palette.primary.main :
    status === 'completed' ? theme.palette.success.main :
    status === 'in-progress' ? theme.palette.warning.main :
    'transparent'
  }`,
  backgroundColor: active 
    ? alpha(theme.palette.primary.main, 0.05)
    : status === 'completed'
    ? alpha(theme.palette.success.main, 0.05)
    : status === 'in-progress'
    ? alpha(theme.palette.warning.main, 0.05)
    : theme.palette.background.paper,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
}));

const CandidateCard = styled(Card)(({ theme }) => ({
  borderRadius: '12px',
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
}));

const StatusChip = styled(Chip)(({ status, theme }) => {
  const statusColors = {
    'not-started': { bg: '#9e9e9e', color: '#fff' },
    'in-progress': { bg: '#ff9800', color: '#fff' },
    'completed': { bg: '#4caf50', color: '#fff' },
    'passed': { bg: '#2196f3', color: '#fff' },
    'failed': { bg: '#f44336', color: '#fff' },
    'on-hold': { bg: '#9c27b0', color: '#fff' },
  };

  const color = statusColors[status] || statusColors['not-started'];

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const TimelineStep = styled(Box)(({ theme, active }) => ({
  position: 'relative',
  padding: theme.spacing(2),
  borderLeft: `3px solid ${active ? theme.palette.primary.main : theme.palette.divider}`,
  marginLeft: theme.spacing(2),
  '&:before': {
    content: '""',
    position: 'absolute',
    left: -8,
    top: 24,
    width: 13,
    height: 13,
    borderRadius: '50%',
    backgroundColor: active ? theme.palette.primary.main : theme.palette.divider,
    border: `3px solid ${theme.palette.background.paper}`,
  },
}));

const RoundManagement = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0); // 0: Pipeline, 1: Candidates, 2: Analytics
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedRound, setSelectedRound] = useState(0);
  const [createRoundDialog, setCreateRoundDialog] = useState(false);
  const [editRoundDialog, setEditRoundDialog] = useState(false);
  const [viewCandidateDialog, setViewCandidateDialog] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // Round Configuration
  const [newRound, setNewRound] = useState({
    name: '',
    type: '',
    duration: 60,
    required: true,
    description: '',
  });

  // Jobs with Round Data
  const jobs = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      totalCandidates: 24,
      activeRounds: 4,
      rounds: [
        {
          id: 1,
          name: 'Phone Screening',
          type: 'phone',
          order: 1,
          duration: 30,
          required: true,
          status: 'completed',
          passRate: 75,
          avgScore: 82,
          candidatesInRound: 0,
          candidatesPassed: 18,
          candidatesFailed: 6,
          candidatesOnHold: 0,
          avgDuration: 28,
          description: 'Initial phone screening to assess basic qualifications',
          interviewers: [
            { id: 1, name: 'Sarah Williams', avatar: 'SW' },
            { id: 2, name: 'Mike Johnson', avatar: 'MJ' },
          ],
        },
        {
          id: 2,
          name: 'Technical Assessment',
          type: 'technical',
          order: 2,
          duration: 90,
          required: true,
          status: 'in-progress',
          passRate: 67,
          avgScore: 78,
          candidatesInRound: 8,
          candidatesPassed: 10,
          candidatesFailed: 0,
          candidatesOnHold: 0,
          avgDuration: 87,
          description: 'In-depth technical interview covering coding, system design, and algorithms',
          interviewers: [
            { id: 3, name: 'David Lee', avatar: 'DL' },
            { id: 4, name: 'Jennifer Martinez', avatar: 'JM' },
          ],
        },
        {
          id: 3,
          name: 'Behavioral Interview',
          type: 'behavioral',
          order: 3,
          duration: 60,
          required: true,
          status: 'not-started',
          passRate: 0,
          avgScore: 0,
          candidatesInRound: 0,
          candidatesPassed: 0,
          candidatesFailed: 0,
          candidatesOnHold: 0,
          avgDuration: 0,
          description: 'Assessment of soft skills, culture fit, and leadership potential',
          interviewers: [
            { id: 5, name: 'Robert Anderson', avatar: 'RA' },
          ],
        },
        {
          id: 4,
          name: 'Final Round',
          type: 'final',
          order: 4,
          duration: 45,
          required: true,
          status: 'not-started',
          passRate: 0,
          avgScore: 0,
          candidatesInRound: 0,
          candidatesPassed: 0,
          candidatesFailed: 0,
          candidatesOnHold: 0,
          avgDuration: 0,
          description: 'Final interview with senior leadership and decision makers',
          interviewers: [
            { id: 6, name: 'CTO - Robert Wilson', avatar: 'RW' },
          ],
        },
      ],
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      totalCandidates: 15,
      activeRounds: 3,
      rounds: [
        {
          id: 1,
          name: 'Initial Screening',
          type: 'phone',
          order: 1,
          duration: 30,
          required: true,
          status: 'in-progress',
          passRate: 80,
          avgScore: 85,
          candidatesInRound: 5,
          candidatesPassed: 8,
          candidatesFailed: 2,
          candidatesOnHold: 0,
          avgDuration: 32,
          description: 'Screening call to assess PM experience and fit',
          interviewers: [
            { id: 7, name: 'Lisa Chen', avatar: 'LC' },
          ],
        },
        {
          id: 2,
          name: 'Product Sense & Strategy',
          type: 'behavioral',
          order: 2,
          duration: 90,
          required: true,
          status: 'not-started',
          passRate: 0,
          avgScore: 0,
          candidatesInRound: 0,
          candidatesPassed: 0,
          candidatesFailed: 0,
          candidatesOnHold: 0,
          avgDuration: 0,
          description: 'Deep dive into product thinking and strategic decision making',
          interviewers: [
            { id: 8, name: 'VP Product', avatar: 'VP' },
          ],
        },
        {
          id: 3,
          name: 'Panel Interview',
          type: 'final',
          order: 3,
          duration: 120,
          required: true,
          status: 'not-started',
          passRate: 0,
          avgScore: 0,
          candidatesInRound: 0,
          candidatesPassed: 0,
          candidatesFailed: 0,
          candidatesOnHold: 0,
          avgDuration: 0,
          description: 'Panel interview with cross-functional stakeholders',
          interviewers: [
            { id: 9, name: 'CEO', avatar: 'CEO' },
            { id: 10, name: 'CTO', avatar: 'CTO' },
          ],
        },
      ],
    },
  ];

  // Candidates in Pipeline
  const candidates = [
    {
      id: 1,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      avatar: 'MC',
      jobId: 1,
      currentRound: 2,
      currentRoundName: 'Technical Assessment',
      status: 'in-progress',
      overallScore: 85,
      roundsCompleted: 1,
      totalRounds: 4,
      lastActivity: new Date('2025-11-15'),
      roundHistory: [
        { roundId: 1, roundName: 'Phone Screening', status: 'passed', score: 88, date: new Date('2025-11-10') },
      ],
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      avatar: 'SJ',
      jobId: 1,
      currentRound: 2,
      currentRoundName: 'Technical Assessment',
      status: 'in-progress',
      overallScore: 78,
      roundsCompleted: 1,
      totalRounds: 4,
      lastActivity: new Date('2025-11-14'),
      roundHistory: [
        { roundId: 1, roundName: 'Phone Screening', status: 'passed', score: 75, date: new Date('2025-11-08') },
      ],
    },
    {
      id: 3,
      name: 'James Wilson',
      email: 'james.wilson@email.com',
      avatar: 'JW',
      jobId: 1,
      currentRound: 2,
      currentRoundName: 'Technical Assessment',
      status: 'in-progress',
      overallScore: 92,
      roundsCompleted: 1,
      totalRounds: 4,
      lastActivity: new Date('2025-11-16'),
      roundHistory: [
        { roundId: 1, roundName: 'Phone Screening', status: 'passed', score: 92, date: new Date('2025-11-12') },
      ],
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      avatar: 'ED',
      jobId: 1,
      currentRound: 1,
      currentRoundName: 'Phone Screening',
      status: 'failed',
      overallScore: 55,
      roundsCompleted: 1,
      totalRounds: 4,
      lastActivity: new Date('2025-11-09'),
      roundHistory: [
        { roundId: 1, roundName: 'Phone Screening', status: 'failed', score: 55, date: new Date('2025-11-09') },
      ],
    },
    {
      id: 5,
      name: 'Robert Taylor',
      email: 'robert.t@email.com',
      avatar: 'RT',
      jobId: 2,
      currentRound: 1,
      currentRoundName: 'Initial Screening',
      status: 'in-progress',
      overallScore: 88,
      roundsCompleted: 0,
      totalRounds: 3,
      lastActivity: new Date('2025-11-17'),
      roundHistory: [],
    },
  ];

  const [selectedJobData, setSelectedJobData] = useState(jobs[0]);
  const [candidatesData, setCandidatesData] = useState(candidates);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      setSelectedJob(jobs[0].id);
    }, 1000);
  }, []);

  const handleJobChange = (jobId) => {
    setSelectedJob(jobId);
    const job = jobs.find(j => j.id === jobId);
    setSelectedJobData(job);
    setSelectedRound(0);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleCreateRound = () => {
    // Add new round logic
    setCreateRoundDialog(false);
    setNewRound({
      name: '',
      type: '',
      duration: 60,
      required: true,
      description: '',
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const roundTypes = [
    { id: 'phone', name: 'Phone Screening', icon: <Phone />, color: '#00bcd4' },
    { id: 'video', name: 'Video Interview', icon: <VideoCall />, color: '#9c27b0' },
    { id: 'technical', name: 'Technical Round', icon: <Code />, color: '#3f51b5' },
    { id: 'behavioral', name: 'Behavioral', icon: <Psychology />, color: '#009688' },
    { id: 'onsite', name: 'Onsite', icon: <Business />, color: '#ff5722' },
    { id: 'final', name: 'Final Round', icon: <EmojiEvents />, color: '#e91e63' },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={60} />
          <Typography variant="h6" color="text.secondary">
            Loading Round Management...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Link href="/interviews" underline="hover" color="inherit">
              Interviews
            </Link>
            <Typography color="text.primary">Round Management</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Interview Round Management
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Configure and manage multi-round interview pipelines
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${selectedJobData.totalCandidates} Candidates`}
                  icon={<Person />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${selectedJobData.activeRounds} Active Rounds`}
                  icon={<Timeline />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <FormControl fullWidth>
                  <Select
                    value={selectedJob}
                    onChange={(e) => handleJobChange(e.target.value)}
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: '#fff',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                      '& .MuiSvgIcon-root': { color: '#fff' },
                    }}
                  >
                    {jobs.map((job) => (
                      <MenuItem key={job.id} value={job.id}>
                        {job.title}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<Add />}
                  onClick={() => setCreateRoundDialog(true)}
                  sx={{
                    bgcolor: '#fff',
                    color: 'primary.main',
                    borderRadius: '12px',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                  }}
                >
                  Add Round
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth">
            <Tab label="Pipeline Overview" icon={<Timeline />} iconPosition="start" />
            <Tab label="Candidates in Pipeline" icon={<Group />} iconPosition="start" />
            <Tab label="Analytics" icon={<Assessment />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Pipeline Overview Tab */}
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {/* Round Cards */}
            <Grid item xs={12} lg={8}>
              <SectionCard>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Interview Rounds
                  </Typography>
                  <Chip label={`${selectedJobData.rounds.length} Rounds`} color="primary" />
                </Stack>

                <Stepper activeStep={selectedRound} orientation="vertical">
                  {selectedJobData.rounds.map((round, index) => (
                    <Step key={round.id} expanded>
                      <StepButton onClick={() => setSelectedRound(index)}>
                        <StepLabel
                          StepIconComponent={() => (
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                bgcolor: alpha(
                                  round.status === 'completed' ? '#4caf50' :
                                  round.status === 'in-progress' ? '#ff9800' :
                                  '#9e9e9e',
                                  0.1
                                ),
                                color: round.status === 'completed' ? '#4caf50' :
                                       round.status === 'in-progress' ? '#ff9800' :
                                       '#9e9e9e',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                              }}
                            >
                              {index + 1}
                            </Box>
                          )}
                        >
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            {round.name}
                          </Typography>
                        </StepLabel>
                      </StepButton>
                      <StepContent>
                        <RoundCard status={round.status} active={selectedRound === index}>
                          <CardContent>
                            <Stack spacing={2}>
                              {/* Round Header */}
                              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <Box
                                    sx={{
                                      width: 48,
                                      height: 48,
                                      borderRadius: '50%',
                                      bgcolor: alpha(roundTypes.find(t => t.id === round.type)?.color || '#9e9e9e', 0.1),
                                      color: roundTypes.find(t => t.id === round.type)?.color || '#9e9e9e',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}
                                  >
                                    {roundTypes.find(t => t.id === round.type)?.icon}
                                  </Box>
                                  <Box>
                                    <Typography variant="body2" color="text.secondary">
                                      Round {round.order}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {round.duration} minutes
                                    </Typography>
                                  </Box>
                                </Stack>
                                <Stack direction="row" spacing={1}>
                                  <StatusChip label={round.status} status={round.status} size="small" />
                                  {round.required && <Chip label="Required" size="small" color="error" />}
                                </Stack>
                              </Stack>

                              <Typography variant="body2" color="text.secondary">
                                {round.description}
                              </Typography>

                              <Divider />

                              {/* Statistics */}
                              <Grid container spacing={2}>
                                <Grid item xs={6} sm={3}>
                                  <Box sx={{ textAlign: 'center' }}>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                      {round.candidatesInRound}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      In Round
                                    </Typography>
                                  </Box>
                                </Grid>
                                <Grid item xs={6} sm={3}>
                                  <Box sx={{ textAlign: 'center' }}>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                                      {round.candidatesPassed}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      Passed
                                    </Typography>
                                  </Box>
                                </Grid>
                                <Grid item xs={6} sm={3}>
                                  <Box sx={{ textAlign: 'center' }}>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'warning.main' }}>
                                      {round.passRate}%
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      Pass Rate
                                    </Typography>
                                  </Box>
                                </Grid>
                                <Grid item xs={6} sm={3}>
                                  <Box sx={{ textAlign: 'center' }}>
                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'info.main' }}>
                                      {round.avgScore || 'N/A'}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      Avg Score
                                    </Typography>
                                  </Box>
                                </Grid>
                              </Grid>

                              {/* Interviewers */}
                              <Box>
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                                  Assigned Interviewers
                                </Typography>
                                <AvatarGroup max={4}>
                                  {round.interviewers.map((interviewer) => (
                                    <Tooltip key={interviewer.id} title={interviewer.name}>
                                      <Avatar
                                        sx={{
                                          bgcolor: alpha('#667eea', 0.1),
                                          color: '#667eea',
                                          fontWeight: 600,
                                        }}
                                      >
                                        {interviewer.avatar}
                                      </Avatar>
                                    </Tooltip>
                                  ))}
                                </AvatarGroup>
                              </Box>

                              {/* Actions */}
                              <Stack direction="row" spacing={1}>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  startIcon={<Edit />}
                                  onClick={() => setEditRoundDialog(true)}
                                >
                                  Edit
                                </Button>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  startIcon={<Group />}
                                >
                                  View Candidates
                                </Button>
                                <Button
                                  size="small"
                                  variant="outlined"
                                  startIcon={<Assessment />}
                                >
                                  Analytics
                                </Button>
                              </Stack>
                            </Stack>
                          </CardContent>
                        </RoundCard>
                      </StepContent>
                    </Step>
                  ))}
                </Stepper>
              </SectionCard>
            </Grid>

            {/* Pipeline Stats */}
            <Grid item xs={12} lg={4}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Pipeline Statistics
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Overall Conversion Rate
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={42}
                        sx={{ flex: 1, height: 8, borderRadius: 4 }}
                        color="success"
                      />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        42%
                      </Typography>
                    </Stack>
                  </Box>

                  <Divider />

                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                      Candidates by Round
                    </Typography>
                    <Stack spacing={2}>
                      {selectedJobData.rounds.map((round, index) => (
                        <Box key={round.id}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption">
                              R{index + 1}: {round.name}
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {round.candidatesInRound + round.candidatesPassed}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={((round.candidatesInRound + round.candidatesPassed) / selectedJobData.totalCandidates) * 100}
                            sx={{ height: 6, borderRadius: 3 }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </Box>

                  <Divider />

                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                      Average Duration
                    </Typography>
                    {selectedJobData.rounds.map((round, index) => (
                      <Stack
                        key={round.id}
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 1 }}
                      >
                        <Typography variant="caption" color="text.secondary">
                          Round {index + 1}
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {round.avgDuration > 0 ? `${round.avgDuration} min` : 'N/A'}
                        </Typography>
                      </Stack>
                    ))}
                  </Box>
                </Stack>
              </SectionCard>

              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Quick Actions
                </Typography>
                <Stack spacing={1}>
                  <Button fullWidth variant="outlined" startIcon={<Add />}>
                    Bulk Move Candidates
                  </Button>
                  <Button fullWidth variant="outlined" startIcon={<Download />}>
                    Export Pipeline Data
                  </Button>
                  <Button fullWidth variant="outlined" startIcon={<Settings />}>
                    Configure Automation
                  </Button>
                </Stack>
              </SectionCard>
            </Grid>
          </Grid>
        )}

        {/* Candidates Tab */}
        {activeTab === 1 && (
          <SectionCard>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Candidates in Pipeline
              </Typography>
              <Stack direction="row" spacing={1}>
                <TextField
                  size="small"
                  placeholder="Search candidates..."
                  InputProps={{
                    startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                  }}
                />
                <Button variant="outlined" startIcon={<FilterList />}>
                  Filter
                </Button>
              </Stack>
            </Stack>

            <Grid container spacing={2}>
              {candidatesData.filter(c => c.jobId === selectedJob).map((candidate) => (
                <Grid item xs={12} md={6} key={candidate.id}>
                  <CandidateCard>
                    <CardContent>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              bgcolor: alpha('#ff6b6b', 0.1),
                              color: '#ff6b6b',
                              fontWeight: 700,
                            }}
                          >
                            {candidate.avatar}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                              {candidate.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {candidate.email}
                            </Typography>
                          </Box>
                          <IconButton size="small">
                            <MoreVert />
                          </IconButton>
                        </Stack>

                        <Stack direction="row" spacing={1}>
                          <StatusChip label={candidate.status} status={candidate.status} size="small" />
                          <Chip
                            label={`Round ${candidate.currentRound}/${candidate.totalRounds}`}
                            size="small"
                            variant="outlined"
                          />
                          <Chip label={`${candidate.overallScore}%`} size="small" color="primary" />
                        </Stack>

                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption" color="text.secondary">
                              Current: {candidate.currentRoundName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {candidate.roundsCompleted}/{candidate.totalRounds} completed
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={(candidate.roundsCompleted / candidate.totalRounds) * 100}
                            sx={{ height: 6, borderRadius: 3 }}
                          />
                        </Box>

                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="caption" color="text.secondary">
                            Last activity: {formatDate(candidate.lastActivity)}
                          </Typography>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<Visibility />}
                            onClick={() => {
                              setSelectedCandidate(candidate);
                              setViewCandidateDialog(true);
                            }}
                          >
                            View
                          </Button>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </CandidateCard>
                </Grid>
              ))}
            </Grid>
          </SectionCard>
        )}

        {/* Analytics Tab */}
        {activeTab === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
                  {selectedJobData.totalCandidates}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Candidates
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'success.main', mb: 1 }}>
                  42%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Conversion Rate
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'warning.main', mb: 1 }}>
                  14
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Days Avg Time
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'info.main', mb: 1 }}>
                  82%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Quality Score
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <SectionCard>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Round Performance Analysis
                </Typography>
                <Alert severity="info" icon={<Assessment />}>
                  <AlertTitle>Analytics Dashboard</AlertTitle>
                  Detailed analytics and visualizations for round performance, conversion rates, and candidate quality metrics will be displayed here.
                </Alert>
              </SectionCard>
            </Grid>
          </Grid>
        )}
      </Container>

      {/* Create Round Dialog */}
      <Dialog
        open={createRoundDialog}
        onClose={() => setCreateRoundDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Add Interview Round
            </Typography>
            <IconButton onClick={() => setCreateRoundDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Round Name"
              value={newRound.name}
              onChange={(e) => setNewRound({ ...newRound, name: e.target.value })}
              placeholder="e.g., Technical Assessment"
            />
            <FormControl fullWidth>
              <InputLabel>Round Type</InputLabel>
              <Select
                value={newRound.type}
                label="Round Type"
                onChange={(e) => setNewRound({ ...newRound, type: e.target.value })}
              >
                {roundTypes.map((type) => (
                  <MenuItem key={type.id} value={type.id}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {type.icon}
                      <Typography>{type.name}</Typography>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              type="number"
              label="Duration (minutes)"
              value={newRound.duration}
              onChange={(e) => setNewRound({ ...newRound, duration: parseInt(e.target.value) })}
              InputProps={{ inputProps: { min: 15, max: 180 } }}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description"
              value={newRound.description}
              onChange={(e) => setNewRound({ ...newRound, description: e.target.value })}
              placeholder="Brief description of this round..."
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setCreateRoundDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateRound} startIcon={<Add />}>
            Add Round
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Candidate Dialog */}
      <Dialog
        open={viewCandidateDialog}
        onClose={() => setViewCandidateDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        {selectedCandidate && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: alpha('#ff6b6b', 0.1),
                      color: '#ff6b6b',
                      fontWeight: 700,
                    }}
                  >
                    {selectedCandidate.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {selectedCandidate.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {selectedCandidate.email}
                    </Typography>
                  </Box>
                </Stack>
                <IconButton onClick={() => setViewCandidateDialog(false)}>
                  <Close />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Progress
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                    <StatusChip label={selectedCandidate.status} status={selectedCandidate.status} />
                    <Chip label={`Round ${selectedCandidate.currentRound}/${selectedCandidate.totalRounds}`} />
                    <Chip label={`${selectedCandidate.overallScore}%`} color="primary" />
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(selectedCandidate.roundsCompleted / selectedCandidate.totalRounds) * 100}
                    sx={{ height: 8, borderRadius: 4, mt: 2 }}
                  />
                </Box>

                <Divider />

                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Round History
                  </Typography>
                  {selectedCandidate.roundHistory.length > 0 ? (
                    <Stack spacing={1}>
                      {selectedCandidate.roundHistory.map((round, index) => (
                        <TimelineStep key={index} active={index === selectedCandidate.roundHistory.length - 1}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {round.roundName}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {formatDate(round.date)}
                              </Typography>
                            </Box>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip label={`${round.score}%`} size="small" />
                              <StatusChip label={round.status} status={round.status} size="small" />
                            </Stack>
                          </Stack>
                        </TimelineStep>
                      ))}
                    </Stack>
                  ) : (
                    <Alert severity="info">No completed rounds yet</Alert>
                  )}
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setViewCandidateDialog(false)}>Close</Button>
              <Button variant="outlined" startIcon={<Launch />}>
                View Full Profile
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </PageContainer>
  );
};

export default RoundManagement;