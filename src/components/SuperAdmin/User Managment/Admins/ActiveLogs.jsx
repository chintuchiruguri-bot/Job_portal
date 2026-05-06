/**
 * ============================================================
 * 📜 ACTIVITY LOGS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive admin activity audit trail:
 * - Timeline view of all admin activities
 * - Filter by admin, action type, date range, module
 * - Activity categorization and severity levels
 * - Detailed activity descriptions
 * - IP tracking and session information
 * - Export logs to Excel/CSV/PDF
 * - Real-time activity feed
 * - Search functionality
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
  FormControl,
  InputLabel,
  Select,
  Collapse,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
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
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  AdminPanelSettings as AdminIcon,
  Shield as ShieldIcon,
  Groups as GroupsIcon,
  Business as BusinessIcon,
  Payment as PaymentIcon,
  Settings as SettingsIcon,
  Security as SecurityIcon,
  Analytics as AnalyticsIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as SuccessIcon,
  Person as PersonIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Visibility as ViewIcon,
  Block as BlockIcon,
  Restore as RestoreIcon,
  Email as EmailIcon,
  Computer as ComputerIcon,
  AccessTime as TimeIcon,
  Event as EventIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Timeline as TimelineIcon,
  TableChart as TableViewIcon,
  History as HistoryIcon,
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

const FilterPanel = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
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

const SeverityBadge = styled(Chip)(({ severity }) => {
  const severityColors = {
    info: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    success: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    warning: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    error: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    critical: { bg: 'rgba(220, 38, 38, 0.2)', border: '#dc2626', text: '#dc2626' },
  };

  const colors = severityColors[severity] || severityColors.info;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.7rem',
  };
});

const ActivityCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

// ============================================================
// ACTIVITY CATEGORIES & ICONS
// ============================================================

const activityCategories = {
  user_management: {
    label: 'User Management',
    icon: GroupsIcon,
    color: '#3b82f6',
  },
  company_management: {
    label: 'Company Management',
    icon: BusinessIcon,
    color: '#8b5cf6',
  },
  payment: {
    label: 'Payment',
    icon: PaymentIcon,
    color: '#22c55e',
  },
  settings: {
    label: 'Settings',
    icon: SettingsIcon,
    color: '#fbbf24',
  },
  security: {
    label: 'Security',
    icon: SecurityIcon,
    color: '#ef4444',
  },
  admin_management: {
    label: 'Admin Management',
    icon: AdminIcon,
    color: '#667eea',
  },
  analytics: {
    label: 'Analytics',
    icon: AnalyticsIcon,
    color: '#06b6d4',
  },
  system: {
    label: 'System',
    icon: SettingsIcon,
    color: '#9ca3af',
  },
};

const actionTypes = {
  create: { label: 'Created', icon: AddIcon, color: '#22c55e' },
  edit: { label: 'Edited', icon: EditIcon, color: '#3b82f6' },
  delete: { label: 'Deleted', icon: DeleteIcon, color: '#ef4444' },
  view: { label: 'Viewed', icon: ViewIcon, color: '#9ca3af' },
  approve: { label: 'Approved', icon: SuccessIcon, color: '#22c55e' },
  reject: { label: 'Rejected', icon: BlockIcon, color: '#ef4444' },
  suspend: { label: 'Suspended', icon: BlockIcon, color: '#fbbf24' },
  restore: { label: 'Restored', icon: RestoreIcon, color: '#22c55e' },
  login: { label: 'Logged In', icon: PersonIcon, color: '#667eea' },
  logout: { label: 'Logged Out', icon: PersonIcon, color: '#9ca3af' },
  export: { label: 'Exported', icon: DownloadIcon, color: '#8b5cf6' },
};

// ============================================================
// MOCK DATA - ACTIVITY LOGS
// ============================================================

const mockActivityLogs = [
  {
    id: 1,
    timestamp: '2024-01-24 10:30:15',
    admin: 'Rajesh Kumar',
    adminRole: 'Super Admin',
    category: 'admin_management',
    action: 'create',
    severity: 'success',
    description: 'Created new admin account for "Neha Joshi"',
    details: 'Role: Content Moderator, Department: Content',
    ipAddress: '192.168.1.100',
    sessionId: 'sess_abc123',
    module: 'Admins',
    target: 'Neha Joshi',
  },
  {
    id: 2,
    timestamp: '2024-01-24 10:15:42',
    admin: 'Priya Sharma',
    adminRole: 'Platform Admin',
    category: 'user_management',
    action: 'approve',
    severity: 'success',
    description: 'Approved employer verification for "Tech Solutions Pvt Ltd"',
    details: 'Company ID: 12345, Verification documents reviewed',
    ipAddress: '192.168.1.101',
    sessionId: 'sess_def456',
    module: 'Companies',
    target: 'Tech Solutions Pvt Ltd',
  },
  {
    id: 3,
    timestamp: '2024-01-24 09:55:20',
    admin: 'Rajesh Kumar',
    adminRole: 'Super Admin',
    category: 'security',
    action: 'suspend',
    severity: 'warning',
    description: 'Suspended admin account "Kavita Mehta" due to security violation',
    details: 'Reason: Unauthorized access attempt detected',
    ipAddress: '192.168.1.100',
    sessionId: 'sess_abc123',
    module: 'Admins',
    target: 'Kavita Mehta',
  },
  {
    id: 4,
    timestamp: '2024-01-24 09:30:10',
    admin: 'Sneha Reddy',
    adminRole: 'Payment Manager',
    category: 'payment',
    action: 'edit',
    severity: 'info',
    description: 'Processed refund for subscription payment',
    details: 'Amount: ₹2,999, Transaction ID: TXN_789456',
    ipAddress: '192.168.1.103',
    sessionId: 'sess_ghi789',
    module: 'Payments',
    target: 'Transaction #789456',
  },
  {
    id: 5,
    timestamp: '2024-01-24 09:10:35',
    admin: 'Amit Patel',
    adminRole: 'User Manager',
    category: 'user_management',
    action: 'delete',
    severity: 'error',
    description: 'Deleted jobseeker account "John Doe" permanently',
    details: 'Reason: Policy violation, User ID: 98765',
    ipAddress: '192.168.1.102',
    sessionId: 'sess_jkl012',
    module: 'Jobseekers',
    target: 'John Doe',
  },
  {
    id: 6,
    timestamp: '2024-01-24 08:45:22',
    admin: 'Priya Sharma',
    adminRole: 'Platform Admin',
    category: 'settings',
    action: 'edit',
    severity: 'warning',
    description: 'Updated platform-wide settings',
    details: 'Changed: Email notification frequency, Default language',
    ipAddress: '192.168.1.101',
    sessionId: 'sess_def456',
    module: 'Settings',
    target: 'Platform Settings',
  },
  {
    id: 7,
    timestamp: '2024-01-24 08:20:18',
    admin: 'Anjali Gupta',
    adminRole: 'Support Admin',
    category: 'user_management',
    action: 'view',
    severity: 'info',
    description: 'Viewed jobseeker profile for support ticket',
    details: 'Ticket ID: TICK_567890, Issue: Profile update',
    ipAddress: '192.168.1.105',
    sessionId: 'sess_mno345',
    module: 'Jobseekers',
    target: 'Profile #567890',
  },
  {
    id: 8,
    timestamp: '2024-01-24 08:00:05',
    admin: 'Rajesh Kumar',
    adminRole: 'Super Admin',
    category: 'admin_management',
    action: 'login',
    severity: 'info',
    description: 'Logged into Super Admin dashboard',
    details: 'Location: Mumbai, Device: Chrome on Windows',
    ipAddress: '192.168.1.100',
    sessionId: 'sess_abc123',
    module: 'Authentication',
    target: 'System',
  },
  {
    id: 9,
    timestamp: '2024-01-23 18:30:44',
    admin: 'Vikram Singh',
    adminRole: 'Content Moderator',
    category: 'user_management',
    action: 'approve',
    severity: 'success',
    description: 'Approved job posting "Senior Software Engineer"',
    details: 'Company: ABC Corp, Posted by: Employer#12345',
    ipAddress: '192.168.1.104',
    sessionId: 'sess_pqr678',
    module: 'Job Postings',
    target: 'Job #12345',
  },
  {
    id: 10,
    timestamp: '2024-01-23 17:15:30',
    admin: 'Priya Sharma',
    adminRole: 'Platform Admin',
    category: 'analytics',
    action: 'export',
    severity: 'info',
    description: 'Exported user analytics report',
    details: 'Format: Excel, Date Range: Jan 1-23, 2024',
    ipAddress: '192.168.1.101',
    sessionId: 'sess_def456',
    module: 'Analytics',
    target: 'User Report',
  },
  {
    id: 11,
    timestamp: '2024-01-23 16:45:12',
    admin: 'Sneha Reddy',
    adminRole: 'Payment Manager',
    category: 'payment',
    action: 'create',
    severity: 'success',
    description: 'Created new subscription plan "Enterprise Pro"',
    details: 'Price: ₹9,999/month, Features: 10 included',
    ipAddress: '192.168.1.103',
    sessionId: 'sess_ghi789',
    module: 'Subscriptions',
    target: 'Plan #Enterprise',
  },
  {
    id: 12,
    timestamp: '2024-01-23 15:20:55',
    admin: 'Rajesh Kumar',
    adminRole: 'Super Admin',
    category: 'security',
    action: 'view',
    severity: 'critical',
    description: 'Reviewed security audit logs for suspicious activity',
    details: 'Found 3 failed login attempts from unknown IP',
    ipAddress: '192.168.1.100',
    sessionId: 'sess_abc123',
    module: 'Security',
    target: 'Audit Logs',
  },
  {
    id: 13,
    timestamp: '2024-01-23 14:50:33',
    admin: 'Amit Patel',
    adminRole: 'User Manager',
    category: 'company_management',
    action: 'reject',
    severity: 'warning',
    description: 'Rejected company verification for "XYZ Enterprises"',
    details: 'Reason: Invalid documents, Missing registration certificate',
    ipAddress: '192.168.1.102',
    sessionId: 'sess_jkl012',
    module: 'Companies',
    target: 'XYZ Enterprises',
  },
  {
    id: 14,
    timestamp: '2024-01-23 13:25:20',
    admin: 'Priya Sharma',
    adminRole: 'Platform Admin',
    category: 'admin_management',
    action: 'edit',
    severity: 'info',
    description: 'Updated admin permissions for "Anjali Gupta"',
    details: 'Added: User Management, Removed: Payment Control',
    ipAddress: '192.168.1.101',
    sessionId: 'sess_def456',
    module: 'Admins',
    target: 'Anjali Gupta',
  },
  {
    id: 15,
    timestamp: '2024-01-23 12:10:15',
    admin: 'Vikram Singh',
    adminRole: 'Content Moderator',
    category: 'user_management',
    action: 'delete',
    severity: 'error',
    description: 'Removed inappropriate job posting',
    details: 'Reason: Spam content, Reported by 5 users',
    ipAddress: '192.168.1.104',
    sessionId: 'sess_pqr678',
    module: 'Job Postings',
    target: 'Job #99999',
  },
];

// Calculate statistics
const calculateStats = (logs) => {
  const total = logs.length;
  const today = logs.filter(log => {
    const logDate = new Date(log.timestamp);
    const now = new Date();
    return logDate.toDateString() === now.toDateString();
  }).length;
  const critical = logs.filter(log => log.severity === 'critical' || log.severity === 'error').length;
  const categories = [...new Set(logs.map(log => log.category))].length;

  return { total, today, critical, categories };
};

// ============================================================
// ACTIVITY DETAILS DIALOG
// ============================================================

const ActivityDetailsDialog = ({ open, onClose, activity }) => {
  if (!activity) return null;

  const categoryInfo = activityCategories[activity.category];
  const actionInfo = actionTypes[activity.action];
  const CategoryIcon = categoryInfo?.icon || InfoIcon;
  const ActionIcon = actionInfo?.icon || InfoIcon;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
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
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
            Activity Details
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SeverityBadge label={activity.severity.toUpperCase()} severity={activity.severity} size="small" />
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Activity Description */}
        <Paper sx={{ p: 2, mb: 3, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Avatar sx={{ bgcolor: categoryInfo?.color + '30', width: 48, height: 48 }}>
              <CategoryIcon sx={{ color: categoryInfo?.color, fontSize: 24 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                {activity.description}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {categoryInfo?.label} • {actionInfo?.label}
              </Typography>
            </Box>
          </Box>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
            {activity.details}
          </Typography>
        </Paper>

        {/* Admin Information */}
        <Paper sx={{ p: 2, mb: 3, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Admin Information
          </Typography>
          <List dense>
            <ListItem sx={{ px: 0 }}>
              <PersonIcon sx={{ fontSize: 20, color: '#667eea', mr: 2 }} />
              <ListItemText
                primary="Admin Name"
                secondary={activity.admin}
                primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }}
                secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
              />
            </ListItem>
            <ListItem sx={{ px: 0 }}>
              <ShieldIcon sx={{ fontSize: 20, color: '#8b5cf6', mr: 2 }} />
              <ListItemText
                primary="Role"
                secondary={activity.adminRole}
                primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }}
                secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
              />
            </ListItem>
          </List>
        </Paper>

        {/* Technical Details */}
        <Paper sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Technical Details
          </Typography>
          <List dense>
            <ListItem sx={{ px: 0 }}>
              <TimeIcon sx={{ fontSize: 20, color: '#3b82f6', mr: 2 }} />
              <ListItemText
                primary="Timestamp"
                secondary={activity.timestamp}
                primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }}
                secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
              />
            </ListItem>
            <ListItem sx={{ px: 0 }}>
              <ComputerIcon sx={{ fontSize: 20, color: '#22c55e', mr: 2 }} />
              <ListItemText
                primary="IP Address"
                secondary={activity.ipAddress}
                primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }}
                secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
              />
            </ListItem>
            <ListItem sx={{ px: 0 }}>
              <SecurityIcon sx={{ fontSize: 20, color: '#fbbf24', mr: 2 }} />
              <ListItemText
                primary="Session ID"
                secondary={activity.sessionId}
                primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }}
                secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
              />
            </ListItem>
            <ListItem sx={{ px: 0 }}>
              <SettingsIcon sx={{ fontSize: 20, color: '#9ca3af', mr: 2 }} />
              <ListItemText
                primary="Module"
                secondary={activity.module}
                primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' } }}
                secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
              />
            </ListItem>
          </List>
        </Paper>
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const ActivityLogs = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter States
  const [filters, setFilters] = useState({
    admin: 'all',
    category: 'all',
    action: 'all',
    severity: 'all',
    dateRange: 'all',
  });

  const stats = calculateStats(mockActivityLogs);

  // Filtering & Search Logic
  const filteredLogs = useMemo(() => {
    return mockActivityLogs.filter(log => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        log.admin.toLowerCase().includes(searchLower) ||
        log.description.toLowerCase().includes(searchLower) ||
        log.details.toLowerCase().includes(searchLower) ||
        log.target.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.admin !== 'all' && log.admin !== filters.admin) return false;
      if (filters.category !== 'all' && log.category !== filters.category) return false;
      if (filters.action !== 'all' && log.action !== filters.action) return false;
      if (filters.severity !== 'all' && log.severity !== filters.severity) return false;

      if (filters.dateRange !== 'all') {
        const logDate = new Date(log.timestamp);
        const now = new Date();
        if (filters.dateRange === 'today' && logDate.toDateString() !== now.toDateString()) return false;
        if (filters.dateRange === 'week') {
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          if (logDate < weekAgo) return false;
        }
      }

      return true;
    });
  }, [searchQuery, filters]);

  // Pagination
  const paginatedLogs = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredLogs.slice(start, start + rowsPerPage);
  }, [filteredLogs, page, rowsPerPage]);

  // Handlers
  const handleViewDetails = (activity) => {
    setSelectedActivity(activity);
    setDetailsDialogOpen(true);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredLogs.length} activity logs to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get unique admins
  const uniqueAdmins = [...new Set(mockActivityLogs.map(log => log.admin))];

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
                  Total Activities
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <HistoryIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Today
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.today}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <EventIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Critical/Error
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.critical}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Categories
                </Typography>
                <Typography variant="h4" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                  {stats.categories}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(139, 92, 246, 0.2)', width: 56, height: 56 }}>
                <FilterIcon sx={{ color: '#8b5cf6', fontSize: 28 }} />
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
          <FilterIcon /> Advanced Filters
        </Typography>
        <IconButton size="small" onClick={() => setFilterOpen(!filterOpen)} sx={{ color: '#fff' }}>
          {filterOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
      </Box>

      <Collapse in={filterOpen}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Admin</InputLabel>
              <StyledSelect
                value={filters.admin}
                onChange={(e) => setFilters({ ...filters, admin: e.target.value })}
                label="Admin"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Admins</MenuItem>
                {uniqueAdmins.map((admin) => (
                  <MenuItem key={admin} value={admin} sx={{ color: '#fff' }}>
                    {admin}
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Category</InputLabel>
              <StyledSelect
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                label="Category"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Categories</MenuItem>
                {Object.entries(activityCategories).map(([key, cat]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>
                    {cat.label}
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Action</InputLabel>
              <StyledSelect
                value={filters.action}
                onChange={(e) => setFilters({ ...filters, action: e.target.value })}
                label="Action"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Actions</MenuItem>
                {Object.entries(actionTypes).map(([key, action]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>
                    {action.label}
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Severity</InputLabel>
              <StyledSelect
                value={filters.severity}
                onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
                label="Severity"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Levels</MenuItem>
                <MenuItem value="info" sx={{ color: '#fff' }}>Info</MenuItem>
                <MenuItem value="success" sx={{ color: '#fff' }}>Success</MenuItem>
                <MenuItem value="warning" sx={{ color: '#fff' }}>Warning</MenuItem>
                <MenuItem value="error" sx={{ color: '#fff' }}>Error</MenuItem>
                <MenuItem value="critical" sx={{ color: '#fff' }}>Critical</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Date Range</InputLabel>
              <StyledSelect
                value={filters.dateRange}
                onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                label="Date Range"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Time</MenuItem>
                <MenuItem value="today" sx={{ color: '#fff' }}>Today</MenuItem>
                <MenuItem value="week" sx={{ color: '#fff' }}>Last 7 Days</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setFilters({
                  admin: 'all',
                  category: 'all',
                  action: 'all',
                  severity: 'all',
                  dateRange: 'all',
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
          placeholder="Search activities, descriptions, admins..."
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
          <ToggleButton value="timeline"><TimelineIcon /></ToggleButton>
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
              <TableCell sx={{ fontWeight: 600 }}>Timestamp</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Admin</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Severity</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedLogs.map((log) => {
              const categoryInfo = activityCategories[log.category];
              const actionInfo = actionTypes[log.action];
              const CategoryIcon = categoryInfo?.icon || InfoIcon;

              return (
                <TableRow key={log.id} hover>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {new Date(log.timestamp).toLocaleDateString()}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {log.admin}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {log.adminRole}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ bgcolor: categoryInfo?.color + '30', width: 32, height: 32 }}>
                        <CategoryIcon sx={{ color: categoryInfo?.color, fontSize: 16 }} />
                      </Avatar>
                      <Typography variant="body2" sx={{ color: '#fff' }}>
                        {categoryInfo?.label}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={actionInfo?.label}
                      size="small"
                      sx={{
                        bgcolor: actionInfo?.color + '30',
                        color: actionInfo?.color,
                        border: `1px solid ${actionInfo?.color}`,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff', maxWidth: 300 }}>
                      {log.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <SeverityBadge label={log.severity.toUpperCase()} severity={log.severity} size="small" />
                  </TableCell>
                  <TableCell>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(log)}>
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
        count={filteredLogs.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        sx={{ color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      />
    </DataCard>
  );

  // ============================================================
  // RENDER TIMELINE VIEW
  // ============================================================
  const renderTimelineView = () => (
    <DataCard sx={{ p: 3 }}>
      <Timeline position="right">
        {paginatedLogs.map((log, index) => {
          const categoryInfo = activityCategories[log.category];
          const actionInfo = actionTypes[log.action];
          const CategoryIcon = categoryInfo?.icon || InfoIcon;

          const dotColor = 
            log.severity === 'critical' || log.severity === 'error' ? '#ef4444' :
            log.severity === 'warning' ? '#fbbf24' :
            log.severity === 'success' ? '#22c55e' : '#3b82f6';

          return (
            <TimelineItem key={log.id}>
              <TimelineOppositeContent sx={{ m: 'auto 0', maxWidth: 150 }}>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>
                  {new Date(log.timestamp).toLocaleDateString()}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  {new Date(log.timestamp).toLocaleTimeString()}
                </Typography>
              </TimelineOppositeContent>

              <TimelineSeparator>
                <TimelineDot sx={{ bgcolor: dotColor, border: `2px solid ${dotColor}40` }}>
                  <CategoryIcon sx={{ fontSize: 16, color: '#fff' }} />
                </TimelineDot>
                {index < paginatedLogs.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />}
              </TimelineSeparator>

              <TimelineContent sx={{ py: '12px', px: 2 }}>
                <ActivityCard onClick={() => handleViewDetails(log)} sx={{ cursor: 'pointer' }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                        {log.description}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                        {log.details}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Chip
                          label={log.admin}
                          size="small"
                          avatar={<Avatar sx={{ bgcolor: '#667eea' }}>{log.admin.charAt(0)}</Avatar>}
                          sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff' }}
                        />
                        <Chip
                          label={categoryInfo?.label}
                          size="small"
                          sx={{ bgcolor: categoryInfo?.color + '30', color: categoryInfo?.color }}
                        />
                        <Chip
                          label={actionInfo?.label}
                          size="small"
                          sx={{ bgcolor: actionInfo?.color + '30', color: actionInfo?.color }}
                        />
                      </Box>
                    </Box>
                    <SeverityBadge label={log.severity.toUpperCase()} severity={log.severity} size="small" />
                  </Box>
                </ActivityCard>
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <TablePagination
          component="div"
          count={filteredLogs.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          sx={{ color: '#fff' }}
        />
      </Box>
    </DataCard>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          Activity Logs
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Complete audit trail of all admin activities and system events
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
      {viewMode === 'timeline' && renderTimelineView()}

      {/* Activity Details Dialog */}
      <ActivityDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        activity={selectedActivity}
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

export default ActivityLogs;