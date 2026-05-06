/**
 * ============================================================
 * 🗑️ DELETED JOBSEEKERS - SUPER ADMIN PAGE
 * ============================================================
 * View and manage deleted jobseeker accounts:
 * - Complete list of deleted jobseekers
 * - Deletion reasons and detailed notes
 * - Restore or permanently delete options
 * - Data retention management
 * - Advanced filtering and search
 * - Deletion history and audit trail
 * - GDPR compliance features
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
  Delete as DeleteIcon,
  DeleteForever as PermanentDeleteIcon,
  Restore as RestoreIcon,
  RestoreFromTrash as RestoreFromTrashIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Report as ReportIcon,
  Flag as FlagIcon,
  History as HistoryIcon,
  Comment as CommentIcon,
  Person as PersonIcon,
  Event as EventIcon,
  Info as InfoIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  AdminPanelSettings as AdminIcon,
  Description as DocIcon,
  Security as SecurityIcon,
  Verified as VerifiedIcon,
  RemoveCircle as RemoveIcon,
  Schedule as ScheduleIcon,
  NotificationsActive as NotificationIcon,
  People as PeopleIcon,
  AutoDelete as AutoDeleteIcon,
  FolderDelete as FolderDeleteIcon,
  PrivacyTip as PrivacyIcon,
  Timer as TimerIcon,
  Gavel as GavelIcon,
  Lock as LockIcon,
  Storage as StorageIcon,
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
    soft_deleted: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    hard_deleted: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    scheduled_deletion: { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' },
    retention_expired: { bg: 'rgba(153, 27, 27, 0.2)', border: '#991b1b', text: '#991b1b' },
  };

  const colors = statusColors[status] || statusColors.soft_deleted;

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

const DeletionIndicator = styled(Box)(({ type }) => {
  const colors = {
    hard: '#991b1b', // Dark red for permanent deletion
    soft: '#fbbf24', // Yellow for soft delete
    scheduled: '#f97316', // Orange for scheduled
  };

  return {
    width: 6,
    height: '100%',
    background: colors[type] || colors.soft,
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: '16px 0 0 16px',
  };
});

// ============================================================
// DELETION REASONS & TYPES
// ============================================================

const deletionReasons = {
  user_request: {
    label: 'User Requested',
    icon: PersonIcon,
    color: '#3b82f6',
    type: 'soft',
    description: 'User requested account deletion',
  },
  gdpr_compliance: {
    label: 'GDPR - Right to be Forgotten',
    icon: PrivacyIcon,
    color: '#8b5cf6',
    type: 'hard',
    description: 'GDPR compliance - data erasure request',
  },
  admin_action: {
    label: 'Admin Deleted',
    icon: AdminIcon,
    color: '#ef4444',
    type: 'soft',
    description: 'Deleted by administrator',
  },
  policy_violation: {
    label: 'Policy Violation',
    icon: GavelIcon,
    color: '#991b1b',
    type: 'hard',
    description: 'Severe policy violation',
  },
  duplicate_cleanup: {
    label: 'Duplicate Cleanup',
    icon: PeopleIcon,
    color: '#fbbf24',
    type: 'soft',
    description: 'Duplicate account removed',
  },
  inactive_account: {
    label: 'Inactive Account',
    icon: AutoDeleteIcon,
    color: '#6b7280',
    type: 'soft',
    description: 'Inactive for extended period',
  },
  fraud_detected: {
    label: 'Fraud/Abuse',
    icon: SecurityIcon,
    color: '#991b1b',
    type: 'hard',
    description: 'Fraudulent activity detected',
  },
  data_retention: {
    label: 'Data Retention Policy',
    icon: StorageIcon,
    color: '#f97316',
    type: 'scheduled',
    description: 'Retention period expired',
  },
};

// ============================================================
// MOCK DATA - DELETED JOBSEEKERS
// ============================================================

const mockDeletedJobseekers = [
  {
    id: 33,
    name: 'Amit Kumar',
    email: 'amit.kumar@email.com',
    phone: '+91 98765 99999',
    avatar: null,
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Software Engineer',
    skills: ['JavaScript', 'React', 'Node.js'],
    education: { degree: 'B.Tech', university: 'VTU', year: 2020 },
    deletionInfo: {
      reason: 'user_request',
      deletedBy: 'Self',
      deletedOn: '2024-01-20',
      daysSinceDeletion: 3,
      deletionType: 'soft', // soft, hard, scheduled
      retentionDays: 30, // Days until permanent deletion
      daysRemaining: 27,
      description: 'User requested account deletion from settings.',
      adminNotes: 'Standard user-initiated deletion. Data retained for 30 days.',
      canRestore: true,
      dataBackupExists: true,
    },
    history: [
      { date: '2023-11-15', action: 'Account Created', by: 'System', details: 'Registration completed' },
      { date: '2024-01-20', action: 'Deletion Requested', by: 'Amit Kumar', details: 'User initiated account deletion' },
      { date: '2024-01-20', action: 'Soft Deleted', by: 'System', details: '30-day retention period started' },
    ],
    applicationsCount: 12,
    interviewsAttended: 4,
    lastActive: '3 days ago',
    registrationDate: '2023-11-15',
  },
  {
    id: 34,
    name: 'Riya Mehta',
    email: 'riya.mehta@email.com',
    phone: '+91 87654 88888',
    avatar: null,
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Graduate',
    skills: ['Python', 'Data Science', 'Machine Learning'],
    education: { degree: 'M.Tech', university: 'IIT Bombay', year: 2024 },
    deletionInfo: {
      reason: 'gdpr_compliance',
      deletedBy: 'Senior Admin',
      deletedOn: '2024-01-18',
      daysSinceDeletion: 5,
      deletionType: 'hard',
      retentionDays: 0,
      daysRemaining: 0,
      description: 'GDPR right to be forgotten request. All data permanently deleted.',
      adminNotes: 'Legal compliance. User provided verification documents. Data erasure completed.',
      canRestore: false,
      dataBackupExists: false,
    },
    history: [
      { date: '2023-12-01', action: 'Account Created', by: 'System', details: 'Registration' },
      { date: '2024-01-15', action: 'GDPR Request', by: 'Riya Mehta', details: 'Right to be forgotten request filed' },
      { date: '2024-01-17', action: 'Request Verified', by: 'Senior Admin', details: 'Identity verification completed' },
      { date: '2024-01-18', action: 'Hard Deleted', by: 'Senior Admin', details: 'All personal data permanently erased' },
    ],
    applicationsCount: 8,
    interviewsAttended: 2,
    lastActive: '5 days ago',
    registrationDate: '2023-12-01',
  },
  {
    id: 35,
    name: 'Suresh Patel',
    email: 'suresh.patel@email.com',
    phone: '+91 76543 77777',
    avatar: null,
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Senior Developer',
    skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
    education: { degree: 'B.E.', university: 'Gujarat University', year: 2015 },
    deletionInfo: {
      reason: 'admin_action',
      deletedBy: 'Admin User',
      deletedOn: '2024-01-15',
      daysSinceDeletion: 8,
      deletionType: 'soft',
      retentionDays: 90,
      daysRemaining: 82,
      description: 'Account deleted by admin due to violation.',
      adminNotes: 'Multiple fake profiles detected. Deleted pending investigation.',
      canRestore: true,
      dataBackupExists: true,
    },
    history: [
      { date: '2023-10-10', action: 'Account Created', by: 'System', details: 'User registered' },
      { date: '2024-01-12', action: 'Investigation', by: 'Admin User', details: 'Multiple accounts flagged' },
      { date: '2024-01-15', action: 'Admin Deleted', by: 'Admin User', details: 'Account suspended pending review' },
    ],
    applicationsCount: 45,
    interviewsAttended: 15,
    lastActive: '8 days ago',
    registrationDate: '2023-10-10',
  },
  {
    id: 36,
    name: 'Priya Desai',
    email: 'priya.desai@email.com',
    phone: '+91 65432 66666',
    avatar: null,
    location: { city: 'Surat', state: 'Gujarat', country: 'India' },
    experience: '0-2 years',
    currentRole: 'UI/UX Designer',
    skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
    education: { degree: 'B.Des', university: 'NID', year: 2023 },
    deletionInfo: {
      reason: 'inactive_account',
      deletedBy: 'System',
      deletedOn: '2024-01-10',
      daysSinceDeletion: 13,
      deletionType: 'soft',
      retentionDays: 60,
      daysRemaining: 47,
      description: 'Account inactive for 180 days. Auto-deleted as per policy.',
      adminNotes: 'Automated deletion. Last login 6 months ago. Multiple email reminders sent.',
      canRestore: true,
      dataBackupExists: true,
    },
    history: [
      { date: '2023-06-01', action: 'Account Created', by: 'System', details: 'Registration' },
      { date: '2023-07-15', action: 'Last Active', by: 'Priya Desai', details: 'Last login recorded' },
      { date: '2023-12-15', action: 'Inactivity Warning', by: 'System', details: 'Email reminder sent' },
      { date: '2024-01-10', action: 'Auto-Deleted', by: 'System', details: 'Inactive account cleanup' },
    ],
    applicationsCount: 3,
    interviewsAttended: 0,
    lastActive: '13 days ago',
    registrationDate: '2023-06-01',
  },
  {
    id: 37,
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91 54321 55555',
    avatar: null,
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Marketing Manager',
    skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics'],
    education: { degree: 'MBA', university: 'Delhi University', year: 2020 },
    deletionInfo: {
      reason: 'policy_violation',
      deletedBy: 'Super Admin',
      deletedOn: '2024-01-05',
      daysSinceDeletion: 18,
      deletionType: 'hard',
      retentionDays: 0,
      daysRemaining: 0,
      description: 'Permanent deletion due to severe policy violation.',
      adminNotes: 'Multiple harassment complaints. Permanent ban. All data deleted.',
      canRestore: false,
      dataBackupExists: false,
    },
    history: [
      { date: '2023-09-01', action: 'Account Created', by: 'System', details: 'User registered' },
      { date: '2024-01-02', action: 'Complaints Received', by: 'System', details: 'Multiple violation reports' },
      { date: '2024-01-04', action: 'Account Suspended', by: 'Admin User', details: 'Pending investigation' },
      { date: '2024-01-05', action: 'Permanent Deletion', by: 'Super Admin', details: 'Severe policy violation confirmed' },
    ],
    applicationsCount: 28,
    interviewsAttended: 10,
    lastActive: '18 days ago',
    registrationDate: '2023-09-01',
  },
  {
    id: 38,
    name: 'Anjali Sharma',
    email: 'anjali.sharma@email.com',
    phone: '+91 43210 44444',
    avatar: null,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Data Analyst',
    skills: ['Excel', 'SQL', 'Python', 'Tableau'],
    education: { degree: 'B.Sc Statistics', university: 'Pune University', year: 2024 },
    deletionInfo: {
      reason: 'duplicate_cleanup',
      deletedBy: 'Admin User',
      deletedOn: '2024-01-17',
      daysSinceDeletion: 6,
      deletionType: 'soft',
      retentionDays: 30,
      daysRemaining: 24,
      description: 'Duplicate account - merged with primary account.',
      adminNotes: 'User has two accounts. This account merged into primary. Can restore if needed.',
      canRestore: true,
      dataBackupExists: true,
    },
    history: [
      { date: '2024-01-05', action: 'Account Created', by: 'System', details: 'Duplicate registration' },
      { date: '2024-01-15', action: 'Duplicate Detected', by: 'System', details: 'Automated duplicate check' },
      { date: '2024-01-17', action: 'Account Merged', by: 'Admin User', details: 'Merged with primary account' },
    ],
    applicationsCount: 2,
    interviewsAttended: 0,
    lastActive: '6 days ago',
    registrationDate: '2024-01-05',
  },
  {
    id: 39,
    name: 'Karan Joshi',
    email: 'karan.joshi@email.com',
    phone: '+91 32109 33333',
    avatar: null,
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    experience: '5-10 years',
    currentRole: 'DevOps Lead',
    skills: ['Kubernetes', 'Docker', 'CI/CD', 'Terraform', 'GCP'],
    education: { degree: 'M.Tech', university: 'BITS Pilani', year: 2016 },
    deletionInfo: {
      reason: 'data_retention',
      deletedBy: 'System',
      deletedOn: '2024-01-12',
      daysSinceDeletion: 11,
      deletionType: 'scheduled',
      retentionDays: 7,
      daysRemaining: -4, // Already scheduled for permanent deletion
      description: 'Data retention period expired. Scheduled for permanent deletion.',
      adminNotes: 'Account inactive for 2 years. Retention policy triggered. Will be permanently deleted in 3 days.',
      canRestore: false,
      dataBackupExists: true,
    },
    history: [
      { date: '2022-01-01', action: 'Account Created', by: 'System', details: 'User registered' },
      { date: '2022-03-15', action: 'Last Active', by: 'Karan Joshi', details: 'Last login' },
      { date: '2024-01-05', action: 'Retention Check', by: 'System', details: 'Retention period expired' },
      { date: '2024-01-12', action: 'Scheduled Deletion', by: 'System', details: 'Permanent deletion scheduled' },
    ],
    applicationsCount: 67,
    interviewsAttended: 22,
    lastActive: '11 days ago',
    registrationDate: '2022-01-01',
  },
  {
    id: 40,
    name: 'Neha Gupta',
    email: 'neha.gupta@email.com',
    phone: '+91 21098 22222',
    avatar: null,
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    experience: '0-2 years',
    currentRole: 'Content Writer',
    skills: ['Content Writing', 'Copywriting', 'SEO Writing', 'Editing'],
    education: { degree: 'M.A. English', university: 'Calcutta University', year: 2023 },
    deletionInfo: {
      reason: 'fraud_detected',
      deletedBy: 'Senior Admin',
      deletedOn: '2024-01-08',
      daysSinceDeletion: 15,
      deletionType: 'hard',
      retentionDays: 0,
      daysRemaining: 0,
      description: 'Fraudulent activity detected. Account permanently deleted.',
      adminNotes: 'Fake certifications and work history. Identity theft suspected. All data deleted.',
      canRestore: false,
      dataBackupExists: false,
    },
    history: [
      { date: '2023-12-10', action: 'Account Created', by: 'System', details: 'Registration' },
      { date: '2024-01-05', action: 'Fraud Alert', by: 'System', details: 'Suspicious documents detected' },
      { date: '2024-01-07', action: 'Investigation', by: 'Senior Admin', details: 'Fraud confirmed' },
      { date: '2024-01-08', action: 'Hard Deleted', by: 'Senior Admin', details: 'Fraudulent account removed' },
    ],
    applicationsCount: 15,
    interviewsAttended: 5,
    lastActive: '15 days ago',
    registrationDate: '2023-12-10',
  },
];

// Calculate statistics
const calculateStats = (jobseekers) => {
  const total = jobseekers.length;
  const softDeleted = jobseekers.filter(j => j.deletionInfo.deletionType === 'soft').length;
  const hardDeleted = jobseekers.filter(j => j.deletionInfo.deletionType === 'hard').length;
  const scheduled = jobseekers.filter(j => j.deletionInfo.deletionType === 'scheduled').length;
  
  const canRestore = jobseekers.filter(j => j.deletionInfo.canRestore).length;
  const avgDaysSinceDeletion = Math.round(jobseekers.reduce((sum, j) => sum + j.deletionInfo.daysSinceDeletion, 0) / total);

  return { total, softDeleted, hardDeleted, scheduled, canRestore, avgDaysSinceDeletion };
};

// ============================================================
// DELETION DETAILS DIALOG
// ============================================================

const DeletionDetailsDialog = ({ open, onClose, jobseeker, onAction }) => {
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  if (!jobseeker) return null;

  const handleAction = () => {
    onAction(jobseeker, action, { adminNotes });
    setAction(null);
    setAdminNotes('');
    onClose();
  };

  const reasonInfo = deletionReasons[jobseeker.deletionInfo.reason];
  const Icon = reasonInfo?.icon || DeleteIcon;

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
                Deletion Details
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
        {/* Deletion Type Alert */}
        {jobseeker.deletionInfo.deletionType === 'hard' && (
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
              Hard Deleted: All data permanently erased. Cannot be restored.
            </Typography>
          </Alert>
        )}

        {jobseeker.deletionInfo.deletionType === 'scheduled' && (
          <Alert 
            severity="warning" 
            sx={{ 
              mb: 3,
              background: 'rgba(249, 115, 22, 0.1)',
              border: '1px solid rgba(249, 115, 22, 0.3)',
              color: '#fff',
              '& .MuiAlert-icon': { color: '#f97316' },
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Scheduled Deletion: Will be permanently deleted in {Math.abs(jobseeker.deletionInfo.daysRemaining)} days
            </Typography>
          </Alert>
        )}

        {/* Deletion Information */}
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Deletion Reason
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
                {jobseeker.deletionInfo.description}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Deletion Type
              </Typography>
              <Typography variant="body2" sx={{ 
                color: jobseeker.deletionInfo.deletionType === 'hard' ? '#ef4444' : 
                       jobseeker.deletionInfo.deletionType === 'scheduled' ? '#f97316' : '#fbbf24', 
                fontWeight: 600, 
                mb: 2,
                textTransform: 'uppercase',
              }}>
                {jobseeker.deletionInfo.deletionType}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Days Since Deletion
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                {jobseeker.deletionInfo.daysSinceDeletion} days
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Deleted By
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Avatar sx={{ width: 24, height: 24, bgcolor: '#667eea', fontSize: '0.75rem' }}>
                  {jobseeker.deletionInfo.deletedBy.charAt(0)}
                </Avatar>
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  {jobseeker.deletionInfo.deletedBy}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Deleted On
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(jobseeker.deletionInfo.deletedOn).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
            </Grid>
            {jobseeker.deletionInfo.retentionDays > 0 && (
              <>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Retention Period
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fbbf24', fontWeight: 600, mb: 2 }}>
                    {jobseeker.deletionInfo.retentionDays} days
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Days Remaining
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: jobseeker.deletionInfo.daysRemaining <= 7 ? '#ef4444' : '#fff', 
                    fontWeight: 600, 
                    mb: 2 
                  }}>
                    {jobseeker.deletionInfo.daysRemaining > 0 ? jobseeker.deletionInfo.daysRemaining : 0} days
                  </Typography>
                </Grid>
              </>
            )}
            <Grid item xs={12}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Admin Notes
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                {jobseeker.deletionInfo.adminNotes}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {jobseeker.deletionInfo.canRestore && (
                  <Chip
                    label="Can Restore"
                    size="small"
                    icon={<RestoreIcon />}
                    sx={{
                      bgcolor: 'rgba(34, 197, 94, 0.2)',
                      color: '#22c55e',
                      border: '1px solid #22c55e',
                      fontWeight: 600,
                    }}
                  />
                )}
                {jobseeker.deletionInfo.dataBackupExists && (
                  <Chip
                    label="Backup Exists"
                    size="small"
                    icon={<StorageIcon />}
                    sx={{
                      bgcolor: 'rgba(59, 130, 246, 0.2)',
                      color: '#3b82f6',
                      border: '1px solid #3b82f6',
                      fontWeight: 600,
                    }}
                  />
                )}
                {!jobseeker.deletionInfo.canRestore && (
                  <Chip
                    label="PERMANENT"
                    size="small"
                    icon={<PermanentDeleteIcon />}
                    sx={{
                      bgcolor: 'rgba(153, 27, 27, 0.2)',
                      color: '#991b1b',
                      border: '1px solid #991b1b',
                      fontWeight: 700,
                    }}
                  />
                )}
              </Box>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Deletion History */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Deletion History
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
                  <TimelineDot sx={{ bgcolor: event.action.includes('Deleted') ? '#ef4444' : '#667eea' }} />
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
                    {event.details}
                  </Typography>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </InfoCard>

        {/* Action Selection */}
        {action && (
          <InfoCard>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'restore' && 'Restore Account'}
              {action === 'permanent_delete' && 'Permanent Deletion'}
            </Typography>

            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'permanent_delete' ? 'Reason for Permanent Deletion *' : 'Admin Notes (Optional)'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required={action === 'permanent_delete'}
              placeholder={
                action === 'restore' ? 'Add notes about restoration...' :
                'Reason for permanent deletion...'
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
            disabled={action === 'permanent_delete' && !adminNotes}
            sx={{
              background: 
                action === 'restore' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
              '&:hover': {
                background: 
                  action === 'restore' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
              },
            }}
          >
            Confirm {action === 'restore' ? 'Restore' : 'Permanent Deletion'}
          </Button>
        ) : (
          <>
            {jobseeker.deletionInfo.canRestore && (
              <Button
                variant="contained"
                startIcon={<RestoreIcon />}
                onClick={() => setAction('restore')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  },
                }}
              >
                Restore Account
              </Button>
            )}
            {jobseeker.deletionInfo.deletionType !== 'hard' && (
              <Button
                variant="contained"
                startIcon={<PermanentDeleteIcon />}
                onClick={() => setAction('permanent_delete')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
                  },
                }}
              >
                Permanent Delete
              </Button>
            )}
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const DeletedJobseekers = () => {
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
    deletionReason: [],
    deletionType: 'all', // all, soft, hard, scheduled
    experienceLevel: [],
    location: '',
    canRestore: 'all', // all, yes, no
    dataBackup: 'all', // all, yes, no
    deletionDate: 'all', // all, recent (0-7), medium (8-30), old (31+)
  });

  const stats = calculateStats(mockDeletedJobseekers);

  // Filtering & Search Logic
  const filteredJobseekers = useMemo(() => {
    return mockDeletedJobseekers.filter(jobseeker => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        jobseeker.name.toLowerCase().includes(searchLower) ||
        jobseeker.email.toLowerCase().includes(searchLower) ||
        jobseeker.phone.includes(searchQuery);

      if (!matchesSearch) return false;

      // Deletion reason filter
      if (filters.deletionReason.length > 0 && !filters.deletionReason.includes(jobseeker.deletionInfo.reason)) {
        return false;
      }

      // Deletion type filter
      if (filters.deletionType !== 'all' && jobseeker.deletionInfo.deletionType !== filters.deletionType) {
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

      // Can restore filter
      if (filters.canRestore !== 'all') {
        if (filters.canRestore === 'yes' && !jobseeker.deletionInfo.canRestore) return false;
        if (filters.canRestore === 'no' && jobseeker.deletionInfo.canRestore) return false;
      }

      // Data backup filter
      if (filters.dataBackup !== 'all') {
        if (filters.dataBackup === 'yes' && !jobseeker.deletionInfo.dataBackupExists) return false;
        if (filters.dataBackup === 'no' && jobseeker.deletionInfo.dataBackupExists) return false;
      }

      // Deletion date filter
      if (filters.deletionDate !== 'all') {
        if (filters.deletionDate === 'recent' && jobseeker.deletionInfo.daysSinceDeletion > 7) return false;
        if (filters.deletionDate === 'medium' && (jobseeker.deletionInfo.daysSinceDeletion <= 7 || jobseeker.deletionInfo.daysSinceDeletion > 30)) return false;
        if (filters.deletionDate === 'old' && jobseeker.deletionInfo.daysSinceDeletion <= 30) return false;
      }

      return true;
    });
  }, [mockDeletedJobseekers, searchQuery, filters]);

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
      restore: `✅ ${jobseeker.name} restored successfully`,
      permanent_delete: `🗑️ ${jobseeker.name} permanently deleted`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'permanent_delete' ? 'error' : 'success' 
    });
  };

  const handleBulkRestore = () => {
    console.log('Bulk restoring:', selected);
    setSnackbar({ 
      open: true, 
      message: `✅ Restored ${selected.length} jobseekers`, 
      severity: 'success' 
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredJobseekers.length} deleted jobseekers to ${format}`);
    setSnackbar({ 
      open: true, 
      message: `📥 Exporting to ${format.toUpperCase()}...`, 
      severity: 'info' 
    });
    setAnchorEl(null);
  };

  // Get status badge
  const getStatusBadge = (deletionInfo) => {
    if (deletionInfo.deletionType === 'hard') {
      return <StatusBadge label="HARD DELETED" status="hard_deleted" size="small" icon={<PermanentDeleteIcon />} />;
    } else if (deletionInfo.deletionType === 'scheduled') {
      return <StatusBadge label="Scheduled" status="scheduled_deletion" size="small" icon={<ScheduleIcon />} />;
    } else if (deletionInfo.daysRemaining <= 7) {
      return <StatusBadge label="Expiring Soon" status="retention_expired" size="small" icon={<TimerIcon />} />;
    }
    return <StatusBadge label="Soft Deleted" status="soft_deleted" size="small" />;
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
                  Total Deleted
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <DeleteIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Soft Deleted
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.softDeleted}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <FolderDeleteIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Hard Deleted
                </Typography>
                <Typography variant="h4" sx={{ color: '#991b1b', fontWeight: 700 }}>
                  {stats.hardDeleted}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(153, 27, 27, 0.2)', width: 56, height: 56 }}>
                <PermanentDeleteIcon sx={{ color: '#991b1b', fontSize: 28 }} />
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
                  Scheduled
                </Typography>
                <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 700 }}>
                  {stats.scheduled}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(249, 115, 22, 0.2)', width: 56, height: 56 }}>
                <ScheduleIcon sx={{ color: '#f97316', fontSize: 28 }} />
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
                  Can Restore
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.canRestore}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <RestoreIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Avg Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgDaysSinceDeletion}d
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Deletion Reason</InputLabel>
              <StyledSelect
                multiple
                value={filters.deletionReason}
                onChange={(e) => setFilters({ ...filters, deletionReason: e.target.value })}
                label="Deletion Reason"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.entries(deletionReasons).map(([key, reason]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.deletionReason.includes(key)} />
                    <ListItemText primary={reason.label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Deletion Type</InputLabel>
              <StyledSelect
                value={filters.deletionType}
                onChange={(e) => setFilters({ ...filters, deletionType: e.target.value })}
                label="Deletion Type"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="soft" sx={{ color: '#fff' }}>Soft Deleted</MenuItem>
                <MenuItem value="hard" sx={{ color: '#fff' }}>Hard Deleted</MenuItem>
                <MenuItem value="scheduled" sx={{ color: '#fff' }}>Scheduled</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Can Restore</InputLabel>
              <StyledSelect
                value={filters.canRestore}
                onChange={(e) => setFilters({ ...filters, canRestore: e.target.value })}
                label="Can Restore"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="yes" sx={{ color: '#fff' }}>Yes</MenuItem>
                <MenuItem value="no" sx={{ color: '#fff' }}>No</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Data Backup</InputLabel>
              <StyledSelect
                value={filters.dataBackup}
                onChange={(e) => setFilters({ ...filters, dataBackup: e.target.value })}
                label="Data Backup"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="yes" sx={{ color: '#fff' }}>Exists</MenuItem>
                <MenuItem value="no" sx={{ color: '#fff' }}>None</MenuItem>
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
                  deletionReason: [],
                  deletionType: 'all',
                  experienceLevel: [],
                  location: '',
                  canRestore: 'all',
                  dataBackup: 'all',
                  deletionDate: 'all',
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
            startIcon={<RestoreIcon />}
            onClick={handleBulkRestore}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' },
            }}
          >
            Restore ({selected.length})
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
              <TableCell sx={{ fontWeight: 600 }}>Deletion Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Since</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Retention</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedJobseekers.map((jobseeker) => {
              const reasonInfo = deletionReasons[jobseeker.deletionInfo.reason];
              const Icon = reasonInfo?.icon || DeleteIcon;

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
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          By {jobseeker.deletionInfo.deletedBy}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#ef4444', fontWeight: 600 }}>
                      {jobseeker.deletionInfo.daysSinceDeletion} days
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ 
                      color: jobseeker.deletionInfo.deletionType === 'hard' ? '#991b1b' :
                             jobseeker.deletionInfo.deletionType === 'scheduled' ? '#f97316' : '#fbbf24',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      fontSize: '0.75rem',
                    }}>
                      {jobseeker.deletionInfo.deletionType}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {jobseeker.deletionInfo.retentionDays > 0 ? (
                      <Box>
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                          {jobseeker.deletionInfo.daysRemaining > 0 ? jobseeker.deletionInfo.daysRemaining : 0}d left
                        </Typography>
                        <LinearProgress 
                          variant="determinate" 
                          value={Math.max(0, (jobseeker.deletionInfo.daysRemaining / jobseeker.deletionInfo.retentionDays) * 100)}
                          sx={{
                            height: 4,
                            borderRadius: 2,
                            mt: 0.5,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: jobseeker.deletionInfo.daysRemaining <= 7 ? '#ef4444' : '#fbbf24',
                            },
                          }}
                        />
                      </Box>
                    ) : (
                      <Typography variant="caption" sx={{ color: '#999' }}>N/A</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(jobseeker.deletionInfo)}
                  </TableCell>
                  <TableCell>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(jobseeker)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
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
          const reasonInfo = deletionReasons[jobseeker.deletionInfo.reason];
          const Icon = reasonInfo?.icon || DeleteIcon;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={jobseeker.id}>
              <GridCard sx={{ position: 'relative' }}>
                <DeletionIndicator type={jobseeker.deletionInfo.deletionType} />
                
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                  <Checkbox
                    checked={selected.includes(jobseeker.id)}
                    onChange={() => handleSelectOne(jobseeker.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  {getStatusBadge(jobseeker.deletionInfo)}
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
                      Days Since
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 600 }}>
                      {jobseeker.deletionInfo.daysSinceDeletion} days
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Deletion Type
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      color: jobseeker.deletionInfo.deletionType === 'hard' ? '#991b1b' :
                             jobseeker.deletionInfo.deletionType === 'scheduled' ? '#f97316' : '#fbbf24',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                    }}>
                      {jobseeker.deletionInfo.deletionType}
                    </Typography>
                  </Box>
                  {jobseeker.deletionInfo.retentionDays > 0 && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Days Remaining
                      </Typography>
                      <Typography variant="caption" sx={{ 
                        color: jobseeker.deletionInfo.daysRemaining <= 7 ? '#ef4444' : '#fff', 
                        fontWeight: 600 
                      }}>
                        {jobseeker.deletionInfo.daysRemaining > 0 ? jobseeker.deletionInfo.daysRemaining : 0}d
                      </Typography>
                    </Box>
                  )}
                  {jobseeker.deletionInfo.canRestore && (
                    <Box sx={{ textAlign: 'center', mt: 1 }}>
                      <Chip
                        label="Can Restore"
                        size="small"
                        icon={<RestoreIcon />}
                        sx={{
                          fontSize: '0.7rem',
                          bgcolor: 'rgba(34, 197, 94, 0.2)',
                          color: '#22c55e',
                          border: '1px solid #22c55e',
                          fontWeight: 600,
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
                  {jobseeker.deletionInfo.canRestore && (
                    <Button
                      size="small"
                      startIcon={<RestoreIcon />}
                      onClick={() => {
                        setSelectedJobseeker(jobseeker);
                        handleAction(jobseeker, 'restore', {});
                      }}
                      sx={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                        '&:hover': { background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' },
                      }}
                      variant="contained"
                    >
                      Restore
                    </Button>
                  )}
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
          Deleted Jobseekers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage deleted jobseeker accounts and data retention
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

      {/* Deletion Details Dialog */}
      <DeletionDetailsDialog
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
            background: theme => ({
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            })[snackbar.severity],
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

export default DeletedJobseekers;