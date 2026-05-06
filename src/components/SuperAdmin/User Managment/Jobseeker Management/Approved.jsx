/**
 * ============================================================
 * ✅ APPROVED JOBSEEKERS - SUPER ADMIN PAGE
 * ============================================================
 * View and manage all approved/verified jobseekers with:
 * - Complete list of approved jobseekers
 * - Approval statistics and metrics
 * - Document verification history
 * - Advanced filtering and search
 * - Export approved list
 * - View full verification details
 * - Revoke approval capability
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
  CheckCircle as VerifiedIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Description as DocumentIcon,
  VerifiedUser as VerifiedUserIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Schedule as ScheduleIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Block as RevokeIcon,
  CreditCard as CreditCardIcon,
  Home as HomeIcon,
  PhotoCamera as PhotoIcon,
  Assignment as ApplicationIcon,
  VideoCall as InterviewIcon,
  Timeline as TimelineIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Security as SecurityIcon,
  CloudDone as CloudDoneIcon,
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
    verified: { bg: 'rgba(74, 222, 128, 0.2)', border: '#4ade80', text: '#4ade80' },
    approved: { bg: 'rgba(74, 222, 128, 0.2)', border: '#4ade80', text: '#4ade80' },
    active: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    excellent: { bg: 'rgba(102, 126, 234, 0.2)', border: '#667eea', text: '#667eea' },
  };

  const colors = statusColors[status] || statusColors.verified;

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

// ============================================================
// MOCK DATA - APPROVED JOBSEEKERS
// ============================================================

const mockApprovedJobseekers = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    avatar: null,
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Senior Software Engineer',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'MongoDB'],
    education: { degree: 'B.Tech', university: 'IIT Delhi', year: 2015 },
    profileCompletion: 100,
    applicationsCount: 23,
    interviewsAttended: 8,
    registrationDate: '2023-05-15',
    approvalDate: '2023-05-20',
    approvedBy: 'Admin User',
    averageScore: 8.5,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-05-18', reviewer: 'Admin User' },
      pan: { status: 'approved', date: '2023-05-19', reviewer: 'Admin User' },
      address: { status: 'approved', date: '2023-05-19', reviewer: 'Admin User' },
      education: { status: 'approved', date: '2023-05-20', reviewer: 'Admin User' },
      photo: { status: 'approved', date: '2023-05-17', reviewer: 'Admin User' },
    },
    verificationScore: 98,
    accountStatus: 'active',
    lastActive: '2 hours ago',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 87654 32109',
    avatar: null,
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Frontend Developer',
    skills: ['React', 'TypeScript', 'CSS', 'Figma', 'Redux'],
    education: { degree: 'MCA', university: 'Mumbai University', year: 2019 },
    profileCompletion: 100,
    applicationsCount: 15,
    interviewsAttended: 5,
    registrationDate: '2023-08-22',
    approvalDate: '2023-08-28',
    approvedBy: 'Senior Admin',
    averageScore: 7.8,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-08-25', reviewer: 'Senior Admin' },
      pan: { status: 'approved', date: '2023-08-26', reviewer: 'Senior Admin' },
      address: { status: 'approved', date: '2023-08-27', reviewer: 'Senior Admin' },
      education: { status: 'approved', date: '2023-08-28', reviewer: 'Senior Admin' },
      photo: { status: 'approved', date: '2023-08-24', reviewer: 'Senior Admin' },
    },
    verificationScore: 95,
    accountStatus: 'active',
    lastActive: '1 day ago',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@email.com',
    phone: '+91 65432 10987',
    avatar: null,
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    experience: '10+ years',
    currentRole: 'Engineering Manager',
    skills: ['Leadership', 'Architecture', 'Python', 'DevOps', 'Microservices'],
    education: { degree: 'M.Tech', university: 'BITS Pilani', year: 2012 },
    profileCompletion: 100,
    applicationsCount: 12,
    interviewsAttended: 6,
    registrationDate: '2023-03-08',
    approvalDate: '2023-03-15',
    approvedBy: 'Admin User',
    averageScore: 9.2,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-03-10', reviewer: 'Admin User' },
      pan: { status: 'approved', date: '2023-03-11', reviewer: 'Admin User' },
      address: { status: 'approved', date: '2023-03-12', reviewer: 'Admin User' },
      education: { status: 'approved', date: '2023-03-14', reviewer: 'Admin User' },
      experience: { status: 'approved', date: '2023-03-15', reviewer: 'Admin User' },
      photo: { status: 'approved', date: '2023-03-09', reviewer: 'Admin User' },
    },
    verificationScore: 100,
    accountStatus: 'active',
    lastActive: '30 minutes ago',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91 54321 09876',
    avatar: null,
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Data Analyst',
    skills: ['Python', 'SQL', 'Tableau', 'Excel', 'Power BI'],
    education: { degree: 'B.Sc Statistics', university: 'DU', year: 2020 },
    profileCompletion: 100,
    applicationsCount: 19,
    interviewsAttended: 7,
    registrationDate: '2023-06-20',
    approvalDate: '2023-06-28',
    approvedBy: 'Senior Admin',
    averageScore: 7.5,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-06-23', reviewer: 'Senior Admin' },
      pan: { status: 'approved', date: '2023-06-24', reviewer: 'Senior Admin' },
      address: { status: 'approved', date: '2023-06-25', reviewer: 'Senior Admin' },
      education: { status: 'approved', date: '2023-06-27', reviewer: 'Senior Admin' },
      photo: { status: 'approved', date: '2023-06-22', reviewer: 'Senior Admin' },
    },
    verificationScore: 92,
    accountStatus: 'active',
    lastActive: '5 hours ago',
  },
  {
    id: 7,
    name: 'Karthik Narayanan',
    email: 'karthik.n@email.com',
    phone: '+91 32109 87654',
    avatar: null,
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    experience: '5-10 years',
    currentRole: 'DevOps Engineer',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform'],
    education: { degree: 'B.E.', university: 'Anna University', year: 2016 },
    profileCompletion: 100,
    applicationsCount: 17,
    interviewsAttended: 9,
    registrationDate: '2023-04-18',
    approvalDate: '2023-04-25',
    approvedBy: 'Admin User',
    averageScore: 8.3,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-04-20', reviewer: 'Admin User' },
      pan: { status: 'approved', date: '2023-04-21', reviewer: 'Admin User' },
      address: { status: 'approved', date: '2023-04-22', reviewer: 'Admin User' },
      education: { status: 'approved', date: '2023-04-24', reviewer: 'Admin User' },
      photo: { status: 'approved', date: '2023-04-19', reviewer: 'Admin User' },
    },
    verificationScore: 96,
    accountStatus: 'active',
    lastActive: '1 hour ago',
  },
  {
    id: 8,
    name: 'Deepika Mehta',
    email: 'deepika.mehta@email.com',
    phone: '+91 21098 76543',
    avatar: null,
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    experience: '2-5 years',
    currentRole: 'UI/UX Designer',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'User Research', 'Prototyping'],
    education: { degree: 'B.Des', university: 'NID', year: 2019 },
    profileCompletion: 100,
    applicationsCount: 14,
    interviewsAttended: 6,
    registrationDate: '2023-07-30',
    approvalDate: '2023-08-05',
    approvedBy: 'Senior Admin',
    averageScore: 7.9,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-08-01', reviewer: 'Senior Admin' },
      pan: { status: 'approved', date: '2023-08-02', reviewer: 'Senior Admin' },
      address: { status: 'approved', date: '2023-08-03', reviewer: 'Senior Admin' },
      education: { status: 'approved', date: '2023-08-04', reviewer: 'Senior Admin' },
      photo: { status: 'approved', date: '2023-07-31', reviewer: 'Senior Admin' },
    },
    verificationScore: 94,
    accountStatus: 'active',
    lastActive: '2 days ago',
  },
  {
    id: 10,
    name: 'Pooja Nair',
    email: 'pooja.nair@email.com',
    phone: '+91 09876 54321',
    avatar: null,
    location: { city: 'Kochi', state: 'Kerala', country: 'India' },
    experience: '10+ years',
    currentRole: 'Product Manager',
    skills: ['Product Strategy', 'Agile', 'Stakeholder Management', 'Analytics', 'Roadmapping'],
    education: { degree: 'MBA', university: 'IIM Bangalore', year: 2010 },
    profileCompletion: 100,
    applicationsCount: 9,
    interviewsAttended: 5,
    registrationDate: '2023-02-12',
    approvalDate: '2023-02-18',
    approvedBy: 'Admin User',
    averageScore: 9.0,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-02-14', reviewer: 'Admin User' },
      pan: { status: 'approved', date: '2023-02-15', reviewer: 'Admin User' },
      address: { status: 'approved', date: '2023-02-16', reviewer: 'Admin User' },
      education: { status: 'approved', date: '2023-02-17', reviewer: 'Admin User' },
      experience: { status: 'approved', date: '2023-02-18', reviewer: 'Admin User' },
      photo: { status: 'approved', date: '2023-02-13', reviewer: 'Admin User' },
    },
    verificationScore: 100,
    accountStatus: 'active',
    lastActive: '4 hours ago',
  },
  {
    id: 11,
    name: 'Rahul Desai',
    email: 'rahul.desai@email.com',
    phone: '+91 98760 54321',
    avatar: null,
    location: { city: 'Indore', state: 'Madhya Pradesh', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Backend Developer',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'GraphQL'],
    education: { degree: 'B.Tech', university: 'DAVV', year: 2020 },
    profileCompletion: 100,
    applicationsCount: 21,
    interviewsAttended: 10,
    registrationDate: '2023-09-10',
    approvalDate: '2023-09-18',
    approvedBy: 'Senior Admin',
    averageScore: 8.1,
    documentsVerified: {
      aadhaar: { status: 'approved', date: '2023-09-12', reviewer: 'Senior Admin' },
      pan: { status: 'approved', date: '2023-09-13', reviewer: 'Senior Admin' },
      address: { status: 'approved', date: '2023-09-14', reviewer: 'Senior Admin' },
      education: { status: 'approved', date: '2023-09-16', reviewer: 'Senior Admin' },
      photo: { status: 'approved', date: '2023-09-11', reviewer: 'Senior Admin' },
    },
    verificationScore: 97,
    accountStatus: 'active',
    lastActive: '6 hours ago',
  },
];

// Calculate statistics
const calculateStats = (jobseekers) => {
  const total = jobseekers.length;
  const avgScore = Math.round(jobseekers.reduce((sum, j) => sum + j.verificationScore, 0) / total);
  const excellentCount = jobseekers.filter(j => j.verificationScore >= 95).length;
  const activeCount = jobseekers.filter(j => j.accountStatus === 'active').length;
  
  // Last 30 days approvals
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentApprovals = jobseekers.filter(j => new Date(j.approvalDate) > thirtyDaysAgo).length;
  
  const avgApplications = Math.round(jobseekers.reduce((sum, j) => sum + j.applicationsCount, 0) / total);

  return { total, avgScore, excellentCount, activeCount, recentApprovals, avgApplications };
};

// ============================================================
// VERIFICATION DETAILS DIALOG
// ============================================================

const VerificationDetailsDialog = ({ open, onClose, jobseeker }) => {
  const [tabValue, setTabValue] = useState(0);

  if (!jobseeker) return null;

  const documentTypes = {
    aadhaar: { label: 'Aadhaar Card', icon: CreditCardIcon, color: '#667eea' },
    pan: { label: 'PAN Card', icon: CreditCardIcon, color: '#764ba2' },
    address: { label: 'Address Proof', icon: HomeIcon, color: '#fbbf24' },
    education: { label: 'Education', icon: SchoolIcon, color: '#4ade80' },
    experience: { label: 'Experience', icon: WorkIcon, color: '#3b82f6' },
    photo: { label: 'Profile Photo', icon: PhotoIcon, color: '#ec4899' },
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
            <Avatar sx={{ bgcolor: '#4ade80', width: 56, height: 56 }}>
              <VerifiedIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                Verification Details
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
        {/* Jobseeker Overview */}
        <InfoCard sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Approved By
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Avatar sx={{ width: 32, height: 32, bgcolor: '#667eea' }}>
                  <PersonIcon sx={{ fontSize: 18 }} />
                </Avatar>
                <Typography variant="body2" sx={{ color: '#fff' }}>
                  {jobseeker.approvedBy}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Approval Date
              </Typography>
              <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                {new Date(jobseeker.approvalDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Verification Score
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Typography variant="h4" sx={{ color: '#4ade80', fontWeight: 800 }}>
                  {jobseeker.verificationScore}%
                </Typography>
                <StatusBadge
                  label={jobseeker.verificationScore >= 95 ? 'Excellent' : 'Good'}
                  status={jobseeker.verificationScore >= 95 ? 'excellent' : 'verified'}
                />
              </Box>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                Profile Completion
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
            </Grid>
          </Grid>
        </InfoCard>

        {/* Verified Documents */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Verified Documents
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {Object.entries(jobseeker.documentsVerified).map(([key, doc]) => {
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
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {docType?.label}
                        </Typography>
                        <VerifiedIcon sx={{ fontSize: 16, color: '#4ade80' }} />
                      </Box>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                        Approved on {new Date(doc.date).toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        By: {doc.reviewer}
                      </Typography>
                    </Box>
                  </Box>
                </InfoCard>
              </Grid>
            );
          })}
        </Grid>

        {/* Activity Stats */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Activity Statistics
        </Typography>
        <InfoCard>
          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <ApplicationIcon sx={{ fontSize: 32, color: '#667eea', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                  {jobseeker.applicationsCount}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Applications
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <InterviewIcon sx={{ fontSize: 32, color: '#4ade80', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                  {jobseeker.interviewsAttended}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Interviews
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <TimelineIcon sx={{ fontSize: 32, color: '#fbbf24', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                  {jobseeker.averageScore}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Avg Score
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <ScheduleIcon sx={{ fontSize: 32, color: '#3b82f6', mb: 1 }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#fff', display: 'block' }}>
                  {jobseeker.lastActive}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Last Active
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </InfoCard>
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button 
          onClick={onClose} 
          sx={{ color: 'rgba(255,255,255,0.7)', borderRadius: 2 }}
        >
          Close
        </Button>
        <Button
          variant="contained"
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)',
            },
          }}
        >
          View Full Profile
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const ApprovedJobseekers = () => {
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
  const [revokeDialogOpen, setRevokeDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    experienceLevel: [],
    location: '',
    verificationScore: 'all', // all, excellent (95+), good (90-94), average (<90)
    approvalDate: 'all', // all, last7days, last30days, last90days
  });

  const stats = calculateStats(mockApprovedJobseekers);

  // Filtering & Search Logic
  const filteredJobseekers = useMemo(() => {
    return mockApprovedJobseekers.filter(jobseeker => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        jobseeker.name.toLowerCase().includes(searchLower) ||
        jobseeker.email.toLowerCase().includes(searchLower) ||
        jobseeker.phone.includes(searchQuery) ||
        jobseeker.skills.some(skill => skill.toLowerCase().includes(searchLower));

      if (!matchesSearch) return false;

      // Experience level filter
      if (filters.experienceLevel.length > 0 && !filters.experienceLevel.includes(jobseeker.experience)) {
        return false;
      }

      // Location filter
      if (filters.location && !jobseeker.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Verification score filter
      if (filters.verificationScore !== 'all') {
        if (filters.verificationScore === 'excellent' && jobseeker.verificationScore < 95) return false;
        if (filters.verificationScore === 'good' && (jobseeker.verificationScore < 90 || jobseeker.verificationScore >= 95)) return false;
        if (filters.verificationScore === 'average' && jobseeker.verificationScore >= 90) return false;
      }

      // Approval date filter
      if (filters.approvalDate !== 'all') {
        const approvalDate = new Date(jobseeker.approvalDate);
        const now = new Date();
        if (filters.approvalDate === 'last7days') {
          const sevenDaysAgo = new Date(now.setDate(now.getDate() - 7));
          if (approvalDate < sevenDaysAgo) return false;
        } else if (filters.approvalDate === 'last30days') {
          const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
          if (approvalDate < thirtyDaysAgo) return false;
        } else if (filters.approvalDate === 'last90days') {
          const ninetyDaysAgo = new Date(now.setDate(now.getDate() - 90));
          if (approvalDate < ninetyDaysAgo) return false;
        }
      }

      return true;
    });
  }, [mockApprovedJobseekers, searchQuery, filters]);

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

  const handleRevokeApproval = (jobseeker) => {
    setSelectedJobseeker(jobseeker);
    setRevokeDialogOpen(true);
  };

  const confirmRevoke = () => {
    console.log('Revoking approval for:', selectedJobseeker?.id);
    setSnackbar({ 
      open: true, 
      message: `✅ Approval revoked for ${selectedJobseeker?.name}`, 
      severity: 'success' 
    });
    setRevokeDialogOpen(false);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredJobseekers.length} approved jobseekers to ${format}`);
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
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Approved
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(74, 222, 128, 0.2)', width: 56, height: 56 }}>
                <VerifiedUserIcon sx={{ color: '#4ade80', fontSize: 28 }} />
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
                  Avg Score
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.avgScore}%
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
                  Excellent (95%+)
                </Typography>
                <Typography variant="h4" sx={{ color: '#4ade80', fontWeight: 700 }}>
                  {stats.excellentCount}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(74, 222, 128, 0.2)', width: 56, height: 56 }}>
                <CloudDoneIcon sx={{ color: '#4ade80', fontSize: 28 }} />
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
                  Active
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.activeCount}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <PeopleIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Last 30 Days
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.recentApprovals}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <CalendarIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Avg Applications
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgApplications}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <ApplicationIcon sx={{ color: '#764ba2', fontSize: 28 }} />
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

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Verification Score</InputLabel>
              <StyledSelect
                value={filters.verificationScore}
                onChange={(e) => setFilters({ ...filters, verificationScore: e.target.value })}
                label="Verification Score"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Scores</MenuItem>
                <MenuItem value="excellent" sx={{ color: '#fff' }}>Excellent (95%+)</MenuItem>
                <MenuItem value="good" sx={{ color: '#fff' }}>Good (90-94%)</MenuItem>
                <MenuItem value="average" sx={{ color: '#fff' }}>Average (&lt;90%)</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Approval Date</InputLabel>
              <StyledSelect
                value={filters.approvalDate}
                onChange={(e) => setFilters({ ...filters, approvalDate: e.target.value })}
                label="Approval Date"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All Time</MenuItem>
                <MenuItem value="last7days" sx={{ color: '#fff' }}>Last 7 Days</MenuItem>
                <MenuItem value="last30days" sx={{ color: '#fff' }}>Last 30 Days</MenuItem>
                <MenuItem value="last90days" sx={{ color: '#fff' }}>Last 90 Days</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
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
                  experienceLevel: [],
                  location: '',
                  verificationScore: 'all',
                  approvalDate: 'all',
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
              <TableCell sx={{ fontWeight: 600 }}>Skills</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Verification</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Approval Date</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Applications</TableCell>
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
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', maxWidth: 200 }}>
                    {jobseeker.skills.slice(0, 3).map((skill, idx) => (
                      <Chip key={idx} label={skill} size="small" sx={{ fontSize: '0.7rem', height: 20 }} />
                    ))}
                    {jobseeker.skills.length > 3 && (
                      <Chip label={`+${jobseeker.skills.length - 3}`} size="small" sx={{ fontSize: '0.7rem', height: 20 }} />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <StatusBadge
                      size="small"
                      label="Verified"
                      status="verified"
                      icon={<VerifiedIcon />}
                    />
                    <Typography variant="caption" sx={{ color: '#4ade80', fontWeight: 600 }}>
                      {jobseeker.verificationScore}%
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 0.5 }}>
                    {new Date(jobseeker.approvalDate).toLocaleDateString()}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    By: {jobseeker.approvedBy}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={jobseeker.applicationsCount}
                    size="small"
                    icon={<ApplicationIcon />}
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(jobseeker)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Revoke Approval">
                      <IconButton 
                        size="small"
                        onClick={() => handleRevokeApproval(jobseeker)}
                        sx={{
                          color: 'rgba(255,255,255,0.7)',
                          '&:hover': { color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' },
                        }}
                      >
                        <RevokeIcon fontSize="small" />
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
            <GridCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Checkbox
                  checked={selected.includes(jobseeker.id)}
                  onChange={() => handleSelectOne(jobseeker.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <StatusBadge
                  size="small"
                  label="Verified"
                  status="verified"
                  icon={<VerifiedIcon />}
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5, fontSize: '2rem' }}>
                  {jobseeker.name.charAt(0)}
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {jobseeker.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {jobseeker.currentRole}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Chip
                    label={`${jobseeker.verificationScore}%`}
                    size="small"
                    sx={{
                      background: 'rgba(74, 222, 128, 0.2)',
                      color: '#4ade80',
                      fontWeight: 700,
                      border: '1px solid #4ade80',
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

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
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

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', mb: 0.5, display: 'block' }}>
                  Skills
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {jobseeker.skills.slice(0, 4).map((skill, idx) => (
                    <Chip key={idx} label={skill} size="small" sx={{ fontSize: '0.7rem', height: 22 }} />
                  ))}
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Chip
                  label={`${jobseeker.applicationsCount} Apps`}
                  size="small"
                  icon={<ApplicationIcon />}
                  sx={{ fontSize: '0.7rem' }}
                />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Approved: {new Date(jobseeker.approvalDate).toLocaleDateString()}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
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
                  startIcon={<RevokeIcon />}
                  onClick={() => handleRevokeApproval(jobseeker)}
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)' },
                  }}
                  variant="contained"
                >
                  Revoke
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
          Approved Jobseekers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          View and manage all verified jobseekers with complete documentation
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

      {/* Verification Details Dialog */}
      <VerificationDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        jobseeker={selectedJobseeker}
      />

      {/* Revoke Approval Dialog */}
      <Dialog
        open={revokeDialogOpen}
        onClose={() => setRevokeDialogOpen(false)}
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#fff' }}>Revoke Approval</DialogTitle>
        <DialogContent>
          <Alert 
            severity="warning" 
            sx={{ 
              mb: 2,
              background: 'rgba(251, 191, 36, 0.1)',
              border: '1px solid rgba(251, 191, 36, 0.3)',
              color: '#fff',
              '& .MuiAlert-icon': { color: '#fbbf24' },
            }}
          >
            This action will revoke the approval and move the jobseeker back to pending verification status.
          </Alert>
          <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>
            Are you sure you want to revoke approval for <strong>{selectedJobseeker?.name}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRevokeDialogOpen(false)} sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={confirmRevoke}
            sx={{ background: '#ef4444', '&:hover': { background: '#dc2626' } }}
          >
            Revoke Approval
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

export default ApprovedJobseekers;