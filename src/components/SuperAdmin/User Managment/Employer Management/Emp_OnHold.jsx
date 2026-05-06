/**
 * ============================================================
 * ⏸️ ON HOLD EMPLOYERS - SUPER ADMIN PAGE
 * ============================================================
 * Suspended employer account management:
 * - Employers with accounts temporarily suspended
 * - Policy violation investigations
 * - Hold duration and auto-release tracking
 * - Violation severity monitoring
 * - Release/extend/permanent suspension actions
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
  PlayArrow as ReleaseIcon,
  Block as BlockIcon,
  Pause as PauseIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  History as HistoryIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Report as ReportIcon,
  Gavel as GavelIcon,
  Security as SecurityIcon,
  VerifiedUser as VerifiedIcon,
  Lock as LockIcon,
  LockOpen as UnlockIcon,
  Timer as TimerIcon,
  Schedule as ScheduleIcon,
  Update as ExtendIcon,
  CheckCircle as ApproveIcon,
  Info as InfoIcon,
  Flag as FlagIcon,
  NotificationImportant as UrgentIcon,
  ContactMail as ContactIcon,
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

const SeverityBadge = styled(Chip)(({ severity }) => {
  const severityColors = {
    critical: { bg: 'rgba(153, 27, 27, 0.2)', border: '#991b1b', text: '#991b1b' },
    high: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    medium: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    low: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
  };

  const colors = severityColors[severity] || severityColors.medium;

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
  background: '#ef4444',
  position: 'absolute',
  left: 0,
  top: 0,
  borderRadius: '16px 0 0 16px',
}));

// ============================================================
// HOLD REASONS & SEVERITY LEVELS
// ============================================================

const holdReasons = {
  policy_violation: {
    label: 'Policy Violation',
    icon: GavelIcon,
    color: '#ef4444',
    severity: 'high',
    description: 'Company violated platform policies',
  },
  fraud_investigation: {
    label: 'Fraud Investigation',
    icon: SecurityIcon,
    color: '#991b1b',
    severity: 'critical',
    description: 'Suspicious activity under investigation',
  },
  payment_issues: {
    label: 'Payment Issues',
    icon: ErrorIcon,
    color: '#f97316',
    severity: 'medium',
    description: 'Payment disputes or failures',
  },
  quality_concerns: {
    label: 'Quality Concerns',
    icon: WarningIcon,
    color: '#fbbf24',
    severity: 'medium',
    description: 'Job posting quality issues',
  },
  complaint_review: {
    label: 'Complaint Review',
    icon: ReportIcon,
    color: '#3b82f6',
    severity: 'medium',
    description: 'Multiple user complaints received',
  },
  verification_issues: {
    label: 'Verification Issues',
    icon: VerifiedIcon,
    color: '#8b5cf6',
    severity: 'high',
    description: 'Document verification problems',
  },
  spam_activity: {
    label: 'Spam Activity',
    icon: BlockIcon,
    color: '#dc2626',
    severity: 'high',
    description: 'Excessive or spam job postings',
  },
  terms_violation: {
    label: 'Terms Violation',
    icon: FlagIcon,
    color: '#f59e0b',
    severity: 'medium',
    description: 'Terms of service violation',
  },
};

// ============================================================
// MOCK DATA - ON HOLD EMPLOYERS
// ============================================================

const mockOnHoldEmployers = [
  {
    id: 401,
    companyName: 'QuickHire Solutions',
    logo: null,
    contactPerson: 'Rahul Verma',
    email: 'rahul@quickhire.com',
    phone: '+91 98765 11111',
    website: 'www.quickhire.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'medium',
    employeeCount: 120,
    holdReason: 'spam_activity',
    severity: 'high',
    placedOnHold: '2024-01-18',
    daysOnHold: 5,
    holdDuration: 14,
    daysRemaining: 9,
    autoRelease: true,
    placedBy: 'Senior Admin',
    violationDetails: 'Posted 45 job listings in 24 hours. Suspected spam activity.',
    adminNotes: 'Company contacted and acknowledged the issue. Agreed to follow posting guidelines. Monitor after release.',
    previousViolations: 1,
    jobsAffected: 45,
    history: [
      { date: '2024-01-18', action: 'Account Suspended', by: 'Senior Admin', details: 'Spam activity detected' },
      { date: '2024-01-18', action: 'Notification Sent', by: 'System', details: 'Email sent to employer' },
      { date: '2024-01-19', action: 'Contact Made', by: 'Rahul Verma', details: 'Employer acknowledged issue' },
      { date: '2024-01-20', action: 'Investigation Updated', by: 'Senior Admin', details: 'Added monitoring notes' },
    ],
  },
  {
    id: 402,
    companyName: 'TechFraud Inc.',
    logo: null,
    contactPerson: 'Suspicious User',
    email: 'contact@techfraud.com',
    phone: '+91 87654 22222',
    website: 'www.techfraud.com',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'Information Technology',
    companySize: 'small',
    employeeCount: 25,
    holdReason: 'fraud_investigation',
    severity: 'critical',
    placedOnHold: '2024-01-15',
    daysOnHold: 8,
    holdDuration: 30,
    daysRemaining: 22,
    autoRelease: false,
    placedBy: 'Fraud Team',
    violationDetails: 'Collecting candidate personal information for unauthorized purposes. Multiple fraud reports.',
    adminNotes: 'CRITICAL: Under investigation by fraud team. Do not release without full review. Police report filed.',
    previousViolations: 3,
    jobsAffected: 12,
    history: [
      { date: '2024-01-15', action: 'Account Suspended', by: 'Fraud Team', details: 'Fraud investigation initiated' },
      { date: '2024-01-15', action: 'Jobs Removed', by: 'System', details: 'All active jobs deactivated' },
      { date: '2024-01-16', action: 'Police Notified', by: 'Fraud Team', details: 'Official complaint filed' },
      { date: '2024-01-18', action: 'Investigation Ongoing', by: 'Fraud Team', details: 'Gathering evidence' },
    ],
  },
  {
    id: 403,
    companyName: 'PayDelay Corp',
    logo: null,
    contactPerson: 'Priya Nair',
    email: 'priya@paydelay.com',
    phone: '+91 76543 33333',
    website: 'www.paydelay.com',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Consulting',
    companySize: 'medium',
    employeeCount: 85,
    holdReason: 'payment_issues',
    severity: 'medium',
    placedOnHold: '2024-01-20',
    daysOnHold: 3,
    holdDuration: 7,
    daysRemaining: 4,
    autoRelease: true,
    placedBy: 'Billing Team',
    violationDetails: 'Subscription payment failed multiple times. Chargeback dispute ongoing.',
    adminNotes: 'Company claims billing error. Waiting for payment resolution. Can release once payment cleared.',
    previousViolations: 0,
    jobsAffected: 8,
    history: [
      { date: '2024-01-20', action: 'Payment Failed', by: 'System', details: 'Subscription charge declined' },
      { date: '2024-01-20', action: 'Account Suspended', by: 'Billing Team', details: 'Hold pending payment' },
      { date: '2024-01-21', action: 'Contact Made', by: 'Priya Nair', details: 'Employer investigating issue' },
    ],
  },
  {
    id: 404,
    companyName: 'LowQuality Jobs',
    logo: null,
    contactPerson: 'Amit Shah',
    email: 'amit@lowquality.com',
    phone: '+91 65432 44444',
    website: 'www.lowquality.com',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Retail',
    companySize: 'small',
    employeeCount: 35,
    holdReason: 'quality_concerns',
    severity: 'medium',
    placedOnHold: '2024-01-17',
    daysOnHold: 6,
    holdDuration: 10,
    daysRemaining: 4,
    autoRelease: true,
    placedBy: 'Quality Team',
    violationDetails: 'Multiple job postings with misleading information. Salary ranges significantly lower than advertised.',
    adminNotes: 'Company agreed to update all job descriptions. Review required before release.',
    previousViolations: 2,
    jobsAffected: 15,
    history: [
      { date: '2024-01-17', action: 'Quality Review', by: 'Quality Team', details: 'Flagged for review' },
      { date: '2024-01-17', action: 'Account Suspended', by: 'Quality Team', details: 'Quality violations found' },
      { date: '2024-01-18', action: 'Contact Made', by: 'Amit Shah', details: 'Agreed to corrections' },
      { date: '2024-01-20', action: 'Jobs Updated', by: 'Amit Shah', details: 'Started updating postings' },
    ],
  },
  {
    id: 405,
    companyName: 'ComplaintMagnet Ltd',
    logo: null,
    contactPerson: 'Neha Gupta',
    email: 'neha@complaintmagnet.com',
    phone: '+91 54321 55555',
    website: 'www.complaintmagnet.com',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    industry: 'E-commerce',
    companySize: 'medium',
    employeeCount: 150,
    holdReason: 'complaint_review',
    severity: 'medium',
    placedOnHold: '2024-01-19',
    daysOnHold: 4,
    holdDuration: 14,
    daysRemaining: 10,
    autoRelease: false,
    placedBy: 'Support Team',
    violationDetails: '28 candidate complaints in 2 weeks. Issues include unprofessional interviews and ghost jobs.',
    adminNotes: 'High complaint rate. Investigating hiring practices. Company needs to respond to all complaints before release.',
    previousViolations: 1,
    jobsAffected: 22,
    history: [
      { date: '2024-01-19', action: 'Complaints Escalated', by: 'Support Team', details: 'Pattern of complaints' },
      { date: '2024-01-19', action: 'Account Suspended', by: 'Support Team', details: 'Pending investigation' },
      { date: '2024-01-20', action: 'Company Contacted', by: 'Support Team', details: 'Requested response' },
    ],
  },
  {
    id: 406,
    companyName: 'DocIssues Company',
    logo: null,
    contactPerson: 'Vikram Reddy',
    email: 'vikram@docissues.com',
    phone: '+91 43210 66666',
    website: 'www.docissues.com',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    industry: 'Manufacturing',
    companySize: 'large',
    employeeCount: 420,
    holdReason: 'verification_issues',
    severity: 'high',
    placedOnHold: '2024-01-16',
    daysOnHold: 7,
    holdDuration: 21,
    daysRemaining: 14,
    autoRelease: false,
    placedBy: 'Verification Team',
    violationDetails: 'Business license found to be expired. Tax registration mismatch detected.',
    adminNotes: 'Company needs to resubmit current documents. Hold until verification complete.',
    previousViolations: 0,
    jobsAffected: 18,
    history: [
      { date: '2024-01-16', action: 'Verification Alert', by: 'System', details: 'Expired documents detected' },
      { date: '2024-01-16', action: 'Account Suspended', by: 'Verification Team', details: 'Document issues' },
      { date: '2024-01-17', action: 'Company Notified', by: 'Verification Team', details: 'Requested new documents' },
      { date: '2024-01-19', action: 'Documents Received', by: 'Vikram Reddy', details: 'New documents uploaded' },
    ],
  },
  {
    id: 407,
    companyName: 'TermsBreaker Inc',
    logo: null,
    contactPerson: 'Ananya Sharma',
    email: 'ananya@termsbreaker.com',
    phone: '+91 32109 77777',
    website: 'www.termsbreaker.com',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    industry: 'Consulting',
    companySize: 'small',
    employeeCount: 45,
    holdReason: 'terms_violation',
    severity: 'medium',
    placedOnHold: '2024-01-21',
    daysOnHold: 2,
    holdDuration: 7,
    daysRemaining: 5,
    autoRelease: true,
    placedBy: 'Compliance Team',
    violationDetails: 'Using platform to recruit for third-party companies. Violates terms of service.',
    adminNotes: 'First offense. Company contacted and agreed to comply. Short hold as warning.',
    previousViolations: 0,
    jobsAffected: 6,
    history: [
      { date: '2024-01-21', action: 'Violation Detected', by: 'Compliance Team', details: 'Terms breach identified' },
      { date: '2024-01-21', action: 'Account Suspended', by: 'Compliance Team', details: 'Terms violation' },
      { date: '2024-01-22', action: 'Warning Issued', by: 'Compliance Team', details: 'First warning documented' },
    ],
  },
  {
    id: 408,
    companyName: 'MultiViolator Corp',
    logo: null,
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@multiviolator.com',
    phone: '+91 21098 88888',
    website: 'www.multiviolator.com',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    industry: 'Real Estate',
    companySize: 'medium',
    employeeCount: 95,
    holdReason: 'policy_violation',
    severity: 'high',
    placedOnHold: '2024-01-14',
    daysOnHold: 9,
    holdDuration: 30,
    daysRemaining: 21,
    autoRelease: false,
    placedBy: 'Senior Admin',
    violationDetails: 'Multiple policy violations: Discriminatory job posts, misleading requirements, unprofessional conduct.',
    adminNotes: 'Repeat offender. Extended hold. Requires management approval for release. Consider permanent suspension.',
    previousViolations: 4,
    jobsAffected: 28,
    history: [
      { date: '2024-01-14', action: 'Multiple Violations', by: 'Senior Admin', details: 'Pattern of violations' },
      { date: '2024-01-14', action: 'Account Suspended', by: 'Senior Admin', details: 'Extended hold period' },
      { date: '2024-01-15', action: 'All Jobs Removed', by: 'System', details: 'Jobs deactivated' },
      { date: '2024-01-17', action: 'Review Scheduled', by: 'Senior Admin', details: 'Management review required' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const critical = employers.filter(e => e.severity === 'critical').length;
  const high = employers.filter(e => e.severity === 'high').length;
  const autoRelease = employers.filter(e => e.autoRelease).length;
  const expiringSoon = employers.filter(e => e.daysRemaining <= 3).length;
  const avgHoldDays = Math.round(employers.reduce((sum, e) => sum + e.daysOnHold, 0) / total);

  return { total, critical, high, autoRelease, expiringSoon, avgHoldDays };
};

// ============================================================
// ON HOLD DETAILS DIALOG
// ============================================================

const OnHoldDetailsDialog = ({ open, onClose, employer, onAction }) => {
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [extendDays, setExtendDays] = useState(7);

  if (!employer) return null;

  const handleAction = () => {
    onAction(employer, action, { adminNotes, extendDays });
    setAction(null);
    setAdminNotes('');
    setExtendDays(7);
    onClose();
  };

  const holdProgress = ((employer.daysOnHold / employer.holdDuration) * 100);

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
            <Avatar sx={{ bgcolor: '#ef4444', width: 56, height: 56 }}>
              <PauseIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {employer.companyName}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                On Hold for {employer.daysOnHold} days
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SeverityBadge
              label={employer.severity.toUpperCase()}
              severity={employer.severity}
              size="small"
            />
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Hold Progress */}
        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Hold Duration Progress
            </Typography>
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
              {employer.daysRemaining} days remaining
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={holdProgress}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'rgba(255,255,255,0.1)',
              '& .MuiLinearProgress-bar': {
                bgcolor: employer.daysRemaining <= 3 ? '#22c55e' : 
                        employer.daysRemaining <= 7 ? '#fbbf24' : '#ef4444',
              },
            }}
          />
        </Box>

        {/* Auto-Release Warning */}
        {employer.autoRelease && (
          <Alert 
            severity="info" 
            sx={{ 
              mt: 2, 
              bgcolor: 'rgba(59, 130, 246, 0.1)', 
              color: '#3b82f6',
              border: '1px solid #3b82f6',
              '& .MuiAlert-icon': { color: '#3b82f6' },
            }}
          >
            Auto-release scheduled in {employer.daysRemaining} days
          </Alert>
        )}

        {employer.severity === 'critical' && (
          <Alert 
            severity="error" 
            sx={{ 
              mt: 2, 
              bgcolor: 'rgba(153, 27, 27, 0.1)', 
              color: '#991b1b',
              border: '1px solid #991b1b',
              '& .MuiAlert-icon': { color: '#991b1b' },
            }}
          >
            CRITICAL: Manual review required before release
          </Alert>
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
                Hold Reason
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {holdReasons[employer.holdReason]?.label}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Placed By
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {employer.placedBy}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Previous Violations
              </Typography>
              <Typography variant="body2" sx={{ color: employer.previousViolations > 2 ? '#ef4444' : '#fff', fontWeight: 600 }}>
                {employer.previousViolations} violation{employer.previousViolations !== 1 ? 's' : ''}
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Violation Details */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Violation Details
        </Typography>
        <InfoCard sx={{ mb: 3, bgcolor: 'rgba(239, 68, 68, 0.1)' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', mb: 1 }}>
            {employer.violationDetails}
          </Typography>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
              Jobs Affected
            </Typography>
            <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 600 }}>
              {employer.jobsAffected} jobs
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
                  <TimelineDot sx={{ bgcolor: '#ef4444' }} />
                  {index < employer.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(239, 68, 68, 0.3)' }} />}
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
        {action === 'extend' && (
          <InfoCard sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Extend Hold Period
            </Typography>
            <FormControl fullWidth size="small" sx={{ mb: 2 }}>
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Additional Days</InputLabel>
              <StyledSelect
                value={extendDays}
                onChange={(e) => setExtendDays(e.target.value)}
                label="Additional Days"
              >
                <MenuItem value={7} sx={{ color: '#fff' }}>7 days</MenuItem>
                <MenuItem value={14} sx={{ color: '#fff' }}>14 days</MenuItem>
                <MenuItem value={21} sx={{ color: '#fff' }}>21 days</MenuItem>
                <MenuItem value={30} sx={{ color: '#fff' }}>30 days</MenuItem>
              </StyledSelect>
            </FormControl>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label="Reason for Extension"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Why is the extension needed..."
            />
          </InfoCard>
        )}

        {(action === 'release' || action === 'permanent') && (
          <InfoCard sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'release' ? 'Release Account' : 'Permanent Suspension'}
            </Typography>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'release' ? 'Release Notes' : 'Suspension Reason *'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required={action === 'permanent'}
              placeholder={action === 'release' ? 'Add notes about release...' : 'Permanent suspension justification...'}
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
                'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
              '&:hover': {
                background: 
                  action === 'release' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'extend' ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' :
                  'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
              },
            }}
          >
            Confirm {action === 'release' ? 'Release' : action === 'extend' ? 'Extension' : 'Suspension'}
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              startIcon={<ReleaseIcon />}
              onClick={() => setAction('release')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                },
              }}
            >
              Release
            </Button>
            <Button
              variant="contained"
              startIcon={<ExtendIcon />}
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
              startIcon={<BlockIcon />}
              onClick={() => setAction('permanent')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
                },
              }}
            >
              Permanent Suspension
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

const OnHoldEmployers = () => {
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
    holdReason: [],
    severity: [],
    location: '',
    daysOnHold: 'all',
    autoRelease: 'all',
  });

  const stats = calculateStats(mockOnHoldEmployers);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockOnHoldEmployers.filter(employer => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.holdReason.length > 0 && !filters.holdReason.includes(employer.holdReason)) {
        return false;
      }

      if (filters.severity.length > 0 && !filters.severity.includes(employer.severity)) {
        return false;
      }

      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      if (filters.daysOnHold !== 'all') {
        if (filters.daysOnHold === 'recent' && employer.daysOnHold > 3) return false;
        if (filters.daysOnHold === 'medium' && (employer.daysOnHold <= 3 || employer.daysOnHold > 7)) return false;
        if (filters.daysOnHold === 'long' && employer.daysOnHold <= 7) return false;
      }

      if (filters.autoRelease !== 'all') {
        if (filters.autoRelease === 'yes' && !employer.autoRelease) return false;
        if (filters.autoRelease === 'no' && employer.autoRelease) return false;
      }

      return true;
    });
  }, [mockOnHoldEmployers, searchQuery, filters]);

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
      release: `✅ ${employer.companyName} released from hold`,
      extend: `⏱️ Hold extended for ${employer.companyName}`,
      permanent: `🚫 ${employer.companyName} permanently suspended`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'release' ? 'success' : action === 'permanent' ? 'error' : 'warning'
    });
  };

  const handleBulkRelease = () => {
    console.log('Bulk releasing:', selected);
    setSnackbar({ 
      open: true, 
      message: `✅ Released ${selected.length} employers from hold`, 
      severity: 'success' 
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredEmployers.length} on-hold employers to ${format}`);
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
                  Total On Hold
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <PauseIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Critical
                </Typography>
                <Typography variant="h4" sx={{ color: '#991b1b', fontWeight: 700 }}>
                  {stats.critical}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(153, 27, 27, 0.2)', width: 56, height: 56 }}>
                <UrgentIcon sx={{ color: '#991b1b', fontSize: 28 }} />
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
                  {stats.high}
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
                  Auto-Release
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.autoRelease}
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
                  Expiring Soon
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.expiringSoon}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <TimerIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Hold Reason</InputLabel>
              <StyledSelect
                multiple
                value={filters.holdReason}
                onChange={(e) => setFilters({ ...filters, holdReason: e.target.value })}
                label="Hold Reason"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.keys(holdReasons).map((reason) => (
                  <MenuItem key={reason} value={reason} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.holdReason.includes(reason)} />
                    <ListItemText primary={holdReasons[reason].label} />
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
                renderValue={(selected) => `${selected.length} selected`}
              >
                {['critical', 'high', 'medium', 'low'].map((sev) => (
                  <MenuItem key={sev} value={sev} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.severity.includes(sev)} />
                    <ListItemText primary={sev.toUpperCase()} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Days On Hold</InputLabel>
              <StyledSelect
                value={filters.daysOnHold}
                onChange={(e) => setFilters({ ...filters, daysOnHold: e.target.value })}
                label="Days On Hold"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="recent" sx={{ color: '#fff' }}>Recent (0-3 days)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (4-7 days)</MenuItem>
                <MenuItem value="long" sx={{ color: '#fff' }}>Long (8+ days)</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Auto-Release</InputLabel>
              <StyledSelect
                value={filters.autoRelease}
                onChange={(e) => setFilters({ ...filters, autoRelease: e.target.value })}
                label="Auto-Release"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="yes" sx={{ color: '#fff' }}>Enabled</MenuItem>
                <MenuItem value="no" sx={{ color: '#fff' }}>Disabled</MenuItem>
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
                  location: '',
                  daysOnHold: 'all',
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
                  checked={selected.length === paginatedEmployers.length && paginatedEmployers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedEmployers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Hold Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days On Hold</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Remaining</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Severity</TableCell>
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
                      badgeContent={employer.autoRelease ? <ScheduleIcon sx={{ fontSize: 14 }} /> : null}
                      color="info"
                      overlap="circular"
                    >
                      <Avatar sx={{ bgcolor: '#ef4444' }}>
                        <PauseIcon />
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
                    {holdReasons[employer.holdReason]?.label}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ 
                    color: employer.daysOnHold > 7 ? '#ef4444' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysOnHold} days
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ 
                    color: employer.daysRemaining <= 3 ? '#22c55e' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysRemaining} days
                  </Typography>
                </TableCell>
                <TableCell>
                  <SeverityBadge
                    label={employer.severity.toUpperCase()}
                    severity={employer.severity}
                    size="small"
                  />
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
                <SeverityBadge
                  label={employer.severity}
                  severity={employer.severity}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                <Badge
                  badgeContent={employer.autoRelease ? <ScheduleIcon sx={{ fontSize: 18 }} /> : null}
                  color="info"
                  overlap="circular"
                >
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#ef4444', mb: 1.5 }}>
                    <PauseIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                </Badge>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {employer.companyName}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {holdReasons[employer.holdReason]?.label}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  {employer.location.city}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ mb: 2, ml: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Days On Hold
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.daysOnHold > 7 ? '#ef4444' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysOnHold} days
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Days Remaining
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.daysRemaining <= 3 ? '#22c55e' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysRemaining} days
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Previous Violations
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.previousViolations > 2 ? '#ef4444' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.previousViolations}
                  </Typography>
                </Box>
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
          On Hold Employers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Suspended employer accounts and violation management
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

      {/* On Hold Details Dialog */}
      <OnHoldDetailsDialog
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

export default OnHoldEmployers;