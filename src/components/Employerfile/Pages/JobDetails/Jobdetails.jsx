import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Container, Paper, Typography, Button, IconButton, Stack, Grid, Card, CardContent,
  Chip, Avatar, Divider, Tabs, Tab, TextField, Switch, FormControlLabel, List, ListItem,
  ListItemIcon, ListItemText, LinearProgress, Breadcrumbs, Link, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert, Tooltip, Badge, Menu, MenuItem, Select, FormControl,
  InputLabel, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Skeleton,
  ToggleButton, ToggleButtonGroup, Slider, Checkbox, FormGroup, InputAdornment, Drawer,
  AlertTitle, Rating, AvatarGroup, RadioGroup, Radio,
  SpeedDial, SpeedDialAction, SpeedDialIcon, Pagination, Collapse,
} from '@mui/material';
import {
  Timeline, TimelineItem, TimelineSeparator, TimelineConnector,
  TimelineContent, TimelineDot, TimelineOppositeContent,
} from '@mui/lab';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ArrowBack, Edit, Share, MoreVert, ContentCopy, Delete, Pause, PlayArrow, CheckCircle,
  Schedule, LocationOn, Work, AttachMoney, CalendarToday, Visibility, People, Description,
  Settings, Analytics, Email, Download, Launch, Business, Timer, EmojiEvents, Star,
  Assessment, SearchOff, Warning, Info, Close, NavigateNext, Home, ViewModule, ViewList,
  TableChart, Search, Psychology, RecordVoiceOver, Face, Mood, WorkHistory, Verified,
  TuneRounded, SortRounded, KeyboardArrowDown, KeyboardArrowUp, Phone, Clear, Assignment,
  Event, Send, SmartToy, BookmarkBorder, Bookmark, CompareArrows, Notes, PersonAdd,
  GroupAdd, Block, Refresh, BarChart, TrendingUp, AccessTime, HistoryToggleOff,
  NotificationsActive, AddCircle, ExpandMore, LightbulbOutlined, AutoAwesome,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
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
    height: '60vh',
    background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
}));

const HeaderSection = styled(Paper)(({ theme }) => ({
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
    top: -100,
    right: -100,
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  background: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(theme.palette.mode === 'dark' ? '#fff' : '#000', 0.08)}`,
  boxShadow: DESIGN_TOKENS.shadows.glass,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: DESIGN_TOKENS.shadows.hover,
    borderColor: DESIGN_TOKENS.colors.primary.main,
  },
}));

const StatCard = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  animation: `${fadeIn} 0.6s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, transparent, currentColor, transparent)',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover::before': { opacity: 1 },
}));

const ContentCard = styled(Paper)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.xl,
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  background: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(theme.palette.mode === 'dark' ? '#fff' : '#000', 0.06)}`,
  boxShadow: DESIGN_TOKENS.shadows.glass,
  position: 'relative',
  zIndex: 1,
  animation: `${fadeIn} 0.6s ease-out`,
}));

const StatusChip = styled(Chip)(({ status }) => {
  const statusConfig = {
    active: { bg: DESIGN_TOKENS.colors.success.main, color: '#fff' },
    draft: { bg: DESIGN_TOKENS.colors.warning.main, color: '#fff' },
    closed: { bg: '#6b7280', color: '#fff' },
    paused: { bg: DESIGN_TOKENS.colors.info.main, color: '#fff' },
  };
  const config = statusConfig[status] || statusConfig.active;
  return {
    backgroundColor: config.bg,
    color: config.color,
    fontWeight: 700,
    fontSize: '0.875rem',
    boxShadow: `0 4px 12px ${alpha(config.bg, 0.3)}`,
  };
});

const ApplicantCard = styled(GlassCard)(({ theme, selected }) => ({
  marginBottom: theme.spacing(2),
  cursor: 'pointer',
  border: selected ? `2px solid ${DESIGN_TOKENS.colors.primary.main}` : `1px solid ${alpha(theme.palette.mode === 'dark' ? '#fff' : '#000', 0.08)}`,
  backgroundColor: selected ? alpha(DESIGN_TOKENS.colors.primary.main, 0.05) : theme.palette.background.paper,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: selected ? `linear-gradient(90deg, ${DESIGN_TOKENS.colors.primary.main}, ${DESIGN_TOKENS.colors.secondary.main})` : 'transparent',
    transition: 'all 0.3s ease',
  },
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
  '&:hover': { background: alpha(DESIGN_TOKENS.colors.primary.main, 0.05) },
}));

const SelectionBar = styled(Paper)(({ theme }) => ({
  position: 'sticky',
  top: 0,
  zIndex: 100,
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
  animation: `${slideInRight} 0.4s ease-out`,
}));

const FilterChip = styled(Chip)(({ theme, active }) => ({
  borderRadius: 20,
  fontWeight: 500,
  transition: 'all 0.2s ease',
  backgroundColor: active ? DESIGN_TOKENS.colors.primary.main : 'transparent',
  color: active ? '#fff' : theme.palette.text.primary,
  border: `1px solid ${active ? DESIGN_TOKENS.colors.primary.main : theme.palette.divider}`,
  '&:hover': {
    backgroundColor: active ? DESIGN_TOKENS.colors.primary.dark : alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.3)}`,
  },
}));

const QuickActionButton = styled(Button)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  textTransform: 'none',
  fontWeight: 600,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(37, 99, 235, 0.3)',
  },
}));

const ComparisonCard = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(2),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '4px 0 0 4px',
  },
}));

const AnimatedBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': { animation: `${pulse} 2s infinite` },
}));

// ==================== FLOATING ACTION BUTTON ====================
const FloatingActions = ({ onRefresh, onExport, onNotifications }) => (
  <SpeedDial
    ariaLabel="Quick Actions"
    sx={{ position: 'fixed', bottom: 24, right: 24 }}
    icon={<SpeedDialIcon />}
    FabProps={{
      sx: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #6d3a93 100%)' },
      },
    }}
  >
    <SpeedDialAction icon={<Refresh />} tooltipTitle="Refresh Data" onClick={onRefresh} />
    <SpeedDialAction icon={<Download />} tooltipTitle="Export All" onClick={onExport} />
    <SpeedDialAction icon={<NotificationsActive />} tooltipTitle="Notifications" onClick={onNotifications} />
  </SpeedDial>
);

// ==================== MAIN COMPONENT ====================
const JobDetailsEnhanced = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [shareDialog, setShareDialog] = useState(false);
  const [copied, setCopied] = useState(false);

  // View & Filter States
  const [viewMode, setViewMode] = useState('card');
  const [filterDrawer, setFilterDrawer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('matchScore');
  const [sortOrder, setSortOrder] = useState('desc');
  const [sortAnchorEl, setSortAnchorEl] = useState(null);
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(12);

  // Selection States
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [aiInterviewDialog, setAiInterviewDialog] = useState(false);
  const [bulkActionAnchorEl, setBulkActionAnchorEl] = useState(null);
  const [scheduleSuccess, setScheduleSuccess] = useState(false);

  // Enhanced States
  const [compareMode, setCompareMode] = useState(false);
  const [compareCandidates, setCompareCandidates] = useState([]);
  const [compareDialog, setCompareDialog] = useState(false);
  const [bookmarked, setBookmarked] = useState([]);
  const [notesDialog, setNotesDialog] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [candidateNotes, setCandidateNotes] = useState({});
  const [candidateTags, setCandidateTags] = useState({});
  const [activityDrawer, setActivityDrawer] = useState(false);
  const [exportDialog, setExportDialog] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(true);

  const [filterPresets] = useState([
    { name: 'Top Matches', filters: { matchScoreRange: [85, 100] } },
    { name: 'AI Interview Pending', filters: { aiCompleted: false } },
    { name: 'High Performers', filters: { aiScoreRange: [80, 100], matchScoreRange: [80, 100] } },
  ]);

  // Filter States
  const [filters, setFilters] = useState({
    aiScoreRange: [0, 100],
    matchScoreRange: [0, 100],
    experienceType: [],
    status: [],
    verified: false,
    bookmarkedOnly: false,
    aiCompleted: null,
  });

  const allStatuses = ['applied', 'screening', 'shortlisted', 'interviewing', 'offered', 'hired', 'rejected'];

  // Activity State
  const [activities] = useState([
    {
      id: 1,
      type: 'application',
      title: 'New Application',
      description: 'John Smith applied for this position',
      timestamp: new Date('2025-11-15T10:30:00'),
      user: 'System',
    },
    {
      id: 2,
      type: 'interview',
      title: 'AI Interview Completed',
      description: 'Ranga Kumar Ch completed AI Interview with score 95%',
      timestamp: new Date('2025-11-12T14:00:00'),
      user: 'AI System',
    },
  ]);

  // Load Data
  useEffect(() => {
    loadJobDetails();
  }, [jobId]);

  const loadJobDetails = async () => {
    setLoading(true);
    setTimeout(() => {
      const mockJob = {
        id: parseInt(jobId) || 1,
        title: 'Senior Full Stack Developer',
        department: 'Engineering',
        location: 'San Francisco, CA (Hybrid)',
        jobType: 'Full-Time',
        salary: '$120,000 - $180,000',
        status: 'active',
        postedDate: new Date('2025-11-01T10:00:00'),
        closingDate: new Date('2025-12-31T23:59:59'),
        views: 1247,
        applications: 156,
        shortlisted: 23,
        interviewed: 12,
        offers: 3,
        hired: 1,
        description: `We are seeking an experienced Senior Full Stack Developer to join our dynamic engineering team.`,
        responsibilities: [
          'Design and develop full-stack web applications',
          'Architect scalable solutions',
          'Mentor junior developers',
        ],
        requirements: [
          "Bachelor's degree in Computer Science",
          '5+ years of experience',
          'Strong proficiency in React, Node.js, TypeScript',
        ],
        benefits: [
          'Competitive salary and equity',
          'Comprehensive health insurance',
          'Flexible work arrangements',
        ],
        skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
        applicationLink: 'https://jobs.techcorp.com/senior-full-stack-developer',
        team: [
          { name: 'Alice Johnson', role: 'Engineering Manager', avatar: 'AJ' },
          { name: 'Bob Smith', role: 'Technical Lead', avatar: 'BS' },
        ],
      };

      // 15 DIVERSE CANDIDATES
      const mockApplicants = [
        {
          id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA', appliedDate: new Date('2025-11-15T10:30:00'),
          status: 'interviewing', experience: '6 years', experienceType: 'experienced',
          currentRole: 'Software Engineer at Google', avatar: 'JS',
          aiInterview: { completed: true, score: 87, facialScore: 92, voiceScore: 85, expressionScore: 84, verified: true, completedDate: new Date('2025-11-14T15:30:00') },
          matching: { overall: 92, skillsMatch: 95, experienceMatch: 98 },
          skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'], keySkills: ['React', 'Node.js'],
          availability: '2 weeks notice', expectedSalary: '$160,000',
        },
        {
          id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '+1 (555) 234-5678',
          location: 'New York, NY', appliedDate: new Date('2025-11-14T09:15:00'),
          status: 'shortlisted', experience: '4 years', experienceType: 'experienced',
          currentRole: 'Frontend Developer at Amazon', avatar: 'SJ',
          aiInterview: { completed: true, score: 78, facialScore: 80, voiceScore: 76, expressionScore: 78, verified: true, completedDate: new Date('2025-11-13T11:00:00') },
          matching: { overall: 85, skillsMatch: 88, experienceMatch: 82 },
          skills: ['React', 'TypeScript', 'CSS', 'GraphQL'], keySkills: ['React', 'TypeScript'],
          availability: 'Immediate', expectedSalary: '$140,000',
        },
        {
          id: 3, name: 'Ranga Kumar Ch', email: 'ranga.kumar.ch@email.com', phone: '+1 (555) 345-6789',
          location: 'San Jose, CA', appliedDate: new Date('2025-11-13T09:15:00'),
          status: 'offered', experience: '8 years', experienceType: 'experienced',
          currentRole: 'Lead Engineer at Facebook', avatar: 'MC',
          aiInterview: { completed: true, score: 95, facialScore: 96, voiceScore: 94, expressionScore: 95, verified: true, completedDate: new Date('2025-11-12T14:00:00') },
          matching: { overall: 98, skillsMatch: 100, experienceMatch: 100 },
          skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'], keySkills: ['React', 'Node.js', 'TypeScript'],
          availability: '1 month notice', expectedSalary: '$200,000',
        },
        {
          id: 4, name: 'Emily Davis', email: 'emily.davis@email.com', phone: '+1 (555) 456-7890',
          location: 'Austin, TX', appliedDate: new Date('2025-11-16T11:00:00'),
          status: 'screening', experience: 'Fresher', experienceType: 'fresher',
          currentRole: 'Recent Graduate - CS Major', avatar: 'ED',
          aiInterview: { completed: false, score: null, verified: false },
          matching: { overall: 68, skillsMatch: 70, experienceMatch: 50 },
          skills: ['React', 'JavaScript', 'Node.js'], keySkills: ['React'],
          availability: 'Immediate', expectedSalary: '$100,000',
        },
        {
          id: 5, name: 'David Wilson', email: 'david.w@email.com', phone: '+1 (555) 567-8901',
          location: 'Seattle, WA', appliedDate: new Date('2025-11-17T14:30:00'),
          status: 'applied', experience: '3 years', experienceType: 'experienced',
          currentRole: 'Backend Developer at Microsoft', avatar: 'DW',
          aiInterview: { completed: false, score: null, verified: false },
          matching: { overall: 75, skillsMatch: 80, experienceMatch: 70 },
          skills: ['Node.js', 'Python', 'PostgreSQL', 'AWS'], keySkills: ['Node.js', 'Python'],
          availability: '3 weeks', expectedSalary: '$135,000',
        },
        {
          id: 6, name: 'Jennifer Lee', email: 'jennifer.lee@email.com', phone: '+1 (555) 678-9012',
          location: 'Remote', appliedDate: new Date('2025-11-16T15:30:00'),
          status: 'interviewing', experience: '7 years', experienceType: 'experienced',
          currentRole: 'Staff Engineer at Uber', avatar: 'JL',
          aiInterview: { completed: true, score: 91, facialScore: 93, voiceScore: 90, expressionScore: 90, verified: true, completedDate: new Date('2025-11-15T16:00:00') },
          matching: { overall: 96, skillsMatch: 98, experienceMatch: 100 },
          skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Kubernetes'], keySkills: ['React', 'Node.js', 'TypeScript'],
          availability: '2 weeks', expectedSalary: '$185,000',
        },
        {
          id: 7, name: 'Alex Kumar', email: 'alex.kumar@email.com', phone: '+1 (555) 789-0123',
          location: 'Chicago, IL', appliedDate: new Date('2025-11-18T09:00:00'),
          status: 'applied', experience: 'Fresher', experienceType: 'fresher',
          currentRole: 'CS Student - Northwestern', avatar: 'AK',
          aiInterview: { completed: false, score: null, verified: false },
          matching: { overall: 58, skillsMatch: 55, experienceMatch: 40 },
          skills: ['JavaScript', 'React', 'Python'], keySkills: ['JavaScript', 'React'],
          availability: 'Immediate', expectedSalary: '$95,000',
        },
        {
          id: 8, name: 'Rachel Brown', email: 'rachel.brown@email.com', phone: '+1 (555) 890-1234',
          location: 'Denver, CO', appliedDate: new Date('2025-11-15T08:00:00'),
          status: 'rejected', experience: '2 years', experienceType: 'experienced',
          currentRole: 'Junior Developer at StartupXYZ', avatar: 'RB',
          aiInterview: { completed: true, score: 55, facialScore: 58, voiceScore: 52, expressionScore: 55, verified: true, completedDate: new Date('2025-11-14T12:00:00') },
          matching: { overall: 45, skillsMatch: 40, experienceMatch: 45 },
          skills: ['JavaScript', 'HTML', 'CSS', 'React'], keySkills: ['JavaScript'],
          availability: 'Immediate', expectedSalary: '$110,000',
        },
        {
          id: 9, name: 'Robert Martinez', email: 'robert.m@email.com', phone: '+1 (555) 901-2345',
          location: 'Los Angeles, CA', appliedDate: new Date('2025-11-19T10:00:00'),
          status: 'screening', experience: '5 years', experienceType: 'experienced',
          currentRole: 'Full Stack Developer at Netflix', avatar: 'RM',
          aiInterview: { completed: true, score: 83, facialScore: 86, voiceScore: 81, expressionScore: 82, verified: true, completedDate: new Date('2025-11-18T14:00:00') },
          matching: { overall: 89, skillsMatch: 92, experienceMatch: 88 },
          skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'], keySkills: ['React', 'Node.js'],
          availability: '1 month', expectedSalary: '$155,000',
        },
        {
          id: 10, name: 'Amanda Foster', email: 'amanda.f@email.com', phone: '+1 (555) 012-3456',
          location: 'Boston, MA', appliedDate: new Date('2025-11-17T13:00:00'),
          status: 'shortlisted', experience: '6 years', experienceType: 'experienced',
          currentRole: 'Senior Engineer at Stripe', avatar: 'AF',
          aiInterview: { completed: true, score: 88, facialScore: 90, voiceScore: 87, expressionScore: 87, verified: true, completedDate: new Date('2025-11-16T10:00:00') },
          matching: { overall: 93, skillsMatch: 96, experienceMatch: 92 },
          skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis'], keySkills: ['React', 'Node.js', 'TypeScript'],
          availability: '3 weeks', expectedSalary: '$165,000',
        },
        {
          id: 11, name: 'Kevin Zhang', email: 'kevin.z@email.com', phone: '+1 (555) 123-7890',
          location: 'San Diego, CA', appliedDate: new Date('2025-11-20T11:30:00'),
          status: 'applied', experience: '4 years', experienceType: 'experienced',
          currentRole: 'Software Engineer at Adobe', avatar: 'KZ',
          aiInterview: { completed: false, score: null, verified: false },
          matching: { overall: 81, skillsMatch: 84, experienceMatch: 78 },
          skills: ['React', 'Vue.js', 'Node.js', 'MySQL'], keySkills: ['React', 'Node.js'],
          availability: '2 weeks', expectedSalary: '$145,000',
        },
        {
          id: 12, name: 'Lisa Anderson', email: 'lisa.a@email.com', phone: '+1 (555) 234-8901',
          location: 'Portland, OR', appliedDate: new Date('2025-11-18T16:00:00'),
          status: 'interviewing', experience: '9 years', experienceType: 'experienced',
          currentRole: 'Principal Engineer at Salesforce', avatar: 'LA',
          aiInterview: { completed: true, score: 93, facialScore: 95, voiceScore: 92, expressionScore: 92, verified: true, completedDate: new Date('2025-11-17T15:00:00') },
          matching: { overall: 97, skillsMatch: 99, experienceMatch: 98 },
          skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'], keySkills: ['React', 'Node.js', 'TypeScript'],
          availability: '1 month', expectedSalary: '$195,000',
        },
        {
          id: 13, name: 'Tom Harris', email: 'tom.h@email.com', phone: '+1 (555) 345-9012',
          location: 'Miami, FL', appliedDate: new Date('2025-11-21T09:30:00'),
          status: 'applied', experience: 'Fresher', experienceType: 'fresher',
          currentRole: 'Bootcamp Graduate', avatar: 'TH',
          aiInterview: { completed: false, score: null, verified: false },
          matching: { overall: 62, skillsMatch: 65, experienceMatch: 45 },
          skills: ['JavaScript', 'React', 'HTML', 'CSS'], keySkills: ['React'],
          availability: 'Immediate', expectedSalary: '$85,000',
        },
        {
          id: 14, name: 'Maria Garcia', email: 'maria.g@email.com', phone: '+1 (555) 456-0123',
          location: 'Phoenix, AZ', appliedDate: new Date('2025-11-19T14:45:00'),
          status: 'shortlisted', experience: '5 years', experienceType: 'experienced',
          currentRole: 'Full Stack Developer at Intel', avatar: 'MG',
          aiInterview: { completed: true, score: 85, facialScore: 88, voiceScore: 83, expressionScore: 84, verified: true, completedDate: new Date('2025-11-18T11:30:00') },
          matching: { overall: 90, skillsMatch: 93, experienceMatch: 89 },
          skills: ['React', 'Angular', 'Node.js', 'PostgreSQL', 'Docker'], keySkills: ['React', 'Node.js'],
          availability: '2 weeks', expectedSalary: '$150,000',
        },
        {
          id: 15, name: 'James Wilson', email: 'james.w@email.com', phone: '+1 (555) 567-1234',
          location: 'Atlanta, GA', appliedDate: new Date('2025-11-20T08:15:00'),
          status: 'screening', experience: '3 years', experienceType: 'experienced',
          currentRole: 'Developer at Mailchimp', avatar: 'JW',
          aiInterview: { completed: true, score: 76, facialScore: 79, voiceScore: 74, expressionScore: 75, verified: true, completedDate: new Date('2025-11-19T13:00:00') },
          matching: { overall: 79, skillsMatch: 82, experienceMatch: 76 },
          skills: ['React', 'JavaScript', 'Node.js', 'MongoDB'], keySkills: ['React', 'Node.js'],
          availability: '1 month', expectedSalary: '$130,000',
        },
      ];

      const mockAnalytics = {
        aiScoreDistribution: [
          { range: '90-100%', count: 12, percentage: 7.7 },
          { range: '80-89%', count: 28, percentage: 17.9 },
          { range: '70-79%', count: 45, percentage: 28.8 },
        ],
        conversionFunnel: [
          { stage: 'Views', count: 1247, percentage: 100 },
          { stage: 'Applications', count: 156, percentage: 12.5 },
          { stage: 'Shortlisted', count: 23, percentage: 1.8 },
        ],
        applicationTrend: [
          { date: '11/01', count: 8 },
          { date: '11/02', count: 12 },
        ],
        qualityMetrics: {
          avgAIScore: 76,
          avgMatchScore: 78,
        },
      };

      setJob(mockJob);
      setApplicants(mockApplicants);
      setAnalytics(mockAnalytics);
      setLoading(false);
    }, 1000);
  };

  // Filter and Sort
  const filteredApplicants = useMemo(() => {
    let result = [...applicants];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(query) ||
          a.email.toLowerCase().includes(query) ||
          a.currentRole.toLowerCase().includes(query) ||
          a.skills.some((s) => s.toLowerCase().includes(query))
      );
    }

    result = result.filter((a) => {
      const score = a.aiInterview.score || 0;
      return score >= filters.aiScoreRange[0] && score <= filters.aiScoreRange[1];
    });

    result = result.filter(
      (a) => a.matching.overall >= filters.matchScoreRange[0] && a.matching.overall <= filters.matchScoreRange[1]
    );

    if (filters.experienceType.length > 0) {
      result = result.filter((a) => filters.experienceType.includes(a.experienceType));
    }

    if (filters.status.length > 0) {
      result = result.filter((a) => filters.status.includes(a.status));
    }

    if (filters.verified) {
      result = result.filter((a) => a.aiInterview.verified);
    }

    if (filters.bookmarkedOnly) {
      result = result.filter((a) => bookmarked.includes(a.id));
    }

    if (filters.aiCompleted !== null) {
      result = result.filter((a) => a.aiInterview.completed === filters.aiCompleted);
    }

    result.sort((a, b) => {
      let valueA, valueB;
      switch (sortBy) {
        case 'matchScore':
          valueA = a.matching.overall;
          valueB = b.matching.overall;
          break;
        case 'aiScore':
          valueA = a.aiInterview.score || 0;
          valueB = b.aiInterview.score || 0;
          break;
        case 'appliedDate':
          valueA = a.appliedDate.getTime();
          valueB = b.appliedDate.getTime();
          break;
        case 'name':
          valueA = a.name.toLowerCase();
          valueB = b.name.toLowerCase();
          break;
        default:
          valueA = a.matching.overall;
          valueB = b.matching.overall;
      }
      return sortOrder === 'asc' ? (valueA > valueB ? 1 : -1) : valueA < valueB ? 1 : -1;
    });

    return result;
  }, [applicants, searchQuery, filters, sortBy, sortOrder, bookmarked]);

  // Pagination
  const paginatedApplicants = useMemo(() => {
    const startIndex = (page - 1) * itemsPerPage;
    return filteredApplicants.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredApplicants, page, itemsPerPage]);

  const totalPages = Math.ceil(filteredApplicants.length / itemsPerPage);

  // Selection Handlers
  const handleSelectCandidate = (id) => {
    setSelectedCandidates((prev) => (prev.includes(id) ? prev.filter((cId) => cId !== id) : [...prev, id]));
  };

  const handleSelectAll = () => {
    if (selectedCandidates.length === paginatedApplicants.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(paginatedApplicants.map((app) => app.id));
    }
  };

  const handleClearSelection = () => setSelectedCandidates([]);

  const isAllSelected = paginatedApplicants.length > 0 && selectedCandidates.length === paginatedApplicants.length;
  const isPartialSelected = selectedCandidates.length > 0 && selectedCandidates.length < paginatedApplicants.length;

  const getSelectedCandidatesData = () => filteredApplicants.filter((app) => selectedCandidates.includes(app.id));
  const getPendingAIInterviewCandidates = () => getSelectedCandidatesData().filter((app) => !app.aiInterview.completed);

  // Comparison Handlers
  const handleToggleCompareMode = () => {
    setCompareMode(!compareMode);
    if (compareMode) setCompareCandidates([]);
  };

  const handleAddToCompare = (candidate) => {
    if (compareCandidates.length < 3 && !compareCandidates.find((c) => c.id === candidate.id)) {
      setCompareCandidates([...compareCandidates, candidate]);
    } else if (compareCandidates.find((c) => c.id === candidate.id)) {
      setCompareCandidates(compareCandidates.filter((c) => c.id !== candidate.id));
    }
  };

  // Bookmark Handlers
  const handleToggleBookmark = (id) => {
    setBookmarked((prev) => (prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]));
  };

  // Notes & Tags
  const handleAddTag = (candidateId, tag) => {
    const tags = candidateTags[candidateId] || [];
    if (!tags.includes(tag)) {
      setCandidateTags({ ...candidateTags, [candidateId]: [...tags, tag] });
    }
  };

  const handleRemoveTag = (candidateId, tag) => {
    const tags = candidateTags[candidateId] || [];
    setCandidateTags({ ...candidateTags, [candidateId]: tags.filter((t) => t !== tag) });
  };

  // Action Handlers
  const handleScheduleAIInterview = () => {
    const selected = getSelectedCandidatesData();
    setBulkActionAnchorEl(null);
    navigate('/employer-dashboard/ai-interview-schedule', {
      state: { selectedCandidates: selected, jobTitle: job?.title },
    });
  };

  const handleConfirmAIInterview = () => {
    setAiInterviewDialog(false);
    setScheduleSuccess(true);
    setTimeout(() => {
      setScheduleSuccess(false);
      handleClearSelection();
    }, 3000);
  };

  const handleBulkActionClick = (event) => setBulkActionAnchorEl(event.currentTarget);
  const handleBulkActionClose = () => setBulkActionAnchorEl(null);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(job.applicationLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Bulk Actions Handlers
  const handleBulkEmail = () => {
    console.log('Sending email to:', getSelectedCandidatesData());
    handleBulkActionClose();
    alert(`Sending email to ${selectedCandidates.length} candidate(s)`);
  };

  const handleMoveToShortlisted = () => {
    console.log('Moving to shortlisted:', getSelectedCandidatesData());
    handleBulkActionClose();
    // Update status logic here
    alert(`Moving ${selectedCandidates.length} candidate(s) to Shortlisted`);
  };

  const handleBulkExport = () => {
    console.log('Exporting selected:', getSelectedCandidatesData());
    handleBulkActionClose();
    setExportDialog(true);
  };

  const handleBulkReject = () => {
    if (window.confirm(`Are you sure you want to reject ${selectedCandidates.length} candidate(s)?`)) {
      console.log('Rejecting:', getSelectedCandidatesData());
      handleBulkActionClose();
      alert(`Rejected ${selectedCandidates.length} candidate(s)`);
    }
  };

  const handleScheduleLiveInterview = () => {
    console.log('Scheduling live interview for:', getSelectedCandidatesData());
    handleBulkActionClose();
    alert(`Scheduling live interview for ${selectedCandidates.length} candidate(s)`);
  };

  // Utility Functions
  const formatDate = (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const getDaysRemaining = () => Math.ceil((job.closingDate - new Date()) / (1000 * 60 * 60 * 24));

  const getStatusColor = (status) => {
    const colors = {
      applied: DESIGN_TOKENS.colors.info.main,
      screening: DESIGN_TOKENS.colors.purple.main,
      shortlisted: DESIGN_TOKENS.colors.primary.main,
      interviewing: DESIGN_TOKENS.colors.warning.main,
      offered: DESIGN_TOKENS.colors.success.main,
      hired: DESIGN_TOKENS.colors.success.main,
      rejected: DESIGN_TOKENS.colors.error.main,
    };
    return colors[status] || DESIGN_TOKENS.colors.info.main;
  };

  const getScoreColor = (score) => {
    if (score >= 85) return DESIGN_TOKENS.colors.success.main;
    if (score >= 70) return DESIGN_TOKENS.colors.primary.main;
    if (score >= 50) return DESIGN_TOKENS.colors.warning.main;
    return DESIGN_TOKENS.colors.error.main;
  };

  const clearFilters = () => {
    setFilters({
      aiScoreRange: [0, 100],
      matchScoreRange: [0, 100],
      experienceType: [],
      status: [],
      verified: false,
      bookmarkedOnly: false,
      aiCompleted: null,
    });
    setSearchQuery('');
    setPage(1);
  };

  const hasActiveFilters = () => {
    return (
      filters.aiScoreRange[0] > 0 ||
      filters.aiScoreRange[1] < 100 ||
      filters.matchScoreRange[0] > 0 ||
      filters.matchScoreRange[1] < 100 ||
      filters.experienceType.length > 0 ||
      filters.status.length > 0 ||
      filters.verified ||
      filters.bookmarkedOnly ||
      filters.aiCompleted !== null ||
      searchQuery !== ''
    );
  };

  const getRecommendedCandidates = () => {
    return filteredApplicants
      .filter((a) => a.matching.overall >= 85 && a.aiInterview.completed && a.aiInterview.score >= 80)
      .slice(0, 3);
  };

  // Render Card View
  const renderCardView = () => (
    <Grid container spacing={3}>
      {paginatedApplicants.map((applicant) => (
        <Grid item xs={12} md={6} lg={4} key={applicant.id}>
          <ApplicantCard selected={selectedCandidates.includes(applicant.id)} onClick={() => handleSelectCandidate(applicant.id)}>
            <CardContent>
              {/* Header */}
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Checkbox
                    checked={selectedCandidates.includes(applicant.id)}
                    onChange={() => handleSelectCandidate(applicant.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <Badge
                    overlap="circular"
                    badgeContent={applicant.aiInterview.verified ? <Verified sx={{ fontSize: 16, color: DESIGN_TOKENS.colors.success.main }} /> : null}
                  >
                    <Avatar sx={{ width: 56, height: 56, bgcolor: alpha(getScoreColor(applicant.matching.overall), 0.1), color: getScoreColor(applicant.matching.overall), fontWeight: 700 }}>
                      {applicant.avatar}
                    </Avatar>
                  </Badge>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {applicant.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {applicant.currentRole}
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleToggleBookmark(applicant.id); }}>
                  {bookmarked.includes(applicant.id) ? <Bookmark sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.warning.main }} /> : <BookmarkBorder sx={{ fontSize: 18 }} />}
                </IconButton>
              </Stack>

              {/* Status */}
              <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap">
                <Chip label={applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)} size="small" sx={{ bgcolor: alpha(getStatusColor(applicant.status), 0.1), color: getStatusColor(applicant.status), fontWeight: 600 }} />
                {!applicant.aiInterview.completed && <Chip icon={<SmartToy sx={{ fontSize: 14 }} />} label="AI Pending" size="small" sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.warning.main, 0.1), color: DESIGN_TOKENS.colors.warning.main }} />}
              </Stack>

              {/* Scores */}
              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center', p: 1.5, bgcolor: alpha(getScoreColor(applicant.matching.overall), 0.05), borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Match
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: getScoreColor(applicant.matching.overall) }}>
                      {applicant.matching.overall}%
                    </Typography>
                    <Rating value={applicant.matching.overall / 20} readOnly size="small" precision={0.5} />
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center', p: 1.5, bgcolor: alpha(DESIGN_TOKENS.colors.purple.main, 0.05), borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      AI Score
                    </Typography>
                    {applicant.aiInterview.completed ? (
                      <>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: getScoreColor(applicant.aiInterview.score) }}>
                          {applicant.aiInterview.score}%
                        </Typography>
                        <Rating value={applicant.aiInterview.score / 20} readOnly size="small" precision={0.5} />
                      </>
                    ) : (
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.disabled', mt: 1 }}>
                        Pending
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>

              {/* Info */}
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {applicant.location}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Work sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {applicant.experience}
                  </Typography>
                </Stack>
              </Stack>

              {/* Skills */}
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ gap: 0.5 }}>
                  {applicant.skills.slice(0, 4).map((skill, idx) => (
                    <Chip key={idx} label={skill} size="small" variant={applicant.keySkills.includes(skill) ? 'filled' : 'outlined'} color={applicant.keySkills.includes(skill) ? 'primary' : 'default'} />
                  ))}
                  {applicant.skills.length > 4 && <Chip label={`+${applicant.skills.length - 4}`} size="small" />}
                </Stack>
              </Box>

              {/* Actions */}
              <Stack direction="row" spacing={1}>
                <QuickActionButton fullWidth variant="outlined" size="small" startIcon={<Visibility />} onClick={(e) => { e.stopPropagation(); navigate(`/employer-dashboard/candidates/${applicant.id}`); }}>
                  Profile
                </QuickActionButton>
                <QuickActionButton fullWidth variant="contained" size="small" startIcon={<Email />} onClick={(e) => e.stopPropagation()}>
                  Contact
                </QuickActionButton>
                {compareMode && (
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCompare(applicant);
                    }}
                    sx={{ 
                      bgcolor: compareCandidates.find(c => c.id === applicant.id) 
                        ? alpha(DESIGN_TOKENS.colors.primary.main, 0.2) 
                        : alpha(DESIGN_TOKENS.colors.primary.main, 0.05),
                    }}
                  >
                    <CompareArrows />
                  </IconButton>
                )}
              </Stack>
            </CardContent>
          </ApplicantCard>
        </Grid>
      ))}
    </Grid>
  );

  // Render List View
  const renderListView = () => (
    <Stack spacing={2}>
      {paginatedApplicants.map((applicant) => (
        <ApplicantCard key={applicant.id} selected={selectedCandidates.includes(applicant.id)} onClick={() => handleSelectCandidate(applicant.id)}>
          <CardContent sx={{ py: 2 }}>
            <Grid container spacing={2} alignItems="center">
              {/* Checkbox */}
              <Grid item xs="auto">
                <Checkbox 
                  checked={selectedCandidates.includes(applicant.id)} 
                  onChange={() => handleSelectCandidate(applicant.id)}
                  onClick={(e) => e.stopPropagation()} 
                />
              </Grid>

              {/* Candidate Info */}
              <Grid item xs={12} sm={3}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Badge 
                    overlap="circular"
                    badgeContent={applicant.aiInterview.verified ? <Verified sx={{ fontSize: 14, color: DESIGN_TOKENS.colors.success.main }} /> : null}
                  >
                    <Avatar sx={{ width: 48, height: 48, bgcolor: alpha(getScoreColor(applicant.matching.overall), 0.1), color: getScoreColor(applicant.matching.overall), fontWeight: 700 }}>
                      {applicant.avatar}
                    </Avatar>
                  </Badge>
                  <Box sx={{ minWidth: 0 }}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }} noWrap>
                        {applicant.name}
                      </Typography>
                      {bookmarked.includes(applicant.id) && (
                        <Bookmark sx={{ fontSize: 14, color: DESIGN_TOKENS.colors.warning.main }} />
                      )}
                    </Stack>
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {applicant.currentRole}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>

              {/* Scores */}
              <Grid item xs={6} sm={1.5}>
                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="caption" color="text.secondary">Match</Typography>
                  <Chip 
                    label={`${applicant.matching.overall}%`} 
                    size="small"
                    sx={{ fontWeight: 700, bgcolor: alpha(getScoreColor(applicant.matching.overall), 0.1), color: getScoreColor(applicant.matching.overall) }}
                  />
                  <Rating value={applicant.matching.overall / 20} readOnly size="small" precision={0.5} />
                </Stack>
              </Grid>

              <Grid item xs={6} sm={1.5}>
                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="caption" color="text.secondary">AI Score</Typography>
                  {applicant.aiInterview.completed ? (
                    <>
                      <Chip 
                        label={`${applicant.aiInterview.score}%`} 
                        size="small"
                        sx={{ fontWeight: 700, bgcolor: alpha(DESIGN_TOKENS.colors.purple.main, 0.1), color: DESIGN_TOKENS.colors.purple.main }}
                      />
                      <Rating value={applicant.aiInterview.score / 20} readOnly size="small" precision={0.5} />
                    </>
                  ) : (
                    <Chip label="Pending" size="small" variant="outlined" sx={{ color: DESIGN_TOKENS.colors.warning.main }} />
                  )}
                </Stack>
              </Grid>

              {/* Experience */}
              <Grid item xs={6} sm={1.5}>
                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="caption" color="text.secondary">Experience</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {applicant.experience}
                  </Typography>
                </Stack>
              </Grid>

              {/* Status */}
              <Grid item xs={6} sm={1.5}>
                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="caption" color="text.secondary">Status</Typography>
                  <Chip 
                    label={applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)} 
                    size="small"
                    sx={{ bgcolor: alpha(getStatusColor(applicant.status), 0.1), color: getStatusColor(applicant.status), fontWeight: 600 }}
                  />
                </Stack>
              </Grid>

              {/* Location */}
              <Grid item xs={12} sm={2}>
                <Stack spacing={0.5} alignItems="center">
                  <Typography variant="caption" color="text.secondary">Location</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {applicant.location}
                  </Typography>
                </Stack>
              </Grid>

              {/* Actions */}
              <Grid item xs={12} sm={1}>
                <Stack direction="row" spacing={0.5} justifyContent="center">
                  <Tooltip title="View Profile">
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(`/employer-dashboard/candidates/${applicant.id}`); }}>
                      <Visibility sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Email">
                    <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                      <Email sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                  {compareMode && (
                    <Tooltip title="Compare">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCompare(applicant);
                        }}
                        sx={{ 
                          bgcolor: compareCandidates.find(c => c.id === applicant.id) 
                            ? alpha(DESIGN_TOKENS.colors.primary.main, 0.2) 
                            : 'transparent',
                        }}
                      >
                        <CompareArrows sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Tooltip>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </ApplicantCard>
      ))}
    </Stack>
  );

  // Render Table View
  const renderTableView = () => (
    <TableContainer component={Paper} sx={{ borderRadius: 2, overflow: 'hidden' }}>
      <Table stickyHeader>
        <TableHead>
          <TableRow sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.05) }}>
            <TableCell padding="checkbox">
              <Checkbox 
                checked={isAllSelected} 
                indeterminate={isPartialSelected} 
                onChange={handleSelectAll}
                sx={{ '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: DESIGN_TOKENS.colors.primary.main } }}
              />
            </TableCell>
            <TableCell sx={{ fontWeight: 700, minWidth: 200 }}>Candidate</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>Job Match</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>AI Score</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>Experience</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>Status</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>Location</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>Applied</TableCell>
            <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedApplicants.map((applicant) => (
            <TableRow 
              key={applicant.id} 
              hover 
              selected={selectedCandidates.includes(applicant.id)}
              onClick={() => handleSelectCandidate(applicant.id)}
              sx={{ 
                cursor: 'pointer', 
                '&.Mui-selected': { bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.04) },
                transition: 'all 0.2s ease',
              }}
            >
              <TableCell padding="checkbox">
                <Checkbox 
                  checked={selectedCandidates.includes(applicant.id)} 
                  onChange={() => handleSelectCandidate(applicant.id)}
                  onClick={(e) => e.stopPropagation()}
                  sx={{ '&.Mui-checked': { color: DESIGN_TOKENS.colors.primary.main } }}
                />
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 40, height: 40, bgcolor: alpha(getScoreColor(applicant.matching.overall), 0.1), color: getScoreColor(applicant.matching.overall), fontWeight: 700, fontSize: '0.875rem' }}>
                    {applicant.avatar}
                  </Avatar>
                  <Box>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {applicant.name}
                      </Typography>
                      {bookmarked.includes(applicant.id) && (
                        <Bookmark sx={{ fontSize: 14, color: DESIGN_TOKENS.colors.warning.main }} />
                      )}
                      {applicant.aiInterview.verified && (
                        <Verified sx={{ fontSize: 14, color: DESIGN_TOKENS.colors.success.main }} />
                      )}
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      {applicant.currentRole}
                    </Typography>
                  </Box>
                </Stack>
              </TableCell>
              <TableCell align="center">
                <Chip 
                  label={`${applicant.matching.overall}%`} 
                  size="small"
                  sx={{ fontWeight: 700, bgcolor: alpha(getScoreColor(applicant.matching.overall), 0.1), color: getScoreColor(applicant.matching.overall), minWidth: 60 }}
                />
                <Rating value={applicant.matching.overall / 20} readOnly size="small" precision={0.5} sx={{ mt: 0.5 }} />
              </TableCell>
              <TableCell align="center">
                {applicant.aiInterview.completed ? (
                  <>
                    <Chip 
                      label={`${applicant.aiInterview.score}%`} 
                      size="small"
                      sx={{ fontWeight: 700, bgcolor: alpha(getScoreColor(applicant.aiInterview.score), 0.1), color: getScoreColor(applicant.aiInterview.score), minWidth: 60 }}
                    />
                    <Rating value={applicant.aiInterview.score / 20} readOnly size="small" precision={0.5} sx={{ mt: 0.5 }} />
                  </>
                ) : (
                  <Chip label="Pending" size="small" variant="outlined" sx={{ minWidth: 60, color: DESIGN_TOKENS.colors.warning.main }} />
                )}
              </TableCell>
              <TableCell align="center">
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {applicant.experience}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Chip 
                  label={applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)} 
                  size="small"
                  sx={{ bgcolor: alpha(getStatusColor(applicant.status), 0.1), color: getStatusColor(applicant.status), fontWeight: 600, fontSize: '0.75rem' }}
                />
              </TableCell>
              <TableCell align="center">
                <Typography variant="caption" color="text.secondary">
                  {applicant.location}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="caption" color="text.secondary">
                  {formatDate(applicant.appliedDate)}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Stack direction="row" spacing={0.5} justifyContent="center">
                  <Tooltip title="View Profile">
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(`/employer-dashboard/candidates/${applicant.id}`); }}>
                      <Visibility sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Email">
                    <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                      <Email sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                  {compareMode && (
                    <Tooltip title="Compare">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCompare(applicant);
                        }}
                      >
                        <CompareArrows sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                  )}
                </Stack>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  // Filter Drawer
  const renderFilterDrawer = () => (
    <Drawer anchor="right" open={filterDrawer} onClose={() => setFilterDrawer(false)} PaperProps={{ sx: { width: 400, p: 3 } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Advanced Filters
        </Typography>
        <IconButton onClick={() => setFilterDrawer(false)}>
          <Close />
        </IconButton>
      </Stack>

      <Stack spacing={3}>
        {/* AI Score Range */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Psychology sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.purple.main }} />
              <span>AI Interview Score</span>
            </Stack>
          </Typography>
          <Box sx={{ px: 1 }}>
            <Slider value={filters.aiScoreRange} onChange={(e, newValue) => setFilters({ ...filters, aiScoreRange: newValue })} valueLabelDisplay="auto" min={0} max={100} sx={{ color: DESIGN_TOKENS.colors.purple.main }} />
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="caption" color="text.secondary">
                {filters.aiScoreRange[0]}%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {filters.aiScoreRange[1]}%
              </Typography>
            </Stack>
          </Box>
        </Box>

        <Divider />

        {/* Match Score Range */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Assessment sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.primary.main }} />
              <span>Job Match Score</span>
            </Stack>
          </Typography>
          <Box sx={{ px: 1 }}>
            <Slider value={filters.matchScoreRange} onChange={(e, newValue) => setFilters({ ...filters, matchScoreRange: newValue })} valueLabelDisplay="auto" min={0} max={100} color="primary" />
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="caption" color="text.secondary">
                {filters.matchScoreRange[0]}%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {filters.matchScoreRange[1]}%
              </Typography>
            </Stack>
          </Box>
        </Box>

        <Divider />

        {/* Experience Type */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Experience Type
          </Typography>
          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.experienceType.includes('fresher')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ ...filters, experienceType: [...filters.experienceType, 'fresher'] });
                    } else {
                      setFilters({ ...filters, experienceType: filters.experienceType.filter((t) => t !== 'fresher') });
                    }
                  }}
                />
              }
              label="Fresher"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.experienceType.includes('experienced')}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ ...filters, experienceType: [...filters.experienceType, 'experienced'] });
                    } else {
                      setFilters({ ...filters, experienceType: filters.experienceType.filter((t) => t !== 'experienced') });
                    }
                  }}
                />
              }
              label="Experienced"
            />
          </FormGroup>
        </Box>

        <Divider />

        {/* Status Filter */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Application Status
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {allStatuses.map((status) => (
              <FilterChip
                key={status}
                label={status.charAt(0).toUpperCase() + status.slice(1)}
                size="small"
                active={filters.status.includes(status) ? 1 : 0}
                onClick={() => {
                  if (filters.status.includes(status)) {
                    setFilters({ ...filters, status: filters.status.filter((s) => s !== status) });
                  } else {
                    setFilters({ ...filters, status: [...filters.status, status] });
                  }
                }}
              />
            ))}
          </Stack>
        </Box>

        <Divider />

        {/* Additional Filters */}
        <Box>
          <FormControlLabel control={<Switch checked={filters.verified} onChange={(e) => setFilters({ ...filters, verified: e.target.checked })} />} label="Verified Candidates Only" />
          <FormControlLabel control={<Switch checked={filters.bookmarkedOnly} onChange={(e) => setFilters({ ...filters, bookmarkedOnly: e.target.checked })} />} label="Bookmarked Only" />
        </Box>
      </Stack>

      {/* Actions */}
      <Stack direction="row" spacing={2} sx={{ pt: 3, mt: 'auto' }}>
        <Button fullWidth variant="outlined" onClick={clearFilters} startIcon={<Clear />}>
          Clear
        </Button>
        <Button fullWidth variant="contained" onClick={() => setFilterDrawer(false)}>
          Apply
        </Button>
      </Stack>
    </Drawer>
  );

  if (loading) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ pt: 3 }}>
          <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 3, mb: 3 }} />
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Grid item xs={12} md={6} lg={4} key={i}>
                <Skeleton variant="rectangular" height={350} sx={{ borderRadius: 2 }} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </PageContainer>
    );
  }

  if (!job) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ pt: 3 }}>
          <Alert severity="error">Job not found</Alert>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ pt: 3, position: 'relative', zIndex: 1 }}>
        {/* Success Alert */}
        <Collapse in={scheduleSuccess}>
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setScheduleSuccess(false)}>
            <AlertTitle>Success!</AlertTitle>
            AI Interview scheduled successfully for {getPendingAIInterviewCandidates().length} candidate(s).
          </Alert>
        </Collapse>

        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
          <Link underline="hover" sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} color="inherit" onClick={() => navigate('/employer-dashboard')}>
            <Home sx={{ mr: 0.5, fontSize: 20 }} />
            Dashboard
          </Link>
          <Link underline="hover" color="inherit" sx={{ cursor: 'pointer' }} onClick={() => navigate('/employer-dashboard/jobs')}>
            Jobs
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 700 }}>
            {job.title}
          </Typography>
        </Breadcrumbs>

        {/* AI Recommendations */}
        {showRecommendations && getRecommendedCandidates().length > 0 && (
          <GlassCard sx={{ mb: 3, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.purple.main, 0.1), width: 56, height: 56 }}>
                  <LightbulbOutlined sx={{ fontSize: 32, color: DESIGN_TOKENS.colors.purple.main }} />
                </Avatar>
                <Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      AI Recommendations
                    </Typography>
                    <Chip label="NEW" size="small" sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.1), color: DESIGN_TOKENS.colors.success.main, fontWeight: 700 }} />
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    We found {getRecommendedCandidates().length} top candidates that match your requirements
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1}>
                <Button
                  variant="contained"
                  onClick={() => {
                    setFilters({ ...filters, matchScoreRange: [85, 100], aiScoreRange: [80, 100] });
                    setShowRecommendations(false);
                  }}
                  startIcon={<AutoAwesome />}
                >
                  View
                </Button>
                <IconButton onClick={() => setShowRecommendations(false)}>
                  <Close />
                </IconButton>
              </Stack>
            </Stack>
          </GlassCard>
        )}

        {/* Header Section */}
        <HeaderSection elevation={0}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'flex-start' }} sx={{ position: 'relative', zIndex: 1 }} spacing={2}>
            <Box sx={{ flex: 1 }}>
              <QuickActionButton startIcon={<ArrowBack />} onClick={() => navigate('/employer-dashboard/jobs')} sx={{ color: '#fff', mb: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}>
                Back to Jobs
              </QuickActionButton>

              <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" sx={{ mb: 2 }}>
                <Typography variant="h3" sx={{ fontWeight: 800 }}>
                  {job.title}
                </Typography>
                <StatusChip label={job.status.charAt(0).toUpperCase() + job.status.slice(1)} status={job.status} icon={job.status === 'active' ? <CheckCircle /> : <Pause />} />
              </Stack>

              <Stack direction="row" spacing={3} flexWrap="wrap" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Business sx={{ fontSize: 20 }} />
                  <Typography variant="body1">{job.department}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOn sx={{ fontSize: 20 }} />
                  <Typography variant="body1">{job.location}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Work sx={{ fontSize: 20 }} />
                  <Typography variant="body1">{job.jobType}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <AttachMoney sx={{ fontSize: 20 }} />
                  <Typography variant="body1">{job.salary}</Typography>
                </Stack>
              </Stack>

              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip label={`Posted: ${formatDate(job.postedDate)}`} icon={<CalendarToday />} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }} />
                <Chip label={`${getDaysRemaining()} days remaining`} icon={<Timer />} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }} />
                <Chip label={`${job.applications} Applications`} icon={<People />} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }} />
              </Stack>
            </Box>

            <Stack spacing={1.5}>
              <QuickActionButton variant="contained" startIcon={<Edit />} fullWidth sx={{ bgcolor: '#fff', color: DESIGN_TOKENS.colors.primary.main, '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' } }}>
                Edit Job
              </QuickActionButton>
              <QuickActionButton variant="outlined" startIcon={<Share />} onClick={() => setShareDialog(true)} fullWidth sx={{ borderColor: '#fff', color: '#fff', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.15)' } }}>
                Share
              </QuickActionButton>
            </Stack>
          </Stack>
        </HeaderSection>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {[
            { icon: Visibility, label: 'Views', value: job.views, color: DESIGN_TOKENS.colors.info.main },
            { icon: People, label: 'Applications', value: job.applications, color: DESIGN_TOKENS.colors.primary.main },
            { icon: Star, label: 'Shortlisted', value: job.shortlisted, color: DESIGN_TOKENS.colors.purple.main },
            { icon: Schedule, label: 'Interviewed', value: job.interviewed, color: DESIGN_TOKENS.colors.warning.main },
            { icon: EmojiEvents, label: 'Offers', value: job.offers, color: DESIGN_TOKENS.colors.success.main },
            { icon: CheckCircle, label: 'Hired', value: job.hired, color: DESIGN_TOKENS.colors.success.main },
          ].map((stat, idx) => (
            <Grid item xs={6} sm={4} md={2} key={idx}>
              <StatCard onClick={() => setActiveTab(idx > 0 ? 1 : 0)}>
                <stat.icon sx={{ fontSize: 32, color: stat.color, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 800, color: stat.color }}>
                  {stat.value.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {stat.label}
                </Typography>
                <LinearProgress variant="determinate" value={75} sx={{ mt: 1, height: 4, borderRadius: 2 }} />
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <ContentCard>
          <StyledTabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
            <StyledTab label="Job Description" icon={<Description />} iconPosition="start" />
            <StyledTab
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <span>Applicants</span>
                  <Chip label={filteredApplicants.length} size="small" sx={{ height: 20, bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1), color: DESIGN_TOKENS.colors.primary.main, fontWeight: 700 }} />
                </Stack>
              }
              icon={<People />}
              iconPosition="start"
            />
            <StyledTab label="Analytics" icon={<Analytics />} iconPosition="start" />
          </StyledTabs>

          {/* Tab 0: Job Description */}
          {activeTab === 0 && (
            <Box>
              <Stack spacing={4}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    About the Role
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                    {job.description}
                  </Typography>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Key Responsibilities
                  </Typography>
                  <List>
                    {job.responsibilities.map((item, index) => (
                      <ListItem key={index} sx={{ py: 1 }}>
                        <ListItemIcon>
                          <CheckCircle sx={{ color: DESIGN_TOKENS.colors.success.main }} />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
                <Divider />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Required Skills
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 1 }}>
                    {job.skills.map((skill, index) => (
                      <Chip key={index} label={skill} color="primary" variant="outlined" sx={{ fontWeight: 600 }} />
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Tab 1: Applicants */}
          {activeTab === 1 && (
            <Box>
              {/* Selection Bar */}
              {selectedCandidates.length > 0 && (
                <SelectionBar elevation={3}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Checkbox checked={isAllSelected} indeterminate={isPartialSelected} onChange={handleSelectAll} sx={{ color: '#fff', '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: '#fff' } }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {selectedCandidates.length} selected
                    </Typography>
                    <Chip 
                      label={`${getPendingAIInterviewCandidates().length} pending AI Interview`} 
                      size="small"
                      sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }} 
                    />
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Button 
                      variant="contained" 
                      size="small" 
                      startIcon={<SmartToy />} 
                      onClick={handleScheduleAIInterview} 
                      disabled={getPendingAIInterviewCandidates().length === 0} 
                      sx={{ bgcolor: '#fff', color: DESIGN_TOKENS.colors.primary.main, '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
                    >
                      Schedule AI Interview
                    </Button>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      startIcon={<Assignment />}
                      onClick={handleBulkActionClick}
                      sx={{ borderColor: '#fff', color: '#fff', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.15)' } }}
                    >
                      More Actions
                    </Button>
                    <IconButton size="small" onClick={handleClearSelection} sx={{ color: '#fff' }}>
                      <Close />
                    </IconButton>
                  </Stack>
                </SelectionBar>
              )}

              {/* Toolbar */}
              <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', md: 'center' }} spacing={2} sx={{ mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  {selectedCandidates.length === 0 && <Checkbox checked={isAllSelected} indeterminate={isPartialSelected} onChange={handleSelectAll} />}
                  <TextField
                    placeholder="Search candidates..."
                    size="small"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{ minWidth: 300 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search />
                        </InputAdornment>
                      ),
                      endAdornment: searchQuery && (
                        <InputAdornment position="end">
                          <IconButton size="small" onClick={() => setSearchQuery('')}>
                            <Close />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                  {hasActiveFilters() && <Chip label={`${filteredApplicants.length} of ${applicants.length}`} size="small" color="primary" onDelete={clearFilters} />}
                  <ToggleButtonGroup value={viewMode} exclusive onChange={(e, newValue) => newValue && setViewMode(newValue)} size="small">
                    <ToggleButton value="card">
                      <Tooltip title="Card View">
                        <ViewModule />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="list">
                      <Tooltip title="List View">
                        <ViewList />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="table">
                      <Tooltip title="Table View">
                        <TableChart />
                      </Tooltip>
                    </ToggleButton>
                  </ToggleButtonGroup>
                  <Button variant="outlined" size="small" startIcon={<SortRounded />} onClick={(e) => setSortAnchorEl(e.currentTarget)}>
                    Sort
                  </Button>
                  <Button variant={hasActiveFilters() ? 'contained' : 'outlined'} size="small" startIcon={<TuneRounded />} onClick={() => setFilterDrawer(true)}>
                    Filters
                  </Button>
                  <Button variant={compareMode ? 'contained' : 'outlined'} size="small" startIcon={<CompareArrows />} onClick={handleToggleCompareMode}>
                    Compare {compareCandidates.length > 0 && `(${compareCandidates.length})`}
                  </Button>
                  <Button variant="outlined" size="small" startIcon={<Download />} onClick={() => setExportDialog(true)}>
                    Export
                  </Button>
                </Stack>
              </Stack>

              {/* Compare Mode Banner */}
              {compareMode && (
                <Alert severity="info" sx={{ mb: 3 }} action={
                  <Stack direction="row" spacing={1}>
                    {compareCandidates.length >= 2 && (
                      <Button size="small" variant="contained" onClick={() => setCompareDialog(true)}>
                        Compare Now
                      </Button>
                    )}
                    <Button size="small" onClick={handleToggleCompareMode}>
                      Cancel
                    </Button>
                  </Stack>
                }>
                  <AlertTitle>Compare Mode Active</AlertTitle>
                  Select 2-3 candidates to compare. {compareCandidates.length > 0 && `(${compareCandidates.length} selected)`}
                </Alert>
              )}

              {/* Applicants */}
              {filteredApplicants.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 10 }}>
                  <SearchOff sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h5" color="text.secondary" gutterBottom sx={{ fontWeight: 700 }}>
                    No Matching Candidates
                  </Typography>
                  <Button variant="contained" onClick={clearFilters} startIcon={<Clear />}>
                    Clear Filters
                  </Button>
                </Box>
              ) : (
                <>
                  {viewMode === 'card' && renderCardView()}
                  {viewMode === 'list' && renderListView()}
                  {viewMode === 'table' && renderTableView()}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={2} sx={{ mt: 4 }}>
                      <Pagination count={totalPages} page={page} onChange={(e, value) => setPage(value)} color="primary" size="large" showFirstButton showLastButton />
                      <Typography variant="body2" color="text.secondary">
                        Page {page} of {totalPages} ({filteredApplicants.length} total)
                      </Typography>
                    </Stack>
                  )}
                </>
              )}
            </Box>
          )}

          {/* Tab 2: Analytics */}
          {activeTab === 2 && analytics && (
            <Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <GlassCard>
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        AI Score Distribution
                      </Typography>
                      <Stack spacing={2}>
                        {analytics.aiScoreDistribution.map((item, index) => (
                          <Box key={index}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {item.range}
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {item.count}
                              </Typography>
                            </Stack>
                            <LinearProgress variant="determinate" value={item.percentage * 3.3} sx={{ height: 10, borderRadius: 5 }} />
                          </Box>
                        ))}
                      </Stack>
                    </CardContent>
                  </GlassCard>
                </Grid>
              </Grid>
            </Box>
          )}
        </ContentCard>
      </Container>

      {/* Floating Actions */}
      <FloatingActions onRefresh={loadJobDetails} onExport={() => setExportDialog(true)} onNotifications={() => console.log('notifications')} />

      {/* Filter Drawer */}
      {renderFilterDrawer()}

      {/* Sort Menu */}
      <Menu anchorEl={sortAnchorEl} open={Boolean(sortAnchorEl)} onClose={() => setSortAnchorEl(null)}>
        <MenuItem onClick={() => { setSortBy('matchScore'); setSortAnchorEl(null); }}>
          <ListItemIcon><Assessment fontSize="small" /></ListItemIcon>
          <ListItemText>Match Score</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { setSortBy('aiScore'); setSortAnchorEl(null); }}>
          <ListItemIcon><Psychology fontSize="small" /></ListItemIcon>
          <ListItemText>AI Score</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { setSortBy('appliedDate'); setSortAnchorEl(null); }}>
          <ListItemIcon><CalendarToday fontSize="small" /></ListItemIcon>
          <ListItemText>Applied Date</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { setSortBy('name'); setSortAnchorEl(null); }}>
          <ListItemIcon><People fontSize="small" /></ListItemIcon>
          <ListItemText>Name</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => { setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc'); setSortAnchorEl(null); }}>
          <ListItemIcon>{sortOrder === 'desc' ? <KeyboardArrowDown fontSize="small" /> : <KeyboardArrowUp fontSize="small" />}</ListItemIcon>
          <ListItemText>{sortOrder === 'desc' ? 'Descending' : 'Ascending'}</ListItemText>
        </MenuItem>
      </Menu>

      {/* BULK ACTION MENU */}
      <Menu 
        anchorEl={bulkActionAnchorEl} 
        open={Boolean(bulkActionAnchorEl)} 
        onClose={handleBulkActionClose}
        PaperProps={{ sx: { borderRadius: 2, minWidth: 240 } }}
      >
        <MenuItem onClick={handleScheduleAIInterview} disabled={getPendingAIInterviewCandidates().length === 0}>
          <ListItemIcon>
            <SmartToy fontSize="small" sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
          </ListItemIcon>
          <ListItemText>Schedule AI Interview</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleScheduleLiveInterview}>
          <ListItemIcon>
            <Event fontSize="small" />
          </ListItemIcon>
          <ListItemText>Schedule Live Interview</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleBulkEmail}>
          <ListItemIcon>
            <Email fontSize="small" />
          </ListItemIcon>
          <ListItemText>Send Email</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMoveToShortlisted}>
          <ListItemIcon>
            <CheckCircle fontSize="small" sx={{ color: DESIGN_TOKENS.colors.success.main }} />
          </ListItemIcon>
          <ListItemText>Move to Shortlisted</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleBulkExport}>
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          <ListItemText>Export Selected</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleBulkReject} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <Block fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Reject Selected</ListItemText>
        </MenuItem>
      </Menu>

      {/* Share Dialog */}
      <Dialog open={shareDialog} onClose={() => setShareDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Share Job Posting</DialogTitle>
        <DialogContent>
          <TextField fullWidth value={job.applicationLink} InputProps={{ readOnly: true, endAdornment: <IconButton onClick={handleCopyLink}>{copied ? <CheckCircle color="success" /> : <ContentCopy />}</IconButton> }} />
          {copied && <Alert severity="success" sx={{ mt: 1 }}>Link copied!</Alert>}
        </DialogContent>
      </Dialog>

      {/* AI Interview Dialog */}
      <Dialog open={aiInterviewDialog} onClose={() => setAiInterviewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Schedule AI Interview</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            {getPendingAIInterviewCandidates().length} candidate(s) will receive AI Interview invitations.
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAiInterviewDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleConfirmAIInterview}>Send Invitations</Button>
        </DialogActions>
      </Dialog>

      {/* Comparison Dialog */}
      <Dialog open={compareDialog} onClose={() => setCompareDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Compare Candidates
            </Typography>
            <IconButton onClick={() => setCompareDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3}>
            {compareCandidates.map((candidate) => (
              <Grid item xs={12} md={compareCandidates.length === 2 ? 6 : 4} key={candidate.id}>
                <ComparisonCard>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Avatar sx={{ width: 64, height: 64 }}>{candidate.avatar}</Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {candidate.name}
                        </Typography>
                        <Typography variant="caption">{candidate.currentRole}</Typography>
                      </Box>
                      <IconButton size="small" onClick={() => setCompareCandidates(compareCandidates.filter(c => c.id !== candidate.id))}>
                        <Close />
                      </IconButton>
                    </Stack>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Match: {candidate.matching.overall}%
                      </Typography>
                      <LinearProgress variant="determinate" value={candidate.matching.overall} sx={{ height: 8, borderRadius: 4 }} />
                    </Box>
                    {candidate.aiInterview.completed && (
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                          AI Score: {candidate.aiInterview.score}%
                        </Typography>
                        <LinearProgress variant="determinate" value={candidate.aiInterview.score} sx={{ height: 8, borderRadius: 4 }} />
                      </Box>
                    )}
                  </CardContent>
                </ComparisonCard>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>

      {/* Export Dialog */}
      <Dialog open={exportDialog} onClose={() => setExportDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Export Candidates</DialogTitle>
        <DialogContent>
          <RadioGroup defaultValue="csv">
            <FormControlLabel value="csv" control={<Radio />} label="CSV (Comma Separated)" />
            <FormControlLabel value="excel" control={<Radio />} label="Excel (.xlsx)" />
            <FormControlLabel value="pdf" control={<Radio />} label="PDF Report" />
          </RadioGroup>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExportDialog(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<Download />}>Export {selectedCandidates.length > 0 ? `(${selectedCandidates.length})` : 'All'}</Button>
        </DialogActions>
      </Dialog>

      {/* Activity Drawer */}
      <Drawer anchor="right" open={activityDrawer} onClose={() => setActivityDrawer(false)} PaperProps={{ sx: { width: 450, p: 3 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Activity Timeline
          </Typography>
          <IconButton onClick={() => setActivityDrawer(false)}>
            <Close />
          </IconButton>
        </Stack>
        <Timeline position="right">
          {activities.map((activity, index) => (
            <TimelineItem key={activity.id}>
              <TimelineOppositeContent color="text.secondary" sx={{ flex: 0.3 }}>
                <Typography variant="caption">{formatDate(activity.timestamp)}</Typography>
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot sx={{ bgcolor: DESIGN_TOKENS.colors.primary.main }}>
                  <PersonAdd sx={{ fontSize: 16 }} />
                </TimelineDot>
                {index < activities.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <Paper elevation={0} sx={{ p: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {activity.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {activity.description}
                  </Typography>
                </Paper>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Drawer>

      {/* Notes Dialog */}
      <Dialog open={notesDialog} onClose={() => setNotesDialog(false)} maxWidth="sm" fullWidth>
        {selectedCandidate && (
          <>
            <DialogTitle>Notes for {selectedCandidate.name}</DialogTitle>
            <DialogContent>
              <TextField fullWidth multiline rows={6} placeholder="Add notes..." value={candidateNotes[selectedCandidate.id] || ''} onChange={(e) => setCandidateNotes({ ...candidateNotes, [selectedCandidate.id]: e.target.value })} />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setNotesDialog(false)}>Cancel</Button>
              <Button variant="contained" onClick={() => setNotesDialog(false)}>
                Save
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </PageContainer>
  );
};

export default JobDetailsEnhanced;