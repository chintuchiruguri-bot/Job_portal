/**
 * ============================================================
 * 🏢 ALL COMPANIES - SUPER ADMIN PAGE
 * ============================================================
 * Master directory of all companies:
 * - Statistics dashboard (6 metrics)
 * - Advanced filtering (Status, Industry, Size, Location, Date)
 * - Two view modes (Table + Grid cards)
 * - Bulk operations (Verify, Hold, Suspend, Delete)
 * - Export to Excel/CSV/PDF
 * - Quick actions (View, Edit, Verify, Assign Admin)
 * - Company details dialog with tabs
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
  Tabs,
  Tab,
  LinearProgress,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Business as BusinessIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  CheckCircle as VerifyIcon,
  Pause as HoldIcon,
  Block as SuspendIcon,
  Delete as DeleteIcon,
  PersonAdd as AssignIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  LocationOn as LocationIcon,
  Description as DocIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  VerifiedUser as VerifiedIcon,
  HourglassEmpty as PendingIcon,
  PauseCircle as OnHoldIcon,
  Cancel as RejectedIcon,
  EventNote as CalendarIcon,
  Language as WebsiteIcon,
  AccountBalance as SizeIcon,
  Category as IndustryIcon,
  Info as InfoIcon,
  Assignment as JobsIcon,
  AdminPanelSettings as AdminIcon,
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

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    verified: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    hold: { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' },
    rejected: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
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

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

// ============================================================
// COMPANY DATA & CATEGORIES
// ============================================================

const industries = [
  'IT & Software',
  'Finance & Banking',
  'Healthcare',
  'Manufacturing',
  'Education',
  'E-commerce',
  'Consulting',
  'Real Estate',
  'Media & Entertainment',
  'Hospitality',
  'Retail',
  'Telecommunications',
];

const companySizes = [
  { id: 'startup', label: 'Startup (1-10)', range: '1-10' },
  { id: 'small', label: 'Small (11-50)', range: '11-50' },
  { id: 'medium', label: 'Medium (51-200)', range: '51-200' },
  { id: 'large', label: 'Large (201-1000)', range: '201-1000' },
  { id: 'enterprise', label: 'Enterprise (1000+)', range: '1000+' },
];

// ============================================================
// MOCK DATA - ALL COMPANIES
// ============================================================

const mockCompanies = [
  {
    id: 1,
    name: 'Tech Innovations Pvt Ltd',
    logo: null,
    industry: 'IT & Software',
    size: 'large',
    sizeLabel: '201-1000',
    location: { city: 'Bangalore', state: 'Karnataka' },
    status: 'verified',
    jobsPosted: 45,
    activeJobs: 12,
    adminAssigned: 'Rahul Sharma',
    joinDate: '2023-01-15',
    email: 'hr@techinnovations.com',
    phone: '+91 80 4567 8901',
    website: 'www.techinnovations.com',
    description: 'Leading IT solutions provider specializing in cloud computing and AI',
    documentsComplete: 100,
    employeeCount: 450,
    founded: 2015,
  },
  {
    id: 2,
    name: 'Global Finance Solutions',
    logo: null,
    industry: 'Finance & Banking',
    size: 'enterprise',
    sizeLabel: '1000+',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    status: 'verified',
    jobsPosted: 67,
    activeJobs: 23,
    adminAssigned: 'Priya Mehta',
    joinDate: '2022-11-20',
    email: 'careers@globalfinance.com',
    phone: '+91 22 2345 6789',
    website: 'www.globalfinance.com',
    description: 'Premier financial services company with global presence',
    documentsComplete: 100,
    employeeCount: 2500,
    founded: 2010,
  },
  {
    id: 3,
    name: 'HealthCare Plus',
    logo: null,
    industry: 'Healthcare',
    size: 'medium',
    sizeLabel: '51-200',
    location: { city: 'Delhi', state: 'Delhi' },
    status: 'pending',
    jobsPosted: 12,
    activeJobs: 8,
    adminAssigned: null,
    joinDate: '2024-01-20',
    email: 'hr@healthcareplus.com',
    phone: '+91 11 3456 7890',
    website: 'www.healthcareplus.com',
    description: 'Multi-specialty healthcare provider with modern facilities',
    documentsComplete: 85,
    employeeCount: 120,
    founded: 2020,
  },
  {
    id: 4,
    name: 'Manufacturing Excellence Ltd',
    logo: null,
    industry: 'Manufacturing',
    size: 'large',
    sizeLabel: '201-1000',
    location: { city: 'Pune', state: 'Maharashtra' },
    status: 'verified',
    jobsPosted: 34,
    activeJobs: 15,
    adminAssigned: 'Amit Patel',
    joinDate: '2023-03-10',
    email: 'recruitment@mfgexcellence.com',
    phone: '+91 20 4567 8901',
    website: 'www.mfgexcellence.com',
    description: 'ISO certified manufacturing company specializing in automotive parts',
    documentsComplete: 100,
    employeeCount: 680,
    founded: 2012,
  },
  {
    id: 5,
    name: 'EduTech Academy',
    logo: null,
    industry: 'Education',
    size: 'small',
    sizeLabel: '11-50',
    location: { city: 'Hyderabad', state: 'Telangana' },
    status: 'hold',
    jobsPosted: 8,
    activeJobs: 3,
    adminAssigned: null,
    joinDate: '2024-01-05',
    email: 'info@edutech.com',
    phone: '+91 40 2345 6789',
    website: 'www.edutech.com',
    description: 'Online education platform for competitive exam preparation',
    documentsComplete: 70,
    employeeCount: 35,
    founded: 2021,
  },
  {
    id: 6,
    name: 'E-Shop India',
    logo: null,
    industry: 'E-commerce',
    size: 'medium',
    sizeLabel: '51-200',
    location: { city: 'Bangalore', state: 'Karnataka' },
    status: 'verified',
    jobsPosted: 28,
    activeJobs: 11,
    adminAssigned: 'Sneha Reddy',
    joinDate: '2023-06-15',
    email: 'careers@eshopindia.com',
    phone: '+91 80 3456 7890',
    website: 'www.eshopindia.com',
    description: 'Fast-growing e-commerce platform for electronics and gadgets',
    documentsComplete: 100,
    employeeCount: 180,
    founded: 2019,
  },
  {
    id: 7,
    name: 'Consulting Partners LLP',
    logo: null,
    industry: 'Consulting',
    size: 'medium',
    sizeLabel: '51-200',
    location: { city: 'Gurgaon', state: 'Haryana' },
    status: 'rejected',
    jobsPosted: 0,
    activeJobs: 0,
    adminAssigned: null,
    joinDate: '2024-01-10',
    email: 'info@consultingpartners.com',
    phone: '+91 124 4567 8901',
    website: 'www.consultingpartners.com',
    description: 'Management consulting firm specializing in digital transformation',
    documentsComplete: 45,
    employeeCount: 0,
    founded: 2023,
  },
  {
    id: 8,
    name: 'Real Estate Developers',
    logo: null,
    industry: 'Real Estate',
    size: 'large',
    sizeLabel: '201-1000',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    status: 'verified',
    jobsPosted: 19,
    activeJobs: 7,
    adminAssigned: 'Vikram Singh',
    joinDate: '2023-02-28',
    email: 'hr@realestate.com',
    phone: '+91 22 3456 7890',
    website: 'www.realestate.com',
    description: 'Premium real estate development company with 20+ years experience',
    documentsComplete: 100,
    employeeCount: 320,
    founded: 2005,
  },
  {
    id: 9,
    name: 'Media Productions House',
    logo: null,
    industry: 'Media & Entertainment',
    size: 'small',
    sizeLabel: '11-50',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    status: 'pending',
    jobsPosted: 5,
    activeJobs: 2,
    adminAssigned: null,
    joinDate: '2024-01-18',
    email: 'contact@mediahouse.com',
    phone: '+91 22 4567 8901',
    website: 'www.mediahouse.com',
    description: 'Creative production house for films, ads, and digital content',
    documentsComplete: 90,
    employeeCount: 42,
    founded: 2018,
  },
  {
    id: 10,
    name: 'Hospitality Services Ltd',
    logo: null,
    industry: 'Hospitality',
    size: 'large',
    sizeLabel: '201-1000',
    location: { city: 'Goa', state: 'Goa' },
    status: 'verified',
    jobsPosted: 56,
    activeJobs: 18,
    adminAssigned: 'Anjali Gupta',
    joinDate: '2022-09-12',
    email: 'careers@hospitalityservices.com',
    phone: '+91 832 2345 6789',
    website: 'www.hospitalityservices.com',
    description: 'Chain of luxury hotels and resorts across India',
    documentsComplete: 100,
    employeeCount: 890,
    founded: 2008,
  },
  {
    id: 11,
    name: 'Retail Chain Stores',
    logo: null,
    industry: 'Retail',
    size: 'enterprise',
    sizeLabel: '1000+',
    location: { city: 'Chennai', state: 'Tamil Nadu' },
    status: 'verified',
    jobsPosted: 89,
    activeJobs: 34,
    adminAssigned: 'Ravi Kumar',
    joinDate: '2023-04-20',
    email: 'hr@retailchain.com',
    phone: '+91 44 2345 6789',
    website: 'www.retailchain.com',
    description: 'National retail chain with 200+ stores across India',
    documentsComplete: 100,
    employeeCount: 3200,
    founded: 2000,
  },
  {
    id: 12,
    name: 'Telecom Solutions Provider',
    logo: null,
    industry: 'Telecommunications',
    size: 'large',
    sizeLabel: '201-1000',
    location: { city: 'Noida', state: 'Uttar Pradesh' },
    status: 'hold',
    jobsPosted: 15,
    activeJobs: 6,
    adminAssigned: null,
    joinDate: '2024-01-12',
    email: 'careers@telecomsolutions.com',
    phone: '+91 120 4567 8901',
    website: 'www.telecomsolutions.com',
    description: 'Enterprise telecom solutions and network infrastructure provider',
    documentsComplete: 75,
    employeeCount: 420,
    founded: 2016,
  },
  {
    id: 13,
    name: 'StartUp Innovations',
    logo: null,
    industry: 'IT & Software',
    size: 'startup',
    sizeLabel: '1-10',
    location: { city: 'Bangalore', state: 'Karnataka' },
    status: 'pending',
    jobsPosted: 3,
    activeJobs: 2,
    adminAssigned: null,
    joinDate: '2024-01-22',
    email: 'team@startupinnovations.com',
    phone: '+91 80 5678 9012',
    website: 'www.startupinnovations.com',
    description: 'Innovative startup building AI-powered marketing tools',
    documentsComplete: 60,
    employeeCount: 8,
    founded: 2023,
  },
  {
    id: 14,
    name: 'Pharma Research Labs',
    logo: null,
    industry: 'Healthcare',
    size: 'medium',
    sizeLabel: '51-200',
    location: { city: 'Ahmedabad', state: 'Gujarat' },
    status: 'verified',
    jobsPosted: 22,
    activeJobs: 9,
    adminAssigned: 'Neha Joshi',
    joinDate: '2023-07-08',
    email: 'hr@pharmaresearch.com',
    phone: '+91 79 2345 6789',
    website: 'www.pharmaresearch.com',
    description: 'Pharmaceutical research and development company',
    documentsComplete: 100,
    employeeCount: 145,
    founded: 2014,
  },
  {
    id: 15,
    name: 'Digital Marketing Agency',
    logo: null,
    industry: 'Consulting',
    size: 'small',
    sizeLabel: '11-50',
    location: { city: 'Pune', state: 'Maharashtra' },
    status: 'verified',
    jobsPosted: 11,
    activeJobs: 5,
    adminAssigned: 'Arjun Nair',
    joinDate: '2023-09-25',
    email: 'contact@digitalagency.com',
    phone: '+91 20 3456 7890',
    website: 'www.digitalagency.com',
    description: 'Full-service digital marketing agency for startups and SMEs',
    documentsComplete: 100,
    employeeCount: 28,
    founded: 2020,
  },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const verified = companies.filter(c => c.status === 'verified').length;
  const pending = companies.filter(c => c.status === 'pending').length;
  const hold = companies.filter(c => c.status === 'hold').length;
  const rejected = companies.filter(c => c.status === 'rejected').length;
  
  const thisMonth = companies.filter(c => {
    const joinDate = new Date(c.joinDate);
    const now = new Date();
    return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
  }).length;

  return { total, verified, pending, hold, rejected, thisMonth };
};

// ============================================================
// COMPANY DETAILS DIALOG
// ============================================================

const CompanyDetailsDialog = ({ open, onClose, company }) => {
  const [tabValue, setTabValue] = useState(0);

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
            <Avatar sx={{ bgcolor: '#667eea', width: 56, height: 56 }}>
              <BusinessIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {company.industry} • {company.sizeLabel} employees
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <StatusBadge label={company.status.toUpperCase()} status={company.status} size="small" />
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 48 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Documents" />
          <Tab label="Activity" />
        </Tabs>

        {/* Tab 1: Overview */}
        {tabValue === 0 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Company Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Industry
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.industry}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Company Size
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.sizeLabel} employees
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Founded
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.founded}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Location
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.location.city}, {company.location.state}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Join Date
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {new Date(company.joinDate).toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Total Employees
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.employeeCount}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Contact Information
              </Typography>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <EmailIcon sx={{ fontSize: 20, color: '#667eea', mr: 2 }} />
                  <ListItemText
                    primary={company.email}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.9rem' } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <PhoneIcon sx={{ fontSize: 20, color: '#8b5cf6', mr: 2 }} />
                  <ListItemText
                    primary={company.phone}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.9rem' } }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <WebsiteIcon sx={{ fontSize: 20, color: '#22c55e', mr: 2 }} />
                  <ListItemText
                    primary={company.website}
                    primaryTypographyProps={{ sx: { color: '#fff', fontSize: '0.9rem' } }}
                  />
                </ListItem>
              </List>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Activity Metrics
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {company.jobsPosted}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Total Jobs
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {company.activeJobs}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Active Jobs
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(139, 92, 246, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                      {company.employeeCount}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Employees
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(251, 191, 36, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                      {company.documentsComplete}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Documents
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Tab 2: Documents */}
        {tabValue === 1 && (
          <Box>
            <Alert
              severity={company.documentsComplete === 100 ? 'success' : 'warning'}
              sx={{
                mb: 3,
                bgcolor: company.documentsComplete === 100 
                  ? 'rgba(34, 197, 94, 0.1)' 
                  : 'rgba(251, 191, 36, 0.1)',
                color: company.documentsComplete === 100 ? '#22c55e' : '#fbbf24',
                border: `1px solid ${company.documentsComplete === 100 ? '#22c55e' : '#fbbf24'}`,
                '& .MuiAlert-icon': { 
                  color: company.documentsComplete === 100 ? '#22c55e' : '#fbbf24' 
                },
              }}
            >
              Documents Completion: <strong>{company.documentsComplete}%</strong>
            </Alert>

            <Box sx={{ mb: 2 }}>
              <LinearProgress
                variant="determinate"
                value={company.documentsComplete}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,0.1)',
                  '& .MuiLinearProgress-bar': {
                    bgcolor: company.documentsComplete === 100 ? '#22c55e' : '#fbbf24',
                    borderRadius: 4,
                  },
                }}
              />
            </Box>

            <List>
              {[
                { name: 'Company Registration Certificate', status: 'verified' },
                { name: 'GST Certificate', status: 'verified' },
                { name: 'PAN Card', status: 'verified' },
                { name: 'Address Proof', status: company.documentsComplete === 100 ? 'verified' : 'pending' },
                { name: 'Bank Account Details', status: company.documentsComplete === 100 ? 'verified' : 'pending' },
                { name: 'Director ID Proof', status: 'verified' },
                { name: 'Office Photos', status: company.documentsComplete >= 85 ? 'verified' : 'pending' },
              ].map((doc, index) => (
                <ListItem
                  key={index}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.05)',
                    borderRadius: 2,
                    mb: 1,
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <DocIcon sx={{ fontSize: 20, color: '#667eea', mr: 2 }} />
                  <ListItemText
                    primary={doc.name}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 500 } }}
                  />
                  <Chip
                    label={doc.status === 'verified' ? 'Verified' : 'Pending'}
                    size="small"
                    sx={{
                      bgcolor: doc.status === 'verified' 
                        ? 'rgba(34, 197, 94, 0.2)' 
                        : 'rgba(251, 191, 36, 0.2)',
                      color: doc.status === 'verified' ? '#22c55e' : '#fbbf24',
                      border: `1px solid ${doc.status === 'verified' ? '#22c55e' : '#fbbf24'}`,
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}

        {/* Tab 3: Activity */}
        {tabValue === 2 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Recent Activity
              </Typography>
              <List>
                <ListItem>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    • Posted {company.activeJobs} active job openings
                  </Typography>
                </ListItem>
                <ListItem>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    • Total {company.jobsPosted} jobs posted since joining
                  </Typography>
                </ListItem>
                <ListItem>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    • Joined platform on {new Date(company.joinDate).toLocaleDateString()}
                  </Typography>
                </ListItem>
                {company.adminAssigned && (
                  <ListItem>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                      • Admin assigned: {company.adminAssigned}
                    </Typography>
                  </ListItem>
                )}
              </List>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Company Description
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                {company.description}
              </Typography>
            </InfoCard>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        {company.status === 'pending' && (
          <Button
            variant="contained"
            startIcon={<VerifyIcon />}
            sx={{
              background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
            }}
          >
            Verify Company
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const AllCompanies = () => {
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
    status: 'all',
    industry: 'all',
    size: 'all',
    location: 'all',
  });

  const stats = calculateStats(mockCompanies);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockCompanies.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower) ||
        company.email.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.status !== 'all' && company.status !== filters.status) return false;
      if (filters.industry !== 'all' && company.industry !== filters.industry) return false;
      if (filters.size !== 'all' && company.size !== filters.size) return false;
      if (filters.location !== 'all' && company.location.city !== filters.location) return false;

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

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredCompanies.length} companies to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get unique locations
  const uniqueLocations = [...new Set(mockCompanies.map(c => c.location.city))];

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
                  Total Companies
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <BusinessIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Verified
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.verified}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <VerifiedIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Pending
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.pending}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <PendingIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  On Hold
                </Typography>
                <Typography variant="h4" sx={{ color: '#f97316', fontWeight: 700 }}>
                  {stats.hold}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(249, 115, 22, 0.2)', width: 56, height: 56 }}>
                <OnHoldIcon sx={{ color: '#f97316', fontSize: 28 }} />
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
                  Rejected
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.rejected}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <RejectedIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  This Month
                </Typography>
                <Typography variant="h4" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                  {stats.thisMonth}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(139, 92, 246, 0.2)', width: 56, height: 56 }}>
                <CalendarIcon sx={{ color: '#8b5cf6', fontSize: 28 }} />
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
          placeholder="Search companies by name, industry, location..."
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
        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Status</InputLabel>
            <StyledSelect
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              label="Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="verified" sx={{ color: '#fff' }}>Verified</MenuItem>
              <MenuItem value="pending" sx={{ color: '#fff' }}>Pending</MenuItem>
              <MenuItem value="hold" sx={{ color: '#fff' }}>On Hold</MenuItem>
              <MenuItem value="rejected" sx={{ color: '#fff' }}>Rejected</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Industry</InputLabel>
            <StyledSelect
              value={filters.industry}
              onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
              label="Industry"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Industries</MenuItem>
              {industries.map((ind) => (
                <MenuItem key={ind} value={ind} sx={{ color: '#fff' }}>
                  {ind}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Company Size</InputLabel>
            <StyledSelect
              value={filters.size}
              onChange={(e) => setFilters({ ...filters, size: e.target.value })}
              label="Company Size"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Sizes</MenuItem>
              {companySizes.map((size) => (
                <MenuItem key={size.id} value={size.id} sx={{ color: '#fff' }}>
                  {size.label}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Location</InputLabel>
            <StyledSelect
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              label="Location"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Locations</MenuItem>
              {uniqueLocations.map((loc) => (
                <MenuItem key={loc} value={loc} sx={{ color: '#fff' }}>
                  {loc}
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
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                size="small"
                startIcon={<VerifyIcon />}
                sx={{
                  color: '#22c55e',
                  borderColor: '#22c55e',
                  '&:hover': { borderColor: '#16a34a', background: 'rgba(34, 197, 94, 0.1)' },
                }}
                variant="outlined"
              >
                Verify Selected
              </Button>
              <Button
                size="small"
                startIcon={<HoldIcon />}
                sx={{
                  color: '#f97316',
                  borderColor: '#f97316',
                  '&:hover': { borderColor: '#ea580c', background: 'rgba(249, 115, 22, 0.1)' },
                }}
                variant="outlined"
              >
                Put On Hold
              </Button>
              <Button
                size="small"
                startIcon={<DeleteIcon />}
                sx={{
                  color: '#ef4444',
                  borderColor: '#ef4444',
                  '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
                }}
                variant="outlined"
              >
                Delete
              </Button>
            </Box>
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
              <TableCell sx={{ fontWeight: 600 }}>Industry</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Size</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobs</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Admin</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Join Date</TableCell>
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
                        {company.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {company.industry}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {company.sizeLabel}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {company.location.city}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {company.location.state}
                  </Typography>
                </TableCell>
                <TableCell>
                  <StatusBadge label={company.status.toUpperCase()} status={company.status} size="small" />
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {company.activeJobs} active
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {company.jobsPosted} total
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: company.adminAssigned ? '#fff' : 'rgba(255,255,255,0.5)' }}>
                    {company.adminAssigned || 'Not Assigned'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(company.joinDate).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(company)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <ActionButton size="small">
                        <EditIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    {company.status === 'pending' && (
                      <Tooltip title="Verify">
                        <ActionButton size="small">
                          <VerifyIcon fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                    )}
                    {!company.adminAssigned && (
                      <Tooltip title="Assign Admin">
                        <ActionButton size="small">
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
          <Grid item xs={12} sm={6} md={4} lg={3} key={company.id}>
            <GridCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Checkbox
                  checked={selected.includes(company.id)}
                  onChange={() => handleSelectOne(company.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <StatusBadge label={company.status.toUpperCase()} status={company.status} size="small" />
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
                <Chip
                  label={company.sizeLabel}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(139, 92, 246, 0.2)',
                    color: '#8b5cf6',
                    border: '1px solid #8b5cf6',
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                  <LocationIcon sx={{ fontSize: 12 }} /> {company.location.city}, {company.location.state}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                  <EmailIcon sx={{ fontSize: 12 }} /> {company.email}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <PhoneIcon sx={{ fontSize: 12 }} /> {company.phone}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Active Jobs
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                    {company.activeJobs}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Total Jobs
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 700 }}>
                    {company.jobsPosted}
                  </Typography>
                </Box>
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
          All Companies
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Master directory of all companies on the platform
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

export default AllCompanies;