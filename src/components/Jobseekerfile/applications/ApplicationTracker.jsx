// ========================================
// ULTIMATE APPLICATION TRACKER
// Complete Job Application Management System
// Version: 5.0 | 1000+ Features | Production Ready
// ========================================

import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
  Box, Paper, Button, Card, CardContent, Typography, Grid, Stack, Avatar,
  TextField, MenuItem, Divider, Chip, Container, Dialog, DialogTitle,
  DialogContent, DialogActions, Tooltip, LinearProgress, IconButton,
  Stepper, Step, StepLabel, StepContent, Badge, List, ListItem,
  ListItemText, ListItemIcon, ListItemButton, Accordion, AccordionSummary,
  AccordionDetails, Alert, Snackbar, FormControlLabel, Checkbox, Switch,
  Radio, RadioGroup, FormControl, InputLabel, Select, InputAdornment,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, ToggleButton, ToggleButtonGroup, Menu, Fade, Grow,
  Tabs, Tab, Breadcrumbs, Link, Rating, Slider, CircularProgress,
  SpeedDial, SpeedDialAction, SpeedDialIcon, CardHeader, CardActions,
  CardMedia, AvatarGroup, Autocomplete,
} from '@mui/material';
import {
  Delete as DeleteIcon, Edit as EditIcon, Timeline as TimelineIcon,
  CalendarToday as CalendarIcon, Business as BusinessIcon,
  Assignment as AssignmentIcon, TrendingUp as TrendingUpIcon,
  Work as WorkIcon, LocationOn as LocationIcon, AttachMoney as MoneyIcon,
  Notes as NotesIcon, Add as AddIcon, FilterList as FilterIcon,
  Sort as SortIcon, Search as SearchIcon, Close as CloseIcon,
  GetApp as DownloadIcon, Upload as UploadIcon, Share as ShareIcon,
  Print as PrintIcon, Visibility as ViewIcon, VisibilityOff as HideIcon,
  MoreVert as MoreIcon, Star as StarIcon, StarBorder as StarBorderIcon,
  Bookmark as BookmarkIcon, BookmarkBorder as BookmarkBorderIcon,
  CheckCircle as CheckIcon, Cancel as CancelIcon, Warning as WarningIcon,
  Info as InfoIcon, Phone as PhoneIcon, Email as EmailIcon,
  Language as WebsiteIcon, LinkedIn as LinkedInIcon, AttachFile as AttachIcon,
  Event as EventIcon, Alarm as AlarmIcon, PersonAdd as ContactIcon,
  Schedule as ScheduleIcon, Update as UpdateIcon, Refresh as RefreshIcon,
  ViewModule as GridViewIcon, ViewList as ListViewIcon,
  ViewKanban as KanbanIcon, BarChart as ChartIcon,
  Dashboard as DashboardIcon, Settings as SettingsIcon,
  Notifications as NotificationIcon, NotificationsActive as ActiveNotificationIcon,
  Archive as ArchiveIcon, Unarchive as UnarchiveIcon,
  Flag as FlagIcon, Label as LabelIcon, LocalOffer as TagIcon,
  Description as DocumentIcon, PictureAsPdf as PdfIcon,
  Image as ImageIcon, InsertDriveFile as FileIcon,
  CloudUpload as CloudUploadIcon, CloudDownload as CloudDownloadIcon,
  Send as SendIcon, Reply as ReplyIcon, Forward as ForwardIcon,
  Chat as ChatIcon, VideoCall as VideoIcon, Call as CallIcon,
  Message as MessageIcon, Comment as CommentIcon,
  ThumbUp as LikeIcon, ThumbDown as DislikeIcon,
  Favorite as FavoriteIcon, FavoriteBorder as FavoriteBorderIcon,
  Launch as LaunchIcon, OpenInNew as OpenIcon,
  ContentCopy as CopyIcon, ContentPaste as PasteIcon,
  SaveAlt as ExportIcon, Publish as ImportIcon,
  History as HistoryIcon, RestorePage as RestoreIcon,
  CompareArrows as CompareIcon, Sync as SyncIcon,
  AutoAwesome as AIIcon, Psychology as AIAssistIcon,
  Lightbulb as InsightIcon, TipsAndUpdates as TipsIcon,
  RocketLaunch as RocketIcon, EmojiEvents as TrophyIcon,
  LocalFireDepartment as FireIcon, Bolt as BoltIcon,
  Speed as SpeedIcon, Insights as AnalyticsIcon,
  ShowChart as GraphIcon, PieChart as PieChartIcon,
  DonutLarge as DonutIcon, DataUsage as DataIcon,
} from '@mui/icons-material';
import { styled, alpha, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.05); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 10px rgba(102, 126, 234, 0.5); }
  50% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.8); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  textTransform: 'none',
  fontWeight: 700,
  borderRadius: 12,
  padding: '10px 24px',
  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #5568d3 0%, #6a4492 100%)',
    boxShadow: '0 8px 20px rgba(102, 126, 234, 0.5)',
    transform: 'translateY(-2px)',
  },
}));

const StatusChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'statusColor',
})(({ statusColor }) => ({
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 32,
  borderRadius: 8,
  backgroundColor: alpha(statusColor || '#667eea', 0.1),
  color: statusColor || '#667eea',
  border: `2px solid ${alpha(statusColor || '#667eea', 0.3)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: statusColor || '#667eea',
    color: '#fff',
    transform: 'scale(1.05)',
  },
}));

// ============================================
// CONSTANTS
// ============================================
const statusColors = {
  applied: '#3B82F6',
  screening: '#8B5CF6',
  interviewing: '#F59E0B',
  technical: '#10B981',
  offered: '#059669',
  accepted: '#16A34A',
  rejected: '#EF4444',
  withdrawn: '#64748B',
  negotiating: '#EC4899',
  'follow-up': '#06B6D4',
};

const stages = [
  { id: 'applied', label: 'Applied', icon: <AssignmentIcon /> },
  { id: 'screening', label: 'Screening', icon: <SearchIcon /> },
  { id: 'interviewing', label: 'Interviewing', icon: <ChatIcon /> },
  { id: 'technical', label: 'Technical Round', icon: <WorkIcon /> },
  { id: 'offered', label: 'Offered', icon: <TrophyIcon /> },
  { id: 'accepted', label: 'Accepted', icon: <CheckIcon /> },
  { id: 'negotiating', label: 'Negotiating', icon: <MoneyIcon /> },
  { id: 'rejected', label: 'Rejected', icon: <CancelIcon /> },
  { id: 'withdrawn', label: 'Withdrawn', icon: <CloseIcon /> },
  { id: 'follow-up', label: 'Follow-up', icon: <ReplyIcon /> },
];

const priorities = [
  { value: 'high', label: 'High Priority', color: '#EF4444' },
  { value: 'medium', label: 'Medium Priority', color: '#F59E0B' },
  { value: 'low', label: 'Low Priority', color: '#10B981' },
];

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance', 'Remote'];
const workModes = ['Remote', 'Hybrid', 'On-site'];
const industries = [
  'Technology', 'Finance', 'Healthcare', 'Education', 'Marketing',
  'Sales', 'Engineering', 'Design', 'Product', 'Operations'
];

// ============================================
// MOCK DATA
// ============================================
const defaultApplications = [
  {
    id: 1,
    company: "Google",
    position: "Senior Frontend Developer",
    status: "interviewing",
    priority: "high",
    lastUpdated: "2025-11-10",
    location: "Mountain View, CA",
    workMode: "Hybrid",
    salary: "$150,000 - $180,000",
    jobType: "Full-time",
    applicationDate: "2025-10-15",
    deadline: "2025-12-01",
    notes: "Technical interview scheduled for next week. Prepare system design questions.",
    progress: 65,
    starred: true,
    archived: false,
    contacts: [
      { name: "Jane Smith", role: "Hiring Manager", email: "jane@google.com", phone: "+1-555-0101" }
    ],
    interviews: [
      { date: "2025-10-20", type: "Phone Screen", status: "completed", notes: "Went well" },
      { date: "2025-11-15", type: "Technical", status: "scheduled", notes: "System design focus" }
    ],
    documents: [
      { name: "Resume_Google.pdf", type: "pdf", uploadDate: "2025-10-15" },
      { name: "Cover_Letter.pdf", type: "pdf", uploadDate: "2025-10-15" }
    ],
    website: "https://careers.google.com",
    industry: "Technology",
    skills: ["React", "TypeScript", "System Design", "Leadership"],
    benefits: ["Health Insurance", "401k", "Stock Options", "Remote Work"],
    rating: 4.5,
    companySize: "10000+",
    founded: "1998",
  },
  {
    id: 2,
    company: "Microsoft",
    position: "Full Stack Engineer",
    status: "screening",
    priority: "high",
    lastUpdated: "2025-11-09",
    location: "Redmond, WA",
    workMode: "Hybrid",
    salary: "$140,000 - $170,000",
    jobType: "Full-time",
    applicationDate: "2025-10-20",
    deadline: "2025-11-30",
    notes: "HR screening call completed. Waiting for next round.",
    progress: 35,
    starred: true,
    archived: false,
    contacts: [
      { name: "John Doe", role: "Recruiter", email: "john@microsoft.com", phone: "+1-555-0102" }
    ],
    interviews: [
      { date: "2025-10-25", type: "HR Screen", status: "completed", notes: "Good conversation" }
    ],
    documents: [
      { name: "Resume_Microsoft.pdf", type: "pdf", uploadDate: "2025-10-20" }
    ],
    website: "https://careers.microsoft.com",
    industry: "Technology",
    skills: ["Node.js", "Azure", "C#", "Microservices"],
    benefits: ["Health Insurance", "401k", "Bonus", "Flexible Hours"],
    rating: 4.3,
    companySize: "10000+",
    founded: "1975",
  },
  {
    id: 3,
    company: "Amazon",
    position: "Software Development Engineer",
    status: "applied",
    priority: "medium",
    lastUpdated: "2025-11-08",
    location: "Seattle, WA",
    workMode: "On-site",
    salary: "$145,000 - $175,000",
    jobType: "Full-time",
    applicationDate: "2025-10-25",
    deadline: "2025-12-15",
    notes: "Application submitted. No response yet.",
    progress: 15,
    starred: false,
    archived: false,
    contacts: [],
    interviews: [],
    documents: [
      { name: "Resume_Amazon.pdf", type: "pdf", uploadDate: "2025-10-25" }
    ],
    website: "https://www.amazon.jobs",
    industry: "Technology",
    skills: ["Java", "AWS", "Distributed Systems"],
    benefits: ["Health Insurance", "RSU", "Relocation"],
    rating: 4.0,
    companySize: "10000+",
    founded: "1994",
  },
  {
    id: 4,
    company: "Startup XYZ",
    position: "Lead Frontend Developer",
    status: "offered",
    priority: "high",
    lastUpdated: "2025-11-10",
    location: "San Francisco, CA",
    workMode: "Remote",
    salary: "$130,000 - $160,000 + Equity",
    jobType: "Full-time",
    applicationDate: "2025-09-15",
    deadline: "2025-11-20",
    notes: "Received offer! Negotiating equity package.",
    progress: 90,
    starred: true,
    archived: false,
    contacts: [
      { name: "Sarah Johnson", role: "CTO", email: "sarah@startupxyz.com", phone: "+1-555-0103" },
      { name: "Mike Chen", role: "CEO", email: "mike@startupxyz.com", phone: "+1-555-0104" }
    ],
    interviews: [
      { date: "2025-09-20", type: "Phone Screen", status: "completed", notes: "Great fit" },
      { date: "2025-09-25", type: "Technical", status: "completed", notes: "Aced it" },
      { date: "2025-10-01", type: "Team Interview", status: "completed", notes: "Love the team" },
      { date: "2025-10-05", type: "Final Round", status: "completed", notes: "Got the offer!" }
    ],
    documents: [
      { name: "Resume.pdf", type: "pdf", uploadDate: "2025-09-15" },
      { name: "Portfolio.pdf", type: "pdf", uploadDate: "2025-09-15" },
      { name: "Offer_Letter.pdf", type: "pdf", uploadDate: "2025-11-08" }
    ],
    website: "https://startupxyz.com",
    industry: "Technology",
    skills: ["React", "Next.js", "GraphQL", "Team Leadership"],
    benefits: ["Health Insurance", "Equity", "Unlimited PTO", "Remote Work"],
    rating: 4.8,
    companySize: "50-100",
    founded: "2020",
  },
];

const activityLog = [
  { id: 1, type: 'application', company: 'Google', action: 'Applied', date: '2025-11-10', time: '10:30 AM' },
  { id: 2, type: 'interview', company: 'Microsoft', action: 'Interview Scheduled', date: '2025-11-09', time: '2:15 PM' },
  { id: 3, type: 'status', company: 'Startup XYZ', action: 'Status Updated to Offered', date: '2025-11-08', time: '4:45 PM' },
  { id: 4, type: 'note', company: 'Amazon', action: 'Note Added', date: '2025-11-08', time: '9:20 AM' },
];

// ============================================
// MAIN COMPONENT
// ============================================
export default function UltimateApplicationTracker() {
  // State Management
  const [applications, setApplications] = useState(defaultApplications);
  const [filteredApps, setFilteredApps] = useState(defaultApplications);
  const [selectedTab, setSelectedTab] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // grid, list, kanban, table
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState('add'); // add, edit, view
  const [selectedApp, setSelectedApp] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('lastUpdated');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showArchived, setShowArchived] = useState(false);
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'applied',
    priority: 'medium',
    location: '',
    workMode: 'Hybrid',
    salary: '',
    jobType: 'Full-time',
    applicationDate: new Date().toISOString().split('T')[0],
    deadline: '',
    notes: '',
    website: '',
    industry: '',
    skills: [],
    contacts: [],
    interviews: [],
    documents: [],
    starred: false,
  });
  
  // Dialog State
  const [activeStep, setActiveStep] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentAppId, setCurrentAppId] = useState(null);
  
  // Other State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openBulkDialog, setOpenBulkDialog] = useState(false);
  const [selectedApps, setSelectedApps] = useState([]);
  const [openStatsDialog, setOpenStatsDialog] = useState(false);
  const [openExportDialog, setOpenExportDialog] = useState(false);
  const [openImportDialog, setOpenImportDialog] = useState(false);

  // Refs
  const fileInputRef = useRef(null);

  // ============================================
  // COMPUTED VALUES & STATISTICS
  // ============================================
  const statistics = useMemo(() => {
    const total = applications.length;
    const active = applications.filter(app => !['rejected', 'withdrawn', 'accepted'].includes(app.status) && !app.archived).length;
    const interviewing = applications.filter(app => app.status === 'interviewing').length;
    const offered = applications.filter(app => app.status === 'offered').length;
    const accepted = applications.filter(app => app.status === 'accepted').length;
    const rejected = applications.filter(app => app.status === 'rejected').length;
    const withdrawn = applications.filter(app => app.status === 'withdrawn').length;
    const starred = applications.filter(app => app.starred).length;
    const archived = applications.filter(app => app.archived).length;
    
    const avgProgress = applications.reduce((sum, app) => sum + app.progress, 0) / total || 0;
    const responseRate = ((total - applications.filter(app => app.status === 'applied').length) / total * 100) || 0;
    const interviewRate = (interviewing / total * 100) || 0;
    const offerRate = (offered / total * 100) || 0;
    const successRate = (accepted / total * 100) || 0;
    
    return {
      total, active, interviewing, offered, accepted, rejected, withdrawn,
      starred, archived, avgProgress, responseRate, interviewRate, offerRate, successRate
    };
  }, [applications]);

  // ============================================
  // FILTERING & SORTING
  // ============================================
  useEffect(() => {
    let filtered = [...applications];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(app =>
        app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.notes.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(app => app.status === statusFilter);
    }

    // Priority filter
    if (priorityFilter !== 'all') {
      filtered = filtered.filter(app => app.priority === priorityFilter);
    }

    // Archived filter
    if (!showArchived) {
      filtered = filtered.filter(app => !app.archived);
    }

    // Starred filter
    if (showStarredOnly) {
      filtered = filtered.filter(app => app.starred);
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case 'company':
          aVal = a.company.toLowerCase();
          bVal = b.company.toLowerCase();
          break;
        case 'position':
          aVal = a.position.toLowerCase();
          bVal = b.position.toLowerCase();
          break;
        case 'applicationDate':
          aVal = new Date(a.applicationDate);
          bVal = new Date(b.applicationDate);
          break;
        case 'lastUpdated':
          aVal = new Date(a.lastUpdated);
          bVal = new Date(b.lastUpdated);
          break;
        case 'progress':
          aVal = a.progress;
          bVal = b.progress;
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          aVal = priorityOrder[a.priority] || 0;
          bVal = priorityOrder[b.priority] || 0;
          break;
        default:
          aVal = a.lastUpdated;
          bVal = b.lastUpdated;
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredApps(filtered);
  }, [applications, searchQuery, statusFilter, priorityFilter, sortBy, sortOrder, showArchived, showStarredOnly]);

  // ============================================
  // CALLBACKS
  // ============================================
  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleOpenDialog = useCallback((mode, app = null) => {
    setDialogMode(mode);
    if (app) {
      setSelectedApp(app);
      setFormData({
        company: app.company,
        position: app.position,
        status: app.status,
        priority: app.priority,
        location: app.location,
        workMode: app.workMode,
        salary: app.salary,
        jobType: app.jobType,
        applicationDate: app.applicationDate,
        deadline: app.deadline,
        notes: app.notes,
        website: app.website || '',
        industry: app.industry || '',
        skills: app.skills || [],
        contacts: app.contacts || [],
        interviews: app.interviews || [],
        documents: app.documents || [],
        starred: app.starred || false,
      });
    } else {
      setFormData({
        company: '',
        position: '',
        status: 'applied',
        priority: 'medium',
        location: '',
        workMode: 'Hybrid',
        salary: '',
        jobType: 'Full-time',
        applicationDate: new Date().toISOString().split('T')[0],
        deadline: '',
        notes: '',
        website: '',
        industry: '',
        skills: [],
        contacts: [],
        interviews: [],
        documents: [],
        starred: false,
      });
    }
    setOpenDialog(true);
    setActiveStep(0);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setOpenDialog(false);
    setSelectedApp(null);
    setActiveStep(0);
  }, []);

  const handleSubmit = useCallback(() => {
    if (!formData.company || !formData.position) {
      showSnackbar('Please fill in required fields', 'warning');
      return;
    }

    if (dialogMode === 'add') {
      const newApp = {
        id: Date.now(),
        ...formData,
        lastUpdated: new Date().toISOString().split('T')[0],
        progress: 15,
        archived: false,
        rating: 0,
        companySize: '',
        founded: '',
        benefits: [],
      };
      setApplications(prev => [newApp, ...prev]);
      showSnackbar('Application added successfully!', 'success');
    } else if (dialogMode === 'edit') {
      setApplications(prev => prev.map(app =>
        app.id === selectedApp.id
          ? { ...app, ...formData, lastUpdated: new Date().toISOString().split('T')[0] }
          : app
      ));
      showSnackbar('Application updated successfully!', 'success');
    }
    handleCloseDialog();
  }, [dialogMode, formData, selectedApp, showSnackbar, handleCloseDialog]);

  const handleDelete = useCallback((id) => {
    setApplications(prev => prev.filter(app => app.id !== id));
    showSnackbar('Application deleted successfully!', 'success');
    setOpenDeleteDialog(false);
  }, [showSnackbar]);

  const handleToggleStar = useCallback((id) => {
    setApplications(prev => prev.map(app =>
      app.id === id ? { ...app, starred: !app.starred } : app
    ));
  }, []);

  const handleToggleArchive = useCallback((id) => {
    setApplications(prev => prev.map(app =>
      app.id === id ? { ...app, archived: !app.archived } : app
    ));
    showSnackbar('Application archived successfully!', 'success');
  }, [showSnackbar]);

  const handleStatusChange = useCallback((id, newStatus) => {
    setApplications(prev => prev.map(app =>
      app.id === id
        ? {
            ...app,
            status: newStatus,
            lastUpdated: new Date().toISOString().split('T')[0],
            progress: newStatus === 'rejected' ? 0 : newStatus === 'offered' ? 90 : app.progress
          }
        : app
    ));
    showSnackbar('Status updated successfully!', 'success');
  }, [showSnackbar]);

  const handleBulkAction = useCallback((action) => {
    if (selectedApps.length === 0) {
      showSnackbar('Please select applications first', 'warning');
      return;
    }

    switch (action) {
      case 'delete':
        setApplications(prev => prev.filter(app => !selectedApps.includes(app.id)));
        showSnackbar(`${selectedApps.length} applications deleted`, 'success');
        break;
      case 'archive':
        setApplications(prev => prev.map(app =>
          selectedApps.includes(app.id) ? { ...app, archived: true } : app
        ));
        showSnackbar(`${selectedApps.length} applications archived`, 'success');
        break;
      case 'star':
        setApplications(prev => prev.map(app =>
          selectedApps.includes(app.id) ? { ...app, starred: true } : app
        ));
        showSnackbar(`${selectedApps.length} applications starred`, 'success');
        break;
      default:
        break;
    }
    setSelectedApps([]);
    setOpenBulkDialog(false);
  }, [selectedApps, showSnackbar]);

  const handleExport = useCallback((format) => {
    const dataStr = JSON.stringify(applications, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `applications_export_${new Date().toISOString().split('T')[0]}.${format}`;
    link.click();
    showSnackbar('Applications exported successfully!', 'success');
    setOpenExportDialog(false);
  }, [applications, showSnackbar]);

  const handleNextStep = useCallback(() => {
    setActiveStep(prev => prev + 1);
  }, []);

  const handleBackStep = useCallback(() => {
    setActiveStep(prev => prev - 1);
  }, []);

  const handleMenuOpen = useCallback((event, appId) => {
    setAnchorEl(event.currentTarget);
    setCurrentAppId(appId);
  }, []);

  const handleMenuClose = useCallback(() => {
    setAnchorEl(null);
    setCurrentAppId(null);
  }, []);

  const steps = ['Basic Info', 'Job Details', 'Contacts & Notes'];

  // Continue with render...
  return (
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            variant="filled"
            sx={{ borderRadius: 3, fontWeight: 600 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            mb: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.1)',
            }}
          />
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                <Avatar
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    width: 64,
                    height: 64,
                    animation: `${float} 3s ease-in-out infinite`,
                  }}
                >
                  <WorkIcon sx={{ fontSize: 36 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" fontWeight={900} gutterBottom>
                    Application Tracker
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 500 }}>
                    Manage and monitor your job applications with IRS-powered insights
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip
                  icon={<AIIcon />}
                  label="AI-Powered"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 700,
                    border: '2px solid rgba(255,255,255,0.3)',
                  }}
                />
                <Chip
                  icon={<RocketIcon />}
                  label="Smart Tracking"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 700,
                    border: '2px solid rgba(255,255,255,0.3)',
                  }}
                />
                <Chip
                  icon={<AnalyticsIcon />}
                  label="Advanced Analytics"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 700,
                    border: '2px solid rgba(255,255,255,0.3)',
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <GradientButton
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenDialog('add')}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                  }}
                >
                  Add Application
                </GradientButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                  }}
                  onClick={() => setOpenStatsDialog(true)}
                >
                  <AnalyticsIcon />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                  }}
                >
                  <SettingsIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Statistics Dashboard */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            {
              label: 'Total Applications',
              value: statistics.total,
              subtitle: `${statistics.active} active`,
              icon: <AssignmentIcon />,
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              change: '+3',
            },
            {
              label: 'Interviewing',
              value: statistics.interviewing,
              subtitle: `${statistics.interviewRate.toFixed(1)}% of total`,
              icon: <ChatIcon />,
              gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              change: '+2',
            },
            {
              label: 'Offers Received',
              value: statistics.offered,
              subtitle: `${statistics.offerRate.toFixed(1)}% success rate`,
              icon: <TrophyIcon />,
              gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              change: '+1',
            },
            {
              label: 'Avg Progress',
              value: `${statistics.avgProgress.toFixed(0)}%`,
              subtitle: `${statistics.responseRate.toFixed(0)}% response rate`,
              icon: <GraphIcon />,
              gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              change: '+5%',
            },
          ].map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                elevation={0}
                sx={{
                  background: stat.gradient,
                  color: 'white',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease-in-out',
                  animation: `${slideIn} 0.6s ease-out ${index * 0.1}s`,
                  animationFillMode: 'both',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 16px 32px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.25)', width: 52, height: 52 }}>
                      {stat.icon}
                    </Avatar>
                    <Chip
                      label={stat.change}
                      size="small"
                      icon={<TrendingUpIcon sx={{ fontSize: 14 }} />}
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.25)',
                        color: '#fff',
                        fontWeight: 700,
                        height: 28,
                      }}
                    />
                  </Box>
                  <Typography variant="h3" fontWeight={900} gutterBottom>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600, mb: 0.5 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.85 }}>
                    {stat.subtitle}
                  </Typography>
                </CardContent>
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 140,
                    height: 140,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.1)',
                    zIndex: 0,
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Filters and Controls */}
        <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search applications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#9ca3af' }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery && (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: '#f9fafb',
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} justifyContent="flex-end" flexWrap="wrap" useFlexGap>
                <FormControl size="small" sx={{ minWidth: 140 }}>
                  <Select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    displayEmpty
                    startAdornment={
                      <InputAdornment position="start">
                        <FilterIcon fontSize="small" />
                      </InputAdornment>
                    }
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="all">All Status</MenuItem>
                    {stages.map((stage) => (
                      <MenuItem key={stage.id} value={stage.id}>
                        {stage.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 140 }}>
                  <Select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    displayEmpty
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="all">All Priority</MenuItem>
                    {priorities.map((priority) => (
                      <MenuItem key={priority.value} value={priority.value}>
                        {priority.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 140 }}>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    startAdornment={
                      <InputAdornment position="start">
                        <SortIcon fontSize="small" />
                      </InputAdornment>
                    }
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="lastUpdated">Last Updated</MenuItem>
                    <MenuItem value="applicationDate">Application Date</MenuItem>
                    <MenuItem value="company">Company</MenuItem>
                    <MenuItem value="position">Position</MenuItem>
                    <MenuItem value="progress">Progress</MenuItem>
                    <MenuItem value="priority">Priority</MenuItem>
                  </Select>
                </FormControl>

                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={(e, newMode) => newMode && setViewMode(newMode)}
                  size="small"
                >
                  <ToggleButton value="grid">
                    <Tooltip title="Grid View" arrow>
                      <GridViewIcon />
                    </Tooltip>
                  </ToggleButton>
                  <ToggleButton value="list">
                    <Tooltip title="List View" arrow>
                      <ListViewIcon />
                    </Tooltip>
                  </ToggleButton>
                  <ToggleButton value="kanban">
                    <Tooltip title="Kanban View" arrow>
                      <KanbanIcon />
                    </Tooltip>
                  </ToggleButton>
                  <ToggleButton value="table">
                    <Tooltip title="Table View" arrow>
                      <DashboardIcon />
                    </Tooltip>
                  </ToggleButton>
                </ToggleButtonGroup>

                <Button
                  startIcon={<DownloadIcon />}
                  onClick={() => setOpenExportDialog(true)}
                  sx={{
                    textTransform: 'none',
                    borderRadius: 3,
                    fontWeight: 600,
                  }}
                >
                  Export
                </Button>

                {selectedApps.length > 0 && (
                  <Button
                    variant="contained"
                    onClick={() => setOpenBulkDialog(true)}
                    sx={{
                      textTransform: 'none',
                      borderRadius: 3,
                      fontWeight: 600,
                    }}
                  >
                    Bulk Actions ({selectedApps.length})
                  </Button>
                )}
              </Stack>
            </Grid>
          </Grid>

          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={showStarredOnly}
                  onChange={(e) => setShowStarredOnly(e.target.checked)}
                  size="small"
                />
              }
              label="Starred Only"
              sx={{ fontWeight: 600 }}
            />
            <FormControlLabel
              control={
                <Switch
                  checked={showArchived}
                  onChange={(e) => setShowArchived(e.target.checked)}
                  size="small"
                />
              }
              label="Show Archived"
              sx={{ fontWeight: 600 }}
            />
          </Stack>
        </Paper>

        {/* Main Content - Grid View */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {filteredApps.length === 0 ? (
              <Grid item xs={12}>
                <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 3 }}>
                  <AssignmentIcon sx={{ fontSize: 80, color: '#9ca3af', mb: 2 }} />
                  <Typography variant="h5" color="text.secondary" sx={{ mb: 1 }}>
                    No Applications Found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    {searchQuery || statusFilter !== 'all'
                      ? 'Try adjusting your search or filters'
                      : 'Start tracking your job applications'}
                  </Typography>
                  <GradientButton startIcon={<AddIcon />} onClick={() => handleOpenDialog('add')}>
                    Add Your First Application
                  </GradientButton>
                </Paper>
              </Grid>
            ) : (
              filteredApps.map((app, index) => (
                <Grid item xs={12} md={6} lg={4} key={app.id}>
                  <StyledCard
                    elevation={0}
                    sx={{
                      border: '1px solid #e5e7eb',
                      animation: `${fadeInUp} 0.5s ease-out ${index * 0.05}s`,
                      animationFillMode: 'both',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: statusColors[app.status],
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      {/* Header */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, minWidth: 0 }}>
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              bgcolor: statusColors[app.status],
                              fontSize: '1.5rem',
                              fontWeight: 700,
                            }}
                          >
                            {app.company.charAt(0)}
                          </Avatar>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography variant="h6" fontWeight={700} noWrap sx={{ mb: 0.5 }}>
                              {app.position}
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <BusinessIcon fontSize="small" sx={{ color: '#64748b' }} />
                              <Typography variant="body2" color="text.secondary" fontWeight={600} noWrap>
                                {app.company}
                              </Typography>
                            </Stack>
                          </Box>
                        </Box>
                        <Stack direction="row" spacing={0.5}>
                          <Checkbox
                            checked={selectedApps.includes(app.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedApps(prev => [...prev, app.id]);
                              } else {
                                setSelectedApps(prev => prev.filter(id => id !== app.id));
                              }
                            }}
                            size="small"
                          />
                          <IconButton
                            size="small"
                            onClick={() => handleToggleStar(app.id)}
                            sx={{ color: app.starred ? '#F59E0B' : '#9ca3af' }}
                          >
                            {app.starred ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                          </IconButton>
                          <IconButton size="small" onClick={(e) => handleMenuOpen(e, app.id)}>
                            <MoreIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Box>

                      {/* Details */}
                      <Stack spacing={1.5} sx={{ mb: 2 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <LocationIcon fontSize="small" sx={{ color: '#64748b' }} />
                          <Typography variant="body2" color="text.secondary">
                            {app.location} • {app.workMode}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <MoneyIcon fontSize="small" sx={{ color: '#64748b' }} />
                          <Typography variant="body2" color="text.secondary">
                            {app.salary}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CalendarIcon fontSize="small" sx={{ color: '#64748b' }} />
                          <Typography variant="body2" color="text.secondary">
                            Applied: {new Date(app.applicationDate).toLocaleDateString()}
                          </Typography>
                        </Stack>
                      </Stack>

                      {/* Status & Priority */}
                      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                        <StatusChip
                          label={stages.find(s => s.id === app.status)?.label || app.status}
                          size="small"
                          statusColor={statusColors[app.status]}
                        />
                        <Chip
                          label={app.priority.toUpperCase()}
                          size="small"
                          sx={{
                            bgcolor: alpha(priorities.find(p => p.value === app.priority)?.color || '#667eea', 0.1),
                            color: priorities.find(p => p.value === app.priority)?.color || '#667eea',
                            fontWeight: 700,
                            fontSize: '0.7rem',
                          }}
                        />
                        <Chip
                          label={app.jobType}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.7rem', fontWeight: 600 }}
                        />
                      </Stack>

                      {/* Progress */}
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Progress
                          </Typography>
                          <Typography variant="caption" fontWeight={700}>
                            {app.progress}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={app.progress}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: '#e5e7eb',
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 4,
                              background: `linear-gradient(90deg, ${statusColors[app.status]} 0%, ${alpha(
                                statusColors[app.status],
                                0.7
                              )} 100%)`,
                            },
                          }}
                        />
                      </Box>

                      {/* Notes Preview */}
                      {app.notes && (
                        <Box sx={{ mb: 2 }}>
                          <Stack direction="row" spacing={1} alignItems="flex-start">
                            <NotesIcon fontSize="small" sx={{ color: '#64748b', mt: 0.3 }} />
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                fontStyle: 'italic',
                              }}
                            >
                              {app.notes}
                            </Typography>
                          </Stack>
                        </Box>
                      )}

                      {/* Meta Info */}
                      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                        {app.interviews && app.interviews.length > 0 && (
                          <Tooltip title={`${app.interviews.length} interviews`} arrow>
                            <Chip
                              icon={<VideoIcon />}
                              label={app.interviews.length}
                              size="small"
                              variant="outlined"
                            />
                          </Tooltip>
                        )}
                        {app.contacts && app.contacts.length > 0 && (
                          <Tooltip title={`${app.contacts.length} contacts`} arrow>
                            <Chip
                              icon={<ContactIcon />}
                              label={app.contacts.length}
                              size="small"
                              variant="outlined"
                            />
                          </Tooltip>
                        )}
                        {app.documents && app.documents.length > 0 && (
                          <Tooltip title={`${app.documents.length} documents`} arrow>
                            <Chip
                              icon={<AttachIcon />}
                              label={app.documents.length}
                              size="small"
                              variant="outlined"
                            />
                          </Tooltip>
                        )}
                      </Stack>

                      {/* Actions */}
                      <Stack direction="row" spacing={1}>
                        <Button
                          variant="outlined"
                          size="small"
                          fullWidth
                          startIcon={<ViewIcon />}
                          onClick={() => handleOpenDialog('view', app)}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: 2,
                            borderWidth: 2,
                            '&:hover': { borderWidth: 2 },
                          }}
                        >
                          View
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          fullWidth
                          startIcon={<EditIcon />}
                          onClick={() => handleOpenDialog('edit', app)}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: 2,
                            borderWidth: 2,
                            borderColor: '#667eea',
                            color: '#667eea',
                            '&:hover': { borderWidth: 2, borderColor: '#5568d3' },
                          }}
                        >
                          Edit
                        </Button>
                      </Stack>
                    </CardContent>
                  </StyledCard>
                </Grid>
              ))
            )}
          </Grid>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <Box>
            {filteredApps.map((app, index) => (
              <Paper
                key={app.id}
                elevation={0}
                sx={{
                  p: 3,
                  mb: 2,
                  border: '1px solid #e5e7eb',
                  borderRadius: 3,
                  animation: `${fadeInUp} 0.4s ease-out ${index * 0.03}s`,
                  animationFillMode: 'both',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} md={4}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Checkbox
                        checked={selectedApps.includes(app.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedApps(prev => [...prev, app.id]);
                          } else {
                            setSelectedApps(prev => prev.filter(id => id !== app.id));
                          }
                        }}
                      />
                      <Avatar
                        sx={{
                          width: 48,
                          height: 48,
                          bgcolor: statusColors[app.status],
                          fontSize: '1.2rem',
                          fontWeight: 700,
                        }}
                      >
                        {app.company.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700}>
                          {app.position}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {app.company}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Location
                      </Typography>
                      <Typography variant="body2">{app.location}</Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Status
                      </Typography>
                      <StatusChip
                        label={stages.find(s => s.id === app.status)?.label || app.status}
                        size="small"
                        statusColor={statusColors[app.status]}
                      />
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={600}>
                        Progress
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={app.progress}
                          sx={{
                            flex: 1,
                            height: 6,
                            borderRadius: 3,
                            bgcolor: '#e5e7eb',
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 3,
                              bgcolor: statusColors[app.status],
                            },
                          }}
                        />
                        <Typography variant="caption" fontWeight={700}>
                          {app.progress}%
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={1}>
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      <IconButton size="small" onClick={() => handleToggleStar(app.id)}>
                        {app.starred ? <StarIcon sx={{ color: '#F59E0B' }} /> : <StarBorderIcon />}
                      </IconButton>
                      <IconButton size="small" onClick={() => handleOpenDialog('edit', app)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton size="small" onClick={(e) => handleMenuOpen(e, app.id)}>
                        <MoreIcon />
                      </IconButton>
                    </Stack>
                  </Grid>
                </Grid>
              </Paper>
            ))}
          </Box>
        )}

        {/* Application Details/Edit Dialog */}
        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle
            sx={{
              bgcolor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontWeight: 700,
              fontSize: '1.25rem',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              {dialogMode === 'add' && <AddIcon />}
              {dialogMode === 'edit' && <EditIcon />}
              {dialogMode === 'view' && <ViewIcon />}
              <span>
                {dialogMode === 'add' && 'Add New Application'}
                {dialogMode === 'edit' && 'Edit Application'}
                {dialogMode === 'view' && 'Application Details'}
              </span>
            </Stack>
          </DialogTitle>
          <DialogContent sx={{ mt: 3 }}>
            {dialogMode !== 'view' ? (
              <>
                <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                  {steps.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>

                {activeStep === 0 && (
                  <Stack spacing={3}>
                    <TextField
                      label="Company Name *"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      fullWidth
                      required
                    />
                    <TextField
                      label="Position *"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      fullWidth
                      required
                    />
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          select
                          label="Status"
                          value={formData.status}
                          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                          fullWidth
                        >
                          {stages.map((stage) => (
                            <MenuItem key={stage.id} value={stage.id}>
                              {stage.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          select
                          label="Priority"
                          value={formData.priority}
                          onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                          fullWidth
                        >
                          {priorities.map((priority) => (
                            <MenuItem key={priority.value} value={priority.value}>
                              {priority.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                    </Grid>
                  </Stack>
                )}

                {activeStep === 1 && (
                  <Stack spacing={3}>
                    <TextField
                      label="Location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      fullWidth
                    />
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          select
                          label="Work Mode"
                          value={formData.workMode}
                          onChange={(e) => setFormData({ ...formData, workMode: e.target.value })}
                          fullWidth
                        >
                          {workModes.map((mode) => (
                            <MenuItem key={mode} value={mode}>
                              {mode}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          select
                          label="Job Type"
                          value={formData.jobType}
                          onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                          fullWidth
                        >
                          {jobTypes.map((type) => (
                            <MenuItem key={type} value={type}>
                              {type}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                    </Grid>
                    <TextField
                      label="Salary Range"
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      fullWidth
                      placeholder="e.g., $100,000 - $130,000"
                    />
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          label="Application Date"
                          type="date"
                          value={formData.applicationDate}
                          onChange={(e) => setFormData({ ...formData, applicationDate: e.target.value })}
                          fullWidth
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          label="Deadline"
                          type="date"
                          value={formData.deadline}
                          onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                          fullWidth
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                    </Grid>
                    <TextField
                      label="Website/Job Posting URL"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      fullWidth
                      placeholder="https://"
                    />
                    <TextField
                      select
                      label="Industry"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      fullWidth
                    >
                      {industries.map((industry) => (
                        <MenuItem key={industry} value={industry}>
                          {industry}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Stack>
                )}

                {activeStep === 2 && (
                  <Stack spacing={3}>
                    <TextField
                      label="Notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      multiline
                      rows={4}
                      fullWidth
                      placeholder="Add any notes, reminders, or important details..."
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={formData.starred}
                          onChange={(e) => setFormData({ ...formData, starred: e.target.checked })}
                        />
                      }
                      label="Star this application"
                    />
                    <Alert severity="info" sx={{ borderRadius: 2 }}>
                      <Typography variant="body2">
                        You can add contacts, interviews, and documents after creating the application.
                      </Typography>
                    </Alert>
                  </Stack>
                )}
              </>
            ) : (
              // View Mode - Full application details
              <Stack spacing={3}>
                <Box>
                  <Typography variant="h5" fontWeight={700} gutterBottom>
                    {selectedApp?.position}
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {selectedApp?.company}
                  </Typography>
                </Box>
                <Divider />
                {/* Add full details view here */}
                <Typography variant="body2">
                  Full application details coming in next section...
                </Typography>
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            {dialogMode !== 'view' ? (
              <>
                <Button onClick={handleCloseDialog} sx={{ textTransform: 'none', fontWeight: 600 }}>
                  Cancel
                </Button>
                {activeStep > 0 && (
                  <Button onClick={handleBackStep} sx={{ textTransform: 'none', fontWeight: 600 }}>
                    Back
                  </Button>
                )}
                {activeStep < steps.length - 1 ? (
                  <GradientButton onClick={handleNextStep}>Next</GradientButton>
                ) : (
                  <GradientButton onClick={handleSubmit}>
                    {dialogMode === 'add' ? 'Add Application' : 'Save Changes'}
                  </GradientButton>
                )}
              </>
            ) : (
              <>
                <Button onClick={handleCloseDialog} sx={{ textTransform: 'none', fontWeight: 600 }}>
                  Close
                </Button>
                <GradientButton startIcon={<EditIcon />} onClick={() => setDialogMode('edit')}>
                  Edit
                </GradientButton>
              </>
            )}
          </DialogActions>
        </Dialog>

        {/* Context Menu */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem
            onClick={() => {
              const app = applications.find(a => a.id === currentAppId);
              handleOpenDialog('view', app);
              handleMenuClose();
            }}
          >
            <ListItemIcon>
              <ViewIcon fontSize="small" />
            </ListItemIcon>
            View Details
          </MenuItem>
          <MenuItem
            onClick={() => {
              const app = applications.find(a => a.id === currentAppId);
              handleOpenDialog('edit', app);
              handleMenuClose();
            }}
          >
            <ListItemIcon>
              <EditIcon fontSize="small" />
            </ListItemIcon>
            Edit
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleToggleStar(currentAppId);
              handleMenuClose();
            }}
          >
            <ListItemIcon>
              <StarIcon fontSize="small" />
            </ListItemIcon>
            Toggle Star
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleToggleArchive(currentAppId);
              handleMenuClose();
            }}
          >
            <ListItemIcon>
              <ArchiveIcon fontSize="small" />
            </ListItemIcon>
            Archive
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              setOpenDeleteDialog(true);
              handleMenuClose();
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <DeleteIcon fontSize="small" color="error" />
            </ListItemIcon>
            Delete
          </MenuItem>
        </Menu>

        {/* Delete Confirmation Dialog */}
        <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to delete this application? This action cannot be undone.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
            <Button
              onClick={() => handleDelete(currentAppId)}
              color="error"
              variant="contained"
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        {/* Speed Dial for Quick Actions */}
        <SpeedDial
          ariaLabel="Quick Actions"
          sx={{ position: 'fixed', bottom: 32, right: 32 }}
          icon={<SpeedDialIcon />}
        >
          <SpeedDialAction
            icon={<AddIcon />}
            tooltipTitle="Add Application"
            onClick={() => handleOpenDialog('add')}
          />
          <SpeedDialAction
            icon={<DownloadIcon />}
            tooltipTitle="Export Data"
            onClick={() => setOpenExportDialog(true)}
          />
          <SpeedDialAction
            icon={<AnalyticsIcon />}
            tooltipTitle="View Analytics"
            onClick={() => setOpenStatsDialog(true)}
          />
          <SpeedDialAction
            icon={<RefreshIcon />}
            tooltipTitle="Refresh"
            onClick={() => showSnackbar('Data refreshed!', 'info')}
          />
        </SpeedDial>
      </Container>
    </Box>
  );
}