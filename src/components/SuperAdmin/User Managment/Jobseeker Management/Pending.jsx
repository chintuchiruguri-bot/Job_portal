/**
 * ============================================================
 * ⏳ PENDING JOBSEEKERS - SUPER ADMIN PAGE
 * ============================================================
 * View and manage jobseekers with pending verification:
 * - Complete list of pending jobseekers
 * - Pending statistics and metrics
 * - Document verification status tracking
 * - Quick verification actions
 * - Advanced filtering and search
 * - Priority-based sorting
 * - Send reminders to jobseekers
 * - Multiple view modes (Table, Grid, List)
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
  LinearProgress,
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
  Collapse,
  ToggleButton,
  ToggleButtonGroup,
  Menu,
  Snackbar,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as ViewIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Description as DocumentIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Warning as WarningIcon,
  CreditCard as CreditCardIcon,
  Home as HomeIcon,
  PhotoCamera as PhotoIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Send as SendIcon,
  Sms as SmsIcon,
  NotificationsActive as ReminderIcon,
  PersonAdd as PersonAddIcon,
  Timer as TimerIcon,
  HourglassEmpty as HourglassIcon,
  PriorityHigh as PriorityIcon,
  Assignment as ApplicationIcon,
  VerifiedUser as VerifiedUserIcon,
  ErrorOutline as ErrorIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  Info as InfoIcon,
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

const FilterPanel = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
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

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    incomplete: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    waiting: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    urgent: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    recent: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
  };

  const colors = statusColors[status] || statusColors.pending;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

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

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const UrgencyIndicator = styled(Box)(({ priority }) => {
  const colors = {
    high: '#ef4444',
    medium: '#fbbf24',
    low: '#4ade80',
  };

  return {
    width: 6,
    height: '100%',
    background: colors[priority] || colors.low,
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: '16px 0 0 16px',
  };
});

// ============================================================
// MOCK DATA - PENDING JOBSEEKERS
// ============================================================

const mockPendingJobseekers = [
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    phone: '+91 76543 21098',
    avatar: null,
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Recent Graduate',
    skills: ['Java', 'Spring Boot', 'MySQL', 'Git'],
    education: { degree: 'B.E.', university: 'GTU', year: 2024 },
    profileCompletion: 65,
    applicationsCount: 8,
    registrationDate: '2024-01-10',
    lastActive: '3 days ago',
    pendingSince: 14, // days
    documentsStatus: {
      aadhaar: 'missing',
      pan: 'missing',
      address: 'missing',
      education: 'pending',
      photo: 'pending',
    },
    remindersSent: 2,
    lastReminderDate: '2024-01-20',
    urgency: 'medium',
    completionTasks: ['Upload ID proof', 'Upload address proof', 'Verify phone number'],
  },
  {
    id: 6,
    name: 'Ananya Gupta',
    email: 'ananya.gupta@email.com',
    phone: '+91 43210 98765',
    avatar: null,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    experience: '0-2 years',
    currentRole: 'Junior Developer',
    skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Bootstrap'],
    education: { degree: 'B.Tech', university: 'Pune University', year: 2023 },
    profileCompletion: 70,
    applicationsCount: 10,
    registrationDate: '2023-12-05',
    lastActive: '1 week ago',
    pendingSince: 48, // days
    documentsStatus: {
      aadhaar: 'pending',
      pan: 'missing',
      address: 'missing',
      education: 'approved',
      photo: 'approved',
    },
    remindersSent: 5,
    lastReminderDate: '2024-01-15',
    urgency: 'high',
    completionTasks: ['Upload PAN card', 'Upload address proof', 'Complete verification'],
  },
  {
    id: 9,
    name: 'Arjun Verma',
    email: 'arjun.verma@email.com',
    phone: '+91 10987 65432',
    avatar: null,
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Intern',
    skills: ['C++', 'DSA', 'Problem Solving', 'Git'],
    education: { degree: 'B.Tech', university: 'RTU', year: 2024 },
    profileCompletion: 45,
    applicationsCount: 3,
    registrationDate: '2024-02-01',
    lastActive: '2 weeks ago',
    pendingSince: 22, // days
    documentsStatus: {
      aadhaar: 'missing',
      pan: 'missing',
      address: 'missing',
      education: 'missing',
      photo: 'missing',
    },
    remindersSent: 3,
    lastReminderDate: '2024-02-10',
    urgency: 'high',
    completionTasks: ['Upload all documents', 'Verify email', 'Verify phone', 'Complete profile'],
  },
  {
    id: 12,
    name: 'Meera Iyer',
    email: 'meera.iyer@email.com',
    phone: '+91 87650 43210',
    avatar: null,
    location: { city: 'Coimbatore', state: 'Tamil Nadu', country: 'India' },
    experience: '0-2 years',
    currentRole: 'QA Tester',
    skills: ['Selenium', 'Manual Testing', 'JIRA', 'TestNG', 'API Testing'],
    education: { degree: 'B.E.', university: 'PSG Tech', year: 2022 },
    profileCompletion: 75,
    applicationsCount: 11,
    registrationDate: '2023-11-15',
    lastActive: '1 day ago',
    pendingSince: 60, // days
    documentsStatus: {
      aadhaar: 'approved',
      pan: 'approved',
      address: 'pending',
      education: 'approved',
      photo: 'approved',
    },
    remindersSent: 4,
    lastReminderDate: '2024-01-10',
    urgency: 'low',
    completionTasks: ['Upload address proof'],
  },
  {
    id: 13,
    name: 'Sanjay Krishnan',
    email: 'sanjay.k@email.com',
    phone: '+91 99887 66554',
    avatar: null,
    location: { city: 'Trivandrum', state: 'Kerala', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Full Stack Developer',
    skills: ['MEAN Stack', 'Angular', 'MongoDB', 'Express', 'Node.js'],
    education: { degree: 'MCA', university: 'Kerala University', year: 2020 },
    profileCompletion: 80,
    applicationsCount: 18,
    registrationDate: '2024-01-05',
    lastActive: '5 hours ago',
    pendingSince: 18, // days
    documentsStatus: {
      aadhaar: 'approved',
      pan: 'pending',
      address: 'approved',
      education: 'approved',
      experience: 'pending',
      photo: 'approved',
    },
    remindersSent: 1,
    lastReminderDate: '2024-01-18',
    urgency: 'low',
    completionTasks: ['Upload PAN card', 'Upload experience certificates'],
  },
  {
    id: 14,
    name: 'Divya Menon',
    email: 'divya.menon@email.com',
    phone: '+91 88776 55443',
    avatar: null,
    location: { city: 'Chandigarh', state: 'Chandigarh', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Digital Marketing Intern',
    skills: ['SEO', 'Content Writing', 'Google Analytics', 'Social Media'],
    education: { degree: 'B.Com', university: 'Panjab University', year: 2024 },
    profileCompletion: 55,
    applicationsCount: 6,
    registrationDate: '2024-01-20',
    lastActive: '2 days ago',
    pendingSince: 3, // days
    documentsStatus: {
      aadhaar: 'pending',
      pan: 'missing',
      address: 'missing',
      education: 'pending',
      photo: 'approved',
    },
    remindersSent: 0,
    lastReminderDate: null,
    urgency: 'low',
    completionTasks: ['Upload ID proof', 'Upload PAN card', 'Upload address proof'],
  },
  {
    id: 15,
    name: 'Rohan Shah',
    email: 'rohan.shah@email.com',
    phone: '+91 77665 44332',
    avatar: null,
    location: { city: 'Surat', state: 'Gujarat', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Business Analyst',
    skills: ['SQL', 'Tableau', 'Business Intelligence', 'Excel', 'Power BI'],
    education: { degree: 'MBA', university: 'NMIMS', year: 2015 },
    profileCompletion: 85,
    applicationsCount: 14,
    registrationDate: '2023-12-10',
    lastActive: '4 hours ago',
    pendingSince: 43, // days
    documentsStatus: {
      aadhaar: 'approved',
      pan: 'approved',
      address: 'approved',
      education: 'approved',
      experience: 'pending',
      photo: 'approved',
    },
    remindersSent: 3,
    lastReminderDate: '2024-01-12',
    urgency: 'low',
    completionTasks: ['Upload experience certificates'],
  },
  {
    id: 16,
    name: 'Neha Kapoor',
    email: 'neha.kapoor@email.com',
    phone: '+91 66554 33221',
    avatar: null,
    location: { city: 'Lucknow', state: 'Uttar Pradesh', country: 'India' },
    experience: '0-2 years',
    currentRole: 'Content Writer',
    skills: ['Content Writing', 'Copywriting', 'SEO Writing', 'Blogging'],
    education: { degree: 'M.A. English', university: 'Lucknow University', year: 2023 },
    profileCompletion: 60,
    applicationsCount: 9,
    registrationDate: '2024-01-12',
    lastActive: '6 days ago',
    pendingSince: 11, // days
    documentsStatus: {
      aadhaar: 'pending',
      pan: 'missing',
      address: 'pending',
      education: 'approved',
      photo: 'pending',
    },
    remindersSent: 1,
    lastReminderDate: '2024-01-19',
    urgency: 'medium',
    completionTasks: ['Complete document verification', 'Upload PAN card', 'Upload photo'],
  },
];

// Calculate statistics
const calculateStats = (jobseekers) => {
  const total = jobseekers.length;
  const urgent = jobseekers.filter(j => j.urgency === 'high').length;
  const longPending = jobseekers.filter(j => j.pendingSince > 30).length;
  const recentlyRegistered = jobseekers.filter(j => j.pendingSince <= 7).length;
  
  const avgCompletion = Math.round(jobseekers.reduce((sum, j) => sum + j.profileCompletion, 0) / total);
  const avgPendingDays = Math.round(jobseekers.reduce((sum, j) => sum + j.pendingSince, 0) / total);

  return { total, urgent, longPending, recentlyRegistered, avgCompletion, avgPendingDays };
};

// ============================================================
// PENDING DETAILS DIALOG
// ============================================================

const PendingDetailsDialog = ({ open, onClose, jobseeker, onSendReminder, onVerify }) => {
  if (!jobseeker) return null;

  const documentTypes = {
    aadhaar: { label: 'Aadhaar Card', icon: CreditCardIcon, color: '#667eea' },
    pan: { label: 'PAN Card', icon: CreditCardIcon, color: '#764ba2' },
    address: { label: 'Address Proof', icon: HomeIcon, color: '#fbbf24' },
    education: { label: 'Education', icon: SchoolIcon, color: '#4ade80' },
    experience: { label: 'Experience', icon: WorkIcon, color: '#3b82f6' },
    photo: { label: 'Profile Photo', icon: PhotoIcon, color: '#ec4899' },
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#4ade80';
      case 'pending': return '#fbbf24';
      case 'missing': return '#ef4444';
      default: return '#9ca3af';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'approved': return 'Approved';
      case 'pending': return 'Pending Review';
      case 'missing': return 'Not Uploaded';
      default: return 'Unknown';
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
            <Avatar sx={{ bgcolor: '#fbbf24', width: 56, height: 56 }}>
              <HourglassIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                Pending Verification
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {jobseeker.name}
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Urgency Alert */}
        {jobseeker.urgency === 'high' && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 3,
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#fff',
              '& .MuiAlert-icon': { color: '#ef4444' },
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              High Priority: Pending for {jobseeker.pendingSince} days
            </Typography>
          </Alert>
        )}

        {/* Jobseeker Overview */}
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Registration Date
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(jobseeker.registrationDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Pending Since
              </Typography>
              <Typography variant="body2" sx={{ color: '#fbbf24', fontWeight: 600, mb: 2 }}>
                {jobseeker.pendingSince} days
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Profile Completion
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <LinearProgress
                  variant="determinate"
                  value={jobseeker.profileCompletion}
                  sx={{
                    flex: 1,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: 4,
                    },
                  }}
                />
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                  {jobseeker.profileCompletion}%
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Reminders Sent
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff' }}>
                {jobseeker.remindersSent} {jobseeker.lastReminderDate && `(Last: ${new Date(jobseeker.lastReminderDate).toLocaleDateString()})`}
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Document Status */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Document Verification Status
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {Object.entries(jobseeker.documentsStatus).map(([key, status]) => {
            const docType = documentTypes[key];
            const Icon = docType?.icon || DocumentIcon;

            return (
              <Grid item xs={12} sm={6} key={key}>
                <InfoCard>
                  <Box sx={{ display: 'flex', alignItems: 'start', gap: 2 }}>
                    <Avatar sx={{ bgcolor: `${docType?.color}30`, width: 48, height: 48 }}>
                      <Icon sx={{ color: docType?.color, fontSize: 24 }} />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff', mb: 0.5 }}>
                        {docType?.label}
                      </Typography>
                      <Chip
                        label={getStatusLabel(status)}
                        size="small"
                        sx={{
                          bgcolor: `${getStatusColor(status)}30`,
                          color: getStatusColor(status),
                          border: `1px solid ${getStatusColor(status)}`,
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </Box>
                </InfoCard>
              </Grid>
            );
          })}
        </Grid>

        {/* Completion Tasks */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Required Actions ({jobseeker.completionTasks.length})
        </Typography>
        <InfoCard>
          <List sx={{ py: 0 }}>
            {jobseeker.completionTasks.map((task, index) => (
              <ListItem
                key={index}
                sx={{
                  borderBottom: index < jobseeker.completionTasks.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  px: 0,
                }}
              >
                <ListItemIcon>
                  <WarningIcon sx={{ color: '#fbbf24' }} />
                </ListItemIcon>
                <ListItemText
                  primary={task}
                  sx={{ '& .MuiListItemText-primary': { color: '#fff', fontWeight: 500 } }}
                />
              </ListItem>
            ))}
          </List>
        </InfoCard>
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button 
          onClick={onClose} 
          sx={{ color: 'rgba(255,255,255,0.7)', borderRadius: 2 }}
        >
          Close
        </Button>
        <Button
          variant="outlined"
          startIcon={<ReminderIcon />}
          onClick={() => {
            onSendReminder(jobseeker);
            onClose();
          }}
          sx={{
            borderRadius: 2,
            borderColor: 'rgba(251, 191, 36, 0.5)',
            color: '#fbbf24',
            '&:hover': {
              borderColor: '#fbbf24',
              bgcolor: 'rgba(251, 191, 36, 0.1)',
            },
          }}
        >
          Send Reminder
        </Button>
        <Button
          variant="contained"
          startIcon={<ApproveIcon />}
          onClick={() => {
            onVerify(jobseeker);
            onClose();
          }}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
            },
          }}
        >
          Review & Verify
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const PendingJobseekers = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJobseeker, setSelectedJobseeker] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    urgency: [],
    experienceLevel: [],
    location: '',
    pendingDays: 'all', // all, recent (0-7), medium (8-30), long (31+)
    profileCompletion: 'all', // all, low (<50), medium (50-75), high (>75)
  });

  const stats = calculateStats(mockPendingJobseekers);

  // Filtering & Search Logic
  const filteredJobseekers = useMemo(() => {
    return mockPendingJobseekers.filter(jobseeker => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        jobseeker.name.toLowerCase().includes(searchLower) ||
        jobseeker.email.toLowerCase().includes(searchLower) ||
        jobseeker.phone.includes(searchQuery) ||
        jobseeker.skills.some(skill => skill.toLowerCase().includes(searchLower));

      if (!matchesSearch) return false;

      // Urgency filter
      if (filters.urgency.length > 0 && !filters.urgency.includes(jobseeker.urgency)) {
        return false;
      }

      // Experience level filter
      if (filters.experienceLevel.length > 0 && !filters.experienceLevel.includes(jobseeker.experience)) {
        return false;
      }

      // Location filter
      if (filters.location && !jobseeker.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Pending days filter
      if (filters.pendingDays !== 'all') {
        if (filters.pendingDays === 'recent' && jobseeker.pendingSince > 7) return false;
        if (filters.pendingDays === 'medium' && (jobseeker.pendingSince <= 7 || jobseeker.pendingSince > 30)) return false;
        if (filters.pendingDays === 'long' && jobseeker.pendingSince <= 30) return false;
      }

      // Profile completion filter
      if (filters.profileCompletion !== 'all') {
        if (filters.profileCompletion === 'low' && jobseeker.profileCompletion >= 50) return false;
        if (filters.profileCompletion === 'medium' && (jobseeker.profileCompletion < 50 || jobseeker.profileCompletion > 75)) return false;
        if (filters.profileCompletion === 'high' && jobseeker.profileCompletion <= 75) return false;
      }

      return true;
    });
  }, [mockPendingJobseekers, searchQuery, filters]);

  // Pagination
  const paginatedJobseekers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredJobseekers.slice(start, start + rowsPerPage);
  }, [filteredJobseekers, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedJobseekers.map(j => j.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (jobseeker) => {
    setSelectedJobseeker(jobseeker);
    setDetailsDialogOpen(true);
  };

  const handleSendReminder = (jobseeker) => {
    console.log('Sending reminder to:', jobseeker.id);
    setSnackbar({ 
      open: true, 
      message: `📧 Reminder sent to ${jobseeker.name}`, 
      severity: 'success' 
    });
  };

  const handleBulkReminder = () => {
    console.log('Sending bulk reminders to:', selected);
    setSnackbar({ 
      open: true, 
      message: `📧 Reminders sent to ${selected.length} jobseekers`, 
      severity: 'success' 
    });
    setSelected([]);
  };

  const handleVerify = (jobseeker) => {
    console.log('Opening verification for:', jobseeker.id);
    // Navigate to verification queue with this jobseeker
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredJobseekers.length} pending jobseekers to ${format}`);
    setSnackbar({ 
      open: true, 
      message: `📥 Exporting to ${format.toUpperCase()}...`, 
      severity: 'info' 
    });
    setAnchorEl(null);
  };

  // Get urgency badge
  const getUrgencyBadge = (urgency, pendingSince) => {
    if (urgency === 'high') {
      return <StatusBadge label="URGENT" status="urgent" size="small" icon={<PriorityIcon />} />;
    } else if (pendingSince > 30) {
      return <StatusBadge label="Long Pending" status="pending" size="small" />;
    } else if (pendingSince <= 7) {
      return <StatusBadge label="Recent" status="recent" size="small" />;
    }
    return <StatusBadge label="Pending" status="waiting" size="small" />;
  };

  // Count missing documents
  const countMissingDocs = (documentsStatus) => {
    return Object.values(documentsStatus).filter(status => status === 'missing' || status === 'pending').length;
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
                  Total Pending
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <HourglassIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Urgent
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.urgent}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  30+ Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.longPending}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <TimerIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Recent (7 days)
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.recentlyRegistered}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <PersonAddIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Avg Completion
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.avgCompletion}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <TrendingUpIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Avg Wait
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgPendingDays}d
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <ClockIcon sx={{ color: '#764ba2', fontSize: 28 }} />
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
          <FilterIcon /> Filters
        </Typography>
        <IconButton size="small" onClick={() => setFilterOpen(!filterOpen)} sx={{ color: '#fff' }}>
          <ExpandMoreIcon sx={{ transform: filterOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </IconButton>
      </Box>

      <Collapse in={filterOpen}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Urgency Level</InputLabel>
              <StyledSelect
                multiple
                value={filters.urgency}
                onChange={(e) => setFilters({ ...filters, urgency: e.target.value })}
                label="Urgency Level"
                renderValue={(selected) => selected.join(', ')}
              >
                {['high', 'medium', 'low'].map((level) => (
                  <MenuItem key={level} value={level} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.urgency.includes(level)} />
                    <ListItemText primary={level.charAt(0).toUpperCase() + level.slice(1)} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Experience Level</InputLabel>
              <StyledSelect
                multiple
                value={filters.experienceLevel}
                onChange={(e) => setFilters({ ...filters, experienceLevel: e.target.value })}
                label="Experience Level"
                renderValue={(selected) => selected.join(', ')}
              >
                {['Fresher', '0-2 years', '2-5 years', '5-10 years', '10+ years'].map((exp) => (
                  <MenuItem key={exp} value={exp} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.experienceLevel.includes(exp)} />
                    <ListItemText primary={exp} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Pending Days</InputLabel>
              <StyledSelect
                value={filters.pendingDays}
                onChange={(e) => setFilters({ ...filters, pendingDays: e.target.value })}
                label="Pending Days"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="recent" sx={{ color: '#fff' }}>Recent (0-7 days)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (8-30 days)</MenuItem>
                <MenuItem value="long" sx={{ color: '#fff' }}>Long (31+ days)</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Profile Completion</InputLabel>
              <StyledSelect
                value={filters.profileCompletion}
                onChange={(e) => setFilters({ ...filters, profileCompletion: e.target.value })}
                label="Profile Completion"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="low" sx={{ color: '#fff' }}>Low (&lt;50%)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (50-75%)</MenuItem>
                <MenuItem value="high" sx={{ color: '#fff' }}>High (&gt;75%)</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <SearchField
              fullWidth
              size="small"
              label="Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setFilters({
                  urgency: [],
                  experienceLevel: [],
                  location: '',
                  pendingDays: 'all',
                  profileCompletion: 'all',
                })}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                Apply Filters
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
          placeholder="Search by name, email, phone, skills..."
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
          <ToggleButton value="list"><ListViewIcon /></ToggleButton>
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
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to Excel
          </MenuItem>
          <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to CSV
          </MenuItem>
          <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to PDF
          </MenuItem>
        </Menu>

        {selected.length > 0 && (
          <Button
            variant="contained"
            startIcon={<ReminderIcon />}
            onClick={handleBulkReminder}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' },
            }}
          >
            Send Reminder ({selected.length})
          </Button>
        )}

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
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selected.length === paginatedJobseekers.length && paginatedJobseekers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedJobseekers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobseeker</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Experience</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Pending Since</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Profile</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Documents</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedJobseekers.map((jobseeker) => (
              <TableRow key={jobseeker.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(jobseeker.id)}
                    onChange={() => handleSelectOne(jobseeker.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: '#667eea' }}>
                      {jobseeker.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {jobseeker.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {jobseeker.currentRole}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                      <EmailIcon sx={{ fontSize: 14 }} /> {jobseeker.email}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <PhoneIcon sx={{ fontSize: 14 }} /> {jobseeker.phone}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {jobseeker.location.city}, {jobseeker.location.state}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={jobseeker.experience}
                    size="small"
                    sx={{
                      background: 'rgba(102, 126, 234, 0.2)',
                      color: '#667eea',
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fbbf24', fontWeight: 600, mb: 0.5 }}>
                      {jobseeker.pendingSince} days
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {jobseeker.remindersSent} reminders sent
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <LinearProgress
                      variant="determinate"
                      value={jobseeker.profileCompletion}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        mb: 0.5,
                        background: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                        },
                      }}
                    />
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      {jobseeker.profileCompletion}%
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={`${countMissingDocs(jobseeker.documentsStatus)} pending`}
                    size="small"
                    icon={<DocumentIcon />}
                    sx={{
                      bgcolor: 'rgba(239, 68, 68, 0.2)',
                      color: '#ef4444',
                      fontWeight: 600,
                      border: '1px solid #ef4444',
                    }}
                  />
                </TableCell>
                <TableCell>
                  {getUrgencyBadge(jobseeker.urgency, jobseeker.pendingSince)}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(jobseeker)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Send Reminder">
                      <IconButton 
                        size="small"
                        onClick={() => handleSendReminder(jobseeker)}
                        sx={{
                          color: 'rgba(255,255,255,0.7)',
                          '&:hover': { color: '#fbbf24', background: 'rgba(251, 191, 36, 0.1)' },
                        }}
                      >
                        <ReminderIcon fontSize="small" />
                      </IconButton>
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
        count={filteredJobseekers.length}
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
        {paginatedJobseekers.map((jobseeker) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={jobseeker.id}>
            <GridCard sx={{ position: 'relative' }}>
              <UrgencyIndicator priority={jobseeker.urgency} />
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                <Checkbox
                  checked={selected.includes(jobseeker.id)}
                  onChange={() => handleSelectOne(jobseeker.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                {getUrgencyBadge(jobseeker.urgency, jobseeker.pendingSince)}
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5, fontSize: '2rem' }}>
                  {jobseeker.name.charAt(0)}
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {jobseeker.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {jobseeker.currentRole}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Chip
                    label={`${jobseeker.pendingSince}d`}
                    size="small"
                    sx={{
                      background: 'rgba(251, 191, 36, 0.2)',
                      color: '#fbbf24',
                      fontWeight: 700,
                      border: '1px solid #fbbf24',
                    }}
                  />
                  <Chip
                    label={jobseeker.experience}
                    size="small"
                    sx={{
                      background: 'rgba(102, 126, 234, 0.2)',
                      color: '#667eea',
                      fontWeight: 600,
                      border: '1px solid #667eea',
                    }}
                  />
                </Box>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ mb: 2, ml: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <EmailIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }} noWrap>
                    {jobseeker.email}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <PhoneIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    {jobseeker.phone}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    {jobseeker.location.city}, {jobseeker.location.state}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 2, ml: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Profile Completion
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    {jobseeker.profileCompletion}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={jobseeker.profileCompletion}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    background: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                    },
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'space-between', alignItems: 'center', mb: 2, ml: 1 }}>
                <Chip
                  label={`${countMissingDocs(jobseeker.documentsStatus)} docs`}
                  size="small"
                  icon={<DocumentIcon />}
                  sx={{ fontSize: '0.7rem', bgcolor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}
                />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  {jobseeker.remindersSent} reminders
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', ml: 1 }}>
                <Button
                  size="small"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(jobseeker)}
                  sx={{
                    flex: 1,
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.2)',
                    '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                  }}
                  variant="outlined"
                >
                  View
                </Button>
                <Button
                  size="small"
                  startIcon={<ReminderIcon />}
                  onClick={() => handleSendReminder(jobseeker)}
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' },
                  }}
                  variant="contained"
                >
                  Remind
                </Button>
              </Box>
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredJobseekers.length}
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
          Pending Jobseekers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage jobseekers awaiting document verification and profile completion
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
      {viewMode === 'grid' && renderGridView()}

      {/* Pending Details Dialog */}
      <PendingDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        jobseeker={selectedJobseeker}
        onSendReminder={handleSendReminder}
        onVerify={handleVerify}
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
            background: snackbar.severity === 'success' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' : snackbar.severity === 'error' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : snackbar.severity === 'warning' ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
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

export default PendingJobseekers;