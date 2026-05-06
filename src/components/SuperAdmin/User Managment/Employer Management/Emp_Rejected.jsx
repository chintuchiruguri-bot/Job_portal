/**
 * ============================================================
 * ❌ REJECTED EMPLOYERS - SUPER ADMIN PAGE
 * ============================================================
 * Rejected employer application management:
 * - Employers whose applications were denied
 * - Rejection reason tracking
 * - Appeal and reconsideration system
 * - Blacklist management
 * - Permanent vs temporary rejection
 * - Advanced filtering and sorting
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
import { styled, alpha } from '@mui/material/styles';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as ViewIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Cancel as CancelIcon,
  Block as BlockIcon,
  CheckCircle as ApproveIcon,
  Undo as UndoIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  History as HistoryIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Report as ReportIcon,
  Gavel as GavelIcon,
  Security as SecurityIcon,
  Lock as LockIcon,
  RemoveCircle as RemoveIcon,
  Flag as FlagIcon,
  VerifiedUser as VerifiedIcon,
  Description as DocIcon,
  Article as ArticleIcon,
  ContactMail as ContactIcon,
  AssignmentLate as AssignmentIcon,
  ThumbDown as ThumbDownIcon,
  NotInterested as NotInterestedIcon,
  PersonOff as PersonOffIcon,
  DoNotDisturb as DoNotDisturbIcon,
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

const RejectionBadge = styled(Chip)(({ rejectionType }) => {
  const typeColors = {
    fraud: { bg: 'rgba(127, 29, 29, 0.2)', border: '#7f1d1d', text: '#7f1d1d' },
    fake_documents: { bg: 'rgba(153, 27, 27, 0.2)', border: '#991b1b', text: '#991b1b' },
    policy_violation: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    spam: { bg: 'rgba(220, 38, 38, 0.2)', border: '#dc2626', text: '#dc2626' },
    incomplete: { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' },
    suspicious: { bg: 'rgba(234, 88, 12, 0.2)', border: '#ea580c', text: '#ea580c' },
    blacklisted: { bg: 'rgba(127, 29, 29, 0.2)', border: '#7f1d1d', text: '#7f1d1d' },
    duplicate: { bg: 'rgba(202, 138, 4, 0.2)', border: '#ca8a04', text: '#ca8a04' },
  };

  const colors = typeColors[rejectionType] || typeColors.policy_violation;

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

const StatusIndicator = styled(Box)(() => ({
  width: 6,
  height: '100%',
  background: '#dc2626',
  position: 'absolute',
  left: 0,
  top: 0,
  borderRadius: '16px 0 0 16px',
}));

// ============================================================
// REJECTION REASONS & TYPES
// ============================================================

const rejectionReasons = {
  fraud: {
    label: 'Fraudulent Activity',
    icon: SecurityIcon,
    color: '#7f1d1d',
    severity: 'critical',
    description: 'Suspected fraud or scam operations',
    permanent: true,
  },
  fake_documents: {
    label: 'Fake Documents',
    icon: DocIcon,
    color: '#991b1b',
    severity: 'critical',
    description: 'Submitted forged or fake documents',
    permanent: true,
  },
  policy_violation: {
    label: 'Policy Violation',
    icon: GavelIcon,
    color: '#ef4444',
    severity: 'high',
    description: 'Severe policy violations',
    permanent: false,
  },
  spam: {
    label: 'Spam Activity',
    icon: BlockIcon,
    color: '#dc2626',
    severity: 'high',
    description: 'Repeated spam or abuse',
    permanent: false,
  },
  incomplete: {
    label: 'Incomplete Application',
    icon: AssignmentIcon,
    color: '#f97316',
    severity: 'medium',
    description: 'Failed to complete application',
    permanent: false,
  },
  suspicious: {
    label: 'Suspicious Activity',
    icon: WarningIcon,
    color: '#ea580c',
    severity: 'high',
    description: 'Suspicious business practices',
    permanent: false,
  },
  blacklisted: {
    label: 'Blacklisted',
    icon: DoNotDisturbIcon,
    color: '#7f1d1d',
    severity: 'critical',
    description: 'Company is blacklisted',
    permanent: true,
  },
  duplicate: {
    label: 'Duplicate Account',
    icon: PersonOffIcon,
    color: '#ca8a04',
    severity: 'medium',
    description: 'Duplicate registration detected',
    permanent: false,
  },
};

// ============================================================
// MOCK DATA - REJECTED EMPLOYERS
// ============================================================

const mockRejectedEmployers = [
  {
    id: 501,
    companyName: 'FraudTech Systems',
    logo: null,
    contactPerson: 'Shady Person',
    email: 'fraud@fraudtech.com',
    phone: '+91 98765 11111',
    website: 'www.fraudtech.com',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'Information Technology',
    companySize: 'small',
    employeeCount: 15,
    rejectionReason: 'fraud',
    rejectionType: 'permanent',
    isBlacklisted: true,
    rejectedOn: '2024-01-10',
    daysSinceRejection: 13,
    rejectedBy: 'Fraud Investigation Team',
    rejectionDetails: 'Company was operating a job scam. Collecting candidate personal information for identity theft. Multiple fraud reports confirmed. Police investigation ongoing.',
    adminNotes: 'CRITICAL: Blacklisted permanently. Do NOT allow any reconsideration. Fraud case filed with authorities.',
    appealStatus: 'denied',
    appealDate: null,
    previousApplications: 2,
    history: [
      { date: '2024-01-08', action: 'Application Submitted', by: 'Shady Person', details: 'Initial registration' },
      { date: '2024-01-09', action: 'Fraud Detected', by: 'System Alert', details: 'Suspicious activity flagged' },
      { date: '2024-01-10', action: 'Investigation Started', by: 'Fraud Team', details: 'Evidence collected' },
      { date: '2024-01-10', action: 'Application Rejected', by: 'Fraud Team', details: 'Permanent rejection - Fraud' },
      { date: '2024-01-10', action: 'Blacklisted', by: 'Senior Admin', details: 'Added to blacklist' },
    ],
  },
  {
    id: 502,
    companyName: 'FakeDoc Enterprises',
    logo: null,
    contactPerson: 'John Fake',
    email: 'john@fakedoc.com',
    phone: '+91 87654 22222',
    website: 'www.fakedoc.com',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Consulting',
    companySize: 'small',
    employeeCount: 8,
    rejectionReason: 'fake_documents',
    rejectionType: 'permanent',
    isBlacklisted: true,
    rejectedOn: '2024-01-12',
    daysSinceRejection: 11,
    rejectedBy: 'Verification Team',
    rejectionDetails: 'Submitted forged business license and fake tax registration certificate. Documents verified as fraudulent by authorities.',
    adminNotes: 'Permanent rejection. Fake documents detected. Company blacklisted. Cannot reapply.',
    appealStatus: null,
    appealDate: null,
    previousApplications: 0,
    history: [
      { date: '2024-01-11', action: 'Application Submitted', by: 'John Fake', details: 'Documents uploaded' },
      { date: '2024-01-12', action: 'Verification Failed', by: 'Verification Team', details: 'Documents flagged as fake' },
      { date: '2024-01-12', action: 'Application Rejected', by: 'Verification Team', details: 'Fake documents confirmed' },
      { date: '2024-01-12', action: 'Blacklisted', by: 'Senior Admin', details: 'Permanent ban' },
    ],
  },
  {
    id: 503,
    companyName: 'PolicyBreaker Ltd',
    logo: null,
    contactPerson: 'Rahul Mishra',
    email: 'rahul@policybreaker.com',
    phone: '+91 76543 33333',
    website: 'www.policybreaker.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Marketing',
    companySize: 'medium',
    employeeCount: 65,
    rejectionReason: 'policy_violation',
    rejectionType: 'temporary',
    isBlacklisted: false,
    rejectedOn: '2024-01-19',
    daysSinceRejection: 4,
    rejectedBy: 'Compliance Team',
    rejectionDetails: 'Posted discriminatory job listings. Used offensive language in job descriptions. Multiple policy violations.',
    adminNotes: 'Temporary rejection. Can reapply after 90 days with improved compliance. Needs training on policies.',
    appealStatus: 'under_review',
    appealDate: '2024-01-21',
    previousApplications: 1,
    history: [
      { date: '2024-01-15', action: 'Application Submitted', by: 'Rahul Mishra', details: 'Company registration' },
      { date: '2024-01-18', action: 'Violations Detected', by: 'Compliance Team', details: 'Discriminatory content found' },
      { date: '2024-01-19', action: 'Application Rejected', by: 'Compliance Team', details: 'Policy violations' },
      { date: '2024-01-21', action: 'Appeal Filed', by: 'Rahul Mishra', details: 'Company appealing decision' },
    ],
  },
  {
    id: 504,
    companyName: 'SpamJobs Inc',
    logo: null,
    contactPerson: 'Priya Spam',
    email: 'priya@spamjobs.com',
    phone: '+91 65432 44444',
    website: 'www.spamjobs.com',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Recruitment',
    companySize: 'small',
    employeeCount: 12,
    rejectionReason: 'spam',
    rejectionType: 'temporary',
    isBlacklisted: false,
    rejectedOn: '2024-01-20',
    daysSinceRejection: 3,
    rejectedBy: 'Quality Team',
    rejectionDetails: 'Posted 150+ duplicate job listings in 48 hours. Spammed candidates with irrelevant offers. Ignored warnings.',
    adminNotes: 'Rejected for spam activity. Can reapply in 60 days with proper posting guidelines followed.',
    appealStatus: null,
    appealDate: null,
    previousApplications: 0,
    history: [
      { date: '2024-01-18', action: 'Application Approved', by: 'System', details: 'Initial approval granted' },
      { date: '2024-01-19', action: 'Spam Detected', by: 'System Alert', details: 'Excessive posting flagged' },
      { date: '2024-01-20', action: 'Warning Issued', by: 'Quality Team', details: 'Stop spam activity' },
      { date: '2024-01-20', action: 'Application Rejected', by: 'Quality Team', details: 'Continued spam despite warning' },
    ],
  },
  {
    id: 505,
    companyName: 'Incomplete Co',
    logo: null,
    contactPerson: 'Amit Incomplete',
    email: 'amit@incomplete.com',
    phone: '+91 54321 55555',
    website: 'www.incomplete.com',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    industry: 'E-commerce',
    companySize: 'small',
    employeeCount: 22,
    rejectionReason: 'incomplete',
    rejectionType: 'temporary',
    isBlacklisted: false,
    rejectedOn: '2024-01-17',
    daysSinceRejection: 6,
    rejectedBy: 'Verification Team',
    rejectionDetails: 'Failed to submit required documents after multiple reminders (45 days). Application deemed abandoned.',
    adminNotes: 'Rejected due to non-completion. Can reapply anytime with complete documentation.',
    appealStatus: null,
    appealDate: null,
    previousApplications: 1,
    history: [
      { date: '2023-12-03', action: 'Application Started', by: 'Amit Incomplete', details: 'Registration initiated' },
      { date: '2023-12-15', action: '1st Reminder Sent', by: 'System', details: 'Missing documents reminder' },
      { date: '2024-01-05', action: '2nd Reminder Sent', by: 'System', details: 'Final reminder' },
      { date: '2024-01-17', action: 'Application Rejected', by: 'Verification Team', details: 'Incomplete after 45 days' },
    ],
  },
  {
    id: 506,
    companyName: 'ShadyBiz Corp',
    logo: null,
    contactPerson: 'Vikram Shady',
    email: 'vikram@shadybiz.com',
    phone: '+91 43210 66666',
    website: 'www.shadybiz.com',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    industry: 'Finance & Banking',
    companySize: 'medium',
    employeeCount: 85,
    rejectionReason: 'suspicious',
    rejectionType: 'temporary',
    isBlacklisted: false,
    rejectedOn: '2024-01-16',
    daysSinceRejection: 7,
    rejectedBy: 'Risk Assessment Team',
    rejectionDetails: 'Suspicious business model. Unclear revenue sources. Unable to verify actual business operations despite multiple attempts.',
    adminNotes: 'Rejected pending investigation. Can provide additional verification and reapply in 30 days.',
    appealStatus: 'approved',
    appealDate: '2024-01-18',
    previousApplications: 0,
    history: [
      { date: '2024-01-10', action: 'Application Submitted', by: 'Vikram Shady', details: 'Finance company' },
      { date: '2024-01-12', action: 'Risk Assessment', by: 'Risk Team', details: 'Unusual business model flagged' },
      { date: '2024-01-16', action: 'Application Rejected', by: 'Risk Team', details: 'Suspicious activity' },
      { date: '2024-01-18', action: 'Appeal Filed', by: 'Vikram Shady', details: 'Additional docs provided' },
      { date: '2024-01-19', action: 'Appeal Approved', by: 'Senior Admin', details: 'Can reapply' },
    ],
  },
  {
    id: 507,
    companyName: 'BlackList Ltd',
    logo: null,
    contactPerson: 'Neha Black',
    email: 'neha@blacklist.com',
    phone: '+91 32109 77777',
    website: 'www.blacklist.com',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    industry: 'Real Estate',
    companySize: 'large',
    employeeCount: 220,
    rejectionReason: 'blacklisted',
    rejectionType: 'permanent',
    isBlacklisted: true,
    rejectedOn: '2024-01-08',
    daysSinceRejection: 15,
    rejectedBy: 'Executive Team',
    rejectionDetails: 'Company involved in previous fraud case on another platform. Blacklisted across industry. Criminal proceedings active.',
    adminNotes: 'PERMANENT BLACKLIST. Company has criminal history. Multiple fraud cases. Never allow registration.',
    appealStatus: 'denied',
    appealDate: '2024-01-12',
    previousApplications: 3,
    history: [
      { date: '2024-01-07', action: 'Application Submitted', by: 'Neha Black', details: '3rd attempt to register' },
      { date: '2024-01-08', action: 'Blacklist Check', by: 'System', details: 'Company found in blacklist' },
      { date: '2024-01-08', action: 'Application Rejected', by: 'Executive Team', details: 'Blacklisted entity' },
      { date: '2024-01-12', action: 'Appeal Denied', by: 'Executive Team', details: 'Permanent ban upheld' },
    ],
  },
  {
    id: 508,
    companyName: 'DuplicateTech Systems',
    logo: null,
    contactPerson: 'Rajesh Duplicate',
    email: 'rajesh@duplicatetech.com',
    phone: '+91 21098 88888',
    website: 'www.duplicatetech.com',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    industry: 'Information Technology',
    companySize: 'medium',
    employeeCount: 75,
    rejectionReason: 'duplicate',
    rejectionType: 'temporary',
    isBlacklisted: false,
    rejectedOn: '2024-01-22',
    daysSinceRejection: 1,
    rejectedBy: 'Verification Team',
    rejectionDetails: 'Same business already registered under different name (TechDuplicate Ltd). Attempting multiple accounts.',
    adminNotes: 'Duplicate account rejected. Primary account exists. Contact support to merge or clarify.',
    appealStatus: 'pending',
    appealDate: '2024-01-22',
    previousApplications: 0,
    history: [
      { date: '2024-01-21', action: 'Application Submitted', by: 'Rajesh Duplicate', details: 'New registration' },
      { date: '2024-01-22', action: 'Duplicate Detected', by: 'System', details: 'Matching tax ID found' },
      { date: '2024-01-22', action: 'Application Rejected', by: 'Verification Team', details: 'Duplicate account' },
      { date: '2024-01-22', action: 'Appeal Filed', by: 'Rajesh Duplicate', details: 'Claiming separate entity' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const permanent = employers.filter(e => e.rejectionType === 'permanent').length;
  const temporary = employers.filter(e => e.rejectionType === 'temporary').length;
  const blacklisted = employers.filter(e => e.isBlacklisted).length;
  const withAppeals = employers.filter(e => e.appealStatus !== null).length;
  const avgDaysSince = Math.round(employers.reduce((sum, e) => sum + e.daysSinceRejection, 0) / total);

  return { total, permanent, temporary, blacklisted, withAppeals, avgDaysSince };
};

// ============================================================
// REJECTED DETAILS DIALOG
// ============================================================

const RejectedDetailsDialog = ({ open, onClose, employer, onAction }) => {
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  if (!employer) return null;

  const handleAction = () => {
    onAction(employer, action, { adminNotes });
    setAction(null);
    setAdminNotes('');
    onClose();
  };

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
            <Avatar sx={{ bgcolor: '#dc2626', width: 56, height: 56 }}>
              <CancelIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {employer.companyName}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                Rejected {employer.daysSinceRejection} days ago
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <RejectionBadge
              label={rejectionReasons[employer.rejectionReason]?.label}
              rejectionType={employer.rejectionReason}
              size="small"
            />
            {employer.isBlacklisted && (
              <Chip 
                label="BLACKLISTED" 
                size="small"
                sx={{ 
                  bgcolor: 'rgba(127, 29, 29, 0.2)', 
                  color: '#7f1d1d',
                  border: '1px solid #7f1d1d',
                  fontWeight: 700,
                }}
              />
            )}
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Rejection Type Alert */}
        {employer.rejectionType === 'permanent' ? (
          <Alert 
            severity="error" 
            sx={{ 
              mt: 2, 
              bgcolor: 'rgba(127, 29, 29, 0.1)', 
              color: '#7f1d1d',
              border: '1px solid #7f1d1d',
              '& .MuiAlert-icon': { color: '#7f1d1d' },
            }}
          >
            PERMANENT REJECTION - Cannot reapply
          </Alert>
        ) : (
          <Alert 
            severity="warning" 
            sx={{ 
              mt: 2, 
              bgcolor: 'rgba(249, 115, 22, 0.1)', 
              color: '#f97316',
              border: '1px solid #f97316',
              '& .MuiAlert-icon': { color: '#f97316' },
            }}
          >
            Temporary Rejection - Can reapply after review period
          </Alert>
        )}

        {/* Appeal Status */}
        {employer.appealStatus && (
          <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Appeal Status:
            </Typography>
            <Chip
              label={employer.appealStatus === 'pending' ? 'Pending Review' :
                     employer.appealStatus === 'under_review' ? 'Under Review' :
                     employer.appealStatus === 'approved' ? 'Approved' : 'Denied'}
              size="small"
              sx={{
                bgcolor: employer.appealStatus === 'approved' ? 'rgba(34, 197, 94, 0.2)' :
                        employer.appealStatus === 'denied' ? 'rgba(239, 68, 68, 0.2)' :
                        'rgba(251, 191, 36, 0.2)',
                color: employer.appealStatus === 'approved' ? '#22c55e' :
                       employer.appealStatus === 'denied' ? '#ef4444' : '#fbbf24',
                border: `1px solid ${employer.appealStatus === 'approved' ? '#22c55e' :
                                     employer.appealStatus === 'denied' ? '#ef4444' : '#fbbf24'}`,
                fontWeight: 600,
              }}
            />
          </Box>
        )}
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Company Info */}
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Contact Person
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                {employer.contactPerson}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Email
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {employer.email}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Phone
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {employer.phone}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Rejected By
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {employer.rejectedBy}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Rejection Date
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(employer.rejectedOn).toLocaleDateString()}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Previous Applications
              </Typography>
              <Typography variant="body2" sx={{ color: employer.previousApplications > 1 ? '#ef4444' : '#fff', fontWeight: 600 }}>
                {employer.previousApplications} attempt{employer.previousApplications !== 1 ? 's' : ''}
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Rejection Details */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Rejection Details
        </Typography>
        <InfoCard sx={{ mb: 3, bgcolor: 'rgba(220, 38, 38, 0.1)' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            {employer.rejectionDetails}
          </Typography>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
              Rejection Type
            </Typography>
            <Typography variant="caption" sx={{ color: employer.rejectionType === 'permanent' ? '#7f1d1d' : '#f97316', fontWeight: 600, textTransform: 'uppercase' }}>
              {employer.rejectionType}
            </Typography>
          </Box>
        </InfoCard>

        {/* Admin Notes */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Admin Notes
        </Typography>
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            {employer.adminNotes}
          </Typography>
        </InfoCard>

        {/* History */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          History
        </Typography>
        <InfoCard>
          <Timeline position="right" sx={{ py: 0, my: 0 }}>
            {employer.history.map((event, index) => (
              <TimelineItem key={index}>
                <TimelineOppositeContent sx={{ flex: 0.3, py: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {new Date(event.date).toLocaleDateString()}
                  </Typography>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot sx={{ bgcolor: '#dc2626' }} />
                  {index < employer.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(220, 38, 38, 0.3)' }} />}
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

        {/* Action Forms */}
        {(action === 'reconsider' || action === 'blacklist' || action === 'remove_blacklist') && (
          <InfoCard sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'reconsider' ? 'Reconsider Application' : 
               action === 'blacklist' ? 'Add to Blacklist' : 'Remove from Blacklist'}
            </Typography>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'reconsider' ? 'Reconsideration Notes' : 
                     action === 'blacklist' ? 'Blacklist Reason *' : 'Removal Justification *'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required={action !== 'reconsider'}
              placeholder={action === 'reconsider' ? 'Why reconsider this application...' : 
                          action === 'blacklist' ? 'Permanent blacklist justification...' : 
                          'Why remove from blacklist...'}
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
            disabled={(action === 'blacklist' || action === 'remove_blacklist') && !adminNotes}
            sx={{
              background: 
                action === 'reconsider' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                action === 'blacklist' ? 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)' :
                'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              '&:hover': {
                background: 
                  action === 'reconsider' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'blacklist' ? 'linear-gradient(135deg, #5f1515 0%, #450a0a 100%)' :
                  'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
              },
            }}
          >
            Confirm {action === 'reconsider' ? 'Reconsideration' : 
                    action === 'blacklist' ? 'Blacklist' : 'Removal'}
          </Button>
        ) : (
          <>
            {!employer.isBlacklisted && employer.rejectionType !== 'permanent' && (
              <Button
                variant="contained"
                startIcon={<UndoIcon />}
                onClick={() => setAction('reconsider')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  },
                }}
              >
                Reconsider
              </Button>
            )}
            {!employer.isBlacklisted ? (
              <Button
                variant="contained"
                startIcon={<DoNotDisturbIcon />}
                onClick={() => setAction('blacklist')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5f1515 0%, #450a0a 100%)',
                  },
                }}
              >
                Blacklist
              </Button>
            ) : (
              <Button
                variant="contained"
                startIcon={<RemoveIcon />}
                onClick={() => setAction('remove_blacklist')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                  },
                }}
              >
                Remove Blacklist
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

const RejectedEmployers = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedEmployer, setSelectedEmployer] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    rejectionReason: [],
    rejectionType: 'all',
    blacklisted: 'all',
    appealStatus: 'all',
    location: '',
  });

  const stats = calculateStats(mockRejectedEmployers);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockRejectedEmployers.filter(employer => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.rejectionReason.length > 0 && !filters.rejectionReason.includes(employer.rejectionReason)) {
        return false;
      }

      if (filters.rejectionType !== 'all') {
        if (filters.rejectionType !== employer.rejectionType) return false;
      }

      if (filters.blacklisted !== 'all') {
        if (filters.blacklisted === 'yes' && !employer.isBlacklisted) return false;
        if (filters.blacklisted === 'no' && employer.isBlacklisted) return false;
      }

      if (filters.appealStatus !== 'all') {
        if (filters.appealStatus === 'none' && employer.appealStatus !== null) return false;
        if (filters.appealStatus !== 'none' && employer.appealStatus !== filters.appealStatus) return false;
      }

      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [mockRejectedEmployers, searchQuery, filters]);

  // Pagination
  const paginatedEmployers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredEmployers.slice(start, start + rowsPerPage);
  }, [filteredEmployers, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedEmployers.map(e => e.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (employer) => {
    setSelectedEmployer(employer);
    setDetailsDialogOpen(true);
  };

  const handleAction = (employer, action, data) => {
    console.log(`Action: ${action}`, employer.id, data);
    
    const messages = {
      reconsider: `✅ ${employer.companyName} marked for reconsideration`,
      blacklist: `🚫 ${employer.companyName} added to blacklist`,
      remove_blacklist: `✅ ${employer.companyName} removed from blacklist`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'reconsider' || action === 'remove_blacklist' ? 'success' : 'error'
    });
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredEmployers.length} rejected employers to ${format}`);
    setSnackbar({ 
      open: true, 
      message: `📥 Exporting to ${format.toUpperCase()}...`, 
      severity: 'info' 
    });
    setAnchorEl(null);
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
              <Avatar sx={{ bgcolor: 'rgba(220, 38, 38, 0.2)', width: 56, height: 56 }}>
                <CancelIcon sx={{ color: '#dc2626', fontSize: 28 }} />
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
                  Permanent
                </Typography>
                <Typography variant="h4" sx={{ color: '#7f1d1d', fontWeight: 700 }}>
                  {stats.permanent}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(127, 29, 29, 0.2)', width: 56, height: 56 }}>
                <BlockIcon sx={{ color: '#7f1d1d', fontSize: 28 }} />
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
                  Temporary
                </Typography>
                <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 700 }}>
                  {stats.temporary}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(249, 115, 22, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#f97316', fontSize: 28 }} />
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
                  Blacklisted
                </Typography>
                <Typography variant="h4" sx={{ color: '#7f1d1d', fontWeight: 700 }}>
                  {stats.blacklisted}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(127, 29, 29, 0.2)', width: 56, height: 56 }}>
                <DoNotDisturbIcon sx={{ color: '#7f1d1d', fontSize: 28 }} />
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
                  With Appeals
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.withAppeals}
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
                  Avg Days Since
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgDaysSince}d
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <ClockIcon sx={{ color: '#764ba2', fontSize: 28 }} />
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
                {Object.keys(rejectionReasons).map((reason) => (
                  <MenuItem key={reason} value={reason} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.rejectionReason.includes(reason)} />
                    <ListItemText primary={rejectionReasons[reason].label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Type</InputLabel>
              <StyledSelect
                value={filters.rejectionType}
                onChange={(e) => setFilters({ ...filters, rejectionType: e.target.value })}
                label="Type"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="permanent" sx={{ color: '#fff' }}>Permanent</MenuItem>
                <MenuItem value="temporary" sx={{ color: '#fff' }}>Temporary</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Blacklisted</InputLabel>
              <StyledSelect
                value={filters.blacklisted}
                onChange={(e) => setFilters({ ...filters, blacklisted: e.target.value })}
                label="Blacklisted"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="yes" sx={{ color: '#fff' }}>Yes</MenuItem>
                <MenuItem value="no" sx={{ color: '#fff' }}>No</MenuItem>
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
                <MenuItem value="none" sx={{ color: '#fff' }}>No Appeal</MenuItem>
                <MenuItem value="pending" sx={{ color: '#fff' }}>Pending</MenuItem>
                <MenuItem value="under_review" sx={{ color: '#fff' }}>Under Review</MenuItem>
                <MenuItem value="approved" sx={{ color: '#fff' }}>Approved</MenuItem>
                <MenuItem value="denied" sx={{ color: '#fff' }}>Denied</MenuItem>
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
                  rejectionType: 'all',
                  blacklisted: 'all',
                  appealStatus: 'all',
                  location: '',
                })}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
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
          placeholder="Search by company, email, contact..."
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
                  checked={selected.length === paginatedEmployers.length && paginatedEmployers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedEmployers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Rejection Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Since</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedEmployers.map((employer) => (
              <TableRow key={employer.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(employer.id)}
                    onChange={() => handleSelectOne(employer.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Badge
                      badgeContent={employer.isBlacklisted ? <DoNotDisturbIcon sx={{ fontSize: 14 }} /> : null}
                      color="error"
                      overlap="circular"
                    >
                      <Avatar sx={{ bgcolor: '#dc2626' }}>
                        <CancelIcon />
                      </Avatar>
                    </Badge>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {employer.companyName}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {employer.location.city}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                      {employer.contactPerson}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <EmailIcon sx={{ fontSize: 12 }} /> {employer.email}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {rejectionReasons[employer.rejectionReason]?.label}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={employer.rejectionType.toUpperCase()}
                    size="small"
                    sx={{
                      bgcolor: employer.rejectionType === 'permanent' ? 'rgba(127, 29, 29, 0.2)' : 'rgba(249, 115, 22, 0.2)',
                      color: employer.rejectionType === 'permanent' ? '#7f1d1d' : '#f97316',
                      border: `1px solid ${employer.rejectionType === 'permanent' ? '#7f1d1d' : '#f97316'}`,
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                    {employer.daysSinceRejection} days
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    {employer.isBlacklisted && (
                      <Chip 
                        label="BLACKLIST" 
                        size="small"
                        sx={{ 
                          bgcolor: 'rgba(127, 29, 29, 0.2)', 
                          color: '#7f1d1d',
                          border: '1px solid #7f1d1d',
                          fontSize: '0.65rem',
                        }}
                      />
                    )}
                    {employer.appealStatus && (
                      <Chip 
                        label={employer.appealStatus === 'pending' ? 'APPEAL' :
                               employer.appealStatus === 'under_review' ? 'REVIEW' :
                               employer.appealStatus === 'approved' ? 'APPROVED' : 'DENIED'}
                        size="small"
                        sx={{ 
                          bgcolor: employer.appealStatus === 'approved' ? 'rgba(34, 197, 94, 0.2)' :
                                  employer.appealStatus === 'denied' ? 'rgba(239, 68, 68, 0.2)' :
                                  'rgba(251, 191, 36, 0.2)',
                          color: employer.appealStatus === 'approved' ? '#22c55e' :
                                 employer.appealStatus === 'denied' ? '#ef4444' : '#fbbf24',
                          border: `1px solid ${employer.appealStatus === 'approved' ? '#22c55e' :
                                               employer.appealStatus === 'denied' ? '#ef4444' : '#fbbf24'}`,
                          fontSize: '0.65rem',
                        }}
                      />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Tooltip title="View Details">
                    <ActionButton size="small" onClick={() => handleViewDetails(employer)}>
                      <ViewIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredEmployers.length}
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
        {paginatedEmployers.map((employer) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={employer.id}>
            <GridCard sx={{ position: 'relative' }}>
              <StatusIndicator />
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                <Checkbox
                  checked={selected.includes(employer.id)}
                  onChange={() => handleSelectOne(employer.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <RejectionBadge
                  label={rejectionReasons[employer.rejectionReason]?.label.split(' ')[0]}
                  rejectionType={employer.rejectionReason}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                <Badge
                  badgeContent={employer.isBlacklisted ? <DoNotDisturbIcon sx={{ fontSize: 18 }} /> : null}
                  color="error"
                  overlap="circular"
                >
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#dc2626', mb: 1.5 }}>
                    <CancelIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                </Badge>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {employer.companyName}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {rejectionReasons[employer.rejectionReason]?.label}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  {employer.location.city}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ mb: 2, ml: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Type
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.rejectionType === 'permanent' ? '#7f1d1d' : '#f97316', 
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {employer.rejectionType}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Days Since
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    {employer.daysSinceRejection} days
                  </Typography>
                </Box>
                {employer.appealStatus && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Appeal
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      color: employer.appealStatus === 'approved' ? '#22c55e' :
                             employer.appealStatus === 'denied' ? '#ef4444' : '#fbbf24',
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}>
                      {employer.appealStatus}
                    </Typography>
                  </Box>
                )}
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', ml: 1 }}>
                <Button
                  size="small"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(employer)}
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                  }}
                  variant="contained"
                >
                  Review
                </Button>
              </Box>
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredEmployers.length}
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
          Rejected Employers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Denied applications and rejection management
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

      {/* Rejected Details Dialog */}
      <RejectedDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        employer={selectedEmployer}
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

export default RejectedEmployers;