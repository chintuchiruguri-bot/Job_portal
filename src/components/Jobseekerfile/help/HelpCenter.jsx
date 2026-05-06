// ================================================================
// JOBSEEKER HELP CENTER - COMPREHENSIVE COMPONENT
// Complete help documentation for all JobSeeker features
// Features: Search, Categories, FAQs, Guides, Support, Feedback
// Matching JobSeeker Dashboard Design System
// ================================================================

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Box, Container, Paper, Typography, Stack, Button, IconButton, Chip, Divider,
  TextField, InputAdornment, Menu, MenuItem, Card, CardContent, CardActions, Grid,
  Alert, Dialog, DialogTitle, DialogContent, DialogActions, FormControl, Select,
  InputLabel, Avatar, Badge, Tooltip, LinearProgress, Collapse, List, ListItem,
  ListItemIcon, ListItemText, ListItemAvatar, ListItemSecondaryAction, ListItemButton,
  Accordion, AccordionSummary, AccordionDetails, Tabs, Tab, Snackbar, SpeedDial,
  SpeedDialAction, SpeedDialIcon, Breadcrumbs, Link, useMediaQuery, useTheme,
  Rating, Stepper, Step, StepLabel, StepContent, CircularProgress, Fade, Zoom,
  Drawer, AppBar, Toolbar, ToggleButton, ToggleButtonGroup, AvatarGroup, ButtonGroup,
} from '@mui/material';
import {
  Search as SearchIcon,
  Help as HelpIcon,
  HelpOutline as HelpOutlineIcon,
  QuestionAnswer as FAQIcon,
  MenuBook as GuideIcon,
  VideoLibrary as VideoIcon,
  Article as ArticleIcon,
  LiveHelp as LiveHelpIcon,
  Support as SupportIcon,
  Headset as HeadsetIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Chat as ChatIcon,
  Forum as ForumIcon,
  Feedback as FeedbackIcon,
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Share as ShareIcon,
  Print as PrintIcon,
  Download as DownloadIcon,
  ContentCopy as CopyIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  ChevronRight as ChevronRightIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  Dashboard as DashboardIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  Business as BusinessIcon,
  Assessment as AssessmentIcon,
  TrendingUp as TrendingUpIcon,
  Analytics as AnalyticsIcon,
  VideoCall as VideoCallIcon,
  Event as EventIcon,
  Schedule as ScheduleIcon,
  Description as DescriptionIcon,
  DocumentScanner as ScannerIcon,
  Collections as PortfolioIcon,
  SmartToy as AIIcon,
  Timeline as TimelineIcon,
  NotificationsActive as AlertsIcon,
  Message as MessageIcon,
  CardMembership as SubscriptionIcon,
  EmojiEvents as AchievementsIcon,
  Settings as SettingsIcon,
  AccountBalanceWallet as WalletIcon,
  Receipt as ReceiptIcon,
  ReceiptLong as InvoiceIcon,
  CreditCard as PaymentIcon,
  Security as SecurityIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Notifications as NotificationsIcon,
  Language as LanguageIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  Palette as ThemeIcon,
  Speed as SpeedIcon,
  Refresh as RefreshIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Send as SendIcon,
  AttachFile as AttachIcon,
  CloudUpload as UploadIcon,
  CloudDownload as CloudDownloadIcon,
  PlayCircle as PlayIcon,
  Pause as PauseIcon,
  VolumeUp as VolumeIcon,
  Fullscreen as FullscreenIcon,
  Category as CategoryIcon,
  Label as LabelIcon,
  LocalOffer as TagIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  ViewList as ListViewIcon,
  ViewModule as GridViewIcon,
  Explore as ExploreIcon,
  School as SchoolIcon,
  Lightbulb as TipIcon,
  Rocket as RocketIcon,
  AutoAwesome as AutoAwesomeIcon,
  Verified as VerifiedIcon,
  NewReleases as NewIcon,
  Whatshot as PopularIcon,
  AccessTime as TimeIcon,
  Update as UpdateIcon,
  History as HistoryIcon,
  TrendingFlat as TrendingFlatIcon,
  KeyboardArrowDown as ArrowDownIcon,
  KeyboardArrowUp as ArrowUpIcon,
  OpenInNew as OpenInNewIcon,
  Code as CodeIcon,
  BugReport as BugIcon,
  ReportProblem as ReportIcon,
  Celebration as CelebrationIcon,
  Psychology as PsychologyIcon,
  Handshake as HandshakeIcon,
  Groups as CommunityIcon,
  Campaign as AnnouncementIcon,
  Gavel as TermsIcon,
  Policy as PolicyIcon,
  PrivacyTip as PrivacyIcon,
  ContactSupport as ContactIcon,
  SupportAgent as AgentIcon,
  LocalLibrary as LibraryIcon,
} from '@mui/icons-material';
import { styled, alpha, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const scaleIn = keyframes`
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  padding: theme.spacing(3),
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
    : 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2),
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: 24,
  padding: theme.spacing(5),
  marginBottom: theme.spacing(4),
  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  boxShadow: '0 20px 60px rgba(59, 130, 246, 0.4)',
  textAlign: 'center',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(30%, -30%)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(-30%, 30%)',
  },
}));

const SearchBox = styled(TextField)(({ theme }) => ({
  maxWidth: 600,
  width: '100%',
  '& .MuiOutlinedInput-root': {
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    fontSize: '1.1rem',
    padding: theme.spacing(0.5, 1),
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: '#ffffff',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
    },
    '&.Mui-focused': {
      backgroundColor: '#ffffff',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
    },
  },
}));

const ContentCard = styled(Paper)(({ theme }) => ({
  borderRadius: 16,
  padding: theme.spacing(3),
  animation: `${slideIn} 0.4s ease-out`,
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(0, 0, 0, 0.3)'
    : '0 4px 20px rgba(0, 0, 0, 0.08)',
  background: theme.palette.mode === 'dark'
    ? alpha(theme.palette.background.paper, 0.9)
    : theme.palette.background.paper,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
}));

const CategoryCard = styled(Card)(({ theme, color }) => ({
  borderRadius: 16,
  padding: theme.spacing(3),
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: `0 20px 40px ${alpha(color || theme.palette.primary.main, 0.3)}`,
    borderColor: color || theme.palette.primary.main,
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: color || theme.palette.primary.main,
  },
}));

const QuickLinkCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  padding: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  '&:hover': {
    transform: 'translateX(5px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
    borderColor: theme.palette.primary.main,
  },
}));

const FAQAccordion = styled(Accordion)(({ theme }) => ({
  borderRadius: '12px !important',
  marginBottom: theme.spacing(1.5),
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: 'none',
  '&::before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    margin: `0 0 ${theme.spacing(1.5)} 0`,
    boxShadow: `0 4px 20px ${alpha(theme.palette.primary.main, 0.1)}`,
  },
}));

const ContactCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(3),
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-5px) scale(1.02)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  color: '#ffffff',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 28px',
  textTransform: 'none',
  boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(59, 130, 246, 0.5)',
  },
}));

const FilterChip = styled(Chip)(({ theme, selected }) => ({
  borderRadius: 20,
  fontWeight: 600,
  transition: 'all 0.2s ease',
  backgroundColor: selected
    ? theme.palette.primary.main
    : alpha(theme.palette.primary.main, 0.1),
  color: selected ? '#ffffff' : theme.palette.primary.main,
  '&:hover': {
    backgroundColor: selected
      ? theme.palette.primary.dark
      : alpha(theme.palette.primary.main, 0.2),
  },
}));

const ArticleCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: `0 10px 30px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const VideoThumbnail = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderRadius: 12,
  overflow: 'hidden',
  cursor: 'pointer',
  '&:hover .play-overlay': {
    opacity: 1,
  },
  '& img': {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
}));

const PlayOverlay = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  opacity: 0,
  transition: 'opacity 0.3s ease',
}));

// ============================================
// HELP CENTER DATA
// ============================================
const helpCategories = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'New to JobSeeker? Start here with our quick guides',
    icon: <RocketIcon />,
    color: '#3b82f6',
    articleCount: 12,
    articles: [
      { id: 1, title: 'Creating Your JobSeeker Account', views: 15420, helpful: 98 },
      { id: 2, title: 'Completing Your Profile for Success', views: 12350, helpful: 96 },
      { id: 3, title: 'Understanding the Dashboard', views: 9870, helpful: 94 },
      { id: 4, title: 'Setting Up Job Preferences', views: 8540, helpful: 92 },
    ],
  },
  {
    id: 'dashboard',
    title: 'Dashboard & Overview',
    description: 'Learn about your main dashboard and analytics',
    icon: <DashboardIcon />,
    color: '#10b981',
    articleCount: 8,
    menuItems: ['Overview', 'Profile Verification', 'Performance Analytics'],
  },
  {
    id: 'interviews',
    title: 'Interviews',
    description: 'Master interview scheduling and AI mock interviews',
    icon: <VideoCallIcon />,
    color: '#ec4899',
    articleCount: 15,
    menuItems: ['Interview Schedule', 'Interview Status', 'Mock Interview'],
  },
  {
    id: 'career-tools',
    title: 'Career Tools',
    description: 'Build your resume, scan with AI, and create portfolios',
    icon: <DescriptionIcon />,
    color: '#06b6d4',
    articleCount: 18,
    menuItems: ['Resume Builder', 'AI Resume Scanner', 'Portfolio'],
  },
  {
    id: 'career-growth',
    title: 'Career Growth',
    description: 'Skill analysis, AI coaching, and application tracking',
    icon: <TrendingUpIcon />,
    color: '#8b5cf6',
    articleCount: 14,
    menuItems: ['Skill Analysis', 'Career Coach AI', 'Application Tracker'],
  },
  {
    id: 'job-search',
    title: 'Job Search',
    description: 'Set up alerts and manage your saved jobs',
    icon: <WorkIcon />,
    color: '#f59e0b',
    articleCount: 10,
    menuItems: ['Job Alerts', 'Saved Jobs'],
  },
  {
    id: 'communication',
    title: 'Communication',
    description: 'Messaging and networking with employers',
    icon: <MessageIcon />,
    color: '#06b6d4',
    articleCount: 9,
    menuItems: ['Messages', 'Notifications'],
  },
  {
    id: 'billing',
    title: 'Billing & Wallet',
    description: 'Manage subscriptions, invoices, and wallet',
    icon: <WalletIcon />,
    color: '#10b981',
    articleCount: 12,
    menuItems: ['Wallet', 'Billing History', 'Invoices', 'Subscription Plans'],
  },
  {
    id: 'account',
    title: 'Account & Settings',
    description: 'Profile settings, security, and achievements',
    icon: <SettingsIcon />,
    color: '#6b7280',
    articleCount: 16,
    menuItems: ['Subscription', 'Achievements', 'Settings', 'Privacy'],
  },
];

const popularArticles = [
  { id: 1, title: 'How to Create a Winning Resume with AI', category: 'Career Tools', views: 45230, icon: <DescriptionIcon /> },
  { id: 2, title: 'Preparing for Your First AI Mock Interview', category: 'Interviews', views: 38540, icon: <VideoCallIcon /> },
  { id: 3, title: 'Understanding Your Skill Analysis Report', category: 'Career Growth', views: 29870, icon: <AnalyticsIcon /> },
  { id: 4, title: 'Setting Up Effective Job Alerts', category: 'Job Search', views: 25640, icon: <AlertsIcon /> },
  { id: 5, title: 'Managing Your Wallet and Payments', category: 'Billing', views: 22350, icon: <WalletIcon /> },
  { id: 6, title: 'Upgrading to Premium: What You Get', category: 'Account', views: 19870, icon: <SubscriptionIcon /> },
];

const faqData = [
  {
    category: 'Account & Profile',
    questions: [
      {
        q: 'How do I create a JobSeeker account?',
        a: 'Click "Sign Up" on the homepage, enter your email and create a password, verify your email, and complete your profile. You can also sign up using Google or LinkedIn for faster registration.',
      },
      {
        q: 'How do I verify my profile?',
        a: 'Go to Dashboard > Profile Verification. Upload your ID proof, educational certificates, and work experience documents. Verification typically takes 24-48 hours.',
      },
      {
        q: 'Can I have multiple profiles?',
        a: 'No, each user can only have one JobSeeker profile. However, you can create different versions of your resume for different job applications.',
      },
      {
        q: 'How do I delete my account?',
        a: 'Go to Settings > Account > Delete Account. Note that this action is irreversible and will remove all your data, applications, and history.',
      },
    ],
  },
  {
    category: 'Interviews',
    questions: [
      {
        q: 'How does the AI Mock Interview work?',
        a: 'Our AI analyzes your responses in real-time, evaluates body language through video, assesses speech patterns, and provides detailed feedback on areas like confidence, clarity, and technical knowledge.',
      },
      {
        q: 'Can I reschedule an interview?',
        a: 'Yes, go to Interview Schedule, find the interview, and click "Reschedule". You can propose new times which the employer will need to confirm.',
      },
      {
        q: 'What equipment do I need for video interviews?',
        a: 'You need a stable internet connection (minimum 5 Mbps), a webcam, microphone, and a quiet environment. We recommend using Chrome or Firefox for best compatibility.',
      },
      {
        q: 'How do I access my interview feedback?',
        a: 'After completing an interview (mock or real), go to Interview Status to view detailed feedback, scores, and improvement suggestions.',
      },
    ],
  },
  {
    category: 'Resume & Portfolio',
    questions: [
      {
        q: 'How does the AI Resume Scanner work?',
        a: 'Upload your resume and our AI analyzes it against ATS requirements, checks formatting, evaluates keyword optimization, and provides a score with specific improvement suggestions.',
      },
      {
        q: 'Can I download my resume in different formats?',
        a: 'Yes, the Resume Builder allows you to download in PDF, DOCX, and plain text formats. You can also share a live link to your resume.',
      },
      {
        q: 'How do I add projects to my portfolio?',
        a: 'Go to Portfolio > Add Project. Enter project details, upload images/videos, add links, and tag relevant skills. You can reorder projects by dragging them.',
      },
      {
        q: 'Is my portfolio public?',
        a: 'By default, your portfolio is private. You can make it public in Portfolio Settings, or share a unique link with specific employers.',
      },
    ],
  },
  {
    category: 'Job Search & Applications',
    questions: [
      {
        q: 'How do Job Alerts work?',
        a: 'Set your preferences (job title, location, salary range, etc.) and we\'ll notify you when matching jobs are posted. You can customize alert frequency (instant, daily, weekly).',
      },
      {
        q: 'How do I track my applications?',
        a: 'The Application Tracker shows all your applications with their current status. You can filter by status, date, company, and add notes to each application.',
      },
      {
        q: 'Can I withdraw an application?',
        a: 'Yes, go to Application Tracker, find the application, and click "Withdraw". Note that some employers may still see your initial application.',
      },
      {
        q: 'How does the AI matching work?',
        a: 'Our AI analyzes your skills, experience, preferences, and application history to recommend jobs with the highest match percentage.',
      },
    ],
  },
  {
    category: 'Billing & Subscription',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Credit/Debit Cards (Visa, Mastercard, RuPay), UPI, Net Banking, and digital wallets (Paytm, Google Pay, PhonePe). You can also use your JobSeeker Wallet.',
      },
      {
        q: 'How do I add money to my wallet?',
        a: 'Go to Wallet > Add Money, enter the amount, select payment method, and complete the transaction. Look out for bonus offers on wallet top-ups!',
      },
      {
        q: 'Can I get a refund?',
        a: 'Refunds are available within 7 days of purchase for unused services. Go to Billing History, select the transaction, and click "Request Refund". Processing takes 5-7 business days.',
      },
      {
        q: 'How do I cancel my subscription?',
        a: 'Go to Subscription Plans > Manage Subscription > Cancel. You\'ll retain access until the current billing period ends. No partial refunds for cancellations.',
      },
      {
        q: 'Where can I download my invoices?',
        a: 'Go to Invoices in the Billing section. You can view, download as PDF, print, or email any invoice to yourself.',
      },
    ],
  },
  {
    category: 'Career Coach AI',
    questions: [
      {
        q: 'What can the AI Career Coach help with?',
        a: 'Our AI Coach provides personalized career advice, helps with interview preparation, suggests skill improvements, reviews your career goals, and creates action plans.',
      },
      {
        q: 'Is the AI Career Coach available 24/7?',
        a: 'Yes! The AI Coach is available round-the-clock. For human career counseling, check our premium plans for scheduled sessions.',
      },
      {
        q: 'How accurate is the Skill Analysis?',
        a: 'Our skill analysis is based on your profile, assessments, and market data. It has a 90%+ accuracy rate when compared with industry standards.',
      },
    ],
  },
];

const videoTutorials = [
  { id: 1, title: 'Complete JobSeeker Walkthrough', duration: '15:30', category: 'Getting Started', thumbnail: '🎬' },
  { id: 2, title: 'Building a Professional Resume', duration: '12:45', category: 'Resume', thumbnail: '📝' },
  { id: 3, title: 'Mastering AI Mock Interviews', duration: '18:20', category: 'Interviews', thumbnail: '🎤' },
  { id: 4, title: 'Setting Up Effective Job Alerts', duration: '08:15', category: 'Job Search', thumbnail: '🔔' },
  { id: 5, title: 'Understanding Your Analytics', duration: '10:30', category: 'Dashboard', thumbnail: '📊' },
  { id: 6, title: 'Wallet & Payments Guide', duration: '07:45', category: 'Billing', thumbnail: '💳' },
];

const menuHelpGuides = [
  {
    category: 'Main Dashboard',
    icon: <DashboardIcon />,
    color: '#3b82f6',
    items: [
      {
        name: 'Overview',
        path: '/app/dashboard',
        description: 'Your central hub showing job matches, upcoming interviews, application status, and personalized recommendations.',
        tips: ['Check daily for new job matches', 'Review your profile completion score', 'Monitor application deadlines'],
      },
      {
        name: 'Profile Verification',
        path: '/app/verification',
        description: 'Verify your identity, education, and work experience to increase profile credibility and trust.',
        tips: ['Verified profiles get 3x more views', 'Upload clear, readable documents', 'Verification takes 24-48 hours'],
      },
      {
        name: 'Performance Analytics',
        path: '/app/performance',
        description: 'Track your job search performance, application success rates, and interview conversion metrics.',
        tips: ['Review weekly to identify trends', 'Compare with industry benchmarks', 'Set improvement goals'],
      },
    ],
  },
  {
    category: 'Interviews',
    icon: <VideoCallIcon />,
    color: '#ec4899',
    items: [
      {
        name: 'Interview Schedule',
        path: '/app/interview-schedule',
        description: 'View and manage all your scheduled interviews. Get reminders, join video calls, and track interview history.',
        tips: ['Set reminders 30 mins before', 'Test your setup beforehand', 'Prepare questions for the interviewer'],
      },
      {
        name: 'Interview Status',
        path: '/app/interview-status',
        description: 'Track the status of all your interviews - pending, completed, and feedback received.',
        tips: ['Follow up if no response in 5 days', 'Review feedback to improve', 'Note common questions asked'],
      },
      {
        name: 'Mock Interview',
        path: '/app/mock-interview',
        description: 'Practice with our AI-powered mock interviews. Get real-time feedback on your responses, body language, and communication.',
        tips: ['Practice at least 3 times before real interviews', 'Review AI feedback carefully', 'Record and watch yourself'],
        badge: 'AI Powered',
      },
    ],
  },
  {
    category: 'Career Tools',
    icon: <DescriptionIcon />,
    color: '#06b6d4',
    items: [
      {
        name: 'Resume Builder',
        path: '/app/resume',
        description: 'Create professional resumes with our templates. AI-assisted content suggestions and ATS optimization.',
        tips: ['Use keywords from job descriptions', 'Keep it to 1-2 pages', 'Update for each application'],
      },
      {
        name: 'AI Resume Scanner',
        path: '/app/resume-scan',
        description: 'Scan your resume against ATS requirements. Get a detailed score and improvement suggestions.',
        tips: ['Aim for 80%+ ATS score', 'Fix formatting issues first', 'Add missing keywords'],
        badge: 'AI Powered',
      },
      {
        name: 'Portfolio',
        path: '/app/portfolio',
        description: 'Showcase your projects, achievements, and work samples. Create a professional online presence.',
        tips: ['Include 5-8 best projects', 'Add visuals and demos', 'Keep descriptions concise'],
      },
    ],
  },
  {
    category: 'Career Growth',
    icon: <TrendingUpIcon />,
    color: '#8b5cf6',
    items: [
      {
        name: 'Skill Analysis',
        path: '/app/skill-analysis',
        description: 'Get a detailed breakdown of your skills vs market demand. Identify gaps and opportunities.',
        tips: ['Focus on high-demand skills', 'Take skill assessments', 'Track improvement over time'],
      },
      {
        name: 'Career Coach AI',
        path: '/app/career-coach',
        description: 'Your personal AI career advisor. Get guidance on career paths, salary negotiations, and growth strategies.',
        tips: ['Be specific with questions', 'Set career goals first', 'Review suggestions weekly'],
        badge: 'AI Powered',
      },
      {
        name: 'Application Tracker',
        path: '/app/application-tracker',
        description: 'Track all your job applications in one place. Monitor status, set reminders, and manage follow-ups.',
        tips: ['Update status regularly', 'Add notes after each interaction', 'Set follow-up reminders'],
      },
    ],
  },
  {
    category: 'Job Search',
    icon: <WorkIcon />,
    color: '#f59e0b',
    items: [
      {
        name: 'Job Alerts',
        path: '/app/alerts',
        description: 'Set up customized alerts for new job postings matching your preferences.',
        tips: ['Be specific with criteria', 'Enable instant alerts for dream jobs', 'Review and refine weekly'],
      },
      {
        name: 'Saved Jobs',
        path: '/app/saved-jobs',
        description: 'Save interesting jobs to apply later. Organize with folders and track application deadlines.',
        tips: ['Apply within 48 hours of saving', 'Organize by priority', 'Set deadline reminders'],
      },
    ],
  },
  {
    category: 'Communication',
    icon: <MessageIcon />,
    color: '#06b6d4',
    items: [
      {
        name: 'Messages',
        path: '/app/messages',
        description: 'Communicate with recruiters and employers. Share documents, schedule meetings, and track conversations.',
        tips: ['Respond within 24 hours', 'Keep messages professional', 'Use templates for efficiency'],
      },
    ],
  },
  {
    category: 'Billing & Wallet',
    icon: <WalletIcon />,
    color: '#10b981',
    items: [
      {
        name: 'Wallet',
        path: '/app/wallet',
        description: 'Manage your JobSeeker wallet. Add money, view transactions, redeem rewards, and withdraw funds.',
        tips: ['Check for cashback offers', 'Enable auto-pay for subscriptions', 'Redeem reward points before expiry'],
      },
      {
        name: 'Billing History',
        path: '/app/billing-history',
        description: 'View all your transactions, payments, and refunds. Download statements for your records.',
        tips: ['Download monthly statements', 'Track spending patterns', 'Set budget alerts'],
      },
      {
        name: 'Invoices',
        path: '/app/invoices',
        description: 'Access and download all your invoices. Email or print for expense reports.',
        tips: ['Download for tax purposes', 'Check GST details', 'Request invoice corrections if needed'],
      },
      {
        name: 'Subscription Plans',
        path: '/app/subscription-plans',
        description: 'Compare plans, upgrade or downgrade your subscription, and manage billing preferences.',
        tips: ['Compare features before upgrading', 'Look for annual discounts', 'Cancel anytime with no penalty'],
      },
    ],
  },
  {
    category: 'Account',
    icon: <SettingsIcon />,
    color: '#6b7280',
    items: [
      {
        name: 'Subscription',
        path: '/app/subscription',
        description: 'View your current plan, benefits, and usage. Upgrade for more features.',
        tips: ['Check usage limits', 'Explore premium features', 'Review before renewal'],
      },
      {
        name: 'Achievements',
        path: '/app/achievements',
        description: 'View badges and achievements you\'ve earned. Complete challenges to unlock rewards.',
        tips: ['Complete profile for first badge', 'Daily login streaks earn rewards', 'Share achievements on LinkedIn'],
      },
      {
        name: 'Settings',
        path: '/app/settings',
        description: 'Customize your account preferences, notifications, privacy, and security settings.',
        tips: ['Enable 2FA for security', 'Review notification preferences', 'Update privacy settings'],
      },
    ],
  },
];

// ============================================
// MAIN COMPONENT
// ============================================
const HelpCenter = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [articleDialogOpen, setArticleDialogOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);
  const [bookmarkedArticles, setBookmarkedArticles] = useState([]);
  const [helpfulArticles, setHelpfulArticles] = useState({});

  // Search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    
    let results = [];
    
    // Search in categories
    helpCategories.forEach(cat => {
      if (cat.title.toLowerCase().includes(query) || cat.description.toLowerCase().includes(query)) {
        results.push({ type: 'category', ...cat });
      }
    });

    // Search in FAQs
    faqData.forEach(section => {
      section.questions.forEach(faq => {
        if (faq.q.toLowerCase().includes(query) || faq.a.toLowerCase().includes(query)) {
          results.push({ type: 'faq', category: section.category, ...faq });
        }
      });
    });

    // Search in menu guides
    menuHelpGuides.forEach(guide => {
      guide.items.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)) {
          results.push({ type: 'guide', category: guide.category, ...item });
        }
      });
    });

    // Search in articles
    popularArticles.forEach(article => {
      if (article.title.toLowerCase().includes(query)) {
        results.push({ type: 'article', ...article });
      }
    });

    return results.slice(0, 10);
  }, [searchQuery]);

  // Handlers
  const handleFAQChange = (panel) => (event, isExpanded) => {
    setExpandedFAQ(isExpanded ? panel : null);
  };

  const handleBookmark = (articleId) => {
    setBookmarkedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
    showSnackbar(bookmarkedArticles.includes(articleId) ? 'Removed from bookmarks' : 'Added to bookmarks', 'success');
  };

  const handleHelpful = (articleId, isHelpful) => {
    setHelpfulArticles(prev => ({ ...prev, [articleId]: isHelpful }));
    showSnackbar('Thank you for your feedback!', 'success');
  };

  const handleSubmitFeedback = () => {
    if (feedbackRating === 0) {
      showSnackbar('Please select a rating', 'warning');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFeedbackDialogOpen(false);
      setFeedbackRating(0);
      setFeedbackText('');
      showSnackbar('Thank you for your feedback! We appreciate it.', 'success');
    }, 1500);
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleCopyLink = (text) => {
    navigator.clipboard.writeText(text);
    showSnackbar('Link copied to clipboard!', 'success');
  };

  // Render Header
  const renderHeader = () => (
    <HeaderCard>
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 3, bgcolor: 'rgba(255,255,255,0.2)' }}>
          <HelpIcon sx={{ fontSize: 48 }} />
        </Avatar>
        <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
          How can we help you?
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, maxWidth: 600, mx: 'auto' }}>
          Search our knowledge base or browse categories to find answers to your questions
        </Typography>
        
        <SearchBox
          placeholder="Search for help articles, FAQs, tutorials..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary', fontSize: 28 }} />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton onClick={() => setSearchQuery('')}>
                  <CloseIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ mx: 'auto', display: 'block' }}
        />

        {/* Search Results Dropdown */}
        {searchResults.length > 0 && (
          <Paper sx={{ maxWidth: 600, mx: 'auto', mt: 1, borderRadius: 3, maxHeight: 400, overflow: 'auto' }}>
            <List>
              {searchResults.map((result, index) => (
                <ListItemButton key={index} onClick={() => setSearchQuery('')}>
                  <ListItemIcon>
                    {result.type === 'category' && result.icon}
                    {result.type === 'faq' && <FAQIcon color="primary" />}
                    {result.type === 'guide' && <GuideIcon color="secondary" />}
                    {result.type === 'article' && <ArticleIcon color="info" />}
                  </ListItemIcon>
                  <ListItemText 
                    primary={result.title || result.name || result.q}
                    secondary={result.type.charAt(0).toUpperCase() + result.type.slice(1) + (result.category ? ` • ${result.category}` : '')}
                  />
                  <ChevronRightIcon color="action" />
                </ListItemButton>
              ))}
            </List>
          </Paper>
        )}

        {/* Quick Stats */}
        <Stack direction="row" spacing={4} justifyContent="center" sx={{ mt: 4 }}>
          {[
            { label: 'Help Articles', value: '150+' },
            { label: 'Video Tutorials', value: '25+' },
            { label: 'FAQs', value: '80+' },
          ].map((stat, index) => (
            <Box key={index} sx={{ textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>{stat.value}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>{stat.label}</Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </HeaderCard>
  );

  // Render Categories
  const renderCategories = () => (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        Browse by Category
      </Typography>
      <Grid container spacing={3}>
        {helpCategories.map((category, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={category.id}>
            <CategoryCard 
              color={category.color}
              onClick={() => {
                setSelectedCategory(category);
                setActiveTab(2);
              }}
              sx={{ animationDelay: `${index * 0.1}s` }}
            >
              <Stack spacing={2}>
                <Avatar sx={{ bgcolor: alpha(category.color, 0.1), width: 56, height: 56 }}>
                  {React.cloneElement(category.icon, { sx: { color: category.color, fontSize: 28 } })}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{category.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {category.description}
                  </Typography>
                  <Chip 
                    label={`${category.articleCount} articles`} 
                    size="small" 
                    sx={{ bgcolor: alpha(category.color, 0.1), color: category.color }}
                  />
                </Box>
              </Stack>
            </CategoryCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // Render Popular Articles
  const renderPopularArticles = () => (
    <ContentCard sx={{ mb: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          <PopularIcon sx={{ mr: 1, verticalAlign: 'middle', color: '#ef4444' }} />
          Popular Articles
        </Typography>
        <Button endIcon={<ArrowForwardIcon />}>View All</Button>
      </Stack>
      <Grid container spacing={2}>
        {popularArticles.map((article) => (
          <Grid item xs={12} sm={6} md={4} key={article.id}>
            <ArticleCard onClick={() => { setSelectedArticle(article); setArticleDialogOpen(true); }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                    {article.icon}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {article.title}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip label={article.category} size="small" variant="outlined" />
                      <Typography variant="caption" color="text.secondary">
                        {article.views.toLocaleString()} views
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </ArticleCard>
          </Grid>
        ))}
      </Grid>
    </ContentCard>
  );

  // Render Menu Guides
  const renderMenuGuides = () => (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        <GuideIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
        Feature Guides
      </Typography>
      <Grid container spacing={3}>
        {menuHelpGuides.map((guide, guideIndex) => (
          <Grid item xs={12} md={6} key={guideIndex}>
            <ContentCard>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ bgcolor: alpha(guide.color, 0.1) }}>
                  {React.cloneElement(guide.icon, { sx: { color: guide.color } })}
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{guide.category}</Typography>
              </Stack>
              <List disablePadding>
                {guide.items.map((item, itemIndex) => (
                  <ListItemButton 
                    key={itemIndex}
                    sx={{ borderRadius: 2, mb: 1 }}
                    onClick={() => setSelectedGuide(item)}
                  >
                    <ListItemText 
                      primary={
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{item.name}</Typography>
                          {item.badge && (
                            <Chip label={item.badge} size="small" color="secondary" sx={{ height: 20, fontSize: '0.65rem' }} />
                          )}
                        </Stack>
                      }
                      secondary={item.description}
                      secondaryTypographyProps={{ noWrap: true }}
                    />
                    <ChevronRightIcon color="action" />
                  </ListItemButton>
                ))}
              </List>
            </ContentCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // Render FAQs
  const renderFAQs = () => (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        <FAQIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
        Frequently Asked Questions
      </Typography>
      {faqData.map((section, sectionIndex) => (
        <ContentCard key={sectionIndex} sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
            {section.category}
          </Typography>
          {section.questions.map((faq, faqIndex) => (
            <FAQAccordion
              key={faqIndex}
              expanded={expandedFAQ === `${sectionIndex}-${faqIndex}`}
              onChange={handleFAQChange(`${sectionIndex}-${faqIndex}`)}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: 600 }}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary" sx={{ mb: 2 }}>{faq.a}</Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="caption" color="text.secondary">Was this helpful?</Typography>
                  <IconButton size="small" onClick={() => handleHelpful(`${sectionIndex}-${faqIndex}`, true)}>
                    <ThumbUpIcon fontSize="small" color={helpfulArticles[`${sectionIndex}-${faqIndex}`] === true ? 'primary' : 'action'} />
                  </IconButton>
                  <IconButton size="small" onClick={() => handleHelpful(`${sectionIndex}-${faqIndex}`, false)}>
                    <ThumbDownIcon fontSize="small" color={helpfulArticles[`${sectionIndex}-${faqIndex}`] === false ? 'error' : 'action'} />
                  </IconButton>
                </Stack>
              </AccordionDetails>
            </FAQAccordion>
          ))}
        </ContentCard>
      ))}
    </Box>
  );

  // Render Video Tutorials
  const renderVideoTutorials = () => (
    <ContentCard sx={{ mb: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          <VideoIcon sx={{ mr: 1, verticalAlign: 'middle', color: '#ef4444' }} />
          Video Tutorials
        </Typography>
        <Button endIcon={<ArrowForwardIcon />}>View All</Button>
      </Stack>
      <Grid container spacing={3}>
        {videoTutorials.map((video) => (
          <Grid item xs={12} sm={6} md={4} key={video.id}>
            <Card sx={{ borderRadius: 3, cursor: 'pointer', '&:hover': { transform: 'scale(1.02)' }, transition: 'all 0.2s' }}>
              <Box sx={{ 
                height: 140, 
                bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                position: 'relative',
              }}>
                <Typography variant="h1">{video.thumbnail}</Typography>
                <Box sx={{ 
                  position: 'absolute', 
                  bottom: 8, 
                  right: 8, 
                  bgcolor: 'rgba(0,0,0,0.7)', 
                  px: 1, 
                  py: 0.5, 
                  borderRadius: 1 
                }}>
                  <Typography variant="caption" sx={{ color: 'white' }}>{video.duration}</Typography>
                </Box>
              </Box>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{video.title}</Typography>
                <Typography variant="caption" color="text.secondary">{video.category}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </ContentCard>
  );

  // Render Contact Support
  const renderContactSupport = () => (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        <SupportIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
        Need More Help?
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <ContactCard gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)">
            <Stack alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                <ChatIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Live Chat</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, textAlign: 'center' }}>
                Chat with our support team in real-time
              </Typography>
              <Chip label="Online 24/7" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} />
            </Stack>
          </ContactCard>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ContactCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
            <Stack alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                <EmailIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Email Support</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, textAlign: 'center' }}>
                Get help via email within 24 hours
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>support@jobseeker.com</Typography>
            </Stack>
          </ContactCard>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ContactCard gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)">
            <Stack alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                <PhoneIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Phone Support</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, textAlign: 'center' }}>
                Call us for immediate assistance
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>+91 1800-123-4567</Typography>
            </Stack>
          </ContactCard>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <ContactCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
            <Stack alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                <ForumIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Community</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, textAlign: 'center' }}>
                Join our community forum
              </Typography>
              <Chip label="10K+ Members" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }} />
            </Stack>
          </ContactCard>
        </Grid>
      </Grid>
    </Box>
  );

  // Render Quick Links
  const renderQuickLinks = () => (
    <ContentCard>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Quick Links</Typography>
      <Grid container spacing={2}>
        {[
          { title: 'Terms of Service', icon: <TermsIcon />, path: '/terms' },
          { title: 'Privacy Policy', icon: <PrivacyIcon />, path: '/privacy' },
          { title: 'Report a Bug', icon: <BugIcon />, path: '/report-bug' },
          { title: 'Feature Request', icon: <TipIcon />, path: '/feature-request' },
          { title: 'API Documentation', icon: <CodeIcon />, path: '/api-docs' },
          { title: 'System Status', icon: <SpeedIcon />, path: '/status' },
        ].map((link, index) => (
          <Grid item xs={6} sm={4} md={2} key={index}>
            <QuickLinkCard>
              <Stack alignItems="center" spacing={1}>
                {link.icon}
                <Typography variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }}>
                  {link.title}
                </Typography>
              </Stack>
            </QuickLinkCard>
          </Grid>
        ))}
      </Grid>
    </ContentCard>
  );

  // Render Feedback Dialog
  const renderFeedbackDialog = () => (
    <Dialog open={feedbackDialogOpen} onClose={() => setFeedbackDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Share Your Feedback</Typography>
          <IconButton onClick={() => setFeedbackDialogOpen(false)}><CloseIcon /></IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <Box textAlign="center">
            <Typography variant="body1" sx={{ mb: 2 }}>How was your experience with our Help Center?</Typography>
            <Rating
              value={feedbackRating}
              onChange={(e, newValue) => setFeedbackRating(newValue)}
              size="large"
              sx={{ fontSize: 48 }}
            />
          </Box>
          <TextField
            label="Tell us more (optional)"
            multiline
            rows={4}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="What can we improve? What did you like?"
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={() => setFeedbackDialogOpen(false)}>Cancel</Button>
        <GradientButton onClick={handleSubmitFeedback} disabled={loading}>
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit Feedback'}
        </GradientButton>
      </DialogActions>
    </Dialog>
  );

  // Render Guide Detail Dialog
  const renderGuideDialog = () => (
    <Dialog 
      open={Boolean(selectedGuide)} 
      onClose={() => setSelectedGuide(null)} 
      maxWidth="md" 
      fullWidth 
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      {selectedGuide && (
        <>
          <DialogTitle sx={{ pb: 1 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 800 }}>{selectedGuide.name}</Typography>
                {selectedGuide.badge && <Chip label={selectedGuide.badge} color="secondary" size="small" />}
              </Stack>
              <IconButton onClick={() => setSelectedGuide(null)}><CloseIcon /></IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3}>
              <Alert severity="info" sx={{ borderRadius: 2 }}>
                <Typography variant="body2"><strong>Path:</strong> {selectedGuide.path}</Typography>
              </Alert>
              
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Description</Typography>
                <Typography color="text.secondary">{selectedGuide.description}</Typography>
              </Box>

              {selectedGuide.tips && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    <TipIcon sx={{ mr: 1, verticalAlign: 'middle', color: '#f59e0b' }} />
                    Pro Tips
                  </Typography>
                  <List>
                    {selectedGuide.tips.map((tip, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckIcon sx={{ color: '#10b981' }} />
                        </ListItemIcon>
                        <ListItemText primary={tip} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              <Divider />

              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="body2" color="text.secondary">Was this helpful?</Typography>
                <IconButton onClick={() => handleHelpful(selectedGuide.name, true)}>
                  <ThumbUpIcon color={helpfulArticles[selectedGuide.name] === true ? 'primary' : 'action'} />
                </IconButton>
                <IconButton onClick={() => handleHelpful(selectedGuide.name, false)}>
                  <ThumbDownIcon color={helpfulArticles[selectedGuide.name] === false ? 'error' : 'action'} />
                </IconButton>
                <Box sx={{ flex: 1 }} />
                <Tooltip title="Copy Link">
                  <IconButton onClick={() => handleCopyLink(`https://jobseeker.com/help${selectedGuide.path}`)}>
                    <CopyIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Print">
                  <IconButton onClick={() => window.print()}>
                    <PrintIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button variant="outlined" onClick={() => setSelectedGuide(null)}>Close</Button>
            <GradientButton onClick={() => window.location.href = selectedGuide.path}>
              Go to {selectedGuide.name}
            </GradientButton>
          </DialogActions>
        </>
      )}
    </Dialog>
  );

  return (
    <PageContainer>
      {loading && <LinearProgress sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }} />}

      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
          <Link underline="hover" color="inherit" href="/app/dashboard" sx={{ display: 'flex', alignItems: 'center' }}>
            <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />Dashboard
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 600 }}>Help Center</Typography>
        </Breadcrumbs>

        {/* Header with Search */}
        {renderHeader()}

        {/* Tabs */}
        <ContentCard sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons="auto"
            centered={!isMobile}
            sx={{
              '& .MuiTab-root': {
                fontWeight: 600,
                textTransform: 'none',
                minWidth: 120,
              },
            }}
          >
            <Tab icon={<ExploreIcon />} label="Browse" iconPosition="start" />
            <Tab icon={<FAQIcon />} label="FAQs" iconPosition="start" />
            <Tab icon={<GuideIcon />} label="Feature Guides" iconPosition="start" />
            <Tab icon={<VideoIcon />} label="Tutorials" iconPosition="start" />
            <Tab icon={<SupportIcon />} label="Contact Us" iconPosition="start" />
          </Tabs>
        </ContentCard>

        {/* Tab Content */}
        {activeTab === 0 && (
          <>
            {renderCategories()}
            {renderPopularArticles()}
            {renderQuickLinks()}
          </>
        )}

        {activeTab === 1 && renderFAQs()}

        {activeTab === 2 && renderMenuGuides()}

        {activeTab === 3 && renderVideoTutorials()}

        {activeTab === 4 && renderContactSupport()}

        {/* Feedback Button */}
        <Box sx={{ textAlign: 'center', my: 4 }}>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            Can't find what you're looking for?
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="outlined" startIcon={<FeedbackIcon />} onClick={() => setFeedbackDialogOpen(true)}>
              Give Feedback
            </Button>
            <GradientButton startIcon={<ContactIcon />} onClick={() => setActiveTab(4)}>
              Contact Support
            </GradientButton>
          </Stack>
        </Box>

        {/* Dialogs */}
        {renderFeedbackDialog()}
        {renderGuideDialog()}

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            severity={snackbar.severity}
            variant="filled"
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Speed Dial */}
        {!isMobile && (
          <SpeedDial
            ariaLabel="Help Actions"
            sx={{ position: 'fixed', bottom: 32, right: 32 }}
            icon={<SpeedDialIcon />}
          >
            <SpeedDialAction icon={<ChatIcon />} tooltipTitle="Live Chat" onClick={() => showSnackbar('Live chat opening...', 'info')} />
            <SpeedDialAction icon={<FeedbackIcon />} tooltipTitle="Feedback" onClick={() => setFeedbackDialogOpen(true)} />
            <SpeedDialAction icon={<RefreshIcon />} tooltipTitle="Refresh" onClick={() => showSnackbar('Page refreshed!', 'info')} />
          </SpeedDial>
        )}
      </Container>
    </PageContainer>
  );
};

export default HelpCenter;