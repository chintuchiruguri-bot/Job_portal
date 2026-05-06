// ================================================================
// BILLING HISTORY PAGE - ULTRA PROFESSIONAL VERSION
// Enterprise-grade billing management with advanced features
// Features: Advanced filters, Analytics, Export, Payment tracking, Visual insights
// ================================================================

import React, { useState, useMemo } from 'react';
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
  alpha,
  LinearProgress,
  Tooltip,
  Avatar,
  ButtonGroup,
  ToggleButton,
  ToggleButtonGroup,
  Badge,
  Fade,
  Zoom,
  Collapse,
  ListItemIcon,
  ListItemText,
  Breadcrumbs,
  Link,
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
  Payment as PaymentIcon,
  AccountBalance as BankIcon,
  Close as CloseIcon,
  CloudDownload as CloudDownloadIcon,
  Share as ShareIcon,
  FileDownload as FileDownloadIcon,
  PictureAsPdf as PdfIcon,
  Description as DocIcon,
  TableChart as ExcelIcon,
  Star as StarIcon,
  Timeline as TimelineIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  DateRange as DateRangeIcon,
  Refresh as RefreshIcon,
  Archive as ArchiveIcon,
  Unarchive as UnarchiveIcon,
  FiberManualRecord as DotIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  Business as BusinessIcon,
  CreditScore as CreditScoreIcon,
  Summarize as SummarizeIcon,
  FilterAlt as FilterAltIcon,
  SortByAlpha as SortIcon,
  ViewList as ListViewIcon,
  ViewModule as GridViewIcon,
  Insights as InsightsIcon,
  AutoAwesome as AutoAwesomeIcon,
} from '@mui/icons-material';
import { styled, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  border: 'none',
  background: gradient || 'white',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
  },
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
  },
}));

const StatusChip = styled(Chip)(({ status }) => {
  const colors = {
    paid: { 
      bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
      color: '#fff',
      shadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
    },
    pending: { 
      bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
      color: '#fff',
      shadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
    },
    failed: { 
      bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
      color: '#fff',
      shadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
    },
    refunded: { 
      bg: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)', 
      color: '#fff',
      shadow: '0 4px 12px rgba(107, 114, 128, 0.3)'
    },
  };
  const color = colors[status] || colors.paid;
  
  return {
    background: color.bg,
    color: color.color,
    fontWeight: 700,
    fontSize: '0.75rem',
    height: 28,
    borderRadius: 8,
    boxShadow: color.shadow,
    border: 'none',
    '& .MuiChip-icon': {
      color: color.color,
    },
  };
});

const AnimatedTableRow = styled(TableRow)(({ theme }) => ({
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: alpha('#667eea', 0.04),
    transform: 'scale(1.01)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
}));

const GradientButton = styled(Button)(({ gradient }) => ({
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 32px',
  textTransform: 'none',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.4)',
    background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
}));

const FilterChip = styled(Chip)(({ theme, selected }) => ({
  borderRadius: 10,
  fontWeight: 600,
  transition: 'all 0.3s ease',
  ...(selected && {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  }),
  '&:hover': {
    transform: 'translateY(-2px)',
  },
}));

const SearchTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: alpha('#667eea', 0.02),
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: alpha('#667eea', 0.04),
    },
    '&.Mui-focused': {
      backgroundColor: 'white',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
    },
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
}));

// ============================================
// MAIN COMPONENT
// ============================================
const PremiumBillingHistory = () => {
  // State Management
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [invoiceDialogOpen, setInvoiceDialogOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // table or grid
  const [sortBy, setSortBy] = useState('date-desc');
  const [activeTab, setActiveTab] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);

  // Mock Data - Enhanced Transactions
  const transactions = [
    {
      id: 'INV-2024-001',
      date: '2024-11-21',
      description: 'Professional Plan - Monthly Subscription',
      amount: 199.00,
      status: 'paid',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-001.pdf',
      category: 'Subscription',
      tax: 19.90,
      total: 218.90,
      billingPeriod: 'Nov 21 - Dec 21, 2024',
      transactionId: 'TXN-2024-11-21-001',
    },
    {
      id: 'INV-2024-002',
      date: '2024-10-21',
      description: 'Professional Plan - Monthly Subscription',
      amount: 199.00,
      status: 'paid',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-002.pdf',
      category: 'Subscription',
      tax: 19.90,
      total: 218.90,
      billingPeriod: 'Oct 21 - Nov 21, 2024',
      transactionId: 'TXN-2024-10-21-001',
    },
    {
      id: 'INV-2024-003',
      date: '2024-09-21',
      description: 'Professional Plan - Monthly Subscription',
      amount: 199.00,
      status: 'paid',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-003.pdf',
      category: 'Subscription',
      tax: 19.90,
      total: 218.90,
      billingPeriod: 'Sep 21 - Oct 21, 2024',
      transactionId: 'TXN-2024-09-21-001',
    },
    {
      id: 'INV-2024-004',
      date: '2024-08-21',
      description: 'Starter Plan - Monthly Subscription',
      amount: 99.00,
      status: 'paid',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-004.pdf',
      category: 'Subscription',
      tax: 9.90,
      total: 108.90,
      billingPeriod: 'Aug 21 - Sep 21, 2024',
      transactionId: 'TXN-2024-08-21-001',
    },
    {
      id: 'INV-2024-005',
      date: '2024-07-21',
      description: 'Starter Plan - Monthly Subscription',
      amount: 99.00,
      status: 'paid',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-005.pdf',
      category: 'Subscription',
      tax: 9.90,
      total: 108.90,
      billingPeriod: 'Jul 21 - Aug 21, 2024',
      transactionId: 'TXN-2024-07-21-001',
    },
    {
      id: 'INV-2024-006',
      date: '2024-06-21',
      description: 'Featured Job Posting - Premium Visibility',
      amount: 49.00,
      status: 'paid',
      paymentMethod: 'Mastercard ending in 5678',
      invoiceUrl: '/invoices/inv-006.pdf',
      category: 'Add-on',
      tax: 4.90,
      total: 53.90,
      billingPeriod: 'One-time',
      transactionId: 'TXN-2024-06-21-002',
    },
    {
      id: 'INV-2024-007',
      date: '2024-06-15',
      description: 'Starter Plan - Monthly Subscription',
      amount: 99.00,
      status: 'refunded',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-007.pdf',
      category: 'Subscription',
      tax: 9.90,
      total: 108.90,
      billingPeriod: 'Jun 15 - Jul 15, 2024',
      transactionId: 'TXN-2024-06-15-001',
    },
    {
      id: 'INV-2024-008',
      date: '2024-05-21',
      description: 'Free Plan - No Charge',
      amount: 0.00,
      status: 'paid',
      paymentMethod: 'N/A',
      invoiceUrl: '/invoices/inv-008.pdf',
      category: 'Free',
      tax: 0.00,
      total: 0.00,
      billingPeriod: 'Lifetime',
      transactionId: 'TXN-2024-05-21-001',
    },
    {
      id: 'INV-2024-009',
      date: '2024-11-15',
      description: 'Urgent Job Posting - Priority Placement',
      amount: 29.00,
      status: 'pending',
      paymentMethod: 'Pending',
      invoiceUrl: '/invoices/inv-009.pdf',
      category: 'Add-on',
      tax: 2.90,
      total: 31.90,
      billingPeriod: 'One-time',
      transactionId: 'TXN-2024-11-15-001',
    },
    {
      id: 'INV-2024-010',
      date: '2024-11-10',
      description: 'Candidate Database Access - 30 Days',
      amount: 149.00,
      status: 'paid',
      paymentMethod: 'Visa ending in 4242',
      invoiceUrl: '/invoices/inv-010.pdf',
      category: 'Add-on',
      tax: 14.90,
      total: 163.90,
      billingPeriod: 'Nov 10 - Dec 10, 2024',
      transactionId: 'TXN-2024-11-10-001',
    },
  ];

  // Calculate enhanced statistics
  const stats = useMemo(() => {
    const paidTransactions = transactions.filter(t => t.status === 'paid');
    const pendingTransactions = transactions.filter(t => t.status === 'pending');
    const currentMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });
    
    return {
      totalSpent: paidTransactions.reduce((sum, t) => sum + t.total, 0),
      totalInvoices: transactions.length,
      paidInvoices: paidTransactions.length,
      pendingAmount: pendingTransactions.reduce((sum, t) => sum + t.total, 0),
      avgMonthly: paidTransactions.reduce((sum, t) => sum + t.total, 0) / 8,
      currentMonthSpent: currentMonthTransactions.reduce((sum, t) => sum + t.total, 0),
      taxPaid: paidTransactions.reduce((sum, t) => sum + t.tax, 0),
      subscriptionCost: paidTransactions.filter(t => t.category === 'Subscription').reduce((sum, t) => sum + t.total, 0),
      addonCost: paidTransactions.filter(t => t.category === 'Add-on').reduce((sum, t) => sum + t.total, 0),
    };
  }, [transactions]);

  // Filter and sort transactions
  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter(transaction => {
      const matchesSearch = transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           transaction.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = selectedStatus === 'all' || transaction.status === selectedStatus;
      const matchesYear = transaction.date.startsWith(selectedYear);
      const matchesMonth = selectedMonth === 'all' || 
                          new Date(transaction.date).getMonth() === parseInt(selectedMonth);
      return matchesSearch && matchesStatus && matchesYear && matchesMonth;
    });

    // Apply sorting
    switch (sortBy) {
      case 'date-desc':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'date-asc':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'amount-desc':
        filtered.sort((a, b) => b.total - a.total);
        break;
      case 'amount-asc':
        filtered.sort((a, b) => a.total - b.total);
        break;
      default:
        break;
    }

    return filtered;
  }, [transactions, searchQuery, selectedStatus, selectedYear, selectedMonth, sortBy]);

  // Handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setInvoiceDialogOpen(true);
  };

  const handleDownloadInvoice = (invoice, format = 'pdf') => {
    console.log(`Downloading invoice ${invoice.id} as ${format}`);
    // Implement download logic
  };

  const handlePrintInvoice = (invoice) => {
    console.log('Printing invoice:', invoice.id);
    window.print();
  };

  const handleEmailInvoice = (invoice) => {
    console.log('Emailing invoice:', invoice.id);
    // Implement email logic
  };

  const handleActionMenuOpen = (event, invoice) => {
    setActionMenuAnchor(event.currentTarget);
    setCurrentInvoice(invoice);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setCurrentInvoice(null);
  };

  const handleExportAll = (format) => {
    console.log(`Exporting all invoices as ${format}`);
    setExportMenuAnchor(null);
    // Implement export logic
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckIcon />;
      case 'pending':
        return <WarningIcon />;
      case 'failed':
        return <ErrorIcon />;
      case 'refunded':
        return <RefreshIcon />;
      default:
        return <CheckIcon />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return '#10b981';
      case 'pending':
        return '#f59e0b';
      case 'failed':
        return '#ef4444';
      case 'refunded':
        return '#6b7280';
      default:
        return '#10b981';
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          sx={{ mb: 2 }}
        >
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
            Dashboard
          </Link>
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <BusinessIcon sx={{ mr: 0.5 }} fontSize="small" />
            Billing
          </Link>
          <Typography
            sx={{ display: 'flex', alignItems: 'center' }}
            color="text.primary"
            fontWeight={600}
          >
            <ReceiptIcon sx={{ mr: 0.5 }} fontSize="small" />
            History
          </Typography>
        </Breadcrumbs>

        {/* Header with Actions */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          justifyContent="space-between" 
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              >
                <ReceiptIcon fontSize="large" />
              </Avatar>
              <Box>
                <Typography variant="h4" fontWeight={900} gutterBottom>
                  Billing History
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  View and manage your payment history, invoices, and transactions
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 600 }}
            >
              Refresh
            </Button>
            <GradientButton
              startIcon={<CloudDownloadIcon />}
              onClick={(e) => setExportMenuAnchor(e.currentTarget)}
            >
              Export
            </GradientButton>
          </Stack>
        </Stack>

        {/* Statistics Cards - Enhanced */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} lg={3}>
            <Zoom in timeout={300}>
              <StatsCard>
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
                        }}
                      >
                        <MoneyIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                      <Chip 
                        label="+12.5%" 
                        size="small" 
                        sx={{ 
                          bgcolor: alpha('#10b981', 0.1),
                          color: '#10b981',
                          fontWeight: 700,
                        }} 
                      />
                    </Stack>
                    <Box>
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        Total Spent
                      </Typography>
                      <Typography variant="h4" fontWeight={900} sx={{ mt: 0.5 }}>
                        ${stats.totalSpent.toFixed(2)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Across {stats.paidInvoices} transactions
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <Zoom in timeout={400}>
              <StatsCard>
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                        }}
                      >
                        <ReceiptIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                      <Chip 
                        label={`${stats.paidInvoices} Paid`}
                        size="small" 
                        sx={{ 
                          bgcolor: alpha('#667eea', 0.1),
                          color: '#667eea',
                          fontWeight: 700,
                        }} 
                      />
                    </Stack>
                    <Box>
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        Total Invoices
                      </Typography>
                      <Typography variant="h4" fontWeight={900} sx={{ mt: 0.5 }}>
                        {stats.totalInvoices}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Since account creation
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <Zoom in timeout={500}>
              <StatsCard>
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 24px rgba(245, 158, 11, 0.3)',
                        }}
                      >
                        <TrendingUpIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                      <Chip 
                        label="This Month"
                        size="small" 
                        sx={{ 
                          bgcolor: alpha('#f59e0b', 0.1),
                          color: '#f59e0b',
                          fontWeight: 700,
                        }} 
                      />
                    </Stack>
                    <Box>
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        Avg. Monthly
                      </Typography>
                      <Typography variant="h4" fontWeight={900} sx={{ mt: 0.5 }}>
                        ${stats.avgMonthly.toFixed(2)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Based on last 8 months
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <Zoom in timeout={600}>
              <StatsCard>
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
                        }}
                      >
                        <CreditScoreIcon sx={{ color: 'white', fontSize: 28 }} />
                      </Box>
                      {stats.pendingAmount > 0 ? (
                        <Chip 
                          label="Pending"
                          size="small" 
                          sx={{ 
                            bgcolor: alpha('#f59e0b', 0.1),
                            color: '#f59e0b',
                            fontWeight: 700,
                          }} 
                        />
                      ) : (
                        <Chip 
                          label="All Clear"
                          size="small" 
                          sx={{ 
                            bgcolor: alpha('#10b981', 0.1),
                            color: '#10b981',
                            fontWeight: 700,
                          }} 
                        />
                      )}
                    </Stack>
                    <Box>
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        Pending Payments
                      </Typography>
                      <Typography variant="h4" fontWeight={900} sx={{ mt: 0.5 }}>
                        ${stats.pendingAmount.toFixed(2)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {stats.pendingAmount > 0 ? 'Requires attention' : 'No pending payments'}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>
        </Grid>

        {/* Tabs for different views */}
        <GlassCard sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{
              px: 2,
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '1rem',
              },
            }}
          >
            <Tab label="All Transactions" icon={<ReceiptIcon />} iconPosition="start" />
            <Tab label="Subscriptions" icon={<AutoAwesomeIcon />} iconPosition="start" />
            <Tab label="Add-ons" icon={<StarIcon />} iconPosition="start" />
            <Tab label="Analytics" icon={<InsightsIcon />} iconPosition="start" />
          </Tabs>
        </GlassCard>

        {/* Advanced Filters and Search */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Stack spacing={3}>
            {/* Primary Search and Actions */}
            <Stack 
              direction={{ xs: 'column', md: 'row' }} 
              spacing={2} 
              alignItems="center"
            >
              <SearchTextField
                placeholder="Search by invoice ID, description, or transaction ID..."
                size="medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ flex: 1 }}
              />

              <ButtonGroup variant="outlined" sx={{ borderRadius: 3 }}>
                <Tooltip title="Table View">
                  <IconButton
                    onClick={() => setViewMode('table')}
                    sx={{
                      bgcolor: viewMode === 'table' ? alpha('#667eea', 0.1) : 'transparent',
                      color: viewMode === 'table' ? '#667eea' : 'inherit',
                    }}
                  >
                    <ListViewIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Grid View">
                  <IconButton
                    onClick={() => setViewMode('grid')}
                    sx={{
                      bgcolor: viewMode === 'grid' ? alpha('#667eea', 0.1) : 'transparent',
                      color: viewMode === 'grid' ? '#667eea' : 'inherit',
                    }}
                  >
                    <GridViewIcon />
                  </IconButton>
                </Tooltip>
              </ButtonGroup>

              <Button
                variant={showFilters ? 'contained' : 'outlined'}
                startIcon={<FilterAltIcon />}
                onClick={() => setShowFilters(!showFilters)}
                sx={{ 
                  borderRadius: 3, 
                  textTransform: 'none',
                  fontWeight: 600,
                  ...(showFilters && {
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  })
                }}
              >
                Filters
              </Button>
            </Stack>

            {/* Advanced Filters - Collapsible */}
            <Collapse in={showFilters}>
              <Divider sx={{ my: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      label="Status"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="all">All Status</MenuItem>
                      <MenuItem value="paid">✅ Paid</MenuItem>
                      <MenuItem value="pending">⏳ Pending</MenuItem>
                      <MenuItem value="failed">❌ Failed</MenuItem>
                      <MenuItem value="refunded">🔄 Refunded</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Year</InputLabel>
                    <Select
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(e.target.value)}
                      label="Year"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="2024">2024</MenuItem>
                      <MenuItem value="2023">2023</MenuItem>
                      <MenuItem value="2022">2022</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Month</InputLabel>
                    <Select
                      value={selectedMonth}
                      onChange={(e) => setSelectedMonth(e.target.value)}
                      label="Month"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="all">All Months</MenuItem>
                      <MenuItem value="0">January</MenuItem>
                      <MenuItem value="1">February</MenuItem>
                      <MenuItem value="2">March</MenuItem>
                      <MenuItem value="3">April</MenuItem>
                      <MenuItem value="4">May</MenuItem>
                      <MenuItem value="5">June</MenuItem>
                      <MenuItem value="6">July</MenuItem>
                      <MenuItem value="7">August</MenuItem>
                      <MenuItem value="8">September</MenuItem>
                      <MenuItem value="9">October</MenuItem>
                      <MenuItem value="10">November</MenuItem>
                      <MenuItem value="11">December</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Sort By</InputLabel>
                    <Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      label="Sort By"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="date-desc">Date (Newest First)</MenuItem>
                      <MenuItem value="date-asc">Date (Oldest First)</MenuItem>
                      <MenuItem value="amount-desc">Amount (High to Low)</MenuItem>
                      <MenuItem value="amount-asc">Amount (Low to High)</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Quick Filters */}
              <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="caption" color="text.secondary" sx={{ alignSelf: 'center', mr: 1 }}>
                  Quick Filters:
                </Typography>
                <FilterChip
                  label="This Month"
                  onClick={() => setSelectedMonth(new Date().getMonth().toString())}
                  selected={selectedMonth === new Date().getMonth().toString()}
                />
                <FilterChip
                  label="Paid Only"
                  onClick={() => setSelectedStatus('paid')}
                  selected={selectedStatus === 'paid'}
                />
                <FilterChip
                  label="Subscriptions"
                  onClick={() => setActiveTab(1)}
                  selected={activeTab === 1}
                />
                <FilterChip
                  label="Over $100"
                  onClick={() => console.log('Filter over $100')}
                />
                <Button
                  size="small"
                  onClick={() => {
                    setSelectedStatus('all');
                    setSelectedYear('2024');
                    setSelectedMonth('all');
                    setSortBy('date-desc');
                    setSearchQuery('');
                  }}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Clear All
                </Button>
              </Stack>
            </Collapse>
          </Stack>
        </GlassCard>

        {/* Results Summary */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Showing <strong>{filteredTransactions.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).length}</strong> of{' '}
            <strong>{filteredTransactions.length}</strong> transactions
            {searchQuery && ` matching "${searchQuery}"`}
          </Typography>
        </Box>

        {/* Transactions Display - Table or Grid View */}
        {viewMode === 'table' ? (
          <GlassCard sx={{ overflow: 'hidden' }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: alpha('#667eea', 0.05) }}>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }}>Invoice</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }}>Payment</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }} align="right">Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }} align="center">Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }} align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredTransactions
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((transaction, index) => (
                      <Fade in timeout={300 + index * 50} key={transaction.id}>
                        <AnimatedTableRow>
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={1.5}>
                              <Avatar
                                sx={{
                                  width: 40,
                                  height: 40,
                                  bgcolor: alpha(getStatusColor(transaction.status), 0.1),
                                }}
                              >
                                <ReceiptIcon 
                                  fontSize="small" 
                                  sx={{ color: getStatusColor(transaction.status) }}
                                />
                              </Avatar>
                              <Box>
                                <Typography variant="body2" fontWeight={700}>
                                  {transaction.id}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {transaction.transactionId}
                                </Typography>
                              </Box>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Stack>
                              <Typography variant="body2" fontWeight={600}>
                                {new Date(transaction.date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric',
                                })}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(transaction.date).toLocaleTimeString('en-US', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {transaction.description}
                              </Typography>
                              <Chip
                                label={transaction.category}
                                size="small"
                                sx={{
                                  mt: 0.5,
                                  height: 20,
                                  fontSize: '0.7rem',
                                  bgcolor: alpha('#667eea', 0.1),
                                  color: '#667eea',
                                }}
                              />
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <CardIcon fontSize="small" color="action" />
                              <Typography variant="body2">{transaction.paymentMethod}</Typography>
                            </Stack>
                          </TableCell>
                          <TableCell align="right">
                            <Stack alignItems="flex-end">
                              <Typography variant="body1" fontWeight={900}>
                                ${transaction.total.toFixed(2)}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Tax: ${transaction.tax.toFixed(2)}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell align="center">
                            <StatusChip
                              label={transaction.status.toUpperCase()}
                              status={transaction.status}
                              size="small"
                              icon={getStatusIcon(transaction.status)}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                              <Tooltip title="View Details">
                                <IconButton
                                  size="small"
                                  onClick={() => handleViewInvoice(transaction)}
                                  sx={{
                                    '&:hover': {
                                      bgcolor: alpha('#667eea', 0.1),
                                      color: '#667eea',
                                    },
                                  }}
                                >
                                  <ViewIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Download PDF">
                                <IconButton
                                  size="small"
                                  onClick={() => handleDownloadInvoice(transaction)}
                                  sx={{
                                    '&:hover': {
                                      bgcolor: alpha('#10b981', 0.1),
                                      color: '#10b981',
                                    },
                                  }}
                                >
                                  <DownloadIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="More Actions">
                                <IconButton
                                  size="small"
                                  onClick={(e) => handleActionMenuOpen(e, transaction)}
                                >
                                  <MoreIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </AnimatedTableRow>
                      </Fade>
                    ))}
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
              sx={{
                borderTop: '1px solid',
                borderColor: 'divider',
                '& .MuiTablePagination-toolbar': {
                  py: 2,
                },
              }}
            />
          </GlassCard>
        ) : (
          // Grid View
          <Grid container spacing={3}>
            {filteredTransactions
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((transaction, index) => (
                <Grid item xs={12} sm={6} md={4} key={transaction.id}>
                  <Zoom in timeout={300 + index * 50}>
                    <GlassCard
                      sx={{
                        p: 3,
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-8px)',
                          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                        },
                      }}
                      onClick={() => handleViewInvoice(transaction)}
                    >
                      <Stack spacing={2}>
                        {/* Card Header */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Avatar
                            sx={{
                              width: 48,
                              height: 48,
                              bgcolor: alpha(getStatusColor(transaction.status), 0.1),
                            }}
                          >
                            <ReceiptIcon 
                              sx={{ color: getStatusColor(transaction.status) }}
                            />
                          </Avatar>
                          <StatusChip
                            label={transaction.status.toUpperCase()}
                            status={transaction.status}
                            size="small"
                            icon={getStatusIcon(transaction.status)}
                          />
                        </Stack>

                        {/* Invoice Details */}
                        <Box>
                          <Typography variant="h6" fontWeight={900} gutterBottom>
                            ${transaction.total.toFixed(2)}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            {transaction.description}
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                            <Chip
                              label={transaction.id}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.7rem' }}
                            />
                            <Chip
                              label={transaction.category}
                              size="small"
                              sx={{
                                fontSize: '0.7rem',
                                bgcolor: alpha('#667eea', 0.1),
                                color: '#667eea',
                              }}
                            />
                          </Stack>
                        </Box>

                        <Divider />

                        {/* Card Footer */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Stack spacing={0.5}>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(transaction.date).toLocaleDateString()}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {transaction.paymentMethod}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.5}>
                            <Tooltip title="Download">
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadInvoice(transaction);
                                }}
                              >
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="More">
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleActionMenuOpen(e, transaction);
                                }}
                              >
                                <MoreIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      </Stack>
                    </GlassCard>
                  </Zoom>
                </Grid>
              ))}
            {/* Pagination for Grid View */}
            <Grid item xs={12}>
              <Stack direction="row" justifyContent="center" sx={{ mt: 2 }}>
                <TablePagination
                  rowsPerPageOptions={[6, 12, 24]}
                  component="div"
                  count={filteredTransactions.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </Stack>
            </Grid>
          </Grid>
        )}

        {/* Export Menu */}
        <Menu
          anchorEl={exportMenuAnchor}
          open={Boolean(exportMenuAnchor)}
          onClose={() => setExportMenuAnchor(null)}
          PaperProps={{
            sx: {
              borderRadius: 3,
              minWidth: 200,
            },
          }}
        >
          <MenuItem onClick={() => handleExportAll('pdf')}>
            <ListItemIcon>
              <PdfIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Export as PDF</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleExportAll('excel')}>
            <ListItemIcon>
              <ExcelIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Export as Excel</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleExportAll('csv')}>
            <ListItemIcon>
              <DocIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Export as CSV</ListItemText>
          </MenuItem>
        </Menu>

        {/* Action Menu */}
        <Menu
          anchorEl={actionMenuAnchor}
          open={Boolean(actionMenuAnchor)}
          onClose={handleActionMenuClose}
          PaperProps={{
            sx: {
              borderRadius: 3,
              minWidth: 220,
            },
          }}
        >
          <MenuItem 
            onClick={() => { 
              handleViewInvoice(currentInvoice); 
              handleActionMenuClose(); 
            }}
          >
            <ListItemIcon>
              <ViewIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View Details</ListItemText>
          </MenuItem>
          <MenuItem 
            onClick={() => { 
              handleDownloadInvoice(currentInvoice); 
              handleActionMenuClose(); 
            }}
          >
            <ListItemIcon>
              <DownloadIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Download PDF</ListItemText>
          </MenuItem>
          <MenuItem 
            onClick={() => { 
              handlePrintInvoice(currentInvoice); 
              handleActionMenuClose(); 
            }}
          >
            <ListItemIcon>
              <PrintIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Print Invoice</ListItemText>
          </MenuItem>
          <MenuItem 
            onClick={() => { 
              handleEmailInvoice(currentInvoice); 
              handleActionMenuClose(); 
            }}
          >
            <ListItemIcon>
              <EmailIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Email Invoice</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem 
            onClick={() => { 
              console.log('Share invoice'); 
              handleActionMenuClose(); 
            }}
          >
            <ListItemIcon>
              <ShareIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Share</ListItemText>
          </MenuItem>
        </Menu>

        {/* Enhanced Invoice Detail Dialog */}
        <Dialog
          open={invoiceDialogOpen}
          onClose={() => setInvoiceDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
            },
          }}
        >
          {selectedInvoice && (
            <>
              <DialogTitle>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      }}
                    >
                      <ReceiptIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight={800}>
                        Invoice Details
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedInvoice.id}
                      </Typography>
                    </Box>
                  </Stack>
                  <IconButton onClick={() => setInvoiceDialogOpen(false)}>
                    <CloseIcon />
                  </IconButton>
                </Stack>
              </DialogTitle>
              <Divider />
              <DialogContent sx={{ pt: 3 }}>
                <Stack spacing={3}>
                  {/* Status Banner */}
                  <Alert
                    severity={
                      selectedInvoice.status === 'paid' ? 'success' :
                      selectedInvoice.status === 'pending' ? 'warning' :
                      selectedInvoice.status === 'failed' ? 'error' : 'info'
                    }
                    icon={getStatusIcon(selectedInvoice.status)}
                    sx={{ borderRadius: 3 }}
                  >
                    <Typography variant="body2" fontWeight={600}>
                      This invoice is {selectedInvoice.status.toUpperCase()}
                    </Typography>
                  </Alert>

                  {/* Invoice Header */}
                  <GlassCard sx={{ p: 3 }}>
                    <Grid container spacing={3}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary" gutterBottom>
                          Invoice Number
                        </Typography>
                        <Typography variant="h6" fontWeight={800}>
                          {selectedInvoice.id}
                        </Typography>
                      </Grid>
                      <Grid item xs={6} textAlign="right">
                        <Typography variant="caption" color="text.secondary" gutterBottom>
                          Transaction ID
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {selectedInvoice.transactionId}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Divider />
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary" gutterBottom>
                          Date Issued
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {new Date(selectedInvoice.date).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </Typography>
                      </Grid>
                      <Grid item xs={6} textAlign="right">
                        <Typography variant="caption" color="text.secondary" gutterBottom>
                          Billing Period
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {selectedInvoice.billingPeriod}
                        </Typography>
                      </Grid>
                    </Grid>
                  </GlassCard>

                  {/* Payment Details */}
                  <GlassCard sx={{ p: 3 }}>
                    <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                      Payment Details
                    </Typography>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      <Grid item xs={8}>
                        <Typography variant="body2" color="text.secondary">
                          Payment Method
                        </Typography>
                      </Grid>
                      <Grid item xs={4} textAlign="right">
                        <Stack direction="row" alignItems="center" spacing={1} justifyContent="flex-end">
                          <CardIcon fontSize="small" />
                          <Typography variant="body2" fontWeight={600}>
                            {selectedInvoice.paymentMethod}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                  </GlassCard>

                  {/* Line Items */}
                  <GlassCard sx={{ p: 3 }}>
                    <Typography variant="subtitle2" fontWeight={700} gutterBottom sx={{ mb: 2 }}>
                      Invoice Items
                    </Typography>
                    <Stack spacing={2}>
                      <Stack direction="row" justifyContent="space-between">
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {selectedInvoice.description}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {selectedInvoice.category}
                          </Typography>
                        </Box>
                        <Typography variant="body1" fontWeight={700}>
                          ${selectedInvoice.amount.toFixed(2)}
                        </Typography>
                      </Stack>
                      
                      <Divider />
                      
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Subtotal
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          ${selectedInvoice.amount.toFixed(2)}
                        </Typography>
                      </Stack>
                      
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Tax (10%)
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          ${selectedInvoice.tax.toFixed(2)}
                        </Typography>
                      </Stack>
                      
                      <Divider />
                      
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" fontWeight={800}>
                          Total Amount
                        </Typography>
                        <Typography 
                          variant="h5" 
                          fontWeight={900}
                          sx={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          ${selectedInvoice.total.toFixed(2)}
                        </Typography>
                      </Stack>
                    </Stack>
                  </GlassCard>
                </Stack>
              </DialogContent>
              <Divider />
              <DialogActions sx={{ p: 3 }}>
                <Button
                  onClick={() => setInvoiceDialogOpen(false)}
                  sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                >
                  Close
                </Button>
                <Button 
                  onClick={() => handleDownloadInvoice(selectedInvoice)} 
                  startIcon={<DownloadIcon />}
                  variant="outlined"
                  sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                >
                  Download
                </Button>
                <GradientButton
                  onClick={() => handlePrintInvoice(selectedInvoice)} 
                  startIcon={<PrintIcon />}
                >
                  Print
                </GradientButton>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default PremiumBillingHistory;