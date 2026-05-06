// ================================================================
// JOBSEEKER BILLING HISTORY - COMPLETE COMPONENT
// Professional billing and payment history management
// Features: Transactions, Invoices, Downloads, Filters, Analytics
// Matching JobSeeker Dashboard Design System
// ================================================================

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  Button,
  IconButton,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Card,
  CardContent,
  Grid,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  FormControl,
  Select,
  InputLabel,
  Avatar,
  Badge,
  Tooltip,
  LinearProgress,
  Collapse,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  Switch,
  FormControlLabel,
  Checkbox,
  ToggleButton,
  ToggleButtonGroup,
  Snackbar,
  Skeleton,
  Fade,
  Zoom,
  Slide,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Breadcrumbs,
  Link,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Download as DownloadIcon,
  Receipt as ReceiptIcon,
  CreditCard as CardIcon,
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  MoreVert as MoreIcon,
  Visibility as ViewIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  AttachMoney as MoneyIcon,
  CalendarToday as CalendarIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Payment as PaymentIcon,
  AccountBalance as BankIcon,
  Close as CloseIcon,
  Info as InfoIcon,
  Refresh as RefreshIcon,
  ViewList as ListViewIcon,
  ViewModule as GridViewIcon,
  Sort as SortIcon,
  FileDownload as ExportIcon,
  History as HistoryIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  LocalOffer as DiscountIcon,
  CardMembership as MembershipIcon,
  AutoAwesome as PremiumIcon,
  WorkspacePremium as ProIcon,
  Shield as ShieldIcon,
  Verified as VerifiedIcon,
  Schedule as ScheduleIcon,
  Assessment as AssessmentIcon,
  PieChart as ChartIcon,
  ShowChart as GraphIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  ContentCopy as CopyIcon,
  Share as ShareIcon,
  GetApp as GetAppIcon,
  ReceiptLong as InvoiceIcon,
  Payments as PaymentsIcon,
  AccountBalanceWallet as WalletIcon,
  QrCode as QrCodeIcon,
  PhoneAndroid as UPIIcon,
  Help as HelpIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  KeyboardArrowDown as ArrowDownIcon,
  KeyboardArrowUp as ArrowUpIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  DateRange as DateRangeIcon,
  Today as TodayIcon,
  Event as EventIcon,
  Loop as RecurringIcon,
  Timer as TimerIcon,
  Autorenew as AutorenewIcon,
} from '@mui/icons-material';
import { styled, alpha, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const scaleIn = keyframes`
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  padding: theme.spacing(3),
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
    : 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2),
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: 20,
  padding: theme.spacing(4),
  marginBottom: theme.spacing(3),
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)'
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(30%, -30%)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '200px',
    height: '200px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(-30%, 30%)',
  },
}));

const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(2.5),
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${scaleIn} 0.5s ease-out`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '80px',
    height: '80px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(20%, -20%)',
  },
}));

const ContentCard = styled(Paper)(({ theme }) => ({
  borderRadius: 16,
  padding: theme.spacing(3),
  animation: `${slideIn} 0.4s ease-out`,
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(0, 0, 0, 0.3)'
    : '0 4px 20px rgba(0, 0, 0, 0.08)',
  background: theme.palette.mode === 'dark'
    ? alpha(theme.palette.background.paper, 0.9)
    : theme.palette.background.paper,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
}));

const StatusChip = styled(Chip)(({ status }) => {
  const colors = {
    paid: { bg: '#10b981', color: '#ffffff' },
    completed: { bg: '#10b981', color: '#ffffff' },
    success: { bg: '#10b981', color: '#ffffff' },
    pending: { bg: '#f59e0b', color: '#ffffff' },
    processing: { bg: '#3b82f6', color: '#ffffff' },
    failed: { bg: '#ef4444', color: '#ffffff' },
    refunded: { bg: '#6b7280', color: '#ffffff' },
    cancelled: { bg: '#ef4444', color: '#ffffff' },
    upcoming: { bg: '#8b5cf6', color: '#ffffff' },
  };
  const colorSet = colors[status] || colors.pending;

  return {
    backgroundColor: colorSet.bg,
    color: colorSet.color,
    fontWeight: 700,
    fontSize: '0.75rem',
    height: 28,
    borderRadius: 8,
    '& .MuiChip-icon': {
      color: colorSet.color,
    },
  };
});

const TransactionRow = styled(TableRow)(({ theme }) => ({
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    transform: 'scale(1.002)',
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const TransactionCard = styled(Card)(({ theme, status }) => {
  const borderColors = {
    paid: '#10b981',
    completed: '#10b981',
    pending: '#f59e0b',
    failed: '#ef4444',
    refunded: '#6b7280',
  };

  return {
    borderRadius: 16,
    padding: theme.spacing(2),
    marginBottom: theme.spacing(2),
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    borderLeft: `4px solid ${borderColors[status] || '#6b7280'}`,
    transition: 'all 0.3s ease',
    animation: `${fadeIn} 0.4s ease-out`,
    '&:hover': {
      transform: 'translateX(5px)',
      boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
    },
  };
});

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff',
  fontWeight: 700,
  borderRadius: 12,
  padding: '10px 24px',
  textTransform: 'none',
  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #5a67d8 0%, #6b46a1 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.5)',
  },
}));

const SearchTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: alpha(theme.palette.background.paper, 0.9),
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme.palette.background.paper,
      boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.1)}`,
    },
    '&.Mui-focused': {
      backgroundColor: theme.palette.background.paper,
      boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
    },
  },
}));

const FilterChip = styled(Chip)(({ theme, selected }) => ({
  borderRadius: 20,
  fontWeight: 600,
  transition: 'all 0.2s ease',
  backgroundColor: selected
    ? theme.palette.primary.main
    : alpha(theme.palette.primary.main, 0.1),
  color: selected ? '#ffffff' : theme.palette.primary.main,
  border: `1px solid ${selected ? theme.palette.primary.main : 'transparent'}`,
  '&:hover': {
    backgroundColor: selected
      ? theme.palette.primary.dark
      : alpha(theme.palette.primary.main, 0.2),
    transform: 'scale(1.02)',
  },
}));

const QuickActionButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.2),
    transform: 'scale(1.1)',
  },
}));

const InvoicePreviewCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 16,
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
    : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
}));

// ============================================
// MOCK DATA
// ============================================
const mockTransactions = [
  {
    id: 'TXN-2024-001',
    invoiceId: 'INV-2024-001',
    date: '2024-12-01',
    description: 'Premium Plan - Monthly Subscription',
    planType: 'premium',
    amount: 999.00,
    tax: 179.82,
    total: 1178.82,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'Credit Card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    billingPeriod: 'Dec 1 - Dec 31, 2024',
    features: ['Priority Applications', 'Advanced AI Insights', 'Interview Coaching', 'No Ads'],
    receiptUrl: '/receipts/txn-001.pdf',
    invoiceUrl: '/invoices/inv-001.pdf',
    transactionRef: 'pay_PQR123456789',
    autoRenewal: true,
    nextBillingDate: '2025-01-01',
  },
  {
    id: 'TXN-2024-002',
    invoiceId: 'INV-2024-002',
    date: '2024-11-01',
    description: 'Premium Plan - Monthly Subscription',
    planType: 'premium',
    amount: 999.00,
    tax: 179.82,
    total: 1178.82,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'Credit Card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    billingPeriod: 'Nov 1 - Nov 30, 2024',
    features: ['Priority Applications', 'Advanced AI Insights', 'Interview Coaching', 'No Ads'],
    receiptUrl: '/receipts/txn-002.pdf',
    invoiceUrl: '/invoices/inv-002.pdf',
    transactionRef: 'pay_ABC987654321',
    autoRenewal: true,
    nextBillingDate: '2024-12-01',
  },
  {
    id: 'TXN-2024-003',
    invoiceId: 'INV-2024-003',
    date: '2024-10-15',
    description: 'Resume Review Add-on',
    planType: 'addon',
    amount: 299.00,
    tax: 53.82,
    total: 352.82,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'UPI',
    upiId: 'user@paytm',
    billingPeriod: 'One-time',
    features: ['Expert Resume Review', 'Personalized Feedback', 'ATS Optimization Tips'],
    receiptUrl: '/receipts/txn-003.pdf',
    invoiceUrl: '/invoices/inv-003.pdf',
    transactionRef: 'pay_UPI456789012',
    autoRenewal: false,
  },
  {
    id: 'TXN-2024-004',
    invoiceId: 'INV-2024-004',
    date: '2024-10-01',
    description: 'Premium Plan - Monthly Subscription',
    planType: 'premium',
    amount: 999.00,
    tax: 179.82,
    total: 1178.82,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'Net Banking',
    bankName: 'HDFC Bank',
    billingPeriod: 'Oct 1 - Oct 31, 2024',
    features: ['Priority Applications', 'Advanced AI Insights', 'Interview Coaching', 'No Ads'],
    receiptUrl: '/receipts/txn-004.pdf',
    invoiceUrl: '/invoices/inv-004.pdf',
    transactionRef: 'pay_NB789012345',
    autoRenewal: true,
    nextBillingDate: '2024-11-01',
  },
  {
    id: 'TXN-2024-005',
    invoiceId: 'INV-2024-005',
    date: '2024-09-20',
    description: 'Interview Coaching Session',
    planType: 'addon',
    amount: 499.00,
    tax: 89.82,
    total: 588.82,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'Wallet',
    walletName: 'Paytm Wallet',
    billingPeriod: 'One-time',
    features: ['1-on-1 Coaching', '60 Min Session', 'Mock Interview', 'Feedback Report'],
    receiptUrl: '/receipts/txn-005.pdf',
    invoiceUrl: '/invoices/inv-005.pdf',
    transactionRef: 'pay_WAL012345678',
    autoRenewal: false,
  },
  {
    id: 'TXN-2024-006',
    invoiceId: 'INV-2024-006',
    date: '2024-09-01',
    description: 'Premium Plan - Monthly Subscription',
    planType: 'premium',
    amount: 999.00,
    tax: 179.82,
    total: 1178.82,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'Credit Card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    billingPeriod: 'Sep 1 - Sep 30, 2024',
    features: ['Priority Applications', 'Advanced AI Insights', 'Interview Coaching', 'No Ads'],
    receiptUrl: '/receipts/txn-006.pdf',
    invoiceUrl: '/invoices/inv-006.pdf',
    transactionRef: 'pay_CC345678901',
    autoRenewal: true,
    nextBillingDate: '2024-10-01',
  },
  {
    id: 'TXN-2024-007',
    invoiceId: 'INV-2024-007',
    date: '2024-08-15',
    description: 'Premium Plan Upgrade',
    planType: 'upgrade',
    amount: 500.00,
    tax: 90.00,
    total: 590.00,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'Credit Card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    billingPeriod: 'Pro-rated',
    features: ['Upgraded from Free to Premium', 'Instant Activation'],
    receiptUrl: '/receipts/txn-007.pdf',
    invoiceUrl: '/invoices/inv-007.pdf',
    transactionRef: 'pay_UP567890123',
    autoRenewal: true,
  },
  {
    id: 'TXN-2024-008',
    invoiceId: 'INV-2024-008',
    date: '2024-07-25',
    description: 'Salary Insights Report',
    planType: 'addon',
    amount: 199.00,
    tax: 35.82,
    total: 234.82,
    currency: '₹',
    status: 'refunded',
    paymentMethod: 'Credit Card',
    cardLast4: '4242',
    cardBrand: 'Visa',
    billingPeriod: 'One-time',
    features: ['Detailed Salary Analysis', 'Industry Comparison', 'Negotiation Tips'],
    receiptUrl: '/receipts/txn-008.pdf',
    invoiceUrl: '/invoices/inv-008.pdf',
    transactionRef: 'pay_SR890123456',
    refundDate: '2024-07-28',
    refundReason: 'Service not as expected',
    autoRenewal: false,
  },
  {
    id: 'TXN-2024-009',
    invoiceId: 'INV-2024-009',
    date: '2024-12-05',
    description: 'Career Coaching Package',
    planType: 'addon',
    amount: 1499.00,
    tax: 269.82,
    total: 1768.82,
    currency: '₹',
    status: 'pending',
    paymentMethod: 'Net Banking',
    bankName: 'SBI',
    billingPeriod: 'One-time',
    features: ['3 Coaching Sessions', 'Career Roadmap', 'LinkedIn Optimization', 'Follow-up Support'],
    receiptUrl: null,
    invoiceUrl: '/invoices/inv-009.pdf',
    transactionRef: 'pay_CC901234567',
    autoRenewal: false,
  },
  {
    id: 'TXN-2024-010',
    invoiceId: 'INV-2024-010',
    date: '2024-06-01',
    description: 'Free Plan',
    planType: 'free',
    amount: 0.00,
    tax: 0.00,
    total: 0.00,
    currency: '₹',
    status: 'paid',
    paymentMethod: 'N/A',
    billingPeriod: 'Jun 1 - Jul 31, 2024',
    features: ['Basic Job Search', 'Resume Builder', 'Email Support'],
    receiptUrl: null,
    invoiceUrl: null,
    transactionRef: 'FREE_PLAN',
    autoRenewal: false,
  },
];

const mockUpcomingPayments = [
  {
    id: 'UPC-001',
    date: '2025-01-01',
    description: 'Premium Plan - Monthly Subscription',
    amount: 1178.82,
    currency: '₹',
    status: 'upcoming',
    paymentMethod: 'Credit Card ending in 4242',
    autoRenewal: true,
  },
];

// ============================================
// MAIN COMPONENT
// ============================================
const BillingHistory = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  // State Management
  const [transactions] = useState(mockTransactions);
  const [upcomingPayments] = useState(mockUpcomingPayments);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2024');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('date');
  const [order, setOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('table');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [invoiceDialogOpen, setInvoiceDialogOpen] = useState(false);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [currentTransaction, setCurrentTransaction] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);

  // Calculate Statistics
  const stats = useMemo(() => {
    const paidTransactions = transactions.filter(t => t.status === 'paid');
    const currentYear = transactions.filter(t => t.date.startsWith(selectedYear));
    const currentMonth = transactions.filter(t => {
      const now = new Date();
      const txnDate = new Date(t.date);
      return txnDate.getMonth() === now.getMonth() && txnDate.getFullYear() === now.getFullYear();
    });

    return {
      totalSpent: paidTransactions.reduce((sum, t) => sum + t.total, 0),
      totalTransactions: transactions.length,
      paidCount: paidTransactions.length,
      pendingCount: transactions.filter(t => t.status === 'pending').length,
      refundedCount: transactions.filter(t => t.status === 'refunded').length,
      yearlySpent: currentYear.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.total, 0),
      monthlySpent: currentMonth.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.total, 0),
      avgTransaction: paidTransactions.length > 0 
        ? paidTransactions.reduce((sum, t) => sum + t.total, 0) / paidTransactions.length 
        : 0,
      nextPayment: upcomingPayments[0]?.amount || 0,
      nextPaymentDate: upcomingPayments[0]?.date || null,
    };
  }, [transactions, selectedYear, upcomingPayments]);

  // Filter Transactions
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.id.toLowerCase().includes(query) ||
        t.invoiceId.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.transactionRef.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (selectedStatus !== 'all') {
      result = result.filter(t => t.status === selectedStatus);
    }

    // Type filter
    if (selectedType !== 'all') {
      result = result.filter(t => t.planType === selectedType);
    }

    // Year filter
    if (selectedYear !== 'all') {
      result = result.filter(t => t.date.startsWith(selectedYear));
    }

    // Date range filter
    if (dateRange.start && dateRange.end) {
      result = result.filter(t => {
        const txnDate = new Date(t.date);
        return txnDate >= new Date(dateRange.start) && txnDate <= new Date(dateRange.end);
      });
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      switch (orderBy) {
        case 'date':
          comparison = new Date(b.date) - new Date(a.date);
          break;
        case 'amount':
          comparison = b.total - a.total;
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
        case 'description':
          comparison = a.description.localeCompare(b.description);
          break;
        default:
          comparison = 0;
      }
      return order === 'desc' ? comparison : -comparison;
    });

    return result;
  }, [transactions, searchQuery, selectedStatus, selectedType, selectedYear, dateRange, orderBy, order]);

  // Pagination
  const paginatedTransactions = useMemo(() => {
    return filteredTransactions.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredTransactions, page, rowsPerPage]);

  // Handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleViewInvoice = (transaction) => {
    setSelectedTransaction(transaction);
    setInvoiceDialogOpen(true);
  };

  const handleDownload = (transaction, type) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`${type} downloaded successfully!`, 'success');
    }, 1500);
  };

  const handlePrint = (transaction) => {
    window.print();
    showSnackbar('Print dialog opened', 'info');
  };

  const handleEmailInvoice = (transaction) => {
    showSnackbar('Invoice sent to your email!', 'success');
  };

  const handleCopyTransactionId = (id) => {
    navigator.clipboard.writeText(id);
    showSnackbar('Transaction ID copied to clipboard!', 'success');
  };

  const handleActionMenuOpen = (event, transaction) => {
    setActionMenuAnchor(event.currentTarget);
    setCurrentTransaction(transaction);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setCurrentTransaction(null);
  };

  const handleExportMenuOpen = (event) => {
    setExportMenuAnchor(event.currentTarget);
  };

  const handleExportMenuClose = () => {
    setExportMenuAnchor(null);
  };

  const handleExport = (format) => {
    setLoading(true);
    handleExportMenuClose();
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`Billing history exported as ${format.toUpperCase()}!`, 'success');
    }, 1500);
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
      case 'completed':
        return <CheckIcon fontSize="small" />;
      case 'pending':
      case 'processing':
        return <WarningIcon fontSize="small" />;
      case 'failed':
      case 'cancelled':
        return <ErrorIcon fontSize="small" />;
      case 'refunded':
        return <AutorenewIcon fontSize="small" />;
      default:
        return <InfoIcon fontSize="small" />;
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch (method?.toLowerCase()) {
      case 'credit card':
      case 'debit card':
        return <CardIcon fontSize="small" />;
      case 'upi':
        return <UPIIcon fontSize="small" />;
      case 'net banking':
        return <BankIcon fontSize="small" />;
      case 'wallet':
        return <WalletIcon fontSize="small" />;
      default:
        return <PaymentIcon fontSize="small" />;
    }
  };

  const getPlanIcon = (planType) => {
    switch (planType) {
      case 'premium':
        return <PremiumIcon sx={{ color: '#FBBF24' }} />;
      case 'addon':
        return <AddIcon sx={{ color: '#8B5CF6' }} />;
      case 'upgrade':
        return <TrendingUpIcon sx={{ color: '#10B981' }} />;
      case 'free':
        return <StarBorderIcon sx={{ color: '#6B7280' }} />;
      default:
        return <ReceiptIcon sx={{ color: '#3B82F6' }} />;
    }
  };

  const formatCurrency = (amount, currency = '₹') => {
    return `${currency}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Render Functions
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                Total Spent
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {formatCurrency(stats.totalSpent)}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                All time
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <MoneyIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                Paid Invoices
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {stats.paidCount}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                of {stats.totalTransactions} total
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <CheckIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                Pending
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {stats.pendingCount}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Awaiting payment
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <WarningIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                Next Payment
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                {formatCurrency(stats.nextPayment)}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                {stats.nextPaymentDate ? formatDate(stats.nextPaymentDate) : 'No upcoming'}
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <ScheduleIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>
    </Grid>
  );

  const renderFilters = () => (
    <ContentCard sx={{ mb: 3 }}>
      <Stack spacing={3}>
        {/* Search and View Toggle */}
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} justifyContent="space-between">
          <SearchTextField
            placeholder="Search by ID, invoice, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchQuery('')}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ width: { xs: '100%', md: 350 } }}
          />

          <Stack direction="row" spacing={2} alignItems="center">
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => newMode && setViewMode(newMode)}
              size="small"
            >
              <ToggleButton value="table">
                <Tooltip title="Table View">
                  <ListViewIcon />
                </Tooltip>
              </ToggleButton>
              <ToggleButton value="card">
                <Tooltip title="Card View">
                  <GridViewIcon />
                </Tooltip>
              </ToggleButton>
            </ToggleButtonGroup>

            <Button
              variant="outlined"
              startIcon={<ExportIcon />}
              onClick={handleExportMenuOpen}
              sx={{ borderRadius: 2 }}
            >
              Export
            </Button>

            <Tooltip title="Refresh">
              <IconButton onClick={() => showSnackbar('Data refreshed!', 'info')}>
                <RefreshIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Filter Chips */}
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Typography variant="body2" sx={{ fontWeight: 600, mr: 1, alignSelf: 'center' }}>
            Status:
          </Typography>
          {['all', 'paid', 'pending', 'refunded'].map((status) => (
            <FilterChip
              key={status}
              label={status.charAt(0).toUpperCase() + status.slice(1)}
              selected={selectedStatus === status}
              onClick={() => setSelectedStatus(status)}
              size="small"
            />
          ))}

          <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />

          <Typography variant="body2" sx={{ fontWeight: 600, mr: 1, alignSelf: 'center' }}>
            Type:
          </Typography>
          {['all', 'premium', 'addon', 'upgrade', 'free'].map((type) => (
            <FilterChip
              key={type}
              label={type.charAt(0).toUpperCase() + type.slice(1)}
              selected={selectedType === type}
              onClick={() => setSelectedType(type)}
              size="small"
            />
          ))}
        </Stack>

        {/* Year and Date Range */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Year</InputLabel>
            <Select
              value={selectedYear}
              label="Year"
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <MenuItem value="all">All Years</MenuItem>
              <MenuItem value="2024">2024</MenuItem>
              <MenuItem value="2023">2023</MenuItem>
              <MenuItem value="2022">2022</MenuItem>
            </Select>
          </FormControl>

          <TextField
            label="Start Date"
            type="date"
            size="small"
            value={dateRange.start}
            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 150 }}
          />

          <TextField
            label="End Date"
            type="date"
            size="small"
            value={dateRange.end}
            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 150 }}
          />

          {(dateRange.start || dateRange.end) && (
            <Button
              variant="text"
              size="small"
              onClick={() => setDateRange({ start: '', end: '' })}
              startIcon={<CloseIcon />}
            >
              Clear Dates
            </Button>
          )}
        </Stack>
      </Stack>
    </ContentCard>
  );

  const renderTableView = () => (
    <ContentCard>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'date'}
                  direction={orderBy === 'date' ? order : 'asc'}
                  onClick={() => handleSort('date')}
                >
                  Date
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Invoice ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'description'}
                  direction={orderBy === 'description' ? order : 'asc'}
                  onClick={() => handleSort('description')}
                >
                  Description
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Payment Method</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'status'}
                  direction={orderBy === 'status' ? order : 'asc'}
                  onClick={() => handleSort('status')}
                >
                  Status
                </TableSortLabel>
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>
                <TableSortLabel
                  active={orderBy === 'amount'}
                  direction={orderBy === 'amount' ? order : 'asc'}
                  onClick={() => handleSort('amount')}
                >
                  Amount
                </TableSortLabel>
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedTransactions.map((transaction, index) => (
              <TransactionRow
                key={transaction.id}
                onClick={() => handleViewInvoice(transaction)}
                sx={{ animationDelay: `${index * 0.05}s` }}
              >
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CalendarIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                    <Typography variant="body2">{formatDate(transaction.date)}</Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {getPlanIcon(transaction.planType)}
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {transaction.invoiceId}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {transaction.description}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {transaction.billingPeriod}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {getPaymentMethodIcon(transaction.paymentMethod)}
                    <Box>
                      <Typography variant="body2">{transaction.paymentMethod}</Typography>
                      {transaction.cardLast4 && (
                        <Typography variant="caption" color="text.secondary">
                          •••• {transaction.cardLast4}
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell>
                  <StatusChip
                    status={transaction.status}
                    label={transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    size="small"
                    icon={getStatusIcon(transaction.status)}
                  />
                </TableCell>
                <TableCell align="right">
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    {formatCurrency(transaction.total, transaction.currency)}
                  </Typography>
                  {transaction.tax > 0 && (
                    <Typography variant="caption" color="text.secondary">
                      incl. tax {formatCurrency(transaction.tax, transaction.currency)}
                    </Typography>
                  )}
                </TableCell>
                <TableCell align="center">
                  <Stack direction="row" spacing={0.5} justifyContent="center">
                    <Tooltip title="View Invoice">
                      <QuickActionButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewInvoice(transaction);
                        }}
                      >
                        <ViewIcon fontSize="small" />
                      </QuickActionButton>
                    </Tooltip>
                    <Tooltip title="Download">
                      <QuickActionButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(transaction, 'Invoice');
                        }}
                        disabled={!transaction.invoiceUrl}
                      >
                        <DownloadIcon fontSize="small" />
                      </QuickActionButton>
                    </Tooltip>
                    <Tooltip title="More Actions">
                      <QuickActionButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleActionMenuOpen(e, transaction);
                        }}
                      >
                        <MoreIcon fontSize="small" />
                      </QuickActionButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TransactionRow>
            ))}

            {filteredTransactions.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                  <ReceiptIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No transactions found
                  </Typography>
                  <Typography variant="body2" color="text.disabled">
                    Try adjusting your search or filters
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={filteredTransactions.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: 1, borderColor: 'divider' }}
      />
    </ContentCard>
  );

  const renderCardView = () => (
    <Grid container spacing={2}>
      {paginatedTransactions.map((transaction, index) => (
        <Grid item xs={12} md={6} lg={4} key={transaction.id}>
          <TransactionCard
            status={transaction.status}
            onClick={() => handleViewInvoice(transaction)}
            sx={{ animationDelay: `${index * 0.05}s` }}
          >
            <Stack spacing={2}>
              {/* Header */}
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), width: 40, height: 40 }}>
                    {getPlanIcon(transaction.planType)}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {transaction.invoiceId}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(transaction.date)}
                    </Typography>
                  </Box>
                </Stack>
                <StatusChip
                  status={transaction.status}
                  label={transaction.status}
                  size="small"
                  icon={getStatusIcon(transaction.status)}
                />
              </Stack>

              {/* Description */}
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {transaction.description}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {transaction.billingPeriod}
                </Typography>
              </Box>

              {/* Payment Method */}
              <Stack direction="row" spacing={1} alignItems="center">
                {getPaymentMethodIcon(transaction.paymentMethod)}
                <Typography variant="body2" color="text.secondary">
                  {transaction.paymentMethod}
                  {transaction.cardLast4 && ` •••• ${transaction.cardLast4}`}
                </Typography>
              </Stack>

              {/* Amount */}
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main' }}>
                  {formatCurrency(transaction.total, transaction.currency)}
                </Typography>
                <Stack direction="row" spacing={0.5}>
                  <Tooltip title="View">
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleViewInvoice(transaction); }}>
                      <ViewIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Download">
                    <IconButton 
                      size="small" 
                      onClick={(e) => { e.stopPropagation(); handleDownload(transaction, 'Invoice'); }}
                      disabled={!transaction.invoiceUrl}
                    >
                      <DownloadIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>
            </Stack>
          </TransactionCard>
        </Grid>
      ))}

      {filteredTransactions.length === 0 && (
        <Grid item xs={12}>
          <ContentCard sx={{ py: 8, textAlign: 'center' }}>
            <ReceiptIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              No transactions found
            </Typography>
            <Typography variant="body2" color="text.disabled">
              Try adjusting your search or filters
            </Typography>
          </ContentCard>
        </Grid>
      )}

      {/* Pagination for Card View */}
      {filteredTransactions.length > 0 && (
        <Grid item xs={12}>
          <ContentCard>
            <TablePagination
              rowsPerPageOptions={[6, 12, 24]}
              component="div"
              count={filteredTransactions.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </ContentCard>
        </Grid>
      )}
    </Grid>
  );

  const renderUpcomingPayments = () => (
    <ContentCard sx={{ mb: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          <ScheduleIcon sx={{ mr: 1, verticalAlign: 'middle', color: 'primary.main' }} />
          Upcoming Payments
        </Typography>
        <Chip label="Auto-Renewal Active" color="success" size="small" icon={<AutorenewIcon />} />
      </Stack>

      {upcomingPayments.length > 0 ? (
        <Stack spacing={2}>
          {upcomingPayments.map((payment) => (
            <Paper
              key={payment.id}
              sx={{
                p: 2,
                borderRadius: 2,
                border: `2px dashed ${alpha(theme.palette.primary.main, 0.3)}`,
                bgcolor: alpha(theme.palette.primary.main, 0.02),
              }}
            >
              <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                    <RecurringIcon color="primary" />
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {payment.description}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {payment.paymentMethod}
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Box textAlign={{ xs: 'left', sm: 'right' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
                      {formatCurrency(payment.amount, payment.currency)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Due on {formatDate(payment.date)}
                    </Typography>
                  </Box>
                  <Button variant="outlined" size="small" sx={{ borderRadius: 2 }}>
                    Manage
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      ) : (
        <Alert severity="info" sx={{ borderRadius: 2 }}>
          No upcoming payments scheduled.
        </Alert>
      )}
    </ContentCard>
  );

  const renderInvoiceDialog = () => (
    <Dialog
      open={invoiceDialogOpen}
      onClose={() => setInvoiceDialogOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3, overflow: 'hidden' },
      }}
    >
      {selectedTransaction && (
        <>
          <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white', py: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <ReceiptIcon />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Invoice {selectedTransaction.invoiceId}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Transaction ID: {selectedTransaction.id}
                  </Typography>
                </Box>
              </Stack>
              <IconButton onClick={() => setInvoiceDialogOpen(false)} sx={{ color: 'white' }}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>

          <DialogContent sx={{ p: 4 }}>
            <InvoicePreviewCard>
              {/* Invoice Header */}
              <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" sx={{ mb: 4 }}>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: 'primary.main', mb: 1 }}>
                    JobSeeker Pro
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    AI-Powered Job Portal
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    support@jobseekerpro.com
                  </Typography>
                </Box>
                <Box textAlign={{ xs: 'left', md: 'right' }} sx={{ mt: { xs: 2, md: 0 } }}>
                  <StatusChip
                    status={selectedTransaction.status}
                    label={selectedTransaction.status.toUpperCase()}
                    icon={getStatusIcon(selectedTransaction.status)}
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Invoice Date: {formatDate(selectedTransaction.date)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Billing Period: {selectedTransaction.billingPeriod}
                  </Typography>
                </Box>
              </Stack>

              <Divider sx={{ my: 3 }} />

              {/* Transaction Details */}
              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                    Bill To
                  </Typography>
                  <Typography variant="body2">Ranga Kumar</Typography>
                  <Typography variant="body2" color="text.secondary">ranga.kumar@gmail.com</Typography>
                  <Typography variant="body2" color="text.secondary">Hyderabad, India</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                    Payment Details
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    {getPaymentMethodIcon(selectedTransaction.paymentMethod)}
                    <Typography variant="body2">{selectedTransaction.paymentMethod}</Typography>
                  </Stack>
                  {selectedTransaction.cardLast4 && (
                    <Typography variant="body2" color="text.secondary">
                      {selectedTransaction.cardBrand} ending in {selectedTransaction.cardLast4}
                    </Typography>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    Ref: {selectedTransaction.transactionRef}
                  </Typography>
                </Grid>
              </Grid>

              {/* Line Items */}
              <Paper sx={{ p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.02), mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                  Items
                </Typography>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedTransaction.description}
                        </Typography>
                        <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ mt: 1 }}>
                          {selectedTransaction.features?.map((feature, idx) => (
                            <Chip key={idx} label={feature} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                          ))}
                        </Stack>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2">
                          {formatCurrency(selectedTransaction.amount, selectedTransaction.currency)}
                        </Typography>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          Tax (GST 18%)
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" color="text.secondary">
                          {formatCurrency(selectedTransaction.tax, selectedTransaction.currency)}
                        </Typography>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                          Total
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
                          {formatCurrency(selectedTransaction.total, selectedTransaction.currency)}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Paper>

              {/* Additional Info */}
              {selectedTransaction.autoRenewal && selectedTransaction.nextBillingDate && (
                <Alert severity="info" icon={<AutorenewIcon />} sx={{ borderRadius: 2 }}>
                  <Typography variant="body2">
                    <strong>Auto-Renewal:</strong> Your subscription will automatically renew on {formatDate(selectedTransaction.nextBillingDate)}.
                  </Typography>
                </Alert>
              )}

              {selectedTransaction.status === 'refunded' && (
                <Alert severity="warning" sx={{ borderRadius: 2, mt: 2 }}>
                  <Typography variant="body2">
                    <strong>Refunded:</strong> This payment was refunded on {formatDate(selectedTransaction.refundDate)}.
                    <br />
                    Reason: {selectedTransaction.refundReason}
                  </Typography>
                </Alert>
              )}
            </InvoicePreviewCard>
          </DialogContent>

          <DialogActions sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} sx={{ width: '100%' }} justifyContent="space-between">
              <Button
                variant="outlined"
                startIcon={<CopyIcon />}
                onClick={() => handleCopyTransactionId(selectedTransaction.id)}
              >
                Copy ID
              </Button>
              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  startIcon={<EmailIcon />}
                  onClick={() => handleEmailInvoice(selectedTransaction)}
                >
                  Email
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PrintIcon />}
                  onClick={() => handlePrint(selectedTransaction)}
                >
                  Print
                </Button>
                <GradientButton
                  startIcon={<DownloadIcon />}
                  onClick={() => handleDownload(selectedTransaction, 'Invoice')}
                  disabled={!selectedTransaction.invoiceUrl}
                >
                  Download PDF
                </GradientButton>
              </Stack>
            </Stack>
          </DialogActions>
        </>
      )}
    </Dialog>
  );

  return (
    <PageContainer>
      {/* Loading Overlay */}
      {loading && (
        <LinearProgress
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 9999,
          }}
        />
      )}

      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          sx={{ mb: 3 }}
        >
          <Link
            underline="hover"
            color="inherit"
            href="/app/dashboard"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />
            Dashboard
          </Link>
          <Link underline="hover" color="inherit" href="/app/billing-history">
            Billing & Plans
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 600 }}>
            Billing History
          </Typography>
        </Breadcrumbs>

        {/* Header */}
        <HeaderCard>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'center' }} spacing={3}>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                  <HistoryIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 900 }}>
                    Billing History
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    View and manage your payment history and invoices
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <Stack direction="row" spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
              <Button
                variant="contained"
                startIcon={<MembershipIcon />}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 700,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                }}
                href="/app/subscription-plans"
              >
                Manage Subscription
              </Button>
              <Button
                variant="contained"
                startIcon={<HelpIcon />}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  fontWeight: 700,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' },
                }}
              >
                Billing Support
              </Button>
            </Stack>
          </Stack>
        </HeaderCard>

        {/* Stats Cards */}
        {renderStatsCards()}

        {/* Upcoming Payments */}
        {renderUpcomingPayments()}

        {/* Filters */}
        {renderFilters()}

        {/* Transaction List */}
        {viewMode === 'table' ? renderTableView() : renderCardView()}

        {/* Invoice Dialog */}
        {renderInvoiceDialog()}

        {/* Action Menu */}
        <Menu
          anchorEl={actionMenuAnchor}
          open={Boolean(actionMenuAnchor)}
          onClose={handleActionMenuClose}
          PaperProps={{
            sx: { borderRadius: 2, minWidth: 200 },
          }}
        >
          <MenuItem onClick={() => { handleViewInvoice(currentTransaction); handleActionMenuClose(); }}>
            <ListItemIcon><ViewIcon /></ListItemIcon>
            <ListItemText>View Details</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handleDownload(currentTransaction, 'Invoice'); handleActionMenuClose(); }}>
            <ListItemIcon><DownloadIcon /></ListItemIcon>
            <ListItemText>Download Invoice</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handleDownload(currentTransaction, 'Receipt'); handleActionMenuClose(); }}>
            <ListItemIcon><ReceiptIcon /></ListItemIcon>
            <ListItemText>Download Receipt</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => { handlePrint(currentTransaction); handleActionMenuClose(); }}>
            <ListItemIcon><PrintIcon /></ListItemIcon>
            <ListItemText>Print</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handleEmailInvoice(currentTransaction); handleActionMenuClose(); }}>
            <ListItemIcon><EmailIcon /></ListItemIcon>
            <ListItemText>Email Invoice</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handleCopyTransactionId(currentTransaction?.id); handleActionMenuClose(); }}>
            <ListItemIcon><CopyIcon /></ListItemIcon>
            <ListItemText>Copy Transaction ID</ListItemText>
          </MenuItem>
        </Menu>

        {/* Export Menu */}
        <Menu
          anchorEl={exportMenuAnchor}
          open={Boolean(exportMenuAnchor)}
          onClose={handleExportMenuClose}
          PaperProps={{
            sx: { borderRadius: 2, minWidth: 180 },
          }}
        >
          <MenuItem onClick={() => handleExport('pdf')}>
            <ListItemIcon><GetAppIcon /></ListItemIcon>
            <ListItemText>Export as PDF</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleExport('csv')}>
            <ListItemIcon><GetAppIcon /></ListItemIcon>
            <ListItemText>Export as CSV</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleExport('excel')}>
            <ListItemIcon><GetAppIcon /></ListItemIcon>
            <ListItemText>Export as Excel</ListItemText>
          </MenuItem>
        </Menu>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            variant="filled"
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Speed Dial for Quick Actions */}
        {!isMobile && (
          <SpeedDial
            ariaLabel="Quick Actions"
            sx={{ position: 'fixed', bottom: 32, right: 32 }}
            icon={<SpeedDialIcon />}
          >
            <SpeedDialAction
              icon={<ExportIcon />}
              tooltipTitle="Export All"
              onClick={() => handleExport('pdf')}
            />
            <SpeedDialAction
              icon={<RefreshIcon />}
              tooltipTitle="Refresh"
              onClick={() => showSnackbar('Data refreshed!', 'info')}
            />
            <SpeedDialAction
              icon={<MembershipIcon />}
              tooltipTitle="Manage Plan"
              onClick={() => window.location.href = '/app/subscription-plans'}
            />
            <SpeedDialAction
              icon={<HelpIcon />}
              tooltipTitle="Get Help"
              onClick={() => showSnackbar('Help center opening...', 'info')}
            />
          </SpeedDial>
        )}
      </Container>
    </PageContainer>
  );
};

export default BillingHistory;