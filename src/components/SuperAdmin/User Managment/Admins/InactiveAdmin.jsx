/**
 * ============================================================
 * ⛔ INACTIVE ADMINS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive inactive admin management:
 * - Deactivated and suspended admin accounts
 * - Deactivation reason tracking
 * - Reactivation options
 * - Permanent deletion capability
 * - Pre-deactivation activity history
 * - Deactivation date tracking
 * - Notes and comments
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
  Tooltip,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Menu,
  MenuItem,
  Snackbar,
  ToggleButtonGroup,
  ToggleButton,
  FormControl,
  InputLabel,
  Select,
  Tabs,
  Tab,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Close as CloseIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  AdminPanelSettings as AdminIcon,
  Shield as ShieldIcon,
  PersonOff as PersonOffIcon,
  Block as BlockIcon,
  Groups as GroupsIcon,
  Person as PersonIcon,
  Verified as VerifiedIcon,
  Restore as RestoreIcon,
  History as HistoryIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  ErrorOutline as ErrorIcon,
  Event as EventIcon,
  Notes as NotesIcon,
  AccessTime as TimeIcon,
  Visibility as ViewIcon,
  Lock as LockIcon,
  DeleteForever as DeleteForeverIcon,
  PlaylistAddCheck as ReactivateIcon,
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

const RoleBadge = styled(Chip)(({ role }) => {
  const roleColors = {
    super_admin: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    platform_admin: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
    user_manager: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    payment_manager: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    content_moderator: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    support_admin: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
  };

  const colors = roleColors[role] || roleColors.support_admin;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    inactive: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
    suspended: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
  };

  const colors = statusColors[status] || statusColors.inactive;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

// ============================================================
// ADMIN ROLES
// ============================================================

const adminRoles = {
  super_admin: {
    label: 'Super Admin',
    icon: ShieldIcon,
    color: '#ef4444',
  },
  platform_admin: {
    label: 'Platform Admin',
    icon: AdminIcon,
    color: '#8b5cf6',
  },
  user_manager: {
    label: 'User Manager',
    icon: GroupsIcon,
    color: '#3b82f6',
  },
  payment_manager: {
    label: 'Payment Manager',
    icon: PersonIcon,
    color: '#22c55e',
  },
  content_moderator: {
    label: 'Content Moderator',
    icon: VerifiedIcon,
    color: '#fbbf24',
  },
  support_admin: {
    label: 'Support Admin',
    icon: PersonIcon,
    color: '#9ca3af',
  },
};

// Deactivation reasons
const deactivationReasons = [
  'Employee Left Company',
  'Role No Longer Needed',
  'Security Violation',
  'Policy Violation',
  'Performance Issues',
  'Department Restructuring',
  'Temporary Leave',
  'Contract Ended',
  'Other',
];

// ============================================================
// MOCK DATA - INACTIVE ADMINS ONLY
// ============================================================

const mockInactiveAdmins = [
  {
    id: 7,
    name: 'Rahul Verma',
    email: 'rahul.verma@portal.com',
    phone: '+91 32109 87654',
    avatar: null,
    role: 'user_manager',
    department: 'HR',
    status: 'inactive',
    deactivatedDate: '2024-01-15',
    deactivatedBy: 'Rajesh Kumar',
    deactivationReason: 'Employee Left Company',
    lastActiveBeforeDeactivation: '2024-01-15 05:30 PM',
    loginCount: 198,
    location: { city: 'Kolkata', state: 'West Bengal' },
    actionsBeforeDeactivation: 445,
    notes: 'Moved to competitor company. Exit interview completed.',
    createdDate: '2023-07-22',
    daysInactive: 9,
  },
  {
    id: 8,
    name: 'Kavita Mehta',
    email: 'kavita.mehta@portal.com',
    phone: '+91 21098 76543',
    avatar: null,
    role: 'platform_admin',
    department: 'Operations',
    status: 'suspended',
    deactivatedDate: '2024-01-10',
    deactivatedBy: 'Rajesh Kumar',
    deactivationReason: 'Security Violation',
    lastActiveBeforeDeactivation: '2024-01-10 03:20 PM',
    loginCount: 156,
    location: { city: 'Jaipur', state: 'Rajasthan' },
    actionsBeforeDeactivation: 312,
    notes: 'Unauthorized access attempt detected. Under investigation.',
    createdDate: '2023-08-30',
    daysInactive: 14,
  },
  {
    id: 11,
    name: 'Ravi Shankar',
    email: 'ravi.shankar@portal.com',
    phone: '+91 19876 54321',
    avatar: null,
    role: 'content_moderator',
    department: 'Content',
    status: 'inactive',
    deactivatedDate: '2024-01-05',
    deactivatedBy: 'Priya Sharma',
    deactivationReason: 'Temporary Leave',
    lastActiveBeforeDeactivation: '2024-01-05 06:00 PM',
    loginCount: 87,
    location: { city: 'Indore', state: 'Madhya Pradesh' },
    actionsBeforeDeactivation: 178,
    notes: 'On medical leave for 3 months. Will reactivate upon return.',
    createdDate: '2023-11-20',
    daysInactive: 19,
  },
  {
    id: 12,
    name: 'Meera Krishnan',
    email: 'meera.krishnan@portal.com',
    phone: '+91 18765 43210',
    avatar: null,
    role: 'support_admin',
    department: 'Support',
    status: 'inactive',
    deactivatedDate: '2023-12-28',
    deactivatedBy: 'Priya Sharma',
    deactivationReason: 'Contract Ended',
    lastActiveBeforeDeactivation: '2023-12-28 05:00 PM',
    loginCount: 234,
    location: { city: 'Coimbatore', state: 'Tamil Nadu' },
    actionsBeforeDeactivation: 567,
    notes: 'Contract period completed. Performance was excellent.',
    createdDate: '2023-06-01',
    daysInactive: 27,
  },
  {
    id: 13,
    name: 'Suresh Reddy',
    email: 'suresh.reddy@portal.com',
    phone: '+91 17654 32109',
    avatar: null,
    role: 'payment_manager',
    department: 'Finance',
    status: 'suspended',
    deactivatedDate: '2024-01-18',
    deactivatedBy: 'Rajesh Kumar',
    deactivationReason: 'Policy Violation',
    lastActiveBeforeDeactivation: '2024-01-18 04:15 PM',
    loginCount: 345,
    location: { city: 'Visakhapatnam', state: 'Andhra Pradesh' },
    actionsBeforeDeactivation: 789,
    notes: 'Multiple policy violations reported. HR review pending.',
    createdDate: '2023-05-15',
    daysInactive: 6,
  },
];

// Calculate statistics
const calculateStats = (admins) => {
  const total = admins.length;
  const inactive = admins.filter(a => a.status === 'inactive').length;
  const suspended = admins.filter(a => a.status === 'suspended').length;
  const thisMonth = admins.filter(a => {
    const deactivated = new Date(a.deactivatedDate);
    const now = new Date();
    return deactivated.getMonth() === now.getMonth() && deactivated.getFullYear() === now.getFullYear();
  }).length;
  const avgDaysInactive = Math.round(admins.reduce((sum, a) => sum + a.daysInactive, 0) / total);

  return { total, inactive, suspended, thisMonth, avgDaysInactive };
};

// ============================================================
// ADMIN DETAILS DIALOG
// ============================================================

const AdminDetailsDialog = ({ open, onClose, admin }) => {
  const [tabValue, setTabValue] = useState(0);

  if (!admin) return null;

  const roleInfo = adminRoles[admin.role];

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
            <Avatar sx={{ bgcolor: roleInfo.color, width: 56, height: 56 }}>
              {admin.name.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {admin.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {roleInfo.label} • {admin.department}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <StatusBadge 
              label={admin.status.toUpperCase()} 
              status={admin.status} 
              size="small" 
            />
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 48 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Deactivation Details" />
          <Tab label="Activity History" />
        </Tabs>

        {/* Tab 1: Overview */}
        {tabValue === 0 && (
          <Box>
            <Alert
              severity="warning"
              icon={<WarningIcon />}
              sx={{
                mb: 3,
                bgcolor: 'rgba(251, 191, 36, 0.1)',
                color: '#fbbf24',
                border: '1px solid #fbbf24',
                '& .MuiAlert-icon': { color: '#fbbf24' },
              }}
            >
              This account has been <strong>{admin.status}</strong> for <strong>{admin.daysInactive} days</strong>
            </Alert>

            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Contact Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <EmailIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.email}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PhoneIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.phone}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <LocationIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.location.city}, {admin.location.state}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <RoleBadge label={roleInfo.label} role={admin.role} size="small" />
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Account Statistics
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {admin.loginCount}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Total Logins
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(139, 92, 246, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                      {admin.actionsBeforeDeactivation}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Total Actions
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(251, 191, 36, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                      {admin.daysInactive}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Days Inactive
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(156, 163, 175, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#9ca3af', fontWeight: 700 }}>
                      {Math.round((new Date() - new Date(admin.createdDate)) / (1000 * 60 * 60 * 24))}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Days Active
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Tab 2: Deactivation Details */}
        {tabValue === 1 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Deactivation Information
              </Typography>
              <List dense>
                <ListItem>
                  <EventIcon sx={{ fontSize: 20, color: '#ef4444', mr: 2 }} />
                  <ListItemText
                    primary="Deactivation Date"
                    secondary={new Date(admin.deactivatedDate).toLocaleDateString()}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                    secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                  />
                </ListItem>
                <ListItem>
                  <PersonIcon sx={{ fontSize: 20, color: '#8b5cf6', mr: 2 }} />
                  <ListItemText
                    primary="Deactivated By"
                    secondary={admin.deactivatedBy}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                    secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                  />
                </ListItem>
                <ListItem>
                  <ErrorIcon sx={{ fontSize: 20, color: '#fbbf24', mr: 2 }} />
                  <ListItemText
                    primary="Reason"
                    secondary={admin.deactivationReason}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                    secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                  />
                </ListItem>
                <ListItem>
                  <TimeIcon sx={{ fontSize: 20, color: '#3b82f6', mr: 2 }} />
                  <ListItemText
                    primary="Last Active Before Deactivation"
                    secondary={admin.lastActiveBeforeDeactivation}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                    secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                  />
                </ListItem>
              </List>
            </InfoCard>

            {admin.notes && (
              <InfoCard>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                  <NotesIcon sx={{ fontSize: 18, mr: 1, verticalAlign: 'middle' }} />
                  Notes
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                  {admin.notes}
                </Typography>
              </InfoCard>
            )}
          </Box>
        )}

        {/* Tab 3: Activity History */}
        {tabValue === 2 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Pre-Deactivation Activity
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                    Account Created
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {new Date(admin.createdDate).toLocaleDateString()}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                    Total Login Count
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {admin.loginCount} logins
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                    Total Actions Performed
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {admin.actionsBeforeDeactivation} actions
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                    Active Duration
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {Math.round((new Date(admin.deactivatedDate) - new Date(admin.createdDate)) / (1000 * 60 * 60 * 24))} days
                  </Typography>
                </Grid>
              </Grid>
            </InfoCard>

            <Alert
              severity="info"
              icon={<InfoIcon />}
              sx={{
                bgcolor: 'rgba(59, 130, 246, 0.1)',
                color: '#3b82f6',
                border: '1px solid #3b82f6',
                '& .MuiAlert-icon': { color: '#3b82f6' },
              }}
            >
              Full activity logs are available in the Activity Logs section
            </Alert>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        <Button
          variant="outlined"
          startIcon={<DeleteForeverIcon />}
          sx={{
            borderColor: '#ef4444',
            color: '#ef4444',
            '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
          }}
        >
          Delete Permanently
        </Button>
        <Button
          variant="contained"
          startIcon={<RestoreIcon />}
          sx={{
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
          }}
        >
          Reactivate Admin
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// REACTIVATE DIALOG
// ============================================================

const ReactivateDialog = ({ open, onClose, admin, onConfirm }) => {
  if (!admin) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
          Reactivate Admin Account
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ pt: 3 }}>
        <Alert
          severity="success"
          icon={<CheckCircleIcon />}
          sx={{
            mb: 2,
            bgcolor: 'rgba(34, 197, 94, 0.1)',
            color: '#22c55e',
            border: '1px solid #22c55e',
            '& .MuiAlert-icon': { color: '#22c55e' },
          }}
        >
          This will restore full access to the account
        </Alert>
        <Typography sx={{ color: '#fff', mb: 2 }}>
          Are you sure you want to reactivate <strong>{admin.name}</strong>'s admin account?
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          The admin will regain access to all their previous permissions and will be able to log in immediately.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onConfirm}
          startIcon={<RestoreIcon />}
          sx={{
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
          }}
        >
          Reactivate Account
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const InactiveAdmins = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [reactivateDialogOpen, setReactivateDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [statusFilter, setStatusFilter] = useState('all');
  const [reasonFilter, setReasonFilter] = useState('all');

  const stats = calculateStats(mockInactiveAdmins);

  // Filtering & Search Logic
  const filteredAdmins = useMemo(() => {
    return mockInactiveAdmins.filter(admin => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        admin.name.toLowerCase().includes(searchLower) ||
        admin.email.toLowerCase().includes(searchLower) ||
        admin.phone.includes(searchQuery) ||
        admin.department.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (statusFilter !== 'all' && admin.status !== statusFilter) return false;
      if (reasonFilter !== 'all' && admin.deactivationReason !== reasonFilter) return false;

      return true;
    });
  }, [searchQuery, statusFilter, reasonFilter]);

  // Pagination
  const paginatedAdmins = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredAdmins.slice(start, start + rowsPerPage);
  }, [filteredAdmins, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedAdmins.map(a => a.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (admin) => {
    setSelectedAdmin(admin);
    setDetailsDialogOpen(true);
  };

  const handleReactivate = (admin) => {
    setSelectedAdmin(admin);
    setReactivateDialogOpen(true);
  };

  const confirmReactivate = () => {
    console.log('Reactivating admin:', selectedAdmin.id);
    setSnackbar({
      open: true,
      message: `✅ ${selectedAdmin.name}'s account has been reactivated`,
      severity: 'success'
    });
    setReactivateDialogOpen(false);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredAdmins.length} admins to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  const handleDelete = (adminId) => {
    console.log('Permanently deleting admin:', adminId);
    setSnackbar({
      open: true,
      message: '⚠️ Admin account permanently deleted',
      severity: 'warning'
    });
  };

  // Get unique reasons
  const uniqueReasons = [...new Set(mockInactiveAdmins.map(a => a.deactivationReason))];

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Inactive
                </Typography>
                <Typography variant="h4" sx={{ color: '#9ca3af', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(156, 163, 175, 0.2)', width: 56, height: 56 }}>
                <PersonOffIcon sx={{ color: '#9ca3af', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Suspended
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.suspended}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <BlockIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Deactivated
                </Typography>
                <Typography variant="h4" sx={{ color: '#6b7280', fontWeight: 700 }}>
                  {stats.inactive}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(107, 114, 128, 0.2)', width: 56, height: 56 }}>
                <LockIcon sx={{ color: '#6b7280', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  This Month
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.thisMonth}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <HistoryIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <SearchField
          placeholder="Search by name, email, phone, department..."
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

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Status</InputLabel>
          <StyledSelect
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            label="Status"
          >
            <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
            <MenuItem value="inactive" sx={{ color: '#fff' }}>Inactive</MenuItem>
            <MenuItem value="suspended" sx={{ color: '#fff' }}>Suspended</MenuItem>
          </StyledSelect>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Reason</InputLabel>
          <StyledSelect
            value={reasonFilter}
            onChange={(e) => setReasonFilter(e.target.value)}
            label="Reason"
          >
            <MenuItem value="all" sx={{ color: '#fff' }}>All Reasons</MenuItem>
            {uniqueReasons.map((reason) => (
              <MenuItem key={reason} value={reason} sx={{ color: '#fff' }}>
                {reason}
              </MenuItem>
            ))}
          </StyledSelect>
        </FormControl>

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
            <DownloadIcon sx={{ mr: 1 }} /> Export to Excel
          </MenuItem>
          <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
            <DownloadIcon sx={{ mr: 1 }} /> Export to CSV
          </MenuItem>
          <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
            <DownloadIcon sx={{ mr: 1 }} /> Export to PDF
          </MenuItem>
        </Menu>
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
                  checked={selected.length === paginatedAdmins.length && paginatedAdmins.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedAdmins.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Admin</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Deactivated</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedAdmins.map((admin) => {
              const roleInfo = adminRoles[admin.role];
              return (
                <TableRow key={admin.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selected.includes(admin.id)}
                      onChange={() => handleSelectOne(admin.id)}
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ bgcolor: roleInfo.color, opacity: 0.6 }}>
                        {admin.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {admin.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {admin.department}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                        <EmailIcon sx={{ fontSize: 14 }} /> {admin.email}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PhoneIcon sx={{ fontSize: 12 }} /> {admin.phone}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <RoleBadge label={roleInfo.label} role={admin.role} size="small" />
                  </TableCell>
                  <TableCell>
                    <StatusBadge 
                      label={admin.status.toUpperCase()} 
                      status={admin.status} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.deactivationReason}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        {new Date(admin.deactivatedDate).toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {admin.daysInactive} days ago
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="View Details">
                        <ActionButton size="small" onClick={() => handleViewDetails(admin)}>
                          <ViewIcon fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                      <Tooltip title="Reactivate">
                        <ActionButton size="small" onClick={() => handleReactivate(admin)}>
                          <RestoreIcon fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                      <Tooltip title="Delete Permanently">
                        <ActionButton size="small" onClick={() => handleDelete(admin.id)}>
                          <DeleteIcon fontSize="small" />
                        </ActionButton>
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
        count={filteredAdmins.length}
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
        {paginatedAdmins.map((admin) => {
          const roleInfo = adminRoles[admin.role];
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={admin.id}>
              <GridCard>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                  <Checkbox
                    checked={selected.includes(admin.id)}
                    onChange={() => handleSelectOne(admin.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  <StatusBadge 
                    label={admin.status.toUpperCase()} 
                    status={admin.status} 
                    size="small" 
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ width: 80, height: 80, bgcolor: roleInfo.color, mb: 1.5, opacity: 0.6 }}>
                    <roleInfo.icon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                    {admin.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                    {roleInfo.label}
                  </Typography>
                  <RoleBadge label={admin.department} role={admin.role} size="small" />
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                    <EmailIcon sx={{ fontSize: 12 }} /> {admin.email}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                    <PhoneIcon sx={{ fontSize: 12 }} /> {admin.phone}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon sx={{ fontSize: 12 }} /> {admin.location.city}
                  </Typography>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Deactivation Reason
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                    {admin.deactivationReason}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Inactive Since
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fbbf24', fontWeight: 600 }}>
                    {admin.daysInactive} days ago
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<RestoreIcon />}
                  onClick={() => handleReactivate(admin)}
                  sx={{
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
                    mb: 1,
                  }}
                >
                  Reactivate
                </Button>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(admin)}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.2)',
                    color: '#fff',
                    '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                  }}
                >
                  View Details
                </Button>
              </GridCard>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredAdmins.length}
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
          Inactive Admins
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage deactivated and suspended administrator accounts
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Admin Details Dialog */}
      <AdminDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        admin={selectedAdmin}
      />

      {/* Reactivate Dialog */}
      <ReactivateDialog
        open={reactivateDialogOpen}
        onClose={() => setReactivateDialogOpen(false)}
        admin={selectedAdmin}
        onConfirm={confirmReactivate}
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
            background: {
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }[snackbar.severity],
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

export default InactiveAdmins;