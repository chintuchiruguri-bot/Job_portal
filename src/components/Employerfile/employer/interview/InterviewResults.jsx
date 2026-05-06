// ================================================================
// INTERVIEW RESULTS COMPONENT
// Comprehensive interview evaluation and results display
// Features: Scores, Feedback, Skills, Recommendations, Analytics
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Chip,
  Divider,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  ExpandMore as ExpandIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Star as StarIcon,
  Person as PersonIcon,
  Assessment as AssessmentIcon,
  EmojiEvents as TrophyIcon,
  Warning as WarningIcon,
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
  Comment as CommentIcon,
  Send as SendIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Print as PrintIcon,
  Edit as EditIcon,
  Close as CloseIcon,
  Timeline as TimelineIcon,
  Psychology as AiIcon,
  Code as CodeIcon,
  School as EducationIcon,
  Work as WorkIcon,
  Group as GroupIcon,
  Lightbulb as InsightIcon,
  BarChart as ChartIcon,
  EmojiObjects as IdeaIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha, keyframes } from '@mui/material/styles';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  BarChart,
  Bar,
  Cell,
} from 'recharts';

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

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
`;

// Styled Components
const HeaderCard = styled(Paper)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(4),
  borderRadius: 16,
  marginBottom: theme.spacing(3),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
  },
}));

const ScoreCircle = styled(Box)(({ theme, score }) => {
  const getColor = () => {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#3b82f6';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return {
    width: 160,
    height: 160,
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: `conic-gradient(${getColor()} ${score * 3.6}deg, ${alpha(getColor(), 0.1)} 0deg)`,
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 12,
      borderRadius: '50%',
      background: 'white',
    },
  };
});

const MetricCard = styled(Card)(({ theme }) => ({
  height: '100%',
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.4s ease-out`,
  '&:hover': {
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
    transform: 'translateY(-4px)',
  },
}));

const RecommendationBadge = styled(Chip)(({ theme, recommendation }) => {
  const getColor = () => {
    switch (recommendation) {
      case 'strongly-recommended':
        return { bg: '#dcfce7', color: '#166534', border: '#86efac' };
      case 'recommended':
        return { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' };
      case 'maybe':
        return { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' };
      case 'not-recommended':
        return { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' };
      default:
        return { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
    }
  };

  const colors = getColor();

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    border: `2px solid ${colors.border}`,
    fontWeight: 700,
    fontSize: '0.875rem',
    height: 36,
    padding: theme.spacing(0, 2),
  };
});

// Mock Data
const mockResults = {
  candidate: {
    name: 'John Michael Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    position: 'Senior Full-Stack Developer',
    avatar: null,
  },
  interview: {
    id: 1,
    date: '2024-11-15',
    time: '10:00 AM',
    duration: 90,
    round: 'Technical Round',
    company: 'Tech Innovations Inc.',
  },
  overallScore: 87,
  recommendation: 'strongly-recommended',
  scores: {
    technical: 90,
    problemSolving: 85,
    communication: 88,
    culturefit: 82,
    leadership: 86,
  },
  interviewers: [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Technical Lead',
      avatar: null,
      score: 88,
      recommendation: 'strongly-recommended',
      feedback: 'Excellent technical skills and problem-solving abilities. Demonstrated deep understanding of system design and architecture. Strong communication throughout the interview.',
      strengths: ['System Design', 'Problem Solving', 'Clean Code'],
      improvements: ['Testing Practices', 'Documentation'],
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'Senior Engineer',
      avatar: null,
      score: 86,
      recommendation: 'recommended',
      feedback: 'Very strong coding skills with good architectural knowledge. Shows potential for leadership roles. Would benefit from more experience with microservices.',
      strengths: ['Algorithm Design', 'Code Quality', 'Team Collaboration'],
      improvements: ['Microservices', 'DevOps'],
    },
  ],
  skillsAssessment: [
    { skill: 'React', score: 9, maxScore: 10, level: 'Expert' },
    { skill: 'Node.js', score: 8.5, maxScore: 10, level: 'Advanced' },
    { skill: 'TypeScript', score: 8, maxScore: 10, level: 'Advanced' },
    { skill: 'System Design', score: 9, maxScore: 10, level: 'Expert' },
    { skill: 'Algorithms', score: 8.5, maxScore: 10, level: 'Advanced' },
    { skill: 'Communication', score: 9, maxScore: 10, level: 'Expert' },
  ],
  strengths: [
    'Exceptional problem-solving skills',
    'Strong technical foundation',
    'Excellent communication abilities',
    'Good team collaboration',
    'Quick learner with adaptability',
  ],
  improvements: [
    'Could expand microservices knowledge',
    'Testing coverage awareness',
    'Documentation practices',
  ],
  nextSteps: [
    'Proceed to final round with senior management',
    'Prepare offer discussion',
    'Schedule follow-up call',
  ],
  keyInsights: [
    'Demonstrated leadership potential',
    'Strong cultural fit with team values',
    'Technical skills exceed position requirements',
    'Ready for senior-level responsibilities',
  ],
};

const InterviewResults = ({ resultId, onClose }) => {
  const [results] = useState(mockResults);
  const [activeTab, setActiveTab] = useState(0);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [additionalFeedback, setAdditionalFeedback] = useState('');

  // Prepare radar chart data
  const radarData = Object.entries(results.scores).map(([key, value]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
    fullMark: 100,
  }));

  // Prepare bar chart data
  const skillsChartData = results.skillsAssessment.map(skill => ({
    name: skill.skill,
    score: skill.score,
    maxScore: skill.maxScore,
  }));

  const getScoreColor = (score) => {
    if (score >= 90) return theme.palette.success.main;
    if (score >= 75) return theme.palette.info.main;
    if (score >= 60) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  const getRecommendationLabel = (rec) => {
    switch (rec) {
      case 'strongly-recommended':
        return 'Strongly Recommended';
      case 'recommended':
        return 'Recommended';
      case 'maybe':
        return 'Maybe';
      case 'not-recommended':
        return 'Not Recommended';
      default:
        return rec;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ maxWidth: 1400, margin: '0 auto', p: 3 }}>
        {/* Header */}
        <HeaderCard elevation={0}>
          <Grid container spacing={3} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Avatar
                  src={results.candidate.avatar}
                  sx={{
                    width: 80,
                    height: 80,
                    border: '4px solid white',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  }}
                >
                  {results.candidate.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h4" fontWeight={700} gutterBottom>
                    {results.candidate.name}
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9, mb: 1 }}>
                    {results.candidate.position}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Chip
                      label={results.interview.round}
                      sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600 }}
                    />
                    <Chip
                      label={new Date(results.interview.date).toLocaleDateString()}
                      sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600 }}
                    />
                  </Stack>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
              <ScoreCircle score={results.overallScore}>
                <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight={900} sx={{ color: 'primary.main' }}>
                    {results.overallScore}
                  </Typography>
                  <Typography variant="caption" fontWeight={600} color="text.secondary">
                    Overall Score
                  </Typography>
                </Box>
              </ScoreCircle>
              <Box sx={{ mt: 2 }}>
                <RecommendationBadge
                  label={getRecommendationLabel(results.recommendation)}
                  recommendation={results.recommendation}
                  icon={
                    results.recommendation === 'strongly-recommended' ||
                    results.recommendation === 'recommended' ? (
                      <ThumbUpIcon />
                    ) : (
                      <ThumbDownIcon />
                    )
                  }
                />
              </Box>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Quick Actions */}
        <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button startIcon={<SendIcon />} variant="outlined">
              Send to Candidate
            </Button>
            <Button startIcon={<ShareIcon />} variant="outlined">
              Share
            </Button>
            <Button startIcon={<DownloadIcon />} variant="outlined">
              Download PDF
            </Button>
            <Button startIcon={<PrintIcon />} variant="outlined">
              Print
            </Button>
            {onClose && (
              <Button startIcon={<CloseIcon />} variant="outlined" onClick={onClose}>
                Close
              </Button>
            )}
          </Stack>
        </Paper>

        {/* Tabs */}
        <Paper sx={{ mb: 3, borderRadius: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
          >
            <Tab label="Overview" icon={<AssessmentIcon />} iconPosition="start" />
            <Tab label="Detailed Feedback" icon={<CommentIcon />} iconPosition="start" />
            <Tab label="Skills Analysis" icon={<ChartIcon />} iconPosition="start" />
            <Tab label="Insights" icon={<InsightIcon />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Tab Content */}
        <Box>
          {/* Overview Tab */}
          {activeTab === 0 && (
            <Grid container spacing={3}>
              {/* Score Breakdown */}
              <Grid item xs={12} md={6}>
                <MetricCard>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Score Breakdown
                    </Typography>
                    <Divider sx={{ mb: 3 }} />
                    <Stack spacing={2}>
                      {Object.entries(results.scores).map(([key, value]) => (
                        <Box key={key}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                            <Typography variant="body2" fontWeight={600} sx={{ textTransform: 'capitalize' }}>
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </Typography>
                            <Typography variant="h6" fontWeight={700} sx={{ color: getScoreColor(value) }}>
                              {value}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={value}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              bgcolor: alpha(getScoreColor(value), 0.1),
                              '& .MuiLinearProgress-bar': {
                                bgcolor: getScoreColor(value),
                                borderRadius: 4,
                              },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </MetricCard>
              </Grid>

              {/* Radar Chart */}
              <Grid item xs={12} md={6}>
                <MetricCard>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Performance Radar
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={radarData}>
                        <PolarGrid stroke={alpha(theme.palette.divider, 0.3)} />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} />
                        <Radar
                          name="Score"
                          dataKey="score"
                          stroke={theme.palette.primary.main}
                          fill={theme.palette.primary.main}
                          fillOpacity={0.6}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </MetricCard>
              </Grid>

              {/* Strengths */}
              <Grid item xs={12} md={6}>
                <MetricCard>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <TrophyIcon color="success" />
                      <Typography variant="h6" fontWeight={700}>
                        Key Strengths
                      </Typography>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <List>
                      {results.strengths.map((strength, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <CheckIcon color="success" />
                          </ListItemIcon>
                          <ListItemText primary={strength} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </MetricCard>
              </Grid>

              {/* Areas for Improvement */}
              <Grid item xs={12} md={6}>
                <MetricCard>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <TrendingUpIcon color="warning" />
                      <Typography variant="h6" fontWeight={700}>
                        Areas for Improvement
                      </Typography>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <List>
                      {results.improvements.map((improvement, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <WarningIcon color="warning" />
                          </ListItemIcon>
                          <ListItemText primary={improvement} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </MetricCard>
              </Grid>

              {/* Next Steps */}
              <Grid item xs={12}>
                <MetricCard>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <TimelineIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Recommended Next Steps
                      </Typography>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <List>
                      {results.nextSteps.map((step, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <Chip label={index + 1} size="small" color="primary" />
                          </ListItemIcon>
                          <ListItemText primary={step} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </MetricCard>
              </Grid>
            </Grid>
          )}

          {/* Detailed Feedback Tab */}
          {activeTab === 1 && (
            <Stack spacing={3}>
              {results.interviewers.map((interviewer) => (
                <Accordion key={interviewer.id} defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandIcon />}>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ width: '100%', pr: 2 }}>
                      <Avatar src={interviewer.avatar}>{interviewer.name.charAt(0)}</Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight={700}>
                          {interviewer.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {interviewer.role}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="h5" fontWeight={700} sx={{ color: 'primary.main' }}>
                            {interviewer.score}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Score
                          </Typography>
                        </Box>
                        <RecommendationBadge
                          label={getRecommendationLabel(interviewer.recommendation)}
                          recommendation={interviewer.recommendation}
                          size="small"
                        />
                      </Stack>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                          Feedback
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {interviewer.feedback}
                        </Typography>
                      </Box>

                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.success.main, 0.05) }}>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                              <ThumbUpIcon color="success" fontSize="small" />
                              <Typography variant="subtitle2" fontWeight={700}>
                                Strengths
                              </Typography>
                            </Stack>
                            <Stack spacing={0.5}>
                              {interviewer.strengths.map((strength, idx) => (
                                <Chip key={idx} label={strength} size="small" color="success" variant="outlined" />
                              ))}
                            </Stack>
                          </Paper>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.warning.main, 0.05) }}>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                              <TrendingUpIcon color="warning" fontSize="small" />
                              <Typography variant="subtitle2" fontWeight={700}>
                                Areas for Improvement
                              </Typography>
                            </Stack>
                            <Stack spacing={0.5}>
                              {interviewer.improvements.map((improvement, idx) => (
                                <Chip key={idx} label={improvement} size="small" color="warning" variant="outlined" />
                              ))}
                            </Stack>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Stack>
                  </AccordionDetails>
                </Accordion>
              ))}

              <Button
                variant="outlined"
                startIcon={<CommentIcon />}
                onClick={() => setFeedbackDialogOpen(true)}
                fullWidth
                sx={{ py: 1.5 }}
              >
                Add Additional Feedback
              </Button>
            </Stack>
          )}

          {/* Skills Analysis Tab */}
          {activeTab === 2 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <MetricCard>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Skills Assessment Breakdown
                    </Typography>
                    <Divider sx={{ mb: 3 }} />
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={skillsChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.divider, 0.2)} />
                        <XAxis dataKey="name" />
                        <YAxis domain={[0, 10]} />
                        <RechartsTooltip />
                        <Bar dataKey="score" fill={theme.palette.primary.main} radius={[8, 8, 0, 0]}>
                          {skillsChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getScoreColor(entry.score * 10)} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </MetricCard>
              </Grid>

              <Grid item xs={12}>
                <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                        <TableCell><strong>Skill</strong></TableCell>
                        <TableCell align="center"><strong>Score</strong></TableCell>
                        <TableCell align="center"><strong>Level</strong></TableCell>
                        <TableCell><strong>Assessment</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {results.skillsAssessment.map((skill, index) => (
                        <TableRow key={index}>
                          <TableCell>{skill.skill}</TableCell>
                          <TableCell align="center">
                            <Typography variant="body2" fontWeight={700} sx={{ color: getScoreColor(skill.score * 10) }}>
                              {skill.score}/{skill.maxScore}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={skill.level}
                              size="small"
                              color={skill.level === 'Expert' ? 'success' : 'info'}
                            />
                          </TableCell>
                          <TableCell>
                            <LinearProgress
                              variant="determinate"
                              value={(skill.score / skill.maxScore) * 100}
                              sx={{
                                height: 8,
                                borderRadius: 4,
                                bgcolor: alpha(getScoreColor(skill.score * 10), 0.1),
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: getScoreColor(skill.score * 10),
                                  borderRadius: 4,
                                },
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          )}

          {/* Insights Tab */}
          {activeTab === 3 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <MetricCard>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                      <AiIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Key Insights & Analysis
                      </Typography>
                    </Stack>
                    <Divider sx={{ mb: 3 }} />
                    <Stack spacing={2}>
                      {results.keyInsights.map((insight, index) => (
                        <Paper
                          key={index}
                          sx={{
                            p: 2.5,
                            bgcolor: alpha(theme.palette.info.main, 0.05),
                            border: `1px solid ${alpha(theme.palette.info.main, 0.2)}`,
                            borderRadius: 2,
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <IdeaIcon color="info" />
                            <Typography variant="body1">{insight}</Typography>
                          </Stack>
                        </Paper>
                      ))}
                    </Stack>
                  </CardContent>
                </MetricCard>
              </Grid>

              <Grid item xs={12}>
                <Alert severity="success" icon={<TrophyIcon />}>
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                    Overall Assessment
                  </Typography>
                  <Typography variant="body2">
                    Based on the comprehensive evaluation, this candidate demonstrates exceptional qualifications 
                    for the {results.candidate.position} position. Strong technical capabilities combined with 
                    excellent communication skills make them an ideal fit for the team.
                  </Typography>
                </Alert>
              </Grid>
            </Grid>
          )}
        </Box>

        {/* Additional Feedback Dialog */}
        <Dialog
          open={feedbackDialogOpen}
          onClose={() => setFeedbackDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <CommentIcon color="primary" />
                <Typography variant="h6" fontWeight={600}>
                  Add Additional Feedback
                </Typography>
              </Stack>
              <IconButton size="small" onClick={() => setFeedbackDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              multiline
              rows={6}
              label="Your Feedback"
              value={additionalFeedback}
              onChange={(e) => setAdditionalFeedback(e.target.value)}
              placeholder="Add any additional notes or feedback about the candidate..."
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setFeedbackDialogOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              startIcon={<SendIcon />}
              onClick={() => {
                setFeedbackDialogOpen(false);
                setAdditionalFeedback('');
              }}
            >
              Submit Feedback
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default InterviewResults;