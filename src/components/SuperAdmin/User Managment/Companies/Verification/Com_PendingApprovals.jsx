/**
 * ============================================================
 * ⏳ PENDING APPROVALS - SUPER ADMIN PAGE
 * ============================================================
 * Companies waiting for final approval:
 * - Verification checklist (7 items)
 * - Document completion tracking
 * - Priority indicators (>30 days)
 * - Approve/Reject/Hold workflow
 * - Request additional documents
 * - Email company functionality
 * - Bulk operations
 * - Timeline tracking
 * - Days waiting calculation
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
  LinearProgress,
  Stepper,
  Step,
  StepLabel,
  TextareaAutosize,
  Badge,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Business as BusinessIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Pause as HoldIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Description as DocIcon,
  EventNote as CalendarIcon,
  HourglassEmpty as WaitingIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  CheckBox as CheckIcon,
  IndeterminateCheckBox as IncompleteIcon,
  Visibility as ViewIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Schedule as TimeIcon,
  Assignment as AssignmentIcon,
  Language as WebsiteIcon,
  People as PeopleIcon,
  TrendingUp as TrendingIcon,
  AttachFile as AttachIcon,
  Send as SendIcon,
  Error as ErrorIcon,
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

const CompletionBadge = styled(Chip)(({ completion }) => {
  let colors;
  if (completion === 100) {
    colors = { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' };
  } else if (completion >= 75) {
    colors = { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' };
  } else if (completion >= 50) {
    colors = { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' };
  } else {
    colors = { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' };
  }

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const PriorityChip = styled(Chip)(({ priority }) => {
  const priorityColors = {
    high: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    medium: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    normal: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
  };

  const colors = priorityColors[priority] || priorityColors.normal;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.7rem',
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
// VERIFICATION CHECKLIST ITEMS
// ============================================================

const verificationChecklist = [
  { id: 'docs_uploaded', label: 'All Documents Uploaded (7/7)', icon: AttachIcon },
  { id: 'docs_verified', label: 'Documents Verified', icon: CheckIcon },
  { id: 'gst_validated', label: 'GST Number Validated', icon: AssignmentIcon },
  { id: 'pan_validated', label: 'PAN Number Validated', icon: AssignmentIcon },
  { id: 'website_verified', label: 'Website Verified', icon: WebsiteIcon },
  { id: 'contact_verified', label: 'Contact Verified', icon: PhoneIcon },
  { id: 'address_verified', label: 'Address Verified', icon: LocationIcon },
];

// ============================================================
// MOCK DATA - PENDING COMPANIES
// ============================================================

const mockPendingCompanies = [
  {
    id: 3,
    name: 'HealthCare Plus',
    industry: 'Healthcare',
    size: '51-200',
    location: { city: 'Delhi', state: 'Delhi' },
    email: 'hr@healthcareplus.com',
    phone: '+91 11 3456 7890',
    website: 'www.healthcareplus.com',
    submissionDate: '2024-01-20',
    daysWaiting: 4,
    completionPercentage: 85,
    checklist: {
      docs_uploaded: true,
      docs_verified: true,
      gst_validated: true,
      pan_validated: true,
      website_verified: false,
      contact_verified: true,
      address_verified: true,
    },
    documentsCount: { total: 7, verified: 6 },
    priority: 'normal',
    employeeCount: 120,
    founded: 2020,
  },
  {
    id: 9,
    name: 'Media Productions House',
    industry: 'Media & Entertainment',
    size: '11-50',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    email: 'contact@mediahouse.com',
    phone: '+91 22 4567 8901',
    website: 'www.mediahouse.com',
    submissionDate: '2024-01-18',
    daysWaiting: 6,
    completionPercentage: 90,
    checklist: {
      docs_uploaded: true,
      docs_verified: true,
      gst_validated: true,
      pan_validated: true,
      website_verified: true,
      contact_verified: false,
      address_verified: true,
    },
    documentsCount: { total: 7, verified: 6 },
    priority: 'normal',
    employeeCount: 42,
    founded: 2018,
  },
  {
    id: 13,
    name: 'StartUp Innovations',
    industry: 'IT & Software',
    size: '1-10',
    location: { city: 'Bangalore', state: 'Karnataka' },
    email: 'team@startupinnovations.com',
    phone: '+91 80 5678 9012',
    website: 'www.startupinnovations.com',
    submissionDate: '2024-01-22',
    daysWaiting: 2,
    completionPercentage: 60,
    checklist: {
      docs_uploaded: true,
      docs_verified: false,
      gst_validated: true,
      pan_validated: true,
      website_verified: false,
      contact_verified: false,
      address_verified: false,
    },
    documentsCount: { total: 7, verified: 4 },
    priority: 'normal',
    employeeCount: 8,
    founded: 2023,
  },
  {
    id: 5,
    name: 'EduTech Academy',
    industry: 'Education',
    size: '11-50',
    location: { city: 'Hyderabad', state: 'Telangana' },
    email: 'info@edutech.com',
    phone: '+91 40 2345 6789',
    website: 'www.edutech.com',
    submissionDate: '2023-12-15',
    daysWaiting: 40,
    completionPercentage: 70,
    checklist: {
      docs_uploaded: true,
      docs_verified: true,
      gst_validated: false,
      pan_validated: true,
      website_verified: true,
      contact_verified: false,
      address_verified: true,
    },
    documentsCount: { total: 7, verified: 5 },
    priority: 'high',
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
    submissionDate: '2024-01-05',
    daysWaiting: 19,
    completionPercentage: 75,
    checklist: {
      docs_uploaded: true,
      docs_verified: true,
      gst_validated: true,
      pan_validated: false,
      website_verified: true,
      contact_verified: true,
      address_verified: false,
    },
    documentsCount: { total: 7, verified: 5 },
    priority: 'medium',
    employeeCount: 420,
    founded: 2016,
  },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const today = companies.filter(c => {
    const subDate = new Date(c.submissionDate);
    const now = new Date();
    return subDate.toDateString() === now.toDateString();
  }).length;
  const waiting7Days = companies.filter(c => c.daysWaiting > 7).length;
  const waiting30Days = companies.filter(c => c.daysWaiting > 30).length;

  return { total, today, waiting7Days, waiting30Days };
};

// ============================================================
// APPROVAL DIALOG
// ============================================================

const ApprovalDialog = ({ open, onClose, company, onApprove, onReject, onHold }) => {
  const [notes, setNotes] = useState('');
  const [actionType, setActionType] = useState('');

  if (!company) return null;

  const completedItems = Object.values(company.checklist).filter(Boolean).length;
  const totalItems = Object.keys(company.checklist).length;

  const handleAction = () => {
    if (actionType === 'approve') {
      onApprove(company.id, notes);
    } else if (actionType === 'reject') {
      onReject(company.id, notes);
    } else if (actionType === 'hold') {
      onHold(company.id, notes);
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
            <Avatar sx={{ bgcolor: '#667eea', width: 56, height: 56 }}>
              <BusinessIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                Review Verification & Approve
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Completion Status Alert */}
        <Alert
          severity={company.completionPercentage === 100 ? 'success' : 'warning'}
          icon={company.completionPercentage === 100 ? <CheckIcon /> : <WarningIcon />}
          sx={{
            mb: 3,
            bgcolor: company.completionPercentage === 100 
              ? 'rgba(34, 197, 94, 0.1)' 
              : 'rgba(251, 191, 36, 0.1)',
            color: company.completionPercentage === 100 ? '#22c55e' : '#fbbf24',
            border: `1px solid ${company.completionPercentage === 100 ? '#22c55e' : '#fbbf24'}`,
            '& .MuiAlert-icon': { 
              color: company.completionPercentage === 100 ? '#22c55e' : '#fbbf24' 
            },
          }}
        >
          {company.completionPercentage === 100 
            ? 'All verification criteria completed. Ready for approval.'
            : `Verification ${company.completionPercentage}% complete. Some items pending.`}
        </Alert>

        {/* Company Information */}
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
                <ListItem sx={{ px: 0 }}>
                  <WebsiteIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                  <ListItemText
                    primary={company.website}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={12} md={6}>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <LocationIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                  <ListItemText
                    primary={`${company.location.city}, ${company.location.state}`}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <PeopleIcon sx={{ fontSize: 18, color: '#f97316', mr: 1.5 }} />
                  <ListItemText
                    primary={`${company.employeeCount} employees • ${company.size}`}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <CalendarIcon sx={{ fontSize: 18, color: '#ef4444', mr: 1.5 }} />
                  <ListItemText
                    primary={`Founded in ${company.founded}`}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.85rem' } }}
                  />
                </ListItem>
              </List>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Verification Checklist */}
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Verification Checklist ({completedItems}/{totalItems})
          </Typography>
          <Box sx={{ mb: 2 }}>
            <LinearProgress
              variant="determinate"
              value={company.completionPercentage}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: 'rgba(255,255,255,0.1)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: company.completionPercentage === 100 ? '#22c55e' : '#fbbf24',
                  borderRadius: 4,
                },
              }}
            />
          </Box>
          <List>
            {verificationChecklist.map((item) => {
              const isComplete = company.checklist[item.id];
              const ItemIcon = item.icon;
              return (
                <ListItem
                  key={item.id}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.03)',
                    borderRadius: 2,
                    mb: 1,
                    border: `1px solid ${isComplete ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                  }}
                >
                  {isComplete ? (
                    <CheckIcon sx={{ fontSize: 20, color: '#22c55e', mr: 2 }} />
                  ) : (
                    <ErrorIcon sx={{ fontSize: 20, color: '#ef4444', mr: 2 }} />
                  )}
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ 
                      sx: { 
                        color: isComplete ? '#22c55e' : '#ef4444', 
                        fontWeight: 500,
                        fontSize: '0.9rem'
                      } 
                    }}
                  />
                  <Chip
                    label={isComplete ? 'Complete' : 'Pending'}
                    size="small"
                    sx={{
                      bgcolor: isComplete ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: isComplete ? '#22c55e' : '#ef4444',
                      border: `1px solid ${isComplete ? '#22c55e' : '#ef4444'}`,
                      fontWeight: 600,
                      fontSize: '0.7rem',
                    }}
                  />
                </ListItem>
              );
            })}
          </List>
        </InfoCard>

        {/* Documents Status */}
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Documents Status
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Verified Documents
              </Typography>
              <Typography variant="h5" sx={{ color: '#22c55e', fontWeight: 700 }}>
                {company.documentsCount.verified}/{company.documentsCount.total}
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Waiting Time
              </Typography>
              <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                {company.daysWaiting} days
              </Typography>
            </Box>
          </Box>
        </InfoCard>

        {/* Action Notes */}
        {actionType && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
              {actionType === 'approve' && 'Approval Notes'}
              {actionType === 'reject' && 'Rejection Reason *'}
              {actionType === 'hold' && 'Hold Reason *'}
            </Typography>
            <ReviewNotes
              placeholder={
                actionType === 'approve' 
                  ? 'Optional: Add any notes about this approval...'
                  : 'Required: Please provide a reason...'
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
              startIcon={<HoldIcon />}
              onClick={() => setActionType('hold')}
              sx={{
                borderColor: '#f97316',
                color: '#f97316',
                '&:hover': { borderColor: '#ea580c', background: 'rgba(249, 115, 22, 0.1)' },
              }}
            >
              Put On Hold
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
              Approve Company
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
                background: actionType === 'approve' 
                  ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                  : actionType === 'reject'
                  ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                  : 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                '&:hover': {
                  background: actionType === 'approve' 
                    ? 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)'
                    : actionType === 'reject'
                    ? 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
                    : 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
                },
              }}
            >
              Confirm {actionType.charAt(0).toUpperCase() + actionType.slice(1)}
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

const PendingApprovals = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    completion: 'all',
    priority: 'all',
  });

  const stats = calculateStats(mockPendingCompanies);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockPendingCompanies.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower) ||
        company.email.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.completion === 'complete' && company.completionPercentage < 100) return false;
      if (filters.completion === 'incomplete' && company.completionPercentage === 100) return false;
      if (filters.priority !== 'all' && company.priority !== filters.priority) return false;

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

  const handleReview = (company) => {
    setSelectedCompany(company);
    setApprovalDialogOpen(true);
  };

  const handleApprove = (companyId, notes) => {
    console.log('Approving company:', companyId, notes);
    setSnackbar({
      open: true,
      message: '✅ Company approved successfully',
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

  const handleHold = (companyId, notes) => {
    console.log('Putting company on hold:', companyId, notes);
    setSnackbar({
      open: true,
      message: '⏸️ Company put on hold',
      severity: 'warning'
    });
  };

  const handleBulkApprove = () => {
    console.log('Bulk approving companies:', selected);
    setSnackbar({
      open: true,
      message: `✅ ${selected.length} companies approved`,
      severity: 'success'
    });
    setSelected([]);
  };

  const handleSendEmail = (company) => {
    console.log('Sending email to:', company.email);
    setSnackbar({
      open: true,
      message: `📧 Email sent to ${company.name}`,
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
                  Total Pending
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Badge badgeContent={stats.total} color="warning">
                <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                  <WaitingIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Submitted Today
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.today}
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
                  Waiting &gt;7 Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 700 }}>
                  {stats.waiting7Days}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(249, 115, 22, 0.2)', width: 56, height: 56 }}>
                <TimeIcon sx={{ color: '#f97316', fontSize: 28 }} />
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
                  Waiting &gt;30 Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.waiting30Days}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Completion Status</InputLabel>
            <StyledSelect
              value={filters.completion}
              onChange={(e) => setFilters({ ...filters, completion: e.target.value })}
              label="Completion Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="complete" sx={{ color: '#fff' }}>100% Complete</MenuItem>
              <MenuItem value="incomplete" sx={{ color: '#fff' }}>Incomplete</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Priority</InputLabel>
            <StyledSelect
              value={filters.priority}
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
              label="Priority"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Priorities</MenuItem>
              <MenuItem value="high" sx={{ color: '#fff' }}>High Priority (&gt;30 days)</MenuItem>
              <MenuItem value="medium" sx={{ color: '#fff' }}>Medium Priority (15-30 days)</MenuItem>
              <MenuItem value="normal" sx={{ color: '#fff' }}>Normal (&lt;15 days)</MenuItem>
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
              startIcon={<ApproveIcon />}
              onClick={handleBulkApprove}
              sx={{
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                color: '#fff',
                '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
              }}
            >
              Approve Selected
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
              <TableCell sx={{ fontWeight: 600 }}>Submission</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Completion</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Documents</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Waiting</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Priority</TableCell>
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
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(company.submissionDate).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box>
                    <CompletionBadge 
                      label={`${company.completionPercentage}%`} 
                      completion={company.completionPercentage} 
                      size="small" 
                    />
                    <LinearProgress
                      variant="determinate"
                      value={company.completionPercentage}
                      sx={{
                        mt: 0.5,
                        height: 4,
                        borderRadius: 2,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: company.completionPercentage === 100 ? '#22c55e' : '#fbbf24',
                          borderRadius: 2,
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {company.documentsCount.verified}/{company.documentsCount.total}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    verified
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={`${company.daysWaiting} days`}
                    size="small"
                    sx={{
                      bgcolor: company.daysWaiting > 30 
                        ? 'rgba(239, 68, 68, 0.2)' 
                        : company.daysWaiting > 7
                        ? 'rgba(249, 115, 22, 0.2)'
                        : 'rgba(34, 197, 94, 0.2)',
                      color: company.daysWaiting > 30 
                        ? '#ef4444' 
                        : company.daysWaiting > 7
                        ? '#f97316'
                        : '#22c55e',
                      border: `1px solid ${company.daysWaiting > 30 ? '#ef4444' : company.daysWaiting > 7 ? '#f97316' : '#22c55e'}`,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <PriorityChip 
                    label={company.priority.toUpperCase()} 
                    priority={company.priority} 
                    size="small" 
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="Review & Approve">
                      <ActionButton size="small" onClick={() => handleReview(company)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Send Email">
                      <ActionButton size="small" onClick={() => handleSendEmail(company)}>
                        <EmailIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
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
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <PriorityChip label={company.priority.toUpperCase()} priority={company.priority} size="small" />
                  <CompletionBadge label={`${company.completionPercentage}%`} completion={company.completionPercentage} size="small" />
                </Box>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5 }}>
                  <BusinessIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {company.industry}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Verification Progress
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={company.completionPercentage}
                  sx={{
                    mt: 0.5,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: company.completionPercentage === 100 ? '#22c55e' : '#fbbf24',
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Documents
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                    {company.documentsCount.verified}/{company.documentsCount.total}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Waiting
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                    {company.daysWaiting}d
                  </Typography>
                </Box>
              </Box>

              <Button
                fullWidth
                variant="contained"
                startIcon={<ViewIcon />}
                onClick={() => handleReview(company)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                  mb: 1,
                }}
              >
                Review & Approve
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<EmailIcon />}
                onClick={() => handleSendEmail(company)}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Send Email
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
          Pending Approvals
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Companies waiting for final verification approval
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Approval Dialog */}
      <ApprovalDialog
        open={approvalDialogOpen}
        onClose={() => setApprovalDialogOpen(false)}
        company={selectedCompany}
        onApprove={handleApprove}
        onReject={handleReject}
        onHold={handleHold}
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

export default PendingApprovals;