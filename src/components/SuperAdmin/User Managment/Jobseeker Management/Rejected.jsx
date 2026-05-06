/**
 * ============================================================
 * ❌ REJECTED JOBSEEKERS - SUPER ADMIN PAGE
 * ============================================================
 * View and manage jobseekers whose applications were rejected:
 * - Complete list of rejected jobseekers
 * - Rejection reasons and detailed notes
 * - Review and reconsider capabilities
 * - Appeal management system
 * - Permanent ban or reinstate options
 * - Advanced filtering and search
 * - Rejection history and audit trail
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
  Cancel as CancelIcon,
  CheckCircle as ReconsiderIcon,
  Block as BlockIcon,
  Gavel as GavelIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Report as ReportIcon,
  Flag as FlagIcon,
  History as HistoryIcon,
  Comment as CommentIcon,
  Person as PersonIcon,
  Event as EventIcon,
  DeleteForever as PermanentBanIcon,
  Restore as RestoreIcon,
  Info as InfoIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  AdminPanelSettings as AdminIcon,
  Description as DocIcon,
  Security as SecurityIcon,
  Verified as VerifiedIcon,
  RemoveCircle as RemoveIcon,
  AddCircle as AddCircleIcon,
  Schedule as ScheduleIcon,
  NotificationsActive as NotificationIcon,
  People as PeopleIcon,
  TrendingDown as TrendingDownIcon,
  Assignment as AssignmentIcon,
  Folder as FolderIcon,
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
    rejected: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    permanent_ban: { bg: 'rgba(153, 27, 27, 0.2)', border: '#991b1b', text: '#991b1b' },
    appeal_pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    under_review: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
  };

  const colors = statusColors[status] || statusColors.rejected;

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

const RejectionIndicator = styled(Box)(({ severity }) => {
  const colors = {
    high: '#991b1b', // Dark red for permanent ban
    medium: '#ef4444', // Red for rejected
    low: '#fbbf24', // Yellow for minor issues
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
// REJECTION REASONS & TYPES
// ============================================================

const rejectionReasons = {
  fake_documents: {
    label: 'Fake/Forged Documents',
    icon: SecurityIcon,
    color: '#991b1b',
    severity: 'high',
    description: 'Submitted fraudulent or forged documents',
  },
  failed_verification: {
    label: 'Failed Verification',
    icon: VerifiedIcon,
    color: '#ef4444',
    severity: 'medium',
    description: 'Could not verify provided information',
  },
  incomplete_profile: {
    label: 'Incomplete Profile',
    icon: PersonIcon,
    color: '#fbbf24',
    severity: 'low',
    description: 'Profile does not meet minimum requirements',
  },
  policy_violation: {
    label: 'Policy Violation',
    icon: GavelIcon,
    color: '#ef4444',
    severity: 'medium',
    description: 'Violated platform terms and conditions',
  },
  duplicate_account: {
    label: 'Duplicate Account',
    icon: PeopleIcon,
    color: '#ef4444',
    severity: 'medium',
    description: 'Multiple accounts detected for same user',
  },
  suspicious_activity: {
    label: 'Suspicious Activity',
    icon: WarningIcon,
    color: '#991b1b',
    severity: 'high',
    description: 'Unusual or suspicious behavior detected',
  },
  invalid_credentials: {
    label: 'Invalid Credentials',
    icon: DocIcon,
    color: '#fbbf24',
    severity: 'low',
    description: 'Credentials do not match requirements',
  },
  age_restriction: {
    label: 'Age Restriction',
    icon: InfoIcon,
    color: '#fbbf24',
    severity: 'low',
    description: 'Does not meet minimum age requirement',
  },
  spam_behavior: {
    label: 'Spam Behavior',
    icon: BlockIcon,
    color: '#ef4444',
    severity: 'medium',
    description: 'Engaging in spam or automated activity',
  },
  fraudulent_experience: {
    label: 'Fraudulent Experience',
    icon: WorkIcon,
    color: '#991b1b',
    severity: 'high',
    description: 'False or exaggerated work experience claims',
  },
};

// ============================================================
// MOCK DATA - REJECTED JOBSEEKERS
// ============================================================

const mockRejectedJobseekers = [
  {
    id: 25,
    name: 'Rahul Verma',
    email: 'rahul.verma@email.com',
    phone: '+91 98765 11111',
    avatar: null,
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Software Developer',
    skills: ['React', 'Node.js', 'MongoDB'],
    education: { degree: 'B.Tech', university: 'Mumbai University', year: 2020 },
    rejectionInfo: {
      reason: 'fake_documents',
      rejectedBy: 'Senior Admin',
      rejectedOn: '2024-01-10',
      daysSinceRejection: 13,
      severity: 'high',
      description: 'Submitted fake degree certificate. University verification failed.',
      adminNotes: 'Cross-checked with university. No such student record exists. Permanent ban recommended.',
      appealStatus: null,
      canAppeal: false,
      permanentBan: true,
    },
    history: [
      { date: '2024-01-05', action: 'Application Submitted', by: 'System', details: 'Initial registration completed' },
      { date: '2024-01-08', action: 'Document Review', by: 'Admin User', details: 'Started verification process' },
      { date: '2024-01-09', action: 'Verification Failed', by: 'Admin User', details: 'Could not verify degree certificate' },
      { date: '2024-01-10', action: 'Application Rejected', by: 'Senior Admin', details: 'Fake documents detected' },
    ],
    applicationsCount: 15,
    interviewsAttended: 2,
    lastActive: '13 days ago',
    registrationDate: '2024-01-05',
  },
  {
    id: 26,
    name: 'Sneha Patel',
    email: 'sneha.patel@email.com',
    phone: '+91 87654 22222',
    avatar: null,
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Graduate',
    skills: ['Python', 'Django', 'SQL'],
    education: { degree: 'B.E.', university: 'Gujarat University', year: 2024 },
    rejectionInfo: {
      reason: 'incomplete_profile',
      rejectedBy: 'Admin User',
      rejectedOn: '2024-01-18',
      daysSinceRejection: 5,
      severity: 'low',
      description: 'Profile does not meet minimum completion requirements (45%).',
      adminNotes: 'Missing work samples, projects, and references. Can reapply after profile completion.',
      appealStatus: 'pending',
      canAppeal: true,
      permanentBan: false,
    },
    history: [
      { date: '2024-01-15', action: 'Application Submitted', by: 'System', details: 'Initial registration' },
      { date: '2024-01-17', action: 'Profile Review', by: 'Admin User', details: 'Found profile incomplete' },
      { date: '2024-01-18', action: 'Application Rejected', by: 'Admin User', details: 'Profile completion below 50%' },
      { date: '2024-01-20', action: 'Appeal Submitted', by: 'Sneha Patel', details: 'Requested reconsideration' },
    ],
    applicationsCount: 3,
    interviewsAttended: 0,
    lastActive: '5 days ago',
    registrationDate: '2024-01-15',
  },
  {
    id: 27,
    name: 'Vikram Malhotra',
    email: 'vikram.malhotra@email.com',
    phone: '+91 76543 33333',
    avatar: null,
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Project Manager',
    skills: ['Agile', 'Scrum', 'JIRA', 'Leadership'],
    education: { degree: 'MBA', university: 'IIM Lucknow', year: 2016 },
    rejectionInfo: {
      reason: 'policy_violation',
      rejectedBy: 'Senior Admin',
      rejectedOn: '2024-01-12',
      daysSinceRejection: 11,
      severity: 'medium',
      description: 'Multiple complaints of unprofessional behavior in interviews.',
      adminNotes: 'Three separate complaints from employers. Inappropriate conduct during video interviews.',
      appealStatus: 'rejected',
      canAppeal: false,
      permanentBan: true,
    },
    history: [
      { date: '2023-12-20', action: 'Application Approved', by: 'Admin User', details: 'Initial verification passed' },
      { date: '2024-01-05', action: 'Complaint Received', by: 'System', details: 'First employer complaint' },
      { date: '2024-01-08', action: 'Investigation Started', by: 'Senior Admin', details: 'Reviewing complaints' },
      { date: '2024-01-12', action: 'Application Rejected', by: 'Senior Admin', details: 'Policy violation confirmed' },
      { date: '2024-01-14', action: 'Appeal Rejected', by: 'Super Admin', details: 'Multiple violations confirmed' },
    ],
    applicationsCount: 28,
    interviewsAttended: 12,
    lastActive: '11 days ago',
    registrationDate: '2023-12-15',
  },
  {
    id: 28,
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 65432 44444',
    avatar: null,
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    experience: '0-2 years',
    currentRole: 'UI Designer',
    skills: ['Figma', 'Adobe XD', 'Illustrator'],
    education: { degree: 'B.Des', university: 'NID', year: 2023 },
    rejectionInfo: {
      reason: 'failed_verification',
      rejectedBy: 'Admin User',
      rejectedOn: '2024-01-16',
      daysSinceRejection: 7,
      severity: 'medium',
      description: 'Could not verify employment history with previous employer.',
      adminNotes: 'Previous employer did not confirm employment. Waiting for additional documentation.',
      appealStatus: 'under_review',
      canAppeal: true,
      permanentBan: false,
    },
    history: [
      { date: '2024-01-10', action: 'Application Submitted', by: 'System', details: 'Profile created' },
      { date: '2024-01-13', action: 'Verification Started', by: 'Admin User', details: 'Document review initiated' },
      { date: '2024-01-15', action: 'Verification Failed', by: 'Admin User', details: 'Employment verification pending' },
      { date: '2024-01-16', action: 'Application Rejected', by: 'Admin User', details: 'Could not verify experience' },
      { date: '2024-01-18', action: 'Appeal Filed', by: 'Priya Sharma', details: 'Submitted additional documents' },
      { date: '2024-01-19', action: 'Under Review', by: 'Senior Admin', details: 'Reviewing appeal with new docs' },
    ],
    applicationsCount: 7,
    interviewsAttended: 2,
    lastActive: '7 days ago',
    registrationDate: '2024-01-10',
  },
  {
    id: 29,
    name: 'Arjun Reddy',
    email: 'arjun.reddy@email.com',
    phone: '+91 54321 55555',
    avatar: null,
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Data Analyst',
    skills: ['Python', 'SQL', 'Tableau', 'Excel'],
    education: { degree: 'M.Sc Statistics', university: 'Osmania University', year: 2021 },
    rejectionInfo: {
      reason: 'duplicate_account',
      rejectedBy: 'Admin User',
      rejectedOn: '2024-01-14',
      daysSinceRejection: 9,
      severity: 'medium',
      description: 'Multiple accounts detected with same credentials.',
      adminNotes: 'User has two other accounts. Claimed it was a mistake. Account merged, this one rejected.',
      appealStatus: null,
      canAppeal: true,
      permanentBan: false,
    },
    history: [
      { date: '2024-01-10', action: 'Account Created', by: 'System', details: 'Third account registered' },
      { date: '2024-01-12', action: 'Duplicate Detected', by: 'System', details: 'Automated duplicate check flagged' },
      { date: '2024-01-13', action: 'Investigation', by: 'Admin User', details: 'Reviewing multiple accounts' },
      { date: '2024-01-14', action: 'Application Rejected', by: 'Admin User', details: 'Duplicate account confirmed' },
    ],
    applicationsCount: 5,
    interviewsAttended: 1,
    lastActive: '9 days ago',
    registrationDate: '2024-01-10',
  },
  {
    id: 30,
    name: 'Meera Joshi',
    email: 'meera.joshi@email.com',
    phone: '+91 43210 66666',
    avatar: null,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Content Writer',
    skills: ['Content Writing', 'SEO', 'Blogging'],
    education: { degree: 'B.A. English', university: 'Pune University', year: 2024 },
    rejectionInfo: {
      reason: 'age_restriction',
      rejectedBy: 'Admin User',
      rejectedOn: '2024-01-20',
      daysSinceRejection: 3,
      severity: 'low',
      description: 'Does not meet minimum age requirement of 18 years.',
      adminNotes: 'Date of birth shows candidate is 17 years old. Can reapply after turning 18.',
      appealStatus: null,
      canAppeal: false,
      permanentBan: false,
    },
    history: [
      { date: '2024-01-19', action: 'Application Submitted', by: 'System', details: 'Registration completed' },
      { date: '2024-01-20', action: 'Age Verification', by: 'Admin User', details: 'Checked date of birth' },
      { date: '2024-01-20', action: 'Application Rejected', by: 'Admin User', details: 'Below minimum age' },
    ],
    applicationsCount: 2,
    interviewsAttended: 0,
    lastActive: '3 days ago',
    registrationDate: '2024-01-19',
  },
  {
    id: 31,
    name: 'Karthik Narayanan',
    email: 'karthik.n@email.com',
    phone: '+91 32109 77777',
    avatar: null,
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    experience: '5-10 years',
    currentRole: 'DevOps Engineer',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
    education: { degree: 'B.E.', university: 'Anna University', year: 2015 },
    rejectionInfo: {
      reason: 'fraudulent_experience',
      rejectedBy: 'Senior Admin',
      rejectedOn: '2024-01-08',
      daysSinceRejection: 15,
      severity: 'high',
      description: 'Exaggerated experience claims. Actual experience is 2 years, claimed 8 years.',
      adminNotes: 'Previous employers confirmed only 2 years of work. Resume showed 8 years. Permanent ban.',
      appealStatus: 'rejected',
      canAppeal: false,
      permanentBan: true,
    },
    history: [
      { date: '2024-01-02', action: 'Application Submitted', by: 'System', details: 'Profile created' },
      { date: '2024-01-04', action: 'Verification Started', by: 'Admin User', details: 'Experience verification' },
      { date: '2024-01-06', action: 'Discrepancy Found', by: 'Admin User', details: 'Experience mismatch detected' },
      { date: '2024-01-08', action: 'Application Rejected', by: 'Senior Admin', details: 'Fraudulent experience confirmed' },
      { date: '2024-01-10', action: 'Appeal Filed', by: 'Karthik Narayanan', details: 'Claimed honest mistake' },
      { date: '2024-01-12', action: 'Appeal Rejected', by: 'Super Admin', details: 'Evidence confirms fraud' },
    ],
    applicationsCount: 32,
    interviewsAttended: 8,
    lastActive: '15 days ago',
    registrationDate: '2024-01-02',
  },
  {
    id: 32,
    name: 'Divya Singh',
    email: 'divya.singh@email.com',
    phone: '+91 21098 88888',
    avatar: null,
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    experience: '0-2 years',
    currentRole: 'Marketing Coordinator',
    skills: ['Digital Marketing', 'Social Media', 'Analytics'],
    education: { degree: 'BBA', university: 'Rajasthan University', year: 2023 },
    rejectionInfo: {
      reason: 'spam_behavior',
      rejectedBy: 'Admin User',
      rejectedOn: '2024-01-17',
      daysSinceRejection: 6,
      severity: 'medium',
      description: 'Sent 100+ applications in 2 days. Spam behavior detected.',
      adminNotes: 'Automated application submission detected. Warning issued first, continued behavior led to rejection.',
      appealStatus: 'pending',
      canAppeal: true,
      permanentBan: false,
    },
    history: [
      { date: '2024-01-10', action: 'Account Created', by: 'System', details: 'Registration completed' },
      { date: '2024-01-12', action: 'Spam Detected', by: 'System', details: 'High volume of applications flagged' },
      { date: '2024-01-14', action: 'Warning Issued', by: 'Admin User', details: 'Email sent about spam policy' },
      { date: '2024-01-16', action: 'Continued Spam', by: 'System', details: 'Another 50+ applications in one day' },
      { date: '2024-01-17', action: 'Application Rejected', by: 'Admin User', details: 'Spam behavior persisted' },
      { date: '2024-01-19', action: 'Appeal Submitted', by: 'Divya Singh', details: 'Claims genuine interest' },
    ],
    applicationsCount: 157,
    interviewsAttended: 3,
    lastActive: '6 days ago',
    registrationDate: '2024-01-10',
  },
];

// Calculate statistics
const calculateStats = (jobseekers) => {
  const total = jobseekers.length;
  const permanentBans = jobseekers.filter(j => j.rejectionInfo.permanentBan).length;
  const appealsUnderReview = jobseekers.filter(j => j.rejectionInfo.appealStatus === 'under_review').length;
  const appealsPending = jobseekers.filter(j => j.rejectionInfo.appealStatus === 'pending').length;
  
  const avgDaysSinceRejection = Math.round(jobseekers.reduce((sum, j) => sum + j.rejectionInfo.daysSinceRejection, 0) / total);
  const canReapply = jobseekers.filter(j => !j.rejectionInfo.permanentBan).length;

  return { total, permanentBans, appealsUnderReview, appealsPending, avgDaysSinceRejection, canReapply };
};

// ============================================================
// REJECTION DETAILS DIALOG
// ============================================================

const RejectionDetailsDialog = ({ open, onClose, jobseeker, onAction }) => {
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  if (!jobseeker) return null;

  const handleAction = () => {
    onAction(jobseeker, action, { adminNotes });
    setAction(null);
    setAdminNotes('');
    onClose();
  };

  const reasonInfo = rejectionReasons[jobseeker.rejectionInfo.reason];
  const Icon = reasonInfo?.icon || CancelIcon;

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
                Rejection Details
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
        {jobseeker.rejectionInfo.severity === 'high' && (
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
              {jobseeker.rejectionInfo.permanentBan && ' - Permanent Ban Applied'}
            </Typography>
          </Alert>
        )}

        {/* Rejection Information */}
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Rejection Reason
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
                {jobseeker.rejectionInfo.description}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Days Since Rejection
              </Typography>
              <Typography variant="body2" sx={{ color: '#ef4444', fontWeight: 600, mb: 2 }}>
                {jobseeker.rejectionInfo.daysSinceRejection} days
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Appeal Status
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {jobseeker.rejectionInfo.appealStatus ? (
                  <Chip
                    label={jobseeker.rejectionInfo.appealStatus.replace('_', ' ').toUpperCase()}
                    size="small"
                    sx={{
                      bgcolor: jobseeker.rejectionInfo.appealStatus === 'under_review' ? 'rgba(59, 130, 246, 0.2)' :
                              jobseeker.rejectionInfo.appealStatus === 'pending' ? 'rgba(251, 191, 36, 0.2)' :
                              'rgba(239, 68, 68, 0.2)',
                      color: jobseeker.rejectionInfo.appealStatus === 'under_review' ? '#3b82f6' :
                             jobseeker.rejectionInfo.appealStatus === 'pending' ? '#fbbf24' :
                             '#ef4444',
                      border: `1px solid ${jobseeker.rejectionInfo.appealStatus === 'under_review' ? '#3b82f6' :
                                          jobseeker.rejectionInfo.appealStatus === 'pending' ? '#fbbf24' :
                                          '#ef4444'}`,
                      fontWeight: 600,
                    }}
                  />
                ) : 'No appeal filed'}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Rejected By
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Avatar sx={{ width: 24, height: 24, bgcolor: '#667eea', fontSize: '0.75rem' }}>
                  {jobseeker.rejectionInfo.rejectedBy.charAt(0)}
                </Avatar>
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  {jobseeker.rejectionInfo.rejectedBy}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Rejected On
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(jobseeker.rejectionInfo.rejectedOn).toLocaleDateString('en-US', {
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
                {jobseeker.rejectionInfo.adminNotes}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {jobseeker.rejectionInfo.permanentBan && (
                  <Chip
                    label="PERMANENT BAN"
                    size="small"
                    icon={<PermanentBanIcon />}
                    sx={{
                      bgcolor: 'rgba(153, 27, 27, 0.2)',
                      color: '#991b1b',
                      border: '1px solid #991b1b',
                      fontWeight: 700,
                    }}
                  />
                )}
                {jobseeker.rejectionInfo.canAppeal && (
                  <Chip
                    label="Can Appeal"
                    size="small"
                    sx={{
                      bgcolor: 'rgba(34, 197, 94, 0.2)',
                      color: '#22c55e',
                      border: '1px solid #22c55e',
                      fontWeight: 600,
                    }}
                  />
                )}
              </Box>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Rejection History */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Rejection History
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
                  <TimelineDot sx={{ bgcolor: event.action.includes('Rejected') ? '#ef4444' : '#667eea' }} />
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
            <FormLabel component="legend" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'reconsider' && 'Reconsider Application'}
              {action === 'reinstate' && 'Reinstate Account'}
              {action === 'permanent_ban' && 'Confirm Permanent Ban'}
            </FormLabel>

            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'permanent_ban' ? 'Reason for Permanent Ban *' : 'Admin Notes (Optional)'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required={action === 'permanent_ban'}
              placeholder={
                action === 'reconsider' ? 'Add notes about reconsideration decision...' :
                action === 'reinstate' ? 'Reason for reinstating account...' :
                'Reason for permanent ban...'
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
            disabled={action === 'permanent_ban' && !adminNotes}
            sx={{
              background: 
                action === 'reinstate' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                action === 'reconsider' ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' :
                'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
              '&:hover': {
                background: 
                  action === 'reinstate' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'reconsider' ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' :
                  'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
              },
            }}
          >
            Confirm {action === 'reinstate' ? 'Reinstate' : action === 'reconsider' ? 'Reconsider' : 'Permanent Ban'}
          </Button>
        ) : (
          <>
            {!jobseeker.rejectionInfo.permanentBan && (
              <>
                <Button
                  variant="contained"
                  startIcon={<RestoreIcon />}
                  onClick={() => setAction('reinstate')}
                  sx={{
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                    },
                  }}
                >
                  Reinstate
                </Button>
                <Button
                  variant="contained"
                  startIcon={<ReconsiderIcon />}
                  onClick={() => setAction('reconsider')}
                  sx={{
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                    },
                  }}
                >
                  Reconsider
                </Button>
                <Button
                  variant="contained"
                  startIcon={<PermanentBanIcon />}
                  onClick={() => setAction('permanent_ban')}
                  sx={{
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
                    },
                  }}
                >
                  Permanent Ban
                </Button>
              </>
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

const RejectedJobseekers = () => {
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
    rejectionReason: [],
    severity: [],
    experienceLevel: [],
    location: '',
    appealStatus: 'all', // all, pending, under_review, rejected, none
    permanentBan: 'all', // all, yes, no
    rejectionDate: 'all', // all, recent (0-7), medium (8-30), old (31+)
  });

  const stats = calculateStats(mockRejectedJobseekers);

  // Filtering & Search Logic
  const filteredJobseekers = useMemo(() => {
    return mockRejectedJobseekers.filter(jobseeker => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        jobseeker.name.toLowerCase().includes(searchLower) ||
        jobseeker.email.toLowerCase().includes(searchLower) ||
        jobseeker.phone.includes(searchQuery);

      if (!matchesSearch) return false;

      // Rejection reason filter
      if (filters.rejectionReason.length > 0 && !filters.rejectionReason.includes(jobseeker.rejectionInfo.reason)) {
        return false;
      }

      // Severity filter
      if (filters.severity.length > 0 && !filters.severity.includes(jobseeker.rejectionInfo.severity)) {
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

      // Appeal status filter
      if (filters.appealStatus !== 'all') {
        if (filters.appealStatus === 'none' && jobseeker.rejectionInfo.appealStatus !== null) return false;
        if (filters.appealStatus !== 'none' && jobseeker.rejectionInfo.appealStatus !== filters.appealStatus) return false;
      }

      // Permanent ban filter
      if (filters.permanentBan !== 'all') {
        if (filters.permanentBan === 'yes' && !jobseeker.rejectionInfo.permanentBan) return false;
        if (filters.permanentBan === 'no' && jobseeker.rejectionInfo.permanentBan) return false;
      }

      // Rejection date filter
      if (filters.rejectionDate !== 'all') {
        if (filters.rejectionDate === 'recent' && jobseeker.rejectionInfo.daysSinceRejection > 7) return false;
        if (filters.rejectionDate === 'medium' && (jobseeker.rejectionInfo.daysSinceRejection <= 7 || jobseeker.rejectionInfo.daysSinceRejection > 30)) return false;
        if (filters.rejectionDate === 'old' && jobseeker.rejectionInfo.daysSinceRejection <= 30) return false;
      }

      return true;
    });
  }, [mockRejectedJobseekers, searchQuery, filters]);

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
      reconsider: `🔄 Application under reconsideration for ${jobseeker.name}`,
      reinstate: `✅ ${jobseeker.name} reinstated successfully`,
      permanent_ban: `🚫 Permanent ban applied to ${jobseeker.name}`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'permanent_ban' ? 'error' : 'success' 
    });
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredJobseekers.length} rejected jobseekers to ${format}`);
    setSnackbar({ 
      open: true, 
      message: `📥 Exporting to ${format.toUpperCase()}...`, 
      severity: 'info' 
    });
    setAnchorEl(null);
  };

  // Get status badge
  const getStatusBadge = (rejectionInfo) => {
    if (rejectionInfo.permanentBan) {
      return <StatusBadge label="PERMANENT BAN" status="permanent_ban" size="small" icon={<PermanentBanIcon />} />;
    } else if (rejectionInfo.appealStatus === 'under_review') {
      return <StatusBadge label="Under Review" status="under_review" size="small" icon={<ClockIcon />} />;
    } else if (rejectionInfo.appealStatus === 'pending') {
      return <StatusBadge label="Appeal Pending" status="appeal_pending" size="small" icon={<ScheduleIcon />} />;
    }
    return <StatusBadge label="Rejected" status="rejected" size="small" />;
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
                  Total Rejected
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <CancelIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Permanent Bans
                </Typography>
                <Typography variant="h4" sx={{ color: '#991b1b', fontWeight: 700 }}>
                  {stats.permanentBans}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(153, 27, 27, 0.2)', width: 56, height: 56 }}>
                <PermanentBanIcon sx={{ color: '#991b1b', fontSize: 28 }} />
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
                  Appeals Review
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.appealsUnderReview}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <AssignmentIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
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
                  Appeals Pending
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.appealsPending}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <ScheduleIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Can Reapply
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.canReapply}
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
                  {stats.avgDaysSinceRejection}d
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Rejection Reason</InputLabel>
              <StyledSelect
                multiple
                value={filters.rejectionReason}
                onChange={(e) => setFilters({ ...filters, rejectionReason: e.target.value })}
                label="Rejection Reason"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.entries(rejectionReasons).map(([key, reason]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.rejectionReason.includes(key)} />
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Appeal Status</InputLabel>
              <StyledSelect
                value={filters.appealStatus}
                onChange={(e) => setFilters({ ...filters, appealStatus: e.target.value })}
                label="Appeal Status"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="pending" sx={{ color: '#fff' }}>Pending</MenuItem>
                <MenuItem value="under_review" sx={{ color: '#fff' }}>Under Review</MenuItem>
                <MenuItem value="rejected" sx={{ color: '#fff' }}>Rejected</MenuItem>
                <MenuItem value="none" sx={{ color: '#fff' }}>No Appeal</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Permanent Ban</InputLabel>
              <StyledSelect
                value={filters.permanentBan}
                onChange={(e) => setFilters({ ...filters, permanentBan: e.target.value })}
                label="Permanent Ban"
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
                  rejectionReason: [],
                  severity: [],
                  experienceLevel: [],
                  location: '',
                  appealStatus: 'all',
                  permanentBan: 'all',
                  rejectionDate: 'all',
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
              <TableCell sx={{ fontWeight: 600 }}>Rejection Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Since</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Appeal Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Rejected By</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedJobseekers.map((jobseeker) => {
              const reasonInfo = rejectionReasons[jobseeker.rejectionInfo.reason];
              const Icon = reasonInfo?.icon || CancelIcon;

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
                          {reasonInfo?.severity} severity
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#ef4444', fontWeight: 600 }}>
                      {jobseeker.rejectionInfo.daysSinceRejection} days
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {jobseeker.rejectionInfo.appealStatus ? (
                        <Chip
                          label={jobseeker.rejectionInfo.appealStatus.replace('_', ' ')}
                          size="small"
                          sx={{
                            fontSize: '0.7rem',
                            bgcolor: jobseeker.rejectionInfo.appealStatus === 'under_review' ? 'rgba(59, 130, 246, 0.2)' :
                                    jobseeker.rejectionInfo.appealStatus === 'pending' ? 'rgba(251, 191, 36, 0.2)' :
                                    'rgba(239, 68, 68, 0.2)',
                            color: jobseeker.rejectionInfo.appealStatus === 'under_review' ? '#3b82f6' :
                                   jobseeker.rejectionInfo.appealStatus === 'pending' ? '#fbbf24' :
                                   '#ef4444',
                          }}
                        />
                      ) : 'No appeal'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(jobseeker.rejectionInfo)}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 24, height: 24, bgcolor: '#667eea', fontSize: '0.75rem' }}>
                        {jobseeker.rejectionInfo.rejectedBy.charAt(0)}
                      </Avatar>
                      <Typography variant="caption" sx={{ color: '#fff' }}>
                        {jobseeker.rejectionInfo.rejectedBy}
                      </Typography>
                    </Box>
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
          const reasonInfo = rejectionReasons[jobseeker.rejectionInfo.reason];
          const Icon = reasonInfo?.icon || CancelIcon;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={jobseeker.id}>
              <GridCard sx={{ position: 'relative' }}>
                <RejectionIndicator severity={jobseeker.rejectionInfo.severity} />
                
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                  <Checkbox
                    checked={selected.includes(jobseeker.id)}
                    onChange={() => handleSelectOne(jobseeker.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  {getStatusBadge(jobseeker.rejectionInfo)}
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
                      Days Since Rejection
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 600 }}>
                      {jobseeker.rejectionInfo.daysSinceRejection} days
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Appeal Status
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {jobseeker.rejectionInfo.appealStatus || 'None'}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Rejected By
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {jobseeker.rejectionInfo.rejectedBy}
                    </Typography>
                  </Box>
                  {jobseeker.rejectionInfo.permanentBan && (
                    <Box sx={{ textAlign: 'center', mt: 1 }}>
                      <Chip
                        label="PERMANENT BAN"
                        size="small"
                        icon={<PermanentBanIcon />}
                        sx={{
                          fontSize: '0.7rem',
                          bgcolor: 'rgba(153, 27, 27, 0.2)',
                          color: '#991b1b',
                          border: '1px solid #991b1b',
                          fontWeight: 700,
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
          Rejected Jobseekers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage jobseekers whose applications were rejected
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

      {/* Rejection Details Dialog */}
      <RejectionDetailsDialog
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

export default RejectedJobseekers;