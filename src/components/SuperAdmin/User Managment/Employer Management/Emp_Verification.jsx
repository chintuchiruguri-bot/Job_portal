/**
 * ============================================================
 * ⏳ EMPLOYERS VERIFICATION QUEUE - SUPER ADMIN PAGE
 * ============================================================
 * Company verification management dashboard:
 * - Pending employer verification requests
 * - Document verification and review
 * - Company legitimacy verification
 * - Priority-based queue management
 * - Verification scoring system
 * - Bulk approval/rejection operations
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
  Stepper,
  Step,
  StepLabel,
  Rating,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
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
  Info as InfoIcon,
  VerifiedUser as VerifiedIcon,
  Pending as PendingIcon,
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
  Check as CheckIcon,
  HourglassEmpty as HourglassIcon,
  Timer as TimerIcon,
  PriorityHigh as HighPriorityIcon,
  Article as ArticleIcon,
  AccountBalance as BankIcon,
  Gavel as LicenseIcon,
  AttachFile as AttachFileIcon,
  CloudUpload as UploadIcon,
  Verified as BadgeIcon,
  ContactMail as ContactIcon,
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

const PriorityBadge = styled(Chip)(({ priority }) => {
  const priorityColors = {
    high: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    medium: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    low: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
  };

  const colors = priorityColors[priority] || priorityColors.medium;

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

const PriorityIndicator = styled(Box)(({ priority }) => {
  const colors = {
    high: '#ef4444',
    medium: '#fbbf24',
    low: '#22c55e',
  };

  return {
    width: 6,
    height: '100%',
    background: colors[priority] || colors.medium,
    position: 'absolute',
    left: 0,
    top: 0,
    borderRadius: '16px 0 0 16px',
  };
});

const DocumentItem = styled(Paper)(({ verified }) => ({
  padding: '12px 16px',
  background: verified ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: `1px solid ${verified ? '#22c55e' : 'rgba(255, 255, 255, 0.1)'}`,
  marginBottom: 8,
  transition: 'all 0.2s ease',
  '&:hover': {
    background: verified ? 'rgba(34, 197, 94, 0.15)' : 'rgba(255, 255, 255, 0.08)',
  },
}));

// ============================================================
// DOCUMENT TYPES & VERIFICATION STEPS
// ============================================================

const documentTypes = {
  business_license: {
    label: 'Business License',
    icon: LicenseIcon,
    color: '#3b82f6',
    required: true,
    description: 'Valid business registration certificate',
  },
  tax_certificate: {
    label: 'Tax Registration Certificate',
    icon: ArticleIcon,
    color: '#8b5cf6',
    required: true,
    description: 'GST/Tax registration documents',
  },
  bank_details: {
    label: 'Bank Account Verification',
    icon: BankIcon,
    color: '#22c55e',
    required: true,
    description: 'Cancelled cheque or bank statement',
  },
  address_proof: {
    label: 'Address Proof',
    icon: LocationIcon,
    color: '#f97316',
    required: true,
    description: 'Office address verification document',
  },
  incorporation_certificate: {
    label: 'Incorporation Certificate',
    icon: BadgeIcon,
    color: '#667eea',
    required: false,
    description: 'Certificate of incorporation (for companies)',
  },
  authorization_letter: {
    label: 'Authorization Letter',
    icon: DocIcon,
    color: '#fbbf24',
    required: false,
    description: 'Authorization for the contact person',
  },
};

const verificationSteps = [
  'Documents Submitted',
  'Initial Review',
  'Document Verification',
  'Company Verification',
  'Final Approval',
];

// ============================================================
// MOCK DATA - VERIFICATION QUEUE
// ============================================================

const mockVerificationQueue = [
  {
    id: 101,
    companyName: 'InnovateTech Solutions',
    logo: null,
    contactPerson: 'Rahul Sharma',
    email: 'rahul@innovatetech.com',
    phone: '+91 98765 11111',
    website: 'www.innovatetech.com',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'medium',
    employeeCount: 120,
    foundedYear: 2018,
    submittedOn: '2024-01-20',
    daysInQueue: 3,
    priority: 'high',
    verificationScore: 75,
    currentStep: 2,
    documents: {
      business_license: { uploaded: true, verified: true, uploadedOn: '2024-01-20', notes: 'Valid license' },
      tax_certificate: { uploaded: true, verified: true, uploadedOn: '2024-01-20', notes: 'GST verified' },
      bank_details: { uploaded: true, verified: false, uploadedOn: '2024-01-20', notes: 'Under review' },
      address_proof: { uploaded: true, verified: false, uploadedOn: '2024-01-20', notes: 'Pending verification' },
      incorporation_certificate: { uploaded: true, verified: true, uploadedOn: '2024-01-20', notes: 'Valid' },
      authorization_letter: { uploaded: false, verified: false, uploadedOn: null, notes: 'Not uploaded' },
    },
    reviewNotes: 'Fast-growing IT company. All primary documents look legitimate. Need to verify bank details.',
    history: [
      { date: '2024-01-20', action: 'Registration Completed', by: 'System', details: 'Company registered' },
      { date: '2024-01-20', action: 'Documents Uploaded', by: 'Rahul Sharma', details: '5 documents submitted' },
      { date: '2024-01-21', action: 'Verification Started', by: 'Admin User', details: 'Initial review completed' },
      { date: '2024-01-22', action: 'Documents Verified', by: 'Admin User', details: '3 documents verified' },
    ],
  },
  {
    id: 102,
    companyName: 'HealthFirst Clinics',
    logo: null,
    contactPerson: 'Dr. Priya Menon',
    email: 'priya@healthfirst.in',
    phone: '+91 87654 22222',
    website: 'www.healthfirst.in',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'Healthcare',
    companySize: 'large',
    employeeCount: 350,
    foundedYear: 2012,
    submittedOn: '2024-01-18',
    daysInQueue: 5,
    priority: 'high',
    verificationScore: 85,
    currentStep: 3,
    documents: {
      business_license: { uploaded: true, verified: true, uploadedOn: '2024-01-18', notes: 'Medical license verified' },
      tax_certificate: { uploaded: true, verified: true, uploadedOn: '2024-01-18', notes: 'Tax docs verified' },
      bank_details: { uploaded: true, verified: true, uploadedOn: '2024-01-18', notes: 'Bank verified' },
      address_proof: { uploaded: true, verified: true, uploadedOn: '2024-01-18', notes: 'Clinic address verified' },
      incorporation_certificate: { uploaded: true, verified: false, uploadedOn: '2024-01-18', notes: 'Under review' },
      authorization_letter: { uploaded: true, verified: true, uploadedOn: '2024-01-18', notes: 'Dr. Priya authorized' },
    },
    reviewNotes: 'Established healthcare provider. All documents in order. Final verification in progress.',
    history: [
      { date: '2024-01-18', action: 'Registration Completed', by: 'System', details: 'Company registered' },
      { date: '2024-01-18', action: 'All Documents Uploaded', by: 'Dr. Priya Menon', details: 'Complete submission' },
      { date: '2024-01-19', action: 'Priority Marked High', by: 'Senior Admin', details: 'Healthcare sector priority' },
      { date: '2024-01-20', action: 'Document Verification', by: 'Admin User', details: '5 documents verified' },
      { date: '2024-01-22', action: 'Company Verification', by: 'Senior Admin', details: 'Final checks ongoing' },
    ],
  },
  {
    id: 103,
    companyName: 'GreenEnergy Systems',
    logo: null,
    contactPerson: 'Amit Patel',
    email: 'amit@greenenergy.co.in',
    phone: '+91 76543 33333',
    website: 'www.greenenergy.co.in',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    industry: 'Energy',
    companySize: 'medium',
    employeeCount: 85,
    foundedYear: 2020,
    submittedOn: '2024-01-19',
    daysInQueue: 4,
    priority: 'medium',
    verificationScore: 60,
    currentStep: 1,
    documents: {
      business_license: { uploaded: true, verified: false, uploadedOn: '2024-01-19', notes: 'Under review' },
      tax_certificate: { uploaded: true, verified: false, uploadedOn: '2024-01-19', notes: 'Pending verification' },
      bank_details: { uploaded: true, verified: false, uploadedOn: '2024-01-19', notes: 'Not yet reviewed' },
      address_proof: { uploaded: false, verified: false, uploadedOn: null, notes: 'Missing' },
      incorporation_certificate: { uploaded: true, verified: false, uploadedOn: '2024-01-19', notes: 'Under review' },
      authorization_letter: { uploaded: false, verified: false, uploadedOn: null, notes: 'Not uploaded' },
    },
    reviewNotes: 'Renewable energy startup. Missing address proof. Need to request additional documents.',
    history: [
      { date: '2024-01-19', action: 'Registration Completed', by: 'System', details: 'Company registered' },
      { date: '2024-01-19', action: 'Partial Documents', by: 'Amit Patel', details: '4 documents submitted' },
      { date: '2024-01-21', action: 'Initial Review', by: 'Admin User', details: 'Missing documents identified' },
    ],
  },
  {
    id: 104,
    companyName: 'FashionHub Retail',
    logo: null,
    contactPerson: 'Neha Kapoor',
    email: 'neha@fashionhub.com',
    phone: '+91 65432 44444',
    website: 'www.fashionhub.com',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Retail',
    companySize: 'small',
    employeeCount: 42,
    foundedYear: 2021,
    submittedOn: '2024-01-21',
    daysInQueue: 2,
    priority: 'low',
    verificationScore: 50,
    currentStep: 1,
    documents: {
      business_license: { uploaded: true, verified: false, uploadedOn: '2024-01-21', notes: 'Not reviewed' },
      tax_certificate: { uploaded: true, verified: false, uploadedOn: '2024-01-21', notes: 'Not reviewed' },
      bank_details: { uploaded: false, verified: false, uploadedOn: null, notes: 'Missing' },
      address_proof: { uploaded: true, verified: false, uploadedOn: '2024-01-21', notes: 'Not reviewed' },
      incorporation_certificate: { uploaded: false, verified: false, uploadedOn: null, notes: 'Not required' },
      authorization_letter: { uploaded: false, verified: false, uploadedOn: null, notes: 'Missing' },
    },
    reviewNotes: 'New retail company. Basic documents submitted. Needs bank details.',
    history: [
      { date: '2024-01-21', action: 'Registration Completed', by: 'System', details: 'Company registered' },
      { date: '2024-01-21', action: 'Documents Uploaded', by: 'Neha Kapoor', details: '3 documents submitted' },
    ],
  },
  {
    id: 105,
    companyName: 'EduLearn Academy',
    logo: null,
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@edulearn.in',
    phone: '+91 54321 55555',
    website: 'www.edulearn.in',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Education',
    companySize: 'small',
    employeeCount: 28,
    foundedYear: 2022,
    submittedOn: '2024-01-17',
    daysInQueue: 6,
    priority: 'medium',
    verificationScore: 70,
    currentStep: 2,
    documents: {
      business_license: { uploaded: true, verified: true, uploadedOn: '2024-01-17', notes: 'Education license valid' },
      tax_certificate: { uploaded: true, verified: true, uploadedOn: '2024-01-17', notes: 'Verified' },
      bank_details: { uploaded: true, verified: false, uploadedOn: '2024-01-17', notes: 'Verification pending' },
      address_proof: { uploaded: true, verified: true, uploadedOn: '2024-01-17', notes: 'Academy address verified' },
      incorporation_certificate: { uploaded: false, verified: false, uploadedOn: null, notes: 'Not required' },
      authorization_letter: { uploaded: true, verified: false, uploadedOn: '2024-01-17', notes: 'Under review' },
    },
    reviewNotes: 'Education sector. Most documents verified. Bank details verification in progress.',
    history: [
      { date: '2024-01-17', action: 'Registration Completed', by: 'System', details: 'Company registered' },
      { date: '2024-01-17', action: 'Documents Uploaded', by: 'Rajesh Kumar', details: '5 documents submitted' },
      { date: '2024-01-18', action: 'Initial Review', by: 'Admin User', details: 'Documents reviewed' },
      { date: '2024-01-19', action: 'Documents Verified', by: 'Admin User', details: '3 documents verified' },
    ],
  },
  {
    id: 106,
    companyName: 'LogisticsXpress',
    logo: null,
    contactPerson: 'Vikram Singh',
    email: 'vikram@logisticsxpress.com',
    phone: '+91 43210 66666',
    website: 'www.logisticsxpress.com',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    industry: 'Logistics',
    companySize: 'large',
    employeeCount: 420,
    foundedYear: 2015,
    submittedOn: '2024-01-16',
    daysInQueue: 7,
    priority: 'high',
    verificationScore: 90,
    currentStep: 4,
    documents: {
      business_license: { uploaded: true, verified: true, uploadedOn: '2024-01-16', notes: 'Transport license verified' },
      tax_certificate: { uploaded: true, verified: true, uploadedOn: '2024-01-16', notes: 'All tax docs verified' },
      bank_details: { uploaded: true, verified: true, uploadedOn: '2024-01-16', notes: 'Bank account verified' },
      address_proof: { uploaded: true, verified: true, uploadedOn: '2024-01-16', notes: 'Warehouse verified' },
      incorporation_certificate: { uploaded: true, verified: true, uploadedOn: '2024-01-16', notes: 'Company verified' },
      authorization_letter: { uploaded: true, verified: true, uploadedOn: '2024-01-16', notes: 'Authorization verified' },
    },
    reviewNotes: 'Established logistics company. All documents verified. Ready for final approval.',
    history: [
      { date: '2024-01-16', action: 'Registration Completed', by: 'System', details: 'Company registered' },
      { date: '2024-01-16', action: 'All Documents Uploaded', by: 'Vikram Singh', details: 'Complete documentation' },
      { date: '2024-01-17', action: 'Priority High', by: 'Senior Admin', details: 'Large company fast-track' },
      { date: '2024-01-18', action: 'Initial Review Complete', by: 'Admin User', details: 'All checks passed' },
      { date: '2024-01-19', action: 'Documents Verified', by: 'Admin User', details: 'All documents verified' },
      { date: '2024-01-21', action: 'Company Verification', by: 'Senior Admin', details: 'Final approval pending' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const highPriority = employers.filter(e => e.priority === 'high').length;
  const mediumPriority = employers.filter(e => e.priority === 'medium').length;
  const lowPriority = employers.filter(e => e.priority === 'low').length;
  
  const avgScore = Math.round(employers.reduce((sum, e) => sum + e.verificationScore, 0) / total);
  const avgDaysInQueue = Math.round(employers.reduce((sum, e) => sum + e.daysInQueue, 0) / total);

  return { total, highPriority, mediumPriority, lowPriority, avgScore, avgDaysInQueue };
};

// ============================================================
// VERIFICATION DIALOG
// ============================================================

const VerificationDialog = ({ open, onClose, employer, onAction }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [requestDocs, setRequestDocs] = useState([]);

  if (!employer) return null;

  const handleAction = () => {
    onAction(employer, action, { adminNotes, requestDocs });
    setAction(null);
    setAdminNotes('');
    setRequestDocs([]);
    onClose();
  };

  const totalDocs = Object.keys(employer.documents).length;
  const uploadedDocs = Object.values(employer.documents).filter(d => d.uploaded).length;
  const verifiedDocs = Object.values(employer.documents).filter(d => d.verified).length;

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
                Verification Score: {employer.verificationScore}%
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PriorityBadge
              label={employer.priority.toUpperCase()}
              priority={employer.priority}
              size="small"
            />
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Progress Bar */}
        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Verification Progress
            </Typography>
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
              {verifiedDocs}/{totalDocs} Documents Verified
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={(verifiedDocs / totalDocs) * 100}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'rgba(255,255,255,0.1)',
              '& .MuiLinearProgress-bar': {
                bgcolor: (verifiedDocs / totalDocs) >= 0.8 ? '#22c55e' : 
                        (verifiedDocs / totalDocs) >= 0.5 ? '#fbbf24' : '#ef4444',
              },
            }}
          />
        </Box>

        {/* Verification Steps */}
        <Box sx={{ mt: 3 }}>
          <Stepper activeStep={employer.currentStep} alternativeLabel>
            {verificationSteps.map((label, index) => (
              <Step key={label}>
                <StepLabel
                  sx={{
                    '& .MuiStepLabel-label': { color: 'rgba(255,255,255,0.7)' },
                    '& .MuiStepLabel-label.Mui-active': { color: '#667eea' },
                    '& .MuiStepLabel-label.Mui-completed': { color: '#22c55e' },
                    '& .MuiStepIcon-root': { color: 'rgba(255,255,255,0.3)' },
                    '& .MuiStepIcon-root.Mui-active': { color: '#667eea' },
                    '& .MuiStepIcon-root.Mui-completed': { color: '#22c55e' },
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Company Info */}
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
                Days in Queue
              </Typography>
              <Typography variant="body2" sx={{ color: employer.daysInQueue > 5 ? '#ef4444' : '#fff', fontWeight: 600 }}>
                {employer.daysInQueue} days
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Documents List */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Documents ({verifiedDocs}/{uploadedDocs} Verified)
        </Typography>
        <Box sx={{ mb: 3 }}>
          {Object.entries(documentTypes).map(([key, doc]) => {
            const docData = employer.documents[key];
            const DocIcon = doc.icon;

            return (
              <DocumentItem key={key} verified={docData.verified}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <DocIcon sx={{ color: doc.color, fontSize: 24 }} />
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                          {doc.label}
                        </Typography>
                        {doc.required && (
                          <Chip label="Required" size="small" sx={{ fontSize: '0.65rem', height: 18, bgcolor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }} />
                        )}
                      </Box>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {doc.description}
                      </Typography>
                      {docData.uploaded && (
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', display: 'block', mt: 0.5 }}>
                          {docData.notes}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {docData.uploaded ? (
                      docData.verified ? (
                        <Chip label="Verified" size="small" icon={<CheckIcon />} sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', color: '#22c55e', border: '1px solid #22c55e' }} />
                      ) : (
                        <Chip label="Under Review" size="small" icon={<HourglassIcon />} sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', color: '#fbbf24', border: '1px solid #fbbf24' }} />
                      )
                    ) : (
                      <Chip label="Missing" size="small" icon={<ErrorIcon />} sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', border: '1px solid #ef4444' }} />
                    )}
                  </Box>
                </Box>
              </DocumentItem>
            );
          })}
        </Box>

        {/* Review Notes */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Review Notes
        </Typography>
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            {employer.reviewNotes}
          </Typography>
        </InfoCard>

        {/* Action Selection */}
        {action === 'request_more' && (
          <InfoCard sx={{ mb: 3 }}>
            <FormLabel component="legend" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Request Additional Documents
            </FormLabel>
            <Box sx={{ mb: 2 }}>
              {Object.entries(documentTypes).map(([key, doc]) => (
                <FormControlLabel
                  key={key}
                  control={
                    <Checkbox
                      checked={requestDocs.includes(key)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setRequestDocs([...requestDocs, key]);
                        } else {
                          setRequestDocs(requestDocs.filter(d => d !== key));
                        }
                      }}
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    />
                  }
                  label={doc.label}
                  sx={{ color: '#fff', display: 'block' }}
                />
              ))}
            </Box>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label="Message to Employer"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Explain what additional information is needed..."
            />
          </InfoCard>
        )}

        {(action === 'approve' || action === 'reject') && (
          <InfoCard>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              {action === 'approve' ? 'Approve Company' : 'Reject Company'}
            </Typography>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label="Admin Notes"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder={action === 'approve' ? 'Add approval notes...' : 'Reason for rejection...'}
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
            disabled={action === 'request_more' && requestDocs.length === 0}
            sx={{
              background: 
                action === 'approve' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                action === 'reject' ? 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)' :
                'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              '&:hover': {
                background: 
                  action === 'approve' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'reject' ? 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)' :
                  'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              },
            }}
          >
            Confirm {action === 'approve' ? 'Approval' : action === 'reject' ? 'Rejection' : 'Request'}
          </Button>
        ) : (
          <>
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
            <Button
              variant="contained"
              startIcon={<InfoIcon />}
              onClick={() => setAction('request_more')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                },
              }}
            >
              Request More Info
            </Button>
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
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const VerificationQueueEmployers = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedEmployer, setSelectedEmployer] = useState(null);
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    priority: [],
    industry: [],
    companySize: [],
    location: '',
    daysInQueue: 'all',
    verificationScore: 'all',
  });

  const stats = calculateStats(mockVerificationQueue);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockVerificationQueue.filter(employer => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.priority.length > 0 && !filters.priority.includes(employer.priority)) {
        return false;
      }

      if (filters.industry.length > 0 && !filters.industry.includes(employer.industry)) {
        return false;
      }

      if (filters.companySize.length > 0 && !filters.companySize.includes(employer.companySize)) {
        return false;
      }

      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      if (filters.daysInQueue !== 'all') {
        if (filters.daysInQueue === 'urgent' && employer.daysInQueue <= 3) return true;
        if (filters.daysInQueue === 'medium' && employer.daysInQueue > 3 && employer.daysInQueue <= 7) return true;
        if (filters.daysInQueue === 'old' && employer.daysInQueue > 7) return true;
        if (filters.daysInQueue !== 'all') return false;
      }

      if (filters.verificationScore !== 'all') {
        if (filters.verificationScore === 'high' && employer.verificationScore >= 80) return true;
        if (filters.verificationScore === 'medium' && employer.verificationScore >= 60 && employer.verificationScore < 80) return true;
        if (filters.verificationScore === 'low' && employer.verificationScore < 60) return true;
        if (filters.verificationScore !== 'all') return false;
      }

      return true;
    });
  }, [mockVerificationQueue, searchQuery, filters]);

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

  const handleVerify = (employer) => {
    setSelectedEmployer(employer);
    setVerificationDialogOpen(true);
  };

  const handleAction = (employer, action, data) => {
    console.log(`Action: ${action}`, employer.id, data);
    
    const messages = {
      approve: `✅ ${employer.companyName} approved successfully`,
      reject: `❌ ${employer.companyName} rejected`,
      request_more: `📧 Additional info requested from ${employer.companyName}`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'approve' ? 'success' : action === 'reject' ? 'error' : 'info'
    });
  };

  const handleBulkApprove = () => {
    console.log('Bulk approving:', selected);
    setSnackbar({ 
      open: true, 
      message: `✅ Approved ${selected.length} employers`, 
      severity: 'success' 
    });
    setSelected([]);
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
                  In Queue
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59, 130, 246, 0.2)', width: 56, height: 56 }}>
                <HourglassIcon sx={{ color: '#3b82f6', fontSize: 28 }} />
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
                  High Priority
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.highPriority}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <HighPriorityIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Medium Priority
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.mediumPriority}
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
                  Low Priority
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.lowPriority}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <ScheduleIcon sx={{ color: '#22c55e', fontSize: 28 }} />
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
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgScore}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <StarIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  {stats.avgDaysInQueue}d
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
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Priority</InputLabel>
              <StyledSelect
                multiple
                value={filters.priority}
                onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                label="Priority"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {['high', 'medium', 'low'].map((priority) => (
                  <MenuItem key={priority} value={priority} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.priority.includes(priority)} />
                    <ListItemText primary={priority.charAt(0).toUpperCase() + priority.slice(1)} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Days in Queue</InputLabel>
              <StyledSelect
                value={filters.daysInQueue}
                onChange={(e) => setFilters({ ...filters, daysInQueue: e.target.value })}
                label="Days in Queue"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="urgent" sx={{ color: '#fff' }}>Urgent (0-3 days)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (4-7 days)</MenuItem>
                <MenuItem value="old" sx={{ color: '#fff' }}>Old (8+ days)</MenuItem>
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
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="high" sx={{ color: '#fff' }}>High (80%+)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (60-79%)</MenuItem>
                <MenuItem value="low" sx={{ color: '#fff' }}>Low (60%)</MenuItem>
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
                  priority: [],
                  industry: [],
                  companySize: [],
                  location: '',
                  daysInQueue: 'all',
                  verificationScore: 'all',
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

        {selected.length > 0 && (
          <Button
            variant="contained"
            startIcon={<ApproveIcon />}
            onClick={handleBulkApprove}
            size="small"
            sx={{
              background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' },
            }}
          >
            Approve ({selected.length})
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
                  checked={selected.length === paginatedEmployers.length && paginatedEmployers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedEmployers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Industry</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Score</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days in Queue</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Priority</TableCell>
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
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                      {employer.verificationScore}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={employer.verificationScore}
                      sx={{
                        height: 4,
                        borderRadius: 2,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: employer.verificationScore >= 80 ? '#22c55e' : 
                                  employer.verificationScore >= 60 ? '#fbbf24' : '#ef4444',
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ 
                    color: employer.daysInQueue > 5 ? '#ef4444' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysInQueue} days
                  </Typography>
                </TableCell>
                <TableCell>
                  <PriorityBadge
                    label={employer.priority.toUpperCase()}
                    priority={employer.priority}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Tooltip title="Verify">
                    <ActionButton size="small" onClick={() => handleVerify(employer)}>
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
        {paginatedEmployers.map((employer) => {
          const uploadedDocs = Object.values(employer.documents).filter(d => d.uploaded).length;
          const verifiedDocs = Object.values(employer.documents).filter(d => d.verified).length;
          const totalDocs = Object.keys(employer.documents).length;

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={employer.id}>
              <GridCard sx={{ position: 'relative' }}>
                <PriorityIndicator priority={employer.priority} />
                
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2, ml: 1 }}>
                  <Checkbox
                    checked={selected.includes(employer.id)}
                    onChange={() => handleSelectOne(employer.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  <PriorityBadge
                    label={employer.priority}
                    priority={employer.priority}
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
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {employer.location.city}
                  </Typography>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

                <Box sx={{ mb: 2, ml: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Verification Score
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      color: employer.verificationScore >= 80 ? '#22c55e' : 
                            employer.verificationScore >= 60 ? '#fbbf24' : '#ef4444', 
                      fontWeight: 600 
                    }}>
                      {employer.verificationScore}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={employer.verificationScore}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: 'rgba(255,255,255,0.1)',
                      mb: 2,
                      '& .MuiLinearProgress-bar': {
                        bgcolor: employer.verificationScore >= 80 ? '#22c55e' : 
                                employer.verificationScore >= 60 ? '#fbbf24' : '#ef4444',
                      },
                    }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Documents
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {verifiedDocs}/{uploadedDocs} verified
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Days in Queue
                    </Typography>
                    <Typography variant="caption" sx={{ 
                      color: employer.daysInQueue > 5 ? '#ef4444' : '#fff', 
                      fontWeight: 600 
                    }}>
                      {employer.daysInQueue} days
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2, ml: 1 }} />

                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', ml: 1 }}>
                  <Button
                    size="small"
                    startIcon={<ViewIcon />}
                    onClick={() => handleVerify(employer)}
                    sx={{
                      flex: 1,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: '#fff',
                      '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                    }}
                    variant="contained"
                  >
                    Verify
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
          Verification Queue
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Employer verification and document review dashboard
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

      {/* Verification Dialog */}
      <VerificationDialog
        open={verificationDialogOpen}
        onClose={() => setVerificationDialogOpen(false)}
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

export default VerificationQueueEmployers;