import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Avatar,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Divider,
  Alert,
  Paper,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from '@mui/lab';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  FileDownload as DownloadIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  AdminPanelSettings as AdminIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Settings as SettingsIcon,
  PersonAdd as PersonAddIcon,
  Lock as LockIcon,
  LockOpen as UnlockIcon,
  Block as BlockIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Schedule as ScheduleIcon,
  Assessment as ReportIcon,
  VpnKey as KeyIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';

const AdminActions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterActionType, setFilterActionType] = useState('all');
  const [filterAdmin, setFilterAdmin] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [selectedAction, setSelectedAction] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);

  // Mock data for admin actions
  const adminActions = [
    {
      id: 'ADM-ACT-001',
      timestamp: '2025-01-06 14:45:32',
      admin: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@company.com',
        avatar: '/avatars/admin1.jpg',
        role: 'Super Admin',
        id: 'SADM001',
      },
      actionType: 'user_management',
      action: 'User Account Created',
      description: 'Created new admin account for Jennifer Martinez',
      target: {
        type: 'user',
        id: 'USR789',
        name: 'Jennifer Martinez',
        email: 'jennifer.martinez@company.com',
      },
      severity: 'info',
      impact: 'medium',
      ip: '192.168.1.100',
      location: 'New York, USA',
      device: 'Chrome on Windows 11',
      status: 'completed',
      changes: {
        before: null,
        after: {
          role: 'Company Admin',
          department: 'HR',
          permissions: ['view_candidates', 'schedule_interviews', 'manage_jobs'],
          status: 'active',
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-002',
      timestamp: '2025-01-06 14:30:18',
      admin: {
        name: 'Michael Chen',
        email: 'michael.chen@company.com',
        avatar: '/avatars/admin2.jpg',
        role: 'Super Admin',
        id: 'SADM002',
      },
      actionType: 'permissions',
      action: 'Permissions Modified',
      description: 'Updated role permissions for Company Admin role',
      target: {
        type: 'role',
        id: 'ROLE003',
        name: 'Company Admin',
      },
      severity: 'warning',
      impact: 'high',
      ip: '192.168.1.105',
      location: 'San Francisco, USA',
      device: 'Safari on MacOS',
      status: 'completed',
      changes: {
        before: {
          permissions: [
            'view_candidates',
            'schedule_interviews',
            'manage_jobs',
            'view_reports',
          ],
        },
        after: {
          permissions: [
            'view_candidates',
            'schedule_interviews',
            'manage_jobs',
            'view_reports',
            'manage_company_settings',
            'export_data',
          ],
        },
      },
      approvalRequired: true,
      approvedBy: {
        name: 'David Kumar',
        email: 'david.kumar@company.com',
        timestamp: '2025-01-06 14:28:10',
      },
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-003',
      timestamp: '2025-01-06 14:15:45',
      admin: {
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@company.com',
        avatar: '/avatars/admin3.jpg',
        role: 'Platform Admin',
        id: 'PADM001',
      },
      actionType: 'system_config',
      action: 'System Settings Updated',
      description: 'Modified platform-wide security settings',
      target: {
        type: 'system',
        id: 'CONFIG001',
        name: 'Security Configuration',
      },
      severity: 'critical',
      impact: 'high',
      ip: '192.168.1.110',
      location: 'London, UK',
      device: 'Firefox on Linux',
      status: 'completed',
      changes: {
        before: {
          passwordMinLength: 8,
          requireSpecialChars: false,
          sessionTimeout: 3600,
          maxLoginAttempts: 5,
        },
        after: {
          passwordMinLength: 12,
          requireSpecialChars: true,
          sessionTimeout: 1800,
          maxLoginAttempts: 3,
        },
      },
      approvalRequired: true,
      approvedBy: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@company.com',
        timestamp: '2025-01-06 14:10:30',
      },
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-004',
      timestamp: '2025-01-06 14:00:22',
      admin: {
        name: 'David Kumar',
        email: 'david.kumar@company.com',
        avatar: '/avatars/admin4.jpg',
        role: 'Super Admin',
        id: 'SADM003',
      },
      actionType: 'user_management',
      action: 'User Account Suspended',
      description: 'Suspended user account due to policy violation',
      target: {
        type: 'user',
        id: 'USR456',
        name: 'Robert Johnson',
        email: 'robert.johnson@company.com',
      },
      severity: 'warning',
      impact: 'medium',
      ip: '192.168.1.115',
      location: 'Boston, USA',
      device: 'Chrome on Windows 11',
      status: 'completed',
      changes: {
        before: {
          status: 'active',
          suspensionReason: null,
        },
        after: {
          status: 'suspended',
          suspensionReason: 'Multiple terms of service violations',
          suspendedUntil: '2025-02-06',
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-005',
      timestamp: '2025-01-06 13:45:10',
      admin: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@company.com',
        avatar: '/avatars/admin1.jpg',
        role: 'Super Admin',
        id: 'SADM001',
      },
      actionType: 'data_management',
      action: 'Bulk Data Export',
      description: 'Exported user data for GDPR compliance request',
      target: {
        type: 'data',
        id: 'EXPORT001',
        name: 'User Data Export',
        recordCount: 1250,
      },
      severity: 'info',
      impact: 'low',
      ip: '192.168.1.100',
      location: 'New York, USA',
      device: 'Chrome on Windows 11',
      status: 'completed',
      changes: {
        before: null,
        after: {
          exportType: 'GDPR Request',
          format: 'JSON',
          records: 1250,
          fileSize: '45 MB',
          downloadUrl: 'https://exports.platform.com/export001.zip',
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: false,
    },
    {
      id: 'ADM-ACT-006',
      timestamp: '2025-01-06 13:30:55',
      admin: {
        name: 'Michael Chen',
        email: 'michael.chen@company.com',
        avatar: '/avatars/admin2.jpg',
        role: 'Super Admin',
        id: 'SADM002',
      },
      actionType: 'security',
      action: 'Two-Factor Authentication Enforced',
      description: 'Enabled mandatory 2FA for all admin accounts',
      target: {
        type: 'security_policy',
        id: 'SEC001',
        name: '2FA Policy',
        affectedUsers: 45,
      },
      severity: 'warning',
      impact: 'high',
      ip: '192.168.1.105',
      location: 'San Francisco, USA',
      device: 'Safari on MacOS',
      status: 'completed',
      changes: {
        before: {
          twoFactorRequired: false,
          enforcementLevel: 'optional',
        },
        after: {
          twoFactorRequired: true,
          enforcementLevel: 'mandatory',
          gracePerio: '7 days',
        },
      },
      approvalRequired: true,
      approvedBy: {
        name: 'David Kumar',
        email: 'david.kumar@company.com',
        timestamp: '2025-01-06 13:25:30',
      },
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-007',
      timestamp: '2025-01-06 13:15:42',
      admin: {
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@company.com',
        avatar: '/avatars/admin3.jpg',
        role: 'Platform Admin',
        id: 'PADM001',
      },
      actionType: 'content_moderation',
      action: 'Job Posting Removed',
      description: 'Removed job posting for policy violation',
      target: {
        type: 'job',
        id: 'JOB789',
        name: 'Senior Developer Position',
        company: 'Tech Corp Inc',
      },
      severity: 'warning',
      impact: 'medium',
      ip: '192.168.1.110',
      location: 'London, UK',
      device: 'Firefox on Linux',
      status: 'completed',
      changes: {
        before: {
          status: 'published',
          visibility: 'public',
        },
        after: {
          status: 'removed',
          visibility: 'hidden',
          reason: 'Discriminatory language detected',
          notificationSent: true,
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: false,
    },
    {
      id: 'ADM-ACT-008',
      timestamp: '2025-01-06 13:00:28',
      admin: {
        name: 'David Kumar',
        email: 'david.kumar@company.com',
        avatar: '/avatars/admin4.jpg',
        role: 'Super Admin',
        id: 'SADM003',
      },
      actionType: 'billing',
      action: 'Subscription Plan Changed',
      description: 'Upgraded company subscription to Enterprise plan',
      target: {
        type: 'subscription',
        id: 'SUB123',
        name: 'Tech Corp Inc',
        company: 'COMP456',
      },
      severity: 'info',
      impact: 'high',
      ip: '192.168.1.115',
      location: 'Boston, USA',
      device: 'Chrome on Windows 11',
      status: 'completed',
      changes: {
        before: {
          plan: 'Professional',
          price: '$499/month',
          features: ['50 jobs', '1000 candidates', 'Basic support'],
        },
        after: {
          plan: 'Enterprise',
          price: '$999/month',
          features: [
            'Unlimited jobs',
            'Unlimited candidates',
            'Priority support',
            'Custom integrations',
          ],
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-009',
      timestamp: '2025-01-06 12:45:15',
      admin: {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@company.com',
        avatar: '/avatars/admin1.jpg',
        role: 'Super Admin',
        id: 'SADM001',
      },
      actionType: 'api_management',
      action: 'API Key Revoked',
      description: 'Revoked compromised API key for security reasons',
      target: {
        type: 'api_key',
        id: 'KEY789',
        name: 'Production API Key',
        company: 'Tech Corp Inc',
      },
      severity: 'critical',
      impact: 'high',
      ip: '192.168.1.100',
      location: 'New York, USA',
      device: 'Chrome on Windows 11',
      status: 'completed',
      changes: {
        before: {
          status: 'active',
          lastUsed: '2025-01-06 12:30:00',
          requests: 15420,
        },
        after: {
          status: 'revoked',
          revokedReason: 'Suspected compromise',
          replacementKeyGenerated: true,
          notificationSent: true,
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: false,
    },
    {
      id: 'ADM-ACT-010',
      timestamp: '2025-01-06 12:30:08',
      admin: {
        name: 'Michael Chen',
        email: 'michael.chen@company.com',
        avatar: '/avatars/admin2.jpg',
        role: 'Super Admin',
        id: 'SADM002',
      },
      actionType: 'audit',
      action: 'Audit Report Generated',
      description: 'Generated quarterly compliance audit report',
      target: {
        type: 'report',
        id: 'AUDIT-Q4-2024',
        name: 'Q4 2024 Compliance Audit',
      },
      severity: 'info',
      impact: 'low',
      ip: '192.168.1.105',
      location: 'San Francisco, USA',
      device: 'Safari on MacOS',
      status: 'completed',
      changes: {
        before: null,
        after: {
          reportType: 'Quarterly Audit',
          period: 'Q4 2024',
          sections: [
            'User Access Review',
            'Data Retention Compliance',
            'Security Incidents',
            'GDPR Compliance',
          ],
          fileSize: '12 MB',
          format: 'PDF',
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: false,
    },
    {
      id: 'ADM-ACT-011',
      timestamp: '2025-01-06 12:15:33',
      admin: {
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@company.com',
        avatar: '/avatars/admin3.jpg',
        role: 'Platform Admin',
        id: 'PADM001',
      },
      actionType: 'integration',
      action: 'Integration Configured',
      description: 'Set up new Slack integration for notifications',
      target: {
        type: 'integration',
        id: 'INT005',
        name: 'Slack Workspace Integration',
        company: 'Tech Corp Inc',
      },
      severity: 'info',
      impact: 'low',
      ip: '192.168.1.110',
      location: 'London, UK',
      device: 'Firefox on Linux',
      status: 'completed',
      changes: {
        before: null,
        after: {
          integration: 'Slack',
          workspace: 'techcorp.slack.com',
          channels: ['#interviews', '#candidates', '#notifications'],
          webhookUrl: 'https://hooks.slack.com/services/...',
          notificationTypes: ['interview_scheduled', 'candidate_applied', 'interview_completed'],
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: true,
    },
    {
      id: 'ADM-ACT-012',
      timestamp: '2025-01-06 12:00:20',
      admin: {
        name: 'David Kumar',
        email: 'david.kumar@company.com',
        avatar: '/avatars/admin4.jpg',
        role: 'Super Admin',
        id: 'SADM003',
      },
      actionType: 'user_management',
      action: 'Mass User Import',
      description: 'Imported 150 users from CSV file',
      target: {
        type: 'bulk_import',
        id: 'IMP001',
        name: 'Bulk User Import',
        recordCount: 150,
      },
      severity: 'info',
      impact: 'medium',
      ip: '192.168.1.115',
      location: 'Boston, USA',
      device: 'Chrome on Windows 11',
      status: 'completed',
      changes: {
        before: null,
        after: {
          totalRecords: 150,
          successful: 147,
          failed: 3,
          duplicates: 0,
          defaultRole: 'Jobseeker',
          sendWelcomeEmail: true,
          errors: [
            { row: 23, error: 'Invalid email format' },
            { row: 56, error: 'Missing required field' },
            { row: 89, error: 'Invalid phone number' },
          ],
        },
      },
      approvalRequired: false,
      approvedBy: null,
      rollbackAvailable: false,
    },
  ];

  const getActionTypeIcon = (type) => {
    switch (type) {
      case 'user_management':
        return <PersonAddIcon fontSize="small" />;
      case 'permissions':
        return <KeyIcon fontSize="small" />;
      case 'system_config':
        return <SettingsIcon fontSize="small" />;
      case 'security':
        return <SecurityIcon fontSize="small" />;
      case 'data_management':
        return <DownloadIcon fontSize="small" />;
      case 'content_moderation':
        return <BlockIcon fontSize="small" />;
      case 'billing':
        return <ReportIcon fontSize="small" />;
      case 'api_management':
        return <KeyIcon fontSize="small" />;
      case 'audit':
        return <ReportIcon fontSize="small" />;
      case 'integration':
        return <SettingsIcon fontSize="small" />;
      default:
        return <AdminIcon fontSize="small" />;
    }
  };

  const getActionTypeColor = (type) => {
    switch (type) {
      case 'user_management':
        return '#3b82f6';
      case 'permissions':
        return '#8b5cf6';
      case 'system_config':
        return '#f59e0b';
      case 'security':
        return '#ef4444';
      case 'data_management':
        return '#10b981';
      case 'content_moderation':
        return '#ec4899';
      case 'billing':
        return '#06b6d4';
      case 'api_management':
        return '#6366f1';
      case 'audit':
        return '#84cc16';
      case 'integration':
        return '#14b8a6';
      default:
        return '#6b7280';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'info':
        return '#3b82f6';
      case 'warning':
        return '#f59e0b';
      case 'critical':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'low':
        return '#10b981';
      case 'medium':
        return '#f59e0b';
      case 'high':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const filteredActions = adminActions.filter((action) => {
    const matchesSearch =
      action.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesActionType =
      filterActionType === 'all' || action.actionType === filterActionType;
    const matchesAdmin = filterAdmin === 'all' || action.admin.id === filterAdmin;

    return matchesSearch && matchesActionType && matchesAdmin;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (action) => {
    setSelectedAction(action);
    setDetailsOpen(true);
  };

  const handleViewTimeline = (action) => {
    setSelectedAction(action);
    setTimelineOpen(true);
  };

  const handleExport = () => {
    console.log('Exporting admin actions...');
  };

  const handleRefresh = () => {
    console.log('Refreshing admin actions...');
  };

  const uniqueAdmins = [
    ...new Map(adminActions.map((action) => [action.admin.id, action.admin])).values(),
  ];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1,
          }}
        >
          Admin Actions
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Track and monitor all administrative actions performed on the platform
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AdminIcon />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    248
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Actions Today
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PersonAddIcon />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    45
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Active Admins
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SecurityIcon />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    12
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Pending Approvals
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SettingsIcon />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    8
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Critical Changes
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Card
        sx={{
          mb: 3,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search admin actions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Action Type</InputLabel>
                <Select
                  value={filterActionType}
                  label="Action Type"
                  onChange={(e) => setFilterActionType(e.target.value)}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  <MenuItem value="user_management">User Management</MenuItem>
                  <MenuItem value="permissions">Permissions</MenuItem>
                  <MenuItem value="system_config">System Config</MenuItem>
                  <MenuItem value="security">Security</MenuItem>
                  <MenuItem value="data_management">Data Management</MenuItem>
                  <MenuItem value="content_moderation">Content Moderation</MenuItem>
                  <MenuItem value="billing">Billing</MenuItem>
                  <MenuItem value="api_management">API Management</MenuItem>
                  <MenuItem value="audit">Audit</MenuItem>
                  <MenuItem value="integration">Integration</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Admin</InputLabel>
                <Select
                  value={filterAdmin}
                  label="Admin"
                  onChange={(e) => setFilterAdmin(e.target.value)}
                >
                  <MenuItem value="all">All Admins</MenuItem>
                  {uniqueAdmins.map((admin) => (
                    <MenuItem key={admin.id} value={admin.id}>
                      {admin.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={dateRange}
                  label="Time Range"
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  <MenuItem value="today">Today</MenuItem>
                  <MenuItem value="week">This Week</MenuItem>
                  <MenuItem value="month">This Month</MenuItem>
                  <MenuItem value="custom">Custom Range</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={12} md={2}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Export Actions">
                  <IconButton
                    onClick={handleExport}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      },
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Refresh">
                  <IconButton
                    onClick={handleRefresh}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      },
                    }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Actions Table */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Timestamp</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>Action Type</TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Target</TableCell>
                <TableCell>Impact</TableCell>
                <TableCell>Approval</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredActions
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((action) => (
                  <TableRow
                    key={action.id}
                    sx={{
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {action.timestamp}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {action.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar
                          src={action.admin.avatar}
                          alt={action.admin.name}
                          sx={{ width: 32, height: 32 }}
                        />
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {action.admin.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {action.admin.role}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getActionTypeIcon(action.actionType)}
                        label={action.actionType
                          .replace(/_/g, ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                        size="small"
                        sx={{
                          background: `${getActionTypeColor(action.actionType)}20`,
                          color: getActionTypeColor(action.actionType),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {action.action}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {action.description}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {action.target.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {action.target.type.toUpperCase()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        <Chip
                          label={action.severity.toUpperCase()}
                          size="small"
                          sx={{
                            background: `${getSeverityColor(action.severity)}20`,
                            color: getSeverityColor(action.severity),
                            fontWeight: 600,
                            fontSize: '0.65rem',
                          }}
                        />
                        <Chip
                          label={`${action.impact.toUpperCase()} IMPACT`}
                          size="small"
                          sx={{
                            background: `${getImpactColor(action.impact)}20`,
                            color: getImpactColor(action.impact),
                            fontWeight: 600,
                            fontSize: '0.65rem',
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      {action.approvalRequired ? (
                        action.approvedBy ? (
                          <Tooltip title={`Approved by ${action.approvedBy.name}`}>
                            <Chip
                              icon={<ApproveIcon fontSize="small" />}
                              label="APPROVED"
                              size="small"
                              sx={{
                                background: 'rgba(16, 185, 129, 0.2)',
                                color: '#10b981',
                                fontWeight: 600,
                                fontSize: '0.65rem',
                              }}
                            />
                          </Tooltip>
                        ) : (
                          <Chip
                            label="PENDING"
                            size="small"
                            sx={{
                              background: 'rgba(245, 158, 11, 0.2)',
                              color: '#f59e0b',
                              fontWeight: 600,
                              fontSize: '0.65rem',
                            }}
                          />
                        )
                      ) : (
                        <Chip
                          label="N/A"
                          size="small"
                          sx={{
                            background: 'rgba(107, 114, 128, 0.2)',
                            color: '#6b7280',
                            fontWeight: 600,
                            fontSize: '0.65rem',
                          }}
                        />
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewDetails(action)}
                            sx={{
                              color: '#667eea',
                              '&:hover': {
                                background: 'rgba(102, 126, 234, 0.1)',
                              },
                            }}
                          >
                            <ViewIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="View Timeline">
                          <IconButton
                            size="small"
                            onClick={() => handleViewTimeline(action)}
                            sx={{
                              color: '#3b82f6',
                              '&:hover': {
                                background: 'rgba(59, 130, 246, 0.1)',
                              },
                            }}
                          >
                            <ScheduleIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredActions.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      {/* Details Dialog */}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        {selectedAction && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '12px',
                    background: `${getActionTypeColor(selectedAction.actionType)}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getActionTypeColor(selectedAction.actionType),
                  }}
                >
                  {getActionTypeIcon(selectedAction.actionType)}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {selectedAction.action}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Action ID: {selectedAction.id}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogContent>
              <Grid container spacing={3}>
                {/* Alert Box */}
                <Grid item xs={12}>
                  <Alert
                    severity={
                      selectedAction.severity === 'critical'
                        ? 'error'
                        : selectedAction.severity === 'warning'
                          ? 'warning'
                          : 'info'
                    }
                  >
                    <Typography variant="body2">{selectedAction.description}</Typography>
                  </Alert>
                </Grid>

                {/* Action Information */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Action Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Timestamp
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                        >
                          {selectedAction.timestamp}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Action Type
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={getActionTypeIcon(selectedAction.actionType)}
                            label={selectedAction.actionType
                              .replace(/_/g, ' ')
                              .replace(/\b\w/g, (l) => l.toUpperCase())}
                            size="small"
                            sx={{
                              background: `${getActionTypeColor(selectedAction.actionType)}20`,
                              color: getActionTypeColor(selectedAction.actionType),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Severity
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedAction.severity.toUpperCase()}
                            size="small"
                            sx={{
                              background: `${getSeverityColor(selectedAction.severity)}20`,
                              color: getSeverityColor(selectedAction.severity),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Impact Level
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedAction.impact.toUpperCase()}
                            size="small"
                            sx={{
                              background: `${getImpactColor(selectedAction.impact)}20`,
                              color: getImpactColor(selectedAction.impact),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Status
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedAction.status.toUpperCase()}
                            size="small"
                            sx={{
                              background: 'rgba(16, 185, 129, 0.2)',
                              color: '#10b981',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Rollback Available
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedAction.rollbackAvailable ? 'YES' : 'NO'}
                            size="small"
                            sx={{
                              background: selectedAction.rollbackAvailable
                                ? 'rgba(16, 185, 129, 0.2)'
                                : 'rgba(239, 68, 68, 0.2)',
                              color: selectedAction.rollbackAvailable ? '#10b981' : '#ef4444',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Admin Information */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Administrator Details
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar
                        src={selectedAction.admin.avatar}
                        alt={selectedAction.admin.name}
                        sx={{ width: 60, height: 60 }}
                      />
                      <Box>
                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                          {selectedAction.admin.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {selectedAction.admin.email}
                        </Typography>
                        <Chip
                          label={selectedAction.admin.role}
                          size="small"
                          sx={{
                            mt: 0.5,
                            background: 'rgba(102, 126, 234, 0.2)',
                            color: '#667eea',
                            fontWeight: 600,
                            fontSize: '0.7rem',
                          }}
                        />
                      </Box>
                    </Box>
                    <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', my: 2 }} />
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          IP Address
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                        >
                          {selectedAction.ip}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Location
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedAction.location}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Device
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedAction.device}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Target Information */}
                <Grid item xs={12}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Target Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">
                          Target Type
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedAction.target.type.toUpperCase()}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">
                          Target ID
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                        >
                          {selectedAction.target.id}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">
                          Target Name
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedAction.target.name}
                        </Typography>
                      </Grid>
                      {selectedAction.target.email && (
                        <Grid item xs={12} md={6}>
                          <Typography variant="caption" color="text.secondary">
                            Email
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedAction.target.email}
                          </Typography>
                        </Grid>
                      )}
                      {selectedAction.target.recordCount && (
                        <Grid item xs={12} md={6}>
                          <Typography variant="caption" color="text.secondary">
                            Records Affected
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedAction.target.recordCount}
                          </Typography>
                        </Grid>
                      )}
                    </Grid>
                  </Paper>
                </Grid>

                {/* Approval Information */}
                {selectedAction.approvalRequired && (
                  <Grid item xs={12}>
                    <Paper
                      sx={{
                        p: 2,
                        background: selectedAction.approvedBy
                          ? 'rgba(16, 185, 129, 0.1)'
                          : 'rgba(245, 158, 11, 0.1)',
                        border: selectedAction.approvedBy
                          ? '1px solid rgba(16, 185, 129, 0.3)'
                          : '1px solid rgba(245, 158, 11, 0.3)',
                      }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 700,
                          mb: 2,
                          color: selectedAction.approvedBy ? '#10b981' : '#f59e0b',
                        }}
                      >
                        Approval Status
                      </Typography>
                      {selectedAction.approvedBy ? (
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={4}>
                            <Typography variant="caption" color="text.secondary">
                              Approved By
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {selectedAction.approvedBy.name}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Typography variant="caption" color="text.secondary">
                              Email
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {selectedAction.approvedBy.email}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Typography variant="caption" color="text.secondary">
                              Approval Time
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                            >
                              {selectedAction.approvedBy.timestamp}
                            </Typography>
                          </Grid>
                        </Grid>
                      ) : (
                        <Alert severity="warning">
                          This action is awaiting approval from an authorized administrator.
                        </Alert>
                      )}
                    </Paper>
                  </Grid>
                )}

                {/* Changes Made */}
                <Grid item xs={12}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Changes Made
                    </Typography>
                    <Grid container spacing={2}>
                      {selectedAction.changes.before && (
                        <Grid item xs={12} md={6}>
                          <Typography
                            variant="caption"
                            sx={{ fontWeight: 700, color: '#ef4444', mb: 1, display: 'block' }}
                          >
                            BEFORE
                          </Typography>
                          <Box
                            sx={{
                              background: 'rgba(239, 68, 68, 0.1)',
                              borderRadius: '8px',
                              p: 2,
                              border: '1px solid rgba(239, 68, 68, 0.2)',
                            }}
                          >
                            <pre
                              style={{
                                margin: 0,
                                fontFamily: 'monospace',
                                fontSize: '0.875rem',
                                whiteSpace: 'pre-wrap',
                                wordWrap: 'break-word',
                              }}
                            >
                              {JSON.stringify(selectedAction.changes.before, null, 2)}
                            </pre>
                          </Box>
                        </Grid>
                      )}
                      <Grid item xs={12} md={selectedAction.changes.before ? 6 : 12}>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 700, color: '#10b981', mb: 1, display: 'block' }}
                        >
                          AFTER
                        </Typography>
                        <Box
                          sx={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            borderRadius: '8px',
                            p: 2,
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                          }}
                        >
                          <pre
                            style={{
                              margin: 0,
                              fontFamily: 'monospace',
                              fontSize: '0.875rem',
                              whiteSpace: 'pre-wrap',
                              wordWrap: 'break-word',
                            }}
                          >
                            {JSON.stringify(selectedAction.changes.after, null, 2)}
                          </pre>
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogActions>
              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
              {selectedAction.rollbackAvailable && (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<RejectIcon />}
                  sx={{ mr: 1 }}
                >
                  Rollback Action
                </Button>
              )}
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                  },
                }}
              >
                Export Details
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Timeline Dialog */}
      <Dialog
        open={timelineOpen}
        onClose={() => setTimelineOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        {selectedAction && (
          <>
            <DialogTitle>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Action Timeline
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {selectedAction.id} - {selectedAction.action}
              </Typography>
            </DialogTitle>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogContent>
              <Timeline position="right">
                <TimelineItem>
                  <TimelineSeparator>
                    <TimelineDot sx={{ bgcolor: '#667eea' }}>
                      <AdminIcon fontSize="small" />
                    </TimelineDot>
                    <TimelineConnector sx={{ bgcolor: 'rgba(102, 126, 234, 0.3)' }} />
                  </TimelineSeparator>
                  <TimelineContent>
                    <Paper
                      sx={{
                        p: 2,
                        background: 'rgba(102, 126, 234, 0.1)',
                        border: '1px solid rgba(102, 126, 234, 0.2)',
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Action Initiated
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedAction.timestamp}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {selectedAction.admin.name} initiated {selectedAction.action.toLowerCase()}
                      </Typography>
                    </Paper>
                  </TimelineContent>
                </TimelineItem>

                {selectedAction.approvalRequired && selectedAction.approvedBy && (
                  <TimelineItem>
                    <TimelineSeparator>
                      <TimelineDot sx={{ bgcolor: '#10b981' }}>
                        <ApproveIcon fontSize="small" />
                      </TimelineDot>
                      <TimelineConnector sx={{ bgcolor: 'rgba(16, 185, 129, 0.3)' }} />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Paper
                        sx={{
                          p: 2,
                          background: 'rgba(16, 185, 129, 0.1)',
                          border: '1px solid rgba(16, 185, 129, 0.2)',
                        }}
                      >
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          Action Approved
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {selectedAction.approvedBy.timestamp}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          {selectedAction.approvedBy.name} approved the action
                        </Typography>
                      </Paper>
                    </TimelineContent>
                  </TimelineItem>
                )}

                <TimelineItem>
                  <TimelineSeparator>
                    <TimelineDot sx={{ bgcolor: '#10b981' }}>
                      <CheckCircle fontSize="small" />
                    </TimelineDot>
                  </TimelineSeparator>
                  <TimelineContent>
                    <Paper
                      sx={{
                        p: 2,
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.2)',
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Action Completed
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedAction.timestamp}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {selectedAction.action} was successfully completed
                      </Typography>
                    </Paper>
                  </TimelineContent>
                </TimelineItem>
              </Timeline>
            </DialogContent>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogActions>
              <Button onClick={() => setTimelineOpen(false)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default AdminActions;