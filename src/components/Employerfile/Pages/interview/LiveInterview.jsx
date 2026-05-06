import React, { useState, useEffect, useRef } from 'react';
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
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Tooltip,
  LinearProgress,
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControlLabel,
  Switch,
  Slider,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Videocam,
  VideocamOff,
  Mic,
  MicOff,
  ScreenShare,
  StopScreenShare,
  CallEnd,
  Chat,
  Assignment,
  Timer,
  PlayArrow,
  Pause,
  Stop,
  FiberManualRecord,
  RadioButtonChecked,
  Fullscreen,
  FullscreenExit,
  VolumeUp,
  VolumeOff,
  Settings,
  Person,
  CheckCircle,
  Cancel,
  Star,
  StarBorder,
  ThumbUp,
  ThumbDown,
  Notes,
  Save,
  Send,
  ArrowForward,
  ArrowBack,
  ExpandMore,
  Close,
  Info,
  Warning,
  Autorenew,
  SmartToy,
  Psychology,
  Lightbulb,
  Flag,
  EmojiEvents,
  TrendingUp,
  Assessment,
  Insights,
  RecordVoiceOver,
  Subtitles,
  Translate,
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

const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const blink = keyframes`
  0%, 50%, 100% {
    opacity: 1;
  }
  25%, 75% {
    opacity: 0.5;
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#000',
  minHeight: '100vh',
  padding: 0,
}));

const VideoContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  backgroundColor: '#1a1a1a',
  borderRadius: '16px',
  overflow: 'hidden',
  aspectRatio: '16/9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const VideoPlaceholder = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '100%',
  backgroundColor: '#2a2a2a',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
}));

const ControlButton = styled(IconButton)(({ theme, active }) => ({
  backgroundColor: active ? theme.palette.error.main : alpha('#fff', 0.1),
  color: '#fff',
  width: 56,
  height: 56,
  '&:hover': {
    backgroundColor: active ? theme.palette.error.dark : alpha('#fff', 0.2),
  },
  transition: 'all 0.3s ease',
}));

const RecordingIndicator = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),
  backgroundColor: theme.palette.error.main,
  borderRadius: '24px',
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const TimerDisplay = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  backgroundColor: alpha('#000', 0.7),
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const QuestionCard = styled(Paper)(({ theme, active }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  marginBottom: theme.spacing(1.5),
  border: `2px solid ${active ? theme.palette.primary.main : 'transparent'}`,
  backgroundColor: active ? alpha(theme.palette.primary.main, 0.05) : theme.palette.background.paper,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateX(4px)',
  },
}));

const TranscriptionBox = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: alpha('#000', 0.03),
  borderRadius: '12px',
  maxHeight: '200px',
  overflowY: 'auto',
  fontFamily: 'monospace',
  fontSize: '0.875rem',
  lineHeight: 1.6,
}));

const LiveInterview = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState(0); // 0: Questions, 1: Notes, 2: Scoring
  
  // Interview State
  const [interviewStatus, setInterviewStatus] = useState('waiting'); // waiting, live, paused, ended
  const [elapsedTime, setElapsedTime] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  // Media Controls
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  // AI Features
  const [aiTranscription, setAiTranscription] = useState(true);
  const [autoScoring, setAutoScoring] = useState(true);
  const [liveTranscript, setLiveTranscript] = useState([]);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  
  // Interview Data
  const [notes, setNotes] = useState('');
  const [scores, setScores] = useState({});
  const [overallRating, setOverallRating] = useState(0);
  const [questionNotes, setQuestionNotes] = useState({});
  
  // Dialogs
  const [endDialog, setEndDialog] = useState(false);
  const [settingsDialog, setSettingsDialog] = useState(false);

  // Interview Data
  const interviewData = {
    id: 1,
    candidate: {
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      avatar: 'MC',
      jobTitle: 'Senior Full Stack Developer',
      resumeUrl: '/resume.pdf',
    },
    job: {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
    },
    type: 'technical',
    round: 3,
    duration: 90,
    scheduledTime: new Date('2025-11-18T14:00:00'),
    interviewer: {
      name: 'David Lee',
      role: 'Senior Engineer',
      avatar: 'DL',
    },
    template: {
      id: 1,
      name: 'Full Stack Developer - Technical Assessment',
      questions: [
        {
          id: 1,
          question: 'Explain the difference between REST and GraphQL. When would you use each?',
          type: 'open-ended',
          difficulty: 'intermediate',
          estimatedTime: 5,
          category: 'architecture',
          answered: false,
        },
        {
          id: 2,
          question: 'Implement a debounce function in JavaScript.',
          type: 'coding',
          difficulty: 'intermediate',
          estimatedTime: 15,
          category: 'javascript',
          answered: false,
        },
        {
          id: 3,
          question: 'Design a URL shortener system like bit.ly. Discuss the architecture, database design, and scalability considerations.',
          type: 'system-design',
          difficulty: 'advanced',
          estimatedTime: 20,
          category: 'system-design',
          answered: false,
        },
        {
          id: 4,
          question: 'How would you optimize the performance of a React application?',
          type: 'open-ended',
          difficulty: 'intermediate',
          estimatedTime: 8,
          category: 'react',
          answered: false,
        },
        {
          id: 5,
          question: 'Explain the CAP theorem and its implications in distributed systems.',
          type: 'theory',
          difficulty: 'advanced',
          estimatedTime: 7,
          category: 'distributed-systems',
          answered: false,
        },
        {
          id: 6,
          question: 'Write a function to find the longest palindromic substring in a given string.',
          type: 'coding',
          difficulty: 'intermediate',
          estimatedTime: 12,
          category: 'algorithms',
          answered: false,
        },
        {
          id: 7,
          question: 'Describe your experience with CI/CD pipelines. What tools have you used?',
          type: 'experience',
          difficulty: 'beginner',
          estimatedTime: 5,
          category: 'devops',
          answered: false,
        },
        {
          id: 8,
          question: 'How do you handle database migrations in production?',
          type: 'scenario',
          difficulty: 'intermediate',
          estimatedTime: 6,
          category: 'database',
          answered: false,
        },
      ],
    },
  };

  const [questions, setQuestions] = useState(interviewData.template.questions);

  // Timer Effect
  useEffect(() => {
    let interval;
    if (interviewStatus === 'live') {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [interviewStatus]);

  // Simulate AI Transcription
  useEffect(() => {
    if (interviewStatus === 'live' && aiTranscription) {
      const interval = setInterval(() => {
        const sampleTranscripts = [
          'Candidate: I think the key difference is that REST uses multiple endpoints...',
          'Candidate: GraphQL allows you to query exactly what you need...',
          'Candidate: In terms of when to use each, REST is great for...',
          'Candidate: Let me explain with an example...',
        ];
        
        if (Math.random() > 0.7) {
          const newTranscript = {
            id: Date.now(),
            speaker: Math.random() > 0.5 ? 'Candidate' : 'You',
            text: sampleTranscripts[Math.floor(Math.random() * sampleTranscripts.length)],
            timestamp: new Date(),
          };
          setLiveTranscript((prev) => [...prev.slice(-20), newTranscript]);
        }
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [interviewStatus, aiTranscription]);

  // Initialize
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartInterview = () => {
    setInterviewStatus('live');
    setIsRecording(true);
  };

  const handlePauseInterview = () => {
    setInterviewStatus('paused');
  };

  const handleResumeInterview = () => {
    setInterviewStatus('live');
  };

  const handleEndInterview = () => {
    setEndDialog(true);
  };

  const confirmEndInterview = () => {
    setInterviewStatus('ended');
    setIsRecording(false);
    setEndDialog(false);
    // Redirect to feedback page
    setTimeout(() => {
      window.location.href = '/interviews/completed';
    }, 2000);
  };

  const handleToggleVideo = () => {
    setVideoEnabled(!videoEnabled);
  };

  const handleToggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  const handleToggleScreenShare = () => {
    setScreenSharing(!screenSharing);
  };

  const handleToggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      // Mark current question as answered
      const updatedQuestions = [...questions];
      updatedQuestions[currentQuestionIndex].answered = true;
      setQuestions(updatedQuestions);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleQuestionClick = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleScoreChange = (category, value) => {
    setScores((prev) => ({
      ...prev,
      [category]: value,
    }));
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const completedQuestions = questions.filter(q => q.answered).length;
  const progressPercentage = (completedQuestions / questions.length) * 100;

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: '#000',
          color: '#fff',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <Videocam sx={{ fontSize: 64 }} />
          <Typography variant="h6">
            Preparing Interview Room...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: 2 }}>
        {/* Header Bar */}
        <Paper sx={{ p: 2, mb: 2, borderRadius: '12px', bgcolor: alpha('#fff', 0.05) }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: alpha('#667eea', 0.2),
                  color: '#667eea',
                  fontWeight: 700,
                }}
              >
                {interviewData.candidate.avatar}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                  {interviewData.candidate.name}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  {interviewData.job.title} - Round {interviewData.round}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} alignItems="center">
              {isRecording && (
                <RecordingIndicator>
                  <FiberManualRecord sx={{ fontSize: 12, animation: `${blink} 1s linear infinite` }} />
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    REC
                  </Typography>
                </RecordingIndicator>
              )}

              <TimerDisplay elevation={0}>
                <Timer sx={{ color: '#fff' }} />
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, fontFamily: 'monospace' }}>
                  {formatTime(elapsedTime)}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  / {interviewData.duration} min
                </Typography>
              </TimerDisplay>

              <IconButton onClick={() => setSettingsDialog(true)} sx={{ color: '#fff' }}>
                <Settings />
              </IconButton>
            </Stack>
          </Stack>
        </Paper>

        <Grid container spacing={2}>
          {/* Left Panel - Video */}
          <Grid item xs={12} lg={8}>
            <Stack spacing={2}>
              {/* Main Video */}
              <VideoContainer>
                {videoEnabled ? (
                  <VideoPlaceholder>
                    <Videocam sx={{ fontSize: 80, color: 'rgba(255,255,255,0.3)', mb: 2 }} />
                    <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Candidate Video
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                      Live video will appear here
                    </Typography>
                  </VideoPlaceholder>
                ) : (
                  <VideoPlaceholder>
                    <VideocamOff sx={{ fontSize: 80, color: 'rgba(255,255,255,0.3)', mb: 2 }} />
                    <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Video Disabled
                    </Typography>
                  </VideoPlaceholder>
                )}

                {/* Picture-in-Picture - Your Video */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    right: 16,
                    width: 200,
                    aspectRatio: '16/9',
                    bgcolor: '#2a2a2a',
                    borderRadius: '8px',
                    border: '2px solid rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Person sx={{ fontSize: 40, color: 'rgba(255,255,255,0.5)' }} />
                </Box>
              </VideoContainer>

              {/* Controls */}
              <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#fff', 0.05) }}>
                <Stack direction="row" spacing={2} justifyContent="center" alignItems="center">
                  <Tooltip title={videoEnabled ? 'Turn off camera' : 'Turn on camera'}>
                    <ControlButton onClick={handleToggleVideo}>
                      {videoEnabled ? <Videocam /> : <VideocamOff />}
                    </ControlButton>
                  </Tooltip>

                  <Tooltip title={audioEnabled ? 'Mute microphone' : 'Unmute microphone'}>
                    <ControlButton onClick={handleToggleAudio}>
                      {audioEnabled ? <Mic /> : <MicOff />}
                    </ControlButton>
                  </Tooltip>

                  <Tooltip title={screenSharing ? 'Stop sharing' : 'Share screen'}>
                    <ControlButton onClick={handleToggleScreenShare}>
                      {screenSharing ? <StopScreenShare /> : <ScreenShare />}
                    </ControlButton>
                  </Tooltip>

                  <Tooltip title={isRecording ? 'Stop recording' : 'Start recording'}>
                    <ControlButton onClick={handleToggleRecording} active={isRecording}>
                      {isRecording ? <Stop /> : <FiberManualRecord />}
                    </ControlButton>
                  </Tooltip>

                  <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

                  {interviewStatus === 'waiting' && (
                    <Button
                      variant="contained"
                      size="large"
                      startIcon={<PlayArrow />}
                      onClick={handleStartInterview}
                      sx={{
                        bgcolor: '#4caf50',
                        px: 4,
                        '&:hover': { bgcolor: '#45a049' },
                      }}
                    >
                      Start Interview
                    </Button>
                  )}

                  {interviewStatus === 'live' && (
                    <>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<Pause />}
                        onClick={handlePauseInterview}
                        sx={{
                          bgcolor: '#ff9800',
                          '&:hover': { bgcolor: '#f57c00' },
                        }}
                      >
                        Pause
                      </Button>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<CallEnd />}
                        onClick={handleEndInterview}
                        sx={{
                          bgcolor: '#f44336',
                          '&:hover': { bgcolor: '#d32f2f' },
                        }}
                      >
                        End Interview
                      </Button>
                    </>
                  )}

                  {interviewStatus === 'paused' && (
                    <>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<PlayArrow />}
                        onClick={handleResumeInterview}
                        sx={{
                          bgcolor: '#4caf50',
                          '&:hover': { bgcolor: '#45a049' },
                        }}
                      >
                        Resume
                      </Button>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<CallEnd />}
                        onClick={handleEndInterview}
                        sx={{
                          bgcolor: '#f44336',
                          '&:hover': { bgcolor: '#d32f2f' },
                        }}
                      >
                        End Interview
                      </Button>
                    </>
                  )}
                </Stack>
              </Paper>

              {/* AI Transcription */}
              {aiTranscription && interviewStatus === 'live' && (
                <Paper sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#667eea', 0.05) }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                    <SmartToy sx={{ color: '#667eea' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Live AI Transcription
                    </Typography>
                    <Chip label="Beta" size="small" color="primary" />
                  </Stack>
                  <TranscriptionBox>
                    {liveTranscript.length === 0 ? (
                      <Typography variant="caption" color="text.secondary">
                        Transcription will appear here...
                      </Typography>
                    ) : (
                      <Stack spacing={1}>
                        {liveTranscript.map((item) => (
                          <Box key={item.id}>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: 'primary.main' }}>
                              {item.speaker}:
                            </Typography>
                            <Typography variant="caption" sx={{ ml: 1 }}>
                              {item.text}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    )}
                  </TranscriptionBox>
                </Paper>
              )}
            </Stack>
          </Grid>

          {/* Right Panel - Questions & Notes */}
          <Grid item xs={12} lg={4}>
            <Paper sx={{ borderRadius: '12px', height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tab label="Questions" icon={<Assignment />} iconPosition="start" />
                <Tab label="Notes" icon={<Notes />} iconPosition="start" />
                <Tab label="Scoring" icon={<Star />} iconPosition="start" />
              </Tabs>

              <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                {/* Questions Tab */}
                {activeTab === 0 && (
                  <Stack spacing={2}>
                    {/* Progress */}
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          Progress
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {completedQuestions} / {questions.length} answered
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={progressPercentage}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                    </Box>

                    {/* Current Question */}
                    <Paper sx={{ p: 3, borderRadius: '12px', bgcolor: alpha('#667eea', 0.05), border: '2px solid', borderColor: '#667eea' }}>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={1}>
                          <Chip label={`Q${currentQuestionIndex + 1}`} size="small" color="primary" />
                          <Chip label={currentQuestion.type} size="small" variant="outlined" />
                          <Chip
                            label={currentQuestion.difficulty}
                            size="small"
                            color={
                              currentQuestion.difficulty === 'advanced' ? 'error' :
                              currentQuestion.difficulty === 'intermediate' ? 'warning' :
                              'success'
                            }
                          />
                        </Stack>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {currentQuestion.question}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Timer fontSize="small" color="action" />
                          <Typography variant="caption" color="text.secondary">
                            Est. {currentQuestion.estimatedTime} minutes
                          </Typography>
                        </Stack>

                        <TextField
                          fullWidth
                          multiline
                          rows={3}
                          placeholder="Quick notes for this question..."
                          value={questionNotes[currentQuestion.id] || ''}
                          onChange={(e) => setQuestionNotes((prev) => ({
                            ...prev,
                            [currentQuestion.id]: e.target.value,
                          }))}
                          size="small"
                        />

                        <Stack direction="row" spacing={1}>
                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<ArrowBack />}
                            onClick={handlePreviousQuestion}
                            disabled={currentQuestionIndex === 0}
                            size="small"
                          >
                            Previous
                          </Button>
                          <Button
                            fullWidth
                            variant="contained"
                            endIcon={<ArrowForward />}
                            onClick={handleNextQuestion}
                            disabled={currentQuestionIndex === questions.length - 1}
                            size="small"
                          >
                            Next
                          </Button>
                        </Stack>
                      </Stack>
                    </Paper>

                    <Divider />

                    {/* All Questions List */}
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      All Questions
                    </Typography>
                    <Stack spacing={1}>
                      {questions.map((q, index) => (
                        <QuestionCard
                          key={q.id}
                          active={index === currentQuestionIndex}
                          onClick={() => handleQuestionClick(index)}
                        >
                          <Stack direction="row" spacing={1} alignItems="center">
                            {q.answered ? (
                              <CheckCircle fontSize="small" color="success" />
                            ) : (
                              <RadioButtonChecked fontSize="small" color="disabled" />
                            )}
                            <Typography variant="body2" sx={{ flex: 1 }}>
                              {index + 1}. {q.question.substring(0, 50)}...
                            </Typography>
                          </Stack>
                        </QuestionCard>
                      ))}
                    </Stack>
                  </Stack>
                )}

                {/* Notes Tab */}
                {activeTab === 1 && (
                  <Stack spacing={2}>
                    <Alert severity="info" icon={<Info />}>
                      <AlertTitle>Interview Notes</AlertTitle>
                      Take detailed notes during the interview. These will be saved automatically.
                    </Alert>

                    <TextField
                      fullWidth
                      multiline
                      rows={20}
                      placeholder="Type your notes here..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      variant="outlined"
                    />

                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Save />}
                    >
                      Save Notes
                    </Button>
                  </Stack>
                )}

                {/* Scoring Tab */}
                {activeTab === 2 && (
                  <Stack spacing={3}>
                    <Alert severity="info" icon={<Assessment />}>
                      <AlertTitle>Real-time Scoring</AlertTitle>
                      Score the candidate as you progress through the interview.
                    </Alert>

                    {/* Overall Rating */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                        Overall Rating
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Rating
                          value={overallRating}
                          onChange={(e, newValue) => setOverallRating(newValue)}
                          size="large"
                          precision={0.5}
                        />
                        <Typography variant="h6" color="primary">
                          {overallRating}/5
                        </Typography>
                      </Stack>
                    </Box>

                    <Divider />

                    {/* Category Scores */}
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                        Technical Skills
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption">Problem Solving</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {scores.problemSolving || 0}%
                            </Typography>
                          </Stack>
                          <Slider
                            value={scores.problemSolving || 0}
                            onChange={(e, val) => handleScoreChange('problemSolving', val)}
                            valueLabelDisplay="auto"
                            sx={{ color: '#667eea' }}
                          />
                        </Box>

                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption">Code Quality</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {scores.codeQuality || 0}%
                            </Typography>
                          </Stack>
                          <Slider
                            value={scores.codeQuality || 0}
                            onChange={(e, val) => handleScoreChange('codeQuality', val)}
                            valueLabelDisplay="auto"
                            sx={{ color: '#667eea' }}
                          />
                        </Box>

                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption">System Design</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {scores.systemDesign || 0}%
                            </Typography>
                          </Stack>
                          <Slider
                            value={scores.systemDesign || 0}
                            onChange={(e, val) => handleScoreChange('systemDesign', val)}
                            valueLabelDisplay="auto"
                            sx={{ color: '#667eea' }}
                          />
                        </Box>
                      </Stack>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                        Soft Skills
                      </Typography>
                      <Stack spacing={2}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption">Communication</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {scores.communication || 0}%
                            </Typography>
                          </Stack>
                          <Slider
                            value={scores.communication || 0}
                            onChange={(e, val) => handleScoreChange('communication', val)}
                            valueLabelDisplay="auto"
                            sx={{ color: '#00bcd4' }}
                          />
                        </Box>

                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption">Culture Fit</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              {scores.cultureFit || 0}%
                            </Typography>
                          </Stack>
                          <Slider
                            value={scores.cultureFit || 0}
                            onChange={(e, val) => handleScoreChange('cultureFit', val)}
                            valueLabelDisplay="auto"
                            sx={{ color: '#00bcd4' }}
                          />
                        </Box>
                      </Stack>
                    </Box>

                    {/* Quick Actions */}
                    <Stack direction="row" spacing={1}>
                      <Button
                        fullWidth
                        variant="outlined"
                        color="success"
                        startIcon={<ThumbUp />}
                      >
                        Strong Hire
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        color="error"
                        startIcon={<ThumbDown />}
                      >
                        No Hire
                      </Button>
                    </Stack>
                  </Stack>
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* End Interview Dialog */}
      <Dialog
        open={endDialog}
        onClose={() => setEndDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={1} alignItems="center">
            <Warning color="warning" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              End Interview?
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Typography variant="body1">
              Are you sure you want to end this interview?
            </Typography>
            <Alert severity="warning">
              <AlertTitle>Before you end</AlertTitle>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircle fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="All notes and scores will be saved" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircle fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="Recording will be stopped automatically" />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircle fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary="You'll be redirected to the feedback form" />
                </ListItem>
              </List>
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEndDialog(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={confirmEndInterview}
            startIcon={<CallEnd />}
          >
            End Interview
          </Button>
        </DialogActions>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog
        open={settingsDialog}
        onClose={() => setSettingsDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Interview Settings
            </Typography>
            <IconButton onClick={() => setSettingsDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3}>
            <FormControlLabel
              control={
                <Switch
                  checked={aiTranscription}
                  onChange={(e) => setAiTranscription(e.target.checked)}
                />
              }
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <SmartToy fontSize="small" />
                  <Typography>AI Live Transcription</Typography>
                </Stack>
              }
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={autoScoring}
                  onChange={(e) => setAutoScoring(e.target.checked)}
                />
              }
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <Assessment fontSize="small" />
                  <Typography>AI Auto-Scoring Suggestions</Typography>
                </Stack>
              }
            />

            <Divider />

            <Alert severity="info" icon={<Info />}>
              These AI features are in beta and require additional processing power.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setSettingsDialog(false)} variant="contained">
            Done
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default LiveInterview; 