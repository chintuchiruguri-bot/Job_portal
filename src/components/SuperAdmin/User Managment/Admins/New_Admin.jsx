/**
 * ============================================================
 * ➕ CREATE NEW ADMIN - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive admin creation interface:
 * - Multi-step form with validation
 * - Role and permission assignment
 * - Department selection
 * - Security settings (2FA, password)
 * - Email invitation system
 * - Preview before creation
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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Chip,
  Divider,
  FormControlLabel,
  Switch,
  Radio,
  RadioGroup,
  FormLabel,
  Checkbox,
  InputAdornment,
  IconButton,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse,
  Tooltip,
  Snackbar,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
  Security as SecurityIcon,
  AdminPanelSettings as AdminIcon,
  Shield as ShieldIcon,
  VpnKey as KeyIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Send as SendIcon,
  PersonAdd as PersonAddIcon,
  Settings as SettingsIcon,
  VerifiedUser as VerifiedIcon,
  Lock as LockIcon,
  Key as TwoFAIcon,
  Info as InfoIcon,
  ArrowBack as BackIcon,
  ArrowForward as ForwardIcon,
  Save as SaveIcon,
  Groups as GroupsIcon,
  Dashboard as DashboardIcon,
  Payment as PaymentIcon,
  VideoCall as VideoCallIcon,
  Analytics as AnalyticsIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

// ============================================================
// STYLED COMPONENTS (Dark Glassmorphism Theme)
// ============================================================

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: 'transparent',
}));

const FormCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(3),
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
    '&.Mui-error fieldset': {
      borderColor: '#ef4444',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  '& .MuiFormHelperText-root': {
    color: 'rgba(255, 255, 255, 0.6)',
    '&.Mui-error': {
      color: '#ef4444',
    },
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

const RoleCard = styled(Paper)(({ selected, role }) => {
  const roleColors = {
    super_admin: '#ef4444',
    platform_admin: '#8b5cf6',
    user_manager: '#3b82f6',
    payment_manager: '#22c55e',
    content_moderator: '#fbbf24',
    support_admin: '#9ca3af',
  };

  const color = roleColors[role] || '#667eea';

  return {
    padding: 16,
    background: selected 
      ? `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`
      : 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    border: selected 
      ? `2px solid ${color}`
      : '1px solid rgba(255, 255, 255, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
      border: `2px solid ${color}`,
    },
  };
});

const PermissionCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const PreviewCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledStepper = styled(Stepper)(({ theme }) => ({
  '& .MuiStepLabel-label': {
    color: 'rgba(255, 255, 255, 0.7)',
    '&.Mui-active': {
      color: '#667eea',
      fontWeight: 600,
    },
    '&.Mui-completed': {
      color: '#22c55e',
    },
  },
  '& .MuiStepIcon-root': {
    color: 'rgba(255, 255, 255, 0.3)',
    '&.Mui-active': {
      color: '#667eea',
    },
    '&.Mui-completed': {
      color: '#22c55e',
    },
  },
}));

// ============================================================
// ADMIN ROLES & PERMISSIONS DATA
// ============================================================

const adminRoles = {
  super_admin: {
    label: 'Super Administrator',
    icon: ShieldIcon,
    color: '#ef4444',
    level: 5,
    description: 'Full system access with all permissions. Can create and manage other admins.',
    permissions: ['all'],
    recommended: false,
  },
  platform_admin: {
    label: 'Platform Admin',
    icon: AdminIcon,
    color: '#8b5cf6',
    level: 4,
    description: 'Manage platform settings, users, and companies. Cannot create other admins.',
    permissions: ['dashboard', 'users', 'companies', 'settings', 'ai_interviews'],
    recommended: true,
  },
  user_manager: {
    label: 'User Manager',
    icon: GroupsIcon,
    color: '#3b82f6',
    level: 3,
    description: 'Manage jobseekers and employers. View analytics and reports.',
    permissions: ['dashboard', 'users', 'companies'],
    recommended: true,
  },
  payment_manager: {
    label: 'Payment Manager',
    icon: PaymentIcon,
    color: '#22c55e',
    level: 3,
    description: 'Manage payments, subscriptions, and financial reports.',
    permissions: ['dashboard', 'payments', 'analytics'],
    recommended: false,
  },
  content_moderator: {
    label: 'Content Moderator',
    icon: VerifiedIcon,
    color: '#fbbf24',
    level: 2,
    description: 'Review and moderate user content, profiles, and job postings.',
    permissions: ['dashboard', 'users', 'companies'],
    recommended: false,
  },
  support_admin: {
    label: 'Support Admin',
    icon: PersonIcon,
    color: '#9ca3af',
    level: 1,
    description: 'Provide user support and assistance. Limited access to user data.',
    permissions: ['dashboard', 'users'],
    recommended: false,
  },
};

const permissionCategories = {
  dashboard: {
    label: 'Dashboard Access',
    icon: DashboardIcon,
    description: 'View platform statistics and analytics',
    color: '#667eea',
  },
  users: {
    label: 'User Management',
    icon: GroupsIcon,
    description: 'Manage jobseekers and employers',
    color: '#3b82f6',
    subPermissions: ['View Users', 'Edit Users', 'Delete Users', 'Verify Users', 'Bulk Operations'],
  },
  companies: {
    label: 'Company Management',
    icon: BusinessIcon,
    description: 'Manage companies and verifications',
    color: '#8b5cf6',
    subPermissions: ['View Companies', 'Approve Companies', 'Edit Companies', 'Delete Companies'],
  },
  payments: {
    label: 'Payment Control',
    icon: PaymentIcon,
    description: 'Manage payments and subscriptions',
    color: '#22c55e',
    subPermissions: ['View Transactions', 'Process Refunds', 'Manage Plans', 'Financial Reports'],
  },
  ai_interviews: {
    label: 'AI Interviews',
    icon: VideoCallIcon,
    description: 'Manage AI interview system',
    color: '#764ba2',
    subPermissions: ['View Recordings', 'Fraud Detection', 'Configure AI', 'View Analytics'],
  },
  settings: {
    label: 'Platform Settings',
    icon: SettingsIcon,
    description: 'Configure platform settings',
    color: '#fbbf24',
    subPermissions: ['Global Settings', 'Feature Management', 'Integrations', 'Pricing'],
  },
  security: {
    label: 'Security & Compliance',
    icon: SecurityIcon,
    description: 'Security monitoring and compliance',
    color: '#ef4444',
    subPermissions: ['Audit Logs', 'Privacy Requests', 'Fraud Detection', 'Security Incidents'],
  },
  analytics: {
    label: 'Analytics & Reports',
    icon: AnalyticsIcon,
    description: 'View analytics and generate reports',
    color: '#06b6d4',
    subPermissions: ['Platform Analytics', 'Revenue Reports', 'Custom Reports', 'Export Data'],
  },
};

const departments = [
  'Management',
  'Operations',
  'HR',
  'Finance',
  'Technology',
  'Content',
  'Support',
  'Marketing',
  'Sales',
  'Legal',
];

const countries = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia'];

// ============================================================
// FORM VALIDATION
// ============================================================

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePhone = (phone) => {
  const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  return re.test(phone.replace(/\s/g, ''));
};

const validatePassword = (password) => {
  return password.length >= 8;
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const CreateNewAdmin = () => {
  // Multi-step form state
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [expandedPermissions, setExpandedPermissions] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Form data
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    location: {
      city: '',
      state: '',
      country: 'India',
    },

    // Step 2: Role & Permissions
    role: '',
    customPermissions: [],
    useCustomPermissions: false,

    // Step 3: Security Settings
    passwordSetup: 'auto', // 'auto' or 'manual'
    password: '',
    confirmPassword: '',
    requirePasswordChange: true,
    enable2FA: false,
    sendWelcomeEmail: true,

    // Step 4: Additional Settings
    startDate: new Date().toISOString().split('T')[0],
    notes: '',
  });

  // Validation errors
  const [errors, setErrors] = useState({});

  // Steps configuration
  const steps = [
    'Basic Information',
    'Role & Permissions',
    'Security Settings',
    'Review & Create',
  ];

  // ============================================================
  // HANDLERS
  // ============================================================

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleLocationChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value,
      },
    }));
  };

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({
      ...prev,
      role,
      customPermissions: adminRoles[role].permissions,
    }));
    setErrors((prev) => ({ ...prev, role: '' }));
  };

  const handlePermissionToggle = (permission) => {
    setFormData((prev) => {
      const isSelected = prev.customPermissions.includes(permission);
      return {
        ...prev,
        customPermissions: isSelected
          ? prev.customPermissions.filter((p) => p !== permission)
          : [...prev.customPermissions, permission],
      };
    });
  };

  const togglePermissionExpand = (permission) => {
    setExpandedPermissions((prev) => ({
      ...prev,
      [permission]: !prev[permission],
    }));
  };

  // Validate current step
  const validateStep = (step) => {
    const newErrors = {};

    if (step === 0) {
      // Basic Information
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!validatePhone(formData.phone)) {
        newErrors.phone = 'Invalid phone number';
      }
      if (!formData.department) newErrors.department = 'Department is required';
      if (!formData.location.city.trim()) newErrors.city = 'City is required';
      if (!formData.location.state.trim()) newErrors.state = 'State is required';
    }

    if (step === 1) {
      // Role & Permissions
      if (!formData.role) newErrors.role = 'Please select a role';
      if (formData.useCustomPermissions && formData.customPermissions.length === 0) {
        newErrors.permissions = 'Please select at least one permission';
      }
    }

    if (step === 2) {
      // Security Settings
      if (formData.passwordSetup === 'manual') {
        if (!formData.password) {
          newErrors.password = 'Password is required';
        } else if (!validatePassword(formData.password)) {
          newErrors.password = 'Password must be at least 8 characters';
        }
        if (!formData.confirmPassword) {
          newErrors.confirmPassword = 'Please confirm password';
        } else if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    console.log('Creating admin with data:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setSnackbar({
        open: true,
        message: '✅ Admin account created successfully! Welcome email sent.',
        severity: 'success',
      });
      
      // Reset form or redirect
      setTimeout(() => {
        // navigate('/super-admin/users/admins');
      }, 2000);
    }, 1000);
  };

  // ============================================================
  // STEP 1: BASIC INFORMATION
  // ============================================================

  const renderBasicInformation = () => (
    <Box>
      <Typography variant="h6" sx={{ color: '#fff', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <PersonIcon /> Basic Information
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="First Name"
            value={formData.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            error={!!errors.firstName}
            helperText={errors.firstName}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="Last Name"
            value={formData.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            error={!!errors.lastName}
            helperText={errors.lastName}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="Phone Number"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={!!errors.phone}
            helperText={errors.phone}
            placeholder="+91 98765 43210"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth error={!!errors.department}>
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Department</InputLabel>
            <StyledSelect
              value={formData.department}
              onChange={(e) => handleChange('department', e.target.value)}
              label="Department"
              startAdornment={
                <InputAdornment position="start">
                  <BusinessIcon sx={{ color: 'rgba(255,255,255,0.5)', ml: 1 }} />
                </InputAdornment>
              }
            >
              {departments.map((dept) => (
                <MenuItem key={dept} value={dept} sx={{ color: '#fff' }}>
                  {dept}
                </MenuItem>
              ))}
            </StyledSelect>
            {errors.department && (
              <Typography variant="caption" sx={{ color: '#ef4444', mt: 0.5, ml: 1.5 }}>
                {errors.department}
              </Typography>
            )}
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="City"
            value={formData.location.city}
            onChange={(e) => handleLocationChange('city', e.target.value)}
            error={!!errors.city}
            helperText={errors.city}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="State / Province"
            value={formData.location.state}
            onChange={(e) => handleLocationChange('state', e.target.value)}
            error={!!errors.state}
            helperText={errors.state}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth>
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Country</InputLabel>
            <StyledSelect
              value={formData.location.country}
              onChange={(e) => handleLocationChange('country', e.target.value)}
              label="Country"
            >
              {countries.map((country) => (
                <MenuItem key={country} value={country} sx={{ color: '#fff' }}>
                  {country}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );

  // ============================================================
  // STEP 2: ROLE & PERMISSIONS
  // ============================================================

  const renderRolePermissions = () => (
    <Box>
      <Typography variant="h6" sx={{ color: '#fff', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
        <ShieldIcon /> Select Admin Role
      </Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 3 }}>
        Choose the role that best fits this admin's responsibilities
      </Typography>

      {errors.role && (
        <Alert severity="error" sx={{ mb: 3, bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid #ef4444' }}>
          {errors.role}
        </Alert>
      )}

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {Object.entries(adminRoles).map(([key, role]) => {
          const Icon = role.icon;
          const isSelected = formData.role === key;

          return (
            <Grid item xs={12} md={6} key={key}>
              <RoleCard
                selected={isSelected}
                role={key}
                onClick={() => handleRoleSelect(key)}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Avatar sx={{ bgcolor: role.color, width: 48, height: 48 }}>
                    <Icon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>
                        {role.label}
                      </Typography>
                      {role.recommended && (
                        <Chip
                          label="Recommended"
                          size="small"
                          sx={{
                            bgcolor: 'rgba(34, 197, 94, 0.2)',
                            color: '#22c55e',
                            border: '1px solid #22c55e',
                            fontSize: '0.65rem',
                            height: 20,
                          }}
                        />
                      )}
                      {isSelected && (
                        <CheckCircleIcon sx={{ color: role.color, fontSize: 20 }} />
                      )}
                    </Box>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
                      {role.description}
                    </Typography>
                    <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Chip
                        label={`Level ${role.level}`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(255,255,255,0.1)',
                          color: '#fff',
                          fontSize: '0.7rem',
                          height: 22,
                        }}
                      />
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        • {role.permissions[0] === 'all' ? 'All Permissions' : `${role.permissions.length} Permissions`}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </RoleCard>
            </Grid>
          );
        })}
      </Grid>

      {formData.role && (
        <>
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

          <Box sx={{ mb: 3 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={formData.useCustomPermissions}
                  onChange={(e) => handleChange('useCustomPermissions', e.target.checked)}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': { color: '#667eea' },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#667eea' },
                  }}
                />
              }
              label={
                <Typography sx={{ color: '#fff' }}>
                  Customize Permissions (Advanced)
                </Typography>
              }
            />
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', ml: 6 }}>
              Override default role permissions with custom selection
            </Typography>
          </Box>

          {formData.useCustomPermissions && (
            <>
              <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                Select Permissions
              </Typography>

              {errors.permissions && (
                <Alert severity="error" sx={{ mb: 2, bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid #ef4444' }}>
                  {errors.permissions}
                </Alert>
              )}

              <Grid container spacing={2}>
                {Object.entries(permissionCategories).map(([key, category]) => {
                  const Icon = category.icon;
                  const isSelected = formData.customPermissions.includes(key);
                  const isExpanded = expandedPermissions[key];

                  return (
                    <Grid item xs={12} md={6} key={key}>
                      <PermissionCard>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Checkbox
                            checked={isSelected}
                            onChange={() => handlePermissionToggle(key)}
                            sx={{
                              color: 'rgba(255,255,255,0.5)',
                              '&.Mui-checked': { color: category.color },
                            }}
                          />
                          <Avatar sx={{ bgcolor: `${category.color}30`, width: 40, height: 40 }}>
                            <Icon sx={{ color: category.color, fontSize: 20 }} />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body1" sx={{ color: '#fff', fontWeight: 600 }}>
                              {category.label}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                              {category.description}
                            </Typography>
                          </Box>
                          {category.subPermissions && (
                            <IconButton
                              size="small"
                              onClick={() => togglePermissionExpand(key)}
                              sx={{ color: 'rgba(255,255,255,0.7)' }}
                            >
                              {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                            </IconButton>
                          )}
                        </Box>

                        {category.subPermissions && (
                          <Collapse in={isExpanded}>
                            <Box sx={{ mt: 2, pl: 7 }}>
                              <List dense>
                                {category.subPermissions.map((subPerm, index) => (
                                  <ListItem key={index} sx={{ py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}>
                                      <CheckIcon sx={{ fontSize: 16, color: category.color }} />
                                    </ListItemIcon>
                                    <ListItemText
                                      primary={subPerm}
                                      primaryTypographyProps={{
                                        variant: 'body2',
                                        sx: { color: 'rgba(255,255,255,0.8)' },
                                      }}
                                    />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          </Collapse>
                        )}
                      </PermissionCard>
                    </Grid>
                  );
                })}
              </Grid>
            </>
          )}

          {!formData.useCustomPermissions && (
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
              <strong>{adminRoles[formData.role].label}</strong> will have the following permissions:{' '}
              {adminRoles[formData.role].permissions[0] === 'all'
                ? 'All system permissions'
                : adminRoles[formData.role].permissions.map(p => permissionCategories[p].label).join(', ')}
            </Alert>
          )}
        </>
      )}
    </Box>
  );

  // ============================================================
  // STEP 3: SECURITY SETTINGS
  // ============================================================

  const renderSecuritySettings = () => (
    <Box>
      <Typography variant="h6" sx={{ color: '#fff', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <SecurityIcon /> Security Settings
      </Typography>

      {/* Password Setup */}
      <Box sx={{ mb: 4 }}>
        <FormLabel sx={{ color: '#fff', mb: 2, display: 'block' }}>
          Password Setup Method
        </FormLabel>
        <RadioGroup
          value={formData.passwordSetup}
          onChange={(e) => handleChange('passwordSetup', e.target.value)}
        >
          <FormControlLabel
            value="auto"
            control={<Radio sx={{ color: 'rgba(255,255,255,0.7)', '&.Mui-checked': { color: '#667eea' } }} />}
            label={
              <Box>
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                  Auto-generate Password (Recommended)
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  System will generate a secure password and send it via email
                </Typography>
              </Box>
            }
          />
          <FormControlLabel
            value="manual"
            control={<Radio sx={{ color: 'rgba(255,255,255,0.7)', '&.Mui-checked': { color: '#667eea' } }} />}
            label={
              <Box>
                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                  Set Password Manually
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Create a password for this admin account
                </Typography>
              </Box>
            }
          />
        </RadioGroup>
      </Box>

      {formData.passwordSetup === 'manual' && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <StyledTextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={!!errors.password}
              helperText={errors.password || 'Minimum 8 characters'}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <KeyIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    >
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <StyledTextField
              fullWidth
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <KeyIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    >
                      {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
        </Grid>
      )}

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

      {/* Security Options */}
      <Typography variant="subtitle1" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
        Security Options
      </Typography>

      <Box sx={{ mb: 3 }}>
        <FormControlLabel
          control={
            <Switch
              checked={formData.requirePasswordChange}
              onChange={(e) => handleChange('requirePasswordChange', e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: '#667eea' },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#667eea' },
              }}
            />
          }
          label={
            <Box>
              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                Require Password Change on First Login
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Admin must change their password when they first log in
              </Typography>
            </Box>
          }
        />
      </Box>

      <Box sx={{ mb: 3 }}>
        <FormControlLabel
          control={
            <Switch
              checked={formData.enable2FA}
              onChange={(e) => handleChange('enable2FA', e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: '#22c55e' },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#22c55e' },
              }}
            />
          }
          label={
            <Box>
              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                Enable Two-Factor Authentication (2FA)
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Require 2FA setup on first login for enhanced security
              </Typography>
            </Box>
          }
        />
      </Box>

      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={formData.sendWelcomeEmail}
              onChange={(e) => handleChange('sendWelcomeEmail', e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: '#3b82f6' },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#3b82f6' },
              }}
            />
          }
          label={
            <Box>
              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                Send Welcome Email
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Send account details and login instructions to the admin's email
              </Typography>
            </Box>
          }
        />
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

      {/* Additional Settings */}
      <Typography variant="subtitle1" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
        Additional Settings
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <StyledTextField
            fullWidth
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid item xs={12}>
          <StyledTextField
            fullWidth
            label="Internal Notes (Optional)"
            multiline
            rows={3}
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Add any internal notes about this admin account..."
          />
        </Grid>
      </Grid>
    </Box>
  );

  // ============================================================
  // STEP 4: REVIEW & CREATE
  // ============================================================

  const renderReview = () => {
    const fullName = `${formData.firstName} ${formData.lastName}`;
    const roleInfo = formData.role ? adminRoles[formData.role] : null;
    const RoleIcon = roleInfo?.icon;

    return (
      <Box>
        <Typography variant="h6" sx={{ color: '#fff', mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <CheckCircleIcon /> Review Admin Details
        </Typography>

        <Alert
          severity="info"
          icon={<InfoIcon />}
          sx={{
            mb: 3,
            bgcolor: 'rgba(59, 130, 246, 0.1)',
            color: '#3b82f6',
            border: '1px solid #3b82f6',
            '& .MuiAlert-icon': { color: '#3b82f6' },
          }}
        >
          Please review all details before creating the admin account. An email will be sent to{' '}
          <strong>{formData.email}</strong> with login credentials.
        </Alert>

        {/* Admin Profile Preview */}
        <PreviewCard sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: roleInfo?.color || '#667eea',
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              {formData.firstName.charAt(0)}{formData.lastName.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                {fullName}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                {roleInfo && (
                  <Chip
                    icon={<RoleIcon sx={{ fontSize: 16 }} />}
                    label={roleInfo.label}
                    sx={{
                      bgcolor: `${roleInfo.color}30`,
                      color: roleInfo.color,
                      border: `1px solid ${roleInfo.color}`,
                      fontWeight: 600,
                    }}
                  />
                )}
                <Chip
                  label={formData.department}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.1)',
                    color: '#fff',
                  }}
                />
              </Box>
            </Box>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                Email Address
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <EmailIcon sx={{ fontSize: 16 }} /> {formData.email}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                Phone Number
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ fontSize: 16 }} /> {formData.phone}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                Location
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <LocationIcon sx={{ fontSize: 16 }} />
                {formData.location.city}, {formData.location.state}, {formData.location.country}
              </Typography>

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                Start Date
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff' }}>
                {new Date(formData.startDate).toLocaleDateString()}
              </Typography>
            </Grid>
          </Grid>
        </PreviewCard>

        {/* Role & Permissions */}
        <PreviewCard sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Role & Permissions
          </Typography>
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
              Role
            </Typography>
            <Typography variant="body2" sx={{ color: '#fff' }}>
              {roleInfo?.label} (Level {roleInfo?.level})
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 1 }}>
              Permissions
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {formData.customPermissions[0] === 'all' ? (
                <Chip
                  label="All Permissions"
                  sx={{
                    bgcolor: 'rgba(239, 68, 68, 0.2)',
                    color: '#ef4444',
                    border: '1px solid #ef4444',
                  }}
                />
              ) : (
                formData.customPermissions.map((perm) => (
                  <Chip
                    key={perm}
                    label={permissionCategories[perm]?.label}
                    size="small"
                    sx={{
                      bgcolor: `${permissionCategories[perm]?.color}30`,
                      color: permissionCategories[perm]?.color,
                      border: `1px solid ${permissionCategories[perm]?.color}`,
                    }}
                  />
                ))
              )}
            </Box>
          </Box>
        </PreviewCard>

        {/* Security Settings */}
        <PreviewCard>
          <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Security Settings
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <KeyIcon sx={{ color: '#667eea' }} />
              </ListItemIcon>
              <ListItemText
                primary="Password Setup"
                secondary={formData.passwordSetup === 'auto' ? 'Auto-generated (sent via email)' : 'Manually set by Super Admin'}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
              />
              {formData.passwordSetup === 'auto' ? (
                <CheckCircleIcon sx={{ color: '#22c55e' }} />
              ) : (
                <InfoIcon sx={{ color: '#fbbf24' }} />
              )}
            </ListItem>

            <ListItem>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <LockIcon sx={{ color: formData.requirePasswordChange ? '#22c55e' : '#9ca3af' }} />
              </ListItemIcon>
              <ListItemText
                primary="Password Change Required"
                secondary={formData.requirePasswordChange ? 'On first login' : 'Not required'}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
              />
              {formData.requirePasswordChange ? (
                <CheckCircleIcon sx={{ color: '#22c55e' }} />
              ) : (
                <CloseIcon sx={{ color: '#9ca3af' }} />
              )}
            </ListItem>

            <ListItem>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <TwoFAIcon sx={{ color: formData.enable2FA ? '#22c55e' : '#9ca3af' }} />
              </ListItemIcon>
              <ListItemText
                primary="Two-Factor Authentication"
                secondary={formData.enable2FA ? 'Will be required on first login' : 'Not enabled'}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
              />
              {formData.enable2FA ? (
                <CheckCircleIcon sx={{ color: '#22c55e' }} />
              ) : (
                <CloseIcon sx={{ color: '#9ca3af' }} />
              )}
            </ListItem>

            <ListItem>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <SendIcon sx={{ color: formData.sendWelcomeEmail ? '#3b82f6' : '#9ca3af' }} />
              </ListItemIcon>
              <ListItemText
                primary="Welcome Email"
                secondary={formData.sendWelcomeEmail ? 'Will be sent to admin' : 'Will not be sent'}
                primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600, fontSize: '0.9rem' } }}
                secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
              />
              {formData.sendWelcomeEmail ? (
                <CheckCircleIcon sx={{ color: '#3b82f6' }} />
              ) : (
                <CloseIcon sx={{ color: '#9ca3af' }} />
              )}
            </ListItem>
          </List>
        </PreviewCard>

        {formData.notes && (
          <PreviewCard sx={{ mt: 3 }}>
            <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
              Internal Notes
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              {formData.notes}
            </Typography>
          </PreviewCard>
        )}
      </Box>
    );
  };

  // ============================================================
  // RENDER STEP CONTENT
  // ============================================================

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return renderBasicInformation();
      case 1:
        return renderRolePermissions();
      case 2:
        return renderSecuritySettings();
      case 3:
        return renderReview();
      default:
        return 'Unknown step';
    }
  };

  // ============================================================
  // MAIN RENDER
  // ============================================================

  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
          <PersonAddIcon sx={{ fontSize: 36 }} />
          Create New Admin
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Add a new administrator to the platform with custom roles and permissions
        </Typography>
      </Box>

      {/* Stepper */}
      <FormCard sx={{ mb: 3 }}>
        <StyledStepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </StyledStepper>

        {/* Step Content */}
        <Box sx={{ minHeight: 400 }}>
          {getStepContent(activeStep)}
        </Box>

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4, pt: 3, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            startIcon={<BackIcon />}
            sx={{
              color: activeStep === 0 ? 'rgba(255,255,255,0.3)' : '#fff',
              borderColor: 'rgba(255,255,255,0.2)',
              '&:hover': {
                borderColor: '#667eea',
                background: 'rgba(102,126,234,0.1)',
              },
            }}
            variant="outlined"
          >
            Back
          </Button>

          <Box sx={{ display: 'flex', gap: 2 }}>
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                startIcon={<SaveIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                  },
                  px: 4,
                }}
              >
                Create Admin Account
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                endIcon={<ForwardIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
                  },
                }}
              >
                Next Step
              </Button>
            )}
          </Box>
        </Box>
      </FormCard>

      {/* Help Info */}
      <Alert
        severity="info"
        icon={<InfoIcon />}
        sx={{
          bgcolor: 'rgba(59, 130, 246, 0.1)',
          color: '#3b82f6',
          border: '1px solid #3b82f6',
          borderRadius: 3,
          '& .MuiAlert-icon': { color: '#3b82f6' },
        }}
      >
        <strong>Need help?</strong> Contact the platform administrator or refer to the admin creation guide in the documentation.
      </Alert>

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

export default CreateNewAdmin;