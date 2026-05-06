/**
 * ============================================================
 * ⏳ PENDING EMPLOYERS - SUPER ADMIN PAGE
 * ============================================================
 * Incomplete employer application management:
 * - Employers with incomplete documentation
 * - Awaiting additional information
 * - Document completion tracking
 * - Automated reminder system
 * - Follow-up management
 * - Completion status monitoring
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
  Pending as PendingIcon,
  Language as WebsiteIcon,
  Domain as DomainIcon,
  Category as IndustryIcon,
  Groups as GroupsIcon,
  AccessTime as ClockIcon,
  CalendarToday as CalendarIcon,
  Description as DocIcon,
  Assignment as JobIcon,
  Apartment as CompanyIcon,
  History as HistoryIcon,
  Comment as CommentIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Schedule as ScheduleIcon,
  NotificationsActive as ReminderIcon,
  Send as SendIcon,
  HourglassEmpty as HourglassIcon,
  Timer as TimerIcon,
  Article as ArticleIcon,
  AccountBalance as BankIcon,
  Gavel as LicenseIcon,
  AttachFile as AttachFileIcon,
  CheckCircleOutline as CheckOutlineIcon,
  RadioButtonUnchecked as UncheckedIcon,
  Notifications as NotificationIcon,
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

const ReasonBadge = styled(Chip)(({ reason }) => {
  const reasonColors = {
    incomplete_documents: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    awaiting_info: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    under_review: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    additional_verification: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
    awaiting_payment: { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' },
  };

  const colors = reasonColors[reason] || reasonColors.awaiting_info;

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
  background: '#fbbf24',
  position: 'absolute',
  left: 0,
  top: 0,
  borderRadius: '16px 0 0 16px',
}));

const DocumentItem = styled(Paper)(({ completed }) => ({
  padding: '12px 16px',
  background: completed ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
  borderRadius: 12,
  border: `1px solid ${completed ? '#22c55e' : '#ef4444'}`,
  marginBottom: 8,
  transition: 'all 0.2s ease',
  '&:hover': {
    background: completed ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
  },
}));

// ============================================================
// PENDING REASONS & DOCUMENT TYPES
// ============================================================

const pendingReasons = {
  incomplete_documents: {
    label: 'Incomplete Documents',
    icon: DocIcon,
    color: '#ef4444',
    description: 'Missing required documents',
  },
  awaiting_info: {
    label: 'Awaiting Information',
    icon: InfoIcon,
    color: '#fbbf24',
    description: 'Additional info requested',
  },
  under_review: {
    label: 'Under Review',
    icon: HourglassIcon,
    color: '#3b82f6',
    description: 'Documents being reviewed',
  },
  additional_verification: {
    label: 'Additional Verification',
    icon: WarningIcon,
    color: '#8b5cf6',
    description: 'Extra verification needed',
  },
  awaiting_payment: {
    label: 'Awaiting Payment',
    icon: BankIcon,
    color: '#f97316',
    description: 'Subscription payment pending',
  },
};

const documentTypes = {
  business_license: { label: 'Business License', required: true },
  tax_certificate: { label: 'Tax Certificate', required: true },
  bank_details: { label: 'Bank Details', required: true },
  address_proof: { label: 'Address Proof', required: true },
  incorporation_certificate: { label: 'Incorporation Certificate', required: false },
  authorization_letter: { label: 'Authorization Letter', required: false },
};

// ============================================================
// MOCK DATA - PENDING EMPLOYERS
// ============================================================

const mockPendingEmployers = [
  {
    id: 301,
    companyName: 'StartupHub Technologies',
    logo: null,
    contactPerson: 'Arjun Reddy',
    email: 'arjun@startuphub.io',
    phone: '+91 98765 11111',
    website: 'www.startuphub.io',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    industry: 'Information Technology',
    companySize: 'small',
    employeeCount: 35,
    foundedYear: 2022,
    submittedOn: '2024-01-18',
    daysWaiting: 5,
    pendingReason: 'incomplete_documents',
    completionPercentage: 60,
    remindersSent: 2,
    lastReminderDate: '2024-01-21',
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: false },
      bank_details: { uploaded: false, verified: false },
      address_proof: { uploaded: true, verified: false },
      incorporation_certificate: { uploaded: false, verified: false },
      authorization_letter: { uploaded: false, verified: false },
    },
    missingDocuments: ['Bank Details', 'Incorporation Certificate'],
    adminNotes: 'Company is missing bank verification. Two reminders sent. Waiting for response.',
    history: [
      { date: '2024-01-18', action: 'Registration', by: 'System', details: 'Initial registration' },
      { date: '2024-01-19', action: 'Documents Uploaded', by: 'Arjun Reddy', details: '3 documents submitted' },
      { date: '2024-01-20', action: 'Reminder Sent', by: 'System', details: 'Email for missing documents' },
      { date: '2024-01-21', action: '2nd Reminder Sent', by: 'Admin User', details: 'Follow-up email sent' },
    ],
  },
  {
    id: 302,
    companyName: 'RetailPro Solutions',
    logo: null,
    contactPerson: 'Priya Sharma',
    email: 'priya@retailpro.com',
    phone: '+91 87654 22222',
    website: 'www.retailpro.com',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    industry: 'Retail',
    companySize: 'medium',
    employeeCount: 125,
    foundedYear: 2019,
    submittedOn: '2024-01-20',
    daysWaiting: 3,
    pendingReason: 'awaiting_info',
    completionPercentage: 75,
    remindersSent: 1,
    lastReminderDate: '2024-01-22',
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: true },
      bank_details: { uploaded: true, verified: true },
      address_proof: { uploaded: true, verified: false },
      incorporation_certificate: { uploaded: false, verified: false },
      authorization_letter: { uploaded: false, verified: false },
    },
    missingDocuments: ['Address Proof Clarification'],
    adminNotes: 'Address proof document is unclear. Requested clearer copy. Awaiting resubmission.',
    history: [
      { date: '2024-01-20', action: 'Registration', by: 'System', details: 'Company registered' },
      { date: '2024-01-20', action: 'Documents Submitted', by: 'Priya Sharma', details: 'All documents uploaded' },
      { date: '2024-01-21', action: 'Info Requested', by: 'Admin User', details: 'Clearer address proof needed' },
      { date: '2024-01-22', action: 'Reminder Sent', by: 'System', details: 'Follow-up email' },
    ],
  },
  {
    id: 303,
    companyName: 'EduTech Academy',
    logo: null,
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@edutech.in',
    phone: '+91 76543 33333',
    website: 'www.edutech.in',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    industry: 'Education',
    companySize: 'small',
    employeeCount: 45,
    foundedYear: 2021,
    submittedOn: '2024-01-16',
    daysWaiting: 7,
    pendingReason: 'under_review',
    completionPercentage: 90,
    remindersSent: 0,
    lastReminderDate: null,
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: true },
      bank_details: { uploaded: true, verified: true },
      address_proof: { uploaded: true, verified: true },
      incorporation_certificate: { uploaded: true, verified: false },
      authorization_letter: { uploaded: true, verified: false },
    },
    missingDocuments: [],
    adminNotes: 'All documents submitted. Final review in progress. Expected approval within 2 days.',
    history: [
      { date: '2024-01-16', action: 'Registration', by: 'System', details: 'Education company' },
      { date: '2024-01-16', action: 'All Documents', by: 'Rajesh Kumar', details: 'Complete submission' },
      { date: '2024-01-17', action: 'Review Started', by: 'Admin User', details: 'Document verification' },
      { date: '2024-01-19', action: 'In Final Review', by: 'Senior Admin', details: 'Last verification stage' },
    ],
  },
  {
    id: 304,
    companyName: 'HealthCare Plus',
    logo: null,
    contactPerson: 'Dr. Neha Patel',
    email: 'neha@healthcareplus.in',
    phone: '+91 65432 44444',
    website: 'www.healthcareplus.in',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    industry: 'Healthcare',
    companySize: 'medium',
    employeeCount: 180,
    foundedYear: 2017,
    submittedOn: '2024-01-15',
    daysWaiting: 8,
    pendingReason: 'additional_verification',
    completionPercentage: 85,
    remindersSent: 3,
    lastReminderDate: '2024-01-22',
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: true },
      bank_details: { uploaded: true, verified: true },
      address_proof: { uploaded: true, verified: true },
      incorporation_certificate: { uploaded: true, verified: false },
      authorization_letter: { uploaded: true, verified: true },
    },
    missingDocuments: ['Medical License Verification'],
    adminNotes: 'Healthcare sector requires additional medical licensing verification. Awaiting external confirmation.',
    history: [
      { date: '2024-01-15', action: 'Registration', by: 'System', details: 'Healthcare provider' },
      { date: '2024-01-15', action: 'Documents Submitted', by: 'Dr. Neha Patel', details: 'All docs uploaded' },
      { date: '2024-01-17', action: 'Additional Verification', by: 'Senior Admin', details: 'Medical license check initiated' },
      { date: '2024-01-20', action: 'Reminder Sent', by: 'System', details: 'Status update requested' },
    ],
  },
  {
    id: 305,
    companyName: 'LogiTrans Services',
    logo: null,
    contactPerson: 'Vikram Singh',
    email: 'vikram@logitrans.com',
    phone: '+91 54321 55555',
    website: 'www.logitrans.com',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    industry: 'Logistics',
    companySize: 'large',
    employeeCount: 350,
    foundedYear: 2015,
    submittedOn: '2024-01-21',
    daysWaiting: 2,
    pendingReason: 'awaiting_payment',
    completionPercentage: 100,
    remindersSent: 1,
    lastReminderDate: '2024-01-22',
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: true },
      bank_details: { uploaded: true, verified: true },
      address_proof: { uploaded: true, verified: true },
      incorporation_certificate: { uploaded: true, verified: true },
      authorization_letter: { uploaded: true, verified: true },
    },
    missingDocuments: [],
    adminNotes: 'All verification complete. Waiting for subscription payment to activate account.',
    history: [
      { date: '2024-01-21', action: 'Registration', by: 'System', details: 'Logistics company' },
      { date: '2024-01-21', action: 'All Documents', by: 'Vikram Singh', details: 'Complete submission' },
      { date: '2024-01-21', action: 'Verification Complete', by: 'Admin User', details: 'All docs verified' },
      { date: '2024-01-22', action: 'Payment Reminder', by: 'System', details: 'Subscription payment link sent' },
    ],
  },
  {
    id: 306,
    companyName: 'FinTech Innovations',
    logo: null,
    contactPerson: 'Ananya Iyer',
    email: 'ananya@fintech.io',
    phone: '+91 43210 66666',
    website: 'www.fintech.io',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    industry: 'Finance & Banking',
    companySize: 'medium',
    employeeCount: 95,
    foundedYear: 2020,
    submittedOn: '2024-01-19',
    daysWaiting: 4,
    pendingReason: 'incomplete_documents',
    completionPercentage: 50,
    remindersSent: 1,
    lastReminderDate: '2024-01-21',
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: false, verified: false },
      bank_details: { uploaded: true, verified: false },
      address_proof: { uploaded: false, verified: false },
      incorporation_certificate: { uploaded: false, verified: false },
      authorization_letter: { uploaded: false, verified: false },
    },
    missingDocuments: ['Tax Certificate', 'Address Proof', 'Authorization Letter'],
    adminNotes: 'Multiple documents missing. First reminder sent. Needs follow-up.',
    history: [
      { date: '2024-01-19', action: 'Registration', by: 'System', details: 'FinTech startup' },
      { date: '2024-01-19', action: 'Partial Submission', by: 'Ananya Iyer', details: '2 documents uploaded' },
      { date: '2024-01-21', action: 'Reminder Sent', by: 'System', details: 'Missing documents list sent' },
    ],
  },
  {
    id: 307,
    companyName: 'MediaCraft Studios',
    logo: null,
    contactPerson: 'Karan Malhotra',
    email: 'karan@mediacraft.in',
    phone: '+91 32109 77777',
    website: 'www.mediacraft.in',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    industry: 'Media & Entertainment',
    companySize: 'small',
    employeeCount: 28,
    foundedYear: 2023,
    submittedOn: '2024-01-22',
    daysWaiting: 1,
    pendingReason: 'awaiting_info',
    completionPercentage: 70,
    remindersSent: 0,
    lastReminderDate: null,
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: false },
      bank_details: { uploaded: true, verified: false },
      address_proof: { uploaded: true, verified: true },
      incorporation_certificate: { uploaded: false, verified: false },
      authorization_letter: { uploaded: false, verified: false },
    },
    missingDocuments: ['Business Classification'],
    adminNotes: 'Need clarification on business type. Email sent requesting additional info.',
    history: [
      { date: '2024-01-22', action: 'Registration', by: 'System', details: 'Media production' },
      { date: '2024-01-22', action: 'Documents Uploaded', by: 'Karan Malhotra', details: '4 documents submitted' },
      { date: '2024-01-22', action: 'Info Requested', by: 'Admin User', details: 'Business type clarification' },
    ],
  },
  {
    id: 308,
    companyName: 'GreenEnergy Corp',
    logo: null,
    contactPerson: 'Divya Reddy',
    email: 'divya@greenenergy.co.in',
    phone: '+91 21098 88888',
    website: 'www.greenenergy.co.in',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    industry: 'Energy',
    companySize: 'medium',
    employeeCount: 110,
    foundedYear: 2018,
    submittedOn: '2024-01-17',
    daysWaiting: 6,
    pendingReason: 'under_review',
    completionPercentage: 95,
    remindersSent: 0,
    lastReminderDate: null,
    documents: {
      business_license: { uploaded: true, verified: true },
      tax_certificate: { uploaded: true, verified: true },
      bank_details: { uploaded: true, verified: true },
      address_proof: { uploaded: true, verified: true },
      incorporation_certificate: { uploaded: true, verified: true },
      authorization_letter: { uploaded: true, verified: false },
    },
    missingDocuments: [],
    adminNotes: 'Almost ready for approval. Final authorization letter verification in progress.',
    history: [
      { date: '2024-01-17', action: 'Registration', by: 'System', details: 'Green energy company' },
      { date: '2024-01-17', action: 'Complete Submission', by: 'Divya Reddy', details: 'All documents uploaded' },
      { date: '2024-01-18', action: 'Review Started', by: 'Admin User', details: 'Verification initiated' },
      { date: '2024-01-20', action: 'Final Review', by: 'Senior Admin', details: 'Last checks' },
    ],
  },
];

// Calculate statistics
const calculateStats = (employers) => {
  const total = employers.length;
  const incompleteDocuments = employers.filter(e => e.pendingReason === 'incomplete_documents').length;
  const awaitingInfo = employers.filter(e => e.pendingReason === 'awaiting_info').length;
  const underReview = employers.filter(e => e.pendingReason === 'under_review').length;
  const totalReminders = employers.reduce((sum, e) => sum + e.remindersSent, 0);
  const avgWaitDays = Math.round(employers.reduce((sum, e) => sum + e.daysWaiting, 0) / total);

  return { total, incompleteDocuments, awaitingInfo, underReview, totalReminders, avgWaitDays };
};

// ============================================================
// PENDING DETAILS DIALOG
// ============================================================

const PendingDetailsDialog = ({ open, onClose, employer, onAction }) => {
  const [action, setAction] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [selectedDocs, setSelectedDocs] = useState([]);

  if (!employer) return null;

  const handleAction = () => {
    onAction(employer, action, { adminNotes, selectedDocs });
    setAction(null);
    setAdminNotes('');
    setSelectedDocs([]);
    onClose();
  };

  const completedDocs = Object.values(employer.documents).filter(d => d.uploaded && d.verified).length;
  const totalDocs = Object.keys(employer.documents).length;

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
              <PendingIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {employer.companyName}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                Waiting for {employer.daysWaiting} days
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ReasonBadge
              label={pendingReasons[employer.pendingReason]?.label}
              reason={employer.pendingReason}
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
              Completion Progress
            </Typography>
            <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
              {employer.completionPercentage}% Complete
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={employer.completionPercentage}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'rgba(255,255,255,0.1)',
              '& .MuiLinearProgress-bar': {
                bgcolor: employer.completionPercentage >= 80 ? '#22c55e' : 
                        employer.completionPercentage >= 50 ? '#fbbf24' : '#ef4444',
              },
            }}
          />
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
                Reminders Sent
              </Typography>
              <Typography variant="body2" sx={{ color: employer.remindersSent > 2 ? '#ef4444' : '#fff', fontWeight: 600 }}>
                {employer.remindersSent} reminder{employer.remindersSent !== 1 ? 's' : ''}
              </Typography>
            </Grid>
          </Grid>
        </InfoCard>

        {/* Documents Status */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Documents ({completedDocs}/{totalDocs} Complete)
        </Typography>
        <Box sx={{ mb: 3 }}>
          {Object.entries(documentTypes).map(([key, doc]) => {
            const docData = employer.documents[key];
            const isComplete = docData.uploaded && docData.verified;

            return (
              <DocumentItem key={key} completed={isComplete}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {isComplete ? (
                      <CheckCircleOutline sx={{ color: '#22c55e', fontSize: 24 }} />
                    ) : (
                      <UncheckedIcon sx={{ color: '#ef4444', fontSize: 24 }} />
                    )}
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
                        {!docData.uploaded ? 'Not uploaded' : 
                         !docData.verified ? 'Uploaded, awaiting verification' : 
                         'Complete'}
                      </Typography>
                    </Box>
                  </Box>
                  {isComplete && (
                    <Chip 
                      label="✓ Complete" 
                      size="small" 
                      sx={{ 
                        bgcolor: 'rgba(34, 197, 94, 0.2)', 
                        color: '#22c55e', 
                        border: '1px solid #22c55e',
                        fontWeight: 600,
                      }} 
                    />
                  )}
                </Box>
              </DocumentItem>
            );
          })}
        </Box>

        {/* Missing Documents */}
        {employer.missingDocuments.length > 0 && (
          <>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
              Missing/Pending Items
            </Typography>
            <InfoCard sx={{ mb: 3, bgcolor: 'rgba(239, 68, 68, 0.1)' }}>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {employer.missingDocuments.map((doc, index) => (
                  <Chip
                    key={index}
                    label={doc}
                    size="small"
                    icon={<ErrorIcon />}
                    sx={{
                      bgcolor: 'rgba(239, 68, 68, 0.2)',
                      color: '#ef4444',
                      border: '1px solid #ef4444',
                    }}
                  />
                ))}
              </Box>
            </InfoCard>
          </>
        )}

        {/* Admin Notes */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          Admin Notes
        </Typography>
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            {employer.adminNotes}
          </Typography>
        </InfoCard>

        {/* History */}
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
          History
        </Typography>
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
                  <TimelineDot sx={{ bgcolor: '#fbbf24' }} />
                  {index < employer.history.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(251, 191, 36, 0.3)' }} />}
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

        {/* Action Selection */}
        {action === 'request_info' && (
          <InfoCard sx={{ mt: 3 }}>
            <Typography variant="body2" sx={{ color: '#fff', mb: 2, fontWeight: 600 }}>
              Request Additional Information
            </Typography>
            <SearchField
              fullWidth
              multiline
              rows={3}
              label="Message to Employer"
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="What additional information do you need..."
            />
          </InfoCard>
        )}

        {(action === 'approve' || action === 'reject') && (
          <InfoCard sx={{ mt: 3 }}>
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
            sx={{
              background: 
                action === 'approve' ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' :
                action === 'reject' ? 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)' :
                action === 'send_reminder' ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' :
                'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              '&:hover': {
                background: 
                  action === 'approve' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' :
                  action === 'reject' ? 'linear-gradient(135deg, #7f1d1d 0%, #5f1515 100%)' :
                  action === 'send_reminder' ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)' :
                  'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              },
            }}
          >
            Confirm {action === 'approve' ? 'Approval' : action === 'reject' ? 'Rejection' : action === 'send_reminder' ? 'Send' : 'Request'}
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              startIcon={<SendIcon />}
              onClick={() => setAction('send_reminder')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                },
              }}
            >
              Send Reminder
            </Button>
            <Button
              variant="contained"
              startIcon={<InfoIcon />}
              onClick={() => setAction('request_info')}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                },
              }}
            >
              Request Info
            </Button>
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

const PendingEmployers = () => {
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
    pendingReason: [],
    industry: [],
    location: '',
    daysWaiting: 'all',
    completionPercentage: 'all',
  });

  const stats = calculateStats(mockPendingEmployers);

  // Filtering & Search Logic
  const filteredEmployers = useMemo(() => {
    return mockPendingEmployers.filter(employer => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        employer.companyName.toLowerCase().includes(searchLower) ||
        employer.email.toLowerCase().includes(searchLower) ||
        employer.contactPerson.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.pendingReason.length > 0 && !filters.pendingReason.includes(employer.pendingReason)) {
        return false;
      }

      if (filters.industry.length > 0 && !filters.industry.includes(employer.industry)) {
        return false;
      }

      if (filters.location && !employer.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      if (filters.daysWaiting !== 'all') {
        if (filters.daysWaiting === 'recent' && employer.daysWaiting > 3) return false;
        if (filters.daysWaiting === 'medium' && (employer.daysWaiting <= 3 || employer.daysWaiting > 7)) return false;
        if (filters.daysWaiting === 'old' && employer.daysWaiting <= 7) return false;
      }

      if (filters.completionPercentage !== 'all') {
        if (filters.completionPercentage === 'high' && employer.completionPercentage < 80) return false;
        if (filters.completionPercentage === 'medium' && (employer.completionPercentage < 50 || employer.completionPercentage >= 80)) return false;
        if (filters.completionPercentage === 'low' && employer.completionPercentage >= 50) return false;
      }

      return true;
    });
  }, [mockPendingEmployers, searchQuery, filters]);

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
      request_info: `📧 Additional info requested from ${employer.companyName}`,
      send_reminder: `📧 Reminder sent to ${employer.companyName}`,
    };
    
    setSnackbar({ 
      open: true, 
      message: messages[action], 
      severity: action === 'approve' ? 'success' : action === 'reject' ? 'error' : 'info'
    });
  };

  const handleBulkReminder = () => {
    console.log('Sending bulk reminder to:', selected);
    setSnackbar({ 
      open: true, 
      message: `📧 Reminder sent to ${selected.length} employers`, 
      severity: 'info' 
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredEmployers.length} pending employers to ${format}`);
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
                  Total Pending
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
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
                  Incomplete Docs
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.incompleteDocuments}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <DocIcon sx={{ color: '#ef4444', fontSize: 28 }} />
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
                  Awaiting Info
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.awaitingInfo}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <InfoIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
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
                  Under Review
                </Typography>
                <Typography variant="h4" sx={{ color: '#3b82f6', fontWeight: 700 }}>
                  {stats.underReview}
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
                  Total Reminders
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.totalReminders}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <ReminderIcon sx={{ color: '#667eea', fontSize: 28 }} />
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
                  {stats.avgWaitDays}d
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
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Pending Reason</InputLabel>
              <StyledSelect
                multiple
                value={filters.pendingReason}
                onChange={(e) => setFilters({ ...filters, pendingReason: e.target.value })}
                label="Pending Reason"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.keys(pendingReasons).map((reason) => (
                  <MenuItem key={reason} value={reason} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.pendingReason.includes(reason)} />
                    <ListItemText primary={pendingReasons[reason].label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Days Waiting</InputLabel>
              <StyledSelect
                value={filters.daysWaiting}
                onChange={(e) => setFilters({ ...filters, daysWaiting: e.target.value })}
                label="Days Waiting"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="recent" sx={{ color: '#fff' }}>Recent (0-3 days)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (4-7 days)</MenuItem>
                <MenuItem value="old" sx={{ color: '#fff' }}>Old (8+ days)</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Completion</InputLabel>
              <StyledSelect
                value={filters.completionPercentage}
                onChange={(e) => setFilters({ ...filters, completionPercentage: e.target.value })}
                label="Completion"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="high" sx={{ color: '#fff' }}>High (80%+)</MenuItem>
                <MenuItem value="medium" sx={{ color: '#fff' }}>Medium (50-79%)</MenuItem>
                <MenuItem value="low" sx={{ color: '#fff' }}>Low (50%)</MenuItem>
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
                  pendingReason: [],
                  industry: [],
                  location: '',
                  daysWaiting: 'all',
                  completionPercentage: 'all',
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
            startIcon={<SendIcon />}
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
                  checked={selected.length === paginatedEmployers.length && paginatedEmployers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedEmployers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Industry</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Completion</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Days Waiting</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Reason</TableCell>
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
                    <Avatar sx={{ bgcolor: '#fbbf24' }}>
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
                      {employer.completionPercentage}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={employer.completionPercentage}
                      sx={{
                        height: 4,
                        borderRadius: 2,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: employer.completionPercentage >= 80 ? '#22c55e' : 
                                  employer.completionPercentage >= 50 ? '#fbbf24' : '#ef4444',
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ 
                    color: employer.daysWaiting > 7 ? '#ef4444' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysWaiting} days
                  </Typography>
                </TableCell>
                <TableCell>
                  <ReasonBadge
                    label={pendingReasons[employer.pendingReason]?.label}
                    reason={employer.pendingReason}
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
                <ReasonBadge
                  label={pendingReasons[employer.pendingReason]?.label.split(' ')[0]}
                  reason={employer.pendingReason}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2, ml: 1 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#fbbf24', mb: 1.5 }}>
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
                    Completion
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.completionPercentage >= 80 ? '#22c55e' : 
                          employer.completionPercentage >= 50 ? '#fbbf24' : '#ef4444', 
                    fontWeight: 600 
                  }}>
                    {employer.completionPercentage}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={employer.completionPercentage}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    mb: 2,
                    '& .MuiLinearProgress-bar': {
                      bgcolor: employer.completionPercentage >= 80 ? '#22c55e' : 
                              employer.completionPercentage >= 50 ? '#fbbf24' : '#ef4444',
                    },
                  }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Days Waiting
                  </Typography>
                  <Typography variant="caption" sx={{ 
                    color: employer.daysWaiting > 7 ? '#ef4444' : '#fff', 
                    fontWeight: 600 
                  }}>
                    {employer.daysWaiting} days
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Reminders
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    {employer.remindersSent} sent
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
                  Review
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
          Pending Employers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Incomplete employer applications and follow-up management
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

export default PendingEmployers;