/**
 * ============================================================
 * ✅ ACTIVE ADMINS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive active admin management:
 * - Currently active admin accounts only
 * - Real-time online status tracking
 * - Active session monitoring
 * - Quick suspend/deactivate actions
 * - Activity metrics and statistics
 * - Last active tracking
 * - Performance monitoring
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
  LinearProgress,
  AvatarGroup,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as ViewIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Close as CloseIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  AdminPanelSettings as AdminIcon,
  Shield as ShieldIcon,
  AccessTime as AccessTimeIcon,
  Computer as ComputerIcon,
  Security as SecurityIcon,
  PersonOff as PersonOffIcon,
  Circle as CircleIcon,
  FiberManualRecord as DotIcon,
  TrendingUp as TrendingUpIcon,
  Groups as GroupsIcon,
  Person as PersonIcon,
  Verified as VerifiedIcon,
  PhonelinkLock as TwoFAIcon,
  Timeline as TimelineIcon,
  Speed as SpeedIcon,
  Storage as StorageIcon,
  Memory as MemoryIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  BarChart as ChartIcon,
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

const ActionButton = styled(IconButton)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: '#667eea',
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const OnlineIndicator = styled(Box)(({ online }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  background: online ? '#22c55e' : '#6b7280',
  border: `2px solid ${online ? '#4ade80' : '#9ca3af'}`,
  boxShadow: online ? '0 0 8px rgba(34, 197, 94, 0.6)' : 'none',
  animation: online ? 'pulse 2s infinite' : 'none',
  '@keyframes pulse': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.5 },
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

const ActivityScore = styled(Box)(({ score }) => {
  const getColor = () => {
    if (score >= 80) return '#22c55e';
    if (score >= 50) return '#fbbf24';
    return '#ef4444';
  };

  return {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    '& .score-text': {
      color: getColor(),
      fontWeight: 700,
      fontSize: '0.9rem',
    },
  };
});

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

// ============================================================
// ADMIN ROLES & PERMISSIONS
// ============================================================

const adminRoles = {
  super_admin: {
    label: 'Super Admin',
    icon: ShieldIcon,
    color: '#ef4444',
    level: 5,
  },
  platform_admin: {
    label: 'Platform Admin',
    icon: AdminIcon,
    color: '#8b5cf6',
    level: 4,
  },
  user_manager: {
    label: 'User Manager',
    icon: GroupsIcon,
    color: '#3b82f6',
    level: 3,
  },
  payment_manager: {
    label: 'Payment Manager',
    icon: PersonIcon,
    color: '#22c55e',
    level: 3,
  },
  content_moderator: {
    label: 'Content Moderator',
    icon: VerifiedIcon,
    color: '#fbbf24',
    level: 2,
  },
  support_admin: {
    label: 'Support Admin',
    icon: PersonIcon,
    color: '#9ca3af',
    level: 1,
  },
};

// ============================================================
// MOCK DATA - ACTIVE ADMINS ONLY
// ============================================================

const mockActiveAdmins = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@portal.com',
    phone: '+91 98765 43210',
    avatar: null,
    role: 'super_admin',
    department: 'Management',
    status: 'active',
    isOnline: true,
    lastActive: '2 minutes ago',
    lastLogin: '2024-01-24 08:00 AM',
    loginCount: 1247,
    twoFactorEnabled: true,
    currentSession: true,
    ipAddress: '192.168.1.100',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    activityScore: 98,
    actionsToday: 47,
    sessionsThisWeek: 12,
    avgSessionDuration: '4h 23m',
    createdDate: '2023-01-15',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@portal.com',
    phone: '+91 87654 32109',
    avatar: null,
    role: 'platform_admin',
    department: 'Operations',
    status: 'active',
    isOnline: true,
    lastActive: '5 minutes ago',
    lastLogin: '2024-01-24 07:30 AM',
    loginCount: 892,
    twoFactorEnabled: true,
    currentSession: true,
    ipAddress: '192.168.1.101',
    location: { city: 'Bangalore', state: 'Karnataka' },
    activityScore: 94,
    actionsToday: 38,
    sessionsThisWeek: 10,
    avgSessionDuration: '3h 45m',
    createdDate: '2023-02-20',
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@portal.com',
    phone: '+91 76543 21098',
    avatar: null,
    role: 'user_manager',
    department: 'HR',
    status: 'active',
    isOnline: false,
    lastActive: '1 hour ago',
    lastLogin: '2024-01-24 09:00 AM',
    loginCount: 654,
    twoFactorEnabled: false,
    currentSession: false,
    ipAddress: '192.168.1.102',
    location: { city: 'Pune', state: 'Maharashtra' },
    activityScore: 76,
    actionsToday: 22,
    sessionsThisWeek: 8,
    avgSessionDuration: '2h 15m',
    createdDate: '2023-03-10',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@portal.com',
    phone: '+91 65432 10987',
    avatar: null,
    role: 'payment_manager',
    department: 'Finance',
    status: 'active',
    isOnline: true,
    lastActive: '10 minutes ago',
    lastLogin: '2024-01-24 08:30 AM',
    loginCount: 543,
    twoFactorEnabled: true,
    currentSession: true,
    ipAddress: '192.168.1.103',
    location: { city: 'Hyderabad', state: 'Telangana' },
    activityScore: 88,
    actionsToday: 31,
    sessionsThisWeek: 9,
    avgSessionDuration: '3h 20m',
    createdDate: '2023-04-05',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram.singh@portal.com',
    phone: '+91 54321 09876',
    avatar: null,
    role: 'content_moderator',
    department: 'Content',
    status: 'active',
    isOnline: false,
    lastActive: '3 hours ago',
    lastLogin: '2024-01-24 06:00 AM',
    loginCount: 432,
    twoFactorEnabled: false,
    currentSession: false,
    ipAddress: '192.168.1.104',
    location: { city: 'Delhi', state: 'Delhi' },
    activityScore: 62,
    actionsToday: 15,
    sessionsThisWeek: 7,
    avgSessionDuration: '2h 45m',
    createdDate: '2023-05-12',
  },
  {
    id: 6,
    name: 'Anjali Gupta',
    email: 'anjali.gupta@portal.com',
    phone: '+91 43210 98765',
    avatar: null,
    role: 'support_admin',
    department: 'Support',
    status: 'active',
    isOnline: true,
    lastActive: 'Just now',
    lastLogin: '2024-01-24 08:00 AM',
    loginCount: 324,
    twoFactorEnabled: false,
    currentSession: true,
    ipAddress: '192.168.1.105',
    location: { city: 'Chennai', state: 'Tamil Nadu' },
    activityScore: 91,
    actionsToday: 42,
    sessionsThisWeek: 11,
    avgSessionDuration: '4h 10m',
    createdDate: '2023-06-18',
  },
  {
    id: 9,
    name: 'Arjun Nair',
    email: 'arjun.nair@portal.com',
    phone: '+91 10987 65432',
    avatar: null,
    role: 'payment_manager',
    department: 'Finance',
    status: 'active',
    isOnline: false,
    lastActive: '45 minutes ago',
    lastLogin: '2024-01-24 09:00 AM',
    loginCount: 267,
    twoFactorEnabled: true,
    currentSession: false,
    ipAddress: '192.168.1.108',
    location: { city: 'Kochi', state: 'Kerala' },
    activityScore: 79,
    actionsToday: 18,
    sessionsThisWeek: 6,
    avgSessionDuration: '2h 30m',
    createdDate: '2023-09-14',
  },
  {
    id: 10,
    name: 'Neha Joshi',
    email: 'neha.joshi@portal.com',
    phone: '+91 09876 54321',
    avatar: null,
    role: 'content_moderator',
    department: 'Content',
    status: 'active',
    isOnline: true,
    lastActive: '8 minutes ago',
    lastLogin: '2024-01-24 07:00 AM',
    loginCount: 189,
    twoFactorEnabled: false,
    currentSession: true,
    ipAddress: '192.168.1.109',
    location: { city: 'Ahmedabad', state: 'Gujarat' },
    activityScore: 85,
    actionsToday: 27,
    sessionsThisWeek: 8,
    avgSessionDuration: '3h 15m',
    createdDate: '2023-10-08',
  },
];

// Calculate statistics
const calculateStats = (admins) => {
  const total = admins.length;
  const onlineNow = admins.filter(a => a.isOnline).length;
  const with2FA = admins.filter(a => a.twoFactorEnabled).length;
  const activeSessions = admins.filter(a => a.currentSession).length;
  const avgActivityScore = Math.round(admins.reduce((sum, a) => sum + a.activityScore, 0) / total);
  const totalActionsToday = admins.reduce((sum, a) => sum + a.actionsToday, 0);

  return { total, onlineNow, with2FA, activeSessions, avgActivityScore, totalActionsToday };
};

// ============================================================
// ADMIN DETAILS DIALOG
// ============================================================

const AdminDetailsDialog = ({ open, onClose, admin }) => {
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
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={<OnlineIndicator online={admin.isOnline} />}
            >
              <Avatar sx={{ bgcolor: roleInfo.color, width: 56, height: 56 }}>
                {admin.name.charAt(0)}
              </Avatar>
            </Badge>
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
            <Chip
              label="ACTIVE"
              size="small"
              sx={{
                bgcolor: 'rgba(34, 197, 94, 0.2)',
                color: '#22c55e',
                border: '1px solid #22c55e',
                fontWeight: 700,
              }}
            />
            {admin.isOnline && (
              <Chip
                label="ONLINE"
                size="small"
                sx={{
                  bgcolor: 'rgba(74, 222, 128, 0.2)',
                  color: '#4ade80',
                  border: '1px solid #4ade80',
                  fontWeight: 700,
                }}
              />
            )}
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Activity Score */}
        <Alert
          severity={admin.activityScore >= 80 ? 'success' : admin.activityScore >= 50 ? 'warning' : 'error'}
          icon={<SpeedIcon />}
          sx={{
            mb: 3,
            bgcolor: admin.activityScore >= 80 
              ? 'rgba(34, 197, 94, 0.1)' 
              : admin.activityScore >= 50 
                ? 'rgba(251, 191, 36, 0.1)' 
                : 'rgba(239, 68, 68, 0.1)',
            color: admin.activityScore >= 80 ? '#22c55e' : admin.activityScore >= 50 ? '#fbbf24' : '#ef4444',
            border: `1px solid ${admin.activityScore >= 80 ? '#22c55e' : admin.activityScore >= 50 ? '#fbbf24' : '#ef4444'}`,
            '& .MuiAlert-icon': { 
              color: admin.activityScore >= 80 ? '#22c55e' : admin.activityScore >= 50 ? '#fbbf24' : '#ef4444' 
            },
          }}
        >
          <strong>Activity Score: {admin.activityScore}%</strong> - 
          {admin.activityScore >= 80 ? ' Highly active admin' : admin.activityScore >= 50 ? ' Moderately active' : ' Low activity'}
        </Alert>

        {/* Contact Information */}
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
                <ComputerIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  IP: {admin.ipAddress}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Activity Metrics */}
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Activity Metrics (Today)
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {admin.actionsToday}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Actions
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(139, 92, 246, 0.1)', borderRadius: 2 }}>
                <Typography variant="h5" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                  {admin.sessionsThisWeek}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Sessions (Week)
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2 }}>
                <Typography variant="h5" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {admin.loginCount}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Total Logins
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(251, 191, 36, 0.1)', borderRadius: 2 }}>
                <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {admin.avgSessionDuration}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Avg Session
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Session Information */}
        <InfoCard>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Current Session
          </Typography>
          <List dense>
            <ListItem>
              <AccessTimeIcon sx={{ fontSize: 20, color: '#667eea', mr: 2 }} />
              <ListItemText
                primary="Last Active"
                secondary={admin.lastActive}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
              />
            </ListItem>
            <ListItem>
              <AccessTimeIcon sx={{ fontSize: 20, color: '#764ba2', mr: 2 }} />
              <ListItemText
                primary="Last Login"
                secondary={admin.lastLogin}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
              />
            </ListItem>
            <ListItem>
              <TwoFAIcon sx={{ fontSize: 20, color: admin.twoFactorEnabled ? '#22c55e' : '#fbbf24', mr: 2 }} />
              <ListItemText
                primary="Two-Factor Authentication"
                secondary={admin.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ 
                  sx: { color: admin.twoFactorEnabled ? '#22c55e' : '#fbbf24', fontWeight: 600 } 
                }}
              />
            </ListItem>
            <ListItem>
              <CircleIcon sx={{ fontSize: 20, color: admin.currentSession ? '#4ade80' : '#9ca3af', mr: 2 }} />
              <ListItemText
                primary="Session Status"
                secondary={admin.currentSession ? 'Active Session' : 'No Active Session'}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ 
                  sx: { color: admin.currentSession ? '#4ade80' : '#9ca3af', fontWeight: 600 } 
                }}
              />
            </ListItem>
          </List>
        </InfoCard>
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        <Button
          variant="outlined"
          startIcon={<BlockIcon />}
          sx={{
            borderColor: '#ef4444',
            color: '#ef4444',
            '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
          }}
        >
          Suspend Admin
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const ActiveAdmins = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [onlineFilter, setOnlineFilter] = useState('all');

  const stats = calculateStats(mockActiveAdmins);

  // Filtering & Search Logic
  const filteredAdmins = useMemo(() => {
    return mockActiveAdmins.filter(admin => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        admin.name.toLowerCase().includes(searchLower) ||
        admin.email.toLowerCase().includes(searchLower) ||
        admin.phone.includes(searchQuery) ||
        admin.department.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (onlineFilter === 'online' && !admin.isOnline) return false;
      if (onlineFilter === 'offline' && admin.isOnline) return false;

      return true;
    });
  }, [searchQuery, onlineFilter]);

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

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredAdmins.length} admins to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  const handleSuspend = (adminId) => {
    console.log('Suspending admin:', adminId);
    setSnackbar({
      open: true,
      message: '⚠️ Admin account suspended',
      severity: 'warning'
    });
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
                  Active Admins
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Online Now
                </Typography>
                <Typography variant="h4" sx={{ color: '#4ade80', fontWeight: 700 }}>
                  {stats.onlineNow}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(74, 222, 128, 0.2)', width: 56, height: 56 }}>
                <CircleIcon sx={{ color: '#4ade80', fontSize: 28 }} />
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
                  With 2FA
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.with2FA}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <SecurityIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Active Sessions
                </Typography>
                <Typography variant="h4" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                  {stats.activeSessions}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(139, 92, 246, 0.2)', width: 56, height: 56 }}>
                <ComputerIcon sx={{ color: '#8b5cf6', fontSize: 28 }} />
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
                  Avg Activity
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.avgActivityScore}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <TrendingUpIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Actions Today
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.totalActionsToday}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <TimelineIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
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

        <ToggleButtonGroup
          value={onlineFilter}
          exclusive
          onChange={(e, newFilter) => newFilter && setOnlineFilter(newFilter)}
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
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="online">Online</ToggleButton>
          <ToggleButton value="offline">Offline</ToggleButton>
        </ToggleButtonGroup>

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
              <TableCell sx={{ fontWeight: 600 }}>Activity Score</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Last Active</TableCell>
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
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={<OnlineIndicator online={admin.isOnline} />}
                      >
                        <Avatar sx={{ bgcolor: roleInfo.color }}>
                          {admin.name.charAt(0)}
                        </Avatar>
                      </Badge>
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
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                      <Chip
                        label="ACTIVE"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(34, 197, 94, 0.2)',
                          color: '#22c55e',
                          border: '1px solid #22c55e',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                        }}
                      />
                      {admin.twoFactorEnabled && (
                        <Chip
                          icon={<TwoFAIcon sx={{ fontSize: 12 }} />}
                          label="2FA"
                          size="small"
                          sx={{
                            bgcolor: 'rgba(102, 126, 234, 0.2)',
                            color: '#667eea',
                            border: '1px solid #667eea',
                            fontSize: '0.65rem',
                            height: 18,
                          }}
                        />
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <ActivityScore score={admin.activityScore}>
                      <Box sx={{ width: 60 }}>
                        <LinearProgress
                          variant="determinate"
                          value={admin.activityScore}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: admin.activityScore >= 80 
                                ? '#22c55e' 
                                : admin.activityScore >= 50 
                                  ? '#fbbf24' 
                                  : '#ef4444',
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                      <span className="score-text">{admin.activityScore}%</span>
                    </ActivityScore>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.lastActive}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="View Details">
                        <ActionButton size="small" onClick={() => handleViewDetails(admin)}>
                          <ViewIcon fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                      <Tooltip title="Suspend">
                        <ActionButton size="small" onClick={() => handleSuspend(admin.id)}>
                          <BlockIcon fontSize="small" />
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
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Chip
                      label="ACTIVE"
                      size="small"
                      sx={{
                        bgcolor: 'rgba(34, 197, 94, 0.2)',
                        color: '#22c55e',
                        border: '1px solid #22c55e',
                        fontSize: '0.65rem',
                        height: 20,
                        fontWeight: 700,
                      }}
                    />
                    {admin.isOnline && (
                      <Chip
                        label="ONLINE"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(74, 222, 128, 0.2)',
                          color: '#4ade80',
                          border: '1px solid #4ade80',
                          fontSize: '0.65rem',
                          height: 20,
                          fontWeight: 700,
                        }}
                      />
                    )}
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    badgeContent={<OnlineIndicator online={admin.isOnline} />}
                  >
                    <Avatar sx={{ width: 80, height: 80, bgcolor: roleInfo.color, mb: 1.5 }}>
                      <roleInfo.icon sx={{ fontSize: 40 }} />
                    </Avatar>
                  </Badge>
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

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Activity Score
                    </Typography>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: admin.activityScore >= 80 
                          ? '#22c55e' 
                          : admin.activityScore >= 50 
                            ? '#fbbf24' 
                            : '#ef4444',
                        fontWeight: 700 
                      }}
                    >
                      {admin.activityScore}%
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Last Active
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {admin.lastActive}
                    </Typography>
                  </Box>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(admin)}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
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
          Active Admins
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          View and manage currently active administrator accounts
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

export default ActiveAdmins;