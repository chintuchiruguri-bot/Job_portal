/**
 * ============================================================
 * ⏸️ ON HOLD COMPANIES - SUPER ADMIN PAGE
 * ============================================================
 * Companies with pending issues requiring resolution:
 * - Hold reason tracking (9 categories)
 * - Duration monitoring (days on hold)
 * - Resolution workflow
 * - Auto-alerts for stale cases
 * - Move to Approved/Rejected
 * - Request information
 * - Schedule follow-up calls
 * - Add resolution notes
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
  TextareaAutosize,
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
  PauseCircle as HoldIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  EventNote as CalendarIcon,
  Schedule as TimeIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Description as DocIcon,
  ContactPhone as ContactIcon,
  Error as ErrorIcon,
  Payment as PaymentIcon,
  Gavel as LegalIcon,
  FileCopy as DuplicateIcon,
  Language as WebsiteIcon,
  AttachFile as AttachIcon,
  TrendingUp as TrendingIcon,
  Assignment as AssignmentIcon,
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
    docs: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    verification: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
    suspicious: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    payment: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    legal: { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' },
    duplicate: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
    website: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    contact: { bg: 'rgba(236, 72, 153, 0.2)', border: '#ec4899', text: '#ec4899' },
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

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const ReviewNotes = styled(TextareaAutosize)(({ theme }) => ({
  width: '100%',
  minHeight: 100,
  padding: theme.spacing(1.5),
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: 8,
  color: '#fff',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  resize: 'vertical',
  '&:focus': {
    outline: 'none',
    border: '1px solid #667eea',
  },
}));

// ============================================================
// HOLD REASONS
// ============================================================

const holdReasons = [
  { id: 'docs', label: 'Awaiting Documents', icon: DocIcon },
  { id: 'verification', label: 'Information Verification', icon: AssignmentIcon },
  { id: 'suspicious', label: 'Suspicious Activity', icon: WarningIcon },
  { id: 'payment', label: 'Payment Pending', icon: PaymentIcon },
  { id: 'legal', label: 'Legal Review', icon: LegalIcon },
  { id: 'duplicate', label: 'Duplicate Check', icon: DuplicateIcon },
  { id: 'website', label: 'Website Review', icon: WebsiteIcon },
  { id: 'contact', label: 'Contact Verification Failed', icon: ContactIcon },
  { id: 'other', label: 'Other', icon: InfoIcon },
];

// ============================================================
// MOCK DATA - ON HOLD COMPANIES
// ============================================================

const mockOnHoldCompanies = [
  {
    id: 5,
    name: 'EduTech Academy',
    industry: 'Education',
    size: '11-50',
    location: { city: 'Hyderabad', state: 'Telangana' },
    email: 'info@edutech.com',
    phone: '+91 40 2345 6789',
    website: 'www.edutech.com',
    holdDate: '2024-01-10',
    daysOnHold: 14,
    holdReason: 'docs',
    holdReasonLabel: 'Awaiting Documents',
    holdNotes: 'Missing updated GST certificate. Email sent on Jan 15.',
    lastAction: '2024-01-15',
    nextFollowUp: '2024-01-25',
    putOnHoldBy: 'Priya Sharma',
    employeeCount: 35,
    founded: 2021,
  },
  {
    id: 12,
    name: 'Telecom Solutions Provider',
    industry: 'Telecommunications',
    size: '201-1000',
    location: { city: 'Noida', state: 'Uttar Pradesh' },
    email: 'careers@telecomsolutions.com',
    phone: '+91 120 4567 8901',
    website: 'www.telecomsolutions.com',
    holdDate: '2024-01-18',
    daysOnHold: 6,
    holdReason: 'verification',
    holdReasonLabel: 'Information Verification',
    holdNotes: 'Company size mismatch. Verifying with external sources.',
    lastAction: '2024-01-20',
    nextFollowUp: '2024-01-27',
    putOnHoldBy: 'Amit Patel',
    employeeCount: 420,
    founded: 2016,
  },
  {
    id: 17,
    name: 'QuickFood Delivery',
    industry: 'Food & Beverage',
    size: '51-200',
    location: { city: 'Delhi', state: 'Delhi' },
    email: 'contact@quickfood.com',
    phone: '+91 11 4567 8901',
    website: 'www.quickfood.com',
    holdDate: '2023-12-20',
    daysOnHold: 35,
    holdReason: 'suspicious',
    holdReasonLabel: 'Suspicious Activity',
    holdNotes: 'Multiple accounts detected from same location. Under investigation.',
    lastAction: '2024-01-05',
    nextFollowUp: '2024-01-30',
    putOnHoldBy: 'Rajesh Kumar',
    employeeCount: 85,
    founded: 2022,
  },
  {
    id: 18,
    name: 'Fashion Retail Chain',
    industry: 'Retail',
    size: '11-50',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    email: 'hr@fashionretail.com',
    phone: '+91 22 5678 9012',
    website: 'www.fashionretail.com',
    holdDate: '2024-01-20',
    daysOnHold: 4,
    holdReason: 'payment',
    holdReasonLabel: 'Payment Pending',
    holdNotes: 'Premium subscription payment failed. Awaiting payment confirmation.',
    lastAction: '2024-01-22',
    nextFollowUp: '2024-01-26',
    putOnHoldBy: 'Sneha Reddy',
    employeeCount: 28,
    founded: 2020,
  },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const thisWeek = companies.filter(c => c.daysOnHold <= 7).length;
  const over7Days = companies.filter(c => c.daysOnHold > 7).length;
  
  // Mock resolution rate (in real app, would track resolved cases)
  const resolutionRate = 78;

  return { total, thisWeek, over7Days, resolutionRate };
};

// ============================================================
// RESOLUTION DIALOG
// ============================================================

const ResolutionDialog = ({ open, onClose, company, onApprove, onReject, onRequestInfo }) => {
  const [notes, setNotes] = useState('');
  const [actionType, setActionType] = useState('');

  if (!company) return null;

  const handleAction = () => {
    if (actionType === 'approve') {
      onApprove(company.id, notes);
    } else if (actionType === 'reject') {
      onReject(company.id, notes);
    } else if (actionType === 'info') {
      onRequestInfo(company.id, notes);
    }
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
            <Avatar sx={{ bgcolor: '#f97316', width: 56, height: 56 }}>
              <HoldIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                Resolve Hold Status
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Alert
          severity="warning"
          icon={<WarningIcon />}
          sx={{
            mb: 3,
            bgcolor: 'rgba(249, 115, 22, 0.1)',
            color: '#f97316',
            border: '1px solid #f97316',
            '& .MuiAlert-icon': { color: '#f97316' },
          }}
        >
          Company on hold for <strong>{company.daysOnHold} days</strong>
        </Alert>

        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Hold Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <InfoIcon sx={{ fontSize: 18, color: '#f97316', mr: 1.5 }} />
                  <ListItemText
                    primary="Hold Reason"
                    secondary={company.holdReasonLabel}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <CalendarIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
                  <ListItemText
                    primary="Hold Date"
                    secondary={new Date(company.holdDate).toLocaleDateString()}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <TimeIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                  <ListItemText
                    primary="Last Action"
                    secondary={new Date(company.lastAction).toLocaleDateString()}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ContactIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                  <ListItemText
                    primary="Put on Hold By"
                    secondary={company.putOnHoldBy}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>

          {company.holdNotes && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Hold Notes:
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mt: 0.5 }}>
                {company.holdNotes}
              </Typography>
            </Box>
          )}
        </InfoCard>

        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Company Details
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
                  <WebsiteIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                  <ListItemText
                    primary={company.website}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </InfoCard>

        {actionType && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
              {actionType === 'approve' && 'Approval Notes (Optional)'}
              {actionType === 'reject' && 'Rejection Reason *'}
              {actionType === 'info' && 'Information Request *'}
            </Typography>
            <ReviewNotes
              placeholder={
                actionType === 'approve'
                  ? 'Optional: Add resolution notes...'
                  : actionType === 'reject'
                  ? 'Required: Provide rejection reason...'
                  : 'Required: Specify what information is needed...'
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        {!actionType && (
          <>
            <Button
              variant="outlined"
              startIcon={<EmailIcon />}
              onClick={() => setActionType('info')}
              sx={{
                borderColor: '#667eea',
                color: '#667eea',
                '&:hover': { borderColor: '#5568d3', background: 'rgba(102, 126, 234, 0.1)' },
              }}
            >
              Request Info
            </Button>
            <Button
              variant="outlined"
              startIcon={<RejectIcon />}
              onClick={() => setActionType('reject')}
              sx={{
                borderColor: '#ef4444',
                color: '#ef4444',
                '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
              }}
            >
              Reject
            </Button>
            <Button
              variant="contained"
              startIcon={<ApproveIcon />}
              onClick={() => setActionType('approve')}
              sx={{
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
              }}
            >
              Move to Approved
            </Button>
          </>
        )}
        {actionType && (
          <>
            <Button onClick={() => setActionType('')} sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleAction}
              disabled={actionType !== 'approve' && !notes}
              sx={{
                background:
                  actionType === 'approve'
                    ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                    : actionType === 'reject'
                    ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background:
                    actionType === 'approve'
                      ? 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)'
                      : actionType === 'reject'
                      ? 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
                      : 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
                },
              }}
            >
              Confirm {actionType === 'approve' ? 'Approval' : actionType === 'reject' ? 'Rejection' : 'Request'}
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

const OnHoldCompanies = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [resolutionDialogOpen, setResolutionDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    reason: 'all',
    duration: 'all',
  });

  const stats = calculateStats(mockOnHoldCompanies);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockOnHoldCompanies.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower) ||
        company.email.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.reason !== 'all' && company.holdReason !== filters.reason) return false;
      
      if (filters.duration === 'recent' && company.daysOnHold > 7) return false;
      if (filters.duration === 'old' && company.daysOnHold <= 7) return false;
      if (filters.duration === 'stale' && company.daysOnHold <= 15) return false;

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

  const handleResolve = (company) => {
    setSelectedCompany(company);
    setResolutionDialogOpen(true);
  };

  const handleApprove = (companyId, notes) => {
    console.log('Moving to approved:', companyId, notes);
    setSnackbar({
      open: true,
      message: '✅ Company moved to approved',
      severity: 'success'
    });
  };

  const handleReject = (companyId, notes) => {
    console.log('Rejecting company:', companyId, notes);
    setSnackbar({
      open: true,
      message: '❌ Company rejected',
      severity: 'error'
    });
  };

  const handleRequestInfo = (companyId, notes) => {
    console.log('Requesting information:', companyId, notes);
    setSnackbar({
      open: true,
      message: '📧 Information request sent',
      severity: 'info'
    });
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
                  Total On Hold
                </Typography>
                <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Badge badgeContent={stats.total} color="warning">
                <Avatar sx={{ bgcolor: 'rgba(249, 115, 22, 0.2)', width: 56, height: 56 }}>
                  <HoldIcon sx={{ color: '#f97316', fontSize: 28 }} />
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
                  This Week
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.thisWeek}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <CalendarIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Over 7 Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.over7Days}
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
                  Resolution Rate
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.resolutionRate}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <TrendingIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Hold Reason</InputLabel>
            <StyledSelect
              value={filters.reason}
              onChange={(e) => setFilters({ ...filters, reason: e.target.value })}
              label="Hold Reason"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Reasons</MenuItem>
              {holdReasons.map((reason) => (
                <MenuItem key={reason.id} value={reason.id} sx={{ color: '#fff' }}>
                  {reason.label}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Duration</InputLabel>
            <StyledSelect
              value={filters.duration}
              onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
              label="Duration"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Durations</MenuItem>
              <MenuItem value="recent" sx={{ color: '#fff' }}>Recent (≤7 days)</MenuItem>
              <MenuItem value="old" sx={{ color: '#fff' }}>Old (7 days)</MenuItem>
              <MenuItem value="stale" sx={{ color: '#fff' }}>Stale (15 days)</MenuItem>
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
              <TableCell sx={{ fontWeight: 600 }}>Hold Reason</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Hold Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days On Hold</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Next Follow-up</TableCell>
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
                    <Avatar sx={{ bgcolor: '#f97316' }}>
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
                  <ReasonBadge label={company.holdReasonLabel} reason={company.holdReason} size="small" />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(company.holdDate).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={`${company.daysOnHold} days`}
                    size="small"
                    sx={{
                      bgcolor: company.daysOnHold > 15
                        ? 'rgba(239, 68, 68, 0.2)'
                        : company.daysOnHold > 7
                        ? 'rgba(249, 115, 22, 0.2)'
                        : 'rgba(34, 197, 94, 0.2)',
                      color: company.daysOnHold > 15
                        ? '#ef4444'
                        : company.daysOnHold > 7
                        ? '#f97316'
                        : '#22c55e',
                      border: `1px solid ${company.daysOnHold > 15 ? '#ef4444' : company.daysOnHold > 7 ? '#f97316' : '#22c55e'}`,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(company.nextFollowUp).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Tooltip title="Resolve">
                    <ActionButton size="small" onClick={() => handleResolve(company)}>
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
                <Chip
                  label={`${company.daysOnHold} days`}
                  size="small"
                  sx={{
                    bgcolor: company.daysOnHold > 15
                      ? 'rgba(239, 68, 68, 0.2)'
                      : company.daysOnHold > 7
                      ? 'rgba(249, 115, 22, 0.2)'
                      : 'rgba(34, 197, 94, 0.2)',
                    color: company.daysOnHold > 15
                      ? '#ef4444'
                      : company.daysOnHold > 7
                      ? '#f97316'
                      : '#22c55e',
                    border: `1px solid ${company.daysOnHold > 15 ? '#ef4444' : company.daysOnHold > 7 ? '#f97316' : '#22c55e'}`,
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#f97316', mb: 1.5 }}>
                  <BusinessIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {company.industry}
                </Typography>
                <ReasonBadge label={company.holdReasonLabel} reason={company.holdReason} size="small" />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                  Hold Date: {new Date(company.holdDate).toLocaleDateString()}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', mb: 0.5 }}>
                  Follow-up: {new Date(company.nextFollowUp).toLocaleDateString()}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                  By: {company.putOnHoldBy}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                startIcon={<ViewIcon />}
                onClick={() => handleResolve(company)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                Resolve Hold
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
          On Hold Companies
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Companies with pending issues requiring resolution
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Resolution Dialog */}
      <ResolutionDialog
        open={resolutionDialogOpen}
        onClose={() => setResolutionDialogOpen(false)}
        company={selectedCompany}
        onApprove={handleApprove}
        onReject={handleReject}
        onRequestInfo={handleRequestInfo}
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

export default OnHoldCompanies;