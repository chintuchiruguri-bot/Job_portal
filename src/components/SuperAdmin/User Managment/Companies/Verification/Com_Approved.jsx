/**
 * ============================================================
 * ✅ APPROVED COMPANIES - SUPER ADMIN PAGE
 * ============================================================
 * Successfully verified and active companies:
 * - Performance metrics (jobs, applications, success rate)
 * - Activity tracking (active vs inactive)
 * - Premium tier indicators
 * - Engagement score (0-100%)
 * - Top performers dashboard
 * - Subscription plan display
 * - Suspend/Reactivate actions
 * - View jobs and applications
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
  Badge,
  Tabs,
  Tab,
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
  Block as SuspendIcon,
  TrendingUp as TrendingIcon,
  TrendingDown as InactiveIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  EventNote as CalendarIcon,
  VerifiedUser as VerifiedIcon,
  Star as StarIcon,
  Diamond as DiamondIcon,
  CardMembership as PremiumIcon,
  WorkOutline as JobsIcon,
  People as ApplicationsIcon,
  CheckCircle as SuccessIcon,
  Schedule as TimeIcon,
  AdminPanelSettings as AdminIcon,
  Language as WebsiteIcon,
  Category as IndustryIcon,
  Assignment as AssignmentIcon,
  Celebration as FeaturedIcon,
  Speed as EngagementIcon,
  PersonAdd as AssignAdminIcon,
  Assessment as AnalyticsIcon,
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

const TierBadge = styled(Chip)(({ tier }) => {
  const tierColors = {
    premium: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
    featured: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    free: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
  };

  const colors = tierColors[tier] || tierColors.free;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const ActivityBadge = styled(Chip)(({ activity }) => {
  const activityColors = {
    active: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    inactive: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
  };

  const colors = activityColors[activity] || activityColors.inactive;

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
// MOCK DATA - APPROVED COMPANIES
// ============================================================

const mockApprovedCompanies = [
  {
    id: 1,
    name: 'Tech Innovations Pvt Ltd',
    industry: 'IT & Software',
    size: '201-1000',
    location: { city: 'Bangalore', state: 'Karnataka' },
    email: 'hr@techinnovations.com',
    phone: '+91 80 4567 8901',
    website: 'www.techinnovations.com',
    approvedDate: '2023-01-15',
    tier: 'premium',
    activity: 'active',
    jobsPosted: 45,
    activeJobs: 12,
    totalApplications: 1250,
    responseRate: 92,
    successRate: 68,
    engagementScore: 94,
    lastJobPosted: '2024-01-20',
    adminAssigned: 'Rahul Sharma',
    employeeCount: 450,
    founded: 2015,
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Global Finance Solutions',
    industry: 'Finance & Banking',
    size: '1000+',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    email: 'careers@globalfinance.com',
    phone: '+91 22 2345 6789',
    website: 'www.globalfinance.com',
    approvedDate: '2022-11-20',
    tier: 'premium',
    activity: 'active',
    jobsPosted: 67,
    activeJobs: 23,
    totalApplications: 2890,
    responseRate: 88,
    successRate: 72,
    engagementScore: 98,
    lastJobPosted: '2024-01-22',
    adminAssigned: 'Priya Mehta',
    employeeCount: 2500,
    founded: 2010,
    isFeatured: true,
  },
  {
    id: 4,
    name: 'Manufacturing Excellence Ltd',
    industry: 'Manufacturing',
    size: '201-1000',
    location: { city: 'Pune', state: 'Maharashtra' },
    email: 'recruitment@mfgexcellence.com',
    phone: '+91 20 4567 8901',
    website: 'www.mfgexcellence.com',
    approvedDate: '2023-03-10',
    tier: 'featured',
    activity: 'active',
    jobsPosted: 34,
    activeJobs: 15,
    totalApplications: 890,
    responseRate: 85,
    successRate: 65,
    engagementScore: 87,
    lastJobPosted: '2024-01-21',
    adminAssigned: 'Amit Patel',
    employeeCount: 680,
    founded: 2012,
    isFeatured: false,
  },
  {
    id: 6,
    name: 'E-Shop India',
    industry: 'E-commerce',
    size: '51-200',
    location: { city: 'Bangalore', state: 'Karnataka' },
    email: 'careers@eshopindia.com',
    phone: '+91 80 3456 7890',
    website: 'www.eshopindia.com',
    approvedDate: '2023-06-15',
    tier: 'free',
    activity: 'active',
    jobsPosted: 28,
    activeJobs: 11,
    totalApplications: 654,
    responseRate: 76,
    successRate: 58,
    engagementScore: 74,
    lastJobPosted: '2024-01-19',
    adminAssigned: 'Sneha Reddy',
    employeeCount: 180,
    founded: 2019,
    isFeatured: false,
  },
  {
    id: 8,
    name: 'Real Estate Developers',
    industry: 'Real Estate',
    size: '201-1000',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    email: 'hr@realestate.com',
    phone: '+91 22 3456 7890',
    website: 'www.realestate.com',
    approvedDate: '2023-02-28',
    tier: 'premium',
    activity: 'inactive',
    jobsPosted: 19,
    activeJobs: 0,
    totalApplications: 456,
    responseRate: 45,
    successRate: 42,
    engagementScore: 38,
    lastJobPosted: '2023-12-10',
    adminAssigned: 'Vikram Singh',
    employeeCount: 320,
    founded: 2005,
    isFeatured: false,
  },
  {
    id: 10,
    name: 'Hospitality Services Ltd',
    industry: 'Hospitality',
    size: '201-1000',
    location: { city: 'Goa', state: 'Goa' },
    email: 'careers@hospitalityservices.com',
    phone: '+91 832 2345 6789',
    website: 'www.hospitalityservices.com',
    approvedDate: '2022-09-12',
    tier: 'featured',
    activity: 'active',
    jobsPosted: 56,
    activeJobs: 18,
    totalApplications: 1680,
    responseRate: 82,
    successRate: 61,
    engagementScore: 89,
    lastJobPosted: '2024-01-23',
    adminAssigned: 'Anjali Gupta',
    employeeCount: 890,
    founded: 2008,
    isFeatured: false,
  },
  {
    id: 11,
    name: 'Retail Chain Stores',
    industry: 'Retail',
    size: '1000+',
    location: { city: 'Chennai', state: 'Tamil Nadu' },
    email: 'hr@retailchain.com',
    phone: '+91 44 2345 6789',
    website: 'www.retailchain.com',
    approvedDate: '2023-04-20',
    tier: 'premium',
    activity: 'active',
    jobsPosted: 89,
    activeJobs: 34,
    totalApplications: 3450,
    responseRate: 90,
    successRate: 75,
    engagementScore: 96,
    lastJobPosted: '2024-01-24',
    adminAssigned: 'Ravi Kumar',
    employeeCount: 3200,
    founded: 2000,
    isFeatured: true,
  },
  {
    id: 14,
    name: 'Pharma Research Labs',
    industry: 'Healthcare',
    size: '51-200',
    location: { city: 'Ahmedabad', state: 'Gujarat' },
    email: 'hr@pharmaresearch.com',
    phone: '+91 79 2345 6789',
    website: 'www.pharmaresearch.com',
    approvedDate: '2023-07-08',
    tier: 'free',
    activity: 'active',
    jobsPosted: 22,
    activeJobs: 9,
    totalApplications: 512,
    responseRate: 71,
    successRate: 55,
    engagementScore: 68,
    lastJobPosted: '2024-01-18',
    adminAssigned: 'Neha Joshi',
    employeeCount: 145,
    founded: 2014,
    isFeatured: false,
  },
  {
    id: 15,
    name: 'Digital Marketing Agency',
    industry: 'Consulting',
    size: '11-50',
    location: { city: 'Pune', state: 'Maharashtra' },
    email: 'contact@digitalagency.com',
    phone: '+91 20 3456 7890',
    website: 'www.digitalagency.com',
    approvedDate: '2023-09-25',
    tier: 'free',
    activity: 'inactive',
    jobsPosted: 11,
    activeJobs: 0,
    totalApplications: 234,
    responseRate: 52,
    successRate: 48,
    engagementScore: 42,
    lastJobPosted: '2023-11-30',
    adminAssigned: 'Arjun Nair',
    employeeCount: 28,
    founded: 2020,
    isFeatured: false,
  },
  {
    id: 16,
    name: 'Cloud Solutions Provider',
    industry: 'IT & Software',
    size: '51-200',
    location: { city: 'Hyderabad', state: 'Telangana' },
    email: 'jobs@cloudsolutions.com',
    phone: '+91 40 4567 8901',
    website: 'www.cloudsolutions.com',
    approvedDate: '2023-05-18',
    tier: 'featured',
    activity: 'active',
    jobsPosted: 38,
    activeJobs: 14,
    totalApplications: 980,
    responseRate: 84,
    successRate: 62,
    engagementScore: 86,
    lastJobPosted: '2024-01-22',
    adminAssigned: 'Karthik Reddy',
    employeeCount: 165,
    founded: 2017,
    isFeatured: false,
  },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const thisMonth = companies.filter(c => {
    const approvedDate = new Date(c.approvedDate);
    const now = new Date();
    return approvedDate.getMonth() === now.getMonth() && approvedDate.getFullYear() === now.getFullYear();
  }).length;
  const active = companies.filter(c => c.activity === 'active').length;
  const inactive = companies.filter(c => c.activity === 'inactive').length;
  const premium = companies.filter(c => c.tier === 'premium').length;
  const avgEngagement = Math.round(companies.reduce((sum, c) => sum + c.engagementScore, 0) / total);

  return { total, thisMonth, active, inactive, premium, avgEngagement };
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
              <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                <TierBadge label={company.tier.toUpperCase()} tier={company.tier} size="small" />
                <ActivityBadge label={company.activity.toUpperCase()} activity={company.activity} size="small" />
                {company.isFeatured && (
                  <Chip
                    icon={<StarIcon sx={{ fontSize: 14 }} />}
                    label="FEATURED"
                    size="small"
                    sx={{
                      bgcolor: 'rgba(251, 191, 36, 0.2)',
                      color: '#fbbf24',
                      border: '1px solid #fbbf24',
                      fontWeight: 600,
                    }}
                  />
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
          <Tab label="Performance" />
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
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <IndustryIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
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
                    <ListItem sx={{ px: 0 }}>
                      <CalendarIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                      <ListItemText
                        primary="Approved Date"
                        secondary={new Date(company.approvedDate).toLocaleDateString()}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                      />
                    </ListItem>
                  </List>
                </Grid>
                <Grid item xs={12} md={6}>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <EmailIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                      <ListItemText
                        primary="Email"
                        secondary={company.email}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <PhoneIcon sx={{ fontSize: 18, color: '#f97316', mr: 1.5 }} />
                      <ListItemText
                        primary="Phone"
                        secondary={company.phone}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <WebsiteIcon sx={{ fontSize: 18, color: '#ef4444', mr: 1.5 }} />
                      <ListItemText
                        primary="Website"
                        secondary={company.website}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                      />
                    </ListItem>
                  </List>
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Quick Stats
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
                      {company.totalApplications}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Applications
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(251, 191, 36, 0.1)', borderRadius: 2 }}>
                    <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                      {company.employeeCount}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Employees
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Tab 2: Performance */}
        {tabValue === 1 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Engagement Score
              </Typography>
              <Box sx={{ mb: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography variant="h3" sx={{ color: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444', fontWeight: 700 }}>
                    {company.engagementScore}%
                  </Typography>
                  <Chip
                    label={company.engagementScore >= 80 ? 'Excellent' : company.engagementScore >= 60 ? 'Good' : 'Needs Improvement'}
                    sx={{
                      bgcolor: company.engagementScore >= 80 ? 'rgba(34, 197, 94, 0.2)' : company.engagementScore >= 60 ? 'rgba(251, 191, 36, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444',
                      border: `1px solid ${company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444'}`,
                      fontWeight: 600,
                    }}
                  />
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={company.engagementScore}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444',
                      borderRadius: 5,
                    },
                  }}
                />
              </Box>
            </InfoCard>

            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Performance Metrics
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Response Rate
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                        {company.responseRate}%
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={company.responseRate}
                        sx={{
                          flex: 1,
                          height: 6,
                          borderRadius: 3,
                          bgcolor: 'rgba(255,255,255,0.1)',
                          '& .MuiLinearProgress-bar': { bgcolor: '#22c55e', borderRadius: 3 },
                        }}
                      />
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Success Rate
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 700 }}>
                        {company.successRate}%
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={company.successRate}
                        sx={{
                          flex: 1,
                          height: 6,
                          borderRadius: 3,
                          bgcolor: 'rgba(255,255,255,0.1)',
                          '& .MuiLinearProgress-bar': { bgcolor: '#667eea', borderRadius: 3 },
                        }}
                      />
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Total Applications Received
                    </Typography>
                    <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {company.totalApplications.toLocaleString()}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Subscription Details
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: company.tier === 'premium' ? '#8b5cf6' : company.tier === 'featured' ? '#fbbf24' : '#9ca3af', width: 48, height: 48 }}>
                  {company.tier === 'premium' ? <DiamondIcon /> : company.tier === 'featured' ? <StarIcon /> : <PremiumIcon />}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                    {company.tier === 'premium' ? 'Premium Plan' : company.tier === 'featured' ? 'Featured Plan' : 'Free Plan'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    {company.tier === 'premium' ? 'Full platform access with priority support' : 
                     company.tier === 'featured' ? 'Enhanced visibility and premium features' : 
                     'Basic platform access'}
                  </Typography>
                </Box>
              </Box>
            </InfoCard>
          </Box>
        )}

        {/* Tab 3: Activity */}
        {tabValue === 2 && (
          <Box>
            <Alert
              severity={company.activity === 'active' ? 'success' : 'warning'}
              sx={{
                mb: 3,
                bgcolor: company.activity === 'active' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(156, 163, 175, 0.1)',
                color: company.activity === 'active' ? '#22c55e' : '#9ca3af',
                border: `1px solid ${company.activity === 'active' ? '#22c55e' : '#9ca3af'}`,
                '& .MuiAlert-icon': { color: company.activity === 'active' ? '#22c55e' : '#9ca3af' },
              }}
            >
              Company is currently <strong>{company.activity}</strong>
              {company.activity === 'active' && ' and actively posting jobs'}
              {company.activity === 'inactive' && ' with no recent job postings'}
            </Alert>

            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Recent Activity
              </Typography>
              <List>
                <ListItem>
                  <JobsIcon sx={{ color: '#667eea', mr: 2 }} />
                  <ListItemText
                    primary="Last Job Posted"
                    secondary={new Date(company.lastJobPosted).toLocaleDateString()}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                <ListItem>
                  <ApplicationsIcon sx={{ color: '#8b5cf6', mr: 2 }} />
                  <ListItemText
                    primary="Total Applications"
                    secondary={`${company.totalApplications} applications received`}
                    primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                    secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                  />
                </ListItem>
                {company.adminAssigned && (
                  <ListItem>
                    <AdminIcon sx={{ color: '#22c55e', mr: 2 }} />
                    <ListItemText
                      primary="Account Manager"
                      secondary={company.adminAssigned}
                      primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                      secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                    />
                  </ListItem>
                )}
              </List>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Platform Usage
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 1 }}>
                • {company.jobsPosted} total jobs posted since joining
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 1 }}>
                • {company.activeJobs} jobs currently active
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                • Member since {new Date(company.approvedDate).toLocaleDateString()}
              </Typography>
            </InfoCard>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        {company.activity === 'active' && (
          <Button
            variant="outlined"
            startIcon={<SuspendIcon />}
            sx={{
              borderColor: '#ef4444',
              color: '#ef4444',
              '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
            }}
          >
            Suspend Company
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const ApprovedCompanies = () => {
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
    industry: 'all',
    tier: 'all',
    activity: 'all',
  });

  const stats = calculateStats(mockApprovedCompanies);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockApprovedCompanies.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower) ||
        company.email.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.industry !== 'all' && company.industry !== filters.industry) return false;
      if (filters.tier !== 'all' && company.tier !== filters.tier) return false;
      if (filters.activity !== 'all' && company.activity !== filters.activity) return false;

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
    console.log(`Exporting ${filteredCompanies.length} companies to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get unique industries
  const uniqueIndustries = [...new Set(mockApprovedCompanies.map(c => c.industry))];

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
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.total}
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
                  Approved This Month
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.thisMonth}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <CalendarIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Active Companies
                </Typography>
                <Typography variant="h4" sx={{ color: '#4ade80', fontWeight: 700 }}>
                  {stats.active}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(74, 222, 128, 0.2)', width: 56, height: 56 }}>
                <TrendingIcon sx={{ color: '#4ade80', fontSize: 28 }} />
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
                  Inactive
                </Typography>
                <Typography variant="h4" sx={{ color: '#9ca3af', fontWeight: 700 }}>
                  {stats.inactive}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(156, 163, 175, 0.2)', width: 56, height: 56 }}>
                <InactiveIcon sx={{ color: '#9ca3af', fontSize: 28 }} />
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
                  Premium Tier
                </Typography>
                <Typography variant="h4" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                  {stats.premium}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(139, 92, 246, 0.2)', width: 56, height: 56 }}>
                <DiamondIcon sx={{ color: '#8b5cf6', fontSize: 28 }} />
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
                  Avg Engagement
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.avgEngagement}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <EngagementIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Industry</InputLabel>
            <StyledSelect
              value={filters.industry}
              onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
              label="Industry"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Industries</MenuItem>
              {uniqueIndustries.map((ind) => (
                <MenuItem key={ind} value={ind} sx={{ color: '#fff' }}>
                  {ind}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Subscription Tier</InputLabel>
            <StyledSelect
              value={filters.tier}
              onChange={(e) => setFilters({ ...filters, tier: e.target.value })}
              label="Subscription Tier"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Tiers</MenuItem>
              <MenuItem value="premium" sx={{ color: '#fff' }}>Premium</MenuItem>
              <MenuItem value="featured" sx={{ color: '#fff' }}>Featured</MenuItem>
              <MenuItem value="free" sx={{ color: '#fff' }}>Free</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Activity Status</InputLabel>
            <StyledSelect
              value={filters.activity}
              onChange={(e) => setFilters({ ...filters, activity: e.target.value })}
              label="Activity Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="active" sx={{ color: '#fff' }}>Active</MenuItem>
              <MenuItem value="inactive" sx={{ color: '#fff' }}>Inactive</MenuItem>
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
                startIcon={<EmailIcon />}
                sx={{
                  color: '#667eea',
                  borderColor: '#667eea',
                  '&:hover': { borderColor: '#5568d3', background: 'rgba(102, 126, 234, 0.1)' },
                }}
                variant="outlined"
              >
                Send Email
              </Button>
              <Button
                size="small"
                startIcon={<ExportIcon />}
                sx={{
                  color: '#22c55e',
                  borderColor: '#22c55e',
                  '&:hover': { borderColor: '#16a34a', background: 'rgba(34, 197, 94, 0.1)' },
                }}
                variant="outlined"
              >
                Export Selected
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
              <TableCell sx={{ fontWeight: 600 }}>Tier</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Activity</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobs</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Applications</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Engagement</TableCell>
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
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {company.name}
                        </Typography>
                        {company.isFeatured && (
                          <StarIcon sx={{ fontSize: 16, color: '#fbbf24' }} />
                        )}
                      </Box>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {company.industry}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <TierBadge label={company.tier.toUpperCase()} tier={company.tier} size="small" />
                </TableCell>
                <TableCell>
                  <ActivityBadge label={company.activity.toUpperCase()} activity={company.activity} size="small" />
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.activeJobs} active
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {company.jobsPosted} total
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#8b5cf6', fontWeight: 600 }}>
                    {company.totalApplications.toLocaleString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444',
                        fontWeight: 600 
                      }}
                    >
                      {company.engagementScore}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={company.engagementScore}
                      sx={{
                        mt: 0.5,
                        height: 4,
                        borderRadius: 2,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444',
                          borderRadius: 2,
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(company)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="View Analytics">
                      <ActionButton size="small">
                        <AnalyticsIcon fontSize="small" />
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
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                  <TierBadge label={company.tier.toUpperCase()} tier={company.tier} size="small" />
                  <ActivityBadge label={company.activity.toUpperCase()} activity={company.activity} size="small" />
                  {company.isFeatured && (
                    <Chip
                      icon={<StarIcon sx={{ fontSize: 12 }} />}
                      label="FEATURED"
                      size="small"
                      sx={{
                        bgcolor: 'rgba(251, 191, 36, 0.2)',
                        color: '#fbbf24',
                        border: '1px solid #fbbf24',
                        fontSize: '0.65rem',
                        height: 20,
                      }}
                    />
                  )}
                </Box>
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

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Engagement Score
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444',
                      fontWeight: 700 
                    }}
                  >
                    {company.engagementScore}%
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={company.engagementScore}
                    sx={{
                      flex: 1,
                      height: 6,
                      borderRadius: 3,
                      bgcolor: 'rgba(255,255,255,0.1)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: company.engagementScore >= 80 ? '#22c55e' : company.engagementScore >= 60 ? '#fbbf24' : '#ef4444',
                        borderRadius: 3,
                      },
                    }}
                  />
                </Box>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Grid container spacing={1} sx={{ mb: 2 }}>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {company.activeJobs}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Active Jobs
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                      {company.totalApplications > 999 ? `${(company.totalApplications/1000).toFixed(1)}k` : company.totalApplications}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Applications
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {company.successRate}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Success
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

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
          Approved Companies
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Successfully verified companies and their performance metrics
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

export default ApprovedCompanies;