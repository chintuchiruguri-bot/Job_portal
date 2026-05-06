// ================================================================
// INVOICES PAGE - ULTRA PROFESSIONAL VERSION
// Enterprise-grade invoice management with premium design
// Features: Advanced filters, Search, Templates, Multi-view, Analytics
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
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogActions,
  Alert,
  alpha,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Avatar,
  Tooltip,
  Badge,
  ToggleButton,
  ToggleButtonGroup,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  FormControl,
  Select,
  InputLabel,
  Fade,
  Zoom,
  Slide,
  Grow,
  ListItemIcon,
  ListItemText,
  Collapse,
  LinearProgress,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  Share as ShareIcon,
  CheckCircle as CheckCircleIcon,
  Receipt as ReceiptIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  Payment as PaymentIcon,
  Description as DescriptionIcon,
  Close as CloseIcon,
  Visibility as ViewIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  MoreVert as MoreIcon,
  GetApp as ExportIcon,
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
  Send as SendIcon,
  Archive as ArchiveIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Info as InfoIcon,
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  ViewList as ListViewIcon,
  ViewModule as GridViewIcon,
  Sort as SortIcon,
  FilterAlt as FilterAltIcon,
  CreditCard as CreditCardIcon,
  AccessTime as AccessTimeIcon,
  CheckCircleOutline as CheckOutlineIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Verified as VerifiedIcon,
  CloudDownload as CloudDownloadIcon,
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
const InvoiceCard = styled(Card)(({ theme, featured }) => ({
  borderRadius: 16,
  border: `2px solid ${featured ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  background: 'white',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: featured 
      ? 'linear-gradient(90deg, #667eea, #764ba2)'
      : 'transparent',
  },
  '&:hover': {
    boxShadow: `0 12px 40px ${alpha(theme.palette.primary.main, 0.2)}`,
    transform: 'translateY(-8px) scale(1.02)',
    borderColor: theme.palette.primary.main,
  },
  animation: `${fadeIn} 0.6s ease-out`,
}));

const InvoicePreview = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  borderRadius: 0,
  maxWidth: 900,
  margin: '0 auto',
  backgroundColor: 'white',
  boxShadow: '0 0 60px rgba(0,0,0,0.15)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '6px',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  background: gradient || 'white',
  color: gradient ? 'white' : 'inherit',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    transition: 'all 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)',
  },
  '&:hover::before': {
    top: -30,
    right: -30,
    width: 200,
    height: 200,
  },
}));

const StatusChip = styled(Chip)(({ status }) => {
  const colors = {
    paid: { 
      bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
      shadow: '0 4px 12px rgba(16, 185, 129, 0.3)' 
    },
    pending: { 
      bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
      shadow: '0 4px 12px rgba(245, 158, 11, 0.3)' 
    },
    overdue: { 
      bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
      shadow: '0 4px 12px rgba(239, 68, 68, 0.3)' 
    },
    cancelled: { 
      bg: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)', 
      shadow: '0 4px 12px rgba(107, 114, 128, 0.3)' 
    },
  };
  const color = colors[status] || colors.paid;
  
  return {
    background: color.bg,
    color: 'white',
    fontWeight: 700,
    fontSize: '0.75rem',
    height: 28,
    borderRadius: 8,
    boxShadow: color.shadow,
    border: 'none',
  };
});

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

const GradientButton = styled(Button)(({ gradient }) => ({
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  fontWeight: 700,
  borderRadius: 12,
  padding: '10px 28px',
  textTransform: 'none',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
    background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
const PremiumInvoices = () => {
  // State Management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Mock Company Data
  const companyData = {
    name: 'Tech Corp Inc.',
    address: '123 Business Street',
    city: 'San Francisco, CA 94105',
    country: 'United States',
    phone: '+1 (555) 123-4567',
    email: 'billing@techcorp.com',
    taxId: 'TAX-123456789',
    website: 'www.techcorp.com',
    logo: null,
  };

  // Mock Platform Data
  const platformData = {
    name: 'AI Job Portal Platform',
    address: '456 Tech Avenue',
    city: 'Silicon Valley, CA 94025',
    country: 'United States',
    phone: '+1 (800) 123-4567',
    email: 'support@jobportal.com',
    website: 'www.aijobportal.com',
    taxId: 'TAX-987654321',
  };

  // Enhanced Mock Invoice Data
  const invoices = [
    {
      id: 'INV-2024-001',
      invoiceNumber: '001',
      date: '2024-11-21',
      dueDate: '2024-11-21',
      status: 'paid',
      paidDate: '2024-11-21',
      items: [
        {
          description: 'Professional Plan - Monthly Subscription',
          quantity: 1,
          unitPrice: 199.00,
          total: 199.00,
        },
      ],
      subtotal: 199.00,
      tax: 19.90,
      discount: 0,
      total: 218.90,
      paymentMethod: 'Visa ending in 4242',
      transactionId: 'TXN-2024-11-21-001',
      notes: 'Thank you for your continued business!',
      billingPeriod: 'November 2024',
    },
    {
      id: 'INV-2024-002',
      invoiceNumber: '002',
      date: '2024-10-21',
      dueDate: '2024-10-21',
      status: 'paid',
      paidDate: '2024-10-21',
      items: [
        {
          description: 'Professional Plan - Monthly Subscription',
          quantity: 1,
          unitPrice: 199.00,
          total: 199.00,
        },
      ],
      subtotal: 199.00,
      tax: 19.90,
      discount: 0,
      total: 218.90,
      paymentMethod: 'Visa ending in 4242',
      transactionId: 'TXN-2024-10-21-001',
      notes: 'Thank you for your business!',
      billingPeriod: 'October 2024',
    },
    {
      id: 'INV-2024-003',
      invoiceNumber: '003',
      date: '2024-09-21',
      dueDate: '2024-09-21',
      status: 'paid',
      paidDate: '2024-09-21',
      items: [
        {
          description: 'Professional Plan - Monthly Subscription',
          quantity: 1,
          unitPrice: 199.00,
          total: 199.00,
        },
        {
          description: 'Featured Job Post - Premium Visibility',
          quantity: 2,
          unitPrice: 49.00,
          total: 98.00,
        },
      ],
      subtotal: 297.00,
      tax: 29.70,
      discount: 0,
      total: 326.70,
      paymentMethod: 'Visa ending in 4242',
      transactionId: 'TXN-2024-09-21-001',
      notes: 'Thank you for your business!',
      billingPeriod: 'September 2024',
    },
    {
      id: 'INV-2024-004',
      invoiceNumber: '004',
      date: '2024-11-15',
      dueDate: '2024-11-30',
      status: 'pending',
      paidDate: null,
      items: [
        {
          description: 'Urgent Job Posting - Priority Placement',
          quantity: 1,
          unitPrice: 29.00,
          total: 29.00,
        },
      ],
      subtotal: 29.00,
      tax: 2.90,
      discount: 0,
      total: 31.90,
      paymentMethod: 'Pending',
      transactionId: 'TXN-2024-11-15-001',
      notes: 'Payment processing...',
      billingPeriod: 'November 2024',
    },
  ];

  // Calculate statistics
  const stats = useMemo(() => {
    const paidInvoices = invoices.filter(inv => inv.status === 'paid');
    const pendingInvoices = invoices.filter(inv => inv.status === 'pending');
    const overdueInvoices = invoices.filter(inv => inv.status === 'overdue');
    
    return {
      totalInvoices: invoices.length,
      paidAmount: paidInvoices.reduce((sum, inv) => sum + inv.total, 0),
      pendingAmount: pendingInvoices.reduce((sum, inv) => sum + inv.total, 0),
      overdueAmount: overdueInvoices.reduce((sum, inv) => sum + inv.total, 0),
      paidCount: paidInvoices.length,
      pendingCount: pendingInvoices.length,
      overdueCount: overdueInvoices.length,
    };
  }, [invoices]);

  // Filter and sort invoices
  const filteredInvoices = useMemo(() => {
    let filtered = invoices.filter(invoice => {
      const matchesSearch = invoice.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           invoice.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           invoice.items.some(item => item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
      return matchesSearch && matchesStatus;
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
  }, [invoices, searchQuery, statusFilter, sortBy]);

  // Handlers
  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setPreviewOpen(true);
  };

  const handleDownloadPDF = (invoice) => {
    console.log('Downloading PDF for:', invoice.id);
    // Implement PDF download
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = (invoice) => {
    console.log('Emailing invoice:', invoice.id);
    // Implement email functionality
  };

  const handleActionMenuOpen = (event, invoice) => {
    setActionMenuAnchor(event.currentTarget);
    setCurrentInvoice(invoice);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setCurrentInvoice(null);
  };

  const handleExport = (format) => {
    console.log(`Exporting invoices as ${format}`);
    setExportMenuAnchor(null);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircleIcon />;
      case 'pending':
        return <AccessTimeIcon />;
      case 'overdue':
        return <ErrorIcon />;
      case 'cancelled':
        return <CloseIcon />;
      default:
        return <InfoIcon />;
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      paid: 'success',
      pending: 'warning',
      overdue: 'error',
      cancelled: 'default',
    };
    return colors[status] || 'default';
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          sx={{ mb: 3 }}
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
            Invoices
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
                  width: 64,
                  height: 64,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                }}
              >
                <ReceiptIcon fontSize="large" />
              </Avatar>
              <Box>
                <Typography variant="h3" fontWeight={900} gutterBottom>
                  Invoices
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  View, download, and manage all your invoices
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<CloudDownloadIcon />}
              onClick={(e) => setExportMenuAnchor(e.currentTarget)}
              sx={{ 
                borderRadius: 3, 
                textTransform: 'none', 
                fontWeight: 600,
                borderWidth: 2,
              }}
            >
              Export All
            </Button>
          </Stack>
        </Stack>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={300}>
              <StatsCard gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <ReceiptIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        {stats.totalInvoices}
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Total Invoices
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        All time
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={400}>
              <StatsCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <CheckCircleIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        ${stats.paidAmount.toFixed(0)}
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Paid Amount
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {stats.paidCount} invoices paid
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={500}>
              <StatsCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <AccessTimeIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        ${stats.pendingAmount.toFixed(0)}
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Pending Amount
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {stats.pendingCount} awaiting payment
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={600}>
              <StatsCard gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <TrendingUpIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        ${(stats.paidAmount / stats.paidCount || 0).toFixed(0)}
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Average Invoice
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        Per transaction
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>
        </Grid>

        {/* Filters and Search */}
        <GlassCard sx={{ p: 3, mb: 3 }}>
          <Stack spacing={3}>
            {/* Primary Controls */}
            <Stack 
              direction={{ xs: 'column', md: 'row' }} 
              spacing={2} 
              alignItems="center"
            >
              <SearchTextField
                placeholder="Search invoices by ID, transaction, or description..."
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

              <Stack direction="row" spacing={2}>
                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={(e, newMode) => newMode && setViewMode(newMode)}
                  size="small"
                >
                  <ToggleButton value="grid">
                    <GridViewIcon />
                  </ToggleButton>
                  <ToggleButton value="list">
                    <ListViewIcon />
                  </ToggleButton>
                </ToggleButtonGroup>

                <Button
                  variant={showFilters ? 'contained' : 'outlined'}
                  startIcon={<FilterAltIcon />}
                  onClick={() => setShowFilters(!showFilters)}
                  sx={{ 
                    borderRadius: 3,
                    textTransform: 'none',
                    fontWeight: 600,
                  }}
                >
                  Filters
                </Button>
              </Stack>
            </Stack>

            {/* Advanced Filters - Collapsible */}
            <Collapse in={showFilters}>
              <Divider sx={{ my: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      label="Status"
                      sx={{ borderRadius: 3 }}
                    >
                      <MenuItem value="all">All Status</MenuItem>
                      <MenuItem value="paid">✅ Paid</MenuItem>
                      <MenuItem value="pending">⏳ Pending</MenuItem>
                      <MenuItem value="overdue">⚠️ Overdue</MenuItem>
                      <MenuItem value="cancelled">❌ Cancelled</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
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

                <Grid item xs={12} sm={6} md={4}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => {
                      setStatusFilter('all');
                      setSortBy('date-desc');
                      setSearchQuery('');
                    }}
                    sx={{ height: '100%', textTransform: 'none', fontWeight: 600 }}
                  >
                    Clear Filters
                  </Button>
                </Grid>
              </Grid>
            </Collapse>
          </Stack>
        </GlassCard>

        {/* Results Summary */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Showing <strong>{filteredInvoices.length}</strong> of <strong>{invoices.length}</strong> invoices
            {searchQuery && ` matching "${searchQuery}"`}
          </Typography>
        </Box>

        {/* Invoice List/Grid View */}
        {viewMode === 'grid' ? (
          <Grid container spacing={3}>
            {filteredInvoices.map((invoice, index) => (
              <Grid item xs={12} md={6} lg={4} key={invoice.id}>
                <Grow in timeout={300 + index * 100}>
                  <InvoiceCard 
                    onClick={() => handleViewInvoice(invoice)}
                    featured={invoice.status === 'pending'}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Stack spacing={2.5}>
                        {/* Header */}
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Avatar
                              sx={{
                                width: 48,
                                height: 48,
                                bgcolor: alpha(invoice.status === 'paid' ? '#10b981' : '#f59e0b', 0.1),
                                color: invoice.status === 'paid' ? '#10b981' : '#f59e0b',
                              }}
                            >
                              <ReceiptIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" fontWeight={800}>
                                {invoice.id}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {invoice.transactionId}
                              </Typography>
                            </Box>
                          </Stack>
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleActionMenuOpen(e, invoice);
                            }}
                          >
                            <MoreIcon />
                          </IconButton>
                        </Stack>

                        {/* Status Badge */}
                        <Box>
                          <StatusChip
                            label={invoice.status.toUpperCase()}
                            status={invoice.status}
                            size="small"
                            icon={getStatusIcon(invoice.status)}
                          />
                        </Box>

                        <Divider />

                        {/* Details */}
                        <Stack spacing={1.5}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="body2" color="text.secondary">
                              Invoice Date
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                              {new Date(invoice.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </Typography>
                          </Stack>

                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="body2" color="text.secondary">
                              Total Amount
                            </Typography>
                            <Typography 
                              variant="h6" 
                              fontWeight={900}
                              sx={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                              }}
                            >
                              ${invoice.total.toFixed(2)}
                            </Typography>
                          </Stack>

                          {invoice.status === 'paid' && (
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2" color="text.secondary">
                                Paid On
                              </Typography>
                              <Chip 
                                label={new Date(invoice.paidDate).toLocaleDateString()}
                                size="small"
                                sx={{ 
                                  bgcolor: alpha('#10b981', 0.1),
                                  color: '#10b981',
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                          )}

                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="body2" color="text.secondary">
                              Payment Method
                            </Typography>
                            <Stack direction="row" alignItems="center" spacing={0.5}>
                              <CreditCardIcon sx={{ fontSize: 16 }} />
                              <Typography variant="caption" fontWeight={600}>
                                {invoice.paymentMethod}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Stack>

                        <Divider />

                        {/* Actions */}
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<ViewIcon />}
                            fullWidth
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewInvoice(invoice);
                            }}
                            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                          >
                            View
                          </Button>
                          <Button
                            size="small"
                            variant="contained"
                            startIcon={<DownloadIcon />}
                            fullWidth
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadPDF(invoice);
                            }}
                            sx={{ 
                              borderRadius: 2, 
                              textTransform: 'none', 
                              fontWeight: 600,
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            }}
                          >
                            Download
                          </Button>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </InvoiceCard>
                </Grow>
              </Grid>
            ))}
          </Grid>
        ) : (
          // List View
          <GlassCard>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: alpha('#667eea', 0.05) }}>
                    <TableCell sx={{ fontWeight: 700 }}>Invoice ID</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                    <TableCell sx={{ fontWeight: 700 }} align="right">Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700 }} align="center">Status</TableCell>
                    <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredInvoices.map((invoice, index) => (
                    <Fade in timeout={300 + index * 50} key={invoice.id}>
                      <TableRow 
                        hover
                        sx={{ 
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            bgcolor: alpha('#667eea', 0.04),
                          }
                        }}
                        onClick={() => handleViewInvoice(invoice)}
                      >
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Avatar
                              sx={{
                                width: 36,
                                height: 36,
                                bgcolor: alpha('#667eea', 0.1),
                                color: '#667eea',
                              }}
                            >
                              <ReceiptIcon fontSize="small" />
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight={700}>
                                {invoice.id}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {invoice.transactionId}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight={600}>
                            {new Date(invoice.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {invoice.billingPeriod}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {invoice.items[0].description}
                          </Typography>
                          {invoice.items.length > 1 && (
                            <Typography variant="caption" color="text.secondary">
                              +{invoice.items.length - 1} more item(s)
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="h6" fontWeight={900}>
                            ${invoice.total.toFixed(2)}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Tax: ${invoice.tax.toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <StatusChip
                            label={invoice.status.toUpperCase()}
                            status={invoice.status}
                            size="small"
                            icon={getStatusIcon(invoice.status)}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                            <Tooltip title="View Invoice">
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleViewInvoice(invoice);
                                }}
                              >
                                <ViewIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Download PDF">
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadPDF(invoice);
                                }}
                              >
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleActionMenuOpen(e, invoice);
                              }}
                            >
                              <MoreIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    </Fade>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassCard>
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
          <MenuItem onClick={() => handleExport('pdf')}>
            <ListItemIcon>
              <PdfIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Export as PDF</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleExport('excel')}>
            <ListItemIcon>
              <ExcelIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Export as Excel</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleExport('csv')}>
            <ListItemIcon>
              <DescriptionIcon fontSize="small" />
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
          <MenuItem onClick={() => { handleViewInvoice(currentInvoice); handleActionMenuClose(); }}>
            <ListItemIcon>
              <ViewIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View Details</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handleDownloadPDF(currentInvoice); handleActionMenuClose(); }}>
            <ListItemIcon>
              <DownloadIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Download PDF</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handlePrint(); handleActionMenuClose(); }}>
            <ListItemIcon>
              <PrintIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Print Invoice</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => { handleEmail(currentInvoice); handleActionMenuClose(); }}>
            <ListItemIcon>
              <EmailIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Email Invoice</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => { console.log('Share'); handleActionMenuClose(); }}>
            <ListItemIcon>
              <ShareIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Share</ListItemText>
          </MenuItem>
        </Menu>

        {/* Enhanced Invoice Preview Dialog */}
        <Dialog
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 4 },
          }}
        >
          <DialogContent sx={{ p: 0 }}>
            {selectedInvoice && (
              <InvoicePreview>
                {/* Invoice Header */}
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 6 }}>
                  <Box>
                    <Typography 
                      variant="h3" 
                      fontWeight={900} 
                      gutterBottom
                      sx={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      INVOICE
                    </Typography>
                    <Typography variant="h5" fontWeight={700} color="text.secondary">
                      {selectedInvoice.id}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <StatusChip
                      label={selectedInvoice.status.toUpperCase()}
                      status={selectedInvoice.status}
                      icon={getStatusIcon(selectedInvoice.status)}
                    />
                    {selectedInvoice.status === 'paid' && (
                      <Box sx={{ mt: 1 }}>
                        <Chip 
                          label={`Paid ${new Date(selectedInvoice.paidDate).toLocaleDateString()}`}
                          size="small"
                          icon={<VerifiedIcon />}
                          sx={{ 
                            bgcolor: alpha('#10b981', 0.1),
                            color: '#10b981',
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </Stack>

                {/* Company and Customer Info - Enhanced */}
                <Grid container spacing={6} sx={{ mb: 6 }}>
                  <Grid item xs={6}>
                    <Paper elevation={0} sx={{ p: 3, bgcolor: alpha('#667eea', 0.05), borderRadius: 3 }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={800} gutterBottom>
                        FROM
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="h6" fontWeight={800} gutterBottom>
                          {platformData.name}
                        </Typography>
                        <Stack spacing={0.5}>
                          <Typography variant="body2" color="text.secondary">
                            {platformData.address}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {platformData.city}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {platformData.country}
                          </Typography>
                        </Stack>
                        <Divider sx={{ my: 1.5 }} />
                        <Stack spacing={0.5}>
                          <Typography variant="body2" color="text.secondary">
                            📧 {platformData.email}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            📞 {platformData.phone}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            🌐 {platformData.website}
                          </Typography>
                        </Stack>
                      </Box>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper elevation={0} sx={{ p: 3, bgcolor: alpha('#10b981', 0.05), borderRadius: 3 }}>
                      <Typography variant="caption" color="text.secondary" fontWeight={800} gutterBottom>
                        BILL TO
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="h6" fontWeight={800} gutterBottom>
                          {companyData.name}
                        </Typography>
                        <Stack spacing={0.5}>
                          <Typography variant="body2" color="text.secondary">
                            {companyData.address}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {companyData.city}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {companyData.country}
                          </Typography>
                        </Stack>
                        <Divider sx={{ my: 1.5 }} />
                        <Stack spacing={0.5}>
                          <Typography variant="body2" color="text.secondary">
                            📧 {companyData.email}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            📞 {companyData.phone}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            🆔 TAX ID: {companyData.taxId}
                          </Typography>
                        </Stack>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>

                {/* Invoice Details */}
                <Paper elevation={0} sx={{ p: 3, bgcolor: alpha('#f59e0b', 0.05), borderRadius: 3, mb: 4 }}>
                  <Grid container spacing={3}>
                    <Grid item xs={4}>
                      <Typography variant="caption" color="text.secondary" fontWeight={800} gutterBottom>
                        INVOICE DATE
                      </Typography>
                      <Typography variant="body1" fontWeight={700}>
                        {new Date(selectedInvoice.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" color="text.secondary" fontWeight={800} gutterBottom>
                        DUE DATE
                      </Typography>
                      <Typography variant="body1" fontWeight={700}>
                        {new Date(selectedInvoice.dueDate).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" color="text.secondary" fontWeight={800} gutterBottom>
                        PAYMENT METHOD
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <CreditCardIcon fontSize="small" />
                        <Typography variant="body1" fontWeight={700}>
                          {selectedInvoice.paymentMethod}
                        </Typography>
                      </Stack>
                    </Grid>
                  </Grid>
                </Paper>

                {/* Line Items Table - Enhanced */}
                <TableContainer sx={{ mb: 4 }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: alpha('#667eea', 0.08) }}>
                        <TableCell sx={{ fontWeight: 800, fontSize: '0.95rem' }}>DESCRIPTION</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 800, fontSize: '0.95rem' }}>
                          QTY
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, fontSize: '0.95rem' }}>
                          UNIT PRICE
                        </TableCell>
                        <TableCell align="right" sx={{ fontWeight: 800, fontSize: '0.95rem' }}>
                          TOTAL
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedInvoice.items.map((item, index) => (
                        <TableRow key={index} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight={600}>
                              {item.description}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip label={item.quantity} size="small" />
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight={600}>
                              ${item.unitPrice.toFixed(2)}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Typography variant="body1" fontWeight={700}>
                              ${item.total.toFixed(2)}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Totals - Enhanced */}
                <Box sx={{ ml: 'auto', maxWidth: 400 }}>
                  <Paper elevation={0} sx={{ p: 3, bgcolor: alpha('#667eea', 0.05), borderRadius: 3 }}>
                    <Stack spacing={2}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body1" color="text.secondary" fontWeight={600}>
                          Subtotal
                        </Typography>
                        <Typography variant="body1" fontWeight={700}>
                          ${selectedInvoice.subtotal.toFixed(2)}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body1" color="text.secondary" fontWeight={600}>
                          Tax (10%)
                        </Typography>
                        <Typography variant="body1" fontWeight={700}>
                          ${selectedInvoice.tax.toFixed(2)}
                        </Typography>
                      </Stack>
                      <Divider />
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="h5" fontWeight={900}>
                          Total Amount
                        </Typography>
                        <Typography 
                          variant="h4" 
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
                  </Paper>
                </Box>

                {/* Payment Status */}
                {selectedInvoice.status === 'paid' && (
                  <Alert 
                    severity="success" 
                    icon={<CheckCircleIcon />}
                    sx={{ mt: 4, borderRadius: 3 }}
                  >
                    <Typography variant="body1" fontWeight={700} gutterBottom>
                      ✅ Payment Received & Confirmed
                    </Typography>
                    <Typography variant="body2">
                      Paid on {new Date(selectedInvoice.paidDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })} via {selectedInvoice.paymentMethod}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Transaction ID: {selectedInvoice.transactionId}
                    </Typography>
                  </Alert>
                )}

                {/* Notes */}
                {selectedInvoice.notes && (
                  <Box sx={{ mt: 4, p: 3, bgcolor: alpha('#3b82f6', 0.05), borderRadius: 3 }}>
                    <Typography variant="caption" color="text.secondary" fontWeight={800} gutterBottom>
                      NOTES
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      {selectedInvoice.notes}
                    </Typography>
                  </Box>
                )}

                {/* Footer */}
                <Box sx={{ mt: 6, pt: 4, borderTop: `2px solid ${alpha('#667eea', 0.1)}`, textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>
                    For questions about this invoice, please contact:
                  </Typography>
                  <Typography variant="body2" color="primary" fontWeight={700} sx={{ mt: 0.5 }}>
                    {platformData.email} • {platformData.phone}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                    © 2024 {platformData.name}. All rights reserved.
                  </Typography>
                </Box>
              </InvoicePreview>
            )}
          </DialogContent>
          <Divider />
          <DialogActions sx={{ p: 3, bgcolor: alpha('#667eea', 0.02) }}>
            <Button 
              onClick={() => setPreviewOpen(false)} 
              startIcon={<CloseIcon />}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              Close
            </Button>
            <Button
              variant="outlined"
              startIcon={<EmailIcon />}
              onClick={() => handleEmail(selectedInvoice)}
              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2 }}
            >
              Email
            </Button>
            <Button 
              variant="outlined" 
              startIcon={<PrintIcon />} 
              onClick={handlePrint}
              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2 }}
            >
              Print
            </Button>
            <GradientButton
              startIcon={<DownloadIcon />}
              onClick={() => handleDownloadPDF(selectedInvoice)}
            >
              Download PDF
            </GradientButton>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default PremiumInvoices;