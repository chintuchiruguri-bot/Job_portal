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
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  LinearProgress,
  Rating,
  CircularProgress,
  Breadcrumbs,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ArrowBack,
  Download,
  Print,
  Share,
  Edit,
  CheckCircle,
  Cancel,
  Warning,
  Star,
  StarBorder,
  ThumbUp,
  ThumbDown,
  TrendingUp,
  TrendingDown,
  Assessment,
  Assignment,
  Person,
  Event,
  Schedule,
  VideoCall,
  Call,
  Business,
  LocationOn,
  Email,
  Phone,
  Description,
  Notes,
  Feedback,
  Psychology,
  Code,
  Lightbulb,
  EmojiEvents,
  Speed,
  Timeline,
  BarChart,
  PieChart,
  ShowChart,
  Insights,
  SmartToy,
  AutoAwesome,
  Flag,
  AttachFile,
  RecordVoiceOver,
  Subtitles,
  DateRange,
  Timer,
  AccessTime,
  Group,
  ExpandMore,
  Close,
  Info,
  ErrorOutline,
  Send,
  SaveAlt,
  Visibility,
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
  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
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

const ScoreCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: '12px',
  textAlign: 'center',
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
}));

const OutcomeChip = styled(Chip)(({ outcome, theme }) => {
  const outcomeColors = {
    passed: { bg: '#4caf50', color: '#fff' },
    failed: { bg: '#f44336', color: '#fff' },
    'on-hold': { bg: '#ff9800', color: '#fff' },
    'strong-hire': { bg: '#2196f3', color: '#fff' },
  };

  const color = outcomeColors[outcome] || outcomeColors['on-hold'];

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
    fontSize: '0.875rem',
    padding: '8px 16px',
  };
});

const QuestionCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  marginBottom: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
}));

const TranscriptBox = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: alpha('#000', 0.03),
  borderRadius: '12px',
  maxHeight: '400px',
  overflowY: 'auto',
  fontFamily: 'monospace',
  fontSize: '0.875rem',
  lineHeight: 1.6,
}));

const InterviewReportView = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [shareDialog, setShareDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  // Interview Report Data
  const reportData = {
    id: 1,
    candidate: {
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 345-6789',
      avatar: 'MC',
      resumeUrl: '/resume.pdf',
      linkedIn: 'linkedin.com/in/michaelchen',
      portfolio: 'michaelchen.dev',
    },
    job: {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'San Francisco, CA',
    },
    interview: {
      type: 'technical',
      round: 3,
      totalRounds: 4,
      date: new Date('2025-11-15T14:00:00'),
      duration: 90,
      actualDuration: 87,
      location: 'Google Meet',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      status: 'completed',
    },
    interviewer: {
      name: 'David Lee',
      role: 'Senior Engineer',
      email: 'david.l@company.com',
      avatar: 'DL',
    },
    additionalInterviewers: [
      { name: 'Jennifer Martinez', role: 'Tech Lead', avatar: 'JM' },
    ],
    outcome: 'strong-hire',
    overallRating: 4.8,
    scores: {
      overall: 95,
      technical: 98,
      communication: 92,
      problemSolving: 96,
      codeQuality: 97,
      systemDesign: 95,
      cultureFit: 93,
    },
    performanceMetrics: {
      questionsAsked: 8,
      questionsAnswered: 8,
      avgResponseTime: '3.5 min',
      detailedAnswers: 7,
      needsImprovement: 1,
    },
    strengths: [
      'Excellent problem-solving skills with systematic approach',
      'Strong knowledge of system design principles',
      'Clean, well-structured code with proper error handling',
      'Great communication skills - explains concepts clearly',
      'Deep understanding of full-stack architecture',
      'Experience with modern frameworks and best practices',
    ],
    weaknesses: [
      'Could improve on time complexity optimization',
      'Limited experience with Kubernetes in production',
      'Occasionally verbose in explaining simple concepts',
    ],
    areasOfExpertise: [
      'React & Node.js',
      'System Architecture',
      'Database Design',
      'RESTful APIs',
      'Cloud Infrastructure',
    ],
    feedback: 'Outstanding technical interview. Michael demonstrated exceptional problem-solving abilities and deep understanding of full-stack development. His approach to system design was methodical and he considered scalability from the start. Code quality was excellent with proper error handling and edge cases. Communication was clear and he explained his thought process well. Highly recommend moving forward to final round.',
    recommendation: 'Strong Hire',
    nextSteps: 'Move to final round with CTO. Expedite process - top candidate.',
    detailedNotes: `
Technical Assessment:
- Implemented debounce function perfectly with all edge cases
- System design for URL shortener was comprehensive
- Discussed trade-offs between different approaches
- Showed strong understanding of CAP theorem

Problem Solving:
- Systematic approach to breaking down problems
- Asked clarifying questions before coding
- Considered multiple solutions and chose optimal one
- Handled edge cases proactively

Communication:
- Clear articulation of thought process
- Good listener, understood requirements quickly
- Explained complex concepts in simple terms
- Professional and engaging personality

Code Quality:
- Clean, readable code with good naming
- Proper error handling
- Considered performance from the start
- Used modern JavaScript features appropriately
    `,
    questionsAsked: [
      {
        id: 1,
        question: 'Explain the difference between REST and GraphQL. When would you use each?',
        type: 'open-ended',
        difficulty: 'intermediate',
        candidateResponse: 'Excellent explanation covering key differences, use cases, and trade-offs',
        score: 95,
        timeSpent: 5,
        notes: 'Comprehensive answer with practical examples',
      },
      {
        id: 2,
        question: 'Implement a debounce function in JavaScript.',
        type: 'coding',
        difficulty: 'intermediate',
        candidateResponse: 'Perfect implementation with closure, setTimeout, and proper cleanup',
        score: 100,
        timeSpent: 12,
        notes: 'Handled all edge cases. Clean code.',
      },
      {
        id: 3,
        question: 'Design a URL shortener system like bit.ly.',
        type: 'system-design',
        difficulty: 'advanced',
        candidateResponse: 'Comprehensive design covering architecture, database, scalability, and caching',
        score: 98,
        timeSpent: 22,
        notes: 'Excellent system design skills. Considered all aspects.',
      },
      {
        id: 4,
        question: 'How would you optimize the performance of a React application?',
        type: 'open-ended',
        difficulty: 'intermediate',
        candidateResponse: 'Listed multiple optimization techniques with examples',
        score: 90,
        timeSpent: 8,
        notes: 'Good knowledge of React optimization patterns',
      },
      {
        id: 5,
        question: 'Explain the CAP theorem and its implications in distributed systems.',
        type: 'theory',
        difficulty: 'advanced',
        candidateResponse: 'Clear explanation of CAP theorem with real-world examples',
        score: 95,
        timeSpent: 7,
        notes: 'Strong understanding of distributed systems',
      },
      {
        id: 6,
        question: 'Write a function to find the longest palindromic substring.',
        type: 'coding',
        difficulty: 'intermediate',
        candidateResponse: 'Implemented dynamic programming solution efficiently',
        score: 93,
        timeSpent: 15,
        notes: 'Good algorithm knowledge. Could optimize further.',
      },
      {
        id: 7,
        question: 'Describe your experience with CI/CD pipelines.',
        type: 'experience',
        difficulty: 'beginner',
        candidateResponse: 'Detailed experience with Jenkins, GitHub Actions, and Docker',
        score: 92,
        timeSpent: 6,
        notes: 'Solid DevOps background',
      },
      {
        id: 8,
        question: 'How do you handle database migrations in production?',
        type: 'scenario',
        difficulty: 'intermediate',
        candidateResponse: 'Explained strategies for zero-downtime migrations with examples',
        score: 94,
        timeSpent: 8,
        notes: 'Production experience evident',
      },
    ],
    aiInsights: {
      sentimentAnalysis: 'Highly Positive',
      confidenceLevel: 92,
      communicationStyle: 'Clear and Articulate',
      technicalDepth: 'Advanced',
      keyHighlights: [
        'Demonstrated expert-level knowledge in 6 out of 8 questions',
        'Response time consistently efficient',
        'High clarity in technical explanations',
        'Proactive in considering edge cases',
      ],
      redFlags: [
        'No significant concerns identified',
      ],
    },
    attachments: [
      { id: 1, name: 'interview_recording.mp4', type: 'video', size: '245 MB' },
      { id: 2, name: 'interview_transcript.pdf', type: 'document', size: '1.2 MB' },
      { id: 3, name: 'code_samples.zip', type: 'archive', size: '156 KB' },
    ],
    transcript: [
      { time: '00:02:15', speaker: 'Interviewer', text: 'Can you explain the difference between REST and GraphQL?' },
      { time: '00:02:18', speaker: 'Candidate', text: 'Sure. REST is an architectural style that uses multiple endpoints...' },
      { time: '00:03:45', speaker: 'Candidate', text: 'GraphQL on the other hand allows you to query exactly what you need...' },
      { time: '00:05:20', speaker: 'Interviewer', text: 'Excellent explanation. Now let\'s move to a coding question...' },
    ],
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      setFeedbackText(reportData.feedback);
    }, 1000);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    alert('PDF download functionality would be implemented here');
  };

  const handleShare = () => {
    setShareDialog(true);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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
            Loading Interview Report...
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
            <Link href="/interviews/completed" underline="hover" color="inherit">
              Completed
            </Link>
            <Typography color="text.primary">Interview Report</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: alpha('#fff', 0.2),
                    color: '#fff',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                  }}
                >
                  {reportData.candidate.avatar}
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {reportData.candidate.name}
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9 }}>
                    {reportData.job.title} - Interview Report
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <OutcomeChip
                  label={reportData.recommendation}
                  outcome={reportData.outcome}
                />
                <Chip
                  icon={<Star />}
                  label={`${reportData.overallRating}/5 Rating`}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  icon={<Assessment />}
                  label={`${reportData.scores.overall}% Overall Score`}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
              </Stack>
            </Box>
            <Stack spacing={1}>
              <Button
                variant="contained"
                startIcon={<Download />}
                onClick={handleDownloadPDF}
                sx={{
                  bgcolor: '#fff',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                }}
              >
                Download PDF
              </Button>
              <Button
                variant="outlined"
                startIcon={<Print />}
                onClick={handlePrint}
                sx={{
                  borderColor: '#fff',
                  color: '#fff',
                  '&:hover': {
                    borderColor: '#fff',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                Print
              </Button>
            </Stack>
          </Stack>
        </HeaderCard>

        <Grid container spacing={3}>
          {/* Left Column */}
          <Grid item xs={12} lg={8}>
            {/* Interview Details */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Interview Details
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={2}>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Event fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Date & Time
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {formatDate(reportData.interview.date)} at {formatTime(reportData.interview.date)}
                      </Typography>
                    </Box>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Timer fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Duration
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {reportData.interview.actualDuration} minutes (Scheduled: {reportData.interview.duration})
                      </Typography>
                    </Box>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Assignment fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Interview Type
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                        {reportData.interview.type} - Round {reportData.interview.round}/{reportData.interview.totalRounds}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Stack spacing={2}>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Person fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Interviewer
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {reportData.interviewer.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {reportData.interviewer.role}
                      </Typography>
                    </Box>
                    {reportData.additionalInterviewers.length > 0 && (
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                          <Group fontSize="small" color="action" />
                          <Typography variant="caption" color="text.secondary">
                            Additional Interviewers
                          </Typography>
                        </Stack>
                        {reportData.additionalInterviewers.map((interviewer, index) => (
                          <Typography key={index} variant="body2" sx={{ fontWeight: 600 }}>
                            {interviewer.name} - {interviewer.role}
                          </Typography>
                        ))}
                      </Box>
                    )}
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <LocationOn fontSize="small" color="action" />
                        <Typography variant="caption" color="text.secondary">
                          Location
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {reportData.interview.location}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </SectionCard>

            {/* Performance Scores */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Performance Scores
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} sm={4} md={3}>
                  <ScoreCard>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 0.5 }}>
                      {reportData.scores.overall}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Overall
                    </Typography>
                  </ScoreCard>
                </Grid>
                <Grid item xs={6} sm={4} md={3}>
                  <ScoreCard>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: 'success.main', mb: 0.5 }}>
                      {reportData.scores.technical}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Technical
                    </Typography>
                  </ScoreCard>
                </Grid>
                <Grid item xs={6} sm={4} md={3}>
                  <ScoreCard>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: 'info.main', mb: 0.5 }}>
                      {reportData.scores.communication}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Communication
                    </Typography>
                  </ScoreCard>
                </Grid>
                <Grid item xs={6} sm={4} md={3}>
                  <ScoreCard>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: 'warning.main', mb: 0.5 }}>
                      {reportData.scores.cultureFit}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Culture Fit
                    </Typography>
                  </ScoreCard>
                </Grid>
              </Grid>

              <Box sx={{ mt: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Detailed Breakdown
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Problem Solving</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {reportData.scores.problemSolving}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={reportData.scores.problemSolving}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="success"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Code Quality</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {reportData.scores.codeQuality}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={reportData.scores.codeQuality}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="success"
                    />
                  </Box>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">System Design</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {reportData.scores.systemDesign}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={reportData.scores.systemDesign}
                      sx={{ height: 8, borderRadius: 4 }}
                      color="success"
                    />
                  </Box>
                </Stack>
              </Box>
            </SectionCard>

            {/* Strengths & Weaknesses */}
            <SectionCard>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: 'success.main' }}>
                    Strengths
                  </Typography>
                  <List>
                    {reportData.strengths.map((strength, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircle color="success" />
                        </ListItemIcon>
                        <ListItemText primary={strength} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: 'warning.main' }}>
                    Areas for Improvement
                  </Typography>
                  <List>
                    {reportData.weaknesses.map((weakness, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <Warning color="warning" />
                        </ListItemIcon>
                        <ListItemText primary={weakness} />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
              </Grid>
            </SectionCard>

            {/* Questions & Responses */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Questions & Responses
              </Typography>
              <Stack spacing={2}>
                {reportData.questionsAsked.map((q, index) => (
                  <QuestionCard key={q.id}>
                    <Stack spacing={2}>
                      <Stack direction="row" spacing={1} alignItems="flex-start">
                        <Chip
                          label={`Q${index + 1}`}
                          size="small"
                          color="primary"
                        />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {q.question}
                          </Typography>
                          <Stack direction="row" spacing={1}>
                            <Chip label={q.type} size="small" variant="outlined" />
                            <Chip
                              label={q.difficulty}
                              size="small"
                              color={
                                q.difficulty === 'advanced' ? 'error' :
                                q.difficulty === 'intermediate' ? 'warning' :
                                'success'
                              }
                            />
                            <Chip label={`${q.timeSpent} min`} size="small" />
                          </Stack>
                        </Box>
                        <Box sx={{ textAlign: 'center' }}>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                            {q.score}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Score
                          </Typography>
                        </Box>
                      </Stack>
                      <Divider />
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Response Summary:
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 0.5 }}>
                          {q.candidateResponse}
                        </Typography>
                      </Box>
                      {q.notes && (
                        <Alert severity="info" icon={<Notes />}>
                          {q.notes}
                        </Alert>
                      )}
                    </Stack>
                  </QuestionCard>
                ))}
              </Stack>
            </SectionCard>

            {/* Interviewer Feedback */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Interviewer Feedback
              </Typography>
              <Paper sx={{ p: 3, bgcolor: alpha('#667eea', 0.05), borderRadius: '12px', mb: 3 }}>
                <Typography variant="body1" sx={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>
                  {reportData.feedback}
                </Typography>
              </Paper>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={() => setEditDialog(true)}
              >
                Edit Feedback
              </Button>
            </SectionCard>

            {/* Detailed Notes */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Detailed Interview Notes
              </Typography>
              <Paper sx={{ p: 3, bgcolor: alpha('#000', 0.02), borderRadius: '12px' }}>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line', fontFamily: 'monospace', lineHeight: 1.8 }}>
                  {reportData.detailedNotes}
                </Typography>
              </Paper>
            </SectionCard>

            {/* Interview Transcript */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Interview Transcript (Sample)
              </Typography>
              <TranscriptBox>
                <Stack spacing={2}>
                  {reportData.transcript.map((item, index) => (
                    <Box key={index}>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Chip
                          label={item.time}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem' }}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 600, color: 'primary.main' }}>
                          {item.speaker}:
                        </Typography>
                      </Stack>
                      <Typography variant="body2" sx={{ ml: 2 }}>
                        {item.text}
                      </Typography>
                    </Box>
                  ))}
                  <Alert severity="info" icon={<Info />}>
                    Showing first 4 of {reportData.transcript.length} transcript entries. Full transcript available in attachments.
                  </Alert>
                </Stack>
              </TranscriptBox>
            </SectionCard>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} lg={4}>
            {/* Candidate Info */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Candidate Information
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {reportData.candidate.email}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Phone
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {reportData.candidate.phone}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    LinkedIn
                  </Typography>
                  <Link href={`https://${reportData.candidate.linkedIn}`} target="_blank" variant="body2">
                    {reportData.candidate.linkedIn}
                  </Link>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Portfolio
                  </Typography>
                  <Link href={`https://${reportData.candidate.portfolio}`} target="_blank" variant="body2">
                    {reportData.candidate.portfolio}
                  </Link>
                </Box>
                <Divider />
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Visibility />}
                  href={reportData.candidate.resumeUrl}
                  target="_blank"
                >
                  View Resume
                </Button>
              </Stack>
            </SectionCard>

            {/* Overall Rating */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Overall Rating
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" sx={{ py: 2 }}>
                <Rating
                  value={reportData.overallRating}
                  precision={0.1}
                  size="large"
                  readOnly
                />
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {reportData.overallRating}
                </Typography>
              </Stack>
            </SectionCard>

            {/* Recommendation */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Recommendation
              </Typography>
              <Alert
                severity={
                  reportData.outcome === 'strong-hire' || reportData.outcome === 'passed' ? 'success' :
                  reportData.outcome === 'failed' ? 'error' :
                  'warning'
                }
                icon={
                  reportData.outcome === 'strong-hire' || reportData.outcome === 'passed' ? <ThumbUp /> :
                  reportData.outcome === 'failed' ? <ThumbDown /> :
                  <Warning />
                }
                sx={{ mb: 2 }}
              >
                <AlertTitle>{reportData.recommendation}</AlertTitle>
                {reportData.nextSteps}
              </Alert>
            </SectionCard>

            {/* Performance Metrics */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Performance Metrics
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    Questions Asked
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {reportData.performanceMetrics.questionsAsked}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    Questions Answered
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {reportData.performanceMetrics.questionsAnswered}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    Avg Response Time
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {reportData.performanceMetrics.avgResponseTime}
                  </Typography>
                </Stack>
                <Divider />
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <CheckCircle fontSize="small" color="success" />
                    <Typography variant="body2" color="text.secondary">
                      Detailed Answers
                    </Typography>
                  </Stack>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {reportData.performanceMetrics.detailedAnswers}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <Warning fontSize="small" color="warning" />
                    <Typography variant="body2" color="text.secondary">
                      Needs Improvement
                    </Typography>
                  </Stack>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {reportData.performanceMetrics.needsImprovement}
                  </Typography>
                </Stack>
              </Stack>
            </SectionCard>

            {/* Areas of Expertise */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Areas of Expertise
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {reportData.areasOfExpertise.map((area, index) => (
                  <Chip
                    key={index}
                    label={area}
                    color="primary"
                    variant="outlined"
                    sx={{ mb: 1 }}
                  />
                ))}
              </Stack>
            </SectionCard>

            {/* AI Insights */}
            <SectionCard sx={{ bgcolor: alpha('#667eea', 0.05) }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
                <SmartToy color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  AI Insights
                </Typography>
                <Chip label="Beta" size="small" color="primary" />
              </Stack>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Sentiment Analysis
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {reportData.aiInsights.sentimentAnalysis}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Confidence Level
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LinearProgress
                      variant="determinate"
                      value={reportData.aiInsights.confidenceLevel}
                      sx={{ flex: 1, height: 8, borderRadius: 4 }}
                    />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {reportData.aiInsights.confidenceLevel}%
                    </Typography>
                  </Stack>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Communication Style
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {reportData.aiInsights.communicationStyle}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Technical Depth
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {reportData.aiInsights.technicalDepth}
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                    Key Highlights
                  </Typography>
                  <List dense>
                    {reportData.aiInsights.keyHighlights.map((highlight, index) => (
                      <ListItem key={index}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <AutoAwesome fontSize="small" color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={highlight}
                          primaryTypographyProps={{ variant: 'caption' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Stack>
            </SectionCard>

            {/* Attachments */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Attachments
              </Typography>
              <List>
                {reportData.attachments.map((attachment) => (
                  <ListItem
                    key={attachment.id}
                    secondaryAction={
                      <IconButton edge="end" size="small">
                        <Download />
                      </IconButton>
                    }
                  >
                    <ListItemIcon>
                      <AttachFile />
                    </ListItemIcon>
                    <ListItemText
                      primary={attachment.name}
                      secondary={attachment.size}
                    />
                  </ListItem>
                ))}
              </List>
            </SectionCard>

            {/* Actions */}
            <SectionCard>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Actions
              </Typography>
              <Stack spacing={1}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<Send />}
                >
                  Send to Hiring Manager
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Share />}
                  onClick={handleShare}
                >
                  Share Report
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<SaveAlt />}
                >
                  Export All Data
                </Button>
              </Stack>
            </SectionCard>
          </Grid>
        </Grid>
      </Container>

      {/* Share Dialog */}
      <Dialog
        open={shareDialog}
        onClose={() => setShareDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Share Interview Report
            </Typography>
            <IconButton onClick={() => setShareDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Email Address"
              placeholder="colleague@company.com"
              type="email"
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Message (Optional)"
              placeholder="Add a message..."
            />
            <Alert severity="info" icon={<Info />}>
              The recipient will receive a secure link to view this report.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setShareDialog(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<Send />}>
            Share
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Feedback Dialog */}
      <Dialog
        open={editDialog}
        onClose={() => setEditDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>Edit Interviewer Feedback</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={12}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<SaveAlt />}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default InterviewReportView;