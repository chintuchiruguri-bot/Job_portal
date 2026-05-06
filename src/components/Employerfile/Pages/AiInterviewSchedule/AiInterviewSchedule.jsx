import React, { useState, useCallback, useRef, useMemo } from 'react';
import {
  Box, Container, Paper, Typography, Button, IconButton, Stack, Grid,
  Chip, Avatar, Divider, TextField, Alert, AlertTitle, Stepper, Step, StepLabel, Slider,
  FormControlLabel, Switch, List, ListItem, ListItemText, ListItemAvatar, Checkbox,
  InputAdornment, CircularProgress, Fade, Zoom, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Snackbar, ToggleButton, ToggleButtonGroup, Drawer, Accordion,
  AccordionSummary, AccordionDetails, Autocomplete, AvatarGroup, Badge,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  SmartToy, CloudUpload, Schedule, Timer, Edit, PlayArrow, CheckCircle,
  ArrowBack, ArrowForward, Psychology, AutoAwesome, InsertDriveFile, PictureAsPdf,
  Article, TextSnippet, Delete, People, Person, WorkHistory, School, EmojiEvents, TrendingUp,
  Speed, AccessTime, CalendarToday, NotificationsActive, Email, Settings, Quiz, LiveHelp,
  Assessment, AutoFixHigh, DocumentScanner, WhatsApp, Videocam, VideoCall, Search, GridView,
  ViewList, TableChart, Business, LocationOn, Sms, FiberManualRecord, EventAvailable, Check,
  Clear, FilterList, ExpandMore, Close, Badge as BadgeIcon, Percent,
  FilterAlt, ClearAll, LocalOffer, Timer as TimerIcon, Notifications, Star,
} from '@mui/icons-material';

// Design System - Modern 2024-2025 Aesthetic
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideInRight = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;
const float = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}`;

const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', bg: 'rgba(6,182,212,0.08)' },
  teal: { main: '#14b8a6', bg: 'rgba(20,184,166,0.08)' },
  orange: { main: '#f97316', bg: 'rgba(249,115,22,0.08)' },
  rose: { main: '#f43f5e', bg: 'rgba(244,63,94,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8', disabled: '#cbd5e1' },
  border: { main: '#e2e8f0', dark: '#cbd5e1', light: '#f1f5f9' },
  background: { default: '#fafbfc', paper: '#ffffff', secondary: '#f8fafc', tertiary: '#f1f5f9' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
  secondary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #d946ef 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #ef4444 100%)',
  forest: 'linear-gradient(135deg, #10b981 0%, #14b8a6 50%, #06b6d4 100%)',
  mesh: 'radial-gradient(at 40% 20%, rgba(99,102,241,0.12) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.08) 0px, transparent 50%)',
};

const SHADOWS = {
  sm: '0 2px 4px rgba(0,0,0,0.04)',
  md: '0 4px 8px rgba(0,0,0,0.04)',
  lg: '0 8px 16px rgba(0,0,0,0.04)',
  xl: '0 16px 32px rgba(0,0,0,0.06)',
  colored: (color, opacity = 0.2) => `0 8px 24px ${alpha(color, opacity)}`,
};

const RADIUS = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24, '2xl': 32, full: 9999 };

// Styled Components
const PageContainer = styled(Box)(() => ({
  minHeight: '100vh', background: COLORS.background.default, position: 'relative',
  '&::before': { content: '""', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: GRADIENTS.mesh, pointerEvents: 'none', zIndex: 0 },
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  background: COLORS.background.paper, borderBottom: `1px solid ${COLORS.border.light}`,
  padding: theme.spacing(2, 0), position: 'sticky', top: 0, zIndex: 100,
  backdropFilter: 'blur(20px)', backgroundColor: 'rgba(255,255,255,0.9)',
}));

const HeroSection = styled(Box)(({ theme }) => ({
  background: GRADIENTS.primary, borderRadius: RADIUS['2xl'], padding: theme.spacing(4, 5),
  color: '#fff', position: 'relative', overflow: 'hidden', marginBottom: theme.spacing(4),
  '&::after': { content: '""', position: 'absolute', top: -100, right: -100, width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)', borderRadius: '50%' },
}));

const GlassCard = styled(Paper)(({ glow, accentColor }) => ({
  background: COLORS.background.paper, borderRadius: RADIUS.xl, border: `1px solid ${COLORS.border.main}`,
  boxShadow: glow ? SHADOWS.colored(accentColor || COLORS.primary.main, 0.15) : SHADOWS.sm,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': { boxShadow: SHADOWS.md, transform: 'translateY(-2px)' },
}));

const StatCard = styled(Box)(({ color = COLORS.primary.main }) => ({
  background: alpha(color, 0.04), borderRadius: RADIUS.lg, padding: 20, border: `1px solid ${alpha(color, 0.08)}`,
  transition: 'all 0.3s ease', '&:hover': { background: alpha(color, 0.08), transform: 'translateY(-2px)' },
}));

const InterviewTypeCard = styled(Paper)(({ selected, typeColor = COLORS.primary.main }) => ({
  borderRadius: RADIUS['2xl'], padding: 24, cursor: 'pointer',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  border: `2px solid ${selected ? typeColor : COLORS.border.main}`,
  background: selected ? alpha(typeColor, 0.02) : COLORS.background.paper,
  boxShadow: selected ? SHADOWS.colored(typeColor, 0.2) : SHADOWS.sm,
  position: 'relative', overflow: 'hidden',
  '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: typeColor, opacity: selected ? 1 : 0, transition: 'opacity 0.3s ease' },
  '&:hover': { transform: 'translateY(-6px) scale(1.01)', boxShadow: SHADOWS.colored(typeColor, 0.25), '&::before': { opacity: 0.5 } },
}));

const TypeIconBox = styled(Box)(({ gradient }) => ({
  width: 64, height: 64, borderRadius: RADIUS.lg, display: 'flex', alignItems: 'center', justifyContent: 'center',
  background: gradient, boxShadow: SHADOWS.lg, animation: `${float} 5s ease-in-out infinite`,
}));

const FeatureBadge = styled(Box)(({ color = COLORS.primary.main }) => ({
  display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: RADIUS.md,
  background: alpha(color, 0.06), border: `1px solid ${alpha(color, 0.12)}`,
  transition: 'all 0.2s ease', '&:hover': { background: alpha(color, 0.1), transform: 'translateX(4px)' },
}));

const DifficultyCard = styled(Paper)(({ selected, levelColor = COLORS.success.main }) => ({
  borderRadius: RADIUS.xl, padding: 24, cursor: 'pointer',
  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
  border: `2px solid ${selected ? levelColor : COLORS.border.main}`,
  background: selected ? alpha(levelColor, 0.03) : COLORS.background.paper,
  boxShadow: selected ? SHADOWS.colored(levelColor, 0.15) : SHADOWS.sm,
  position: 'relative', overflow: 'hidden',
  '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: levelColor, opacity: selected ? 1 : 0, transition: 'opacity 0.3s ease' },
  '&:hover': { transform: 'translateY(-4px)', boxShadow: SHADOWS.colored(levelColor, 0.2) },
}));

const UploadZone = styled(Box)(({ isDragActive }) => ({
  border: `2px dashed ${isDragActive ? COLORS.primary.main : COLORS.border.dark}`,
  borderRadius: RADIUS.xl, padding: 48, textAlign: 'center', cursor: 'pointer',
  transition: 'all 0.3s ease', backgroundColor: isDragActive ? alpha(COLORS.primary.main, 0.05) : 'transparent',
  '&:hover': { borderColor: COLORS.primary.main, backgroundColor: alpha(COLORS.primary.main, 0.03) },
}));

const ConfigSection = styled(Paper)(({ accentColor = COLORS.primary.main }) => ({
  borderRadius: RADIUS.xl, padding: 24, border: `1px solid ${COLORS.border.main}`,
  background: COLORS.background.paper, position: 'relative', overflow: 'hidden',
  '&::before': { content: '""', position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: accentColor },
}));

const SectionHeader = styled(Stack)(() => ({ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 }));
const SectionIcon = styled(Avatar)(({ bgcolor }) => ({ width: 44, height: 44, background: alpha(bgcolor, 0.1), color: bgcolor, borderRadius: RADIUS.md }));

const ModernTextField = styled(TextField)(() => ({
  '& .MuiOutlinedInput-root': { borderRadius: RADIUS.md, background: COLORS.background.secondary,
    '& fieldset': { borderColor: 'transparent' }, '&:hover fieldset': { borderColor: COLORS.border.dark },
    '&.Mui-focused': { background: COLORS.background.paper, boxShadow: `0 0 0 3px ${alpha(COLORS.primary.main, 0.1)}`, '& fieldset': { borderColor: COLORS.primary.main, borderWidth: 2 } },
  },
}));

const PrimaryButton = styled(Button)(() => ({
  borderRadius: RADIUS.md, padding: '12px 28px', fontWeight: 600, textTransform: 'none',
  background: GRADIENTS.primary, color: '#fff', boxShadow: SHADOWS.colored(COLORS.primary.main, 0.3),
  '&:hover': { transform: 'translateY(-2px)', boxShadow: SHADOWS.colored(COLORS.primary.main, 0.5) },
  '&:disabled': { background: COLORS.background.tertiary, color: COLORS.text.disabled, boxShadow: 'none' },
}));

const SecondaryButton = styled(Button)(() => ({
  borderRadius: RADIUS.md, padding: '12px 28px', fontWeight: 600, textTransform: 'none',
  color: COLORS.text.primary, border: `2px solid ${COLORS.border.main}`, background: COLORS.background.paper,
  '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg, color: COLORS.primary.main },
}));

const GhostButton = styled(Button)(() => ({
  borderRadius: RADIUS.md, padding: '10px 20px', fontWeight: 600, textTransform: 'none',
  color: COLORS.text.secondary, background: 'transparent',
  '&:hover': { background: COLORS.background.tertiary, color: COLORS.text.primary },
}));

const SuccessButton = styled(Button)(() => ({
  borderRadius: RADIUS.md, padding: '14px 32px', fontWeight: 600, textTransform: 'none',
  background: GRADIENTS.success, color: '#fff', boxShadow: SHADOWS.colored(COLORS.success.main, 0.3),
  '&:hover': { transform: 'translateY(-2px)', boxShadow: SHADOWS.colored(COLORS.success.main, 0.5) },
}));

const CandidateCard = styled(Paper)(({ selected }) => ({
  borderRadius: RADIUS.xl, padding: 20, cursor: 'pointer',
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  background: selected ? alpha(COLORS.primary.main, 0.02) : COLORS.background.paper,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', position: 'relative', overflow: 'hidden',
  '&::before': selected ? { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: GRADIENTS.primary } : {},
  '&:hover': { borderColor: COLORS.primary.light, boxShadow: SHADOWS.md, transform: 'translateY(-2px)' },
}));

const ScoreBadge = styled(Box)(({ score }) => {
  const color = score >= 8 ? COLORS.success : score >= 6 ? COLORS.warning : COLORS.error;
  return { width: 44, height: 44, borderRadius: RADIUS.md, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: alpha(color.main, 0.1), border: `2px solid ${alpha(color.main, 0.2)}`, color: color.main, fontWeight: 700 };
});

const MatchBadge = styled(Box)(({ percentage }) => {
  const color = percentage >= 80 ? COLORS.success : percentage >= 60 ? COLORS.warning : COLORS.error;
  return { display: 'inline-flex', alignItems: 'center', padding: '6px 12px', borderRadius: RADIUS.full,
    background: alpha(color.main, 0.1), border: `1px solid ${alpha(color.main, 0.2)}`,
    '& .percentage': { fontWeight: 700, fontSize: '0.85rem', color: color.main } };
});

const StatusChip = styled(Chip)(({ statuscolor }) => ({
  height: 28, borderRadius: RADIUS.full, fontWeight: 600, fontSize: '0.75rem',
  background: alpha(statuscolor, 0.1), color: statuscolor, border: `1px solid ${alpha(statuscolor, 0.2)}`,
}));

const SkillChip = styled(Chip)(({ index }) => ({
  height: 26, borderRadius: RADIUS.sm, fontWeight: 500, fontSize: '0.75rem',
  background: COLORS.background.tertiary, color: COLORS.text.secondary, border: `1px solid ${COLORS.border.main}`,
  animation: `${fadeIn} 0.3s ease-out ${index * 0.05}s both`,
}));

const FilterDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': { width: 420, borderRadius: `${RADIUS['2xl']}px 0 0 ${RADIUS['2xl']}px`, border: 'none', boxShadow: SHADOWS.xl },
}));

const FilterHeader = styled(Box)(() => ({ background: GRADIENTS.primary, padding: 24, color: '#fff', position: 'sticky', top: 0, zIndex: 10 }));

const FilterSection = styled(Accordion)(({ accentcolor = COLORS.primary.main }) => ({
  border: 'none', boxShadow: 'none', borderRadius: `${RADIUS.lg}px !important`, marginBottom: 8, overflow: 'hidden',
  '&:before': { display: 'none' }, '&.Mui-expanded': { margin: '0 0 8px 0', background: alpha(accentcolor, 0.02), border: `1px solid ${alpha(accentcolor, 0.1)}` },
}));

const FilterSectionHeader = styled(AccordionSummary)(({ accentcolor = COLORS.primary.main }) => ({
  minHeight: 56, borderRadius: RADIUS.lg, '&:hover': { background: alpha(accentcolor, 0.04) },
  '& .MuiAccordionSummary-content': { margin: '12px 0', alignItems: 'center', gap: 12 }, '&.Mui-expanded': { minHeight: 56, background: alpha(accentcolor, 0.04) },
}));

const FilterIconBadge = styled(Avatar)(({ bgcolor }) => ({ width: 36, height: 36, background: alpha(bgcolor, 0.1), color: bgcolor, borderRadius: RADIUS.md }));

const FilterChip = styled(Chip)(({ selected, chipcolor = COLORS.primary.main }) => ({
  height: 32, borderRadius: RADIUS.md, fontWeight: 500, cursor: 'pointer',
  background: selected ? alpha(chipcolor, 0.15) : 'transparent', border: `1.5px solid ${selected ? chipcolor : COLORS.border.main}`,
  color: selected ? chipcolor : COLORS.text.primary, '&:hover': { background: alpha(chipcolor, 0.1), borderColor: chipcolor },
}));

const AppliedFilterChip = styled(Chip)(() => ({
  height: 28, borderRadius: RADIUS.full, fontWeight: 500, background: COLORS.primary.bg, color: COLORS.primary.main,
  border: `1px solid ${alpha(COLORS.primary.main, 0.2)}`, '& .MuiChip-deleteIcon': { color: COLORS.primary.main },
}));

const ScheduleSlot = styled(Paper)(({ selected, available }) => ({
  borderRadius: RADIUS.lg, padding: 12, cursor: available ? 'pointer' : 'not-allowed', textAlign: 'center',
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  background: selected ? alpha(COLORS.primary.main, 0.05) : COLORS.background.paper, opacity: available ? 1 : 0.5,
  '&:hover': available ? { borderColor: COLORS.primary.main, transform: 'scale(1.03)' } : {},
}));

const QuestionItem = styled(ListItem)(() => ({
  borderRadius: RADIUS.lg, marginBottom: 10, padding: 14, background: COLORS.background.secondary,
  border: `1px solid ${COLORS.border.light}`, '&:hover': { background: COLORS.background.tertiary, transform: 'translateX(4px)' },
}));

// Data
const DESIGNATIONS = ['Software Engineer', 'Senior Software Engineer', 'Tech Lead', 'Engineering Manager', 'Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'DevOps Engineer', 'Data Scientist', 'ML Engineer', 'Product Manager', 'QA Engineer'];
const COMPANIES = ['TCS', 'Infosys', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'Microsoft', 'Google', 'Amazon', 'Meta', 'Apple', 'Oracle', 'Salesforce', 'Adobe'];
const SKILLS = ['React', 'Node.js', 'Python', 'Java', 'JavaScript', 'TypeScript', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'GraphQL', 'REST API', 'Microservices', 'CI/CD', 'Git', 'Machine Learning', 'Django', 'Angular', 'Vue.js', 'Next.js'];
const EXPERIENCE_LEVELS = [{ label: 'Fresher (0-1 years)', value: '0-1' }, { label: 'Junior (1-3 years)', value: '1-3' }, { label: 'Mid-Level (3-5 years)', value: '3-5' }, { label: 'Senior (5-7 years)', value: '5-7' }, { label: 'Lead (7-10 years)', value: '7-10' }, { label: 'Principal (10+ years)', value: '10+' }];
const NOTICE_PERIODS = ['Immediate', '15 Days', '30 Days', '45 Days', '60 Days', '90 Days'];
const LOCATIONS = ['Bangalore', 'Hyderabad', 'Mumbai', 'Chennai', 'Pune', 'Delhi NCR', 'Remote', 'Hybrid'];
const TIME_SLOTS = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'];

const generateMockCandidates = () => {
  const names = ['Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Sneha Reddy', 'Vikram Singh', 'Ananya Gupta', 'Karthik Nair', 'Divya Menon', 'Arjun Rao', 'Meera Iyer', 'Rohan Verma', 'Kavitha S', 'Nikhil Joshi', 'Pooja Agarwal', 'Suresh Kumar', 'Deepa Krishnan', 'Rajesh Bhat', 'Swati Mishra', 'Venkat S', 'Lakshmi N'];
  return names.map((name, i) => ({
    id: `cand_${i + 1}`, name, email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
    initials: name.split(' ').map(n => n[0]).join(''),
    designation: DESIGNATIONS[Math.floor(Math.random() * DESIGNATIONS.length)],
    experience: EXPERIENCE_LEVELS[Math.floor(Math.random() * EXPERIENCE_LEVELS.length)].value,
    location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
    skills: SKILLS.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 5) + 3),
    aiScore: parseFloat((Math.random() * 4 + 6).toFixed(1)),
    jobMatch: Math.floor(Math.random() * 40) + 60,
    appliedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: ['new', 'reviewed', 'shortlisted'][Math.floor(Math.random() * 3)],
    currentCompany: COMPANIES[Math.floor(Math.random() * COMPANIES.length)],
    noticePeriod: NOTICE_PERIODS[Math.floor(Math.random() * NOTICE_PERIODS.length)],
  }));
};

const MOCK_CANDIDATES = generateMockCandidates();

const INTERVIEW_TYPES = [
  { id: 'document', title: 'Document-Based Interview', subtitle: 'Custom Question Bank', description: 'Upload your question document and let AI analyze it.', icon: <CloudUpload />, color: COLORS.secondary.main, gradient: GRADIENTS.secondary, features: [{ icon: <CloudUpload />, text: 'Upload PDF, DOC, DOCX' }, { icon: <DocumentScanner />, text: 'AI extracts questions' }, { icon: <Quiz />, text: 'Custom question pools' }], bestFor: 'Custom assessments', recommended: false },
  { id: 'auto', title: ' AI-Powered Interview', subtitle: 'Smart Generation', description: 'AI analyzes resume and JD to auto-generate questions.', icon: <AutoAwesome />, color: COLORS.primary.main, gradient: GRADIENTS.primary, features: [{ icon: <Psychology />, text: 'AI-powered generation' }, { icon: <Quiz />, text: 'Resume + JD analysis' }, { icon: <Speed />, text: 'Quick setup' }], bestFor: 'Quick screening', recommended: true },
  { id: 'live', title: 'Live Video Interview', subtitle: 'Real-time', description: 'Conduct live video interviews with recording.', icon: <Videocam />, color: COLORS.teal.main, gradient: GRADIENTS.forest, features: [{ icon: <VideoCall />, text: 'HD video' }, { icon: <Schedule />, text: 'Flexible scheduling' }, { icon: <FiberManualRecord />, text: 'Recording' }], bestFor: 'Final rounds', recommended: false },
];

const DIFFICULTY_LEVELS = [
  { id: 'basic', title: 'Basic', subtitle: 'Entry Level', icon: <School />, color: COLORS.success.main, gradient: GRADIENTS.success, description: 'Fundamental concepts.', features: ['Core concepts', 'Basic algorithms', 'Simple coding'], targetAudience: 'Freshers' },
  { id: 'intermediate', title: 'Intermediate', subtitle: 'Mid Level', icon: <WorkHistory />, color: COLORS.warning.main, gradient: GRADIENTS.warning, description: 'Practical scenarios.', features: ['System design', 'Real-world', 'Problem analysis'], targetAudience: 'Mid-level' },
  { id: 'advanced', title: 'Advanced', subtitle: 'Senior Level', icon: <EmojiEvents />, color: COLORS.error.main, gradient: GRADIENTS.warning, description: 'Complex decisions.', features: ['Architecture', 'Scalability', 'Leadership'], targetAudience: 'Senior' },
];

const getFileIcon = (fileName) => {
  const ext = fileName?.split('.').pop()?.toLowerCase();
  if (ext === 'pdf') return <PictureAsPdf sx={{ fontSize: 40, color: COLORS.error.main }} />;
  if (ext === 'doc' || ext === 'docx') return <Article sx={{ fontSize: 40, color: COLORS.primary.main }} />;
  return <InsertDriveFile sx={{ fontSize: 40, color: COLORS.success.main }} />;
};

// Main Component
const InterviewSchedulingSystemV2 = ({ jobId = 'JOB-2024-0847', jobTitle = 'Senior Full Stack Developer', department = 'Engineering', location = 'Bangalore, India' }) => {
  const [currentView, setCurrentView] = useState('candidates');
  const [activeStep, setActiveStep] = useState(0);
  const [candidates] = useState(MOCK_CANDIDATES);
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [candidateSearch, setCandidateSearch] = useState('');
  const [candidateView, setCandidateView] = useState('grid');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [expandedFilters, setExpandedFilters] = useState(['designation', 'skills']);
  const [filters, setFilters] = useState({ designation: [], companyName: [], keySkills: [], matchingPercent: [0, 100], scorePercent: [0, 10], experience: [], noticePeriod: [], preferredLocation: [], status: 'all' });
  const [interviewType, setInterviewType] = useState(null);
  const [interviewName, setInterviewName] = useState('');
  const [deadlineDays, setDeadlineDays] = useState(5);
  const [duration, setDuration] = useState(45);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySMS, setNotifySMS] = useState(false);
  const [notifyWhatsApp, setNotifyWhatsApp] = useState(true);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [extractedQuestions, setExtractedQuestions] = useState([]);
  const [isExtracting, setIsExtracting] = useState(false);
  const [difficultyLevel, setDifficultyLevel] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [interviewerName, setInterviewerName] = useState('');
  const [enableRecording, setEnableRecording] = useState(true);
  const [enableAIAssist, setEnableAIAssist] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const fileInputRef = useRef(null);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.designation.length > 0) count++;
    if (filters.keySkills.length > 0) count++;
    if (filters.matchingPercent[0] > 0 || filters.matchingPercent[1] < 100) count++;
    if (filters.experience.length > 0) count++;
    if (filters.preferredLocation.length > 0) count++;
    if (filters.status !== 'all') count++;
    return count;
  }, [filters]);

  const filteredCandidates = useMemo(() => {
    let filtered = [...candidates];
    if (candidateSearch) {
      const s = candidateSearch.toLowerCase();
      filtered = filtered.filter(c => c.name.toLowerCase().includes(s) || c.email.toLowerCase().includes(s) || c.skills.some(sk => sk.toLowerCase().includes(s)) || c.currentCompany.toLowerCase().includes(s));
    }
    if (filters.designation.length > 0) filtered = filtered.filter(c => filters.designation.includes(c.designation));
    if (filters.keySkills.length > 0) filtered = filtered.filter(c => filters.keySkills.some(skill => c.skills.includes(skill)));
    if (filters.matchingPercent[0] > 0 || filters.matchingPercent[1] < 100) filtered = filtered.filter(c => c.jobMatch >= filters.matchingPercent[0] && c.jobMatch <= filters.matchingPercent[1]);
    if (filters.experience.length > 0) filtered = filtered.filter(c => filters.experience.includes(c.experience));
    if (filters.preferredLocation.length > 0) filtered = filtered.filter(c => filters.preferredLocation.includes(c.location));
    if (filters.status !== 'all') filtered = filtered.filter(c => c.status === filters.status);
    return filtered;
  }, [candidates, candidateSearch, filters]);

  const steps = useMemo(() => {
    const base = [{ label: 'Interview Type' }, { label: 'Configuration' }];
    if (interviewType === 'document') base.push({ label: 'Upload Questions' });
    else if (interviewType === 'auto') base.push({ label: 'Difficulty' });
    else if (interviewType === 'live') base.push({ label: 'Schedule' });
    base.push({ label: 'Review & Launch' });
    return base;
  }, [interviewType]);

  const handleCandidateSelect = useCallback((candidate) => {
    setSelectedCandidates(prev => prev.some(c => c.id === candidate.id) ? prev.filter(c => c.id !== candidate.id) : [...prev, candidate]);
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedCandidates(selectedCandidates.length === filteredCandidates.length ? [] : [...filteredCandidates]);
  }, [selectedCandidates, filteredCandidates]);

  const handleProceedToSchedule = useCallback(() => {
    if (selectedCandidates.length === 0) { setSnackbar({ open: true, message: 'Please select at least one candidate', severity: 'warning' }); return; }
    setCurrentView('schedule');
  }, [selectedCandidates]);

  const handleBackToCandidates = useCallback(() => { setCurrentView('candidates'); setActiveStep(0); setInterviewType(null); }, []);
  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));
  const handleFilterToggle = (key, value) => setFilters(prev => ({ ...prev, [key]: prev[key].includes(value) ? prev[key].filter(v => v !== value) : [...prev[key], value] }));
  const handleClearAllFilters = () => setFilters({ designation: [], companyName: [], keySkills: [], matchingPercent: [0, 100], scorePercent: [0, 10], experience: [], noticePeriod: [], preferredLocation: [], status: 'all' });
  const handleExpandFilter = (panel) => (event, isExpanded) => setExpandedFilters(prev => isExpanded ? [...prev, panel] : prev.filter(p => p !== panel));
  const handleDragOver = useCallback((e) => { e.preventDefault(); setIsDragActive(true); }, []);
  const handleDragLeave = useCallback((e) => { e.preventDefault(); setIsDragActive(false); }, []);
  const handleDrop = useCallback((e) => { e.preventDefault(); setIsDragActive(false); if (e.dataTransfer.files.length > 0) handleFileUpload(e.dataTransfer.files[0]); }, []);
  const handleFileSelect = (e) => { if (e.target.files.length > 0) handleFileUpload(e.target.files[0]); };
  const handleFileUpload = (file) => {
    setUploadedFile(file); setIsExtracting(true);
    setTimeout(() => {
      setExtractedQuestions(['Explain REST vs GraphQL APIs?', 'How would you optimize a slow database query?', 'Describe microservices architecture experience.', 'What is your approach to handling technical debt?', 'Explain CI/CD pipeline implementation.', 'How do you ensure code quality?', 'Describe a challenging bug you fixed.', 'What security best practices do you follow?', 'How do you approach React state management?', 'Explain the CAP theorem.']);
      setIsExtracting(false);
    }, 2500);
  };
  const handleRemoveFile = () => { setUploadedFile(null); setExtractedQuestions([]); };
  const handleNext = () => setActiveStep(p => p + 1);
  const handleBack = () => setActiveStep(p => p - 1);
  const canProceed = useCallback(() => {
    if (activeStep === 0) return interviewType !== null;
    if (activeStep === 1) return interviewName.trim() !== '' && duration > 0;
    if (activeStep === 2) {
      if (interviewType === 'document') return uploadedFile && extractedQuestions.length > 0;
      if (interviewType === 'auto') return difficultyLevel !== null;
      if (interviewType === 'live') return selectedDate && selectedTimeSlot;
    }
    return true;
  }, [activeStep, interviewType, interviewName, duration, uploadedFile, extractedQuestions, difficultyLevel, selectedDate, selectedTimeSlot]);

  const handleStartInterview = useCallback(() => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSnackbar({ open: true, message: `Interview scheduled for ${selectedCandidates.length} candidate(s)!`, severity: 'success' });
      setTimeout(() => { setCurrentView('candidates'); setActiveStep(0); setInterviewType(null); setSelectedCandidates([]); setUploadedFile(null); setExtractedQuestions([]); setDifficultyLevel(null); setInterviewName(''); setSelectedDate(null); setSelectedTimeSlot(null); }, 1500);
    }, 2000);
  }, [selectedCandidates]);

  // Render Functions
  const renderFilterDrawer = () => (
    <FilterDrawer anchor="right" open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)}>
      <FilterHeader>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 44, height: 44 }}><FilterAlt /></Avatar>
            <Box><Typography variant="h6" sx={{ fontWeight: 700 }}>Filters</Typography><Typography variant="body2" sx={{ opacity: 0.9 }}>{activeFilterCount > 0 ? `${activeFilterCount} active` : 'Refine search'}</Typography></Box>
          </Stack>
          <IconButton onClick={() => setFilterDrawerOpen(false)} sx={{ color: '#fff' }}><Close /></IconButton>
        </Stack>
      </FilterHeader>
      <Box sx={{ p: 2.5, flex: 1, overflow: 'auto' }}>
        <SecondaryButton size="small" fullWidth startIcon={<ClearAll />} onClick={handleClearAllFilters} sx={{ mb: 3 }}>Clear All</SecondaryButton>
        {activeFilterCount > 0 && (
          <Box sx={{ mb: 3, p: 2, bgcolor: COLORS.primary.bg, borderRadius: RADIUS.lg }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: COLORS.primary.main, mb: 1, display: 'block' }}>ACTIVE</Typography>
            <Stack direction="row" flexWrap="wrap" gap={0.75}>
              {filters.designation.map(d => <AppliedFilterChip key={d} label={d} size="small" onDelete={() => handleFilterToggle('designation', d)} />)}
              {filters.keySkills.map(s => <AppliedFilterChip key={s} label={s} size="small" onDelete={() => handleFilterToggle('keySkills', s)} />)}
            </Stack>
          </Box>
        )}
        <Stack spacing={1}>
          <FilterSection expanded={expandedFilters.includes('designation')} onChange={handleExpandFilter('designation')} accentcolor={COLORS.primary.main}>
            <FilterSectionHeader expandIcon={<ExpandMore />} accentcolor={COLORS.primary.main}>
              <FilterIconBadge bgcolor={COLORS.primary.main}><BadgeIcon fontSize="small" /></FilterIconBadge>
              <Box><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Designation</Typography></Box>
            </FilterSectionHeader>
            <AccordionDetails>
              <Autocomplete multiple size="small" options={DESIGNATIONS} value={filters.designation} onChange={(e, v) => handleFilterChange('designation', v)} renderInput={(params) => <ModernTextField {...params} placeholder="Search..." />} renderTags={(value, getTagProps) => value.map((option, index) => <Chip {...getTagProps({ index })} label={option} size="small" />)} />
            </AccordionDetails>
          </FilterSection>
          <FilterSection expanded={expandedFilters.includes('skills')} onChange={handleExpandFilter('skills')} accentcolor={COLORS.secondary.main}>
            <FilterSectionHeader expandIcon={<ExpandMore />} accentcolor={COLORS.secondary.main}>
              <FilterIconBadge bgcolor={COLORS.secondary.main}><LocalOffer fontSize="small" /></FilterIconBadge>
              <Box><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Skills</Typography></Box>
            </FilterSectionHeader>
            <AccordionDetails>
              <Autocomplete multiple size="small" options={SKILLS} value={filters.keySkills} onChange={(e, v) => handleFilterChange('keySkills', v)} renderInput={(params) => <ModernTextField {...params} placeholder="Search..." />} renderTags={(value, getTagProps) => value.map((option, index) => <Chip {...getTagProps({ index })} label={option} size="small" sx={{ bgcolor: COLORS.secondary.bg, color: COLORS.secondary.main }} />)} />
            </AccordionDetails>
          </FilterSection>
          <FilterSection expanded={expandedFilters.includes('matching')} onChange={handleExpandFilter('matching')} accentcolor={COLORS.success.main}>
            <FilterSectionHeader expandIcon={<ExpandMore />} accentcolor={COLORS.success.main}>
              <FilterIconBadge bgcolor={COLORS.success.main}><Percent fontSize="small" /></FilterIconBadge>
              <Box><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Match %</Typography></Box>
            </FilterSectionHeader>
            <AccordionDetails>
              <Slider value={filters.matchingPercent} onChange={(e, v) => handleFilterChange('matchingPercent', v)} valueLabelDisplay="auto" min={0} max={100} sx={{ color: COLORS.success.main }} />
            </AccordionDetails>
          </FilterSection>
          <FilterSection expanded={expandedFilters.includes('experience')} onChange={handleExpandFilter('experience')} accentcolor={COLORS.teal.main}>
            <FilterSectionHeader expandIcon={<ExpandMore />} accentcolor={COLORS.teal.main}>
              <FilterIconBadge bgcolor={COLORS.teal.main}><WorkHistory fontSize="small" /></FilterIconBadge>
              <Box><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Experience</Typography></Box>
            </FilterSectionHeader>
            <AccordionDetails>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>{EXPERIENCE_LEVELS.map(exp => <FilterChip key={exp.value} label={exp.label} selected={filters.experience.includes(exp.value)} chipcolor={COLORS.teal.main} onClick={() => handleFilterToggle('experience', exp.value)} />)}</Box>
            </AccordionDetails>
          </FilterSection>
          <FilterSection expanded={expandedFilters.includes('location')} onChange={handleExpandFilter('location')} accentcolor={COLORS.rose.main}>
            <FilterSectionHeader expandIcon={<ExpandMore />} accentcolor={COLORS.rose.main}>
              <FilterIconBadge bgcolor={COLORS.rose.main}><LocationOn fontSize="small" /></FilterIconBadge>
              <Box><Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Location</Typography></Box>
            </FilterSectionHeader>
            <AccordionDetails>
              <Autocomplete multiple size="small" options={LOCATIONS} value={filters.preferredLocation} onChange={(e, v) => handleFilterChange('preferredLocation', v)} renderInput={(params) => <ModernTextField {...params} placeholder="Search..." />} />
            </AccordionDetails>
          </FilterSection>
        </Stack>
      </Box>
      <Box sx={{ p: 2.5, borderTop: `1px solid ${COLORS.border.main}` }}>
        <PrimaryButton fullWidth startIcon={<CheckCircle />} onClick={() => setFilterDrawerOpen(false)}>Apply ({filteredCandidates.length})</PrimaryButton>
      </Box>
    </FilterDrawer>
  );

  const renderCandidateSelection = () => (
    <Fade in timeout={600}>
      <Box>
        <HeroSection>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'center' }} spacing={3}>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <TypeIconBox gradient="rgba(255,255,255,0.2)"><SmartToy sx={{ fontSize: 32 }} /></TypeIconBox>
                <Box>
                  <Typography variant="overline" sx={{ opacity: 0.8 }}>{jobId}</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>{jobTitle}</Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                    <Chip icon={<Business sx={{ fontSize: 16 }} />} label={department} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff' }} />
                    <Chip icon={<LocationOn sx={{ fontSize: 16 }} />} label={location} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff' }} />
                  </Stack>
                </Box>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2}>
              {[{ value: candidates.length, label: 'Applicants', icon: <People /> }, { value: selectedCandidates.length, label: 'Selected', icon: <CheckCircle /> }].map((stat, i) => (
                <Paper key={i} sx={{ px: 3, py: 2, borderRadius: RADIUS.lg, bgcolor: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
                  {stat.icon}<Typography variant="h5" sx={{ fontWeight: 700, mt: 0.5 }}>{stat.value}</Typography><Typography variant="caption" sx={{ opacity: 0.8 }}>{stat.label}</Typography>
                </Paper>
              ))}
            </Stack>
          </Stack>
        </HeroSection>

        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {[{ icon: <People />, value: candidates.length, label: 'Total', color: COLORS.primary.main }, { icon: <CheckCircle />, value: selectedCandidates.length, label: 'Selected', color: COLORS.success.main }, { icon: <TrendingUp />, value: `${(candidates.reduce((a, c) => a + c.jobMatch, 0) / candidates.length).toFixed(0)}%`, label: 'Avg Match', color: COLORS.warning.main }, { icon: <Psychology />, value: (candidates.reduce((a, c) => a + c.aiScore, 0) / candidates.length).toFixed(1), label: 'Avg Score', color: COLORS.secondary.main }].map((stat, i) => (
            <Grid item xs={6} sm={3} key={i}>
              <StatCard color={stat.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Avatar sx={{ bgcolor: alpha(stat.color, 0.15), color: stat.color, width: 44, height: 44, mb: 2 }}>{stat.icon}</Avatar>
                <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color }}>{stat.value}</Typography>
                <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        <GlassCard sx={{ mb: 3, p: 3 }}>
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2.5} alignItems={{ lg: 'center' }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" sx={{ flex: 1 }}>
              <ModernTextField size="small" placeholder="Search..." value={candidateSearch} onChange={(e) => setCandidateSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: COLORS.text.tertiary }} /></InputAdornment> }} sx={{ minWidth: 250 }} />
              <Badge badgeContent={activeFilterCount} color="primary">
                <Button variant={activeFilterCount > 0 ? 'contained' : 'outlined'} startIcon={<FilterList />} onClick={() => setFilterDrawerOpen(true)} sx={{ borderRadius: RADIUS.md, textTransform: 'none', fontWeight: 600, ...(activeFilterCount > 0 ? { background: GRADIENTS.primary } : { borderColor: COLORS.border.main, color: COLORS.text.primary }) }}>Filters</Button>
              </Badge>
              <ToggleButtonGroup value={candidateView} exclusive onChange={(e, v) => v && setCandidateView(v)} size="small">
                <ToggleButton value="grid"><GridView /></ToggleButton>
                <ToggleButton value="list"><ViewList /></ToggleButton>
                <ToggleButton value="table"><TableChart /></ToggleButton>
              </ToggleButtonGroup>
              <Chip label={`${filteredCandidates.length} candidates`} sx={{ fontWeight: 600, bgcolor: COLORS.background.tertiary }} />
            </Stack>
            <Stack direction="row" spacing={2}>
              <SecondaryButton startIcon={selectedCandidates.length === filteredCandidates.length ? <Clear /> : <CheckCircle />} onClick={handleSelectAll}>{selectedCandidates.length === filteredCandidates.length ? 'Deselect' : 'Select All'}</SecondaryButton>
              <PrimaryButton startIcon={<Schedule />} onClick={handleProceedToSchedule} disabled={selectedCandidates.length === 0}>Schedule ({selectedCandidates.length})</PrimaryButton>
            </Stack>
          </Stack>
        </GlassCard>

        {candidateView === 'grid' && (
          <Grid container spacing={2.5}>
            {filteredCandidates.map((c, i) => (
              <Grid item xs={12} sm={6} lg={4} xl={3} key={c.id}>
                <CandidateCard selected={selectedCandidates.some(x => x.id === c.id)} onClick={() => handleCandidateSelect(c)} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.03}s both`, height: '100%' }}>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Badge overlap="circular" anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} badgeContent={selectedCandidates.some(x => x.id === c.id) ? <Avatar sx={{ width: 20, height: 20, bgcolor: COLORS.primary.main, border: '2px solid #fff' }}><Check sx={{ fontSize: 12 }} /></Avatar> : null}>
                          <Avatar sx={{ width: 50, height: 50, bgcolor: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}>{c.initials}</Avatar>
                        </Badge>
                        <Box><Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{c.name}</Typography><Typography variant="caption" color="text.secondary">{c.designation}</Typography></Box>
                      </Stack>
                      <ScoreBadge score={c.aiScore}>{c.aiScore}</ScoreBadge>
                    </Stack>
                    <Divider />
                    <Stack spacing={1.5}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={1} alignItems="center"><Business sx={{ fontSize: 16, color: COLORS.text.tertiary }} /><Typography variant="caption" color="text.secondary">{c.currentCompany}</Typography></Stack>
                        <MatchBadge percentage={c.jobMatch}><span className="percentage">{c.jobMatch}%</span></MatchBadge>
                      </Stack>
                      <Stack direction="row" spacing={3}>
                        <Stack direction="row" spacing={0.75} alignItems="center"><WorkHistory sx={{ fontSize: 15, color: COLORS.text.tertiary }} /><Typography variant="caption" color="text.secondary">{c.experience} yrs</Typography></Stack>
                        <Stack direction="row" spacing={0.75} alignItems="center"><LocationOn sx={{ fontSize: 15, color: COLORS.text.tertiary }} /><Typography variant="caption" color="text.secondary">{c.location}</Typography></Stack>
                      </Stack>
                    </Stack>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {c.skills.slice(0, 4).map((s, idx) => <SkillChip key={idx} label={s} size="small" index={idx} />)}
                      {c.skills.length > 4 && <Chip label={`+${c.skills.length - 4}`} size="small" sx={{ height: 26, bgcolor: COLORS.secondary.bg, color: COLORS.secondary.main, fontWeight: 600, borderRadius: RADIUS.sm }} />}
                    </Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <StatusChip statuscolor={c.status === 'shortlisted' ? COLORS.success.main : c.status === 'reviewed' ? COLORS.warning.main : COLORS.info.main} label={c.status} size="small" />
                      <Typography variant="caption" color="text.tertiary">{new Date(c.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Typography>
                    </Stack>
                  </Stack>
                </CandidateCard>
              </Grid>
            ))}
          </Grid>
        )}

        {candidateView === 'table' && (
          <GlassCard>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: COLORS.background.tertiary }}>
                    <TableCell padding="checkbox"><Checkbox checked={selectedCandidates.length === filteredCandidates.length && filteredCandidates.length > 0} onChange={handleSelectAll} /></TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Candidate</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Designation</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Exp</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>Score</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 600 }}>Match</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCandidates.map((c) => (
                    <TableRow key={c.id} hover selected={selectedCandidates.some(x => x.id === c.id)} onClick={() => handleCandidateSelect(c)} sx={{ cursor: 'pointer' }}>
                      <TableCell padding="checkbox"><Checkbox checked={selectedCandidates.some(x => x.id === c.id)} /></TableCell>
                      <TableCell><Stack direction="row" spacing={2} alignItems="center"><Avatar sx={{ bgcolor: COLORS.primary.bg, color: COLORS.primary.main }}>{c.initials}</Avatar><Box><Typography variant="body2" sx={{ fontWeight: 600 }}>{c.name}</Typography><Typography variant="caption" color="text.secondary">{c.currentCompany}</Typography></Box></Stack></TableCell>
                      <TableCell>{c.designation}</TableCell>
                      <TableCell>{c.experience} yrs</TableCell>
                      <TableCell align="center"><ScoreBadge score={c.aiScore}>{c.aiScore}</ScoreBadge></TableCell>
                      <TableCell align="center"><MatchBadge percentage={c.jobMatch}><span className="percentage">{c.jobMatch}%</span></MatchBadge></TableCell>
                      <TableCell>{c.location}</TableCell>
                      <TableCell><StatusChip statuscolor={c.status === 'shortlisted' ? COLORS.success.main : c.status === 'reviewed' ? COLORS.warning.main : COLORS.info.main} label={c.status} size="small" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassCard>
        )}

        {candidateView === 'list' && (
          <Stack spacing={2}>
            {filteredCandidates.map((c, i) => (
              <CandidateCard key={c.id} selected={selectedCandidates.some(x => x.id === c.id)} onClick={() => handleCandidateSelect(c)} sx={{ animation: `${slideInRight} 0.4s ease-out ${i * 0.02}s both` }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems={{ md: 'center' }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1.5 }}>
                    <Checkbox checked={selectedCandidates.some(x => x.id === c.id)} onClick={e => e.stopPropagation()} onChange={() => handleCandidateSelect(c)} />
                    <Avatar sx={{ width: 52, height: 52, bgcolor: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 600 }}>{c.initials}</Avatar>
                    <Box><Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{c.name}</Typography><Typography variant="body2" color="text.secondary">{c.designation} at {c.currentCompany}</Typography></Box>
                  </Stack>
                  <Stack direction="row" spacing={1} sx={{ flex: 1, flexWrap: 'wrap' }}>{c.skills.slice(0, 5).map((s, idx) => <SkillChip key={idx} label={s} size="small" index={idx} />)}</Stack>
                  <Stack direction="row" spacing={3} alignItems="center">
                    <ScoreBadge score={c.aiScore}>{c.aiScore}</ScoreBadge>
                    <MatchBadge percentage={c.jobMatch}><span className="percentage">{c.jobMatch}%</span></MatchBadge>
                    <StatusChip statuscolor={c.status === 'shortlisted' ? COLORS.success.main : c.status === 'reviewed' ? COLORS.warning.main : COLORS.info.main} label={c.status} />
                  </Stack>
                </Stack>
              </CandidateCard>
            ))}
          </Stack>
        )}
      </Box>
    </Fade>
  );

  const renderInterviewTypeSelection = () => (
    <Fade in timeout={500}>
      <Box>
        <Box sx={{ textAlign: 'center', mb: 5 }}><Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Choose Interview Format</Typography><Typography variant="body1" color="text.secondary">Select the best format for {selectedCandidates.length} candidate{selectedCandidates.length > 1 ? 's' : ''}</Typography></Box>
        <Grid container spacing={3}>
          {INTERVIEW_TYPES.map((type, i) => (
            <Grid item xs={12} md={4} key={type.id}>
              <InterviewTypeCard selected={interviewType === type.id} typeColor={type.color} onClick={() => setInterviewType(type.id)} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`, height: '100%' }}>
                <Stack spacing={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <TypeIconBox gradient={type.gradient}>{React.cloneElement(type.icon, { sx: { fontSize: 28, color: '#fff' } })}</TypeIconBox>
                    <Stack direction="row" spacing={1}>
                      {type.recommended && <Chip label="Recommended" size="small" icon={<Star sx={{ fontSize: 14 }} />} sx={{ bgcolor: COLORS.warning.bg, color: COLORS.warning.dark, fontWeight: 600 }} />}
                      {interviewType === type.id && <Zoom in><Avatar sx={{ bgcolor: type.color, width: 28, height: 28 }}><Check sx={{ fontSize: 16 }} /></Avatar></Zoom>}
                    </Stack>
                  </Stack>
                  <Box><Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>{type.title}</Typography><Typography variant="body2" sx={{ color: type.color, fontWeight: 600 }}>{type.subtitle}</Typography></Box>
                  <Typography variant="body2" color="text.secondary">{type.description}</Typography>
                  <Divider />
                  <Stack spacing={1.5}>{type.features.map((f, idx) => <FeatureBadge key={idx} color={type.color}>{React.cloneElement(f.icon, { sx: { fontSize: 18, color: type.color } })}<Typography variant="caption" sx={{ fontWeight: 500 }}>{f.text}</Typography></FeatureBadge>)}</Stack>
                  <Paper sx={{ p: 2, bgcolor: alpha(type.color, 0.04), borderRadius: RADIUS.md }}><Typography variant="caption" sx={{ fontWeight: 700, color: type.color }}>Best for: {type.bestFor}</Typography></Paper>
                </Stack>
              </InterviewTypeCard>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Fade>
  );

  const renderConfigurationStep = () => (
    <Fade in timeout={500}>
      <Box>
        <Box sx={{ textAlign: 'center', mb: 5 }}><Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Configure Interview</Typography></Box>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Stack spacing={3}>
              <ConfigSection accentColor={COLORS.primary.main}><SectionHeader><SectionIcon bgcolor={COLORS.primary.main}><Edit /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Interview Name</Typography></SectionHeader><ModernTextField fullWidth placeholder="e.g., Technical Round 1" value={interviewName} onChange={(e) => setInterviewName(e.target.value)} /></ConfigSection>
              <ConfigSection accentColor={COLORS.info.main}><SectionHeader><SectionIcon bgcolor={COLORS.info.main}><Timer /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Duration</Typography></SectionHeader><Slider value={duration} onChange={(e, v) => setDuration(v)} min={15} max={120} step={15} marks={[{ value: 15, label: '15m' }, { value: 60, label: '60m' }, { value: 120, label: '2h' }]} sx={{ color: COLORS.info.main, mt: 2 }} /><Paper sx={{ p: 2, mt: 2, bgcolor: COLORS.info.bg, borderRadius: RADIUS.lg, textAlign: 'center' }}><Typography variant="h3" sx={{ fontWeight: 700, color: COLORS.info.main }}>{duration}</Typography><Typography variant="body2" color="text.secondary">Minutes</Typography></Paper></ConfigSection>
              {interviewType !== 'live' && <ConfigSection accentColor={COLORS.warning.main}><SectionHeader><SectionIcon bgcolor={COLORS.warning.main}><CalendarToday /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Deadline</Typography></SectionHeader><Slider value={deadlineDays} onChange={(e, v) => setDeadlineDays(v)} min={1} max={30} marks={[{ value: 1, label: '1d' }, { value: 14, label: '2w' }, { value: 30, label: '1m' }]} sx={{ color: COLORS.warning.main, mt: 2 }} /><Paper sx={{ p: 2, mt: 2, bgcolor: COLORS.warning.bg, borderRadius: RADIUS.lg, textAlign: 'center' }}><Typography variant="h3" sx={{ fontWeight: 700, color: COLORS.warning.main }}>{deadlineDays}</Typography><Typography variant="body2" color="text.secondary">Days</Typography></Paper></ConfigSection>}
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Stack spacing={3}>
              <ConfigSection accentColor={COLORS.success.main}><SectionHeader><SectionIcon bgcolor={COLORS.success.main}><NotificationsActive /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Notifications</Typography></SectionHeader><Stack spacing={2}>
                {[{ state: notifyEmail, setState: setNotifyEmail, icon: <Email />, label: 'Email', color: COLORS.primary.main }, { state: notifySMS, setState: setNotifySMS, icon: <Sms />, label: 'SMS', color: COLORS.info.main }, { state: notifyWhatsApp, setState: setNotifyWhatsApp, icon: <WhatsApp />, label: 'WhatsApp', color: COLORS.success.main }].map((item, idx) => (
                  <Paper key={idx} variant="outlined" sx={{ p: 2, borderRadius: RADIUS.lg, borderColor: item.state ? item.color : COLORS.border.main, bgcolor: item.state ? alpha(item.color, 0.02) : 'transparent' }}>
                    <FormControlLabel control={<Switch checked={item.state} onChange={(e) => item.setState(e.target.checked)} />} label={<Stack direction="row" spacing={1.5} alignItems="center">{React.cloneElement(item.icon, { sx: { fontSize: 20, color: item.state ? item.color : COLORS.text.tertiary } })}<Typography sx={{ fontWeight: item.state ? 600 : 400 }}>{item.label}</Typography></Stack>} />
                  </Paper>
                ))}
              </Stack></ConfigSection>
              <ConfigSection accentColor={COLORS.secondary.main}><SectionHeader><SectionIcon bgcolor={COLORS.secondary.main}><People /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Selected ({selectedCandidates.length})</Typography></SectionHeader><Stack direction="row" flexWrap="wrap" gap={1} sx={{ maxHeight: 180, overflow: 'auto' }}>{selectedCandidates.map((c, idx) => <Chip key={idx} avatar={<Avatar sx={{ bgcolor: COLORS.primary.main }}>{c.initials}</Avatar>} label={c.name} variant="outlined" sx={{ borderRadius: RADIUS.full }} />)}</Stack></ConfigSection>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Fade>
  );

  const renderStep3Content = () => {
    if (interviewType === 'document') return (
      <Fade in timeout={500}>
        <Box>
          <Box sx={{ textAlign: 'center', mb: 5 }}><Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Upload Questions</Typography></Box>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <ConfigSection accentColor={COLORS.secondary.main}><SectionHeader><SectionIcon bgcolor={COLORS.secondary.main}><CloudUpload /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Upload Document</Typography></SectionHeader><input type="file" hidden onChange={handleFileSelect} accept=".pdf,.doc,.docx,.txt" ref={fileInputRef} />
                {!uploadedFile ? <UploadZone isDragActive={isDragActive} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}><Avatar sx={{ width: 80, height: 80, bgcolor: COLORS.secondary.bg, mx: 'auto', mb: 3 }}><CloudUpload sx={{ fontSize: 40, color: COLORS.secondary.main }} /></Avatar><Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Drag & Drop</Typography><Typography variant="body2" color="text.secondary">or click to browse</Typography></UploadZone>
                : <Box><Paper variant="outlined" sx={{ p: 2.5, borderRadius: RADIUS.lg, borderColor: COLORS.success.main, bgcolor: COLORS.success.bg }}><Stack direction="row" spacing={2} alignItems="center">{getFileIcon(uploadedFile.name)}<Box sx={{ flex: 1 }}><Typography sx={{ fontWeight: 600 }}>{uploadedFile.name}</Typography></Box><IconButton size="small" onClick={handleRemoveFile} sx={{ color: COLORS.error.main }}><Delete /></IconButton></Stack></Paper>
                  {isExtracting && <Box sx={{ mt: 4, textAlign: 'center' }}><CircularProgress size={48} sx={{ color: COLORS.secondary.main }} /></Box>}
                  {!isExtracting && extractedQuestions.length > 0 && <Alert severity="success" sx={{ mt: 3, borderRadius: RADIUS.lg }}><AlertTitle sx={{ fontWeight: 600 }}>Success!</AlertTitle>{extractedQuestions.length} questions extracted</Alert>}
                </Box>}
              </ConfigSection>
            </Grid>
            <Grid item xs={12} md={6}>
              <ConfigSection accentColor={COLORS.primary.main}><SectionHeader><SectionIcon bgcolor={COLORS.primary.main}><Quiz /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Extracted Questions</Typography></SectionHeader>
                {extractedQuestions.length === 0 ? <Box sx={{ textAlign: 'center', py: 8 }}><LiveHelp sx={{ fontSize: 64, color: COLORS.text.disabled }} /></Box>
                : <List sx={{ maxHeight: 350, overflow: 'auto' }}>{extractedQuestions.map((q, idx) => <QuestionItem key={idx}><ListItemAvatar><Avatar sx={{ bgcolor: COLORS.primary.main, width: 32, height: 32, fontSize: '0.85rem' }}>{idx + 1}</Avatar></ListItemAvatar><ListItemText primary={q} primaryTypographyProps={{ variant: 'body2' }} /></QuestionItem>)}</List>}
              </ConfigSection>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    );

    if (interviewType === 'auto') return (
      <Fade in timeout={500}>
        <Box>
          <Box sx={{ textAlign: 'center', mb: 5 }}><Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Select Difficulty</Typography></Box>
          <Grid container spacing={3}>
            {DIFFICULTY_LEVELS.map((level, i) => (
              <Grid item xs={12} md={4} key={level.id}>
                <DifficultyCard selected={difficultyLevel === level.id} levelColor={level.color} onClick={() => setDifficultyLevel(level.id)} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`, height: '100%' }}>
                  <Stack spacing={2.5}>
                    <Stack direction="row" justifyContent="space-between"><Avatar sx={{ width: 60, height: 60, background: level.gradient }}>{level.icon}</Avatar>{difficultyLevel === level.id && <Zoom in><Avatar sx={{ bgcolor: level.color, width: 28, height: 28 }}><Check sx={{ fontSize: 16 }} /></Avatar></Zoom>}</Stack>
                    <Box><Typography variant="h6" sx={{ fontWeight: 700 }}>{level.title}</Typography><Chip label={level.subtitle} size="small" sx={{ mt: 0.5, bgcolor: alpha(level.color, 0.1), color: level.color, fontWeight: 600 }} /></Box>
                    <Typography variant="body2" color="text.secondary">{level.description}</Typography>
                    <Divider />
                    <Stack spacing={1}>{level.features.map((f, idx) => <Stack key={idx} direction="row" spacing={1.5} alignItems="center"><CheckCircle sx={{ fontSize: 16, color: level.color }} /><Typography variant="caption">{f}</Typography></Stack>)}</Stack>
                  </Stack>
                </DifficultyCard>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Fade>
    );

    if (interviewType === 'live') {
      const dates = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; });
      return (
        <Fade in timeout={500}>
          <Box>
            <Box sx={{ textAlign: 'center', mb: 5 }}><Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Schedule Interview</Typography></Box>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Stack spacing={3}>
                  <ConfigSection accentColor={COLORS.teal.main}><SectionHeader><SectionIcon bgcolor={COLORS.teal.main}><CalendarToday /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Select Date</Typography></SectionHeader><Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 1 }}>{dates.map((date, idx) => <ScheduleSlot key={idx} selected={selectedDate?.toDateString() === date.toDateString()} available onClick={() => setSelectedDate(date)}><Typography variant="caption" color="text.secondary">{date.toLocaleDateString('en-US', { weekday: 'short' })}</Typography><Typography variant="h6" sx={{ fontWeight: 700 }}>{date.getDate()}</Typography><Typography variant="caption" color="text.secondary">{date.toLocaleDateString('en-US', { month: 'short' })}</Typography></ScheduleSlot>)}</Box></ConfigSection>
                  <ConfigSection accentColor={COLORS.info.main}><SectionHeader><SectionIcon bgcolor={COLORS.info.main}><AccessTime /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Select Time</Typography></SectionHeader><Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1 }}>{TIME_SLOTS.map((slot, idx) => <ScheduleSlot key={idx} selected={selectedTimeSlot === slot} available onClick={() => setSelectedTimeSlot(slot)}><Typography variant="body2" sx={{ fontWeight: selectedTimeSlot === slot ? 700 : 500 }}>{slot}</Typography></ScheduleSlot>)}</Box></ConfigSection>
                </Stack>
              </Grid>
              <Grid item xs={12} md={6}>
                <Stack spacing={3}>
                  <ConfigSection accentColor={COLORS.primary.main}><SectionHeader><SectionIcon bgcolor={COLORS.primary.main}><Person /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Interviewer</Typography></SectionHeader><ModernTextField fullWidth placeholder="Interviewer name" value={interviewerName} onChange={(e) => setInterviewerName(e.target.value)} /></ConfigSection>
                  <ConfigSection accentColor={COLORS.secondary.main}><SectionHeader><SectionIcon bgcolor={COLORS.secondary.main}><Settings /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Options</Typography></SectionHeader><Stack spacing={2}>
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: RADIUS.lg, borderColor: enableRecording ? COLORS.error.main : COLORS.border.main, bgcolor: enableRecording ? COLORS.error.bg : 'transparent' }}><FormControlLabel control={<Switch checked={enableRecording} onChange={(e) => setEnableRecording(e.target.checked)} />} label={<Stack direction="row" spacing={1.5} alignItems="center"><FiberManualRecord sx={{ fontSize: 20, color: COLORS.error.main }} /><Typography>Recording</Typography></Stack>} /></Paper>
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: RADIUS.lg, borderColor: enableAIAssist ? COLORS.secondary.main : COLORS.border.main, bgcolor: enableAIAssist ? COLORS.secondary.bg : 'transparent' }}><FormControlLabel control={<Switch checked={enableAIAssist} onChange={(e) => setEnableAIAssist(e.target.checked)} />} label={<Stack direction="row" spacing={1.5} alignItems="center"><Psychology sx={{ fontSize: 20, color: COLORS.secondary.main }} /><Typography>AI Scoring</Typography></Stack>} /></Paper>
                  </Stack></ConfigSection>
                  {selectedDate && selectedTimeSlot && <Paper sx={{ p: 3, bgcolor: COLORS.teal.bg, borderRadius: RADIUS.xl }}><Stack direction="row" spacing={2.5} alignItems="center"><Avatar sx={{ width: 60, height: 60, background: GRADIENTS.forest }}><EventAvailable sx={{ fontSize: 28 }} /></Avatar><Box><Typography variant="h6" sx={{ fontWeight: 700 }}>{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Typography><Typography sx={{ color: COLORS.teal.main, fontWeight: 600 }}>{selectedTimeSlot} • {duration} min</Typography></Box></Stack></Paper>}
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Fade>
      );
    }
    return null;
  };

  const renderReviewStep = () => {
    const selectedType = INTERVIEW_TYPES.find(t => t.id === interviewType);
    const selectedDiff = DIFFICULTY_LEVELS.find(l => l.id === difficultyLevel);
    return (
      <Fade in timeout={500}>
        <Box>
          <Box sx={{ textAlign: 'center', mb: 5 }}><Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Review & Launch</Typography></Box>
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <GlassCard sx={{ p: 4 }}>
                <Stack spacing={4}>
                  <Stack direction="row" spacing={3} alignItems="center">
                    <TypeIconBox gradient={selectedType?.gradient}>{selectedType?.icon}</TypeIconBox>
                    <Box><Typography variant="h4" sx={{ fontWeight: 700 }}>{interviewName || 'Untitled'}</Typography><Stack direction="row" spacing={1.5} sx={{ mt: 1 }}><Chip label={selectedType?.title} size="small" sx={{ bgcolor: alpha(selectedType?.color, 0.1), color: selectedType?.color, fontWeight: 600 }} />{interviewType === 'auto' && selectedDiff && <Chip label={selectedDiff.title} size="small" sx={{ bgcolor: alpha(selectedDiff.color, 0.1), color: selectedDiff.color, fontWeight: 600 }} />}</Stack></Box>
                  </Stack>
                  <Divider />
                  <Grid container spacing={2}>
                    {interviewType !== 'live' && <Grid item xs={6} sm={3}><StatCard color={COLORS.warning.main}><CalendarToday sx={{ fontSize: 28, color: COLORS.warning.main, mb: 1 }} /><Typography variant="h4" sx={{ fontWeight: 700, color: COLORS.warning.main }}>{deadlineDays}</Typography><Typography variant="caption" color="text.secondary">Days</Typography></StatCard></Grid>}
                    {interviewType === 'live' && selectedDate && <Grid item xs={6} sm={3}><StatCard color={COLORS.teal.main}><EventAvailable sx={{ fontSize: 28, color: COLORS.teal.main, mb: 1 }} /><Typography variant="h5" sx={{ fontWeight: 700, color: COLORS.teal.main }}>{selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Typography><Typography variant="caption" color="text.secondary">{selectedTimeSlot}</Typography></StatCard></Grid>}
                    <Grid item xs={6} sm={3}><StatCard color={COLORS.info.main}><Timer sx={{ fontSize: 28, color: COLORS.info.main, mb: 1 }} /><Typography variant="h4" sx={{ fontWeight: 700, color: COLORS.info.main }}>{duration}</Typography><Typography variant="caption" color="text.secondary">Min</Typography></StatCard></Grid>
                    <Grid item xs={6} sm={3}><StatCard color={COLORS.secondary.main}><Quiz sx={{ fontSize: 28, color: COLORS.secondary.main, mb: 1 }} /><Typography variant="h4" sx={{ fontWeight: 700, color: COLORS.secondary.main }}>{interviewType === 'document' ? extractedQuestions.length : 'Auto'}</Typography><Typography variant="caption" color="text.secondary">Qs</Typography></StatCard></Grid>
                    <Grid item xs={6} sm={3}><StatCard color={COLORS.success.main}><People sx={{ fontSize: 28, color: COLORS.success.main, mb: 1 }} /><Typography variant="h4" sx={{ fontWeight: 700, color: COLORS.success.main }}>{selectedCandidates.length}</Typography><Typography variant="caption" color="text.secondary">Candidates</Typography></StatCard></Grid>
                  </Grid>
                  <Box><Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: COLORS.text.secondary }}>NOTIFICATIONS</Typography><Stack direction="row" spacing={1}>{notifyEmail && <Chip icon={<Email />} label="Email" size="small" sx={{ bgcolor: COLORS.primary.bg, color: COLORS.primary.main }} />}{notifySMS && <Chip icon={<Sms />} label="SMS" size="small" sx={{ bgcolor: COLORS.info.bg, color: COLORS.info.main }} />}{notifyWhatsApp && <Chip icon={<WhatsApp />} label="WhatsApp" size="small" sx={{ bgcolor: COLORS.success.bg, color: COLORS.success.main }} />}</Stack></Box>
                </Stack>
              </GlassCard>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={3}>
                <GlassCard sx={{ p: 3 }}><SectionHeader><SectionIcon bgcolor={COLORS.success.main}><People /></SectionIcon><Typography variant="h6" sx={{ fontWeight: 600 }}>Candidates ({selectedCandidates.length})</Typography></SectionHeader><List sx={{ maxHeight: 280, overflow: 'auto' }}>{selectedCandidates.map((c, idx) => <ListItem key={idx} sx={{ px: 0, py: 1 }}><ListItemAvatar><Avatar sx={{ width: 40, height: 40, bgcolor: COLORS.primary.bg, color: COLORS.primary.main }}>{c.initials}</Avatar></ListItemAvatar><ListItemText primary={c.name} secondary={`${c.aiScore}/10 • ${c.jobMatch}%`} primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }} /></ListItem>)}</List></GlassCard>
                <SuccessButton fullWidth size="large" startIcon={isSubmitting ? <CircularProgress size={22} color="inherit" /> : <PlayArrow />} onClick={handleStartInterview} disabled={isSubmitting} sx={{ py: 2 }}>{isSubmitting ? 'Launching...' : 'Launch Interview'}</SuccessButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Fade>
    );
  };

  const renderScheduleView = () => {
    const getStepContent = (step) => { if (step === 0) return renderInterviewTypeSelection(); if (step === 1) return renderConfigurationStep(); if (step === 2) return renderStep3Content(); if (step === 3) return renderReviewStep(); return null; };
    return (
      <Box>
        <GlassCard sx={{ mb: 4, p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
            <SecondaryButton startIcon={<ArrowBack />} onClick={handleBackToCandidates}>Back</SecondaryButton>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, fontSize: '0.75rem' } }}>{selectedCandidates.slice(0, 4).map((c, i) => <Avatar key={i} sx={{ bgcolor: COLORS.primary.main }}>{c.initials}</Avatar>)}</AvatarGroup>
              <Chip label={`${selectedCandidates.length} Selected`} color="primary" icon={<People sx={{ fontSize: 16 }} />} sx={{ fontWeight: 600 }} />
            </Stack>
          </Stack>
          <Stepper activeStep={activeStep} alternativeLabel>{steps.map((step, i) => <Step key={step.label} completed={i < activeStep}><StepLabel><Typography variant="body2" sx={{ fontWeight: i === activeStep ? 700 : 400 }}>{step.label}</Typography></StepLabel></Step>)}</Stepper>
        </GlassCard>
        <Box sx={{ mb: 4, minHeight: 400 }}>{getStepContent(activeStep)}</Box>
        <GlassCard sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between">
            <SecondaryButton startIcon={<ArrowBack />} onClick={handleBack} disabled={activeStep === 0}>Previous</SecondaryButton>
            <Stack direction="row" spacing={2}>
              <GhostButton onClick={handleBackToCandidates}>Cancel</GhostButton>
              {activeStep < steps.length - 1 && <PrimaryButton endIcon={<ArrowForward />} onClick={handleNext} disabled={!canProceed()}>Continue</PrimaryButton>}
            </Stack>
          </Stack>
        </GlassCard>
      </Box>
    );
  };

  // Main Return
  return (
    <PageContainer>
      <HeaderSection>
        <Container maxWidth="xl">
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ width: 44, height: 44, bgcolor: COLORS.primary.bg, color: COLORS.primary.main }}><SmartToy /></Avatar>
              <Box><Typography variant="h6" sx={{ fontWeight: 700, color: COLORS.text.primary }}>Interview Scheduling</Typography><Typography variant="caption" color="text.secondary">AI-Powered Assessment</Typography></Box>
            </Stack>
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip label={jobId} size="small" variant="outlined" sx={{ fontWeight: 600, borderRadius: RADIUS.md }} />
              <IconButton size="small"><Notifications /></IconButton>
              <IconButton size="small"><Settings /></IconButton>
            </Stack>
          </Stack>
        </Container>
      </HeaderSection>
      <Container maxWidth="xl" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        {currentView === 'candidates' && renderCandidateSelection()}
        {currentView === 'schedule' && renderScheduleView()}
      </Container>
      {renderFilterDrawer()}
      <Snackbar open={snackbar.open} autoHideDuration={5000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })} sx={{ borderRadius: RADIUS.lg, boxShadow: SHADOWS.xl }}>{snackbar.message}</Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default InterviewSchedulingSystemV2;