/**
 * ============================================================
 * 💼 ALL EMPLOYERS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive employer management dashboard:
 * - Complete list of all employers across all statuses
 * - Company verification and approval management
 * - Job posting statistics and tracking
 * - Multi-status filtering and bulk operations
 * - Advanced search and filtering
 * - Company details and verification history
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
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Pause as HoldIcon,
  VerifiedUser as VerifiedIcon,
  Pending as PendingIcon,
  Delete as DeleteIcon,
  Language as WebsiteIcon,
  Domain as DomainIcon,
  Category as IndustryIcon,
  Groups as GroupsIcon,
  TrendingUp as TrendingUpIcon,
  StarRate as StarIcon,
  Info as InfoIcon,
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
    approved: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    verification_queue: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    on_hold: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    rejected: { bg: 'rgba(153, 27, 27, 0.2)', border: '#991b1b', text: '#991b1b' },
    deleted: { bg: 'rgba(107, 114, 128, 0.2)', border: '#6b7280', text: '#6b7280' },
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

const StatusIndicator = styled(Box)(({ status }) => {
  const colors = {
    approved: '#22c55e',
    pending: '#fbbf24',
    verification_queue: '#3b82f6',
    on_hold: '#ef4444',
    rejected: '#991b1b',
    deleted: '#6b7280',
  };

  return {
    width: 6,
    height: '100%',
    background: colors[status] || colors.pending,
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: '16px 0 0 16px',
  };
});

// ============================================================
// COMPANY SIZES & INDUSTRIES
// ============================================================

const companySizes = {
  startup: { label: '1-10 employees', icon: PeopleIcon, color: '#3b82f6' },
  small: { label: '11-50 employees', icon: GroupsIcon, color: '#22c55e' },
  medium: { label: '51-200 employees', icon: BusinessIcon, color: '#fbbf24' },
  large: { label: '201-1000 employees', icon: CompanyIcon, color: '#f97316' },
  enterprise: { label: '1000+ employees', icon: DomainIcon, color: '#8b5cf6' },
};

const industries = [
  'Information Technology',
  'Healthcare',
  'Finance & Banking',
  'E-commerce',
  'Manufacturing',
  'Education',
  'Consulting',
  'Real Estate',
  'Telecommunications',
  'Media & Entertainment',
  'Retail',
  'Automotive',
  'Travel & Hospitality',
  'Logistics',
  'Energy',
];

// ============================================================
// MOCK DATA - ALL EMPLOYERS
// ============================================================

const mockEmployers = [
  {
    id: 1,
    companyName: 'TechVision Solutions',
    logo: null,
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@techvision.com',
    phone: '+91 98765 43210',
    website: 'www.techvision.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'medium',
    foundedYear: 2015,
    employeeCount: 150,
    status: 'approved',
    verificationStatus: 'verified',
    verificationScore: 95,
    rating: 4.5,
    jobPostings: {
      active: 12,
      total: 45,
      filled: 28,
    },
    registrationDate: '2023-06-15',
    lastActive: '2 hours ago',
    description: 'Leading IT solutions provider specializing in cloud computing and AI.',
    benefits: ['Health Insurance', 'Remote Work', 'Stock Options', 'Learning Budget'],
    history: [
      { date: '2023-06-15', action: 'Company Registered', by: 'System', details: 'Initial registration' },
      { date: '2023-06-17', action: 'Documents Submitted', by: 'Rajesh Kumar', details: 'Verification documents uploaded' },
      { date: '2023-06-20', action: 'Verification Approved', by: 'Admin User', details: 'All documents verified' },
      { date: '2023-06-25', action: 'First Job Posted', by: 'Rajesh Kumar', details: 'Senior Developer position' },
    ],
  },
  {
    id: 2,
    companyName: 'HealthCare Plus',
    logo: null,
    contactPerson: 'Dr. Priya Sharma',
    email: 'priya@healthcareplus.com',
    phone: '+91 87654 32109',
    website: 'www.healthcareplus.in',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'Healthcare',
    companySize: 'large',
    foundedYear: 2010,
    employeeCount: 450,
    status: 'verification_queue',
    verificationStatus: 'pending',
    verificationScore: 0,
    rating: 4.2,
    jobPostings: {
      active: 0,
      total: 0,
      filled: 0,
    },
    registrationDate: '2024-01-18',
    lastActive: '1 day ago',
    description: 'Multi-specialty hospital chain with 15 locations across India.',
    benefits: ['Health Insurance', 'Performance Bonus', 'Professional Development'],
    history: [
      { date: '2024-01-18', action: 'Company Registered', by: 'System', details: 'Registration completed' },
      { date: '2024-01-19', action: 'Documents Submitted', by: 'Dr. Priya Sharma', details: 'Awaiting verification' },
      { date: '2024-01-20', action: 'In Verification Queue', by: 'Admin User', details: 'Documents under review' },
    ],
  },
  {
    id: 3,
    companyName: 'FinanceHub India',
    logo: null,
    contactPerson: 'Amit Patel',
    email: 'amit@financehub.co.in',
    phone: '+91 76543 21098',
    website: 'www.financehub.co.in',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Finance & Banking',
    companySize: 'enterprise',
    foundedYear: 2005,
    employeeCount: 2500,
    status: 'approved',
    verificationStatus: 'verified',
    verificationScore: 98,
    rating: 4.8,
    jobPostings: {
      active: 25,
      total: 120,
      filled: 85,
    },
    registrationDate: '2023-03-10',
    lastActive: '30 minutes ago',
    description: 'Premier financial services provider with investment and banking solutions.',
    benefits: ['Health Insurance', 'Pension Plan', 'Performance Bonus', 'Stock Options', 'Gym Membership'],
    history: [
      { date: '2023-03-10', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2023-03-12', action: 'Documents Verified', by: 'Senior Admin', details: 'Enterprise verification' },
      { date: '2023-03-15', action: 'Approved', by: 'Senior Admin', details: 'Full access granted' },
    ],
  },
  {
    id: 4,
    companyName: 'ShopEasy E-commerce',
    logo: null,
    contactPerson: 'Neha Reddy',
    email: 'neha@shopeasy.com',
    phone: '+91 65432 10987',
    website: 'www.shopeasy.com',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    industry: 'E-commerce',
    companySize: 'medium',
    foundedYear: 2018,
    employeeCount: 180,
    status: 'pending',
    verificationStatus: 'incomplete',
    verificationScore: 45,
    rating: 0,
    jobPostings: {
      active: 0,
      total: 0,
      filled: 0,
    },
    registrationDate: '2024-01-15',
    lastActive: '3 days ago',
    description: 'Fast-growing e-commerce platform for fashion and lifestyle products.',
    benefits: ['Health Insurance', 'Employee Discounts'],
    history: [
      { date: '2024-01-15', action: 'Company Registered', by: 'System', details: 'Initial registration' },
      { date: '2024-01-16', action: 'Incomplete Documents', by: 'Admin User', details: 'Missing tax certificates' },
      { date: '2024-01-17', action: 'Reminder Sent', by: 'System', details: 'Email reminder for documents' },
    ],
  },
  {
    id: 5,
    companyName: 'AutoManufacture Co.',
    logo: null,
    contactPerson: 'Vikram Singh',
    email: 'vikram@automanufacture.com',
    phone: '+91 54321 09876',
    website: 'www.automanufacture.com',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Manufacturing',
    companySize: 'large',
    foundedYear: 1998,
    employeeCount: 800,
    status: 'on_hold',
    verificationStatus: 'verified',
    verificationScore: 88,
    rating: 4.0,
    jobPostings: {
      active: 5,
      total: 35,
      filled: 22,
    },
    registrationDate: '2023-08-20',
    lastActive: '1 week ago',
    description: 'Leading automotive parts manufacturer with exports to 20+ countries.',
    benefits: ['Health Insurance', 'Transportation', 'Canteen', 'PF'],
    history: [
      { date: '2023-08-20', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2023-08-25', action: 'Approved', by: 'Admin User', details: 'Verification complete' },
      { date: '2024-01-10', action: 'Placed On Hold', by: 'Senior Admin', details: 'Multiple complaints about job postings' },
    ],
  },
  {
    id: 6,
    companyName: 'EduTech Learning',
    logo: null,
    contactPerson: 'Ananya Iyer',
    email: 'ananya@edutech.in',
    phone: '+91 43210 98765',
    website: 'www.edutech.in',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    industry: 'Education',
    companySize: 'small',
    foundedYear: 2020,
    employeeCount: 45,
    status: 'approved',
    verificationStatus: 'verified',
    verificationScore: 92,
    rating: 4.6,
    jobPostings: {
      active: 8,
      total: 20,
      filled: 10,
    },
    registrationDate: '2023-09-05',
    lastActive: '5 hours ago',
    description: 'Online education platform offering courses in technology and business.',
    benefits: ['Flexible Hours', 'Remote Work', 'Learning Budget', 'Health Insurance'],
    history: [
      { date: '2023-09-05', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2023-09-07', action: 'Documents Verified', by: 'Admin User', details: 'Verification complete' },
      { date: '2023-09-10', action: 'Approved', by: 'Admin User', details: 'Active status' },
    ],
  },
  {
    id: 7,
    companyName: 'ConsultPro Services',
    logo: null,
    contactPerson: 'Sanjay Mehta',
    email: 'sanjay@consultpro.com',
    phone: '+91 32109 87654',
    website: 'www.consultpro.com',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    industry: 'Consulting',
    companySize: 'medium',
    foundedYear: 2012,
    employeeCount: 120,
    status: 'rejected',
    verificationStatus: 'failed',
    verificationScore: 0,
    rating: 0,
    jobPostings: {
      active: 0,
      total: 0,
      filled: 0,
    },
    registrationDate: '2024-01-08',
    lastActive: '2 weeks ago',
    description: 'Management consulting firm specializing in business transformation.',
    benefits: [],
    history: [
      { date: '2024-01-08', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2024-01-10', action: 'Documents Submitted', by: 'Sanjay Mehta', details: 'Documents uploaded' },
      { date: '2024-01-12', action: 'Verification Failed', by: 'Senior Admin', details: 'Fake registration documents' },
      { date: '2024-01-13', action: 'Application Rejected', by: 'Senior Admin', details: 'Fraudulent documents detected' },
    ],
  },
  {
    id: 8,
    companyName: 'RealEstate Builders',
    logo: null,
    contactPerson: 'Kavita Joshi',
    email: 'kavita@realestate.com',
    phone: '+91 21098 76543',
    website: 'www.realestatebuilders.in',
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    industry: 'Real Estate',
    companySize: 'medium',
    foundedYear: 2008,
    employeeCount: 95,
    status: 'deleted',
    verificationStatus: 'verified',
    verificationScore: 85,
    rating: 3.8,
    jobPostings: {
      active: 0,
      total: 18,
      filled: 12,
    },
    registrationDate: '2023-05-20',
    lastActive: '1 month ago',
    description: 'Real estate development company with residential and commercial projects.',
    benefits: ['Health Insurance', 'Performance Bonus'],
    history: [
      { date: '2023-05-20', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2023-05-25', action: 'Approved', by: 'Admin User', details: 'Verification complete' },
      { date: '2024-01-05', action: 'Account Deleted', by: 'Kavita Joshi', details: 'User requested deletion' },
    ],
  },
  {
    id: 9,
    companyName: 'TeleConnect Networks',
    logo: null,
    contactPerson: 'Arjun Nair',
    email: 'arjun@teleconnect.com',
    phone: '+91 10987 65432',
    website: 'www.teleconnect.net',
    location: { city: 'Kochi', state: 'Kerala', country: 'India' },
    industry: 'Telecommunications',
    companySize: 'large',
    foundedYear: 2003,
    employeeCount: 650,
    status: 'approved',
    verificationStatus: 'verified',
    verificationScore: 96,
    rating: 4.4,
    jobPostings: {
      active: 18,
      total: 75,
      filled: 52,
    },
    registrationDate: '2023-04-12',
    lastActive: '1 hour ago',
    description: 'Leading telecom service provider with nationwide network coverage.',
    benefits: ['Health Insurance', 'Pension', 'Mobile Allowance', 'Performance Bonus', 'Training'],
    history: [
      { date: '2023-04-12', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2023-04-15', action: 'Enterprise Verification', by: 'Senior Admin', details: 'Large company verification' },
      { date: '2023-04-18', action: 'Approved', by: 'Senior Admin', details: 'Full access granted' },
    ],
  },
  {
    id: 10,
    companyName: 'MediaWorks Studio',
    logo: null,
    contactPerson: 'Riya Kapoor',
    email: 'riya@mediaworks.in',
    phone: '+91 09876 54321',
    website: 'www.mediaworks.in',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    industry: 'Media & Entertainment',
    companySize: 'small',
    foundedYear: 2019,
    employeeCount: 35,
    status: 'pending',
    verificationStatus: 'incomplete',
    verificationScore: 60,
    rating: 0,
    jobPostings: {
      active: 0,
      total: 0,
      filled: 0,
    },
    registrationDate: '2024-01-20',
    lastActive: '2 days ago',
    description: 'Creative media production house specializing in digital content.',
    benefits: ['Flexible Hours', 'Creative Freedom'],
    history: [
      { date: '2024-01-20', action: 'Company Registered', by: 'System', details: 'Registration' },
      { date: '2024-01-21', action: 'Partial Documents', by: 'Riya Kapoor', details: 'Some documents submitted' },
      { date: '2024-01-22', action: 'Reminder Sent', by: 'System', details: 'Pending business license' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const approved = employers.filter(e => e.status === 'approved').length;
  const pending = employers.filter(e => e.status === 'pending').length;
  const verificationQueue = employers.filter(e => e.status === 'verification_queue').length;
  const onHold = employers.filter(e => e.status === 'on_hold').length;
  const rejected = employers.filter(e => e.status === 'rejected').length;
  
  const totalJobs = employers.reduce((sum, e) => sum + e.jobPostings.active, 0);
  const avgRating = employers
    .filter(e => e.rating > 0)
    .reduce((sum, e) => sum + e.rating, 0) / employers.filter(e => e.rating > 0).length || 0;

  return { total, approved, pending, verificationQueue, onHold, rejected, totalJobs, avgRating: avgRating.toFixed(1) };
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

  const companySizeInfo = companySizes[employer.companySize];
  const SizeIcon = companySizeInfo?.icon || BusinessIcon;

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
                {employer.companyName}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {employer.industry}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <StatusBadge
              label={employer.status.replace('_', ' ').toUpperCase()}
              status={employer.status}
              size="small"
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
          <Tab label="Job Postings" />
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
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Website
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#3b82f6', mb: 2 }}>
                    {employer.website}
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
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <SizeIcon sx={{ color: companySizeInfo?.color, fontSize: 20 }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {companySizeInfo?.label} ({employer.employeeCount} employees)
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Founded Year
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {employer.foundedYear}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Verification Score
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={employer.verificationScore}
                      sx={{
                        flex: 1,
                        height: 8,
                        borderRadius: 4,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: employer.verificationScore >= 90 ? '#22c55e' :
                                  employer.verificationScore >= 70 ? '#fbbf24' : '#ef4444',
                        },
                      }}
                    />
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.verificationScore}%
                    </Typography>
                  </Box>
                </Grid>

                {employer.rating > 0 && (
                  <Grid item xs={12} md={6}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                      Company Rating
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={employer.rating} precision={0.1} readOnly size="small" />
                      <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                        {employer.rating}
                      </Typography>
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Description
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 2 }}>
                    {employer.description}
                  </Typography>
                </Grid>

                {employer.benefits.length > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 1 }}>
                      Benefits Offered
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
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
                )}
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Job Postings Tab */}
        {activeTab === 1 && (
          <Box>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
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
              <Grid item xs={12} md={4}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center' }}>
                    <AssignmentIcon sx={{ fontSize: 40, color: '#667eea', mb: 1 }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {employer.jobPostings.total}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Total Posted
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
              <Grid item xs={12} md={4}>
                <InfoCard>
                  <Box sx={{ textAlign: 'center' }}>
                    <CheckCircle sx={{ fontSize: 40, color: '#22c55e', mb: 1 }} />
                    <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {employer.jobPostings.filled}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Positions Filled
                    </Typography>
                  </Box>
                </InfoCard>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* History Tab */}
        {activeTab === 2 && (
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
                      <TimelineDot sx={{ bgcolor: '#667eea' }} />
                      {index < employer.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(102, 126, 234, 0.3)' }} />}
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
              {action === 'approve' && 'Approve Company'}
              {action === 'reject' && 'Reject Company'}
              {action === 'hold' && 'Place On Hold'}
              {action === 'delete' && 'Delete Company'}
            </Typography>

            <SearchField
              fullWidth
              multiline
              rows={3}
              label="Admin Notes"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add notes about this action..."
            />
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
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
            sx={{
              background: 
                action === 'approve' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                action === 'reject' ? 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)' :
                action === 'hold' ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' :
                'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
              '&:hover': {
                background: 
                  action === 'approve' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'reject' ? 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)' :
                  action === 'hold' ? 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)' :
                  'linear-gradient(135deg, #4b5563 0%, #374151 100%)',
              },
            }}
          >
            Confirm {action.charAt(0).toUpperCase() + action.slice(1)}
          </Button>
        ) : (
          <>
            {employer.status !== 'approved' && employer.status !== 'deleted' && (
              <Button
                variant="contained"
                startIcon={<ApproveIcon />}
                onClick={() => setAction('approve')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  },
                }}
              >
                Approve
              </Button>
            )}
            {employer.status !== 'rejected' && employer.status !== 'deleted' && (
              <Button
                variant="contained"
                startIcon={<RejectIcon />}
                onClick={() => setAction('reject')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)',
                  },
                }}
              >
                Reject
              </Button>
            )}
            {employer.status !== 'on_hold' && employer.status !== 'deleted' && (
              <Button
                variant="contained"
                startIcon={<HoldIcon />}
                onClick={() => setAction('hold')}
                sx={{
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)',
                  },
                }}
              >
                Hold
              </Button>
            )}
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const AllEmployers = () => {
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
    status: [],
    industry: [],
    companySize: [],
    location: '',
    verificationStatus: 'all',
    rating: 'all',
  });

  const stats = calculateStats(mockEmployers);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockEmployers.filter(employer => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(employer.status)) {
        return false;
      }

      // Industry filter
      if (filters.industry.length > 0 && !filters.industry.includes(employer.industry)) {
        return false;
      }

      // Company size filter
      if (filters.companySize.length > 0 && !filters.companySize.includes(employer.companySize)) {
        return false;
      }

      // Location filter
      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Verification status filter
      if (filters.verificationStatus !== 'all' && employer.verificationStatus !== filters.verificationStatus) {
        return false;
      }

      // Rating filter
      if (filters.rating !== 'all') {
        if (filters.rating === '4+' && employer.rating < 4) return false;
        if (filters.rating === '3-4' && (employer.rating < 3 || employer.rating >= 4)) return false;
        if (filters.rating === '0-3' && employer.rating >= 3) return false;
      }

      return true;
    });
  }, [mockEmployers, searchQuery, filters]);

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
      approve: `✅ ${employer.companyName} approved successfully`,
      reject: `❌ ${employer.companyName} rejected`,
      hold: `⏸️ ${employer.companyName} placed on hold`,
      delete: `🗑️ ${employer.companyName} deleted`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'approve' ? 'success' : action === 'reject' || action === 'delete' ? 'error' : 'warning'
    });
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredEmployers.length} employers to ${format}`);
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
                  Total Employers
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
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
                  Approved
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.approved}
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
                  Verification Queue
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.verificationQueue}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <ClockIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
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
                  Active Jobs
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.totalJobs}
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Status</InputLabel>
              <StyledSelect
                multiple
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                label="Status"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {['approved', 'pending', 'verification_queue', 'on_hold', 'rejected', 'deleted'].map((status) => (
                  <MenuItem key={status} value={status} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.status.includes(status)} />
                    <ListItemText primary={status.replace('_', ' ').toUpperCase()} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Industry</InputLabel>
              <StyledSelect
                multiple
                value={filters.industry}
                onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
                label="Industry"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {industries.map((industry) => (
                  <MenuItem key={industry} value={industry} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.industry.includes(industry)} />
                    <ListItemText primary={industry} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Company Size</InputLabel>
              <StyledSelect
                multiple
                value={filters.companySize}
                onChange={(e) => setFilters({ ...filters, companySize: e.target.value })}
                label="Company Size"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.entries(companySizes).map(([key, size]) => (
                  <MenuItem key={key} value={key} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.companySize.includes(key)} />
                    <ListItemText primary={size.label} />
                  </MenuItem>
                ))}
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
                <MenuItem value="4+" sx={{ color: '#fff' }}>4+ Stars</MenuItem>
                <MenuItem value="3-4" sx={{ color: '#fff' }}>3-4 Stars</MenuItem>
                <MenuItem value="0-3" sx={{ color: '#fff' }}>Below 3 Stars</MenuItem>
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
                  status: [],
                  industry: [],
                  companySize: [],
                  location: '',
                  verificationStatus: 'all',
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
          placeholder="Search by company, email, contact person..."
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
              <TableCell sx={{ fontWeight: 600 }}>Size</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobs</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Rating</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedEmployers.map((employer) => {
              const companySizeInfo = companySizes[employer.companySize];
              const SizeIcon = companySizeInfo?.icon || BusinessIcon;

              return (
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
                      <Avatar sx={{ bgcolor: '#667eea' }}>
                        <BusinessIcon />
                      </Avatar>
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
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <SizeIcon sx={{ color: companySizeInfo?.color, fontSize: 20 }} />
                      <Typography variant="caption" sx={{ color: '#fff' }}>
                        {employer.employeeCount}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#3b82f6', fontWeight: 600 }}>
                      {employer.jobPostings.active} active
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {employer.rating > 0 ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Rating value={employer.rating} precision={0.1} readOnly size="small" />
                        <Typography variant="caption" sx={{ color: '#fff' }}>
                          ({employer.rating})
                        </Typography>
                      </Box>
                    ) : (
                      <Typography variant="caption" sx={{ color: '#999' }}>
                        Not rated
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      label={employer.status.replace('_', ' ').toUpperCase()}
                      status={employer.status}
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
              );
            })}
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
        {paginatedEmployers.map((employer) => {
          const companySizeInfo = companySizes[employer.companySize];
          const SizeIcon = companySizeInfo?.icon || BusinessIcon;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={employer.id}>
              <GridCard sx={{ position: 'relative' }}>
                <StatusIndicator status={employer.status} />
                
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                  <Checkbox
                    checked={selected.includes(employer.id)}
                    onChange={() => handleSelectOne(employer.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  <StatusBadge
                    label={employer.status.replace('_', ' ')}
                    status={employer.status}
                    size="small"
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5 }}>
                    <BusinessIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                    {employer.companyName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                    {employer.industry}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <SizeIcon sx={{ color: companySizeInfo?.color, fontSize: 20 }} />
                    <Typography variant="caption" sx={{ color: companySizeInfo?.color, fontWeight: 600 }}>
                      {employer.employeeCount} employees
                    </Typography>
                  </Box>
                  {employer.rating > 0 && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Rating value={employer.rating} precision={0.1} readOnly size="small" />
                      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                        ({employer.rating})
                      </Typography>
                    </Box>
                  )}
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
                      Location
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.location.city}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Verification
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {employer.verificationScore}%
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
                      color: '#fff',
                      borderColor: 'rgba(255,255,255,0.2)',
                      '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                    }}
                    variant="outlined"
                  >
                    View
                  </Button>
                </Box>
              </GridCard>
            </Grid>
          );
        })}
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
          All Employers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Comprehensive employer management dashboard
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

export default AllEmployers;