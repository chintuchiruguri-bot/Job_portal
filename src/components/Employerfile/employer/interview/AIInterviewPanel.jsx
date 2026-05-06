// ================================================================
// AI INTERVIEW PANEL COMPONENT
// AI-powered interview assistant with voice recognition & analysis
// Features: Voice recognition, Real-time transcription, AI scoring,
//           Question generation, Sentiment analysis, Coaching
// ================================================================

import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Avatar,
  Alert,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  TextField,
  Collapse,
  Tooltip,
  Badge,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Mic as MicIcon,
  MicOff as MicOffIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Stop as StopIcon,
  Psychology as AiIcon,
  Assessment as AssessmentIcon,
  Lightbulb as IdeaIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  EmojiEmotions as SentimentIcon,
  Timer as TimerIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Warning as WarningIcon,
  Star as StarIcon,
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
  ExpandMore as ExpandIcon,
  Refresh as RefreshIcon,
  Send as SendIcon,
  RecordVoiceOver as VoiceIcon,
  Subtitles as TranscriptIcon,
  QuestionAnswer as QuestionIcon,
  TipsAndUpdates as TipsIcon,
  InsertChart as ChartIcon,
  Speed as SpeedIcon,
  VolumeUp as VolumeIcon,
  Hearing as ListeningIcon,
  Message as MessageIcon,
  AutoAwesome as MagicIcon,
  Close as CloseIcon,
  Info as InfoIcon,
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
const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const GradientCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  borderRadius: 16,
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

const StatusCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.4s ease-out`,
  '&:hover': {
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const TranscriptMessage = styled(Box)(({ theme, type }) => ({
  padding: theme.spacing(2),
  borderRadius: 12,
  marginBottom: theme.spacing(1.5),
  backgroundColor: type === 'ai' 
    ? alpha(theme.palette.primary.main, 0.08)
    : alpha(theme.palette.success.main, 0.08),
  border: `1px solid ${type === 'ai' 
    ? alpha(theme.palette.primary.main, 0.2)
    : alpha(theme.palette.success.main, 0.2)}`,
  animation: `${fadeIn} 0.3s ease-out`,
}));

const ScoreCircle = styled(Box)(({ theme, score }) => {
  const getColor = () => {
    if (score >= 80) return theme.palette.success.main;
    if (score >= 60) return theme.palette.info.main;
    if (score >= 40) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  return {
    width: 120,
    height: 120,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `conic-gradient(${getColor()} ${score * 3.6}deg, ${alpha(getColor(), 0.1)} 0deg)`,
    position: 'relative',
    animation: `${pulse} 2s ease-in-out infinite`,
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 10,
      borderRadius: '50%',
      background: 'white',
    },
  };
});

// Mock Data
const mockQuestions = [
  {
    id: 1,
    question: "Tell me about your experience with React and modern frontend frameworks.",
    category: "Technical",
    difficulty: "Medium",
    estimatedTime: 5,
    keyPoints: ["React experience", "Component architecture", "State management", "Performance optimization"],
  },
  {
    id: 2,
    question: "Describe a challenging project you worked on and how you overcame obstacles.",
    category: "Behavioral",
    difficulty: "Medium",
    estimatedTime: 4,
    keyPoints: ["Problem-solving", "Team collaboration", "Learning", "Results"],
  },
  {
    id: 3,
    question: "How do you approach system design for a scalable web application?",
    category: "System Design",
    difficulty: "Hard",
    estimatedTime: 8,
    keyPoints: ["Architecture", "Scalability", "Database design", "Trade-offs"],
  },
];

const AIInterviewPanel = ({ 
  candidateName = "John Smith",
  position = "Senior Full-Stack Developer",
  onComplete,
}) => {
  // State Management
  const [activeTab, setActiveTab] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [questionTime, setQuestionTime] = useState(0);

  // Transcript State
  const [transcript, setTranscript] = useState([
    { 
      id: 1, 
      type: 'ai', 
      speaker: 'AI Interviewer',
      text: 'Hello! Welcome to your AI-powered interview. I will be asking you a series of questions to evaluate your skills and experience. Are you ready to begin?',
      timestamp: new Date(),
    },
  ]);
  const [liveTranscript, setLiveTranscript] = useState('');

  // Analysis State
  const [realTimeAnalysis, setRealTimeAnalysis] = useState({
    confidence: 75,
    clarity: 80,
    relevance: 70,
    pace: 65,
    sentiment: 'positive',
  });

  const [overallScores, setOverallScores] = useState({
    technical: 0,
    communication: 0,
    problemSolving: 0,
    overall: 0,
  });

  // Suggestions & Feedback
  const [suggestions, setSuggestions] = useState([
    "Maintain eye contact with the camera",
    "Speak at a moderate pace",
    "Provide specific examples",
  ]);

  const [aiCoaching, setAiCoaching] = useState([]);
  const [questionAnalysis, setQuestionAnalysis] = useState(null);

  // Dialog State
  const [coachingDialogOpen, setCoachingDialogOpen] = useState(false);

  // Refs
  const timerRef = useRef(null);

  // Timer Effect
  useEffect(() => {
    if (interviewStarted && !isPaused) {
      timerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
        setQuestionTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [interviewStarted, isPaused]);

  // Handlers
  const handleStartInterview = () => {
    setInterviewStarted(true);
    setCurrentQuestion(mockQuestions[0]);
    setCurrentQuestionIndex(0);
    addAIMessage(`Great! Let's begin. ${mockQuestions[0].question}`);
  };

  const handleToggleListen = () => {
    if (!isListening) {
      setIsListening(true);
      // Simulate voice recognition
      setTimeout(() => {
        const mockResponse = "I have over 5 years of experience with React, focusing on building scalable component architectures and optimizing performance.";
        setLiveTranscript(mockResponse);
        setTimeout(() => {
          addCandidateMessage(mockResponse);
          setLiveTranscript('');
          setIsListening(false);
          analyzeResponse(mockResponse);
        }, 3000);
      }, 1000);
    } else {
      setIsListening(false);
      if (liveTranscript) {
        addCandidateMessage(liveTranscript);
        setLiveTranscript('');
        analyzeResponse(liveTranscript);
      }
    }
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < mockQuestions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setCurrentQuestion(mockQuestions[nextIndex]);
      setQuestionTime(0);
      addAIMessage(`Next question: ${mockQuestions[nextIndex].question}`);
    } else {
      handleCompleteInterview();
    }
  };

  const handleSkipQuestion = () => {
    addAIMessage("No problem, let's move to the next question.");
    handleNextQuestion();
  };

  const handleCompleteInterview = () => {
    addAIMessage("Thank you for completing the interview! I'm processing your responses and generating a comprehensive report.");
    setInterviewStarted(false);
    if (onComplete) onComplete();
  };

  const addAIMessage = (text) => {
    setTranscript(prev => [...prev, {
      id: Date.now(),
      type: 'ai',
      speaker: 'AI Interviewer',
      text,
      timestamp: new Date(),
    }]);
  };

  const addCandidateMessage = (text) => {
    setTranscript(prev => [...prev, {
      id: Date.now(),
      type: 'candidate',
      speaker: candidateName,
      text,
      timestamp: new Date(),
    }]);
  };

  const analyzeResponse = (response) => {
    // Simulate AI analysis
    setRealTimeAnalysis({
      confidence: Math.floor(Math.random() * 20) + 70,
      clarity: Math.floor(Math.random() * 20) + 75,
      relevance: Math.floor(Math.random() * 20) + 65,
      pace: Math.floor(Math.random() * 20) + 60,
      sentiment: ['positive', 'neutral'][Math.floor(Math.random() * 2)],
    });

    // Update scores
    setOverallScores(prev => ({
      technical: Math.min(100, prev.technical + 5),
      communication: Math.min(100, prev.communication + 4),
      problemSolving: Math.min(100, prev.problemSolving + 3),
      overall: Math.min(100, prev.overall + 4),
    }));

    // Add coaching tip
    const tips = [
      "Excellent use of specific examples!",
      "Try to elaborate more on the technical details",
      "Great structure in your answer",
      "Consider mentioning the impact of your work",
    ];
    setAiCoaching(prev => [...prev, {
      id: Date.now(),
      tip: tips[Math.floor(Math.random() * tips.length)],
      timestamp: new Date(),
    }]);
  };

  const generateAISuggestion = () => {
    const newSuggestions = [
      "Structure your answer using the STAR method",
      "Quantify your achievements with metrics",
      "Highlight your leadership experience",
      "Discuss your learning and growth",
    ];
    setSuggestions([...suggestions, newSuggestions[Math.floor(Math.random() * newSuggestions.length)]]);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return <ThumbUpIcon color="success" />;
      case 'negative':
        return <ThumbDownIcon color="error" />;
      default:
        return <SentimentIcon color="info" />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f8f9fa' }}>
        {/* Header */}
        <GradientCard sx={{ borderRadius: 0, mb: 2 }}>
          <CardContent sx={{ position: 'relative', zIndex: 1 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 56, height: 56, bgcolor: 'white', color: 'primary.main' }}>
                    <AiIcon sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      AI Interview Assistant
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      {candidateName} - {position}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6}>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.15)' }}>
                      <Typography variant="h6" fontWeight={700}>{formatTime(elapsedTime)}</Typography>
                      <Typography variant="caption">Total Time</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.15)' }}>
                      <Typography variant="h6" fontWeight={700}>
                        {currentQuestionIndex + 1}/{mockQuestions.length}
                      </Typography>
                      <Typography variant="caption">Questions</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={4}>
                    <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.15)' }}>
                      <Typography variant="h6" fontWeight={700}>{overallScores.overall}%</Typography>
                      <Typography variant="caption">Score</Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </GradientCard>

        {/* Main Content */}
        <Box sx={{ flex: 1, overflow: 'hidden', px: 2, pb: 2 }}>
          <Grid container spacing={2} sx={{ height: '100%' }}>
            {/* Left Panel - Transcript & Controls */}
            <Grid item xs={12} md={8} sx={{ height: '100%' }}>
              <Stack spacing={2} sx={{ height: '100%' }}>
                {/* Current Question */}
                {currentQuestion && (
                  <StatusCard>
                    <CardContent>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <Chip label={currentQuestion.category} color="primary" size="small" />
                            <Chip label={currentQuestion.difficulty} color="warning" size="small" />
                            <Chip 
                              icon={<TimerIcon sx={{ fontSize: 14 }} />} 
                              label={`${currentQuestion.estimatedTime} min`} 
                              size="small" 
                            />
                          </Stack>
                          <Typography variant="h6" fontWeight={700} gutterBottom>
                            {currentQuestion.question}
                          </Typography>
                        </Box>
                        <Chip 
                          label={formatTime(questionTime)} 
                          color="info" 
                          sx={{ fontWeight: 700 }}
                        />
                      </Stack>
                      <Divider sx={{ mb: 2 }} />
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
                          Key Points:
                        </Typography>
                        {currentQuestion.keyPoints.map((point, idx) => (
                          <Chip key={idx} label={point} size="small" variant="outlined" />
                        ))}
                      </Stack>
                    </CardContent>
                  </StatusCard>
                )}

                {/* Transcript */}
                <StatusCard sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Typography variant="h6" fontWeight={700}>
                        Conversation Transcript
                      </Typography>
                      <Chip 
                        icon={<TranscriptIcon />} 
                        label={`${transcript.length} messages`} 
                        size="small" 
                      />
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    
                    <Box sx={{ flex: 1, overflow: 'auto', pr: 1 }}>
                      {transcript.map((message) => (
                        <TranscriptMessage key={message.id} type={message.type}>
                          <Stack direction="row" spacing={1} alignItems="flex-start">
                            <Avatar sx={{ width: 32, height: 32, bgcolor: message.type === 'ai' ? 'primary.main' : 'success.main' }}>
                              {message.type === 'ai' ? <AiIcon sx={{ fontSize: 18 }} /> : message.speaker.charAt(0)}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                                <Typography variant="caption" fontWeight={700}>
                                  {message.speaker}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {message.timestamp.toLocaleTimeString()}
                                </Typography>
                              </Stack>
                              <Typography variant="body2">
                                {message.text}
                              </Typography>
                            </Box>
                          </Stack>
                        </TranscriptMessage>
                      ))}

                      {/* Live Transcript */}
                      {liveTranscript && (
                        <TranscriptMessage type="candidate">
                          <Stack direction="row" spacing={1} alignItems="flex-start">
                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'success.main' }}>
                              {candidateName.charAt(0)}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                                <Typography variant="caption" fontWeight={700}>
                                  {candidateName}
                                </Typography>
                                <Chip label="Speaking..." size="small" color="success" sx={{ height: 20 }} />
                              </Stack>
                              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                {liveTranscript}
                              </Typography>
                            </Box>
                          </Stack>
                        </TranscriptMessage>
                      )}
                    </Box>
                  </CardContent>
                </StatusCard>

                {/* Controls */}
                <Paper sx={{ p: 2, borderRadius: 3 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Stack direction="row" spacing={2} justifyContent="center">
                        {!interviewStarted ? (
                          <Button
                            variant="contained"
                            size="large"
                            startIcon={<PlayIcon />}
                            onClick={handleStartInterview}
                            fullWidth
                            sx={{
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              fontWeight: 700,
                              py: 1.5,
                            }}
                          >
                            Start Interview
                          </Button>
                        ) : (
                          <>
                            <Tooltip title={isListening ? 'Stop listening' : 'Start speaking'}>
                              <IconButton
                                onClick={handleToggleListen}
                                disabled={isPaused}
                                sx={{
                                  width: 64,
                                  height: 64,
                                  bgcolor: isListening ? 'error.main' : 'success.main',
                                  color: 'white',
                                  animation: isListening ? `${pulse} 1.5s infinite` : 'none',
                                  '&:hover': {
                                    bgcolor: isListening ? 'error.dark' : 'success.dark',
                                  },
                                }}
                              >
                                {isListening ? <MicOffIcon /> : <MicIcon />}
                              </IconButton>
                            </Tooltip>
                            <Tooltip title={isPaused ? 'Resume' : 'Pause'}>
                              <IconButton
                                onClick={handlePause}
                                sx={{ width: 64, height: 64 }}
                              >
                                {isPaused ? <PlayIcon /> : <PauseIcon />}
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="End interview">
                              <IconButton
                                onClick={handleCompleteInterview}
                                color="error"
                                sx={{ width: 64, height: 64 }}
                              >
                                <StopIcon />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Stack spacing={1}>
                        <Button
                          variant="outlined"
                          startIcon={<RefreshIcon />}
                          onClick={handleNextQuestion}
                          disabled={!interviewStarted || currentQuestionIndex >= mockQuestions.length - 1}
                          fullWidth
                        >
                          Next Question
                        </Button>
                        <Button
                          variant="text"
                          size="small"
                          onClick={handleSkipQuestion}
                          disabled={!interviewStarted}
                          fullWidth
                        >
                          Skip Question
                        </Button>
                      </Stack>
                    </Grid>
                  </Grid>
                </Paper>
              </Stack>
            </Grid>

            {/* Right Panel - Analysis & Suggestions */}
            <Grid item xs={12} md={4} sx={{ height: '100%', overflow: 'auto' }}>
              <Stack spacing={2}>
                {/* Real-time Analysis */}
                <StatusCard>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <AssessmentIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Real-time Analysis
                      </Typography>
                    </Stack>
                    <Stack spacing={2}>
                      {Object.entries(realTimeAnalysis).map(([key, value]) => {
                        if (key === 'sentiment') {
                          return (
                            <Box key={key}>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Typography variant="body2" fontWeight={600} sx={{ textTransform: 'capitalize' }}>
                                  {key}
                                </Typography>
                                <Chip
                                  icon={getSentimentIcon(value)}
                                  label={value}
                                  size="small"
                                  sx={{ textTransform: 'capitalize' }}
                                />
                              </Stack>
                            </Box>
                          );
                        }
                        return (
                          <Box key={key}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                              <Typography variant="body2" fontWeight={600} sx={{ textTransform: 'capitalize' }}>
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </Typography>
                              <Typography variant="body2" fontWeight={700} sx={{ color: 'primary.main' }}>
                                {value}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={value}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                                bgcolor: alpha(theme.palette.primary.main, 0.1),
                                '& .MuiLinearProgress-bar': {
                                  borderRadius: 3,
                                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                                },
                              }}
                            />
                          </Box>
                        );
                      })}
                    </Stack>
                  </CardContent>
                </StatusCard>

                {/* Overall Scores */}
                <StatusCard>
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <ChartIcon color="success" />
                      <Typography variant="h6" fontWeight={700}>
                        Performance Scores
                      </Typography>
                    </Stack>
                    <Grid container spacing={2}>
                      {Object.entries(overallScores).map(([key, value]) => (
                        <Grid item xs={6} key={key}>
                          <Box sx={{ textAlign: 'center' }}>
                            <CircularProgress
                              variant="determinate"
                              value={value}
                              size={60}
                              thickness={6}
                              sx={{
                                color: value >= 70 ? 'success.main' : value >= 40 ? 'warning.main' : 'error.main',
                              }}
                            />
                            <Typography variant="body2" fontWeight={600} sx={{ mt: 1, textTransform: 'capitalize' }}>
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </Typography>
                            <Typography variant="h6" fontWeight={700} sx={{ color: 'primary.main' }}>
                              {value}%
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </CardContent>
                </StatusCard>

                {/* AI Coaching */}
                <StatusCard>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <TipsIcon color="warning" />
                        <Typography variant="h6" fontWeight={700}>
                          AI Coaching
                        </Typography>
                      </Stack>
                      <IconButton size="small" onClick={() => setCoachingDialogOpen(true)}>
                        <InfoIcon />
                      </IconButton>
                    </Stack>
                    <Stack spacing={1}>
                      {aiCoaching.slice(-3).reverse().map((coaching) => (
                        <Alert 
                          key={coaching.id} 
                          severity="info" 
                          icon={<IdeaIcon />}
                          sx={{ borderRadius: 2 }}
                        >
                          {coaching.tip}
                        </Alert>
                      ))}
                      {aiCoaching.length === 0 && (
                        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                          Start speaking to receive AI coaching tips
                        </Typography>
                      )}
                    </Stack>
                  </CardContent>
                </StatusCard>

                {/* Suggestions */}
                <StatusCard>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <MagicIcon color="primary" />
                        <Typography variant="h6" fontWeight={700}>
                          Suggestions
                        </Typography>
                      </Stack>
                      <IconButton size="small" onClick={generateAISuggestion}>
                        <RefreshIcon />
                      </IconButton>
                    </Stack>
                    <List dense>
                      {suggestions.map((suggestion, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <CheckIcon color="success" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText 
                            primary={suggestion}
                            primaryTypographyProps={{ variant: 'body2' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </StatusCard>

                {/* Quick Stats */}
                <StatusCard>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Quick Stats
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(theme.palette.info.main, 0.05) }}>
                          <SpeedIcon color="info" />
                          <Typography variant="h6" fontWeight={700} sx={{ mt: 1 }}>
                            {realTimeAnalysis.pace}
                          </Typography>
                          <Typography variant="caption">WPM</Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={6}>
                        <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(theme.palette.success.main, 0.05) }}>
                          <VoiceIcon color="success" />
                          <Typography variant="h6" fontWeight={700} sx={{ mt: 1 }}>
                            {transcript.filter(t => t.type === 'candidate').length}
                          </Typography>
                          <Typography variant="caption">Responses</Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  </CardContent>
                </StatusCard>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        {/* Coaching Dialog */}
        <Dialog
          open={coachingDialogOpen}
          onClose={() => setCoachingDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={1}>
                <TipsIcon color="warning" />
                <Typography variant="h6" fontWeight={700}>
                  All AI Coaching Tips
                </Typography>
              </Stack>
              <IconButton size="small" onClick={() => setCoachingDialogOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <List>
              {aiCoaching.map((coaching, index) => (
                <ListItem key={coaching.id}>
                  <ListItemIcon>
                    <Badge badgeContent={aiCoaching.length - index} color="primary">
                      <IdeaIcon color="warning" />
                    </Badge>
                  </ListItemIcon>
                  <ListItemText
                    primary={coaching.tip}
                    secondary={coaching.timestamp.toLocaleTimeString()}
                  />
                </ListItem>
              ))}
              {aiCoaching.length === 0 && (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No coaching tips yet. Start the interview to receive real-time feedback.
                </Typography>
              )}
            </List>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCoachingDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default AIInterviewPanel;