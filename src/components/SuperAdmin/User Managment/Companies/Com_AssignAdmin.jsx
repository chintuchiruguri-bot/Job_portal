/**
 * ============================================================
 * 👥 ASSIGN ADMINS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive admin assignment management:
 * - Assign admins to companies
 * - Track admin workload
 * - Admin availability status
 * - Bulk assignment operations
 * - Assignment history tracking
 * - Performance metrics
 * - Workload balancing
 * - Reassignment workflow
 * - Unassign capability
 * - Admin statistics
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
  ListItemAvatar,
  Alert,
  Menu,
  MenuItem,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  LinearProgress,
  Badge,
  AvatarGroup,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Business as BusinessIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Visibility as ViewIcon,
  PersonAdd as AssignIcon,
  PersonRemove as UnassignIcon,
  SwapHoriz as ReassignIcon,
  AdminPanelSettings as AdminIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  EventNote as CalendarIcon,
  CheckCircle as ActiveIcon,
  Cancel as InactiveIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  TrendingUp as TrendingIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  History as HistoryIcon,
  Star as StarIcon,
  WorkOutline as WorkloadIcon,
  Timeline as TimelineIcon,
  BarChart as PerformanceIcon,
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

const WorkloadBadge = styled(Chip)(({ workload }) => {
  let colors;
  if (workload >= 10) {
    colors = { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' };
  } else if (workload >= 7) {
    colors = { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' };
  } else if (workload >= 4) {
    colors = { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' };
  } else {
    colors = { bg: 'rgba(102, 126, 234, 0.2)', border: '#667eea', text: '#667eea' };
  }

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const StatusChip = styled(Chip)(({ status }) => {
  const statusColors = {
    assigned: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    unassigned: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
  };

  const colors = statusColors[status] || statusColors.unassigned;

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
// MOCK DATA - AVAILABLE ADMINS
// ============================================================

const mockAdmins = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul.sharma@admin.com',
    phone: '+91 98765 43210',
    status: 'active',
    companiesAssigned: 3,
    maxCapacity: 10,
    workload: 30,
    performance: 92,
    lastActive: '2024-01-24',
    joinDate: '2023-06-15',
    specialization: ['IT & Software', 'E-commerce'],
  },
  {
    id: 2,
    name: 'Priya Mehta',
    email: 'priya.mehta@admin.com',
    phone: '+91 98765 43211',
    status: 'active',
    companiesAssigned: 5,
    maxCapacity: 10,
    workload: 50,
    performance: 95,
    lastActive: '2024-01-24',
    joinDate: '2023-05-20',
    specialization: ['Finance', 'Banking'],
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@admin.com',
    phone: '+91 98765 43212',
    status: 'active',
    companiesAssigned: 8,
    maxCapacity: 10,
    workload: 80,
    performance: 88,
    lastActive: '2024-01-23',
    joinDate: '2023-04-10',
    specialization: ['Manufacturing', 'Engineering'],
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@admin.com',
    phone: '+91 98765 43213',
    status: 'active',
    companiesAssigned: 2,
    maxCapacity: 10,
    workload: 20,
    performance: 90,
    lastActive: '2024-01-24',
    joinDate: '2023-07-01',
    specialization: ['Healthcare', 'Education'],
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram.singh@admin.com',
    phone: '+91 98765 43214',
    status: 'inactive',
    companiesAssigned: 0,
    maxCapacity: 10,
    workload: 0,
    performance: 85,
    lastActive: '2024-01-20',
    joinDate: '2023-08-15',
    specialization: ['Retail', 'Hospitality'],
  },
];

// ============================================================
// MOCK DATA - COMPANIES WITH ASSIGNMENTS
// ============================================================

const mockCompaniesWithAssignments = [
  {
    id: 1,
    name: 'Tech Innovations Pvt Ltd',
    industry: 'IT & Software',
    location: { city: 'Bangalore', state: 'Karnataka' },
    assignedAdmin: {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul.sharma@admin.com',
    },
    assignedDate: '2023-12-15',
    status: 'assigned',
    activeJobs: 12,
    totalApplications: 1250,
  },
  {
    id: 2,
    name: 'Global Finance Solutions',
    industry: 'Finance & Banking',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    assignedAdmin: {
      id: 2,
      name: 'Priya Mehta',
      email: 'priya.mehta@admin.com',
    },
    assignedDate: '2023-11-20',
    status: 'assigned',
    activeJobs: 23,
    totalApplications: 2890,
  },
  {
    id: 4,
    name: 'Manufacturing Excellence Ltd',
    industry: 'Manufacturing',
    location: { city: 'Pune', state: 'Maharashtra' },
    assignedAdmin: {
      id: 3,
      name: 'Amit Patel',
      email: 'amit.patel@admin.com',
    },
    assignedDate: '2024-01-05',
    status: 'assigned',
    activeJobs: 15,
    totalApplications: 890,
  },
  {
    id: 6,
    name: 'E-Shop India',
    industry: 'E-commerce',
    location: { city: 'Bangalore', state: 'Karnataka' },
    assignedAdmin: null,
    assignedDate: null,
    status: 'unassigned',
    activeJobs: 11,
    totalApplications: 654,
  },
  {
    id: 10,
    name: 'Hospitality Services Ltd',
    industry: 'Hospitality',
    location: { city: 'Goa', state: 'Goa' },
    assignedAdmin: null,
    assignedDate: null,
    status: 'unassigned',
    activeJobs: 18,
    totalApplications: 1680,
  },
  {
    id: 11,
    name: 'Retail Chain Stores',
    industry: 'Retail',
    location: { city: 'Chennai', state: 'Tamil Nadu' },
    assignedAdmin: {
      id: 3,
      name: 'Amit Patel',
      email: 'amit.patel@admin.com',
    },
    assignedDate: '2023-10-10',
    status: 'assigned',
    activeJobs: 34,
    totalApplications: 3450,
  },
];

// Calculate statistics
const calculateStats = (companies, admins) => {
  const totalCompanies = companies.length;
  const assigned = companies.filter(c => c.status === 'assigned').length;
  const unassigned = companies.filter(c => c.status === 'unassigned').length;
  const totalAdmins = admins.filter(a => a.status === 'active').length;
  const avgWorkload = Math.round(
    admins.filter(a => a.status === 'active').reduce((sum, a) => sum + a.workload, 0) / totalAdmins
  );

  return { totalCompanies, assigned, unassigned, totalAdmins, avgWorkload };
};

// ============================================================
// ASSIGNMENT DIALOG
// ============================================================

const AssignmentDialog = ({ open, onClose, company, admins, onAssign }) => {
  const [selectedAdmin, setSelectedAdmin] = useState('');
  const [notes, setNotes] = useState('');

  if (!company) return null;

  const availableAdmins = admins.filter(a => a.status === 'active');

  const handleAssign = () => {
    if (selectedAdmin) {
      onAssign(company.id, selectedAdmin, notes);
      onClose();
    }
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
            <Avatar sx={{ bgcolor: '#667eea', width: 56, height: 56 }}>
              <AssignIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                Assign Admin to Company
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {company.name}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Company Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <BusinessIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
                  <ListItemText
                    primary="Industry"
                    secondary={company.industry}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <LocationIcon sx={{ fontSize: 18, color: '#8b5cf6', mr: 1.5 }} />
                  <ListItemText
                    primary="Location"
                    secondary={`${company.location.city}, ${company.location.state}`}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <AssignmentIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                  <ListItemText
                    primary="Active Jobs"
                    secondary={company.activeJobs}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <PeopleIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                  <ListItemText
                    primary="Applications"
                    secondary={company.totalApplications}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </InfoCard>

        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Select Admin
          </Typography>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Choose Admin</InputLabel>
            <StyledSelect
              value={selectedAdmin}
              onChange={(e) => setSelectedAdmin(e.target.value)}
              label="Choose Admin"
            >
              <MenuItem value="" sx={{ color: '#fff' }}>
                <em>Select an admin...</em>
              </MenuItem>
              {availableAdmins.map((admin) => (
                <MenuItem key={admin.id} value={admin.id} sx={{ color: '#fff' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: '#667eea' }}>
                        <AdminIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {admin.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {admin.companiesAssigned}/{admin.maxCapacity} companies
                        </Typography>
                      </Box>
                    </Box>
                    <WorkloadBadge
                      label={`${admin.workload}%`}
                      workload={admin.companiesAssigned}
                      size="small"
                    />
                  </Box>
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>

          {selectedAdmin && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
              {(() => {
                const admin = availableAdmins.find(a => a.id === selectedAdmin);
                return (
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Current Workload
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                        <LinearProgress
                          variant="determinate"
                          value={admin.workload}
                          sx={{
                            flex: 1,
                            height: 6,
                            borderRadius: 3,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: admin.workload >= 80 ? '#ef4444' : admin.workload >= 50 ? '#fbbf24' : '#22c55e',
                              borderRadius: 3,
                            },
                          }}
                        />
                        <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                          {admin.workload}%
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Performance Score
                      </Typography>
                      <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                        {admin.performance}%
                      </Typography>
                    </Grid>
                  </Grid>
                );
              })()}
            </Box>
          )}
        </InfoCard>

        {selectedAdmin && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
              Assignment Notes (Optional)
            </Typography>
            <SearchField
              fullWidth
              multiline
              rows={3}
              placeholder="Add any notes about this assignment..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          startIcon={<AssignIcon />}
          onClick={handleAssign}
          disabled={!selectedAdmin}
          sx={{
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
            '&:disabled': { background: 'rgba(255,255,255,0.1)' },
          }}
        >
          Assign Admin
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const AssignAdmins = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [assignmentDialogOpen, setAssignmentDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    status: 'all',
    admin: 'all',
  });

  const stats = calculateStats(mockCompaniesWithAssignments, mockAdmins);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockCompaniesWithAssignments.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.status === 'assigned' && company.status !== 'assigned') return false;
      if (filters.status === 'unassigned' && company.status !== 'unassigned') return false;
      
      if (filters.admin !== 'all' && company.assignedAdmin?.id !== parseInt(filters.admin)) return false;

      return true;
    });
  }, [searchQuery, filters]);

  // Pagination
  const paginatedCompanies = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredCompanies.slice(start, start + rowsPerPage);
  }, [filteredCompanies, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedCompanies.map(c => c.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleAssignClick = (company) => {
    setSelectedCompany(company);
    setAssignmentDialogOpen(true);
  };

  const handleAssign = (companyId, adminId, notes) => {
    console.log('Assigning admin:', { companyId, adminId, notes });
    setSnackbar({
      open: true,
      message: '✅ Admin assigned successfully',
      severity: 'success'
    });
  };

  const handleUnassign = (companyId) => {
    console.log('Unassigning admin from company:', companyId);
    setSnackbar({
      open: true,
      message: '🔄 Admin unassigned',
      severity: 'info'
    });
  };

  const handleBulkAssign = () => {
    console.log('Bulk assigning companies:', selected);
    setSnackbar({
      open: true,
      message: `✅ ${selected.length} companies assigned`,
      severity: 'success'
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredCompanies.length} assignments to ${format}`);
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
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Companies
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.totalCompanies}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <BusinessIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Assigned
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.assigned}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <ActiveIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Unassigned
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.unassigned}
                </Typography>
              </Box>
              <Badge badgeContent={stats.unassigned} color="error">
                <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                  <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
                </Avatar>
              </Badge>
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
                  Active Admins
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.totalAdmins}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <AdminIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER ADMIN STATS SECTION
  // ============================================================
  const renderAdminStats = () => (
    <DataCard sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
          Admin Workload Overview
        </Typography>
        <Grid container spacing={2}>
          {mockAdmins.filter(a => a.status === 'active').map((admin) => (
            <Grid item xs={12} md={6} lg={4} key={admin.id}>
              <InfoCard>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#667eea', width: 48, height: 48 }}>
                    <AdminIcon sx={{ fontSize: 24 }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {admin.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {admin.companiesAssigned}/{admin.maxCapacity} companies
                    </Typography>
                  </Box>
                  <WorkloadBadge
                    label={`${admin.workload}%`}
                    workload={admin.companiesAssigned}
                    size="small"
                  />
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={admin.workload}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: admin.workload >= 80 ? '#ef4444' : admin.workload >= 50 ? '#fbbf24' : '#22c55e',
                      borderRadius: 3,
                    },
                  }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Performance: {admin.performance}%
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {admin.specialization.join(', ')}
                  </Typography>
                </Box>
              </InfoCard>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </DataCard>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <SearchField
          placeholder="Search by company name, industry, location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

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

      {/* Filters */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Assignment Status</InputLabel>
            <StyledSelect
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              label="Assignment Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="assigned" sx={{ color: '#fff' }}>Assigned</MenuItem>
              <MenuItem value="unassigned" sx={{ color: '#fff' }}>Unassigned</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Filter by Admin</InputLabel>
            <StyledSelect
              value={filters.admin}
              onChange={(e) => setFilters({ ...filters, admin: e.target.value })}
              label="Filter by Admin"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Admins</MenuItem>
              {mockAdmins.filter(a => a.status === 'active').map((admin) => (
                <MenuItem key={admin.id} value={admin.id} sx={{ color: '#fff' }}>
                  {admin.name} ({admin.companiesAssigned} companies)
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>

      {selected.length > 0 && (
        <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2, border: '1px solid rgba(102, 126, 234, 0.3)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography sx={{ color: '#fff' }}>
              {selected.length} companies selected
            </Typography>
            <Button
              size="small"
              startIcon={<AssignIcon />}
              onClick={handleBulkAssign}
              sx={{
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                color: '#fff',
                '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
              }}
            >
              Bulk Assign
            </Button>
          </Box>
        </Box>
      )}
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
                  checked={selected.length === paginatedCompanies.length && paginatedCompanies.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedCompanies.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Assigned Admin</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Assigned Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Active Jobs</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCompanies.map((company) => (
              <TableRow key={company.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(company.id)}
                    onChange={() => handleSelectOne(company.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: '#667eea' }}>
                      <BusinessIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {company.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {company.industry}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  {company.assignedAdmin ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ bgcolor: '#8b5cf6', width: 32, height: 32 }}>
                        <AdminIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                          {company.assignedAdmin.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {company.assignedAdmin.email}
                        </Typography>
                      </Box>
                    </Box>
                  ) : (
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
                      Not assigned
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  {company.assignedDate ? (
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {new Date(company.assignedDate).toLocaleDateString()}
                    </Typography>
                  ) : (
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                      -
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#22c55e', fontWeight: 600 }}>
                    {company.activeJobs}
                  </Typography>
                </TableCell>
                <TableCell>
                  <StatusChip
                    label={company.status === 'assigned' ? 'Assigned' : 'Unassigned'}
                    status={company.status}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {company.status === 'assigned' ? (
                      <>
                        <Tooltip title="Reassign">
                          <ActionButton size="small" onClick={() => handleAssignClick(company)}>
                            <ReassignIcon fontSize="small" />
                          </ActionButton>
                        </Tooltip>
                        <Tooltip title="Unassign">
                          <ActionButton size="small" onClick={() => handleUnassign(company.id)}>
                            <UnassignIcon fontSize="small" />
                          </ActionButton>
                        </Tooltip>
                      </>
                    ) : (
                      <Tooltip title="Assign Admin">
                        <ActionButton size="small" onClick={() => handleAssignClick(company)}>
                          <AssignIcon fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredCompanies.length}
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
        {paginatedCompanies.map((company) => (
          <Grid item xs={12} sm={6} md={4} key={company.id}>
            <GridCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Checkbox
                  checked={selected.includes(company.id)}
                  onChange={() => handleSelectOne(company.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <StatusChip
                  label={company.status === 'assigned' ? 'Assigned' : 'Unassigned'}
                  status={company.status}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5 }}>
                  <BusinessIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
                  {company.industry}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              {company.assignedAdmin ? (
                <Box sx={{ mb: 2, p: 2, bgcolor: 'rgba(139, 92, 246, 0.1)', borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: '#8b5cf6', width: 40, height: 40 }}>
                      <AdminIcon />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                        {company.assignedAdmin.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Assigned: {new Date(company.assignedDate).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ) : (
                <Alert
                  severity="warning"
                  sx={{
                    mb: 2,
                    bgcolor: 'rgba(251, 191, 36, 0.1)',
                    color: '#fbbf24',
                    border: '1px solid #fbbf24',
                    '& .MuiAlert-icon': { color: '#fbbf24' },
                  }}
                >
                  No admin assigned
                </Alert>
              )}

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Active Jobs:
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#22c55e', fontWeight: 600 }}>
                    {company.activeJobs}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Applications:
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#667eea', fontWeight: 600 }}>
                    {company.totalApplications}
                  </Typography>
                </Box>
              </Box>

              {company.status === 'assigned' ? (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<ReassignIcon />}
                    onClick={() => handleAssignClick(company)}
                    sx={{
                      borderColor: '#667eea',
                      color: '#667eea',
                      '&:hover': { borderColor: '#5568d3', background: 'rgba(102, 126, 234, 0.1)' },
                    }}
                  >
                    Reassign
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<UnassignIcon />}
                    onClick={() => handleUnassign(company.id)}
                    sx={{
                      borderColor: '#ef4444',
                      color: '#ef4444',
                      '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
                    }}
                  >
                    Unassign
                  </Button>
                </Box>
              ) : (
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<AssignIcon />}
                  onClick={() => handleAssignClick(company)}
                  sx={{
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
                  }}
                >
                  Assign Admin
                </Button>
              )}
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredCompanies.length}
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
          Assign Admins
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage admin assignments and workload distribution
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Admin Workload Overview */}
      {renderAdminStats()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Assignment Dialog */}
      <AssignmentDialog
        open={assignmentDialogOpen}
        onClose={() => setAssignmentDialogOpen(false)}
        company={selectedCompany}
        admins={mockAdmins}
        onAssign={handleAssign}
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

export default AssignAdmins;