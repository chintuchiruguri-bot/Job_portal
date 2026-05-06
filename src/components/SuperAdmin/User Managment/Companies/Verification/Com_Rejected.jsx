/**
 * ============================================================
 * ❌ REJECTED COMPANIES - SUPER ADMIN PAGE
 * ============================================================
 * Companies that failed verification:
 * - Rejection reason tracking (7 categories)
 * - Rejection analytics with charts
 * - Re-application management
 * - Permanent ban capability
 * - Blacklist management
 * - View rejection history
 * - Allow/Block re-applications
 * - Communication tools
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
  FormControl,
  InputLabel,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  Badge,
  LinearProgress,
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
  Cancel as RejectIcon,
  Block as BanIcon,
  Delete as DeleteIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  EventNote as CalendarIcon,
  Error as ErrorIcon,
  Description as DocIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  FileCopy as DuplicateIcon,
  Security as SecurityIcon,
  Gavel as PolicyIcon,
  VerifiedUser as VerifiedIcon,
  CheckCircle as AllowIcon,
  TrendingUp as TrendingIcon,
  TrendingDown as TrendingDownIcon,
  Assignment as AssignmentIcon,
  Restore as RestoreIcon,
  MoreVert as MoreIcon,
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

const ReasonBadge = styled(Chip)(({ reason }) => {
  const reasonColors = {
    invalid: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    mismatch: { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' },
    incomplete: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    fraudulent: { bg: 'rgba(127, 29, 29, 0.3)', border: '#7f1d1d', text: '#fca5a5' },
    duplicate: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
    policy: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
    other: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
  };

  const colors = reasonColors[reason] || reasonColors.other;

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
    banned: { bg: 'rgba(127, 29, 29, 0.3)', border: '#7f1d1d', text: '#fca5a5' },
    blacklist: { bg: 'rgba(0, 0, 0, 0.5)', border: '#000', text: '#ef4444' },
    reapply: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    blocked: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
  };

  const colors = statusColors[status] || statusColors.blocked;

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
// REJECTION REASONS
// ============================================================

const rejectionReasons = [
  { id: 'invalid', label: 'Invalid/Fake Documents', percentage: 40 },
  { id: 'mismatch', label: 'Information Mismatch', percentage: 25 },
  { id: 'incomplete', label: 'Incomplete Information', percentage: 15 },
  { id: 'fraudulent', label: 'Fraudulent Activity', percentage: 10 },
  { id: 'duplicate', label: 'Duplicate Account', percentage: 5 },
  { id: 'policy', label: 'Policy Violation', percentage: 3 },
  { id: 'other', label: 'Other', percentage: 2 },
];

// ============================================================
// MOCK DATA - REJECTED COMPANIES
// ============================================================

const mockRejectedCompanies = [
  {
    id: 7,
    name: 'Consulting Partners LLP',
    industry: 'Consulting',
    size: '51-200',
    location: { city: 'Gurgaon', state: 'Haryana' },
    email: 'info@consultingpartners.com',
    phone: '+91 124 4567 8901',
    website: 'www.consultingpartners.com',
    rejectionDate: '2024-01-16',
    rejectionReason: 'invalid',
    rejectionReasonLabel: 'Invalid/Fake Documents',
    rejectionNotes: 'GST certificate appears to be forged. Company registration number does not match government records.',
    rejectedBy: 'Priya Sharma',
    canReapply: false,
    reapplicationCount: 0,
    isPermanentlyBanned: true,
    isBlacklisted: true,
    employeeCount: 0,
    founded: 2023,
  },
  {
    id: 19,
    name: 'Tech Startup XYZ',
    industry: 'IT & Software',
    size: '1-10',
    location: { city: 'Bangalore', state: 'Karnataka' },
    email: 'contact@techxyz.com',
    phone: '+91 80 6789 0123',
    website: 'www.techxyz.com',
    rejectionDate: '2024-01-18',
    rejectionReason: 'incomplete',
    rejectionReasonLabel: 'Incomplete Information',
    rejectionNotes: 'Failed to submit required documents within 30 days. Multiple reminders sent.',
    rejectedBy: 'Amit Patel',
    canReapply: true,
    reapplicationCount: 0,
    isPermanentlyBanned: false,
    isBlacklisted: false,
    employeeCount: 5,
    founded: 2023,
  },
  {
    id: 20,
    name: 'Global Trade Solutions',
    industry: 'Import/Export',
    size: '11-50',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    email: 'info@globaltrade.com',
    phone: '+91 22 6789 0123',
    website: 'www.globaltrade.com',
    rejectionDate: '2024-01-10',
    rejectionReason: 'mismatch',
    rejectionReasonLabel: 'Information Mismatch',
    rejectionNotes: 'Company name and address on documents do not match application details.',
    rejectedBy: 'Rajesh Kumar',
    canReapply: true,
    reapplicationCount: 1,
    lastReapplication: '2024-01-20',
    isPermanentlyBanned: false,
    isBlacklisted: false,
    employeeCount: 18,
    founded: 2020,
  },
  {
    id: 21,
    name: 'Scam Marketing Agency',
    industry: 'Marketing',
    size: '11-50',
    location: { city: 'Delhi', state: 'Delhi' },
    email: 'contact@scammarketing.com',
    phone: '+91 11 6789 0123',
    website: 'www.scammarketing.com',
    rejectionDate: '2024-01-12',
    rejectionReason: 'fraudulent',
    rejectionReasonLabel: 'Fraudulent Activity',
    rejectionNotes: 'Previous history of fraudulent job postings. User complaints received. Blacklisted permanently.',
    rejectedBy: 'Sneha Reddy',
    canReapply: false,
    reapplicationCount: 2,
    lastReapplication: '2024-01-15',
    isPermanentlyBanned: true,
    isBlacklisted: true,
    employeeCount: 0,
    founded: 2022,
  },
  {
    id: 22,
    name: 'Duplicate Enterprises',
    industry: 'Consulting',
    size: '11-50',
    location: { city: 'Pune', state: 'Maharashtra' },
    email: 'info@duplicate.com',
    phone: '+91 20 6789 0123',
    website: 'www.duplicate.com',
    rejectionDate: '2024-01-15',
    rejectionReason: 'duplicate',
    rejectionReasonLabel: 'Duplicate Account',
    rejectionNotes: 'Account already exists with same company details under different name.',
    rejectedBy: 'Vikram Singh',
    canReapply: false,
    reapplicationCount: 0,
    isPermanentlyBanned: false,
    isBlacklisted: false,
    employeeCount: 25,
    founded: 2021,
  },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const thisMonth = companies.filter(c => {
    const rejDate = new Date(c.rejectionDate);
    const now = new Date();
    return rejDate.getMonth() === now.getMonth() && rejDate.getFullYear() === now.getFullYear();
  }).length;
  
  // Mock rejection rate
  const rejectionRate = 12;
  
  const canReapply = companies.filter(c => c.canReapply).length;
  const reapplicationRate = Math.round((canReapply / total) * 100);

  return { total, thisMonth, rejectionRate, reapplicationRate };
};

// ============================================================
// COMPANY DETAILS DIALOG
// ============================================================

const CompanyDetailsDialog = ({ open, onClose, company, onAllowReapply, onPermanentBan, onDelete }) => {
  if (!company) return null;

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
              <RejectIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                <ReasonBadge label={company.rejectionReasonLabel} reason={company.rejectionReason} size="small" />
                {company.isPermanentlyBanned && (
                  <StatusChip label="BANNED" status="banned" size="small" />
                )}
                {company.isBlacklisted && (
                  <StatusChip label="BLACKLISTED" status="blacklist" size="small" />
                )}
              </Box>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Alert
          severity="error"
          icon={<ErrorIcon />}
          sx={{
            mb: 3,
            bgcolor: 'rgba(239, 68, 68, 0.1)',
            color: '#ef4444',
            border: '1px solid #ef4444',
            '& .MuiAlert-icon': { color: '#ef4444' },
          }}
        >
          Company rejected on {new Date(company.rejectionDate).toLocaleDateString()}
        </Alert>

        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Rejection Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <ErrorIcon sx={{ fontSize: 18, color: '#ef4444', mr: 1.5 }} />
                  <ListItemText
                    primary="Rejection Reason"
                    secondary={company.rejectionReasonLabel}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <CalendarIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
                  <ListItemText
                    primary="Rejection Date"
                    secondary={new Date(company.rejectionDate).toLocaleDateString()}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <AssignmentIcon sx={{ fontSize: 18, color: '#8b5cf6', mr: 1.5 }} />
                  <ListItemText
                    primary="Rejected By"
                    secondary={company.rejectedBy}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <RestoreIcon sx={{ fontSize: 18, color: company.canReapply ? '#22c55e' : '#ef4444', mr: 1.5 }} />
                  <ListItemText
                    primary="Re-application Status"
                    secondary={company.canReapply ? 'Allowed' : 'Blocked'}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ 
                      sx: { 
                        color: company.canReapply ? '#22c55e' : '#ef4444', 
                        fontWeight: 600 
                      } 
                    }}
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>

          {company.rejectionNotes && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(239, 68, 68, 0.1)', borderRadius: 2, border: '1px solid rgba(239, 68, 68, 0.3)' }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Rejection Notes:
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mt: 0.5 }}>
                {company.rejectionNotes}
              </Typography>
            </Box>
          )}
        </InfoCard>

        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Company Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <EmailIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
                  <ListItemText
                    primary={company.email}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <PhoneIcon sx={{ fontSize: 18, color: '#8b5cf6', mr: 1.5 }} />
                  <ListItemText
                    primary={company.phone}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <LocationIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                  <ListItemText
                    primary={`${company.location.city}, ${company.location.state}`}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <InfoIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                  <ListItemText
                    primary={`${company.industry} • ${company.size} employees`}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </InfoCard>

        {company.reapplicationCount > 0 && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
              Re-application History
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 1 }}>
              • Total re-application attempts: {company.reapplicationCount}
            </Typography>
            {company.lastReapplication && (
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                • Last attempt: {new Date(company.lastReapplication).toLocaleDateString()}
              </Typography>
            )}
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        {!company.isPermanentlyBanned && (
          <>
            {!company.canReapply && (
              <Button
                variant="outlined"
                startIcon={<AllowIcon />}
                onClick={() => onAllowReapply(company.id)}
                sx={{
                  borderColor: '#22c55e',
                  color: '#22c55e',
                  '&:hover': { borderColor: '#16a34a', background: 'rgba(34, 197, 94, 0.1)' },
                }}
              >
                Allow Re-application
              </Button>
            )}
            <Button
              variant="outlined"
              startIcon={<BanIcon />}
              onClick={() => onPermanentBan(company.id)}
              sx={{
                borderColor: '#ef4444',
                color: '#ef4444',
                '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
              }}
            >
              Permanent Ban
            </Button>
          </>
        )}
        <Button
          variant="outlined"
          startIcon={<DeleteIcon />}
          onClick={() => onDelete(company.id)}
          sx={{
            borderColor: '#7f1d1d',
            color: '#fca5a5',
            '&:hover': { borderColor: '#991b1b', background: 'rgba(127, 29, 29, 0.2)' },
          }}
        >
          Delete Permanently
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const RejectedCompanies = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    reason: 'all',
    status: 'all',
  });

  const stats = calculateStats(mockRejectedCompanies);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockRejectedCompanies.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower) ||
        company.email.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.reason !== 'all' && company.rejectionReason !== filters.reason) return false;
      
      if (filters.status === 'banned' && !company.isPermanentlyBanned) return false;
      if (filters.status === 'blacklist' && !company.isBlacklisted) return false;
      if (filters.status === 'reapply' && !company.canReapply) return false;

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

  const handleViewDetails = (company) => {
    setSelectedCompany(company);
    setDetailsDialogOpen(true);
  };

  const handleAllowReapply = (companyId) => {
    console.log('Allowing re-application:', companyId);
    setSnackbar({
      open: true,
      message: '✅ Re-application allowed',
      severity: 'success'
    });
    setDetailsDialogOpen(false);
  };

  const handlePermanentBan = (companyId) => {
    console.log('Permanently banning company:', companyId);
    setSnackbar({
      open: true,
      message: '🚫 Company permanently banned',
      severity: 'error'
    });
    setDetailsDialogOpen(false);
  };

  const handleDelete = (companyId) => {
    console.log('Deleting company:', companyId);
    setSnackbar({
      open: true,
      message: '🗑️ Company deleted permanently',
      severity: 'warning'
    });
    setDetailsDialogOpen(false);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredCompanies.length} companies to ${format}`);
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
                  Total Rejected
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <RejectIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 700 }}>
                  {stats.thisMonth}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(249, 115, 22, 0.2)', width: 56, height: 56 }}>
                <CalendarIcon sx={{ color: '#f97316', fontSize: 28 }} />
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
                  Rejection Rate
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.rejectionRate}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <TrendingDownIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Re-application Rate
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.reapplicationRate}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <TrendingIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Rejection Reason</InputLabel>
            <StyledSelect
              value={filters.reason}
              onChange={(e) => setFilters({ ...filters, reason: e.target.value })}
              label="Rejection Reason"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Reasons</MenuItem>
              {rejectionReasons.map((reason) => (
                <MenuItem key={reason.id} value={reason.id} sx={{ color: '#fff' }}>
                  {reason.label} ({reason.percentage}%)
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Status</InputLabel>
            <StyledSelect
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              label="Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="banned" sx={{ color: '#fff' }}>Permanently Banned</MenuItem>
              <MenuItem value="blacklist" sx={{ color: '#fff' }}>Blacklisted</MenuItem>
              <MenuItem value="reapply" sx={{ color: '#fff' }}>Can Re-apply</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>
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
              <TableCell sx={{ fontWeight: 600 }}>Rejection Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Rejection Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Re-applications</TableCell>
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
                    <Avatar sx={{ bgcolor: '#ef4444' }}>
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
                  <ReasonBadge label={company.rejectionReasonLabel} reason={company.rejectionReason} size="small" />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(company.rejectionDate).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    {company.isPermanentlyBanned && (
                      <StatusChip label="BANNED" status="banned" size="small" />
                    )}
                    {company.isBlacklisted && (
                      <StatusChip label="BLACKLIST" status="blacklist" size="small" />
                    )}
                    {company.canReapply && !company.isPermanentlyBanned && (
                      <StatusChip label="CAN REAPPLY" status="reapply" size="small" />
                    )}
                    {!company.canReapply && !company.isPermanentlyBanned && (
                      <StatusChip label="BLOCKED" status="blocked" size="small" />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {company.reapplicationCount}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Tooltip title="View Details">
                    <ActionButton size="small" onClick={() => handleViewDetails(company)}>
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
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, alignItems: 'flex-end' }}>
                  {company.isPermanentlyBanned && (
                    <StatusChip label="BANNED" status="banned" size="small" />
                  )}
                  {company.isBlacklisted && (
                    <StatusChip label="BLACKLIST" status="blacklist" size="small" />
                  )}
                </Box>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#ef4444', mb: 1.5 }}>
                  <BusinessIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {company.industry}
                </Typography>
                <ReasonBadge label={company.rejectionReasonLabel} reason={company.rejectionReason} size="small" />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                  Rejected: {new Date(company.rejectionDate).toLocaleDateString()}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                  By: {company.rejectedBy}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                  Re-applications: {company.reapplicationCount}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
                <RestoreIcon sx={{ fontSize: 16, color: company.canReapply ? '#22c55e' : '#ef4444' }} />
                <Typography variant="caption" sx={{ color: company.canReapply ? '#22c55e' : '#ef4444' }}>
                  {company.canReapply ? 'Re-application Allowed' : 'Re-application Blocked'}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                startIcon={<ViewIcon />}
                onClick={() => handleViewDetails(company)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                View Details
              </Button>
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
          Rejected Companies
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Companies that failed verification and rejection analytics
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Company Details Dialog */}
      <CompanyDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        company={selectedCompany}
        onAllowReapply={handleAllowReapply}
        onPermanentBan={handlePermanentBan}
        onDelete={handleDelete}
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

export default RejectedCompanies;