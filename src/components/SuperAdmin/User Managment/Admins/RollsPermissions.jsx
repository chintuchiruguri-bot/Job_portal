/**
 * ============================================================
 * 🔐 ROLES & PERMISSIONS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive role and permission management:
 * - View all admin roles
 * - Create/Edit/Delete roles
 * - Permission matrix management
 * - Assign permissions to roles
 * - Role templates
 * - Permission inheritance
 * - Audit trail
 * - Dark glassmorphism theme
 * ============================================================
 */

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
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
  Tabs,
  Tab,
  Collapse,
  InputAdornment,
  Switch,
  FormControlLabel,
  Badge,
  Snackbar,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Shield as ShieldIcon,
  AdminPanelSettings as AdminIcon,
  Security as SecurityIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Close as CloseIcon,
  VpnKey as KeyIcon,
  Check as CheckIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Groups as GroupsIcon,
  Person as PersonIcon,
  Dashboard as DashboardIcon,
  Business as BusinessIcon,
  Payment as PaymentIcon,
  VideoCall as VideoCallIcon,
  Settings as SettingsIcon,
  Analytics as AnalyticsIcon,
  VerifiedUser as VerifiedIcon,
  Lock as LockIcon,
  Visibility as ViewIcon,
  ContentCopy as CopyIcon,
  FilterList as FilterIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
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

const RoleCard = styled(Card)(({ theme }) => ({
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

const MatrixCard = styled(Card)(({ theme }) => ({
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
    padding: theme.spacing(2),
  },
  '& .MuiTableCell-head': {
    fontWeight: 600,
    background: 'rgba(255, 255, 255, 0.05)',
  },
  '& .MuiTableRow-root:hover': {
    background: 'rgba(102, 126, 234, 0.05)',
  },
}));

const PermissionChip = styled(Chip)(({ granted }) => ({
  background: granted 
    ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(22, 163, 74, 0.2) 100%)'
    : 'rgba(156, 163, 175, 0.2)',
  border: granted ? '1px solid #22c55e' : '1px solid #9ca3af',
  color: granted ? '#22c55e' : '#9ca3af',
  fontWeight: 600,
  fontSize: '0.75rem',
  '&:hover': {
    background: granted 
      ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.3) 0%, rgba(22, 163, 74, 0.3) 100%)'
      : 'rgba(156, 163, 175, 0.3)',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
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

const RoleLevelBadge = styled(Chip)(({ level }) => {
  const colors = {
    5: { bg: '#ef4444', text: '#fff' },
    4: { bg: '#8b5cf6', text: '#fff' },
    3: { bg: '#3b82f6', text: '#fff' },
    2: { bg: '#fbbf24', text: '#fff' },
    1: { bg: '#9ca3af', text: '#fff' },
  };

  const color = colors[level] || colors[1];

  return {
    background: color.bg,
    color: color.text,
    fontWeight: 700,
    fontSize: '0.75rem',
  };
});

// ============================================================
// ROLES & PERMISSIONS DATA
// ============================================================

const systemRoles = [
  {
    id: 1,
    name: 'Super Administrator',
    key: 'super_admin',
    level: 5,
    color: '#ef4444',
    icon: ShieldIcon,
    description: 'Full system access with all permissions. Can create and manage other admins.',
    isSystem: true,
    canDelete: false,
    canEdit: false,
    adminCount: 1,
    permissions: ['all'],
  },
  {
    id: 2,
    name: 'Platform Admin',
    key: 'platform_admin',
    level: 4,
    color: '#8b5cf6',
    icon: AdminIcon,
    description: 'Manage platform settings, users, and companies. Cannot create other admins.',
    isSystem: true,
    canDelete: false,
    canEdit: true,
    adminCount: 2,
    permissions: ['dashboard', 'users', 'companies', 'settings', 'ai_interviews'],
  },
  {
    id: 3,
    name: 'User Manager',
    key: 'user_manager',
    level: 3,
    color: '#3b82f6',
    icon: GroupsIcon,
    description: 'Manage jobseekers and employers. View analytics and reports.',
    isSystem: true,
    canDelete: false,
    canEdit: true,
    adminCount: 2,
    permissions: ['dashboard', 'users', 'companies'],
  },
  {
    id: 4,
    name: 'Payment Manager',
    key: 'payment_manager',
    level: 3,
    color: '#22c55e',
    icon: PaymentIcon,
    description: 'Manage payments, subscriptions, and financial reports.',
    isSystem: true,
    canDelete: false,
    canEdit: true,
    adminCount: 2,
    permissions: ['dashboard', 'payments', 'analytics'],
  },
  {
    id: 5,
    name: 'Content Moderator',
    key: 'content_moderator',
    level: 2,
    color: '#fbbf24',
    icon: VerifiedIcon,
    description: 'Review and moderate user content, profiles, and job postings.',
    isSystem: true,
    canDelete: false,
    canEdit: true,
    adminCount: 2,
    permissions: ['dashboard', 'users', 'companies'],
  },
  {
    id: 6,
    name: 'Support Admin',
    key: 'support_admin',
    level: 1,
    color: '#9ca3af',
    icon: PersonIcon,
    description: 'Provide user support and assistance. Limited access to user data.',
    isSystem: true,
    canDelete: false,
    canEdit: true,
    adminCount: 1,
    permissions: ['dashboard', 'users'],
  },
];

const permissionCategories = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    icon: DashboardIcon,
    color: '#667eea',
    description: 'Access to analytics dashboard and reports',
    permissions: [
      { id: 'dashboard_view', name: 'View Dashboard', description: 'Access main analytics dashboard' },
      { id: 'dashboard_export', name: 'Export Reports', description: 'Export dashboard data and reports' },
    ],
  },
  {
    id: 'users',
    name: 'User Management',
    icon: GroupsIcon,
    color: '#3b82f6',
    description: 'Manage jobseekers and employers',
    permissions: [
      { id: 'users_view', name: 'View Users', description: 'View jobseeker and employer profiles' },
      { id: 'users_create', name: 'Create Users', description: 'Create new user accounts' },
      { id: 'users_edit', name: 'Edit Users', description: 'Modify user profiles and data' },
      { id: 'users_delete', name: 'Delete Users', description: 'Delete user accounts' },
      { id: 'users_verify', name: 'Verify Users', description: 'Verify user documents and identity' },
      { id: 'users_suspend', name: 'Suspend Users', description: 'Suspend or ban user accounts' },
      { id: 'users_export', name: 'Export Data', description: 'Export user data and reports' },
      { id: 'users_bulk', name: 'Bulk Operations', description: 'Perform bulk user operations' },
    ],
  },
  {
    id: 'companies',
    name: 'Company Management',
    icon: BusinessIcon,
    color: '#8b5cf6',
    description: 'Manage companies and verifications',
    permissions: [
      { id: 'companies_view', name: 'View Companies', description: 'View company profiles' },
      { id: 'companies_create', name: 'Create Companies', description: 'Add new companies' },
      { id: 'companies_edit', name: 'Edit Companies', description: 'Modify company information' },
      { id: 'companies_delete', name: 'Delete Companies', description: 'Remove companies' },
      { id: 'companies_verify', name: 'Verify Companies', description: 'Approve company verification' },
      { id: 'companies_assign', name: 'Assign Admins', description: 'Assign admins to companies' },
    ],
  },
  {
    id: 'payments',
    name: 'Payment Control',
    icon: PaymentIcon,
    color: '#22c55e',
    description: 'Manage payments and subscriptions',
    permissions: [
      { id: 'payments_view', name: 'View Transactions', description: 'View payment history' },
      { id: 'payments_refund', name: 'Process Refunds', description: 'Issue refunds to users' },
      { id: 'payments_plans', name: 'Manage Plans', description: 'Create and edit subscription plans' },
      { id: 'payments_reports', name: 'Financial Reports', description: 'Generate revenue reports' },
      { id: 'payments_gateway', name: 'Gateway Config', description: 'Configure payment gateways' },
    ],
  },
  {
    id: 'ai_interviews',
    name: 'AI Interviews',
    icon: VideoCallIcon,
    color: '#764ba2',
    description: 'Manage AI interview system',
    permissions: [
      { id: 'ai_view', name: 'View Recordings', description: 'Access interview recordings' },
      { id: 'ai_fraud', name: 'Fraud Detection', description: 'Review fraud cases' },
      { id: 'ai_config', name: 'Configure AI', description: 'Manage AI settings' },
      { id: 'ai_analytics', name: 'Interview Analytics', description: 'View interview statistics' },
    ],
  },
  {
    id: 'settings',
    name: 'Platform Settings',
    icon: SettingsIcon,
    color: '#fbbf24',
    description: 'Configure platform settings',
    permissions: [
      { id: 'settings_global', name: 'Global Settings', description: 'Modify platform-wide settings' },
      { id: 'settings_features', name: 'Feature Management', description: 'Enable/disable features' },
      { id: 'settings_integrations', name: 'Integrations', description: 'Manage third-party integrations' },
      { id: 'settings_pricing', name: 'Pricing Config', description: 'Set pricing and plans' },
    ],
  },
  {
    id: 'security',
    name: 'Security & Compliance',
    icon: SecurityIcon,
    color: '#ef4444',
    description: 'Security monitoring and compliance',
    permissions: [
      { id: 'security_logs', name: 'Audit Logs', description: 'View system audit logs' },
      { id: 'security_privacy', name: 'Privacy Requests', description: 'Handle GDPR requests' },
      { id: 'security_fraud', name: 'Fraud Detection', description: 'Monitor fraud activity' },
      { id: 'security_incidents', name: 'Security Incidents', description: 'Manage security incidents' },
    ],
  },
  {
    id: 'analytics',
    name: 'Analytics & Reports',
    icon: AnalyticsIcon,
    color: '#06b6d4',
    description: 'View analytics and generate reports',
    permissions: [
      { id: 'analytics_platform', name: 'Platform Analytics', description: 'View platform metrics' },
      { id: 'analytics_revenue', name: 'Revenue Reports', description: 'Access revenue analytics' },
      { id: 'analytics_custom', name: 'Custom Reports', description: 'Create custom reports' },
      { id: 'analytics_export', name: 'Export Data', description: 'Export analytics data' },
    ],
  },
];

// Calculate statistics
const calculateStats = (roles) => {
  const totalRoles = roles.length;
  const systemRoles = roles.filter(r => r.isSystem).length;
  const customRoles = roles.filter(r => !r.isSystem).length;
  const totalAdmins = roles.reduce((sum, r) => sum + r.adminCount, 0);
  const totalPermissions = permissionCategories.reduce((sum, cat) => sum + cat.permissions.length, 0);

  return { totalRoles, systemRoles, customRoles, totalAdmins, totalPermissions };
};

// ============================================================
// CREATE/EDIT ROLE DIALOG
// ============================================================

const RoleDialog = ({ open, onClose, role, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    level: 1,
    color: '#3b82f6',
    selectedPermissions: {},
  });

  const [expandedCategories, setExpandedCategories] = useState({});

  React.useEffect(() => {
    if (role) {
      // Edit mode
      const selectedPerms = {};
      if (role.permissions[0] === 'all') {
        // Super admin has all permissions
        permissionCategories.forEach(cat => {
          selectedPerms[cat.id] = cat.permissions.map(p => p.id);
        });
      } else {
        // Map role permissions to category permissions
        role.permissions.forEach(catId => {
          const category = permissionCategories.find(c => c.id === catId);
          if (category) {
            selectedPerms[catId] = category.permissions.map(p => p.id);
          }
        });
      }

      setFormData({
        name: role.name,
        description: role.description,
        level: role.level,
        color: role.color,
        selectedPermissions: selectedPerms,
      });
    } else {
      // Create mode
      setFormData({
        name: '',
        description: '',
        level: 1,
        color: '#3b82f6',
        selectedPermissions: {},
      });
    }
  }, [role]);

  const handleCategoryToggle = (categoryId) => {
    const category = permissionCategories.find(c => c.id === categoryId);
    const allSelected = formData.selectedPermissions[categoryId]?.length === category.permissions.length;

    setFormData(prev => ({
      ...prev,
      selectedPermissions: {
        ...prev.selectedPermissions,
        [categoryId]: allSelected ? [] : category.permissions.map(p => p.id),
      },
    }));
  };

  const handlePermissionToggle = (categoryId, permissionId) => {
    setFormData(prev => {
      const currentPerms = prev.selectedPermissions[categoryId] || [];
      const newPerms = currentPerms.includes(permissionId)
        ? currentPerms.filter(id => id !== permissionId)
        : [...currentPerms, permissionId];

      return {
        ...prev,
        selectedPermissions: {
          ...prev.selectedPermissions,
          [categoryId]: newPerms,
        },
      };
    });
  };

  const toggleCategoryExpand = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const getTotalSelectedPermissions = () => {
    return Object.values(formData.selectedPermissions).reduce((sum, perms) => sum + perms.length, 0);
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
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
            {role ? 'Edit Role' : 'Create New Role'}
          </Typography>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Basic Information */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12}>
            <StyledTextField
              fullWidth
              label="Role Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Marketing Manager"
            />
          </Grid>

          <Grid item xs={12}>
            <StyledTextField
              fullWidth
              label="Description"
              multiline
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the role's responsibilities..."
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Access Level</InputLabel>
              <StyledSelect
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                label="Access Level"
              >
                <MenuItem value={1} sx={{ color: '#fff' }}>Level 1 - Basic Access</MenuItem>
                <MenuItem value={2} sx={{ color: '#fff' }}>Level 2 - Moderate Access</MenuItem>
                <MenuItem value={3} sx={{ color: '#fff' }}>Level 3 - Advanced Access</MenuItem>
                <MenuItem value={4} sx={{ color: '#fff' }}>Level 4 - Senior Access</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <StyledTextField
              fullWidth
              label="Color Theme"
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

        {/* Permissions */}
        <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
          Assign Permissions ({getTotalSelectedPermissions()} selected)
        </Typography>

        <Box sx={{ maxHeight: 400, overflowY: 'auto', pr: 1 }}>
          {permissionCategories.map((category) => {
            const Icon = category.icon;
            const selectedCount = formData.selectedPermissions[category.id]?.length || 0;
            const totalCount = category.permissions.length;
            const allSelected = selectedCount === totalCount;
            const someSelected = selectedCount > 0 && selectedCount < totalCount;
            const isExpanded = expandedCategories[category.id];

            return (
              <Paper
                key={category.id}
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: 2,
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  mb: 2,
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    p: 2,
                    cursor: 'pointer',
                    '&:hover': { background: 'rgba(255, 255, 255, 0.05)' },
                  }}
                  onClick={() => toggleCategoryExpand(category.id)}
                >
                  <Checkbox
                    checked={allSelected}
                    indeterminate={someSelected}
                    onChange={(e) => {
                      e.stopPropagation();
                      handleCategoryToggle(category.id);
                    }}
                    sx={{
                      color: 'rgba(255,255,255,0.5)',
                      '&.Mui-checked': { color: category.color },
                      '&.MuiCheckbox-indeterminate': { color: category.color },
                    }}
                  />
                  <Avatar sx={{ bgcolor: `${category.color}30`, width: 40, height: 40, mr: 2 }}>
                    <Icon sx={{ color: category.color, fontSize: 20 }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" sx={{ color: '#fff', fontWeight: 600 }}>
                      {category.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {selectedCount} of {totalCount} permissions selected
                    </Typography>
                  </Box>
                  <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  </IconButton>
                </Box>

                <Collapse in={isExpanded}>
                  <List dense sx={{ bgcolor: 'rgba(0, 0, 0, 0.2)', pt: 0 }}>
                    {category.permissions.map((perm) => (
                      <ListItem
                        key={perm.id}
                        button
                        onClick={() => handlePermissionToggle(category.id, perm.id)}
                        sx={{ py: 1 }}
                      >
                        <ListItemIcon>
                          <Checkbox
                            checked={formData.selectedPermissions[category.id]?.includes(perm.id) || false}
                            sx={{
                              color: 'rgba(255,255,255,0.5)',
                              '&.Mui-checked': { color: category.color },
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={perm.name}
                          secondary={perm.description}
                          primaryTypographyProps={{
                            sx: { color: '#fff', fontWeight: 500, fontSize: '0.9rem' },
                          }}
                          secondaryTypographyProps={{
                            sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              </Paper>
            );
          })}
        </Box>
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          startIcon={<SaveIcon />}
          disabled={!formData.name || getTotalSelectedPermissions() === 0}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
            '&:disabled': { background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)' },
          }}
        >
          {role ? 'Save Changes' : 'Create Role'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const RolesPermissions = () => {
  const [roles, setRoles] = useState(systemRoles);
  const [tabValue, setTabValue] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [expandedRole, setExpandedRole] = useState(null);

  const stats = calculateStats(roles);

  // Handlers
  const handleCreateRole = () => {
    setSelectedRole(null);
    setDialogOpen(true);
  };

  const handleEditRole = (role) => {
    setSelectedRole(role);
    setDialogOpen(true);
  };

  const handleDeleteRole = (role) => {
    setRoleToDelete(role);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    setRoles(roles.filter(r => r.id !== roleToDelete.id));
    setSnackbar({
      open: true,
      message: `✅ Role "${roleToDelete.name}" deleted successfully`,
      severity: 'success',
    });
    setDeleteDialogOpen(false);
    setRoleToDelete(null);
  };

  const handleSaveRole = (formData) => {
    if (selectedRole) {
      // Edit existing role
      setRoles(roles.map(r => 
        r.id === selectedRole.id 
          ? { ...r, ...formData }
          : r
      ));
      setSnackbar({
        open: true,
        message: `✅ Role "${formData.name}" updated successfully`,
        severity: 'success',
      });
    } else {
      // Create new role
      const newRole = {
        id: Math.max(...roles.map(r => r.id)) + 1,
        ...formData,
        key: formData.name.toLowerCase().replace(/\s+/g, '_'),
        icon: ShieldIcon,
        isSystem: false,
        canDelete: true,
        canEdit: true,
        adminCount: 0,
        permissions: Object.keys(formData.selectedPermissions),
      };
      setRoles([...roles, newRole]);
      setSnackbar({
        open: true,
        message: `✅ Role "${formData.name}" created successfully`,
        severity: 'success',
      });
    }
  };

  const handleDuplicateRole = (role) => {
    const newRole = {
      ...role,
      id: Math.max(...roles.map(r => r.id)) + 1,
      name: `${role.name} (Copy)`,
      key: `${role.key}_copy`,
      isSystem: false,
      canDelete: true,
      canEdit: true,
      adminCount: 0,
    };
    setRoles([...roles, newRole]);
    setSnackbar({
      open: true,
      message: `✅ Role duplicated as "${newRole.name}"`,
      severity: 'success',
    });
  };

  const getRolePermissions = (role) => {
    if (role.permissions[0] === 'all') {
      return permissionCategories.flatMap(cat => cat.permissions);
    }
    return role.permissions.flatMap(catId => {
      const category = permissionCategories.find(c => c.id === catId);
      return category ? category.permissions : [];
    });
  };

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
                  Total Roles
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.totalRoles}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <ShieldIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  System Roles
                </Typography>
                <Typography variant="h4" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                  {stats.systemRoles}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(139, 92, 246, 0.2)', width: 56, height: 56 }}>
                <LockIcon sx={{ color: '#8b5cf6', fontSize: 28 }} />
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
                  Custom Roles
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.customRoles}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <EditIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Total Admins
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.totalAdmins}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <GroupsIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER ROLE CARDS VIEW
  // ============================================================
  const renderRoleCards = () => (
    <Grid container spacing={3}>
      {roles.map((role) => {
        const Icon = role.icon;
        const permissionCount = getRolePermissions(role).length;
        const isExpanded = expandedRole === role.id;

        return (
          <Grid item xs={12} md={6} lg={4} key={role.id}>
            <RoleCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar sx={{ bgcolor: role.color, width: 56, height: 56 }}>
                    <Icon sx={{ fontSize: 28 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                      {role.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                      <RoleLevelBadge label={`Level ${role.level}`} level={role.level} size="small" />
                      {role.isSystem && (
                        <Chip
                          label="System"
                          size="small"
                          icon={<LockIcon sx={{ fontSize: 14 }} />}
                          sx={{
                            bgcolor: 'rgba(156, 163, 175, 0.2)',
                            color: '#9ca3af',
                            border: '1px solid #9ca3af',
                            fontSize: '0.7rem',
                            height: 22,
                          }}
                        />
                      )}
                    </Box>
                  </Box>
                </Box>
              </Box>

              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 2, minHeight: 40 }}>
                {role.description}
              </Typography>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Permissions
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 600 }}>
                    {role.permissions[0] === 'all' ? 'All' : permissionCount}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Assigned Admins
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#3b82f6', fontWeight: 600 }}>
                    {role.adminCount}
                  </Typography>
                </Box>
              </Box>

              <Button
                fullWidth
                size="small"
                onClick={() => setExpandedRole(isExpanded ? null : role.id)}
                endIcon={isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255,255,255,0.2)',
                  mb: 1,
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
                variant="outlined"
              >
                {isExpanded ? 'Hide' : 'View'} Permissions
              </Button>

              <Collapse in={isExpanded}>
                <Box sx={{ mb: 2, p: 2, bgcolor: 'rgba(0,0,0,0.2)', borderRadius: 2 }}>
                  {role.permissions[0] === 'all' ? (
                    <Alert
                      severity="info"
                      icon={<ShieldIcon />}
                      sx={{
                        bgcolor: 'rgba(239, 68, 68, 0.1)',
                        color: '#ef4444',
                        border: '1px solid #ef4444',
                        '& .MuiAlert-icon': { color: '#ef4444' },
                      }}
                    >
                      This role has <strong>all system permissions</strong>
                    </Alert>
                  ) : (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {role.permissions.map((catId) => {
                        const category = permissionCategories.find(c => c.id === catId);
                        if (!category) return null;
                        return (
                          <Chip
                            key={catId}
                            label={category.name}
                            size="small"
                            sx={{
                              bgcolor: `${category.color}30`,
                              color: category.color,
                              border: `1px solid ${category.color}`,
                              fontSize: '0.7rem',
                            }}
                          />
                        );
                      })}
                    </Box>
                  )}
                </Box>
              </Collapse>

              <Box sx={{ display: 'flex', gap: 1 }}>
                {role.canEdit && (
                  <Tooltip title="Edit Role">
                    <ActionButton size="small" onClick={() => handleEditRole(role)}>
                      <EditIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                )}
                <Tooltip title="Duplicate Role">
                  <ActionButton size="small" onClick={() => handleDuplicateRole(role)}>
                    <CopyIcon fontSize="small" />
                  </ActionButton>
                </Tooltip>
                <Tooltip title="View Details">
                  <ActionButton size="small">
                    <ViewIcon fontSize="small" />
                  </ActionButton>
                </Tooltip>
                {role.canDelete && (
                  <Tooltip title="Delete Role">
                    <ActionButton size="small" onClick={() => handleDeleteRole(role)}>
                      <DeleteIcon fontSize="small" />
                    </ActionButton>
                  </Tooltip>
                )}
              </Box>
            </RoleCard>
          </Grid>
        );
      })}
    </Grid>
  );

  // ============================================================
  // RENDER PERMISSION MATRIX VIEW
  // ============================================================
  const renderPermissionMatrix = () => (
    <MatrixCard>
      <StyledTableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ minWidth: 200 }}>Permission Category</TableCell>
              {roles.map((role) => (
                <TableCell key={role.id} align="center" sx={{ minWidth: 120 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    <Avatar sx={{ bgcolor: role.color, width: 32, height: 32 }}>
                      <role.icon sx={{ fontSize: 18 }} />
                    </Avatar>
                    <Typography variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }}>
                      {role.name}
                    </Typography>
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {permissionCategories.map((category) => {
              const Icon = category.icon;
              return (
                <TableRow key={category.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: `${category.color}30`, width: 36, height: 36 }}>
                        <Icon sx={{ color: category.color, fontSize: 20 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {category.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {category.permissions.length} permissions
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  {roles.map((role) => {
                    const hasPermission = role.permissions.includes('all') || role.permissions.includes(category.id);
                    return (
                      <TableCell key={role.id} align="center">
                        {hasPermission ? (
                          <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 24 }} />
                        ) : (
                          <CancelIcon sx={{ color: '#6b7280', fontSize: 24 }} />
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </StyledTableContainer>
    </MatrixCard>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
            Roles & Permissions
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Manage admin roles and configure permissions
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreateRole}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
          }}
        >
          Create New Role
        </Button>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Tabs */}
      <MatrixCard sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 60 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Role Cards" />
          <Tab label="Permission Matrix" />
        </Tabs>
      </MatrixCard>

      {/* Tab Content */}
      {tabValue === 0 && renderRoleCards()}
      {tabValue === 1 && renderPermissionMatrix()}

      {/* Create/Edit Role Dialog */}
      <RoleDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        role={selectedRole}
        onSave={handleSaveRole}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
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
            Delete Role
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Alert
            severity="warning"
            icon={<WarningIcon />}
            sx={{
              mb: 2,
              bgcolor: 'rgba(251, 191, 36, 0.1)',
              color: '#fbbf24',
              border: '1px solid #fbbf24',
              '& .MuiAlert-icon': { color: '#fbbf24' },
            }}
          >
            This action cannot be undone!
          </Alert>
          <Typography sx={{ color: '#fff' }}>
            Are you sure you want to delete the role <strong>"{roleToDelete?.name}"</strong>?
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mt: 2 }}>
            {roleToDelete?.adminCount > 0 && (
              <>This role is currently assigned to <strong>{roleToDelete.adminCount}</strong> admin(s). They will lose their permissions.</>
            )}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={confirmDelete}
            sx={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' },
            }}
          >
            Delete Role
          </Button>
        </DialogActions>
      </Dialog>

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

export default RolesPermissions;