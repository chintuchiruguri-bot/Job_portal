/**
 * ============================================================
 * 🔒 ON HOLD JOBSEEKERS - SUPER ADMIN PAGE
 * ============================================================
 * View and manage jobseekers with accounts on hold:
 * - Complete list of on-hold jobseekers
 * - Hold reason and duration tracking
 * - Review and release capabilities
 * - Extend hold or permanent suspension
 * - Advanced filtering and search
 * - Hold history and audit trail
 * - Admin notes and comments
 * - Multiple view modes (Table, Grid, List)
 * - Dark glassmorphism theme
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Tooltip,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Collapse,
  ToggleButton,
  ToggleButtonGroup,
  Menu,
  Snackbar,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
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
import { styled, alpha } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as ViewIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Block as BlockIcon,
  LockOpen as ReleaseIcon,
  Lock as LockIcon,
  Timer as TimerIcon,
  Warning as WarningIcon,
  Security as SecurityIcon,
  Report as ReportIcon,
  Flag as FlagIcon,
  History as HistoryIcon,
  Comment as CommentIcon,
  Person as PersonIcon,
  Event as EventIcon,
  Extension as ExtensionIcon,
  DeleteForever as PermanentIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  AdminPanelSettings as AdminIcon,
  Gavel as GavelIcon,
  VerifiedUser as VerifiedIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  NotificationsActive as NotificationIcon,
  People as PeopleIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

// ============================================================
// STYLED COMPONENTS (Dark Glassmorphism Theme)
// ============================================================

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: 'transparent',
}));

const StatsCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const FilterPanel = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'transparent',
  '& .MuiTableCell-root': {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
  },
  '& .MuiTableRow-root:hover': {
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const GridCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    on_hold: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    review_pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    expiring_soon: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    long_hold: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
  };

  const colors = statusColors[status] || statusColors.on_hold;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  color: '#fff',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#667eea',
  },
  '& .MuiSvgIcon-root': {
    color: '#fff',
  },
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: '#667eea',
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const HoldIndicator = styled(Box)(({ severity }) => {
  const colors = {
    high: '#ef4444',
    medium: '#fbbf24',
    low: '#3b82f6',
  };

  return {
    width: 6,
    height: '100%',
    background: colors[severity] || colors.medium,
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: '16px 0 0 16px',
  };
});

// ============================================================
// HOLD REASONS & TYPES
// ============================================================

const holdReasons = {
  suspicious_activity: {
    label: 'Suspicious Activity',
    icon: SecurityIcon,
    color: '#ef4444',
    severity: 'high',
    description: 'Unusual login patterns or behavior detected',
  },
  policy_violation: {
    label: 'Policy Violation',
    icon: GavelIcon,
    color: '#ef4444',
    severity: 'high',
    description: 'Violation of platform terms and conditions',
  },
  fraud_investigation: {
    label: 'Fraud Investigation',
    icon: ReportIcon,
    color: '#ef4444',
    severity: 'high',
    description: 'Under investigation for potential fraud',
  },
  document_issues: {
    label: 'Document Issues',
    icon: WarningIcon,
    color: '#fbbf24',
    severity: 'medium',
    description: 'Issues with submitted documents requiring review',
  },
  verification_pending: {
    label: 'Verification Pending',
    icon: VerifiedIcon,
    color: '#3b82f6',
    severity: 'low',
    description: 'Additional verification required',
  },
  multiple_accounts: {
    label: 'Multiple Accounts',
    icon: PeopleIcon,
    color: '#ef4444',
    severity: 'high',
    description: 'Multiple accounts detected for same user',
  },
  spam_behavior: {
    label: 'Spam Behavior',
    icon: BlockIcon,
    color: '#fbbf24',
    severity: 'medium',
    description: 'Spamming or excessive automated activity',
  },
  payment_issues: {
    label: 'Payment Issues',
    icon: ErrorIcon,
    color: '#fbbf24',
    severity: 'medium',
    description: 'Payment-related concerns or disputes',
  },
};

// ============================================================
// MOCK DATA - ON HOLD JOBSEEKERS
// ============================================================

const mockOnHoldJobseekers = [
  {
    id: 17,
    name: 'Rajat Malhotra',
    email: 'rajat.malhotra@email.com',
    phone: '+91 98765 00001',
    avatar: null,
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Software Developer',
    skills: ['Java', 'Spring', 'MySQL', 'Microservices'],
    education: { degree: 'B.Tech', university: 'DTU', year: 2020 },
    holdInfo: {
      reason: 'suspicious_activity',
      placedBy: 'Admin User',
      placedOn: '2024-01-15',
      holdDuration: 8, // days
      expiresOn: '2024-01-30',
      daysRemaining: 7,
      severity: 'high',
      description: 'Multiple login attempts from different locations within short time',
      adminNotes: 'Monitoring login patterns. User contacted for verification.',
      autoRelease: false,
    },
    history: [
      { date: '2024-01-15', action: 'Hold Placed', by: 'Admin User', reason: 'Suspicious activity detected' },
      { date: '2024-01-17', action: 'Note Added', by: 'Admin User', reason: 'User responded to email verification' },
    ],
    applicationsCount: 12,
    interviewsAttended: 3,
    lastActive: '8 days ago',
  },
  {
    id: 18,
    name: 'Kavya Reddy',
    email: 'kavya.reddy@email.com',
    phone: '+91 87654 00002',
    avatar: null,
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Graduate',
    skills: ['Python', 'Django', 'React', 'PostgreSQL'],
    education: { degree: 'B.Tech', university: 'JNTU', year: 2024 },
    holdInfo: {
      reason: 'document_issues',
      placedBy: 'Senior Admin',
      placedOn: '2024-01-18',
      holdDuration: 5,
      expiresOn: '2024-02-01',
      daysRemaining: 14,
      severity: 'medium',
      description: 'Discrepancies found in education certificates',
      adminNotes: 'Requested original documents. Awaiting response.',
      autoRelease: true,
    },
    history: [
      { date: '2024-01-18', action: 'Hold Placed', by: 'Senior Admin', reason: 'Document verification required' },
    ],
    applicationsCount: 5,
    interviewsAttended: 1,
    lastActive: '5 days ago',
  },
  {
    id: 19,
    name: 'Harsh Agarwal',
    email: 'harsh.agarwal@email.com',
    phone: '+91 76543 00003',
    avatar: null,
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Tech Lead',
    skills: ['Node.js', 'React', 'AWS', 'MongoDB', 'Docker'],
    education: { degree: 'M.Tech', university: 'IIT Roorkee', year: 2015 },
    holdInfo: {
      reason: 'fraud_investigation',
      placedBy: 'Admin User',
      placedOn: '2024-01-10',
      holdDuration: 13,
      expiresOn: '2024-02-10',
      daysRemaining: 28,
      severity: 'high',
      description: 'Reports of fake work experience claims',
      adminNotes: 'Investigation ongoing. Previous employer contacted.',
      autoRelease: false,
    },
    history: [
      { date: '2024-01-10', action: 'Hold Placed', by: 'Admin User', reason: 'Investigation initiated' },
      { date: '2024-01-12', action: 'Note Added', by: 'Admin User', reason: 'Contacted previous employer' },
      { date: '2024-01-15', action: 'Note Added', by: 'Senior Admin', reason: 'Awaiting verification documents' },
    ],
    applicationsCount: 20,
    interviewsAttended: 8,
    lastActive: '13 days ago',
  },
  {
    id: 20,
    name: 'Priyanka Joshi',
    email: 'priyanka.joshi@email.com',
    phone: '+91 65432 00004',
    avatar: null,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    experience: '0-2 years',
    currentRole: 'UI Designer',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Illustrator'],
    education: { degree: 'B.Des', university: 'MIT Pune', year: 2023 },
    holdInfo: {
      reason: 'policy_violation',
      placedBy: 'Admin User',
      placedOn: '2024-01-20',
      holdDuration: 3,
      expiresOn: '2024-01-27',
      daysRemaining: 4,
      severity: 'high',
      description: 'Inappropriate behavior reported in interview',
      adminNotes: 'Warning issued. Under review for permanent ban.',
      autoRelease: false,
    },
    history: [
      { date: '2024-01-20', action: 'Hold Placed', by: 'Admin User', reason: 'Policy violation reported' },
      { date: '2024-01-21', action: 'Note Added', by: 'Admin User', reason: 'Reviewed complaint details' },
    ],
    applicationsCount: 8,
    interviewsAttended: 2,
    lastActive: '3 days ago',
  },
  {
    id: 21,
    name: 'Aditya Singh',
    email: 'aditya.singh@email.com',
    phone: '+91 54321 00005',
    avatar: null,
    location: { city: 'Lucknow', state: 'Uttar Pradesh', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Data Analyst',
    skills: ['Python', 'SQL', 'Tableau', 'Power BI', 'Excel'],
    education: { degree: 'B.Sc Statistics', university: 'Lucknow University', year: 2020 },
    holdInfo: {
      reason: 'multiple_accounts',
      placedBy: 'Senior Admin',
      placedOn: '2024-01-12',
      holdDuration: 11,
      expiresOn: '2024-02-05',
      daysRemaining: 22,
      severity: 'high',
      description: 'Three accounts detected with same credentials',
      adminNotes: 'User claims accounts were created by mistake. Merging process initiated.',
      autoRelease: false,
    },
    history: [
      { date: '2024-01-12', action: 'Hold Placed', by: 'Senior Admin', reason: 'Multiple accounts detected' },
      { date: '2024-01-14', action: 'Note Added', by: 'Senior Admin', reason: 'User contacted for clarification' },
      { date: '2024-01-16', action: 'Note Added', by: 'Admin User', reason: 'Initiated account merge process' },
    ],
    applicationsCount: 15,
    interviewsAttended: 5,
    lastActive: '11 days ago',
  },
  {
    id: 22,
    name: 'Simran Kaur',
    email: 'simran.kaur@email.com',
    phone: '+91 43210 00006',
    avatar: null,
    location: { city: 'Chandigarh', state: 'Chandigarh', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Marketing Intern',
    skills: ['Digital Marketing', 'SEO', 'Content Writing', 'Social Media'],
    education: { degree: 'BBA', university: 'Panjab University', year: 2024 },
    holdInfo: {
      reason: 'verification_pending',
      placedBy: 'Admin User',
      placedOn: '2024-01-21',
      holdDuration: 2,
      expiresOn: '2024-01-28',
      daysRemaining: 5,
      severity: 'low',
      description: 'Additional identity verification required',
      adminNotes: 'Video verification scheduled for tomorrow.',
      autoRelease: true,
    },
    history: [
      { date: '2024-01-21', action: 'Hold Placed', by: 'Admin User', reason: 'Verification pending' },
    ],
    applicationsCount: 4,
    interviewsAttended: 0,
    lastActive: '2 days ago',
  },
  {
    id: 23,
    name: 'Kunal Sharma',
    email: 'kunal.sharma@email.com',
    phone: '+91 32109 00007',
    avatar: null,
    location: { city: 'Indore', state: 'Madhya Pradesh', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Project Manager',
    skills: ['Agile', 'Scrum', 'JIRA', 'Project Planning', 'Team Management'],
    education: { degree: 'MBA', university: 'IIM Indore', year: 2016 },
    holdInfo: {
      reason: 'spam_behavior',
      placedBy: 'Senior Admin',
      placedOn: '2024-01-16',
      holdDuration: 7,
      expiresOn: '2024-01-30',
      daysRemaining: 7,
      severity: 'medium',
      description: 'Sent 50+ applications in one day',
      adminNotes: 'Warned about spam behavior. Monitoring application patterns.',
      autoRelease: true,
    },
    history: [
      { date: '2024-01-16', action: 'Hold Placed', by: 'Senior Admin', reason: 'Spam activity detected' },
      { date: '2024-01-17', action: 'Note Added', by: 'Senior Admin', reason: 'Warning email sent' },
    ],
    applicationsCount: 87,
    interviewsAttended: 2,
    lastActive: '7 days ago',
  },
  {
    id: 24,
    name: 'Anjali Deshmukh',
    email: 'anjali.deshmukh@email.com',
    phone: '+91 21098 00008',
    avatar: null,
    location: { city: 'Nagpur', state: 'Maharashtra', country: 'India' },
    experience: '0-2 years',
    currentRole: 'Content Writer',
    skills: ['Content Writing', 'Copywriting', 'SEO', 'WordPress', 'Editing'],
    education: { degree: 'M.A. English', university: 'Nagpur University', year: 2023 },
    holdInfo: {
      reason: 'payment_issues',
      placedBy: 'Admin User',
      placedOn: '2024-01-19',
      holdDuration: 4,
      expiresOn: '2024-02-02',
      daysRemaining: 19,
      severity: 'medium',
      description: 'Disputed premium subscription charges',
      adminNotes: 'Payment team investigating. Resolution expected in 3 days.',
      autoRelease: true,
    },
    history: [
      { date: '2024-01-19', action: 'Hold Placed', by: 'Admin User', reason: 'Payment dispute raised' },
      { date: '2024-01-20', action: 'Note Added', by: 'Admin User', reason: 'Forwarded to payment team' },
    ],
    applicationsCount: 11,
    interviewsAttended: 3,
    lastActive: '4 days ago',
  },
];

// Calculate statistics
const calculateStats = (jobseekers) => {
  const total = jobseekers.length;
  const highSeverity = jobseekers.filter(j => j.holdInfo.severity === 'high').length;
  const expiringSoon = jobseekers.filter(j => j.holdInfo.daysRemaining <= 7).length;
  const longHold = jobseekers.filter(j => j.holdInfo.holdDuration > 10).length;
  
  const avgHoldDays = Math.round(jobseekers.reduce((sum, j) => sum + j.holdInfo.holdDuration, 0) / total);
  const autoReleaseCount = jobseekers.filter(j => j.holdInfo.autoRelease).length;

  return { total, highSeverity, expiringSoon, longHold, avgHoldDays, autoReleaseCount };
};

// ============================================================
// HOLD DETAILS DIALOG
// ============================================================

const HoldDetailsDialog = ({ open, onClose, jobseeker, onAction }) => {
  const [action, setAction] = useState(null);
  const [extendDays, setExtendDays] = useState(7);
  const [adminNotes, setAdminNotes] = useState('');

  if (!jobseeker) return null;

  const handleAction = () => {
    onAction(jobseeker, action, { extendDays, adminNotes });
    setAction(null);
    setExtendDays(7);
    setAdminNotes('');
    onClose();
  };

  const reasonInfo = holdReasons[jobseeker.holdInfo.reason];
  const Icon = reasonInfo?.icon || LockIcon;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: `${reasonInfo?.color}30`, width: 56, height: 56 }}>
              <Icon sx={{ color: reasonInfo?.color, fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                Hold Details
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {jobseeker.name}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Severity Alert */}
        {jobseeker.holdInfo.severity === 'high' && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 3,
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#fff',
              '& .MuiAlert-icon': { color: '#ef4444' },
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              High Severity: {reasonInfo?.label}
            </Typography>
          </Alert>
        )}

        {/* Hold Information */}
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Hold Reason
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Icon sx={{ color: reasonInfo?.color, fontSize: 20 }} />
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                  {reasonInfo?.label}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Description
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 2 }}>
                {jobseeker.holdInfo.description}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Hold Duration
              </Typography>
              <Typography variant="body2" sx={{ color: '#fbbf24', fontWeight: 600, mb: 2 }}>
                {jobseeker.holdInfo.holdDuration} days
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Days Remaining
              </Typography>
              <Typography variant="body2" sx={{ color: jobseeker.holdInfo.daysRemaining <= 7 ? '#ef4444' : '#fff', fontWeight: 600, mb: 2 }}>
                {jobseeker.holdInfo.daysRemaining} days
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Placed By
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Avatar sx={{ width: 24, height: 24, bgcolor: '#667eea', fontSize: '0.75rem' }}>
                  {jobseeker.holdInfo.placedBy.charAt(0)}
                </Avatar>
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  {jobseeker.holdInfo.placedBy}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Placed On
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(jobseeker.holdInfo.placedOn).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Admin Notes
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                {jobseeker.holdInfo.adminNotes}
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Hold History */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Hold History
        </Typography>
        <InfoCard sx={{ mb: 3 }}>
          <Timeline position="right" sx={{ py: 0, my: 0 }}>
            {jobseeker.history.map((event, index) => (
              <TimelineItem key={index}>
                <TimelineOppositeContent sx={{ flex: 0.3, py: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {new Date(event.date).toLocaleDateString()}
                  </Typography>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot sx={{ bgcolor: '#667eea' }} />
                  {index < jobseeker.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(102, 126, 234, 0.3)' }} />}
                </TimelineSeparator>
                <TimelineContent sx={{ py: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                    {event.action}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    By: {event.by}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                    {event.reason}
                  </Typography>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </InfoCard>

        {/* Action Selection */}
        {action && (
          <InfoCard>
            <FormLabel component="legend" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'release' && 'Release Account'}
              {action === 'extend' && 'Extend Hold Period'}
              {action === 'permanent' && 'Permanent Suspension'}
            </FormLabel>

            {action === 'extend' && (
              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Extend By (Days)</InputLabel>
                <StyledSelect
                  value={extendDays}
                  onChange={(e) => setExtendDays(e.target.value)}
                  label="Extend By (Days)"
                >
                  <MenuItem value={7} sx={{ color: '#fff' }}>7 Days</MenuItem>
                  <MenuItem value={14} sx={{ color: '#fff' }}>14 Days</MenuItem>
                  <MenuItem value={30} sx={{ color: '#fff' }}>30 Days</MenuItem>
                  <MenuItem value={60} sx={{ color: '#fff' }}>60 Days</MenuItem>
                </StyledSelect>
              </FormControl>
            )}

            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'permanent' ? 'Reason for Permanent Ban *' : 'Admin Notes (Optional)'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required={action === 'permanent'}
              placeholder={
                action === 'release' ? 'Add notes about the resolution...' :
                action === 'extend' ? 'Reason for extending hold...' :
                'Reason for permanent suspension...'
              }
            />
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button 
          onClick={onClose} 
          sx={{ color: 'rgba(255,255,255,0.7)', borderRadius: 2 }}
        >
          Close
        </Button>
        {action ? (
          <Button
            variant="contained"
            onClick={handleAction}
            disabled={action === 'permanent' && !adminNotes}
            sx={{
              background: 
                action === 'release' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                action === 'extend' ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' :
                'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              '&:hover': {
                background: 
                  action === 'release' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'extend' ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' :
                  'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
              },
            }}
          >
            Confirm {action === 'release' ? 'Release' : action === 'extend' ? 'Extension' : 'Permanent Ban'}
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              startIcon={<PermanentIcon />}
              onClick={() => setAction('permanent')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                },
              }}
            >
              Permanent Ban
            </Button>
            <Button
              variant="contained"
              startIcon={<ExtensionIcon />}
              onClick={() => setAction('extend')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                },
              }}
            >
              Extend Hold
            </Button>
            <Button
              variant="contained"
              startIcon={<ReleaseIcon />}
              onClick={() => setAction('release')}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
                },
              }}
            >
              Release Hold
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const OnHoldJobseekers = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJobseeker, setSelectedJobseeker] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    holdReason: [],
    severity: [],
    experienceLevel: [],
    location: '',
    holdDuration: 'all', // all, short (0-7), medium (8-14), long (15+)
    autoRelease: 'all', // all, yes, no
  });

  const stats = calculateStats(mockOnHoldJobseekers);

  // Filtering & Search Logic
  const filteredJobseekers = useMemo(() => {
    return mockOnHoldJobseekers.filter(jobseeker => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        jobseeker.name.toLowerCase().includes(searchLower) ||
        jobseeker.email.toLowerCase().includes(searchLower) ||
        jobseeker.phone.includes(searchQuery);

      if (!matchesSearch) return false;

      // Hold reason filter
      if (filters.holdReason.length > 0 && !filters.holdReason.includes(jobseeker.holdInfo.reason)) {
        return false;
      }

      // Severity filter
      if (filters.severity.length > 0 && !filters.severity.includes(jobseeker.holdInfo.severity)) {
        return false;
      }

      // Experience level filter
      if (filters.experienceLevel.length > 0 && !filters.experienceLevel.includes(jobseeker.experience)) {
        return false;
      }

      // Location filter
      if (filters.location && !jobseeker.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Hold duration filter
      if (filters.holdDuration !== 'all') {
        if (filters.holdDuration === 'short' && jobseeker.holdInfo.holdDuration > 7) return false;
        if (filters.holdDuration === 'medium' && (jobseeker.holdInfo.holdDuration <= 7 || jobseeker.holdInfo.holdDuration > 14)) return false;
        if (filters.holdDuration === 'long' && jobseeker.holdInfo.holdDuration <= 14) return false;
      }

      // Auto release filter
      if (filters.autoRelease !== 'all') {
        if (filters.autoRelease === 'yes' && !jobseeker.holdInfo.autoRelease) return false;
        if (filters.autoRelease === 'no' && jobseeker.holdInfo.autoRelease) return false;
      }

      return true;
    });
  }, [mockOnHoldJobseekers, searchQuery, filters]);

  // Pagination
  const paginatedJobseekers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredJobseekers.slice(start, start + rowsPerPage);
  }, [filteredJobseekers, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedJobseekers.map(j => j.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (jobseeker) => {
    setSelectedJobseeker(jobseeker);
    setDetailsDialogOpen(true);
  };

  const handleAction = (jobseeker, action, data) => {
    console.log(`Action: ${action}`, jobseeker.id, data);
    
    const messages = {
      release: `✅ Hold released for ${jobseeker.name}`,
      extend: `⏱️ Hold extended by ${data.extendDays} days for ${jobseeker.name}`,
      permanent: `🚫 ${jobseeker.name} permanently suspended`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'permanent' ? 'error' : 'success' 
    });
  };

  const handleBulkRelease = () => {
    console.log('Bulk releasing:', selected);
    setSnackbar({ 
      open: true, 
      message: `✅ Released ${selected.length} jobseekers from hold`, 
      severity: 'success' 
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredJobseekers.length} on-hold jobseekers to ${format}`);
    setSnackbar({ 
      open: true, 
      message: `📥 Exporting to ${format.toUpperCase()}...`, 
      severity: 'info' 
    });
    setAnchorEl(null);
  };

  // Get severity badge
  const getSeverityBadge = (severity, daysRemaining) => {
    if (severity === 'high') {
      return <StatusBadge label="HIGH SEVERITY" status="on_hold" size="small" icon={<WarningIcon />} />;
    } else if (daysRemaining <= 7) {
      return <StatusBadge label="Expiring Soon" status="expiring_soon" size="small" icon={<ClockIcon />} />;
    } else if (severity === 'medium') {
      return <StatusBadge label="Medium" status="review_pending" size="small" />;
    }
    return <StatusBadge label="Low Priority" status="review_pending" size="small" />;
  };

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total On Hold
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <LockIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  High Severity
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.highSeverity}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Expiring Soon
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.expiringSoon}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <ClockIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Long Hold (10+d)
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.longHold}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <TimerIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Auto Release
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.autoReleaseCount}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <ScheduleIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Hold Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgHoldDays}d
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <CalendarIcon sx={{ color: '#764ba2', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER FILTER PANEL
  // ============================================================
  const renderFilterPanel = () => (
    <FilterPanel>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterIcon /> Filters
        </Typography>
        <IconButton size="small" onClick={() => setFilterOpen(!filterOpen)} sx={{ color: '#fff' }}>
          <ExpandMoreIcon sx={{ transform: filterOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </IconButton>
      </Box>

      <Collapse in={filterOpen}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Hold Reason</InputLabel>
              <StyledSelect
                multiple
                value={filters.holdReason}
                onChange={(e) => setFilters({ ...filters, holdReason: e.target.value })}
                label="Hold Reason"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.entries(holdReasons).map(([key, reason]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.holdReason.includes(key)} />
                    <ListItemText primary={reason.label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Severity</InputLabel>
              <StyledSelect
                multiple
                value={filters.severity}
                onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
                label="Severity"
                renderValue={(selected) => selected.join(', ')}
              >
                {['high', 'medium', 'low'].map((level) => (
                  <MenuItem key={level} value={level} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.severity.includes(level)} />
                    <ListItemText primary={level.charAt(0).toUpperCase() + level.slice(1)} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Hold Duration</InputLabel>
              <StyledSelect
                value={filters.holdDuration}
                onChange={(e) => setFilters({ ...filters, holdDuration: e.target.value })}
                label="Hold Duration"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="short" sx={{ color: '#fff' }}>Short (0-7 days)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (8-14 days)</MenuItem>
                <MenuItem value="long" sx={{ color: '#fff' }}>Long (15+ days)</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Auto Release</InputLabel>
              <StyledSelect
                value={filters.autoRelease}
                onChange={(e) => setFilters({ ...filters, autoRelease: e.target.value })}
                label="Auto Release"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="yes" sx={{ color: '#fff' }}>Yes</MenuItem>
                <MenuItem value="no" sx={{ color: '#fff' }}>No</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <SearchField
              fullWidth
              size="small"
              label="Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setFilters({
                  holdReason: [],
                  severity: [],
                  experienceLevel: [],
                  location: '',
                  holdDuration: 'all',
                  autoRelease: 'all',
                })}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                Apply Filters
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Collapse>
    </FilterPanel>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <SearchField
          placeholder="Search by name, email, phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        {selected.length > 0 && (
          <Chip
            label={`${selected.length} selected`}
            onDelete={() => setSelected([])}
            sx={{
              background: 'rgba(102, 126, 234, 0.2)',
              color: '#667eea',
              border: '1px solid #667eea',
            }}
          />
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(e, newView) => newView && setViewMode(newView)}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.2)',
              '&.Mui-selected': {
                background: 'rgba(102, 126, 234, 0.2)',
                color: '#667eea',
                border: '1px solid #667eea',
              },
            },
          }}
        >
          <ToggleButton value="table"><TableViewIcon /></ToggleButton>
          <ToggleButton value="grid"><GridViewIcon /></ToggleButton>
        </ToggleButtonGroup>

        <Tooltip title="Refresh">
          <ActionButton><RefreshIcon /></ActionButton>
        </Tooltip>

        <Tooltip title="Export">
          <ActionButton onClick={(e) => setAnchorEl(e.currentTarget)}>
            <ExportIcon />
          </ActionButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: {
              background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <MenuItem onClick={() => handleExport('excel')} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to Excel
          </MenuItem>
          <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to CSV
          </MenuItem>
          <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to PDF
          </MenuItem>
        </Menu>

        {selected.length > 0 && (
          <Button
            variant="contained"
            startIcon={<ReleaseIcon />}
            onClick={handleBulkRelease}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' },
            }}
          >
            Release ({selected.length})
          </Button>
        )}

        <Button
          variant="contained"
          startIcon={<FilterIcon />}
          onClick={() => setFilterOpen(!filterOpen)}
          sx={{
            background: filterOpen ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.1)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
          }}
        >
          Filters
        </Button>
      </Box>
    </Box>
  );

  // ============================================================
  // RENDER TABLE VIEW
  // ============================================================
  const renderTableView = () => (
    <DataCard>
      <StyledTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selected.length === paginatedJobseekers.length && paginatedJobseekers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedJobseekers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobseeker</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Hold Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Hold Duration</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Remaining</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Severity</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Placed By</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedJobseekers.map((jobseeker) => {
              const reasonInfo = holdReasons[jobseeker.holdInfo.reason];
              const Icon = reasonInfo?.icon || LockIcon;

              return (
                <TableRow key={jobseeker.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selected.includes(jobseeker.id)}
                      onChange={() => handleSelectOne(jobseeker.id)}
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ bgcolor: '#667eea' }}>
                        {jobseeker.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {jobseeker.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {jobseeker.currentRole}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                        <EmailIcon sx={{ fontSize: 14 }} /> {jobseeker.email}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PhoneIcon sx={{ fontSize: 14 }} /> {jobseeker.phone}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Icon sx={{ color: reasonInfo?.color, fontSize: 20 }} />
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {reasonInfo?.label}
                        </Typography>
                        {jobseeker.holdInfo.autoRelease && (
                          <Chip
                            label="Auto Release"
                            size="small"
                            sx={{
                              fontSize: '0.65rem',
                              height: 18,
                              bgcolor: 'rgba(59, 130, 246, 0.2)',
                              color: '#3b82f6',
                            }}
                          />
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {jobseeker.holdInfo.holdDuration} days
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: jobseeker.holdInfo.daysRemaining <= 7 ? '#ef4444' : '#fbbf24', 
                        fontWeight: 600 
                      }}
                    >
                      {jobseeker.holdInfo.daysRemaining} days
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {getSeverityBadge(jobseeker.holdInfo.severity, jobseeker.holdInfo.daysRemaining)}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 24, height: 24, bgcolor: '#667eea', fontSize: '0.75rem' }}>
                        {jobseeker.holdInfo.placedBy.charAt(0)}
                      </Avatar>
                      <Typography variant="caption" sx={{ color: '#fff' }}>
                        {jobseeker.holdInfo.placedBy}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="View Details">
                        <ActionButton size="small" onClick={() => handleViewDetails(jobseeker)}>
                          <ViewIcon fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                      <Tooltip title="Release">
                        <IconButton 
                          size="small"
                          onClick={() => {
                            setSelectedJobseeker(jobseeker);
                            handleAction(jobseeker, 'release', {});
                          }}
                          sx={{
                            color: 'rgba(255,255,255,0.7)',
                            '&:hover': { color: '#4ade80', background: 'rgba(74, 222, 128, 0.1)' },
                          }}
                        >
                          <ReleaseIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredJobseekers.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        sx={{ color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      />
    </DataCard>
  );

  // ============================================================
  // RENDER GRID VIEW
  // ============================================================
  const renderGridView = () => (
    <>
      <Grid container spacing={3}>
        {paginatedJobseekers.map((jobseeker) => {
          const reasonInfo = holdReasons[jobseeker.holdInfo.reason];
          const Icon = reasonInfo?.icon || LockIcon;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={jobseeker.id}>
              <GridCard sx={{ position: 'relative' }}>
                <HoldIndicator severity={jobseeker.holdInfo.severity} />
                
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                  <Checkbox
                    checked={selected.includes(jobseeker.id)}
                    onChange={() => handleSelectOne(jobseeker.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  {getSeverityBadge(jobseeker.holdInfo.severity, jobseeker.holdInfo.daysRemaining)}
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5, fontSize: '2rem' }}>
                    {jobseeker.name.charAt(0)}
                  </Avatar>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                    {jobseeker.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                    {jobseeker.currentRole}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Icon sx={{ color: reasonInfo?.color, fontSize: 20 }} />
                    <Typography variant="caption" sx={{ color: reasonInfo?.color, fontWeight: 600 }}>
                      {reasonInfo?.label}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

                <Box sx={{ mb: 2, ml: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Hold Duration
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {jobseeker.holdInfo.holdDuration} days
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Days Remaining
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: jobseeker.holdInfo.daysRemaining <= 7 ? '#ef4444' : '#fbbf24', 
                        fontWeight: 600 
                      }}
                    >
                      {jobseeker.holdInfo.daysRemaining} days
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Placed By
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {jobseeker.holdInfo.placedBy}
                    </Typography>
                  </Box>
                  {jobseeker.holdInfo.autoRelease && (
                    <Box sx={{ textAlign: 'center', mt: 1 }}>
                      <Chip
                        label="Auto Release Enabled"
                        size="small"
                        sx={{
                          fontSize: '0.7rem',
                          bgcolor: 'rgba(59, 130, 246, 0.2)',
                          color: '#3b82f6',
                          border: '1px solid #3b82f6',
                        }}
                      />
                    </Box>
                  )}
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', ml: 1 }}>
                  <Button
                    size="small"
                    startIcon={<ViewIcon />}
                    onClick={() => handleViewDetails(jobseeker)}
                    sx={{
                      flex: 1,
                      color: '#fff',
                      borderColor: 'rgba(255,255,255,0.2)',
                      '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                    }}
                    variant="outlined"
                  >
                    View
                  </Button>
                  <Button
                    size="small"
                    startIcon={<ReleaseIcon />}
                    onClick={() => {
                      setSelectedJobseeker(jobseeker);
                      handleAction(jobseeker, 'release', {});
                    }}
                    sx={{
                      flex: 1,
                      background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                      '&:hover': { background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' },
                    }}
                    variant="contained"
                  >
                    Release
                  </Button>
                </Box>
              </GridCard>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredJobseekers.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          sx={{ color: '#fff' }}
        />
      </Box>
    </>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          On Hold Jobseekers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage jobseekers with accounts temporarily suspended
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Filter Panel */}
      {renderFilterPanel()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Hold Details Dialog */}
      <HoldDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        jobseeker={selectedJobseeker}
        onAction={handleAction}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            borderRadius: 3,
            background: snackbar.severity === 'success' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' : snackbar.severity === 'error' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : snackbar.severity === 'warning' ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            color: '#fff',
            fontWeight: 700,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '& .MuiAlert-icon': { color: '#fff' },
            '& .MuiAlert-action': { color: '#fff' },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default OnHoldJobseekers;