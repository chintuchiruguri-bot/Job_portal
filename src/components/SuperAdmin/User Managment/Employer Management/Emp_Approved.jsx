/**
 * ============================================================
 * ✅ APPROVED EMPLOYERS - SUPER ADMIN PAGE
 * ============================================================
 * Verified and active employer management:
 * - All approved and verified employers
 * - Job posting statistics and performance
 * - Company rating and review management
 * - Active subscription tracking
 * - Performance metrics and analytics
 * - Revoke approval capabilities
 * - Advanced filtering and sorting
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
  Rating,
  Tab,
  Tabs,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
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
  Business as BusinessIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  CheckCircle as ApprovedIcon,
  Cancel as RevokeIcon,
  Pause as SuspendIcon,
  VerifiedUser as VerifiedIcon,
  Language as WebsiteIcon,
  Domain as DomainIcon,
  Category as IndustryIcon,
  Groups as GroupsIcon,
  TrendingUp as TrendingUpIcon,
  StarRate as StarIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  AdminPanelSettings as AdminIcon,
  Description as DocIcon,
  Security as SecurityIcon,
  Assignment as JobIcon,
  Apartment as CompanyIcon,
  PersonAdd as PersonAddIcon,
  AttachMoney as MoneyIcon,
  History as HistoryIcon,
  Comment as CommentIcon,
  Flag as FlagIcon,
  Report as ReportIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Schedule as ScheduleIcon,
  Verified as BadgeIcon,
  Star as RatingStarIcon,
  AccountBalance as BankIcon,
  Public as PublicIcon,
  Notifications as NotificationIcon,
  CheckCircleOutline as CheckOutlineIcon,
  CardMembership as SubscriptionIcon,
  Assessment as AnalyticsIcon,
  LocalOffer as PricingIcon,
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

const PerformanceBadge = styled(Chip)(({ performance }) => {
  const performanceColors = {
    excellent: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    good: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    average: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    poor: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
  };

  const colors = performanceColors[performance] || performanceColors.average;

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

const StatusIndicator = styled(Box)(() => ({
  width: 6,
  height: '100%',
  background: '#22c55e',
  position: 'absolute',
  left: 0,
  top: 0,
  borderRadius: '16px 0 0 16px',
}));

// ============================================================
// SUBSCRIPTION PLANS & PERFORMANCE LEVELS
// ============================================================

const subscriptionPlans = {
  free: { label: 'Free Plan', color: '#6b7280', icon: '🆓' },
  basic: { label: 'Basic Plan', color: '#3b82f6', icon: '📦' },
  professional: { label: 'Professional', color: '#8b5cf6', icon: '💼' },
  enterprise: { label: 'Enterprise', color: '#f59e0b', icon: '🏢' },
};

const performanceLevels = {
  excellent: { label: 'Excellent', minScore: 90, color: '#22c55e' },
  good: { label: 'Good', minScore: 70, color: '#3b82f6' },
  average: { label: 'Average', minScore: 50, color: '#fbbf24' },
  poor: { label: 'Poor', minScore: 0, color: '#ef4444' },
};

// ============================================================
// MOCK DATA - APPROVED EMPLOYERS
// ============================================================

const mockApprovedEmployers = [
  {
    id: 201,
    companyName: 'TechCorp Solutions',
    logo: null,
    contactPerson: 'Amit Kumar',
    email: 'amit@techcorp.com',
    phone: '+91 98765 11111',
    website: 'www.techcorp.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'large',
    employeeCount: 450,
    foundedYear: 2012,
    approvedOn: '2023-06-20',
    verificationScore: 98,
    rating: 4.8,
    reviewCount: 156,
    subscription: 'enterprise',
    subscriptionExpiry: '2025-06-20',
    jobPostings: {
      active: 28,
      total: 145,
      filled: 102,
      fillRate: 70,
    },
    performance: {
      score: 94,
      level: 'excellent',
      responseTime: '2 hours',
      hiringSuccess: 85,
      candidateSatisfaction: 4.7,
    },
    analytics: {
      totalViews: 45600,
      totalApplications: 2340,
      interviewsConducted: 680,
      hiresMade: 102,
    },
    benefits: ['Health Insurance', 'Stock Options', 'Remote Work', 'Learning Budget', 'Gym Membership'],
    certifications: ['ISO 9001', 'Great Place to Work', 'Top Employer 2024'],
    history: [
      { date: '2023-06-15', action: 'Registration', by: 'System', details: 'Company registered' },
      { date: '2023-06-20', action: 'Verified & Approved', by: 'Senior Admin', details: 'All documents verified' },
      { date: '2023-07-01', action: 'First Job Posted', by: 'Amit Kumar', details: 'Senior Developer role' },
      { date: '2024-01-15', action: 'Upgraded to Enterprise', by: 'Amit Kumar', details: 'Subscription upgraded' },
    ],
  },
  {
    id: 202,
    companyName: 'MediCare Hospitals',
    logo: null,
    contactPerson: 'Dr. Priya Sharma',
    email: 'priya@medicare.in',
    phone: '+91 87654 22222',
    website: 'www.medicare.in',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'Healthcare',
    companySize: 'enterprise',
    employeeCount: 1200,
    foundedYear: 2008,
    approvedOn: '2023-05-10',
    verificationScore: 96,
    rating: 4.6,
    reviewCount: 234,
    subscription: 'enterprise',
    subscriptionExpiry: '2025-05-10',
    jobPostings: {
      active: 45,
      total: 280,
      filled: 198,
      fillRate: 71,
    },
    performance: {
      score: 88,
      level: 'good',
      responseTime: '4 hours',
      hiringSuccess: 78,
      candidateSatisfaction: 4.5,
    },
    analytics: {
      totalViews: 78900,
      totalApplications: 4560,
      interviewsConducted: 1240,
      hiresMade: 198,
    },
    benefits: ['Health Insurance', 'Pension Plan', 'Continuing Education', 'Performance Bonus', 'Housing'],
    certifications: ['JCI Accreditation', 'NABH Certified', 'Best Hospital Award 2023'],
    history: [
      { date: '2023-05-05', action: 'Registration', by: 'System', details: 'Hospital network registered' },
      { date: '2023-05-10', action: 'Verified & Approved', by: 'Senior Admin', details: 'Healthcare verification complete' },
      { date: '2023-05-15', action: 'Premium Listing', by: 'Dr. Priya Sharma', details: 'Featured employer status' },
    ],
  },
  {
    id: 203,
    companyName: 'GreenTech Innovations',
    logo: null,
    contactPerson: 'Rajesh Patel',
    email: 'rajesh@greentech.co.in',
    phone: '+91 76543 33333',
    website: 'www.greentech.co.in',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Energy',
    companySize: 'medium',
    employeeCount: 180,
    foundedYear: 2016,
    approvedOn: '2023-08-15',
    verificationScore: 92,
    rating: 4.4,
    reviewCount: 89,
    subscription: 'professional',
    subscriptionExpiry: '2025-08-15',
    jobPostings: {
      active: 15,
      total: 68,
      filled: 42,
      fillRate: 62,
    },
    performance: {
      score: 76,
      level: 'good',
      responseTime: '6 hours',
      hiringSuccess: 72,
      candidateSatisfaction: 4.3,
    },
    analytics: {
      totalViews: 23400,
      totalApplications: 890,
      interviewsConducted: 234,
      hiresMade: 42,
    },
    benefits: ['Health Insurance', 'Remote Work', 'Stock Options', 'Green Commute'],
    certifications: ['ISO 14001', 'Carbon Neutral Certified'],
    history: [
      { date: '2023-08-10', action: 'Registration', by: 'System', details: 'Green energy company' },
      { date: '2023-08-15', action: 'Verified & Approved', by: 'Admin User', details: 'Verification complete' },
      { date: '2023-09-01', action: 'First Hire', by: 'Rajesh Patel', details: 'Solar engineer hired' },
    ],
  },
  {
    id: 204,
    companyName: 'EduWorld Academy',
    logo: null,
    contactPerson: 'Neha Gupta',
    email: 'neha@eduworld.in',
    phone: '+91 65432 44444',
    website: 'www.eduworld.in',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Education',
    companySize: 'medium',
    employeeCount: 95,
    foundedYear: 2019,
    approvedOn: '2023-09-20',
    verificationScore: 94,
    rating: 4.7,
    reviewCount: 112,
    subscription: 'professional',
    subscriptionExpiry: '2025-09-20',
    jobPostings: {
      active: 12,
      total: 45,
      filled: 28,
      fillRate: 62,
    },
    performance: {
      score: 82,
      level: 'good',
      responseTime: '3 hours',
      hiringSuccess: 75,
      candidateSatisfaction: 4.6,
    },
    analytics: {
      totalViews: 18700,
      totalApplications: 670,
      interviewsConducted: 156,
      hiresMade: 28,
    },
    benefits: ['Health Insurance', 'Education Allowance', 'Flexible Hours', 'Professional Development'],
    certifications: ['NAAC A+ Accreditation', 'Best EdTech Platform 2024'],
    history: [
      { date: '2023-09-15', action: 'Registration', by: 'System', details: 'Education platform' },
      { date: '2023-09-20', action: 'Verified & Approved', by: 'Admin User', details: 'All checks passed' },
      { date: '2023-10-01', action: 'Professional Plan', by: 'Neha Gupta', details: 'Subscription activated' },
    ],
  },
  {
    id: 205,
    companyName: 'FinanceHub Bank',
    logo: null,
    contactPerson: 'Vikram Singh',
    email: 'vikram@financehub.com',
    phone: '+91 54321 55555',
    website: 'www.financehub.com',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    industry: 'Finance & Banking',
    companySize: 'enterprise',
    employeeCount: 2800,
    foundedYear: 2005,
    approvedOn: '2023-04-05',
    verificationScore: 99,
    rating: 4.9,
    reviewCount: 456,
    subscription: 'enterprise',
    subscriptionExpiry: '2025-04-05',
    jobPostings: {
      active: 52,
      total: 340,
      filled: 265,
      fillRate: 78,
    },
    performance: {
      score: 96,
      level: 'excellent',
      responseTime: '1 hour',
      hiringSuccess: 88,
      candidateSatisfaction: 4.8,
    },
    analytics: {
      totalViews: 125000,
      totalApplications: 8900,
      interviewsConducted: 2340,
      hiresMade: 265,
    },
    benefits: ['Health Insurance', 'Pension Plan', 'Stock Options', 'Performance Bonus', 'Housing Loan', 'Education Loan'],
    certifications: ['RBI Approved', 'ISO 27001', 'Best Bank to Work 2024'],
    history: [
      { date: '2023-04-01', action: 'Registration', by: 'System', details: 'Banking sector' },
      { date: '2023-04-05', action: 'Fast-track Approval', by: 'Senior Admin', details: 'Enterprise verification' },
      { date: '2023-04-10', action: 'Premium Features', by: 'Vikram Singh', details: 'All features unlocked' },
    ],
  },
  {
    id: 206,
    companyName: 'RetailMart Chain',
    logo: null,
    contactPerson: 'Ananya Iyer',
    email: 'ananya@retailmart.com',
    phone: '+91 43210 66666',
    website: 'www.retailmart.com',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    industry: 'Retail',
    companySize: 'large',
    employeeCount: 680,
    foundedYear: 2010,
    approvedOn: '2023-07-12',
    verificationScore: 90,
    rating: 4.2,
    reviewCount: 178,
    subscription: 'basic',
    subscriptionExpiry: '2025-07-12',
    jobPostings: {
      active: 22,
      total: 156,
      filled: 89,
      fillRate: 57,
    },
    performance: {
      score: 68,
      level: 'average',
      responseTime: '12 hours',
      hiringSuccess: 64,
      candidateSatisfaction: 4.0,
    },
    analytics: {
      totalViews: 34500,
      totalApplications: 1890,
      interviewsConducted: 456,
      hiresMade: 89,
    },
    benefits: ['Employee Discount', 'Health Insurance', 'Performance Bonus'],
    certifications: ['Retail Excellence Award'],
    history: [
      { date: '2023-07-08', action: 'Registration', by: 'System', details: 'Retail chain' },
      { date: '2023-07-12', action: 'Verified & Approved', by: 'Admin User', details: 'Basic verification' },
      { date: '2023-08-01', action: 'Basic Plan', by: 'Ananya Iyer', details: 'Started with basic' },
    ],
  },
  {
    id: 207,
    companyName: 'AutoDrive Motors',
    logo: null,
    contactPerson: 'Karan Malhotra',
    email: 'karan@autodrive.com',
    phone: '+91 32109 77777',
    website: 'www.autodrive.com',
    location: { city: 'Gurgaon', state: 'Haryana', country: 'India' },
    industry: 'Automotive',
    companySize: 'large',
    employeeCount: 920,
    foundedYear: 2000,
    approvedOn: '2023-03-25',
    verificationScore: 95,
    rating: 4.5,
    reviewCount: 267,
    subscription: 'professional',
    subscriptionExpiry: '2025-03-25',
    jobPostings: {
      active: 35,
      total: 210,
      filled: 148,
      fillRate: 70,
    },
    performance: {
      score: 84,
      level: 'good',
      responseTime: '5 hours',
      hiringSuccess: 76,
      candidateSatisfaction: 4.4,
    },
    analytics: {
      totalViews: 56700,
      totalApplications: 3240,
      interviewsConducted: 890,
      hiresMade: 148,
    },
    benefits: ['Health Insurance', 'Vehicle Loan', 'Performance Bonus', 'Skill Development'],
    certifications: ['ISO 9001', 'Automotive Excellence'],
    history: [
      { date: '2023-03-20', action: 'Registration', by: 'System', details: 'Auto manufacturer' },
      { date: '2023-03-25', action: 'Verified & Approved', by: 'Senior Admin', details: 'Manufacturing verified' },
      { date: '2023-04-01', action: 'Professional Plan', by: 'Karan Malhotra', details: 'Upgraded subscription' },
    ],
  },
  {
    id: 208,
    companyName: 'CloudSoft Technologies',
    logo: null,
    contactPerson: 'Divya Reddy',
    email: 'divya@cloudsoft.io',
    phone: '+91 21098 88888',
    website: 'www.cloudsoft.io',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'medium',
    employeeCount: 145,
    foundedYear: 2018,
    approvedOn: '2023-10-08',
    verificationScore: 93,
    rating: 4.6,
    reviewCount: 98,
    subscription: 'professional',
    subscriptionExpiry: '2025-10-08',
    jobPostings: {
      active: 18,
      total: 72,
      filled: 48,
      fillRate: 67,
    },
    performance: {
      score: 86,
      level: 'good',
      responseTime: '3 hours',
      hiringSuccess: 80,
      candidateSatisfaction: 4.5,
    },
    analytics: {
      totalViews: 28900,
      totalApplications: 1240,
      interviewsConducted: 345,
      hiresMade: 48,
    },
    benefits: ['Remote Work', 'Health Insurance', 'Stock Options', 'Learning Budget', 'Flexible Hours'],
    certifications: ['AWS Partner', 'Microsoft Gold Partner'],
    history: [
      { date: '2023-10-03', action: 'Registration', by: 'System', details: 'Cloud solutions provider' },
      { date: '2023-10-08', action: 'Verified & Approved', by: 'Admin User', details: 'Quick verification' },
      { date: '2023-10-15', action: 'First Hire', by: 'Divya Reddy', details: 'Cloud architect hired' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const activeJobs = employers.reduce((sum, e) => sum + e.jobPostings.active, 0);
  const totalHires = employers.reduce((sum, e) => sum + e.jobPostings.filled, 0);
  const avgRating = (employers.reduce((sum, e) => sum + e.rating, 0) / total).toFixed(1);
  const avgPerformance = Math.round(employers.reduce((sum, e) => sum + e.performance.score, 0) / total);
  const excellentPerformers = employers.filter(e => e.performance.level === 'excellent').length;

  return { total, activeJobs, totalHires, avgRating, avgPerformance, excellentPerformers };
};

// ============================================================
// EMPLOYER DETAILS DIALOG
// ============================================================

const EmployerDetailsDialog = ({ open, onClose, employer, onAction }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  if (!employer) return null;

  const handleAction = () => {
    onAction(employer, action, { adminNotes });
    setAction(null);
    setAdminNotes('');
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
            <Avatar sx={{ bgcolor: '#22c55e', width: 56, height: 56 }}>
              <ApprovedIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {employer.companyName}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <Rating value={employer.rating} precision={0.1} size="small" readOnly />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  ({employer.reviewCount} reviews)
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip
              label="VERIFIED"
              size="small"
              icon={<VerifiedIcon />}
              sx={{
                bgcolor: 'rgba(34, 197, 94, 0.2)',
                color: '#22c55e',
                border: '1px solid #22c55e',
                fontWeight: 700,
              }}
            />
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': {
              color: 'rgba(255,255,255,0.7)',
              '&.Mui-selected': { color: '#667eea' },
            },
            '& .MuiTabs-indicator': { bgcolor: '#667eea' },
          }}
        >
          <Tab label="Company Info" />
          <Tab label="Performance" />
          <Tab label="Job Statistics" />
          <Tab label="History" />
        </Tabs>

        {/* Company Info Tab */}
        {activeTab === 0 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Contact Person
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    {employer.contactPerson}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Email
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {employer.email}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Phone
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {employer.phone}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Website
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#3b82f6', mb: 2 }}>
                    {employer.website}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Industry
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {employer.industry}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Location
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {employer.location.city}, {employer.location.state}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Company Size
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {employer.employeeCount} employees
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Subscription
                  </Typography>
                  <Typography variant="body2" sx={{ color: subscriptionPlans[employer.subscription]?.color, fontWeight: 600, mb: 2 }}>
                    {subscriptionPlans[employer.subscription]?.icon} {subscriptionPlans[employer.subscription]?.label}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 1 }}>
                    Benefits Offered
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                    {employer.benefits.map((benefit, index) => (
                      <Chip
                        key={index}
                        label={benefit}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(102, 126, 234, 0.2)',
                          color: '#667eea',
                          border: '1px solid #667eea',
                        }}
                      />
                    ))}
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 1 }}>
                    Certifications
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {employer.certifications.map((cert, index) => (
                      <Chip
                        key={index}
                        label={cert}
                        size="small"
                        icon={<BadgeIcon />}
                        sx={{
                          bgcolor: 'rgba(34, 197, 94, 0.2)',
                          color: '#22c55e',
                          border: '1px solid #22c55e',
                        }}
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Performance Tab */}
        {activeTab === 1 && (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center', mb: 2 }}>
                    <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                      {employer.performance.score}%
                    </Typography>
                    <PerformanceBadge
                      label={employer.performance.level.toUpperCase()}
                      performance={employer.performance.level}
                      size="small"
                    />
                  </Box>
                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Response Time
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.performance.responseTime}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Hiring Success
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.performance.hiringSuccess}%
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Candidate Satisfaction
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Rating value={employer.performance.candidateSatisfaction} precision={0.1} size="small" readOnly />
                      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                        ({employer.performance.candidateSatisfaction})
                      </Typography>
                    </Box>
                  </Box>
                </InfoCard>
              </Grid>
              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Analytics Overview
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Total Views
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.analytics.totalViews.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Total Applications
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.analytics.totalApplications.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Interviews Conducted
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.analytics.interviewsConducted.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Hires Made
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#22c55e', fontWeight: 600 }}>
                      {employer.analytics.hiresMade.toLocaleString()}
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Job Statistics Tab */}
        {activeTab === 2 && (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center' }}>
                    <JobIcon sx={{ fontSize: 40, color: '#3b82f6', mb: 1 }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {employer.jobPostings.active}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Active Jobs
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
              <Grid item xs={12} md={3}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center' }}>
                    <WorkIcon sx={{ fontSize: 40, color: '#667eea', mb: 1 }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {employer.jobPostings.total}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Total Posted
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
              <Grid item xs={12} md={3}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center' }}>
                    <CheckCircleOutline sx={{ fontSize: 40, color: '#22c55e', mb: 1 }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {employer.jobPostings.filled}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Positions Filled
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
              <Grid item xs={12} md={3}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center' }}>
                    <TrendingUpIcon sx={{ fontSize: 40, color: '#fbbf24', mb: 1 }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {employer.jobPostings.fillRate}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Fill Rate
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* History Tab */}
        {activeTab === 3 && (
          <Box>
            <InfoCard>
              <Timeline position="right" sx={{ py: 0, my: 0 }}>
                {employer.history.map((event, index) => (
                  <TimelineItem key={index}>
                    <TimelineOppositeContent sx={{ flex: 0.3, py: 1 }}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {new Date(event.date).toLocaleDateString()}
                      </Typography>
                    </TimelineOppositeContent>
                    <TimelineSeparator>
                      <TimelineDot sx={{ bgcolor: '#22c55e' }} />
                      {index < employer.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(34, 197, 94, 0.3)' }} />}
                    </TimelineSeparator>
                    <TimelineContent sx={{ py: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {event.action}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                        By: {event.by}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                        {event.details}
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            </InfoCard>
          </Box>
        )}

        {/* Action Selection */}
        {action && (
          <InfoCard sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'revoke' && 'Revoke Approval'}
              {action === 'suspend' && 'Suspend Account'}
            </Typography>

            <SearchField
              fullWidth
              multiline
              rows={3}
              label={action === 'revoke' ? 'Reason for Revoking *' : 'Reason for Suspension *'}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              required
              placeholder={action === 'revoke' ? 'Why are you revoking approval...' : 'Why are you suspending this account...'}
            />
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button 
          onClick={onClose} 
          sx={{ color: 'rgba(255,255,255,0.7)', borderRadius: 2 }}
        >
          Close
        </Button>
        {action ? (
          <Button
            variant="contained"
            onClick={handleAction}
            disabled={!adminNotes}
            sx={{
              background: 
                action === 'revoke' ? 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)' :
                'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
              '&:hover': {
                background: 
                  action === 'revoke' ? 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)' :
                  'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
              },
            }}
          >
            Confirm {action === 'revoke' ? 'Revoke' : 'Suspend'}
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              startIcon={<SuspendIcon />}
              onClick={() => setAction('suspend')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
                },
              }}
            >
              Suspend
            </Button>
            <Button
              variant="contained"
              startIcon={<RevokeIcon />}
              onClick={() => setAction('revoke')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
                },
              }}
            >
              Revoke Approval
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

const ApprovedEmployers = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedEmployer, setSelectedEmployer] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    industry: [],
    companySize: [],
    location: '',
    subscription: [],
    performance: 'all',
    rating: 'all',
  });

  const stats = calculateStats(mockApprovedEmployers);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockApprovedEmployers.filter(employer => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.industry.length > 0 && !filters.industry.includes(employer.industry)) {
        return false;
      }

      if (filters.companySize.length > 0 && !filters.companySize.includes(employer.companySize)) {
        return false;
      }

      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      if (filters.subscription.length > 0 && !filters.subscription.includes(employer.subscription)) {
        return false;
      }

      if (filters.performance !== 'all' && employer.performance.level !== filters.performance) {
        return false;
      }

      if (filters.rating !== 'all') {
        if (filters.rating === '4.5+' && employer.rating < 4.5) return false;
        if (filters.rating === '4-4.5' && (employer.rating < 4 || employer.rating >= 4.5)) return false;
        if (filters.rating === '3-4' && (employer.rating < 3 || employer.rating >= 4)) return false;
      }

      return true;
    });
  }, [mockApprovedEmployers, searchQuery, filters]);

  // Pagination
  const paginatedEmployers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredEmployers.slice(start, start + rowsPerPage);
  }, [filteredEmployers, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedEmployers.map(e => e.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (employer) => {
    setSelectedEmployer(employer);
    setDetailsDialogOpen(true);
  };

  const handleAction = (employer, action, data) => {
    console.log(`Action: ${action}`, employer.id, data);
    
    const messages = {
      revoke: `❌ ${employer.companyName} approval revoked`,
      suspend: `⏸️ ${employer.companyName} suspended`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'revoke' ? 'error' : 'warning'
    });
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredEmployers.length} approved employers to ${format}`);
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
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <ApprovedIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                  Active Jobs
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.activeJobs}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <JobIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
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
                  Total Hires
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.totalHires}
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
                  Avg Rating
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgRating}⭐
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <StarIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Avg Performance
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgPerformance}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <AnalyticsIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  Excellent
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.excellentPerformers}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <TrendingUpIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Performance</InputLabel>
              <StyledSelect
                value={filters.performance}
                onChange={(e) => setFilters({ ...filters, performance: e.target.value })}
                label="Performance"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="excellent" sx={{ color: '#fff' }}>Excellent</MenuItem>
                <MenuItem value="good" sx={{ color: '#fff' }}>Good</MenuItem>
                <MenuItem value="average" sx={{ color: '#fff' }}>Average</MenuItem>
                <MenuItem value="poor" sx={{ color: '#fff' }}>Poor</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Rating</InputLabel>
              <StyledSelect
                value={filters.rating}
                onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                label="Rating"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="4.5+" sx={{ color: '#fff' }}>4.5+ Stars</MenuItem>
                <MenuItem value="4-4.5" sx={{ color: '#fff' }}>4-4.5 Stars</MenuItem>
                <MenuItem value="3-4" sx={{ color: '#fff' }}>3-4 Stars</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Subscription</InputLabel>
              <StyledSelect
                multiple
                value={filters.subscription}
                onChange={(e) => setFilters({ ...filters, subscription: e.target.value })}
                label="Subscription"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.keys(subscriptionPlans).map((plan) => (
                  <MenuItem key={plan} value={plan} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.subscription.includes(plan)} />
                    <ListItemText primary={subscriptionPlans[plan].label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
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
                  industry: [],
                  companySize: [],
                  location: '',
                  subscription: [],
                  performance: 'all',
                  rating: 'all',
                })}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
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
          placeholder="Search by company, email, contact..."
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
                  checked={selected.length === paginatedEmployers.length && paginatedEmployers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedEmployers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Industry</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Active Jobs</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Rating</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Performance</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedEmployers.map((employer) => (
              <TableRow key={employer.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(employer.id)}
                    onChange={() => handleSelectOne(employer.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Badge
                      badgeContent={<VerifiedIcon sx={{ fontSize: 14 }} />}
                      color="success"
                      overlap="circular"
                    >
                      <Avatar sx={{ bgcolor: '#22c55e' }}>
                        <BusinessIcon />
                      </Avatar>
                    </Badge>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {employer.companyName}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {employer.location.city}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                      {employer.contactPerson}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <EmailIcon sx={{ fontSize: 12 }} /> {employer.email}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {employer.industry}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#3b82f6', fontWeight: 600 }}>
                    {employer.jobPostings.active} active
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Rating value={employer.rating} precision={0.1} readOnly size="small" />
                    <Typography variant="caption" sx={{ color: '#fff' }}>
                      ({employer.rating})
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <PerformanceBadge
                    label={employer.performance.level.toUpperCase()}
                    performance={employer.performance.level}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Tooltip title="View Details">
                    <ActionButton size="small" onClick={() => handleViewDetails(employer)}>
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
        count={filteredEmployers.length}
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
        {paginatedEmployers.map((employer) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={employer.id}>
            <GridCard sx={{ position: 'relative' }}>
              <StatusIndicator />
              
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                <Checkbox
                  checked={selected.includes(employer.id)}
                  onChange={() => handleSelectOne(employer.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <Chip
                  label="VERIFIED"
                  size="small"
                  icon={<VerifiedIcon />}
                  sx={{
                    bgcolor: 'rgba(34, 197, 94, 0.2)',
                    color: '#22c55e',
                    border: '1px solid #22c55e',
                    fontSize: '0.65rem',
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#22c55e', mb: 1.5 }}>
                  <BusinessIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {employer.companyName}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                  {employer.industry}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                  <Rating value={employer.rating} precision={0.1} readOnly size="small" />
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    ({employer.rating})
                  </Typography>
                </Box>
                <PerformanceBadge
                  label={employer.performance.level.toUpperCase()}
                  performance={employer.performance.level}
                  size="small"
                />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ mb: 2, ml: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Active Jobs
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#3b82f6', fontWeight: 600 }}>
                    {employer.jobPostings.active}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Total Hires
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#22c55e', fontWeight: 600 }}>
                    {employer.jobPostings.filled}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Performance
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    {employer.performance.score}%
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', ml: 1 }}>
                <Button
                  size="small"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(employer)}
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                    '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                  }}
                  variant="contained"
                >
                  View
                </Button>
              </Box>
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredEmployers.length}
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
          Approved Employers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Verified and active employer management dashboard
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

      {/* Employer Details Dialog */}
      <EmployerDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        employer={selectedEmployer}
        onAction={handleAction}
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
            background: theme => ({
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            })[snackbar.severity],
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

export default ApprovedEmployers;