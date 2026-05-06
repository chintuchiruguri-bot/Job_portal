import React, { useState, useEffect, useMemo } from 'react';
import {
  Box, Container, Grid, Paper, Typography, Card, CardContent, CardActions, Avatar, Chip,
  Button, IconButton, Stack, Tooltip, Badge, Alert, Menu, MenuItem, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Select, FormControl, InputLabel, InputAdornment,
  Divider, LinearProgress, List, ListItem, ListItemIcon, ListItemText, Checkbox,
  CircularProgress, ToggleButtonGroup, ToggleButton, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TablePagination, Tabs, Tab, Collapse, Breadcrumbs,
  Link, Switch, FormControlLabel, RadioGroup, Radio, Stepper, Step, StepLabel, Rating,
  Slider, Autocomplete, Snackbar, AlertTitle, ListItemAvatar, Fade, Zoom, Slide, Grow,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Search, FilterList, ViewList, ViewModule, ViewComfy, Sort, MoreVert, Delete, Restore,
  ContentCopy, Archive, Unarchive, CheckCircle, Cancel, Warning, Info, Add, Refresh, Close,
  Work, People, Event, Assessment, TrendingUp, TrendingDown, Timer, Speed, AttachMoney,
  CalendarToday, LocationOn, Business, Category, AccessTime, BarChart, PieChart, ShowChart,
  Download, Share, Visibility, Edit, Launch, BookmarkBorder, FiberManualRecord, Schedule,
  PersonAdd, ThumbUp, ThumbDown, StarRate, EmojiEvents, LocalOffer, Description, Assignment,
  GetApp, Timeline, FolderOpen, CloudDownload, Home, NavigateNext, FilterAlt, Clear,
  CompareArrows, Settings, Print, Email, Bookmark, ChatBubble, AttachFile, PersonOutline,
  GroupWork, TrendingFlat, MonetizationOn, Flag, Label, LocalAtm, AccountBalance, Insights,
  AutoGraph, DataUsage, StackedBarChart, BubbleChart, ScatterPlot, Equalizer, Analytics,
  TableChart, ViewAgenda, ViewCarousel, CalendarMonth, ViewWeek, ViewDay, CloudUpload,
  SaveAlt, ImportExport, Sync, MoreHoriz, Difference, CompareSharp, SwapVert, SwapHoriz,
  ArrowUpward, ArrowDownward, KeyboardArrowUp, KeyboardArrowDown, ExpandMore, ExpandLess,
  FilterListOff, SearchOff, SortByAlpha, Today, DateRange, AccessTimeFilled, HourglassEmpty,
  Update, History, Pending, DoneAll, ErrorOutline, InfoOutlined, ReportProblem, CheckCircleOutline,
} from '@mui/icons-material';

// ==================== ADVANCED ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const scaleUp = keyframes`
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.02); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#f8fafc',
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
    background: 'linear-gradient(135deg, rgba(117, 117, 117, 0.03) 0%, rgba(97, 97, 97, 0.03) 100%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '24px',
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #757575 0%, #616161 100%)',
  color: '#fff',
  marginBottom: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 20px 60px rgba(117, 117, 117, 0.3)',
  animation: `${fadeIn} 0.8s ease-out`,
  zIndex: 1,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -150,
    right: -150,
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -100,
    left: -100,
    width: 300,
    height: 300,
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  borderRadius: '20px',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  zIndex: 1,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 48px rgba(0, 0, 0, 0.12)',
  },
}));

const StatCard = styled(GlassCard)(({ theme, active, gradient }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  cursor: 'pointer',
  animation: `${fadeIn} 0.6s ease-out`,
  border: active ? '2px solid #757575' : '1px solid rgba(255, 255, 255, 0.3)',
  background: gradient || (active 
    ? 'linear-gradient(135deg, rgba(117, 117, 117, 0.05) 0%, rgba(97, 97, 97, 0.05) 100%)' 
    : 'rgba(255, 255, 255, 0.95)'),
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: active ? 'linear-gradient(90deg, #757575 0%, #616161 100%)' : 'transparent',
    borderRadius: '20px 20px 0 0',
    transition: 'all 0.3s ease',
  },
  '&:hover::before': {
    background: 'linear-gradient(90deg, #757575 0%, #616161 100%)',
  },
}));

const ClosedJobCard = styled(Card)(({ theme, status, selected, featured }) => ({
  borderRadius: '20px',
  marginBottom: theme.spacing(2),
  border: `2px solid ${
    selected ? '#757575' : 
    featured ? '#ff9800' :
    status === 'expired' ? alpha('#f44336', 0.3) :
    'rgba(0,0,0,0.08)'
  }`,
  backgroundColor: selected 
    ? alpha('#757575', 0.03) 
    : status === 'expired'
    ? alpha('#f44336', 0.02)
    : '#fff',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'visible',
  animation: `${scaleUp} 0.5s ease-out`,
  '&:hover': {
    borderColor: '#757575',
    boxShadow: '0 12px 40px rgba(117, 117, 117, 0.15)',
    transform: 'translateY(-4px)',
  },
}));

const SelectionBar = styled(Paper)(({ theme }) => ({
  position: 'sticky',
  top: 16,
  zIndex: 1000,
  padding: theme.spacing(2, 3),
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #757575 0%, #616161 100%)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxShadow: '0 8px 32px rgba(117, 117, 117, 0.3)',
  animation: `${slideInRight} 0.4s ease-out`,
  marginBottom: theme.spacing(3),
}));

const MetricBox = styled(Paper)(({ theme, color }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  backgroundColor: color ? alpha(color, 0.05) : theme.palette.background.paper,
  border: `1px solid ${color ? alpha(color, 0.2) : theme.palette.divider}`,
  '&:hover': {
    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    transform: 'translateY(-2px)',
  },
}));

const SearchBar = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: theme.palette.background.paper,
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: `0 4px 12px ${alpha('#757575', 0.15)}`,
    },
    '&.Mui-focused': {
      boxShadow: `0 4px 12px ${alpha('#757575', 0.25)}`,
    },
  },
}));

const StatusBadge = styled(Chip)(({ status, theme }) => {
  const colors = {
    filled: { bg: '#4caf50', color: '#fff', shadow: 'rgba(76, 175, 80, 0.3)' },
    expired: { bg: '#f44336', color: '#fff', shadow: 'rgba(244, 67, 54, 0.3)' },
    cancelled: { bg: '#9e9e9e', color: '#fff', shadow: 'rgba(158, 158, 158, 0.3)' },
    archived: { bg: '#757575', color: '#fff', shadow: 'rgba(117, 117, 117, 0.3)' },
  };

  const statusColor = colors[status] || colors.archived;

  return {
    backgroundColor: statusColor.bg,
    color: statusColor.color,
    fontWeight: 700,
    fontSize: '0.75rem',
    boxShadow: `0 4px 12px ${statusColor.shadow}`,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    '& .MuiChip-icon': {
      color: statusColor.color,
    },
  };
});

const FilterChipStyled = styled(Chip)(({ active, theme }) => ({
  borderRadius: '12px',
  fontWeight: 600,
  transition: 'all 0.2s ease',
  backgroundColor: active ? '#757575' : 'transparent',
  color: active ? '#fff' : theme.palette.text.primary,
  border: `1.5px solid ${active ? '#757575' : theme.palette.divider}`,
  '&:hover': {
    backgroundColor: active ? '#616161' : alpha('#757575', 0.1),
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 12px ${alpha('#757575', 0.3)}`,
  },
}));

const QuickActionButton = styled(Button)(({ theme }) => ({
  borderRadius: '12px',
  textTransform: 'none',
  fontWeight: 600,
  padding: theme.spacing(1, 2),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(117, 117, 117, 0.25)',
  },
}));

const FeaturedBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: -12,
  right: 16,
  zIndex: 10,
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const PerformanceIndicator = styled(Box)(({ score, theme }) => {
  let color = '#f44336';
  if (score >= 80) color = '#4caf50';
  else if (score >= 60) color = '#ff9800';
  
  return {
    width: 48,
    height: 48,
    borderRadius: '50%',
    backgroundColor: alpha(color, 0.1),
    border: `3px solid ${color}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: '0.875rem',
    color: color,
  };
});

// ==================== MAIN COMPONENT ====================
const ClosedJobs = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // grid, list, table, timeline
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [reopenDialog, setReopenDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [analyticsDialog, setAnalyticsDialog] = useState(false);
  const [compareDialog, setCompareDialog] = useState(false);
  const [exportDialog, setExportDialog] = useState(false);
  const [bulkActionAnchor, setBulkActionAnchor] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterDateRange, setFilterDateRange] = useState('all');
  const [tabValue, setTabValue] = useState(0); // 0: All, 1: Filled, 2: Expired, 3: Cancelled
  const [showFilters, setShowFilters] = useState(false);
  const [compareJobs, setCompareJobs] = useState([]);
  const [bookmarked, setBookmarked] = useState([]);

  // Statistics
  const [statistics, setStatistics] = useState({
    total: 0,
    filled: 0,
    expired: 0,
    cancelled: 0,
    totalHired: 0,
    avgTimeToFill: 0,
    successRate: 0,
    totalApplications: 0,
    totalInterviews: 0,
    avgCostPerHire: 0,
    totalRevenue: 0,
  });

  // Load Closed Jobs
  useEffect(() => {
    loadClosedJobs();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [jobs, searchQuery, sortBy, filterStatus, filterDepartment, filterDateRange, tabValue]);

  const loadClosedJobs = async () => {
    setLoading(true);

    setTimeout(() => {
      const mockJobs = [
        {
          id: 1,
          title: 'Senior Full Stack Developer',
          department: 'Engineering',
          location: 'San Francisco, CA',
          remote: true,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 120000, max: 150000 },
          experience: 'Senior',
          postedDate: new Date('2025-09-15'),
          closedDate: new Date('2025-10-28'),
          daysToFill: 43,
          applications: 187,
          interviews: 23,
          shortlisted: 12,
          offers: 3,
          hired: 1,
          rejected: 164,
          views: 856,
          company: 'TechCorp Inc.',
          logo: 'TC',
          hiredCandidate: 'John Smith',
          hiringSuccess: true,
          performanceScore: 92,
          costPerHire: 4200,
          revenue: 180000,
          tags: ['React', 'Node.js', 'AWS'],
          priority: 'high',
          featured: true,
          notes: 'Excellent hire, strong technical skills',
        },
        {
          id: 2,
          title: 'Product Manager',
          department: 'Product',
          location: 'Remote',
          remote: true,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 130000, max: 160000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-08-20'),
          closedDate: new Date('2025-10-15'),
          daysToFill: 56,
          applications: 234,
          interviews: 18,
          shortlisted: 10,
          offers: 2,
          hired: 1,
          rejected: 216,
          views: 1123,
          company: 'InnovateCo',
          logo: 'IC',
          hiredCandidate: 'Sarah Johnson',
          hiringSuccess: true,
          performanceScore: 88,
          costPerHire: 5100,
          revenue: 210000,
          tags: ['Product Strategy', 'Agile', 'Analytics'],
          priority: 'high',
          featured: false,
          notes: 'Strong product vision and execution',
        },
        {
          id: 3,
          title: 'UX/UI Designer',
          department: 'Design',
          location: 'New York, NY',
          remote: false,
          type: 'Full-time',
          status: 'expired',
          closedReason: 'Deadline Expired',
          salary: { min: 90000, max: 120000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-07-10'),
          closedDate: new Date('2025-09-10'),
          daysToFill: 62,
          applications: 98,
          interviews: 8,
          shortlisted: 4,
          offers: 0,
          hired: 0,
          rejected: 90,
          views: 567,
          company: 'DesignHub',
          logo: 'DH',
          hiredCandidate: null,
          hiringSuccess: false,
          performanceScore: 45,
          costPerHire: 0,
          revenue: 0,
          tags: ['Figma', 'UI/UX', 'Prototyping'],
          priority: 'medium',
          featured: false,
          notes: 'Position expired, will repost with adjusted requirements',
        },
        {
          id: 4,
          title: 'Data Scientist',
          department: 'Analytics',
          location: 'Austin, TX',
          remote: true,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 110000, max: 140000 },
          experience: 'Senior',
          postedDate: new Date('2025-08-05'),
          closedDate: new Date('2025-09-25'),
          daysToFill: 51,
          applications: 156,
          interviews: 15,
          shortlisted: 8,
          offers: 2,
          hired: 1,
          rejected: 141,
          views: 723,
          company: 'DataTech',
          logo: 'DT',
          hiredCandidate: 'Michael Chen',
          hiringSuccess: true,
          performanceScore: 95,
          costPerHire: 3800,
          revenue: 195000,
          tags: ['Python', 'ML', 'TensorFlow'],
          priority: 'high',
          featured: true,
          notes: 'Exceptional candidate with PhD in ML',
        },
        {
          id: 5,
          title: 'DevOps Engineer',
          department: 'Engineering',
          location: 'Seattle, WA',
          remote: true,
          type: 'Contract',
          status: 'cancelled',
          closedReason: 'Budget Constraints',
          salary: { min: 100000, max: 130000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-09-01'),
          closedDate: new Date('2025-09-20'),
          daysToFill: 19,
          applications: 67,
          interviews: 5,
          shortlisted: 3,
          offers: 0,
          hired: 0,
          rejected: 62,
          views: 345,
          company: 'CloudSys',
          logo: 'CS',
          hiredCandidate: null,
          hiringSuccess: false,
          performanceScore: 0,
          costPerHire: 0,
          revenue: 0,
          tags: ['Docker', 'Kubernetes', 'AWS'],
          priority: 'low',
          featured: false,
          notes: 'Cancelled due to budget cuts',
        },
        {
          id: 6,
          title: 'Marketing Manager',
          department: 'Marketing',
          location: 'Los Angeles, CA',
          remote: false,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 95000, max: 125000 },
          experience: 'Senior',
          postedDate: new Date('2025-07-20'),
          closedDate: new Date('2025-09-15'),
          daysToFill: 57,
          applications: 145,
          interviews: 12,
          shortlisted: 6,
          offers: 2,
          hired: 1,
          rejected: 133,
          views: 612,
          company: 'BrandCo',
          logo: 'BC',
          hiredCandidate: 'Emily Davis',
          hiringSuccess: true,
          performanceScore: 85,
          costPerHire: 4500,
          revenue: 165000,
          tags: ['Digital Marketing', 'SEO', 'Content'],
          priority: 'medium',
          featured: false,
          notes: 'Great cultural fit with proven track record',
        },
        {
          id: 7,
          title: 'Sales Executive',
          department: 'Sales',
          location: 'Chicago, IL',
          remote: false,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 80000, max: 120000 },
          experience: 'Entry-level',
          postedDate: new Date('2025-08-10'),
          closedDate: new Date('2025-09-30'),
          daysToFill: 51,
          applications: 278,
          interviews: 25,
          shortlisted: 15,
          offers: 3,
          hired: 1,
          rejected: 253,
          views: 923,
          company: 'SalesPro',
          logo: 'SP',
          hiredCandidate: 'David Wilson',
          hiringSuccess: true,
          performanceScore: 78,
          costPerHire: 3200,
          revenue: 145000,
          tags: ['B2B Sales', 'CRM', 'Negotiation'],
          priority: 'medium',
          featured: false,
          notes: 'High energy, excellent communication skills',
        },
        {
          id: 8,
          title: 'Backend Developer',
          department: 'Engineering',
          location: 'Boston, MA',
          remote: true,
          type: 'Full-time',
          status: 'expired',
          closedReason: 'Insufficient Qualified Candidates',
          salary: { min: 105000, max: 135000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-06-15'),
          closedDate: new Date('2025-08-15'),
          daysToFill: 61,
          applications: 123,
          interviews: 10,
          shortlisted: 5,
          offers: 1,
          hired: 0,
          rejected: 113,
          views: 534,
          company: 'BackendTech',
          logo: 'BT',
          hiredCandidate: null,
          hiringSuccess: false,
          performanceScore: 52,
          costPerHire: 0,
          revenue: 0,
          tags: ['Java', 'Spring Boot', 'PostgreSQL'],
          priority: 'medium',
          featured: false,
          notes: 'Will revise requirements and repost',
        },
        {
          id: 9,
          title: 'HR Manager',
          department: 'Human Resources',
          location: 'Miami, FL',
          remote: false,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 85000, max: 110000 },
          experience: 'Senior',
          postedDate: new Date('2025-07-01'),
          closedDate: new Date('2025-08-25'),
          daysToFill: 55,
          applications: 112,
          interviews: 14,
          shortlisted: 7,
          offers: 2,
          hired: 1,
          rejected: 98,
          views: 489,
          company: 'PeopleCo',
          logo: 'PC',
          hiredCandidate: 'Lisa Anderson',
          hiringSuccess: true,
          performanceScore: 90,
          costPerHire: 3900,
          revenue: 155000,
          tags: ['Recruitment', 'Employee Relations', 'HRIS'],
          priority: 'high',
          featured: false,
          notes: 'Excellent people management skills',
        },
        {
          id: 10,
          title: 'Mobile App Developer',
          department: 'Engineering',
          location: 'Remote',
          remote: true,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 115000, max: 145000 },
          experience: 'Senior',
          postedDate: new Date('2025-08-15'),
          closedDate: new Date('2025-10-20'),
          daysToFill: 66,
          applications: 198,
          interviews: 20,
          shortlisted: 11,
          offers: 2,
          hired: 1,
          rejected: 177,
          views: 867,
          company: 'MobileTech',
          logo: 'MT',
          hiredCandidate: 'James Taylor',
          hiringSuccess: true,
          performanceScore: 87,
          costPerHire: 4800,
          revenue: 190000,
          tags: ['React Native', 'iOS', 'Android'],
          priority: 'high',
          featured: false,
          notes: 'Strong portfolio with published apps',
        },
        {
          id: 11,
          title: 'QA Engineer',
          department: 'Engineering',
          location: 'Denver, CO',
          remote: true,
          type: 'Full-time',
          status: 'cancelled',
          closedReason: 'Position No Longer Needed',
          salary: { min: 85000, max: 110000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-09-05'),
          closedDate: new Date('2025-09-25'),
          daysToFill: 20,
          applications: 89,
          interviews: 6,
          shortlisted: 3,
          offers: 0,
          hired: 0,
          rejected: 83,
          views: 412,
          company: 'QualityFirst',
          logo: 'QF',
          hiredCandidate: null,
          hiringSuccess: false,
          performanceScore: 0,
          costPerHire: 0,
          revenue: 0,
          tags: ['Automation', 'Selenium', 'Testing'],
          priority: 'low',
          featured: false,
          notes: 'Role eliminated in restructuring',
        },
        {
          id: 12,
          title: 'Business Analyst',
          department: 'Business',
          location: 'Atlanta, GA',
          remote: false,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 90000, max: 115000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-07-25'),
          closedDate: new Date('2025-09-18'),
          daysToFill: 55,
          applications: 134,
          interviews: 16,
          shortlisted: 9,
          offers: 2,
          hired: 1,
          rejected: 118,
          views: 598,
          company: 'BizTech',
          logo: 'BZ',
          hiredCandidate: 'Robert Brown',
          hiringSuccess: true,
          performanceScore: 83,
          costPerHire: 4100,
          revenue: 160000,
          tags: ['SQL', 'Tableau', 'Business Intelligence'],
          priority: 'medium',
          featured: false,
          notes: 'Strong analytical skills and domain knowledge',
        },
        {
          id: 13,
          title: 'Content Writer',
          department: 'Marketing',
          location: 'Remote',
          remote: true,
          type: 'Part-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 45000, max: 60000 },
          experience: 'Entry-level',
          postedDate: new Date('2025-08-28'),
          closedDate: new Date('2025-10-05'),
          daysToFill: 38,
          applications: 312,
          interviews: 28,
          shortlisted: 16,
          offers: 3,
          hired: 1,
          rejected: 284,
          views: 1245,
          company: 'ContentPro',
          logo: 'CP',
          hiredCandidate: 'Amanda White',
          hiringSuccess: true,
          performanceScore: 91,
          costPerHire: 1800,
          revenue: 75000,
          tags: ['SEO Writing', 'Copywriting', 'Blogging'],
          priority: 'medium',
          featured: false,
          notes: 'Excellent writing samples and quick learner',
        },
        {
          id: 14,
          title: 'Financial Analyst',
          department: 'Finance',
          location: 'New York, NY',
          remote: false,
          type: 'Full-time',
          status: 'filled',
          closedReason: 'Position Filled',
          salary: { min: 95000, max: 125000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-07-15'),
          closedDate: new Date('2025-09-08'),
          daysToFill: 55,
          applications: 167,
          interviews: 19,
          shortlisted: 10,
          offers: 2,
          hired: 1,
          rejected: 148,
          views: 734,
          company: 'FinanceCorp',
          logo: 'FC',
          hiredCandidate: 'Christopher Lee',
          hiringSuccess: true,
          performanceScore: 89,
          costPerHire: 4400,
          revenue: 175000,
          tags: ['Excel', 'Financial Modeling', 'Forecasting'],
          priority: 'high',
          featured: false,
          notes: 'CFA candidate with strong quantitative skills',
        },
        {
          id: 15,
          title: 'Graphic Designer',
          department: 'Design',
          location: 'Portland, OR',
          remote: true,
          type: 'Full-time',
          status: 'expired',
          closedReason: 'Deadline Expired',
          salary: { min: 70000, max: 90000 },
          experience: 'Mid-level',
          postedDate: new Date('2025-06-20'),
          closedDate: new Date('2025-08-20'),
          daysToFill: 61,
          applications: 145,
          interviews: 11,
          shortlisted: 5,
          offers: 1,
          hired: 0,
          rejected: 134,
          views: 623,
          company: 'CreativeStudio',
          logo: 'CS',
          hiredCandidate: null,
          hiringSuccess: false,
          performanceScore: 58,
          costPerHire: 0,
          revenue: 0,
          tags: ['Adobe CC', 'Branding', 'Print Design'],
          priority: 'low',
          featured: false,
          notes: 'Candidate accepted counteroffer from current employer',
        },
      ];

      setJobs(mockJobs);
      calculateStatistics(mockJobs);
      setLoading(false);
    }, 1200);
  };

  const calculateStatistics = (jobList) => {
    const stats = {
      total: jobList.length,
      filled: jobList.filter((j) => j.status === 'filled').length,
      expired: jobList.filter((j) => j.status === 'expired').length,
      cancelled: jobList.filter((j) => j.status === 'cancelled').length,
      totalHired: jobList.reduce((sum, j) => sum + j.hired, 0),
      avgTimeToFill: 0,
      successRate: 0,
      totalApplications: jobList.reduce((sum, j) => sum + j.applications, 0),
      totalInterviews: jobList.reduce((sum, j) => sum + j.interviews, 0),
      avgCostPerHire: 0,
      totalRevenue: jobList.reduce((sum, j) => sum + j.revenue, 0),
    };

    const filledJobs = jobList.filter((j) => j.status === 'filled');
    if (filledJobs.length > 0) {
      stats.avgTimeToFill = Math.round(
        filledJobs.reduce((sum, j) => sum + j.daysToFill, 0) / filledJobs.length
      );
      stats.successRate = Math.round((stats.filled / stats.total) * 100);
      stats.avgCostPerHire = Math.round(
        filledJobs.reduce((sum, j) => sum + j.costPerHire, 0) / filledJobs.length
      );
    }

    setStatistics(stats);
  };

  const applyFilters = () => {
    let filtered = [...jobs];
    const now = new Date();

    // Tab Filter
    switch (tabValue) {
      case 1: // Filled
        filtered = filtered.filter(j => j.status === 'filled');
        break;
      case 2: // Expired
        filtered = filtered.filter(j => j.status === 'expired');
        break;
      case 3: // Cancelled
        filtered = filtered.filter(j => j.status === 'cancelled');
        break;
      default: // All
        break;
    }

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.department.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.closedReason.toLowerCase().includes(query) ||
          job.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((job) => job.status === filterStatus);
    }

    // Department filter
    if (filterDepartment !== 'all') {
      filtered = filtered.filter((job) => job.department === filterDepartment);
    }

    // Date range filter
    if (filterDateRange !== 'all') {
      const today = new Date();
      const ranges = {
        'last7days': new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
        'last30days': new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000),
        'last90days': new Date(today.getTime() - 90 * 24 * 60 * 60 * 1000),
        'last6months': new Date(today.getTime() - 180 * 24 * 60 * 60 * 1000),
      };
      
      if (ranges[filterDateRange]) {
        filtered = filtered.filter((job) => job.closedDate >= ranges[filterDateRange]);
      }
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.closedDate - a.closedDate);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.closedDate - b.closedDate);
        break;
      case 'applications':
        filtered.sort((a, b) => b.applications - a.applications);
        break;
      case 'performance':
        filtered.sort((a, b) => b.performanceScore - a.performanceScore);
        break;
      case 'timeToFill':
        filtered.sort((a, b) => a.daysToFill - b.daysToFill);
        break;
      case 'costPerHire':
        filtered.sort((a, b) => a.costPerHire - b.costPerHire);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    setFilteredJobs(filtered);
    setPage(0);
  };

  const handleSelectJob = (jobId) => {
    setSelectedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const handleSelectAll = () => {
    if (selectedJobs.length === filteredJobs.length) {
      setSelectedJobs([]);
    } else {
      setSelectedJobs(filteredJobs.map((job) => job.id));
    }
  };

  const handleMenuOpen = (event, job) => {
    setAnchorEl(event.currentTarget);
    setSelectedJob(job);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleReopen = () => {
    setReopenDialog(true);
    handleMenuClose();
  };

  const confirmReopen = () => {
    setJobs((prev) => prev.filter((job) => job.id !== selectedJob.id));
    setReopenDialog(false);
    setSnackbar({
      open: true,
      message: `"${selectedJob.title}" reopened and moved to Active Jobs`,
      severity: 'success',
    });
  };

  const handleDelete = () => {
    setDeleteDialog(true);
    handleMenuClose();
  };

  const confirmDelete = () => {
    setJobs((prev) => prev.filter((job) => job.id !== selectedJob.id));
    setDeleteDialog(false);
    setSnackbar({
      open: true,
      message: 'Job permanently deleted',
      severity: 'success',
    });
  };

  const handleDuplicate = () => {
    const newJob = {
      ...selectedJob,
      id: Date.now(),
      title: `${selectedJob.title} (Copy)`,
      status: 'draft',
      postedDate: new Date(),
    };
    handleMenuClose();
    setSnackbar({
      open: true,
      message: 'Job duplicated and saved to Drafts',
      severity: 'success',
    });
  };

  const handleViewAnalytics = () => {
    setAnalyticsDialog(true);
    handleMenuClose();
  };

  const handleCompare = () => {
    if (compareJobs.length >= 3) {
      setSnackbar({
        open: true,
        message: 'Maximum 3 jobs can be compared at once',
        severity: 'warning',
      });
      return;
    }
    setCompareJobs([...compareJobs, selectedJob]);
    handleMenuClose();
    setSnackbar({
      open: true,
      message: `Added to comparison (${compareJobs.length + 1}/3)`,
      severity: 'success',
    });
  };

  const handleToggleBookmark = (jobId) => {
    setBookmarked(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const handleBulkAction = (action) => {
    switch (action) {
      case 'delete':
        setJobs((prev) => prev.filter((job) => !selectedJobs.includes(job.id)));
        setSnackbar({
          open: true,
          message: `${selectedJobs.length} jobs permanently deleted`,
          severity: 'success',
        });
        break;
      case 'reopen':
        setJobs((prev) => prev.filter((job) => !selectedJobs.includes(job.id)));
        setSnackbar({
          open: true,
          message: `${selectedJobs.length} jobs reopened`,
          severity: 'success',
        });
        break;
      case 'export':
        setExportDialog(true);
        break;
      case 'archive':
        setSnackbar({
          open: true,
          message: `${selectedJobs.length} jobs archived`,
          severity: 'success',
        });
        break;
      default:
        break;
    }
    if (action !== 'export') {
      setSelectedJobs([]);
    }
    setBulkActionAnchor(null);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'filled':
        return CheckCircle;
      case 'expired':
        return Cancel;
      case 'cancelled':
        return Warning;
      default:
        return Archive;
    }
  };

  const getSuccessRate = (job) => {
    if (job.applications === 0) return 0;
    return Math.round((job.hired / job.applications) * 100);
  };

  const getConversionRate = (job) => {
    if (job.applications === 0) return 0;
    return Math.round((job.interviews / job.applications) * 100);
  };

  const getDepartments = useMemo(() => {
    return [...new Set(jobs.map(j => j.department))].sort();
  }, [jobs]);

  // Pagination
  const paginatedJobs = filteredJobs.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: '#f8fafc' }}>
        <Stack spacing={3} alignItems="center">
          <CircularProgress size={60} thickness={4} sx={{ color: '#757575' }} />
          <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            Loading Closed Jobs...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ pt: 4 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
          <Link href="/dashboard" underline="hover" sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
            <Home sx={{ mr: 0.5, fontSize: 20 }} />
            Dashboard
          </Link>
          <Link href="/jobs" underline="hover" color="text.secondary" sx={{ '&:hover': { color: 'primary.main' } }}>
            Jobs
          </Link>
          <Typography color="primary.main" sx={{ fontWeight: 700 }}>
            Closed Jobs
          </Typography>
        </Breadcrumbs>

        {/* Header */}
        <HeaderCard elevation={0}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '16px',
                    bgcolor: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Archive sx={{ fontSize: 32 }} />
                </Box>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                    Closed Jobs
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.95 }}>
                    Review and analyze your completed job postings
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ gap: 1 }}>
                <Chip
                  label={`${statistics.total} Total`}
                  icon={<Archive />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                />
                <Chip
                  label={`${statistics.filled} Filled`}
                  icon={<CheckCircle />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                />
                <Chip
                  label={`${statistics.successRate}% Success`}
                  icon={<TrendingUp />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={1.5}>
                <QuickActionButton
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<Download />}
                  sx={{
                    bgcolor: '#fff',
                    color: '#757575',
                    fontWeight: 700,
                    py: 1.5,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' },
                  }}
                  onClick={() => setExportDialog(true)}
                >
                  Export Report
                </QuickActionButton>
                <Grid container spacing={1.5}>
                  <Grid item xs={6}>
                    <QuickActionButton
                      fullWidth
                      variant="outlined"
                      size="medium"
                      startIcon={<Refresh />}
                      onClick={loadClosedJobs}
                      sx={{
                        borderColor: 'rgba(255,255,255,0.5)',
                        color: '#fff',
                        '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' },
                      }}
                    >
                      Refresh
                    </QuickActionButton>
                  </Grid>
                  <Grid item xs={6}>
                    <QuickActionButton
                      fullWidth
                      variant="outlined"
                      size="medium"
                      startIcon={<CompareArrows />}
                      onClick={() => setCompareDialog(true)}
                      disabled={compareJobs.length === 0}
                      sx={{
                        borderColor: 'rgba(255,255,255,0.5)',
                        color: '#fff',
                        '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' },
                      }}
                    >
                      Compare ({compareJobs.length})
                    </QuickActionButton>
                  </Grid>
                </Grid>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Statistics */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {[
            { label: 'Total Closed', value: statistics.total, icon: <Archive />, color: '#757575', onClick: () => setTabValue(0) },
            { label: 'Filled', value: statistics.filled, icon: <CheckCircle />, color: '#4caf50', onClick: () => setTabValue(1) },
            { label: 'Expired', value: statistics.expired, icon: <Cancel />, color: '#f44336', onClick: () => setTabValue(2) },
            { label: 'Cancelled', value: statistics.cancelled, icon: <Warning />, color: '#9e9e9e', onClick: () => setTabValue(3) },
            { label: 'Total Hired', value: statistics.totalHired, icon: <PersonAdd />, color: '#2196f3' },
            { label: 'Avg. Time to Fill', value: `${statistics.avgTimeToFill}d`, icon: <Timer />, color: '#ff9800' },
            { label: 'Success Rate', value: `${statistics.successRate}%`, icon: <TrendingUp />, color: '#9c27b0' },
            { label: 'Avg. Cost/Hire', value: formatCurrency(statistics.avgCostPerHire), icon: <AttachMoney />, color: '#00bcd4' },
          ].map((stat, index) => (
            <Grid item xs={6} sm={4} md={3} lg={1.5} key={index}>
              <StatCard onClick={stat.onClick} active={stat.onClick && tabValue === index} sx={{ cursor: stat.onClick ? 'pointer' : 'default' }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    bgcolor: alpha(stat.color, 0.1),
                    color: stat.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    mb: 1.5,
                  }}
                >
                  {stat.icon}
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: stat.color, mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {stat.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Info Alert */}
        <Alert severity="info" sx={{ mb: 3, borderRadius: '12px' }} icon={<Info />}>
          <Typography variant="body2">
            Closed jobs are archived for historical reference. You can reopen, compare, or use them as templates for new postings.
          </Typography>
        </Alert>

        {/* Tabs */}
        <GlassCard sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0',
                background: 'linear-gradient(90deg, #757575 0%, #616161 100%)',
              },
            }}
          >
            <Tab
              label={`All (${statistics.total})`}
              icon={<Archive />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#757575' },
              }}
            />
            <Tab
              label={`Filled (${statistics.filled})`}
              icon={<CheckCircle />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#757575' },
              }}
            />
            <Tab
              label={`Expired (${statistics.expired})`}
              icon={<Cancel />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#757575' },
              }}
            />
            <Tab
              label={`Cancelled (${statistics.cancelled})`}
              icon={<Warning />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#757575' },
              }}
            />
          </Tabs>
        </GlassCard>

        {/* Selection Bar */}
        {selectedJobs.length > 0 && (
          <SelectionBar elevation={3}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Checkbox
                checked={selectedJobs.length === filteredJobs.length}
                indeterminate={selectedJobs.length > 0 && selectedJobs.length < filteredJobs.length}
                onChange={handleSelectAll}
                sx={{ color: '#fff', '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: '#fff' } }}
              />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {selectedJobs.length} selected
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                size="small"
                startIcon={<Download />}
                onClick={(e) => setBulkActionAnchor(e.currentTarget)}
                sx={{ bgcolor: '#fff', color: '#757575', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
              >
                Bulk Actions
              </Button>
              <IconButton size="small" onClick={() => setSelectedJobs([])} sx={{ color: '#fff' }}>
                <Close />
              </IconButton>
            </Stack>
          </SelectionBar>
        )}

        {/* Filters & Search */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <SearchBar
                fullWidth
                placeholder="Search closed jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={filterDepartment}
                  label="Department"
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  sx={{ borderRadius: '12px' }}
                >
                  <MenuItem value="all">All Departments</MenuItem>
                  {getDepartments.map(dept => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={filterDateRange}
                  label="Date Range"
                  onChange={(e) => setFilterDateRange(e.target.value)}
                  sx={{ borderRadius: '12px' }}
                >
                  <MenuItem value="all">All Time</MenuItem>
                  <MenuItem value="last7days">Last 7 Days</MenuItem>
                  <MenuItem value="last30days">Last 30 Days</MenuItem>
                  <MenuItem value="last90days">Last 90 Days</MenuItem>
                  <MenuItem value="last6months">Last 6 Months</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ borderRadius: '12px' }}
                >
                  <MenuItem value="recent">Recently Closed</MenuItem>
                  <MenuItem value="oldest">Oldest First</MenuItem>
                  <MenuItem value="applications">Most Applications</MenuItem>
                  <MenuItem value="performance">Performance Score</MenuItem>
                  <MenuItem value="timeToFill">Time to Fill</MenuItem>
                  <MenuItem value="costPerHire">Cost per Hire</MenuItem>
                  <MenuItem value="title">Title (A-Z)</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={2}>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, newMode) => newMode && setViewMode(newMode)}
                fullWidth
              >
                <ToggleButton value="grid">
                  <Tooltip title="Grid View">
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
            </Grid>
          </Grid>
        </GlassCard>

        {/* Results Count */}
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Showing {paginatedJobs.length} of {filteredJobs.length} closed jobs
          </Typography>
          {bookmarked.length > 0 && (
            <Chip
              label={`${bookmarked.length} bookmarked`}
              icon={<Bookmark />}
              size="small"
              color="warning"
              variant="outlined"
            />
          )}
        </Box>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <Grid container spacing={3}>
            {paginatedJobs.map((job) => {
              const StatusIcon = getStatusIcon(job.status);
              return (
                <Grid item xs={12} sm={6} md={4} lg={3} key={job.id}>
                  <Zoom in timeout={300}>
                    <ClosedJobCard 
                      status={job.status} 
                      selected={selectedJobs.includes(job.id)}
                      featured={job.featured}
                      elevation={0}
                    >
                      {job.featured && (
                        <FeaturedBadge>
                          <Chip
                            label="TOP PERFORMER"
                            size="small"
                            sx={{
                              bgcolor: '#ff9800',
                              color: '#fff',
                              fontWeight: 700,
                              boxShadow: '0 4px 12px rgba(255, 152, 0, 0.4)',
                            }}
                            icon={<EmojiEvents sx={{ color: '#fff !important' }} />}
                          />
                        </FeaturedBadge>
                      )}

                      <CardContent sx={{ pb: 1 }}>
                        {/* Header */}
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                          <Checkbox
                            checked={selectedJobs.includes(job.id)}
                            onChange={() => handleSelectJob(job.id)}
                            size="small"
                            sx={{ '&.Mui-checked': { color: '#757575' } }}
                          />
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <IconButton
                              size="small"
                              onClick={() => handleToggleBookmark(job.id)}
                              sx={{ color: bookmarked.includes(job.id) ? '#ff9800' : 'text.secondary' }}
                            >
                              {bookmarked.includes(job.id) ? <Bookmark /> : <BookmarkBorder />}
                            </IconButton>
                            <Tooltip title={job.status}>
                              <StatusIcon
                                sx={{
                                  fontSize: 20,
                                  color:
                                    job.status === 'filled'
                                      ? '#4caf50'
                                      : job.status === 'expired'
                                      ? '#f44336'
                                      : '#9e9e9e',
                                }}
                              />
                            </Tooltip>
                            <IconButton size="small" onClick={(e) => handleMenuOpen(e, job)}>
                              <MoreVert />
                            </IconButton>
                          </Stack>
                        </Stack>

                        {/* Company Logo */}
                        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
                          <Avatar
                            sx={{
                              width: 64,
                              height: 64,
                              bgcolor: alpha('#757575', 0.1),
                              color: '#757575',
                              fontSize: '1.5rem',
                              fontWeight: 800,
                            }}
                          >
                            {job.logo}
                          </Avatar>
                        </Box>

                        {/* Job Title */}
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            mb: 1,
                            textAlign: 'center',
                            minHeight: 50,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {job.title}
                        </Typography>

                        {/* Company & Department */}
                        <Stack spacing={0.5} sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                            {job.company}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center' }}>
                            {job.department}
                          </Typography>
                        </Stack>

                        {/* Status Badge */}
                        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                          <StatusBadge
                            label={job.closedReason}
                            status={job.status}
                            icon={<FiberManualRecord sx={{ fontSize: 12 }} />}
                          />
                        </Box>

                        {/* Tags */}
                        <Stack direction="row" spacing={0.5} flexWrap="wrap" justifyContent="center" sx={{ mb: 2, gap: 0.5 }}>
                          {job.tags.slice(0, 3).map((tag, idx) => (
                            <Chip key={idx} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                          ))}
                        </Stack>

                        <Divider sx={{ my: 2 }} />

                        {/* Details */}
                        <Stack spacing={1.5} sx={{ mb: 2 }}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              Closed {formatDate(job.closedDate)}
                            </Typography>
                          </Stack>

                          <Stack direction="row" spacing={1} alignItems="center">
                            <Timer sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              {job.daysToFill} days to fill
                            </Typography>
                          </Stack>

                          {job.hiredCandidate && (
                            <Stack direction="row" spacing={1} alignItems="center">
                              <PersonAdd sx={{ fontSize: 16, color: '#4caf50' }} />
                              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                {job.hiredCandidate}
                              </Typography>
                            </Stack>
                          )}
                        </Stack>

                        {/* Metrics */}
                        <Grid container spacing={1} sx={{ mb: 2 }}>
                          <Grid item xs={4}>
                            <MetricBox color="#2196f3">
                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#2196f3', fontSize: '1rem' }}>
                                {job.applications}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                                Apps
                              </Typography>
                            </MetricBox>
                          </Grid>
                          <Grid item xs={4}>
                            <MetricBox color="#4caf50">
                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#4caf50', fontSize: '1rem' }}>
                                {job.interviews}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                                Ints
                              </Typography>
                            </MetricBox>
                          </Grid>
                          <Grid item xs={4}>
                            <MetricBox color="#ff9800">
                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#ff9800', fontSize: '1rem' }}>
                                {job.offers}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
                                Offers
                              </Typography>
                            </MetricBox>
                          </Grid>
                        </Grid>

                        {/* Performance Score */}
                        {job.performanceScore > 0 && (
                          <Box>
                            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                Performance
                              </Typography>
                              <PerformanceIndicator score={job.performanceScore}>
                                {job.performanceScore}
                              </PerformanceIndicator>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={job.performanceScore}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                                bgcolor: alpha('#000', 0.05),
                                '& .MuiLinearProgress-bar': {
                                  bgcolor: job.performanceScore >= 80 ? '#4caf50' : job.performanceScore >= 60 ? '#ff9800' : '#f44336',
                                },
                              }}
                            />
                          </Box>
                        )}
                      </CardContent>

                      <CardActions sx={{ px: 2, pb: 2 }}>
                        <Stack spacing={1} sx={{ width: '100%' }}>
                          <QuickActionButton
                            fullWidth
                            variant="outlined"
                            size="small"
                            startIcon={<Assessment />}
                            onClick={() => {
                              setSelectedJob(job);
                              handleViewAnalytics();
                            }}
                          >
                            Analytics
                          </QuickActionButton>
                          {job.status !== 'cancelled' && (
                            <QuickActionButton
                              fullWidth
                              variant="contained"
                              size="small"
                              startIcon={<Restore />}
                              onClick={() => {
                                setSelectedJob(job);
                                handleReopen();
                              }}
                              sx={{
                                background: 'linear-gradient(135deg, #757575 0%, #616161 100%)',
                                color: '#fff',
                              }}
                            >
                              Reopen Job
                            </QuickActionButton>
                          )}
                        </Stack>
                      </CardActions>
                    </ClosedJobCard>
                  </Zoom>
                </Grid>
              );
            })}
          </Grid>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <Stack spacing={2}>
            {paginatedJobs.map((job) => {
              const StatusIcon = getStatusIcon(job.status);
              return (
                <Fade in key={job.id} timeout={300}>
                  <GlassCard
                    sx={{
                      p: 3,
                      border: selectedJobs.includes(job.id) ? '2px solid #757575' : '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                  >
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs="auto">
                        <Checkbox
                          checked={selectedJobs.includes(job.id)}
                          onChange={() => handleSelectJob(job.id)}
                          sx={{ '&.Mui-checked': { color: '#757575' } }}
                        />
                      </Grid>

                      <Grid item xs="auto">
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha('#757575', 0.1),
                            color: '#757575',
                            fontWeight: 800,
                            fontSize: '1.25rem',
                          }}
                        >
                          {job.logo}
                        </Avatar>
                      </Grid>

                      <Grid item xs>
                        <Stack spacing={1}>
                          <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap">
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {job.title}
                            </Typography>
                            <StatusBadge label={job.closedReason} status={job.status} size="small" />
                            <StatusIcon
                              sx={{
                                fontSize: 20,
                                color: job.status === 'filled' ? '#4caf50' : job.status === 'expired' ? '#f44336' : '#9e9e9e',
                              }}
                            />
                            {job.featured && (
                              <Chip
                                label="TOP"
                                size="small"
                                icon={<EmojiEvents />}
                                sx={{ bgcolor: alpha('#ff9800', 0.1), color: '#ff9800', fontWeight: 700 }}
                              />
                            )}
                            {bookmarked.includes(job.id) && (
                              <Bookmark sx={{ fontSize: 18, color: '#ff9800' }} />
                            )}
                          </Stack>

                          <Stack direction="row" spacing={3} flexWrap="wrap">
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Business sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {job.company}
                              </Typography>
                            </Stack>

                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Category sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {job.department}
                              </Typography>
                            </Stack>

                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                Closed {formatDate(job.closedDate)}
                              </Typography>
                            </Stack>

                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Timer sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {job.daysToFill} days
                              </Typography>
                            </Stack>

                            {job.hiredCandidate && (
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <PersonAdd sx={{ fontSize: 16, color: '#4caf50' }} />
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {job.hiredCandidate}
                                </Typography>
                              </Stack>
                            )}
                          </Stack>

                          <Stack direction="row" spacing={4}>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <People sx={{ fontSize: 16, color: '#2196f3' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.applications} applications
                              </Typography>
                            </Stack>

                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Event sx={{ fontSize: 16, color: '#4caf50' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.interviews} interviews
                              </Typography>
                            </Stack>

                            {job.performanceScore > 0 && (
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <StarRate sx={{ fontSize: 16, color: '#ff9800' }} />
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {job.performanceScore}% performance
                                </Typography>
                              </Stack>
                            )}

                            {job.costPerHire > 0 && (
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <AttachMoney sx={{ fontSize: 16, color: '#00bcd4' }} />
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {formatCurrency(job.costPerHire)} cost/hire
                                </Typography>
                              </Stack>
                            )}
                          </Stack>

                          <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ gap: 0.5 }}>
                            {job.tags.map((tag, idx) => (
                              <Chip key={idx} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                            ))}
                          </Stack>
                        </Stack>
                      </Grid>

                      <Grid item xs="auto">
                        <Stack direction="row" spacing={1}>
                          <Tooltip title="Add to Compare">
                            <IconButton
                              size="small"
                              onClick={() => {
                                setSelectedJob(job);
                                handleCompare();
                              }}
                              disabled={compareJobs.length >= 3 && !compareJobs.find(j => j.id === job.id)}
                            >
                              <CompareArrows fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Bookmark">
                            <IconButton
                              size="small"
                              onClick={() => handleToggleBookmark(job.id)}
                              sx={{ color: bookmarked.includes(job.id) ? '#ff9800' : 'inherit' }}
                            >
                              {bookmarked.includes(job.id) ? <Bookmark fontSize="small" /> : <BookmarkBorder fontSize="small" />}
                            </IconButton>
                          </Tooltip>
                          <QuickActionButton
                            variant="outlined"
                            size="small"
                            startIcon={<Assessment />}
                            onClick={() => {
                              setSelectedJob(job);
                              handleViewAnalytics();
                            }}
                          >
                            Analytics
                          </QuickActionButton>
                          {job.status !== 'cancelled' && (
                            <QuickActionButton
                              variant="contained"
                              size="small"
                              startIcon={<Restore />}
                              onClick={() => {
                                setSelectedJob(job);
                                handleReopen();
                              }}
                              sx={{
                                background: 'linear-gradient(135deg, #757575 0%, #616161 100%)',
                                color: '#fff',
                              }}
                            >
                              Reopen
                            </QuickActionButton>
                          )}
                          <IconButton size="small" onClick={(e) => handleMenuOpen(e, job)}>
                            <MoreVert />
                          </IconButton>
                        </Stack>
                      </Grid>
                    </Grid>
                  </GlassCard>
                </Fade>
              );
            })}
          </Stack>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <GlassCard>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: alpha('#757575', 0.05) }}>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selectedJobs.length === filteredJobs.length && filteredJobs.length > 0}
                        indeterminate={selectedJobs.length > 0 && selectedJobs.length < filteredJobs.length}
                        onChange={handleSelectAll}
                        sx={{ '&.Mui-checked, &.MuiCheckbox-indeterminate': { color: '#757575' } }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Closed Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Days to Fill</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Applications</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Interviews</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Hired</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Performance</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Cost/Hire</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedJobs.map((job) => {
                    const StatusIcon = getStatusIcon(job.status);
                    return (
                      <TableRow
                        key={job.id}
                        hover
                        selected={selectedJobs.includes(job.id)}
                        sx={{
                          '&:hover': { bgcolor: alpha('#757575', 0.02) },
                          '&.Mui-selected': { bgcolor: alpha('#757575', 0.05) },
                        }}
                      >
                        <TableCell padding="checkbox">
                          <Checkbox
                            checked={selectedJobs.includes(job.id)}
                            onChange={() => handleSelectJob(job.id)}
                            sx={{ '&.Mui-checked': { color: '#757575' } }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            {bookmarked.includes(job.id) && (
                              <Bookmark sx={{ fontSize: 16, color: '#ff9800' }} />
                            )}
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {job.title}
                            </Typography>
                            {job.featured && (
                              <EmojiEvents sx={{ fontSize: 16, color: '#ff9800' }} />
                            )}
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <StatusIcon
                              sx={{
                                fontSize: 18,
                                color: job.status === 'filled' ? '#4caf50' : job.status === 'expired' ? '#f44336' : '#9e9e9e',
                              }}
                            />
                            <StatusBadge label={job.closedReason} status={job.status} size="small" />
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{formatDate(job.closedDate)}</Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${job.daysToFill}d`} 
                            size="small" 
                            sx={{ 
                              bgcolor: job.daysToFill <= 45 ? alpha('#4caf50', 0.1) : job.daysToFill <= 60 ? alpha('#ff9800', 0.1) : alpha('#f44336', 0.1),
                              color: job.daysToFill <= 45 ? '#4caf50' : job.daysToFill <= 60 ? '#ff9800' : '#f44336',
                              fontWeight: 700,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <People sx={{ fontSize: 16, color: '#2196f3' }} />
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {job.applications}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Event sx={{ fontSize: 16, color: '#4caf50' }} />
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {job.interviews}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          {job.hiredCandidate ? (
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <CheckCircle sx={{ fontSize: 16, color: '#4caf50' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {job.hired}
                              </Typography>
                            </Stack>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              -
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          {job.performanceScore > 0 ? (
                            <Stack direction="row" spacing={1} alignItems="center">
                              <LinearProgress
                                variant="determinate"
                                value={job.performanceScore}
                                sx={{
                                  width: 60,
                                  height: 6,
                                  borderRadius: 3,
                                  '& .MuiLinearProgress-bar': {
                                    bgcolor: job.performanceScore >= 80 ? '#4caf50' : job.performanceScore >= 60 ? '#ff9800' : '#f44336',
                                  },
                                }}
                              />
                              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                                {job.performanceScore}%
                              </Typography>
                            </Stack>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              N/A
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          {job.costPerHire > 0 ? (
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {formatCurrency(job.costPerHire)}
                            </Typography>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              -
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Stack direction="row">
                            <Tooltip title="Compare">
                              <IconButton
                                size="small"
                                onClick={() => {
                                  setSelectedJob(job);
                                  handleCompare();
                                }}
                                disabled={compareJobs.length >= 3 && !compareJobs.find(j => j.id === job.id)}
                              >
                                <CompareArrows fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Analytics">
                              <IconButton
                                size="small"
                                onClick={() => {
                                  setSelectedJob(job);
                                  handleViewAnalytics();
                                }}
                              >
                                <Assessment fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            {job.status !== 'cancelled' && (
                              <Tooltip title="Reopen">
                                <IconButton
                                  size="small"
                                  onClick={() => {
                                    setSelectedJob(job);
                                    handleReopen();
                                  }}
                                >
                                  <Restore fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}
                            <IconButton size="small" onClick={(e) => handleMenuOpen(e, job)}>
                              <MoreVert fontSize="small" />
                            </IconButton>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              component="div"
              count={filteredJobs.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[12, 24, 48, 96]}
              sx={{ borderTop: '1px solid', borderColor: 'divider' }}
            />
          </GlassCard>
        )}

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <Fade in>
            <GlassCard sx={{ p: 8, textAlign: 'center' }}>
              <Archive sx={{ fontSize: 80, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                No Closed Jobs Found
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                {searchQuery || filterStatus !== 'all'
                  ? 'Try adjusting your filters or search query'
                  : "You don't have any closed jobs yet"}
              </Typography>
              {(searchQuery || filterStatus !== 'all') && (
                <QuickActionButton
                  variant="outlined"
                  startIcon={<Clear />}
                  onClick={() => {
                    setSearchQuery('');
                    setFilterStatus('all');
                    setFilterDepartment('all');
                    setFilterDateRange('all');
                  }}
                >
                  Clear All Filters
                </QuickActionButton>
              )}
            </GlassCard>
          </Fade>
        )}
      </Container>

      {/* Dialogs and Menus will continue in next part due to character limit */}
      {/* ... (continuing with all dialogs, menus, and snackbars) */}
      
      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: { borderRadius: '16px', minWidth: 240, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' },
        }}
      >
        <MenuItem onClick={handleViewAnalytics}>
          <ListItemIcon>
            <Assessment fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Analytics</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            setSelectedJob(selectedJob);
            handleCompare();
          }}
        >
          <ListItemIcon>
            <CompareArrows fontSize="small" />
          </ListItemIcon>
          <ListItemText>Add to Compare</ListItemText>
        </MenuItem>
        {selectedJob?.status !== 'cancelled' && (
          <MenuItem onClick={handleReopen}>
            <ListItemIcon>
              <Restore fontSize="small" sx={{ color: '#757575' }} />
            </ListItemIcon>
            <ListItemText>Reopen Job</ListItemText>
          </MenuItem>
        )}
        <MenuItem onClick={handleDuplicate}>
          <ListItemIcon>
            <ContentCopy fontSize="small" />
          </ListItemIcon>
          <ListItemText>Duplicate as Draft</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <Share fontSize="small" />
          </ListItemIcon>
          <ListItemText>Share Report</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          <ListItemText>Export Data</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Permanently Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Bulk Actions Menu */}
      <Menu
        anchorEl={bulkActionAnchor}
        open={Boolean(bulkActionAnchor)}
        onClose={() => setBulkActionAnchor(null)}
        PaperProps={{
          sx: { borderRadius: '16px', minWidth: 220, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' },
        }}
      >
        <MenuItem onClick={() => handleBulkAction('reopen')}>
          <ListItemIcon>
            <Restore fontSize="small" sx={{ color: '#757575' }} />
          </ListItemIcon>
          <ListItemText>Reopen Selected</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleBulkAction('export')}>
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          <ListItemText>Export Selected</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleBulkAction('archive')}>
          <ListItemIcon>
            <Archive fontSize="small" />
          </ListItemIcon>
          <ListItemText>Archive Selected</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => handleBulkAction('delete')} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete Selected</ListItemText>
        </MenuItem>
      </Menu>

      {/* Reopen Dialog */}
      <Dialog
        open={reopenDialog}
        onClose={() => setReopenDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '20px' } }}
        TransitionComponent={Slide}
        TransitionProps={{ direction: 'up' }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={1} alignItems="center">
            <Restore sx={{ color: '#757575' }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Reopen Job?
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          {selectedJob && (
            <Stack spacing={2}>
              <Typography>
                Are you sure you want to reopen "<strong>{selectedJob.title}</strong>"?
              </Typography>
              <Alert severity="info" icon={<Info />} sx={{ borderRadius: '12px' }}>
                <Typography variant="body2">
                  This job will be moved back to Active Jobs and will be visible to candidates immediately.
                </Typography>
              </Alert>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setReopenDialog(false)} sx={{ borderRadius: '12px' }}>
            Cancel
          </Button>
          <QuickActionButton
            variant="contained"
            startIcon={<Restore />}
            onClick={confirmReopen}
            sx={{
              background: 'linear-gradient(135deg, #757575 0%, #616161 100%)',
              color: '#fff',
            }}
          >
            Reopen Job
          </QuickActionButton>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: '20px' } }}
        TransitionComponent={Zoom}
      >
        <DialogTitle>
          <Stack direction="row" spacing={1} alignItems="center">
            <Warning color="error" />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Permanently Delete?
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to permanently delete "<strong>{selectedJob?.title}</strong>"?
            This action cannot be undone and all associated data will be lost.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setDeleteDialog(false)} sx={{ borderRadius: '12px' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={confirmDelete}
            sx={{ borderRadius: '12px' }}
          >
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{ borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default ClosedJobs;