import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Divider,
  Tabs,
  Tab,
  TextField,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress,
  Breadcrumbs,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Tooltip,
  Badge,
  Menu,
  MenuItem,
  Collapse,
  Skeleton,
  Rating,
  Slider,
  AlertTitle,
  ButtonGroup,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ArrowBack,
  Edit,
  Share,
  MoreVert,
  Download,
  Email,
  Phone,
  LinkedIn,
  GitHub,
  LocationOn,
  Work,
  School,
  CalendarToday,
  Language,
  Star,
  CheckCircle,
  Cancel,
  PlayArrow,
  Pause,
  VolumeUp,
  VolumeOff,
  Fullscreen,
  FullscreenExit,
  ZoomIn,
  ZoomOut,
  Psychology,
  RecordVoiceOver,
  Face,
  EmojiEvents,
  Assessment,
  TrendingUp,
  Schedule,
  Event,
  Send,
  Block,
  Description,
  PictureAsPdf,
  Launch,
  Verified,
  BookmarkBorder,
  Bookmark,
  Print,
  PersonAdd,
  Notes,
  Assignment,
  AttachMoney,
  Timeline as TimelineIcon,
  Close,
  NavigateNext,
  Home,
  Business,
  Code,
  PlayCircle,
  Forward10,
  Replay10,
  SkipNext,
  SkipPrevious,
  Settings as SettingsIcon,
  CloudDownload,
  Compare,
  PersonOutline,
  ChatBubble,
  Feedback,
  Info,
  Lightbulb,
  SaveAlt,
  ThumbUp,
  AccessTime,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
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

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

// ==================== DESIGN TOKENS ====================
const DESIGN_TOKENS = {
  colors: {
    primary: { main: '#2563eb', light: '#3b82f6', dark: '#1e40af' },
    secondary: { main: '#7c3aed', light: '#8b5cf6', dark: '#6d28d9' },
    success: { main: '#10b981', light: '#34d399', dark: '#059669' },
    warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
    info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2' },
    purple: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
  },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 20 },
  shadows: {
    glass: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
    hover: '0 12px 40px 0 rgba(31, 38, 135, 0.25)',
  },
};

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#0a0f1e' : '#f8fafc',
  minHeight: '100vh',
  paddingBottom: theme.spacing(4),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '70vh',
    background:
      'linear-gradient(135deg, rgba(37, 99, 235, 0.03) 0%, rgba(139, 92, 246, 0.03) 100%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.xl,
  padding: theme.spacing(4),
  marginBottom: theme.spacing(3),
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: DESIGN_TOKENS.shadows.glass,
  animation: `${fadeIn} 0.6s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -150,
    right: -150,
    width: 500,
    height: 500,
    background:
      'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  background:
    theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.05)'
      : 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(
    theme.palette.mode === 'dark' ? '#fff' : '#000',
    0.08
  )}`,
  boxShadow: DESIGN_TOKENS.shadows.glass,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  zIndex: 1,
  animation: `${fadeIn} 0.6s ease-out`,
}));

const ContentCard = styled(Paper)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.xl,
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  background:
    theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.05)'
      : 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(
    theme.palette.mode === 'dark' ? '#fff' : '#000',
    0.06
  )}`,
  boxShadow: DESIGN_TOKENS.shadows.glass,
  position: 'relative',
  zIndex: 1,
  animation: `${fadeIn} 0.6s ease-out`,
}));

const StatCard = styled(GlassCard)(({ theme, cardcolor }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${
      cardcolor || DESIGN_TOKENS.colors.primary.main
    }, ${alpha(cardcolor || DESIGN_TOKENS.colors.primary.main, 0.5)})`,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: DESIGN_TOKENS.shadows.hover,
  },
}));

const VideoPlayer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  paddingTop: '56.25%',
  backgroundColor: '#000',
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  overflow: 'hidden',
  boxShadow: DESIGN_TOKENS.shadows.glass,
  '& video': {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
  },
}));

const VideoControls = styled(Box)(({ theme, visible }) => ({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  padding: theme.spacing(2),
  background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
  opacity: visible ? 1 : 0,
  transition: 'opacity 0.3s ease',
  pointerEvents: visible ? 'auto' : 'none',
}));

const ResumeViewer = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '800px',
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  overflow: 'hidden',
  border: `1px solid ${theme.palette.divider}`,
  backgroundColor: theme.palette.background.paper,
  position: 'relative',
  boxShadow: DESIGN_TOKENS.shadows.glass,
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  '& .MuiTabs-indicator': {
    height: 3,
    borderRadius: '3px 3px 0 0',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.9375rem',
  minHeight: 56,
  color: theme.palette.text.secondary,
  transition: 'all 0.3s ease',
  '&.Mui-selected': {
    color: DESIGN_TOKENS.colors.primary.main,
    background: alpha(DESIGN_TOKENS.colors.primary.main, 0.05),
  },
  '&:hover': {
    background: alpha(DESIGN_TOKENS.colors.primary.main, 0.05),
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  textTransform: 'none',
  fontWeight: 600,
  padding: theme.spacing(1.5, 3),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(37, 99, 235, 0.3)',
  },
}));

const TimelineCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  marginBottom: theme.spacing(1.5),
  background:
    theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.03)'
      : 'rgba(255, 255, 255, 0.8)',
  border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
  transition: 'all 0.2s ease',
  '&:hover': {
    transform: 'translateX(4px)',
    boxShadow: `0 4px 12px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.15)}`,
  },
}));

const SkillChip = styled(Chip)(({ theme, proficiency }) => {
  const colors = {
    expert: DESIGN_TOKENS.colors.success.main,
    advanced: DESIGN_TOKENS.colors.primary.main,
    intermediate: DESIGN_TOKENS.colors.warning.main,
    beginner: DESIGN_TOKENS.colors.info.main,
  };
  const chipcolor = colors[proficiency] || DESIGN_TOKENS.colors.primary.main;

  return {
    backgroundColor: alpha(chipcolor, 0.1),
    color: chipcolor,
    fontWeight: 600,
    borderRadius: DESIGN_TOKENS.borderRadius.sm,
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: alpha(chipcolor, 0.2),
      transform: 'translateY(-2px)',
      boxShadow: `0 4px 12px ${alpha(chipcolor, 0.3)}`,
    },
  };
});

const InterviewMetricCard = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(2.5),
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, transparent, currentColor, transparent)',
  },
}));

const ProgressBar = styled(Box)(({ theme, value, barcolor }) => ({
  width: '100%',
  height: 8,
  backgroundColor: alpha(barcolor || DESIGN_TOKENS.colors.primary.main, 0.1),
  borderRadius: 4,
  overflow: 'hidden',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    width: `${value}%`,
    background: `linear-gradient(90deg, ${
      barcolor || DESIGN_TOKENS.colors.primary.main
    }, ${alpha(barcolor || DESIGN_TOKENS.colors.primary.main, 0.7)})`,
    transition: 'width 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
  },
}));

const StatusBadge = styled(Chip)(({ status }) => {
  const statusConfig = {
    hired: { bg: DESIGN_TOKENS.colors.success.main },
    offered: { bg: DESIGN_TOKENS.colors.success.light },
    interviewing: { bg: DESIGN_TOKENS.colors.warning.main },
    shortlisted: { bg: DESIGN_TOKENS.colors.primary.main },
    screening: { bg: DESIGN_TOKENS.colors.purple.main },
    applied: { bg: DESIGN_TOKENS.colors.info.main },
    rejected: { bg: DESIGN_TOKENS.colors.error.main },
  };
  const config = statusConfig[status] || statusConfig.applied;

  return {
    backgroundColor: config.bg,
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.875rem',
    padding: '4px 12px',
    height: 'auto',
    boxShadow: `0 4px 12px ${alpha(config.bg, 0.3)}`,
  };
});

// ==================== MAIN COMPONENT ====================
const CandidateProfileView = () => {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [candidate, setCandidate] = useState(null);
  const [bookmarked, setBookmarked] = useState(false);

  // Video Player States
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  // Resume Viewer States
  const [resumeZoom, setResumeZoom] = useState(100);
  const [resumePage, setResumePage] = useState(1);
  const [resumeTotalPages] = useState(3);

  // Dialog States
  const [emailDialog, setEmailDialog] = useState(false);
  const [scheduleDialog, setScheduleDialog] = useState(false);
  const [notesDialog, setNotesDialog] = useState(false);
  const [rejectDialog, setRejectDialog] = useState(false);
  const [feedbackDialog, setFeedbackDialog] = useState(false);

  // Form States
  const [notes, setNotes] = useState('');
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState([]);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Menu States
  const [moreActionsAnchor, setMoreActionsAnchor] = useState(null);
  const [speedMenuAnchor, setSpeedMenuAnchor] = useState(null);

  // Success/Error States
  const [successMessage, setSuccessMessage] = useState('');

  const controlsTimeoutRef = useRef(null);

  // Load Candidate Data
  useEffect(() => {
    loadCandidateData();
  }, [candidateId]);

  const loadCandidateData = async () => {
    setLoading(true);
    setTimeout(() => {
      const mockCandidate = {
        id: parseInt(candidateId) || 1,
        name: 'Ranga Kumar Ch',
        avatar: 'MC',
        email: 'ranga.kumar.ch@email.com',
        phone: '+1 (555) 345-6789',
        location: 'San Jose, CA',
        currentRole: 'Lead Engineer at Facebook',
        experience: '8 years',
        status: 'interviewing',
        appliedDate: new Date('2025-11-13T09:15:00'),
        availability: '1 month notice',
        expectedSalary: '$200,000',
        linkedIn: 'https://linkedin.com/in/michaelchen',
        github: 'https://github.com/michaelchen',
        portfolio: 'https://michaelchen.dev',

        matching: {
          overall: 98,
          skillsMatch: 100,
          experienceMatch: 100,
          cultureMatch: 95,
          locationMatch: 100,
        },

        aiInterview: {
          completed: true,
          completedDate: new Date('2025-11-12T14:00:00'),
          score: 95,
          facialScore: 96,
          voiceScore: 94,
          communicationScore: 93,
          confidenceScore: 97,
          technicalScore: 98,
          verified: true,
          videoUrl: 'https://example.com/interviews/michael-chen.mp4',
          duration: '45:32',
          questions: 15,
          correctAnswers: 14,
          insights: {
            strengths: [
              'Strong technical knowledge',
              'Excellent communication',
              'Confident presentation',
            ],
            improvements: [
              'Could elaborate more on system design',
              'Time management in responses',
            ],
            keyMoments: [
              {
                time: '05:23',
                description:
                  'Outstanding explanation of microservices architecture',
              },
              {
                time: '15:45',
                description: 'Creative problem-solving approach demonstrated',
              },
              {
                time: '32:10',
                description: 'Leadership experience clearly articulated',
              },
            ],
          },
        },

        skills: [
          { name: 'React', proficiency: 'expert', years: 6, projects: 25 },
          { name: 'Node.js', proficiency: 'expert', years: 7, projects: 30 },
          {
            name: 'TypeScript',
            proficiency: 'expert',
            years: 5,
            projects: 20,
          },
          {
            name: 'PostgreSQL',
            proficiency: 'advanced',
            years: 6,
            projects: 18,
          },
          { name: 'AWS', proficiency: 'advanced', years: 5, projects: 15 },
          { name: 'Docker', proficiency: 'advanced', years: 4, projects: 20 },
          {
            name: 'Kubernetes',
            proficiency: 'intermediate',
            years: 3,
            projects: 10,
          },
          { name: 'GraphQL', proficiency: 'advanced', years: 4, projects: 12 },
        ],

        workExperience: [
          {
            id: 1,
            title: 'Lead Engineer',
            company: 'Facebook',
            location: 'Menlo Park, CA',
            startDate: '2021-03',
            endDate: 'Present',
            current: true,
            description:
              'Leading a team of 8 engineers building scalable infrastructure for social features.',
            achievements: [
              'Reduced API response time by 60% through optimization',
              'Mentored 5 junior engineers to senior positions',
              'Architected microservices handling 10M+ daily requests',
            ],
            technologies: [
              'React',
              'Node.js',
              'PostgreSQL',
              'AWS',
              'Kubernetes',
            ],
          },
          {
            id: 2,
            title: 'Senior Software Engineer',
            company: 'Uber',
            location: 'San Francisco, CA',
            startDate: '2018-06',
            endDate: '2021-02',
            current: false,
            description:
              'Developed core features for rider and driver applications.',
            achievements: [
              'Built real-time matching algorithm improving efficiency by 35%',
              'Led migration from monolith to microservices architecture',
              'Implemented CI/CD pipeline reducing deployment time by 70%',
            ],
            technologies: ['React', 'Node.js', 'MongoDB', 'Redis', 'Docker'],
          },
        ],

        education: [
          {
            id: 1,
            degree: 'Master of Science in Computer Science',
            institution: 'Stanford University',
            location: 'Stanford, CA',
            startDate: '2014-09',
            endDate: '2016-06',
            gpa: '3.9/4.0',
            achievements: [
              'Teaching Assistant for Algorithms course',
              'Published research on distributed systems',
              "Dean's List all semesters",
            ],
          },
          {
            id: 2,
            degree: 'Bachelor of Science in Computer Engineering',
            institution: 'UC Berkeley',
            location: 'Berkeley, CA',
            startDate: '2010-09',
            endDate: '2014-06',
            gpa: '3.8/4.0',
            achievements: [
              'Summa Cum Laude',
              'President of Computer Science Club',
              'Hackathon Winner (3x)',
            ],
          },
        ],

        certifications: [
          {
            id: 1,
            name: 'AWS Solutions Architect Professional',
            issuer: 'Amazon',
            date: '2023-05',
            verified: true,
          },
          {
            id: 2,
            name: 'Kubernetes Administrator (CKA)',
            issuer: 'CNCF',
            date: '2022-11',
            verified: true,
          },
        ],

        projects: [
          {
            id: 1,
            name: 'Real-time Analytics Platform',
            description:
              'Built a distributed analytics platform processing 100M+ events daily',
            role: 'Tech Lead',
            technologies: ['Node.js', 'Kafka', 'Elasticsearch', 'React'],
            impact: 'Reduced data latency from minutes to seconds',
            url: 'https://github.com/michaelchen/analytics-platform',
          },
        ],

        resume: {
          url: 'https://example.com/resumes/michael-chen.pdf',
          uploadDate: new Date('2025-11-13T09:15:00'),
          pages: 3,
          size: '245 KB',
        },

        coverLetter: {
          url: 'https://example.com/covers/michael-chen.pdf',
          pages: 1,
          size: '89 KB',
        },

        timeline: [
          {
            id: 1,
            type: 'application',
            title: 'Application Submitted',
            description:
              'Candidate applied for Senior Full Stack Developer position',
            date: new Date('2025-11-13T09:15:00'),
            icon: <PersonAdd />,
            iconcolor: DESIGN_TOKENS.colors.info.main,
          },
          {
            id: 2,
            type: 'screening',
            title: 'Resume Screening Passed',
            description: 'Profile matched 98% with job requirements',
            date: new Date('2025-11-13T14:30:00'),
            icon: <Assessment />,
            iconcolor: DESIGN_TOKENS.colors.primary.main,
          },
          {
            id: 3,
            type: 'ai_interview',
            title: 'AI Interview Completed',
            description: 'Scored 95% - Excellent performance',
            date: new Date('2025-11-12T14:00:00'),
            icon: <Psychology />,
            iconcolor: DESIGN_TOKENS.colors.purple.main,
          },
          {
            id: 4,
            type: 'shortlist',
            title: 'Added to Shortlist',
            description: 'Moved to top candidates for final review',
            date: new Date('2025-11-14T10:00:00'),
            icon: <Star />,
            iconcolor: DESIGN_TOKENS.colors.warning.main,
          },
          {
            id: 5,
            type: 'interview_scheduled',
            title: 'Interview Scheduled',
            description: 'Technical round scheduled for Nov 20, 2025',
            date: new Date('2025-11-15T16:00:00'),
            icon: <Event />,
            iconcolor: DESIGN_TOKENS.colors.success.main,
          },
        ],

        recruiterNotes: [
          {
            id: 1,
            author: 'Sarah Johnson',
            role: 'Senior Recruiter',
            note: 'Exceptional candidate with strong technical background. Highly recommend for fast-track process.',
            date: new Date('2025-11-13T15:00:00'),
            rating: 5,
          },
        ],

        assessments: [
          {
            id: 1,
            name: 'Technical Coding Challenge',
            score: 95,
            completedDate: new Date('2025-11-13T18:00:00'),
            duration: '90 minutes',
            status: 'passed',
            details: {
              problemsSolved: '4/4',
              codeQuality: 'Excellent',
              efficiency: 'Optimal solutions',
            },
          },
        ],

        personalityTraits: [
          { trait: 'Leadership', score: 95 },
          { trait: 'Teamwork', score: 92 },
          { trait: 'Innovation', score: 88 },
          { trait: 'Adaptability', score: 90 },
          { trait: 'Communication', score: 93 },
        ],

        references: [
          {
            id: 1,
            name: 'Jennifer Lee',
            title: 'Engineering Manager at Facebook',
            relationship: 'Direct Manager',
            phone: '+1 (555) 123-4567',
            email: 'jennifer.lee@facebook.com',
            verified: true,
          },
        ],
      };

      setCandidate(mockCandidate);
      setLoading(false);
    }, 1000);
  };

  // Video Player Functions
  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e, newValue) => {
    if (videoRef.current) {
      const seekTime = (newValue / 100) * duration;
      videoRef.current.currentTime = seekTime;
      setCurrentTime(seekTime);
    }
  };

  const handleVolumeChange = (e, newValue) => {
    const newVolume = newValue / 100;
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setMuted(newVolume === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const changePlaybackRate = (rate) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
      setSpeedMenuAnchor(null);
    }
  };

  const skipTime = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const toggleFullscreen = () => {
    const videoContainer = videoRef.current?.parentElement;
    if (!document.fullscreenElement) {
      videoContainer?.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const showControls = () => {
    setControlsVisible(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing) setControlsVisible(false);
    }, 3000);
  };

  // Resume Functions
  const handleResumeZoomIn = () =>
    setResumeZoom(Math.min(resumeZoom + 10, 200));
  const handleResumeZoomOut = () =>
    setResumeZoom(Math.max(resumeZoom - 10, 50));
  const handleResumePageChange = (direction) => {
    if (direction === 'next' && resumePage < resumeTotalPages) {
      setResumePage(resumePage + 1);
    } else if (direction === 'prev' && resumePage > 1) {
      setResumePage(resumePage - 1);
    }
  };

  // Action Handlers
  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    showSuccess(bookmarked ? 'Removed from bookmarks' : 'Added to bookmarks');
  };

  const handleSendEmail = () => {
    setEmailDialog(false);
    showSuccess('Email sent successfully');
  };

  const handleScheduleInterview = () => {
    setScheduleDialog(false);
    showSuccess('Interview scheduled successfully');
  };

  const handleSaveNotes = () => {
    setNotesDialog(false);
    showSuccess('Notes saved successfully');
  };

  const handleRejectCandidate = () => {
    setRejectDialog(false);
    showSuccess('Candidate rejected');
  };

  const handleDownloadResume = () => {
    showSuccess('Resume download started');
  };

  const handleDownloadVideo = () => {
    showSuccess('Video download started');
  };

  const handlePrintProfile = () => {
    window.print();
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const getScoreColor = (score) => {
    if (score >= 85) return DESIGN_TOKENS.colors.success.main;
    if (score >= 70) return DESIGN_TOKENS.colors.primary.main;
    if (score >= 50) return DESIGN_TOKENS.colors.warning.main;
    return DESIGN_TOKENS.colors.error.main;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatDateTime = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateExperience = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate === 'Present' ? new Date() : new Date(endDate);
    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      end.getMonth() -
      start.getMonth();
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    return `${years}y ${remainingMonths}m`;
  };

  // Loading State
  if (loading) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ pt: 3 }}>
          <Skeleton
            variant="rectangular"
            height={250}
            sx={{ borderRadius: 3, mb: 3 }}
          />
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Skeleton
                variant="rectangular"
                height={600}
                sx={{ borderRadius: 2 }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Skeleton
                variant="rectangular"
                height={400}
                sx={{ borderRadius: 2 }}
              />
            </Grid>
          </Grid>
        </Container>
      </PageContainer>
    );
  }

  if (!candidate) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ pt: 3 }}>
          <Alert severity="error">Candidate not found</Alert>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ pt: 3, position: 'relative', zIndex: 1 }}>
        {/* Success Message */}
        <Collapse in={!!successMessage}>
          <Alert
            severity="success"
            sx={{ mb: 3, borderRadius: 2 }}
            onClose={() => setSuccessMessage('')}
          >
            {successMessage}
          </Alert>
        </Collapse>

        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
          <Link
            underline="hover"
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
            }}
            color="inherit"
            onClick={() => navigate('/employer-dashboard')}
          >
            <Home sx={{ mr: 0.5, fontSize: 20 }} />
            Dashboard
          </Link>
          <Link
            underline="hover"
            color="inherit"
            sx={{ cursor: 'pointer' }}
            onClick={() => navigate('/employer-dashboard/jobs')}
          >
            Jobs
          </Link>
          <Link
            underline="hover"
            color="inherit"
            sx={{ cursor: 'pointer' }}
            onClick={() => navigate(-1)}
          >
            Applicants
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 700 }}>
            {candidate.name}
          </Typography>
        </Breadcrumbs>

        {/* Header Section */}
        <HeaderCard elevation={0}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            sx={{ position: 'relative', zIndex: 1 }}
          >
            {/* Left: Avatar & Info */}
            <Stack
              direction="row"
              spacing={3}
              alignItems="center"
              sx={{ flex: 1 }}
            >
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                  candidate.aiInterview.verified && (
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: DESIGN_TOKENS.colors.success.main,
                      }}
                    >
                      <Verified sx={{ fontSize: 20 }} />
                    </Avatar>
                  )
                }
              >
                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.2),
                    color: '#fff',
                    border: '4px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {candidate.avatar}
                </Avatar>
              </Badge>

              <Box sx={{ flex: 1 }}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  flexWrap="wrap"
                  sx={{ mb: 1 }}
                >
                  <Typography variant="h3" sx={{ fontWeight: 800 }}>
                    {candidate.name}
                  </Typography>
                  <StatusBadge
                    label={
                      candidate.status.charAt(0).toUpperCase() +
                      candidate.status.slice(1)
                    }
                    status={candidate.status}
                  />
                  <IconButton onClick={handleBookmark} sx={{ color: '#fff' }}>
                    {bookmarked ? <Bookmark /> : <BookmarkBorder />}
                  </IconButton>
                </Stack>

                <Typography variant="h6" sx={{ mb: 2, opacity: 0.95 }}>
                  {candidate.currentRole}
                </Typography>

                <Stack
                  direction="row"
                  spacing={3}
                  flexWrap="wrap"
                  sx={{ mb: 2 }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LocationOn sx={{ fontSize: 20 }} />
                    <Typography variant="body1">{candidate.location}</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Work sx={{ fontSize: 20 }} />
                    <Typography variant="body1">{candidate.experience}</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CalendarToday sx={{ fontSize: 20 }} />
                    <Typography variant="body1">
                      Applied {formatDate(candidate.appliedDate)}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AttachMoney sx={{ fontSize: 20 }} />
                    <Typography variant="body1">
                      {candidate.expectedSalary}
                    </Typography>
                  </Stack>
                </Stack>

                <Stack direction="row" spacing={2}>
                  <Tooltip title="Email">
                    <IconButton
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                      }}
                      href={`mailto:${candidate.email}`}
                    >
                      <Email />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Phone">
                    <IconButton
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                      }}
                      href={`tel:${candidate.phone}`}
                    >
                      <Phone />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="LinkedIn">
                    <IconButton
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                      }}
                      href={candidate.linkedIn}
                      target="_blank"
                    >
                      <LinkedIn />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="GitHub">
                    <IconButton
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                      }}
                      href={candidate.github}
                      target="_blank"
                    >
                      <GitHub />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Portfolio">
                    <IconButton
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                      }}
                      href={candidate.portfolio}
                      target="_blank"
                    >
                      <Language />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Box>
            </Stack>

            {/* Right: Actions */}
            <Stack spacing={1.5} sx={{ minWidth: 200 }}>
              <ActionButton
                variant="contained"
                fullWidth
                startIcon={<CheckCircle />}
                sx={{
                  bgcolor: '#fff',
                  color: DESIGN_TOKENS.colors.success.main,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' },
                }}
              >
                Move to Offered
              </ActionButton>
              <ActionButton
                variant="outlined"
                fullWidth
                startIcon={<Event />}
                onClick={() => setScheduleDialog(true)}
                sx={{
                  borderColor: '#fff',
                  color: '#fff',
                  '&:hover': {
                    borderColor: '#fff',
                    bgcolor: 'rgba(255,255,255,0.15)',
                  },
                }}
              >
                Schedule Interview
              </ActionButton>
              <ActionButton
                variant="outlined"
                fullWidth
                startIcon={<Email />}
                onClick={() => setEmailDialog(true)}
                sx={{
                  borderColor: '#fff',
                  color: '#fff',
                  '&:hover': {
                    borderColor: '#fff',
                    bgcolor: 'rgba(255,255,255,0.15)',
                  },
                }}
              >
                Send Email
              </ActionButton>
              <ButtonGroup fullWidth>
                <ActionButton
                  variant="outlined"
                  startIcon={<Share />}
                  sx={{
                    borderColor: '#fff',
                    color: '#fff',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.15)',
                    },
                  }}
                >
                  Share
                </ActionButton>
                <ActionButton
                  variant="outlined"
                  onClick={(e) => setMoreActionsAnchor(e.currentTarget)}
                  sx={{
                    borderColor: '#fff',
                    color: '#fff',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.15)',
                    },
                  }}
                >
                  <MoreVert />
                </ActionButton>
              </ButtonGroup>
            </Stack>
          </Stack>
        </HeaderCard>

        {/* Score Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} sm={3}>
            <StatCard cardcolor={getScoreColor(candidate.matching.overall)}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  mb: 1,
                }}
              >
                Overall Match
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  color: getScoreColor(candidate.matching.overall),
                  mb: 1,
                }}
              >
                {candidate.matching.overall}%
              </Typography>
              <Rating
                value={candidate.matching.overall / 20}
                readOnly
                precision={0.5}
              />
              <LinearProgress
                variant="determinate"
                value={candidate.matching.overall}
                sx={{ mt: 2, height: 6, borderRadius: 3 }}
              />
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard cardcolor={getScoreColor(candidate.aiInterview.score)}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  mb: 1,
                }}
              >
                AI Interview Score
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  color: getScoreColor(candidate.aiInterview.score),
                  mb: 1,
                }}
              >
                {candidate.aiInterview.score}%
              </Typography>
              <Rating
                value={candidate.aiInterview.score / 20}
                readOnly
                precision={0.5}
              />
              <LinearProgress
                variant="determinate"
                value={candidate.aiInterview.score}
                sx={{ mt: 2, height: 6, borderRadius: 3 }}
              />
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard cardcolor={DESIGN_TOKENS.colors.primary.main}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  mb: 1,
                }}
              >
                Skills Match
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  color: DESIGN_TOKENS.colors.primary.main,
                  mb: 1,
                }}
              >
                {candidate.matching.skillsMatch}%
              </Typography>
              <Rating
                value={candidate.matching.skillsMatch / 20}
                readOnly
                precision={0.5}
              />
              <LinearProgress
                variant="determinate"
                value={candidate.matching.skillsMatch}
                sx={{ mt: 2, height: 6, borderRadius: 3 }}
              />
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard cardcolor={DESIGN_TOKENS.colors.purple.main}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  mb: 1,
                }}
              >
                Experience Match
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  color: DESIGN_TOKENS.colors.purple.main,
                  mb: 1,
                }}
              >
                {candidate.matching.experienceMatch}%
              </Typography>
              <Rating
                value={candidate.matching.experienceMatch / 20}
                readOnly
                precision={0.5}
              />
              <LinearProgress
                variant="determinate"
                value={candidate.matching.experienceMatch}
                sx={{ mt: 2, height: 6, borderRadius: 3 }}
              />
            </StatCard>
          </Grid>
        </Grid>

        {/* Main Content Grid */}
        <Grid container spacing={3}>
          {/* Left Column - Main Content */}
          <Grid item xs={12} lg={8}>
            <ContentCard>
              <StyledTabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
              >
                <StyledTab
                  label="Profile"
                  icon={<PersonOutline />}
                  iconPosition="start"
                />
                <StyledTab
                  label="Resume"
                  icon={<Description />}
                  iconPosition="start"
                />
                <StyledTab
                  label="AI Interview"
                  icon={<Psychology />}
                  iconPosition="start"
                />
                <StyledTab
                  label="Assessments"
                  icon={<Assignment />}
                  iconPosition="start"
                />
                <StyledTab
                  label="Timeline"
                  icon={<TimelineIcon />}
                  iconPosition="start"
                />
              </StyledTabs>

              {/* Tab 0: Profile */}
              {activeTab === 0 && (
                <Box>
                  {/* Skills Section */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Technical Skills
                    </Typography>
                    <Grid container spacing={2}>
                      {candidate.skills.map((skill) => (
                        <Grid item xs={12} sm={6} key={skill.name}>
                          <Paper
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              border: `1px solid ${alpha('#000', 0.08)}`,
                            }}
                          >
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="center"
                              sx={{ mb: 1 }}
                            >
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                              >
                                <Typography
                                  variant="subtitle2"
                                  sx={{ fontWeight: 700 }}
                                >
                                  {skill.name}
                                </Typography>
                                <SkillChip
                                  label={skill.proficiency}
                                  size="small"
                                  proficiency={skill.proficiency}
                                />
                              </Stack>
                              <Typography variant="caption" color="text.secondary">
                                {skill.years}y • {skill.projects} projects
                              </Typography>
                            </Stack>
                            <ProgressBar
                              value={(skill.projects / 30) * 100}
                              barcolor={getScoreColor(
                                (skill.projects / 30) * 100
                              )}
                            />
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>

                  <Divider sx={{ my: 4 }} />

                  {/* Work Experience */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Work Experience
                    </Typography>
                    <Stack spacing={3}>
                      {candidate.workExperience.map((exp) => (
                        <GlassCard key={exp.id}>
                          <CardContent>
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="flex-start"
                              sx={{ mb: 2 }}
                            >
                              <Box sx={{ flex: 1 }}>
                                <Typography
                                  variant="h6"
                                  sx={{ fontWeight: 700, mb: 0.5 }}
                                >
                                  {exp.title}
                                </Typography>
                                <Stack
                                  direction="row"
                                  spacing={1}
                                  alignItems="center"
                                  sx={{ mb: 1 }}
                                >
                                  <Business
                                    sx={{ fontSize: 18, color: 'text.secondary' }}
                                  />
                                  <Typography
                                    variant="body1"
                                    color="text.secondary"
                                    sx={{ fontWeight: 600 }}
                                  >
                                    {exp.company}
                                  </Typography>
                                </Stack>
                                <Stack
                                  direction="row"
                                  spacing={2}
                                  flexWrap="wrap"
                                >
                                  <Stack
                                    direction="row"
                                    spacing={0.5}
                                    alignItems="center"
                                  >
                                    <LocationOn
                                      sx={{ fontSize: 16, color: 'text.secondary' }}
                                    />
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      {exp.location}
                                    </Typography>
                                  </Stack>
                                  <Stack
                                    direction="row"
                                    spacing={0.5}
                                    alignItems="center"
                                  >
                                    <CalendarToday
                                      sx={{ fontSize: 16, color: 'text.secondary' }}
                                    />
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      {new Date(exp.startDate).toLocaleDateString(
                                        'en-US',
                                        { month: 'short', year: 'numeric' }
                                      )}{' '}
                                      -{' '}
                                      {exp.current
                                        ? 'Present'
                                        : new Date(
                                            exp.endDate
                                          ).toLocaleDateString('en-US', {
                                            month: 'short',
                                            year: 'numeric',
                                          })}
                                    </Typography>
                                  </Stack>
                                </Stack>
                              </Box>
                              <Chip
                                label={calculateExperience(
                                  exp.startDate,
                                  exp.current ? 'Present' : exp.endDate
                                )}
                                size="small"
                                sx={{
                                  bgcolor: alpha(
                                    DESIGN_TOKENS.colors.primary.main,
                                    0.1
                                  ),
                                  color: DESIGN_TOKENS.colors.primary.main,
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              paragraph
                            >
                              {exp.description}
                            </Typography>
                            <Typography
                              variant="subtitle2"
                              sx={{ fontWeight: 700, mb: 1 }}
                            >
                              Key Achievements:
                            </Typography>
                            <List dense>
                              {exp.achievements.map((achievement, idx) => (
                                <ListItem key={idx} sx={{ py: 0.5 }}>
                                  <ListItemIcon sx={{ minWidth: 32 }}>
                                    <CheckCircle
                                      sx={{
                                        fontSize: 16,
                                        color: DESIGN_TOKENS.colors.success.main,
                                      }}
                                    />
                                  </ListItemIcon>
                                  <ListItemText primary={achievement} />
                                </ListItem>
                              ))}
                            </List>
                            <Box sx={{ mt: 2 }}>
                              <Stack
                                direction="row"
                                spacing={1}
                                flexWrap="wrap"
                                sx={{ gap: 1 }}
                              >
                                {exp.technologies.map((tech, idx) => (
                                  <Chip
                                    key={idx}
                                    label={tech}
                                    size="small"
                                    variant="outlined"
                                    color="primary"
                                  />
                                ))}
                              </Stack>
                            </Box>
                          </CardContent>
                        </GlassCard>
                      ))}
                    </Stack>
                  </Box>

                  <Divider sx={{ my: 4 }} />

                  {/* Education */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Education
                    </Typography>
                    <Stack spacing={3}>
                      {candidate.education.map((edu) => (
                        <GlassCard key={edu.id}>
                          <CardContent>
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                              alignItems="flex-start"
                            >
                              <Box sx={{ flex: 1 }}>
                                <Typography
                                  variant="h6"
                                  sx={{ fontWeight: 700, mb: 0.5 }}
                                >
                                  {edu.degree}
                                </Typography>
                                <Typography
                                  variant="body1"
                                  color="text.secondary"
                                  sx={{ fontWeight: 600, mb: 1 }}
                                >
                                  {edu.institution}
                                </Typography>
                                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                                  <Stack
                                    direction="row"
                                    spacing={0.5}
                                    alignItems="center"
                                  >
                                    <LocationOn
                                      sx={{ fontSize: 16, color: 'text.secondary' }}
                                    />
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      {edu.location}
                                    </Typography>
                                  </Stack>
                                  <Stack
                                    direction="row"
                                    spacing={0.5}
                                    alignItems="center"
                                  >
                                    <CalendarToday
                                      sx={{ fontSize: 16, color: 'text.secondary' }}
                                    />
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      {new Date(edu.startDate).toLocaleDateString(
                                        'en-US',
                                        { month: 'short', year: 'numeric' }
                                      )}{' '}
                                      -{' '}
                                      {new Date(edu.endDate).toLocaleDateString(
                                        'en-US',
                                        { month: 'short', year: 'numeric' }
                                      )}
                                    </Typography>
                                  </Stack>
                                </Stack>
                                <List dense>
                                  {edu.achievements.map((achievement, idx) => (
                                    <ListItem key={idx} sx={{ py: 0.5 }}>
                                      <ListItemIcon sx={{ minWidth: 32 }}>
                                        <Star
                                          sx={{
                                            fontSize: 16,
                                            color:
                                              DESIGN_TOKENS.colors.warning.main,
                                          }}
                                        />
                                      </ListItemIcon>
                                      <ListItemText primary={achievement} />
                                    </ListItem>
                                  ))}
                                </List>
                              </Box>
                              <Chip
                                label={`GPA: ${edu.gpa}`}
                                size="small"
                                sx={{
                                  bgcolor: alpha(
                                    DESIGN_TOKENS.colors.success.main,
                                    0.1
                                  ),
                                  color: DESIGN_TOKENS.colors.success.main,
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                          </CardContent>
                        </GlassCard>
                      ))}
                    </Stack>
                  </Box>

                  <Divider sx={{ my: 4 }} />

                  {/* Projects */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Notable Projects
                    </Typography>
                    <Grid container spacing={2}>
                      {candidate.projects.map((project) => (
                        <Grid item xs={12} key={project.id}>
                          <GlassCard>
                            <CardContent>
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="flex-start"
                                sx={{ mb: 2 }}
                              >
                                <Box sx={{ flex: 1 }}>
                                  <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 700, mb: 0.5 }}
                                  >
                                    {project.name}
                                  </Typography>
                                  <Chip label={project.role} size="small" sx={{ mb: 1 }} />
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    paragraph
                                  >
                                    {project.description}
                                  </Typography>
                                  <Alert
                                    severity="success"
                                    icon={<TrendingUp />}
                                    sx={{ mb: 2 }}
                                  >
                                    <strong>Impact:</strong> {project.impact}
                                  </Alert>
                                  <Stack
                                    direction="row"
                                    spacing={1}
                                    flexWrap="wrap"
                                    sx={{ gap: 1 }}
                                  >
                                    {project.technologies.map((tech, idx) => (
                                      <Chip
                                        key={idx}
                                        label={tech}
                                        size="small"
                                        variant="outlined"
                                        color="primary"
                                      />
                                    ))}
                                  </Stack>
                                </Box>
                                <IconButton
                                  href={project.url}
                                  target="_blank"
                                  sx={{ ml: 2 }}
                                >
                                  <Launch />
                                </IconButton>
                              </Stack>
                            </CardContent>
                          </GlassCard>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>

                  <Divider sx={{ my: 4 }} />

                  {/* Certifications */}
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Certifications
                    </Typography>
                    <Grid container spacing={2}>
                      {candidate.certifications.map((cert) => (
                        <Grid item xs={12} sm={6} key={cert.id}>
                          <GlassCard>
                            <CardContent>
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="flex-start"
                              >
                                <Box>
                                  <Stack
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                    sx={{ mb: 0.5 }}
                                  >
                                    <Typography
                                      variant="subtitle1"
                                      sx={{ fontWeight: 700 }}
                                    >
                                      {cert.name}
                                    </Typography>
                                    {cert.verified && (
                                      <Verified
                                        sx={{
                                          fontSize: 18,
                                          color: DESIGN_TOKENS.colors.success.main,
                                        }}
                                      />
                                    )}
                                  </Stack>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 0.5 }}
                                  >
                                    {cert.issuer}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    Issued:{' '}
                                    {new Date(cert.date).toLocaleDateString('en-US', {
                                      month: 'short',
                                      year: 'numeric',
                                    })}
                                  </Typography>
                                </Box>
                                <EmojiEvents
                                  sx={{
                                    fontSize: 32,
                                    color: DESIGN_TOKENS.colors.warning.main,
                                  }}
                                />
                              </Stack>
                            </CardContent>
                          </GlassCard>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Box>
              )}

              {/* Tab 1: Resume */}
              {activeTab === 1 && (
                <Box>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 3 }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Resume
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {candidate.resume.pages} pages • {candidate.resume.size} •
                        Uploaded {formatDate(candidate.resume.uploadDate)}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                      <Tooltip title="Zoom Out">
                        <IconButton
                          onClick={handleResumeZoomOut}
                          disabled={resumeZoom <= 50}
                        >
                          <ZoomOut />
                        </IconButton>
                      </Tooltip>
                      <Chip label={`${resumeZoom}%`} />
                      <Tooltip title="Zoom In">
                        <IconButton
                          onClick={handleResumeZoomIn}
                          disabled={resumeZoom >= 200}
                        >
                          <ZoomIn />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Download">
                        <IconButton onClick={handleDownloadResume}>
                          <Download />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Print">
                        <IconButton onClick={handlePrintProfile}>
                          <Print />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Stack>

                  {/* Resume Viewer */}
                  <ResumeViewer>
                    <Box
                      sx={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: `scale(${resumeZoom / 100})`,
                        transformOrigin: 'center top',
                        overflow: 'auto',
                        p: 3,
                      }}
                    >
                      {/* Mock Resume Content */}
                      <Paper
                        sx={{
                          width: 612,
                          minHeight: 792,
                          p: 4,
                          bgcolor: 'white',
                          boxShadow: 3,
                        }}
                      >
                        <Typography
                          variant="h4"
                          sx={{ fontWeight: 700, mb: 1, color: '#000' }}
                        >
                          {candidate.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          paragraph
                        >
                          {candidate.email} | {candidate.phone} |{' '}
                          {candidate.location}
                        </Typography>
                        <Divider sx={{ my: 2 }} />
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 700, mb: 2, color: '#000' }}
                        >
                          Professional Summary
                        </Typography>
                        <Typography variant="body2" paragraph sx={{ color: '#000' }}>
                          Experienced software engineer with {candidate.experience}{' '}
                          of expertise in full-stack development. Proven track record
                          of building scalable applications and leading engineering
                          teams.
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 700, mb: 2, color: '#000' }}
                        >
                          Technical Skills
                        </Typography>
                        <Typography variant="body2" paragraph sx={{ color: '#000' }}>
                          {candidate.skills.map((s) => s.name).join(', ')}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 700, mb: 2, color: '#000' }}
                        >
                          Work Experience
                        </Typography>
                        {candidate.workExperience.slice(0, 2).map((exp) => (
                          <Box key={exp.id} sx={{ mb: 2 }}>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 700, color: '#000' }}
                            >
                              {exp.title} - {exp.company}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(exp.startDate).toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric',
                              })}{' '}
                              -{' '}
                              {exp.current
                                ? 'Present'
                                : new Date(exp.endDate).toLocaleDateString(
                                    'en-US',
                                    { month: 'short', year: 'numeric' }
                                  )}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: '#000' }}>
                              {exp.description}
                            </Typography>
                          </Box>
                        ))}
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mt: 4, display: 'block', textAlign: 'center' }}
                        >
                          Page {resumePage} of {resumeTotalPages}
                        </Typography>
                      </Paper>
                    </Box>
                  </ResumeViewer>

                  {/* Pagination */}
                  <Stack
                    direction="row"
                    justifyContent="center"
                    alignItems="center"
                    spacing={2}
                    sx={{ mt: 2 }}
                  >
                    <IconButton
                      onClick={() => handleResumePageChange('prev')}
                      disabled={resumePage === 1}
                    >
                      <SkipPrevious />
                    </IconButton>
                    <Typography variant="body2">
                      Page {resumePage} of {resumeTotalPages}
                    </Typography>
                    <IconButton
                      onClick={() => handleResumePageChange('next')}
                      disabled={resumePage === resumeTotalPages}
                    >
                      <SkipNext />
                    </IconButton>
                  </Stack>
                </Box>
              )}

              {/* Tab 2: AI Interview */}
              {activeTab === 2 && candidate.aiInterview.completed && (
                <Box>
                  {/* Video Player */}
                  <Box sx={{ mb: 4 }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          AI Interview Recording
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Completed on{' '}
                          {formatDateTime(candidate.aiInterview.completedDate)} •
                          Duration: {candidate.aiInterview.duration}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={1}>
                        <Tooltip title="Download Video">
                          <IconButton onClick={handleDownloadVideo}>
                            <CloudDownload />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Share">
                          <IconButton>
                            <Share />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Stack>

                    <VideoPlayer onMouseMove={showControls}>
                      <video
                        ref={videoRef}
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        onClick={togglePlay}
                      >
                        <source
                          src={candidate.aiInterview.videoUrl}
                          type="video/mp4"
                        />
                        Your browser does not support the video tag.
                      </video>

                      {/* Custom Controls */}
                      <VideoControls visible={controlsVisible}>
                        {/* Progress Bar */}
                        <Box sx={{ mb: 2 }}>
                          <Slider
                            value={(currentTime / duration) * 100 || 0}
                            onChange={handleSeek}
                            sx={{
                              color: '#fff',
                              '& .MuiSlider-track': { border: 'none' },
                              '& .MuiSlider-rail': {
                                opacity: 0.3,
                                backgroundColor: '#fff',
                              },
                            }}
                          />
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            sx={{ px: 1 }}
                          >
                            <Typography variant="caption" sx={{ color: '#fff' }}>
                              {formatTime(currentTime)}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#fff' }}>
                              {formatTime(duration)}
                            </Typography>
                          </Stack>
                        </Box>

                        {/* Control Buttons */}
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Stack direction="row" spacing={1} alignItems="center">
                            <IconButton
                              onClick={() => skipTime(-10)}
                              sx={{ color: '#fff' }}
                            >
                              <Replay10 />
                            </IconButton>
                            <IconButton onClick={togglePlay} sx={{ color: '#fff' }}>
                              {playing ? (
                                <Pause sx={{ fontSize: 32 }} />
                              ) : (
                                <PlayArrow sx={{ fontSize: 32 }} />
                              )}
                            </IconButton>
                            <IconButton
                              onClick={() => skipTime(10)}
                              sx={{ color: '#fff' }}
                            >
                              <Forward10 />
                            </IconButton>
                            <IconButton onClick={toggleMute} sx={{ color: '#fff' }}>
                              {muted || volume === 0 ? (
                                <VolumeOff />
                              ) : (
                                <VolumeUp />
                              )}
                            </IconButton>
                            <Slider
                              value={volume * 100}
                              onChange={handleVolumeChange}
                              sx={{ width: 100, color: '#fff' }}
                            />
                            <Chip
                              label={`${playbackRate}x`}
                              size="small"
                              onClick={(e) => setSpeedMenuAnchor(e.currentTarget)}
                              sx={{
                                bgcolor: 'rgba(255,255,255,0.2)',
                                color: '#fff',
                                cursor: 'pointer',
                              }}
                            />
                          </Stack>
                          <Stack direction="row" spacing={1}>
                            <IconButton
                              onClick={toggleFullscreen}
                              sx={{ color: '#fff' }}
                            >
                              {fullscreen ? <FullscreenExit /> : <Fullscreen />}
                            </IconButton>
                          </Stack>
                        </Stack>
                      </VideoControls>
                    </VideoPlayer>
                  </Box>

                  {/* AI Interview Metrics */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Performance Metrics
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        {
                          label: 'Overall Score',
                          value: candidate.aiInterview.score,
                          icon: <Assessment />,
                        },
                        {
                          label: 'Voice Quality',
                          value: candidate.aiInterview.voiceScore,
                          icon: <RecordVoiceOver />,
                        },
                        {
                          label: 'Communication',
                          value: candidate.aiInterview.communicationScore,
                          icon: <ChatBubble />,
                        },
                        {
                          label: 'Confidence',
                          value: candidate.aiInterview.confidenceScore,
                          icon: <EmojiEvents />,
                        },
                        {
                          label: 'Technical',
                          value: candidate.aiInterview.technicalScore,
                          icon: <Code />,
                        },
                        {
                          label: 'Facial',
                          value: candidate.aiInterview.facialScore,
                          icon: <Face />,
                        },
                      ].map((metric, idx) => (
                        <Grid item xs={6} sm={4} key={idx}>
                          <InterviewMetricCard>
                            <Box
                              sx={{ mb: 1, color: getScoreColor(metric.value) }}
                            >
                              {React.cloneElement(metric.icon, {
                                sx: { fontSize: 32 },
                              })}
                            </Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ mb: 1 }}
                            >
                              {metric.label}
                            </Typography>
                            <Typography
                              variant="h4"
                              sx={{
                                fontWeight: 800,
                                color: getScoreColor(metric.value),
                                mb: 1,
                              }}
                            >
                              {metric.value}%
                            </Typography>
                            <ProgressBar
                              value={metric.value}
                              barcolor={getScoreColor(metric.value)}
                            />
                          </InterviewMetricCard>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>

                  {/* Interview Stats */}
                  <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} sm={4}>
                      <GlassCard>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Assignment
                            sx={{
                              fontSize: 48,
                              color: DESIGN_TOKENS.colors.primary.main,
                              mb: 2,
                            }}
                          />
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 800, mb: 1 }}
                          >
                            {candidate.aiInterview.questions}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Total Questions
                          </Typography>
                        </CardContent>
                      </GlassCard>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <GlassCard>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <CheckCircle
                            sx={{
                              fontSize: 48,
                              color: DESIGN_TOKENS.colors.success.main,
                              mb: 2,
                            }}
                          />
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 800, mb: 1 }}
                          >
                            {candidate.aiInterview.correctAnswers}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Correct Answers
                          </Typography>
                        </CardContent>
                      </GlassCard>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <GlassCard>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <AccessTime
                            sx={{
                              fontSize: 48,
                              color: DESIGN_TOKENS.colors.warning.main,
                              mb: 2,
                            }}
                          />
                          <Typography
                            variant="h3"
                            sx={{ fontWeight: 800, mb: 1 }}
                          >
                            {candidate.aiInterview.duration}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Duration
                          </Typography>
                        </CardContent>
                      </GlassCard>
                    </Grid>
                  </Grid>

                  {/* AI Insights */}
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      AI-Generated Insights
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <Alert severity="success" icon={<ThumbUp />}>
                          <AlertTitle sx={{ fontWeight: 700 }}>
                            Strengths
                          </AlertTitle>
                          <List dense>
                            {candidate.aiInterview.insights.strengths.map(
                              (strength, idx) => (
                                <ListItem key={idx} sx={{ py: 0.5 }}>
                                  <ListItemIcon sx={{ minWidth: 28 }}>
                                    <CheckCircle
                                      sx={{
                                        fontSize: 16,
                                        color: DESIGN_TOKENS.colors.success.main,
                                      }}
                                    />
                                  </ListItemIcon>
                                  <ListItemText primary={strength} />
                                </ListItem>
                              )
                            )}
                          </List>
                        </Alert>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Alert severity="warning" icon={<Lightbulb />}>
                          <AlertTitle sx={{ fontWeight: 700 }}>
                            Areas for Improvement
                          </AlertTitle>
                          <List dense>
                            {candidate.aiInterview.insights.improvements.map(
                              (improvement, idx) => (
                                <ListItem key={idx} sx={{ py: 0.5 }}>
                                  <ListItemIcon sx={{ minWidth: 28 }}>
                                    <Info
                                      sx={{
                                        fontSize: 16,
                                        color: DESIGN_TOKENS.colors.warning.main,
                                      }}
                                    />
                                  </ListItemIcon>
                                  <ListItemText primary={improvement} />
                                </ListItem>
                              )
                            )}
                          </List>
                        </Alert>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Key Moments */}
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                      Key Moments
                    </Typography>
                    <Stack spacing={2}>
                      {candidate.aiInterview.insights.keyMoments.map(
                        (moment, idx) => (
                          <TimelineCard key={idx}>
                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                            >
                              <Chip
                                label={moment.time}
                                sx={{
                                  bgcolor: alpha(
                                    DESIGN_TOKENS.colors.primary.main,
                                    0.1
                                  ),
                                  color: DESIGN_TOKENS.colors.primary.main,
                                  fontWeight: 700,
                                }}
                              />
                              <Typography variant="body2" sx={{ flex: 1 }}>
                                {moment.description}
                              </Typography>
                              <IconButton
                                size="small"
                                onClick={() => {
                                  const [mins, secs] = moment.time.split(':');
                                  const seekTime =
                                    parseInt(mins) * 60 + parseInt(secs);
                                  if (videoRef.current) {
                                    videoRef.current.currentTime = seekTime;
                                    setPlaying(true);
                                    videoRef.current.play();
                                  }
                                }}
                              >
                                <PlayCircle />
                              </IconButton>
                            </Stack>
                          </TimelineCard>
                        )
                      )}
                    </Stack>
                  </Box>
                </Box>
              )}

              {/* Tab 3: Assessments */}
              {activeTab === 3 && (
                <Box>
                  <Stack spacing={3}>
                    {candidate.assessments.map((assessment) => (
                      <GlassCard key={assessment.id}>
                        <CardContent>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="flex-start"
                            sx={{ mb: 2 }}
                          >
                            <Box sx={{ flex: 1 }}>
                              <Typography
                                variant="h6"
                                sx={{ fontWeight: 700, mb: 1 }}
                              >
                                {assessment.name}
                              </Typography>
                              <Stack direction="row" spacing={2}>
                                <Typography variant="body2" color="text.secondary">
                                  Completed:{' '}
                                  {formatDateTime(assessment.completedDate)}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Duration: {assessment.duration}
                                </Typography>
                              </Stack>
                            </Box>
                            <Stack alignItems="flex-end" spacing={1}>
                              <Chip
                                label={assessment.status.toUpperCase()}
                                sx={{
                                  bgcolor: alpha(
                                    DESIGN_TOKENS.colors.success.main,
                                    0.1
                                  ),
                                  color: DESIGN_TOKENS.colors.success.main,
                                  fontWeight: 700,
                                }}
                              />
                              <Typography
                                variant="h4"
                                sx={{
                                  fontWeight: 800,
                                  color: getScoreColor(assessment.score),
                                }}
                              >
                                {assessment.score}%
                              </Typography>
                            </Stack>
                          </Stack>
                          <ProgressBar
                            value={assessment.score}
                            barcolor={getScoreColor(assessment.score)}
                            sx={{ mb: 3 }}
                          />
                          <Grid container spacing={2}>
                            {Object.entries(assessment.details).map(
                              ([key, value], idx) => (
                                <Grid item xs={12} sm={4} key={idx}>
                                  <Paper
                                    sx={{
                                      p: 2,
                                      bgcolor: alpha(
                                        DESIGN_TOKENS.colors.primary.main,
                                        0.03
                                      ),
                                      borderRadius: 2,
                                    }}
                                  >
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      sx={{ textTransform: 'capitalize' }}
                                    >
                                      {key.replace(/([A-Z])/g, ' $1').trim()}
                                    </Typography>
                                    <Typography
                                      variant="body1"
                                      sx={{ fontWeight: 700 }}
                                    >
                                      {value}
                                    </Typography>
                                  </Paper>
                                </Grid>
                              )
                            )}
                          </Grid>
                        </CardContent>
                      </GlassCard>
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Tab 4: Timeline */}
              {activeTab === 4 && (
                <Box>
                  <Timeline position="right">
                    {candidate.timeline.map((event, index) => (
                      <TimelineItem key={event.id}>
                        <TimelineOppositeContent
                          color="text.secondary"
                          sx={{ flex: 0.3 }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {formatDateTime(event.date)}
                          </Typography>
                        </TimelineOppositeContent>
                        <TimelineSeparator>
                          <TimelineDot sx={{ bgcolor: event.iconcolor, p: 1.5 }}>
                            {React.cloneElement(event.icon, {
                              sx: { fontSize: 20, color: '#fff' },
                            })}
                          </TimelineDot>
                          {index < candidate.timeline.length - 1 && (
                            <TimelineConnector />
                          )}
                        </TimelineSeparator>
                        <TimelineContent>
                          <TimelineCard>
                            <Typography
                              variant="subtitle1"
                              sx={{ fontWeight: 700, mb: 0.5 }}
                            >
                              {event.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {event.description}
                            </Typography>
                          </TimelineCard>
                        </TimelineContent>
                      </TimelineItem>
                    ))}
                  </Timeline>
                </Box>
              )}
            </ContentCard>
          </Grid>

          {/* Right Column - Sidebar */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              {/* Quick Actions */}
              <GlassCard>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Quick Actions
                  </Typography>
                  <Stack spacing={1.5}>
                    <ActionButton
                      variant="contained"
                      fullWidth
                      startIcon={<CheckCircle />}
                      color="success"
                    >
                      Move to Hired
                    </ActionButton>
                    <ActionButton
                      variant="outlined"
                      fullWidth
                      startIcon={<Event />}
                      onClick={() => setScheduleDialog(true)}
                    >
                      Schedule Interview
                    </ActionButton>
                    <ActionButton
                      variant="outlined"
                      fullWidth
                      startIcon={<Email />}
                      onClick={() => setEmailDialog(true)}
                    >
                      Send Email
                    </ActionButton>
                    <ActionButton
                  variant="outlined"
                  fullWidth
                  startIcon={<Notes />}
                  onClick={() => setNotesDialog(true)}
                >
                  Add Notes
                </ActionButton>
                <ActionButton
                  variant="outlined"
                  fullWidth
                  startIcon={<Compare />}
                >
                  Compare Candidates
                </ActionButton>
                <ActionButton
                  variant="outlined"
                  fullWidth
                  startIcon={<Download />}
                  onClick={handleDownloadResume}
                >
                  Download Resume
                </ActionButton>
                <ActionButton
                  variant="outlined"
                  fullWidth
                  startIcon={<Feedback />}
                  onClick={() => setFeedbackDialog(true)}
                >
                  Leave Feedback
                </ActionButton>
                <ActionButton
                  variant="outlined"
                  color="error"
                  fullWidth
                  startIcon={<Block />}
                  onClick={() => setRejectDialog(true)}
                >
                  Reject Candidate
                </ActionButton>
              </Stack>
            </CardContent>
          </GlassCard>

          {/* Match Breakdown */}
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Match Breakdown
              </Typography>
              <Stack spacing={2.5}>
                {[
                  {
                    label: 'Skills Match',
                    value: candidate.matching.skillsMatch,
                  },
                  {
                    label: 'Experience Match',
                    value: candidate.matching.experienceMatch,
                  },
                  {
                    label: 'Culture Fit',
                    value: candidate.matching.cultureMatch,
                  },
                  {
                    label: 'Location',
                    value: candidate.matching.locationMatch,
                  },
                ].map((item, idx) => (
                  <Box key={idx}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      sx={{ mb: 1 }}
                    >
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {item.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          color: getScoreColor(item.value),
                        }}
                      >
                        {item.value}%
                      </Typography>
                    </Stack>
                    <ProgressBar
                      value={item.value}
                      barcolor={getScoreColor(item.value)}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </GlassCard>

          {/* Personality Traits */}
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Personality & Culture Fit
              </Typography>
              <Stack spacing={2.5}>
                {candidate.personalityTraits.map((trait, idx) => (
                  <Box key={idx}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      sx={{ mb: 1 }}
                    >
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {trait.trait}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          color: getScoreColor(trait.score),
                        }}
                      >
                        {trait.score}%
                      </Typography>
                    </Stack>
                    <ProgressBar
                      value={trait.score}
                      barcolor={getScoreColor(trait.score)}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </GlassCard>

          {/* References */}
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                References
              </Typography>
              <Stack spacing={2}>
                {candidate.references.map((ref) => (
                  <Paper
                    key={ref.id}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.03),
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      sx={{ mb: 1 }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Stack
                          direction="row"
                          spacing={1}
                          alignItems="center"
                          sx={{ mb: 0.5 }}
                        >
                          <Typography
                            variant="subtitle2"
                            sx={{ fontWeight: 700 }}
                          >
                            {ref.name}
                          </Typography>
                          {ref.verified && (
                            <Verified
                              sx={{
                                fontSize: 16,
                                color: DESIGN_TOKENS.colors.success.main,
                              }}
                            />
                          )}
                        </Stack>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          display="block"
                        >
                          {ref.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          display="block"
                        >
                          {ref.relationship}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                      <Tooltip title="Call">
                        <IconButton size="small" href={`tel:${ref.phone}`}>
                          <Phone sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Email">
                        <IconButton size="small" href={`mailto:${ref.email}`}>
                          <Email sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </GlassCard>

          {/* Recruiter Notes */}
          <GlassCard>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Recruiter Notes
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => setNotesDialog(true)}
                >
                  <PersonAdd />
                </IconButton>
              </Stack>
              <Stack spacing={2}>
                {candidate.recruiterNotes.map((note) => (
                  <Paper
                    key={note.id}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: alpha(DESIGN_TOKENS.colors.warning.main, 0.03),
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      sx={{ mb: 1 }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 700 }}
                        >
                          {note.author}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {note.role} • {formatDateTime(note.date)}
                        </Typography>
                      </Box>
                      <Rating value={note.rating} readOnly size="small" />
                    </Stack>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      {note.note}
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            </CardContent>
          </GlassCard>

          {/* Documents */}
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Documents
              </Typography>
              <Stack spacing={2}>
                <Paper
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: alpha(DESIGN_TOKENS.colors.info.main, 0.05),
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <PictureAsPdf
                      sx={{
                        fontSize: 40,
                        color: DESIGN_TOKENS.colors.error.main,
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700 }}
                      >
                        Resume
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {candidate.resume.pages} pages •{' '}
                        {candidate.resume.size}
                      </Typography>
                    </Box>
                    <IconButton size="small" onClick={handleDownloadResume}>
                      <Download />
                    </IconButton>
                  </Stack>
                </Paper>
                <Paper
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: alpha(DESIGN_TOKENS.colors.info.main, 0.05),
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Description
                      sx={{
                        fontSize: 40,
                        color: DESIGN_TOKENS.colors.primary.main,
                      }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700 }}
                      >
                        Cover Letter
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {candidate.coverLetter.pages} page •{' '}
                        {candidate.coverLetter.size}
                      </Typography>
                    </Box>
                    <IconButton size="small">
                      <Download />
                    </IconButton>
                  </Stack>
                </Paper>
              </Stack>
            </CardContent>
          </GlassCard>

          {/* Contact Information */}
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Contact Information
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Email sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {candidate.email}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Phone sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {candidate.phone}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <LocationOn sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {candidate.location}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Schedule sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Availability
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {candidate.availability}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </GlassCard>
        </Stack>
      </Grid>
    </Grid>
  </Container>

  {/* Floating Speed Dial */}
  <SpeedDial
    ariaLabel="Quick Actions"
    sx={{ position: 'fixed', bottom: 24, right: 24 }}
    icon={<SpeedDialIcon />}
    FabProps={{
      sx: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        '&:hover': {
          background: 'linear-gradient(135deg, #5568d3 0%, #6d3a93 100%)',
        },
      },
    }}
  >
    <SpeedDialAction
      icon={<Email />}
      tooltipTitle="Send Email"
      onClick={() => setEmailDialog(true)}
    />
    <SpeedDialAction
      icon={<Event />}
      tooltipTitle="Schedule Interview"
      onClick={() => setScheduleDialog(true)}
    />
    <SpeedDialAction
      icon={<Download />}
      tooltipTitle="Download Resume"
      onClick={handleDownloadResume}
    />
    <SpeedDialAction
      icon={<Notes />}
      tooltipTitle="Add Notes"
      onClick={() => setNotesDialog(true)}
    />
    <SpeedDialAction
      icon={<Print />}
      tooltipTitle="Print Profile"
      onClick={handlePrintProfile}
    />
    <SpeedDialAction icon={<Share />} tooltipTitle="Share Profile" />
  </SpeedDial>

  {/* More Actions Menu */}
  <Menu
    anchorEl={moreActionsAnchor}
    open={Boolean(moreActionsAnchor)}
    onClose={() => setMoreActionsAnchor(null)}
    PaperProps={{ sx: { borderRadius: 2, minWidth: 200 } }}
  >
    <MenuItem
      onClick={() => {
        setNotesDialog(true);
        setMoreActionsAnchor(null);
      }}
    >
      <ListItemIcon>
        <Notes fontSize="small" />
      </ListItemIcon>
      <ListItemText>Add Notes</ListItemText>
    </MenuItem>
    <MenuItem
      onClick={() => {
        setFeedbackDialog(true);
        setMoreActionsAnchor(null);
      }}
    >
      <ListItemIcon>
        <Feedback fontSize="small" />
      </ListItemIcon>
      <ListItemText>Leave Feedback</ListItemText>
    </MenuItem>
    <MenuItem
      onClick={() => {
        handlePrintProfile();
        setMoreActionsAnchor(null);
      }}
    >
      <ListItemIcon>
        <Print fontSize="small" />
      </ListItemIcon>
      <ListItemText>Print Profile</ListItemText>
    </MenuItem>
    <MenuItem onClick={() => setMoreActionsAnchor(null)}>
      <ListItemIcon>
        <Compare fontSize="small" />
      </ListItemIcon>
      <ListItemText>Compare with Others</ListItemText>
    </MenuItem>
    <Divider />
    <MenuItem
      onClick={() => {
        handleBookmark();
        setMoreActionsAnchor(null);
      }}
    >
      <ListItemIcon>
        {bookmarked ? (
          <Bookmark fontSize="small" />
        ) : (
          <BookmarkBorder fontSize="small" />
        )}
      </ListItemIcon>
      <ListItemText>
        {bookmarked ? 'Remove Bookmark' : 'Add Bookmark'}
      </ListItemText>
    </MenuItem>
    <Divider />
    <MenuItem
      onClick={() => {
        setRejectDialog(true);
        setMoreActionsAnchor(null);
      }}
      sx={{ color: 'error.main' }}
    >
      <ListItemIcon>
        <Block fontSize="small" color="error" />
      </ListItemIcon>
      <ListItemText>Reject Candidate</ListItemText>
    </MenuItem>
  </Menu>

  {/* Playback Speed Menu */}
  <Menu
    anchorEl={speedMenuAnchor}
    open={Boolean(speedMenuAnchor)}
    onClose={() => setSpeedMenuAnchor(null)}
  >
    {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
      <MenuItem
        key={speed}
        onClick={() => changePlaybackRate(speed)}
        selected={playbackRate === speed}
      >
        {speed}x
      </MenuItem>
    ))}
  </Menu>

  {/* Email Dialog */}
  <Dialog
    open={emailDialog}
    onClose={() => setEmailDialog(false)}
    maxWidth="md"
    fullWidth
  >
    <DialogTitle>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Send Email to {candidate.name}
        </Typography>
        <IconButton onClick={() => setEmailDialog(false)}>
          <Close />
        </IconButton>
      </Stack>
    </DialogTitle>
    <DialogContent>
      <Stack spacing={3} sx={{ mt: 1 }}>
        <TextField
          fullWidth
          label="To"
          value={candidate.email}
          InputProps={{ readOnly: true }}
        />
        <FormControl fullWidth>
          <InputLabel>Template</InputLabel>
          <Select
            value=""
            onChange={(e) => {
              if (e.target.value === 'interview') {
                setEmailSubject(
                  'Interview Invitation - Senior Full Stack Developer'
                );
                setEmailBody(
                  'Dear ' +
                    candidate.name +
                    ',\n\nWe are impressed with your application...'
                );
              } else if (e.target.value === 'offer') {
                setEmailSubject(
                  'Job Offer - Senior Full Stack Developer'
                );
                setEmailBody(
                  'Dear ' +
                    candidate.name +
                    ',\n\nWe are pleased to offer you...'
                );
              }
            }}
            label="Template"
          >
            <MenuItem value="">Custom Email</MenuItem>
            <MenuItem value="interview">Interview Invitation</MenuItem>
            <MenuItem value="offer">Job Offer</MenuItem>
            <MenuItem value="rejection">Application Update</MenuItem>
            <MenuItem value="followup">Follow Up</MenuItem>
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Subject"
          value={emailSubject}
          onChange={(e) => setEmailSubject(e.target.value)}
        />
        <TextField
          fullWidth
          label="Message"
          multiline
          rows={10}
          value={emailBody}
          onChange={(e) => setEmailBody(e.target.value)}
          placeholder="Write your message here..."
        />
      </Stack>
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setEmailDialog(false)}>Cancel</Button>
      <Button
        variant="contained"
        startIcon={<Send />}
        onClick={handleSendEmail}
      >
        Send Email
      </Button>
    </DialogActions>
  </Dialog>

  {/* Schedule Interview Dialog */}
  <Dialog
    open={scheduleDialog}
    onClose={() => setScheduleDialog(false)}
    maxWidth="sm"
    fullWidth
  >
    <DialogTitle>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Schedule Interview
        </Typography>
        <IconButton onClick={() => setScheduleDialog(false)}>
          <Close />
        </IconButton>
      </Stack>
    </DialogTitle>
    <DialogContent>
      <Stack spacing={3} sx={{ mt: 1 }}>
        <Alert severity="info">
          Schedule an interview with {candidate.name}
        </Alert>
        <FormControl fullWidth>
          <InputLabel>Interview Type</InputLabel>
          <Select defaultValue="" label="Interview Type">
            <MenuItem value="technical">Technical Interview</MenuItem>
            <MenuItem value="behavioral">Behavioral Interview</MenuItem>
            <MenuItem value="system-design">System Design</MenuItem>
            <MenuItem value="cultural">Cultural Fit</MenuItem>
            <MenuItem value="final">Final Round</MenuItem>
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Date & Time"
          type="datetime-local"
          InputLabelProps={{ shrink: true }}
        />
        <FormControl fullWidth>
          <InputLabel>Duration</InputLabel>
          <Select defaultValue="60" label="Duration">
            <MenuItem value="30">30 minutes</MenuItem>
            <MenuItem value="45">45 minutes</MenuItem>
            <MenuItem value="60">60 minutes</MenuItem>
            <MenuItem value="90">90 minutes</MenuItem>
            <MenuItem value="120">2 hours</MenuItem>
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Meeting Link"
          placeholder="https://meet.google.com/..."
        />
        <TextField
          fullWidth
          label="Additional Notes"
          multiline
          rows={3}
          placeholder="Add any special instructions..."
        />
        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Send calendar invite"
        />
        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Send reminder 1 day before"
        />
      </Stack>
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setScheduleDialog(false)}>Cancel</Button>
      <Button
        variant="contained"
        startIcon={<Event />}
        onClick={handleScheduleInterview}
      >
        Schedule Interview
      </Button>
    </DialogActions>
  </Dialog>

  {/* Notes Dialog */}
  <Dialog
    open={notesDialog}
    onClose={() => setNotesDialog(false)}
    maxWidth="sm"
    fullWidth
  >
    <DialogTitle>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Add Notes for {candidate.name}
        </Typography>
        <IconButton onClick={() => setNotesDialog(false)}>
          <Close />
        </IconButton>
      </Stack>
    </DialogTitle>
    <DialogContent>
      <Stack spacing={3} sx={{ mt: 1 }}>
        <TextField
          fullWidth
          label="Your Name"
          placeholder="Enter your name"
        />
        <FormControl fullWidth>
          <InputLabel>Rating</InputLabel>
          <Select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            label="Rating"
          >
            <MenuItem value={5}>⭐⭐⭐⭐⭐ Excellent</MenuItem>
            <MenuItem value={4}>⭐⭐⭐⭐ Very Good</MenuItem>
            <MenuItem value={3}>⭐⭐⭐ Good</MenuItem>
            <MenuItem value={2}>⭐⭐ Fair</MenuItem>
            <MenuItem value={1}>⭐ Poor</MenuItem>
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Notes"
          multiline
          rows={8}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add your notes about this candidate..."
        />
        <Box>
          <Typography
            variant="subtitle2"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            Add Tags
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {[
              'Strong Technical',
              'Good Communicator',
              'Leadership Potential',
              'Culture Fit',
              'Fast Track',
            ].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                onClick={() => {
                  if (tags.includes(tag)) {
                    setTags(tags.filter((t) => t !== tag));
                  } else {
                    setTags([...tags, tag]);
                  }
                }}
                color={tags.includes(tag) ? 'primary' : 'default'}
                variant={tags.includes(tag) ? 'filled' : 'outlined'}
              />
            ))}
          </Stack>
        </Box>
      </Stack>
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setNotesDialog(false)}>Cancel</Button>
      <Button
        variant="contained"
        startIcon={<SaveAlt />}
        onClick={handleSaveNotes}
      >
        Save Notes
      </Button>
    </DialogActions>
  </Dialog>

  {/* Feedback Dialog */}
  <Dialog
    open={feedbackDialog}
    onClose={() => setFeedbackDialog(false)}
    maxWidth="sm"
    fullWidth
  >
    <DialogTitle>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Leave Feedback
        </Typography>
        <IconButton onClick={() => setFeedbackDialog(false)}>
          <Close />
        </IconButton>
      </Stack>
    </DialogTitle>
    <DialogContent>
      <Stack spacing={3} sx={{ mt: 1 }}>
        <Box>
          <Typography
            variant="subtitle2"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            Overall Rating
          </Typography>
          <Rating
            value={rating}
            onChange={(e, newValue) => setRating(newValue)}
            size="large"
            precision={0.5}
          />
        </Box>
        <TextField
          fullWidth
          label="Strengths"
          multiline
          rows={3}
          placeholder="What are this candidate's key strengths?"
        />
        <TextField
          fullWidth
          label="Areas for Improvement"
          multiline
          rows={3}
          placeholder="What areas could be improved?"
        />
        <TextField
          fullWidth
          label="Additional Comments"
          multiline
          rows={4}
          placeholder="Any additional feedback..."
        />
        <FormControl fullWidth>
          <InputLabel>Recommendation</InputLabel>
          <Select defaultValue="" label="Recommendation">
            <MenuItem value="strong-yes">
              ✅ Strong Yes - Move Forward
            </MenuItem>
            <MenuItem value="yes">👍 Yes - Recommend</MenuItem>
            <MenuItem value="maybe">🤔 Maybe - Needs Discussion</MenuItem>
            <MenuItem value="no">👎 No - Do Not Proceed</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setFeedbackDialog(false)}>Cancel</Button>
      <Button
        variant="contained"
        startIcon={<Send />}
        onClick={() => {
          setFeedbackDialog(false);
          showSuccess('Feedback submitted successfully');
        }}
      >
        Submit Feedback
      </Button>
    </DialogActions>
  </Dialog>

  {/* Reject Dialog */}
  <Dialog
    open={rejectDialog}
    onClose={() => setRejectDialog(false)}
    maxWidth="sm"
    fullWidth
  >
    <DialogTitle>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, color: 'error.main' }}
        >
          Reject Candidate
        </Typography>
        <IconButton onClick={() => setRejectDialog(false)}>
          <Close />
        </IconButton>
      </Stack>
    </DialogTitle>
    <DialogContent>
      <Stack spacing={3} sx={{ mt: 1 }}>
        <Alert severity="warning">
          <AlertTitle>Are you sure?</AlertTitle>
          This action will move {candidate.name} to the rejected candidates
          list.
        </Alert>
        <FormControl fullWidth>
          <InputLabel>Rejection Reason</InputLabel>
          <Select defaultValue="" label="Rejection Reason">
            <MenuItem value="qualifications">
              Insufficient Qualifications
            </MenuItem>
            <MenuItem value="experience">Experience Level Mismatch</MenuItem>
            <MenuItem value="skills">Skills Gap</MenuItem>
            <MenuItem value="culture">Culture Fit Concerns</MenuItem>
            <MenuItem value="salary">Salary Expectations</MenuItem>
            <MenuItem value="other">Other Reason</MenuItem>
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Additional Notes"
          multiline
          rows={4}
          placeholder="Provide additional context for rejection..."
        />
        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Send rejection email to candidate"
        />
        <FormControlLabel
          control={<Switch />}
          label="Keep candidate in talent pool for future positions"
        />
      </Stack>
    </DialogContent>
    <DialogActions>
      <Button onClick={() => setRejectDialog(false)}>Cancel</Button>
      <Button
        variant="contained"
        color="error"
        startIcon={<Block />}
        onClick={handleRejectCandidate}
      >
        Confirm Rejection
      </Button>
    </DialogActions>
  </Dialog>
</PageContainer>
  );
};

export default CandidateProfileView;