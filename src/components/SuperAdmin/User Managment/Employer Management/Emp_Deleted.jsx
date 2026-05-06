/**
 * ============================================================
 * 🗑️ DELETED EMPLOYERS - SUPER ADMIN PAGE
 * ============================================================
 * Deleted employer account management:
 * - Soft-deleted and permanently deleted employers
 * - Account restoration and recovery
 * - Data retention and purge management
 * - Deletion reason tracking
 * - GDPR compliance and data cleanup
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
  Delete as DeleteIcon,
  DeleteForever as PurgeIcon,
  RestoreFromTrash as RestoreIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  History as HistoryIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Storage as StorageIcon,
  CloudOff as CloudOffIcon,
  DeleteSweep as DeleteSweepIcon,
  Archive as ArchiveIcon,
  RemoveCircle as RemoveIcon,
  PersonRemove as PersonRemoveIcon,
  Cancel as CancelIcon,
  Dangerous as DangerousIcon,
  Timer as TimerIcon,
  Schedule as ScheduleIcon,
  DataUsage as DataIcon,
  Cached as CachedIcon,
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

const DeletionBadge = styled(Chip)(({ deletionReason }) => {
  const reasonColors = {
    user_request: { bg: 'rgba(107, 114, 128, 0.2)', border: '#6b7280', text: '#6b7280' },
    policy_violation: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    inactivity: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
    fraud: { bg: 'rgba(127, 29, 29, 0.2)', border: '#7f1d1d', text: '#7f1d1d' },
    duplicate: { bg: 'rgba(202, 138, 4, 0.2)', border: '#ca8a04', text: '#ca8a04' },
    gdpr_request: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    business_closure: { bg: 'rgba(107, 114, 128, 0.2)', border: '#6b7280', text: '#6b7280' },
    admin_action: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
  };

  const colors = reasonColors[deletionReason] || reasonColors.user_request;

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

const StatusIndicator = styled(Box)(({ permanent }) => ({
  width: 6,
  height: '100%',
  background: permanent ? '#450a0a' : '#6b7280',
  position: 'absolute',
  left: 0,
  top: 0,
  borderRadius: '16px 0 0 16px',
}));

// ============================================================
// DELETION REASONS & TYPES
// ============================================================

const deletionReasons = {
  user_request: {
    label: 'User Request',
    icon: PersonRemoveIcon,
    color: '#6b7280',
    description: 'User requested account deletion',
    canRestore: true,
  },
  policy_violation: {
    label: 'Policy Violation',
    icon: WarningIcon,
    color: '#ef4444',
    description: 'Deleted due to policy violations',
    canRestore: false,
  },
  inactivity: {
    label: 'Inactivity',
    icon: TimerIcon,
    color: '#9ca3af',
    description: 'Deleted due to prolonged inactivity',
    canRestore: true,
  },
  fraud: {
    label: 'Fraud',
    icon: DangerousIcon,
    color: '#7f1d1d',
    description: 'Fraudulent activity detected',
    canRestore: false,
  },
  duplicate: {
    label: 'Duplicate',
    icon: CachedIcon,
    color: '#ca8a04',
    description: 'Duplicate account removed',
    canRestore: true,
  },
  gdpr_request: {
    label: 'GDPR Request',
    icon: StorageIcon,
    color: '#3b82f6',
    description: 'GDPR/Data privacy deletion request',
    canRestore: false,
  },
  business_closure: {
    label: 'Business Closure',
    icon: BusinessIcon,
    color: '#6b7280',
    description: 'Company closed operations',
    canRestore: true,
  },
  admin_action: {
    label: 'Admin Action',
    icon: DeleteIcon,
    color: '#8b5cf6',
    description: 'Manually deleted by administrator',
    canRestore: true,
  },
};

// ============================================================
// MOCK DATA - DELETED EMPLOYERS
// ============================================================

const mockDeletedEmployers = [
  {
    id: 601,
    companyName: 'InactiveTech Corp',
    logo: null,
    contactPerson: 'Ravi Kumar',
    email: 'ravi@inactivetech.com',
    phone: '+91 98765 11111',
    website: 'www.inactivetech.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'small',
    employeeCount: 25,
    deletionReason: 'inactivity',
    deletionType: 'soft',
    deletedOn: '2024-01-15',
    daysSinceDeletion: 8,
    deletedBy: 'System Auto-Cleanup',
    purgeDate: '2024-04-15',
    daysUntilPurge: 82,
    dataSize: '2.4 GB',
    jobsPosted: 15,
    candidatesInSystem: 89,
    deletionNotes: 'No activity for 180 days. Account auto-archived. Can be restored if user returns.',
    canRestore: true,
    history: [
      { date: '2023-07-10', action: 'Last Active', by: 'Ravi Kumar', details: 'Last login recorded' },
      { date: '2024-01-10', action: 'Inactivity Warning', by: 'System', details: 'Email sent - no response' },
      { date: '2024-01-15', action: 'Account Deleted', by: 'System Auto-Cleanup', details: 'Soft deletion - 90 day retention' },
    ],
  },
  {
    id: 602,
    companyName: 'UserGone Ltd',
    logo: null,
    contactPerson: 'Priya Sharma',
    email: 'priya@usergone.com',
    phone: '+91 87654 22222',
    website: 'www.usergone.com',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'E-commerce',
    companySize: 'medium',
    employeeCount: 95,
    deletionReason: 'user_request',
    deletionType: 'soft',
    deletedOn: '2024-01-20',
    daysSinceDeletion: 3,
    deletedBy: 'User Self-Service',
    purgeDate: '2024-04-20',
    daysUntilPurge: 87,
    dataSize: '5.8 GB',
    jobsPosted: 42,
    candidatesInSystem: 312,
    deletionNotes: 'User requested account deletion via settings. Standard 90-day retention applied.',
    canRestore: true,
    history: [
      { date: '2024-01-20', action: 'Deletion Requested', by: 'Priya Sharma', details: 'User initiated deletion' },
      { date: '2024-01-20', action: 'Confirmation Sent', by: 'System', details: 'Email confirmation sent' },
      { date: '2024-01-20', action: 'Account Deleted', by: 'User Self-Service', details: 'Soft deletion confirmed' },
    ],
  },
  {
    id: 603,
    companyName: 'ViolatorCorp',
    logo: null,
    contactPerson: 'Bad Actor',
    email: 'bad@violator.com',
    phone: '+91 76543 33333',
    website: 'www.violator.com',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Consulting',
    companySize: 'small',
    employeeCount: 18,
    deletionReason: 'policy_violation',
    deletionType: 'permanent',
    deletedOn: '2024-01-12',
    daysSinceDeletion: 11,
    deletedBy: 'Senior Admin',
    purgeDate: '2024-01-19',
    daysUntilPurge: -4,
    dataSize: '1.2 GB',
    jobsPosted: 28,
    candidatesInSystem: 145,
    deletionNotes: 'Multiple severe policy violations. Permanent deletion. All data purged. Cannot be restored.',
    canRestore: false,
    history: [
      { date: '2024-01-10', action: 'Violations Detected', by: 'Compliance Team', details: 'Multiple violations logged' },
      { date: '2024-01-12', action: 'Account Suspended', by: 'Senior Admin', details: 'Immediate suspension' },
      { date: '2024-01-12', action: 'Account Deleted', by: 'Senior Admin', details: 'Permanent deletion ordered' },
      { date: '2024-01-19', action: 'Data Purged', by: 'System', details: 'All data permanently removed' },
    ],
  },
  {
    id: 604,
    companyName: 'FraudCompany Inc',
    logo: null,
    contactPerson: 'Scam Artist',
    email: 'scam@fraud.com',
    phone: '+91 65432 44444',
    website: 'www.fraudcompany.com',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Finance & Banking',
    companySize: 'small',
    employeeCount: 8,
    deletionReason: 'fraud',
    deletionType: 'permanent',
    deletedOn: '2024-01-08',
    daysSinceDeletion: 15,
    deletedBy: 'Fraud Investigation Team',
    purgeDate: '2024-01-10',
    daysUntilPurge: -13,
    dataSize: '850 MB',
    jobsPosted: 12,
    candidatesInSystem: 67,
    deletionNotes: 'CRITICAL: Fraud case. All data destroyed. Company blacklisted. Law enforcement notified.',
    canRestore: false,
    history: [
      { date: '2024-01-05', action: 'Fraud Detected', by: 'System Alert', details: 'Suspicious activity flagged' },
      { date: '2024-01-08', action: 'Investigation Complete', by: 'Fraud Team', details: 'Fraud confirmed' },
      { date: '2024-01-08', action: 'Account Deleted', by: 'Fraud Team', details: 'Immediate permanent deletion' },
      { date: '2024-01-10', action: 'Data Purged', by: 'System', details: 'Emergency data destruction' },
    ],
  },
  {
    id: 605,
    companyName: 'DuplicateCo Systems',
    logo: null,
    contactPerson: 'Same Person',
    email: 'same@duplicate.com',
    phone: '+91 54321 55555',
    website: 'www.duplicateco.com',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    industry: 'Information Technology',
    companySize: 'small',
    employeeCount: 32,
    deletionReason: 'duplicate',
    deletionType: 'soft',
    deletedOn: '2024-01-18',
    daysSinceDeletion: 5,
    deletedBy: 'Verification Team',
    purgeDate: '2024-02-18',
    daysUntilPurge: 26,
    dataSize: '3.1 GB',
    jobsPosted: 18,
    candidatesInSystem: 156,
    deletionNotes: 'Duplicate of existing account. Primary account retained. Can restore if verification error.',
    canRestore: true,
    history: [
      { date: '2024-01-16', action: 'Duplicate Detected', by: 'System', details: 'Matching business ID found' },
      { date: '2024-01-17', action: 'Verification Check', by: 'Verification Team', details: 'Manual verification' },
      { date: '2024-01-18', action: 'Account Deleted', by: 'Verification Team', details: 'Duplicate removed' },
    ],
  },
  {
    id: 606,
    companyName: 'GDPRCompliance Ltd',
    logo: null,
    contactPerson: 'Privacy Officer',
    email: 'privacy@gdpr.com',
    phone: '+91 43210 66666',
    website: 'www.gdprcompliance.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Legal Services',
    companySize: 'small',
    employeeCount: 15,
    deletionReason: 'gdpr_request',
    deletionType: 'permanent',
    deletedOn: '2024-01-14',
    daysSinceDeletion: 9,
    deletedBy: 'GDPR Compliance Team',
    purgeDate: '2024-01-14',
    daysUntilPurge: -9,
    dataSize: '1.8 GB',
    jobsPosted: 8,
    candidatesInSystem: 42,
    deletionNotes: 'GDPR Article 17 - Right to be Forgotten. All personal data permanently erased. Cannot be restored.',
    canRestore: false,
    history: [
      { date: '2024-01-10', action: 'GDPR Request Received', by: 'Privacy Officer', details: 'Formal deletion request' },
      { date: '2024-01-12', action: 'Identity Verified', by: 'GDPR Team', details: 'Request authenticated' },
      { date: '2024-01-14', action: 'Data Erased', by: 'GDPR Team', details: 'All data permanently deleted' },
    ],
  },
  {
    id: 607,
    companyName: 'ClosedBusiness Co',
    logo: null,
    contactPerson: 'Final Manager',
    email: 'final@closed.com',
    phone: '+91 32109 77777',
    website: 'www.closedbusiness.com',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    industry: 'Retail',
    companySize: 'medium',
    employeeCount: 120,
    deletionReason: 'business_closure',
    deletionType: 'soft',
    deletedOn: '2024-01-10',
    daysSinceDeletion: 13,
    deletedBy: 'User Request',
    purgeDate: '2024-04-10',
    daysUntilPurge: 77,
    dataSize: '8.5 GB',
    jobsPosted: 65,
    candidatesInSystem: 428,
    deletionNotes: 'Company ceased operations. Account deleted at user request. Extended retention for records.',
    canRestore: true,
    history: [
      { date: '2024-01-08', action: 'Closure Notification', by: 'Final Manager', details: 'Company closing notice' },
      { date: '2024-01-10', action: 'Final Jobs Removed', by: 'Final Manager', details: 'All listings removed' },
      { date: '2024-01-10', action: 'Account Deleted', by: 'User Request', details: 'Closure deletion request' },
    ],
  },
  {
    id: 608,
    companyName: 'AdminRemoved Corp',
    logo: null,
    contactPerson: 'Removed User',
    email: 'removed@admin.com',
    phone: '+91 21098 88888',
    website: 'www.adminremoved.com',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    industry: 'Manufacturing',
    companySize: 'small',
    employeeCount: 45,
    deletionReason: 'admin_action',
    deletionType: 'soft',
    deletedOn: '2024-01-22',
    daysSinceDeletion: 1,
    deletedBy: 'Super Admin',
    purgeDate: '2024-03-22',
    daysUntilPurge: 58,
    dataSize: '4.2 GB',
    jobsPosted: 22,
    candidatesInSystem: 187,
    deletionNotes: 'Deleted by admin for account cleanup. Non-compliance with verification. Can restore with proper docs.',
    canRestore: true,
    history: [
      { date: '2024-01-20', action: 'Admin Review', by: 'Super Admin', details: 'Account flagged for review' },
      { date: '2024-01-22', action: 'Decision Made', by: 'Super Admin', details: 'Deletion approved' },
      { date: '2024-01-22', action: 'Account Deleted', by: 'Super Admin', details: 'Manual deletion executed' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const softDeleted = employers.filter(e => e.deletionType === 'soft').length;
  const permanent = employers.filter(e => e.deletionType === 'permanent').length;
  const canRestore = employers.filter(e => e.canRestore).length;
  const expiringSoon = employers.filter(e => e.daysUntilPurge >= 0 && e.daysUntilPurge <= 7).length;
  const totalDataSize = employers.reduce((sum, e) => {
    const size = parseFloat(e.dataSize.replace(' GB', '').replace(' MB', ''));
    const inGB = e.dataSize.includes('GB') ? size : size / 1024;
    return sum + inGB;
  }, 0).toFixed(1);

  return { total, softDeleted, permanent, canRestore, expiringSoon, totalDataSize };
};

// ============================================================
// DELETED DETAILS DIALOG
// ============================================================

const DeletedDetailsDialog = ({ open, onClose, employer, onAction }) => {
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
            <Avatar sx={{ bgcolor: employer.deletionType === 'permanent' ? '#450a0a' : '#6b7280', width: 56, height: 56 }}>
              <DeleteIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {employer.companyName}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                Deleted {employer.daysSinceDeletion} days ago
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <DeletionBadge
              label={deletionReasons[employer.deletionReason]?.label}
              deletionReason={employer.deletionReason}
              size="small"
            />
            {employer.deletionType === 'permanent' && (
              <Chip 
                label="PERMANENT" 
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

        {/* Deletion Type & Purge Info */}
        {employer.deletionType === 'soft' ? (
          <Alert 
            severity={employer.daysUntilPurge <= 7 ? 'warning' : 'info'}
            sx={{ 
              mt: 2, 
              bgcolor: employer.daysUntilPurge <= 7 ? 'rgba(251, 191, 36, 0.1)' : 'rgba(59, 130, 246, 0.1)',
              color: employer.daysUntilPurge <= 7 ? '#fbbf24' : '#3b82f6',
              border: `1px solid ${employer.daysUntilPurge <= 7 ? '#fbbf24' : '#3b82f6'}`,
              '& .MuiAlert-icon': { color: employer.daysUntilPurge <= 7 ? '#fbbf24' : '#3b82f6' },
            }}
          >
            Soft Deleted - {employer.daysUntilPurge >= 0 ? `Auto-purge in ${employer.daysUntilPurge} days` : 'Scheduled for purge'}
          </Alert>
        ) : (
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
            PERMANENTLY DELETED - Data has been purged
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
                Deleted By
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {employer.deletedBy}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Deletion Date
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(employer.deletedOn).toLocaleDateString()}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Data Size
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                {employer.dataSize}
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Data Statistics */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Data Overview
        </Typography>
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {employer.jobsPosted}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Jobs Posted
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="h4" sx={{ color: '#764ba2', fontWeight: 700 }}>
                  {employer.candidatesInSystem}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Candidates
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Deletion Notes */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Deletion Notes
        </Typography>
        <InfoCard sx={{ mb: 3, bgcolor: employer.deletionType === 'permanent' ? 'rgba(127, 29, 29, 0.1)' : 'rgba(107, 114, 128, 0.1)' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            {employer.deletionNotes}
          </Typography>
          {employer.deletionType === 'soft' && (
            <>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Auto-Purge Date
                </Typography>
                <Typography variant="caption" sx={{ 
                  color: employer.daysUntilPurge <= 7 ? '#fbbf24' : '#fff', 
                  fontWeight: 600 
                }}>
                  {new Date(employer.purgeDate).toLocaleDateString()}
                </Typography>
              </Box>
            </>
          )}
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
                  <TimelineDot sx={{ bgcolor: employer.deletionType === 'permanent' ? '#450a0a' : '#6b7280' }} />
                  {index < employer.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(107, 114, 128, 0.3)' }} />}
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
        {(action === 'restore' || action === 'purge') && (
          <InfoCard sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'restore' ? 'Restore Account' : 'Permanent Purge'}
            </Typography>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'restore' ? 'Restoration Notes' : 'Purge Confirmation *'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required={action === 'purge'}
              placeholder={action === 'restore' ? 'Reason for restoration...' : 'Type "CONFIRM PURGE" to proceed...'}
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
            disabled={action === 'purge' && adminNotes !== 'CONFIRM PURGE'}
            sx={{
              background: 
                action === 'restore' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                'linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)',
              '&:hover': {
                background: 
                  action === 'restore' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  'linear-gradient(135deg, #450a0a 0%, #1c0000 100%)',
              },
            }}
          >
            Confirm {action === 'restore' ? 'Restoration' : 'Purge'}
          </Button>
        ) : (
          <>
            {employer.canRestore && employer.deletionType === 'soft' && (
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
            {employer.deletionType === 'soft' && (
              <Button
                variant="contained"
                startIcon={<PurgeIcon />}
                onClick={() => setAction('purge')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #450a0a 0%, #1c0000 100%)',
                  },
                }}
              >
                Purge Now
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

const DeletedEmployers = () => {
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
    deletionReason: [],
    deletionType: 'all',
    canRestore: 'all',
    purgeStatus: 'all',
    location: '',
  });

  const stats = calculateStats(mockDeletedEmployers);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockDeletedEmployers.filter(employer => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.deletionReason.length > 0 && !filters.deletionReason.includes(employer.deletionReason)) {
        return false;
      }

      if (filters.deletionType !== 'all') {
        if (filters.deletionType !== employer.deletionType) return false;
      }

      if (filters.canRestore !== 'all') {
        if (filters.canRestore === 'yes' && !employer.canRestore) return false;
        if (filters.canRestore === 'no' && employer.canRestore) return false;
      }

      if (filters.purgeStatus !== 'all') {
        if (filters.purgeStatus === 'expiring' && (employer.daysUntilPurge < 0 || employer.daysUntilPurge > 7)) return false;
        if (filters.purgeStatus === 'scheduled' && employer.daysUntilPurge < 0) return false;
        if (filters.purgeStatus === 'purged' && employer.daysUntilPurge >= 0) return false;
      }

      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [mockDeletedEmployers, searchQuery, filters]);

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
      restore: `✅ ${employer.companyName} restored successfully`,
      purge: `🗑️ ${employer.companyName} permanently purged`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'restore' ? 'success' : 'error'
    });
  };

  const handleBulkPurge = () => {
    console.log('Bulk purging:', selected);
    setSnackbar({ 
      open: true, 
      message: `🗑️ Permanently purged ${selected.length} employers`, 
      severity: 'error' 
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredEmployers.length} deleted employers to ${format}`);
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
                  Total Deleted
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(107, 114, 128, 0.2)', width: 56, height: 56 }}>
                <DeleteIcon sx={{ color: '#6b7280', fontSize: 28 }} />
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
                <Typography variant="h4" sx={{ color: '#6b7280', fontWeight: 700 }}>
                  {stats.softDeleted}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(107, 114, 128, 0.2)', width: 56, height: 56 }}>
                <ArchiveIcon sx={{ color: '#6b7280', fontSize: 28 }} />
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
                <PurgeIcon sx={{ color: '#7f1d1d', fontSize: 28 }} />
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
                  Expiring Soon
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.expiringSoon}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Total Data
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.totalDataSize}GB
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <StorageIcon sx={{ color: '#764ba2', fontSize: 28 }} />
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
                {Object.keys(deletionReasons).map((reason) => (
                  <MenuItem key={reason} value={reason} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.deletionReason.includes(reason)} />
                    <ListItemText primary={deletionReasons[reason].label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Type</InputLabel>
              <StyledSelect
                value={filters.deletionType}
                onChange={(e) => setFilters({ ...filters, deletionType: e.target.value })}
                label="Type"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="soft" sx={{ color: '#fff' }}>Soft Deleted</MenuItem>
                <MenuItem value="permanent" sx={{ color: '#fff' }}>Permanent</MenuItem>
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Purge Status</InputLabel>
              <StyledSelect
                value={filters.purgeStatus}
                onChange={(e) => setFilters({ ...filters, purgeStatus: e.target.value })}
                label="Purge Status"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="expiring" sx={{ color: '#fff' }}>Expiring (≤7d)</MenuItem>
                <MenuItem value="scheduled" sx={{ color: '#fff' }}>Scheduled</MenuItem>
                <MenuItem value="purged" sx={{ color: '#fff' }}>Purged</MenuItem>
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
                  canRestore: 'all',
                  purgeStatus: 'all',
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

        {selected.length > 0 && (
          <Button
            variant="contained"
            startIcon={<PurgeIcon />}
            onClick={handleBulkPurge}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #450a0a 0%, #1c0000 100%)' },
            }}
          >
            Purge ({selected.length})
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
              <TableCell sx={{ fontWeight: 600 }}>Deletion Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Since</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Purge Status</TableCell>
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
                      badgeContent={employer.canRestore ? <RestoreIcon sx={{ fontSize: 14 }} /> : null}
                      color="success"
                      overlap="circular"
                    >
                      <Avatar sx={{ bgcolor: employer.deletionType === 'permanent' ? '#450a0a' : '#6b7280' }}>
                        <DeleteIcon />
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
                    {deletionReasons[employer.deletionReason]?.label}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={employer.deletionType.toUpperCase()}
                    size="small"
                    sx={{
                      bgcolor: employer.deletionType === 'permanent' ? 'rgba(127, 29, 29, 0.2)' : 'rgba(107, 114, 128, 0.2)',
                      color: employer.deletionType === 'permanent' ? '#7f1d1d' : '#6b7280',
                      border: `1px solid ${employer.deletionType === 'permanent' ? '#7f1d1d' : '#6b7280'}`,
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                    {employer.daysSinceDeletion} days
                  </Typography>
                </TableCell>
                <TableCell>
                  {employer.daysUntilPurge >= 0 ? (
                    <Typography variant="body2" sx={{ 
                      color: employer.daysUntilPurge <= 7 ? '#fbbf24' : '#fff', 
                      fontWeight: 600 
                    }}>
                      {employer.daysUntilPurge}d until purge
                    </Typography>
                  ) : (
                    <Chip 
                      label="PURGED" 
                      size="small"
                      sx={{ 
                        bgcolor: 'rgba(127, 29, 29, 0.2)', 
                        color: '#7f1d1d',
                        border: '1px solid #7f1d1d',
                        fontSize: '0.65rem',
                      }}
                    />
                  )}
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
              <StatusIndicator permanent={employer.deletionType === 'permanent'} />
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                <Checkbox
                  checked={selected.includes(employer.id)}
                  onChange={() => handleSelectOne(employer.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <DeletionBadge
                  label={deletionReasons[employer.deletionReason]?.label.split(' ')[0]}
                  deletionReason={employer.deletionReason}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                <Badge
                  badgeContent={employer.canRestore ? <RestoreIcon sx={{ fontSize: 18 }} /> : null}
                  color="success"
                  overlap="circular"
                >
                  <Avatar sx={{ width: 80, height: 80, bgcolor: employer.deletionType === 'permanent' ? '#450a0a' : '#6b7280', mb: 1.5 }}>
                    <DeleteIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                </Badge>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {employer.companyName}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {deletionReasons[employer.deletionReason]?.label}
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
                    color: employer.deletionType === 'permanent' ? '#7f1d1d' : '#6b7280', 
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}>
                    {employer.deletionType}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Days Since
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    {employer.daysSinceDeletion} days
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {employer.daysUntilPurge >= 0 ? 'Until Purge' : 'Status'}
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.daysUntilPurge < 0 ? '#7f1d1d' : employer.daysUntilPurge <= 7 ? '#fbbf24' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysUntilPurge >= 0 ? `${employer.daysUntilPurge}d` : 'PURGED'}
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
          Deleted Employers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Deleted accounts and data retention management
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

      {/* Deleted Details Dialog */}
      <DeletedDetailsDialog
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

export default DeletedEmployers;