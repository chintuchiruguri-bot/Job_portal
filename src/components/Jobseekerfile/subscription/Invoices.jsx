// ================================================================
// JOBSEEKER INVOICES - COMPLETE COMPONENT
// Professional invoice management and viewing system
// Features: Invoice List, Preview, Download, Email, Print, Filters
// Matching JobSeeker Dashboard Design System
// ================================================================

import React, { useState, useMemo, useCallback } from 'react';
import {
  Box, Container, Paper, Typography, Stack, Button, IconButton, Chip, Divider,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination,
  TextField, InputAdornment, Menu, MenuItem, Card, CardContent, CardActions, Grid,
  Alert, Dialog, DialogTitle, DialogContent, DialogActions, FormControl, Select,
  InputLabel, Avatar, Tooltip, LinearProgress, List, ListItem, ListItemIcon,
  ListItemText, Checkbox, ToggleButton, ToggleButtonGroup, Snackbar, SpeedDial,
  SpeedDialAction, SpeedDialIcon, Breadcrumbs, Link, useMediaQuery, useTheme,
  AppBar, Toolbar,
} from '@mui/material';
import {
  Search as SearchIcon, FilterList as FilterIcon, Download as DownloadIcon,
  Receipt as ReceiptIcon, ReceiptLong as InvoiceLongIcon, CreditCard as CardIcon,
  CheckCircle as CheckIcon, Error as ErrorIcon, Warning as WarningIcon,
  MoreVert as MoreIcon, Visibility as ViewIcon, Print as PrintIcon,
  Email as EmailIcon, AttachMoney as MoneyIcon, CalendarToday as CalendarIcon,
  Payment as PaymentIcon, AccountBalance as BankIcon, Close as CloseIcon,
  Info as InfoIcon, Refresh as RefreshIcon, ViewList as ListViewIcon,
  ViewModule as GridViewIcon, Sort as SortIcon, FileDownload as ExportIcon,
  History as HistoryIcon, Star as StarIcon, StarBorder as StarBorderIcon,
  CardMembership as MembershipIcon, NavigateNext as NavigateNextIcon,
  Home as HomeIcon, ContentCopy as CopyIcon, Share as ShareIcon,
  GetApp as GetAppIcon, AccountBalanceWallet as WalletIcon,
  PhoneAndroid as UPIIcon, Autorenew as AutorenewIcon, PictureAsPdf as PdfIcon,
  Description as DocIcon, Send as SendIcon, ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon, OpenInNew as OpenInNewIcon, Fullscreen as FullscreenIcon,
  KeyboardArrowDown as ArrowDownIcon, KeyboardArrowUp as ArrowUpIcon,
  Loop as RecurringIcon,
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

const scaleIn = keyframes`
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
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
    ? 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)'
    : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  boxShadow: '0 10px 40px rgba(59, 130, 246, 0.3)',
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
}));

const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(2.5),
  background: gradient || 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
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

const InvoiceCard = styled(Card)(({ theme, selected, status }) => {
  const borderColors = {
    paid: '#10b981',
    sent: '#3b82f6',
    pending: '#f59e0b',
    overdue: '#ef4444',
    draft: '#6b7280',
    refunded: '#64748b',
  };

  return {
    borderRadius: 16,
    marginBottom: theme.spacing(2),
    border: selected 
      ? `2px solid ${theme.palette.primary.main}`
      : `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    borderLeft: `4px solid ${borderColors[status] || '#6b7280'}`,
    transition: 'all 0.3s ease',
    animation: `${fadeIn} 0.4s ease-out`,
    cursor: 'pointer',
    backgroundColor: selected 
      ? alpha(theme.palette.primary.main, 0.05)
      : theme.palette.background.paper,
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
    },
  };
});

const StatusChip = styled(Chip)(({ status }) => {
  const colors = {
    paid: { bg: '#10b981', color: '#ffffff' },
    sent: { bg: '#3b82f6', color: '#ffffff' },
    pending: { bg: '#f59e0b', color: '#ffffff' },
    overdue: { bg: '#ef4444', color: '#ffffff' },
    draft: { bg: '#6b7280', color: '#ffffff' },
    refunded: { bg: '#64748b', color: '#ffffff' },
  };
  const colorSet = colors[status] || colors.pending;

  return {
    backgroundColor: colorSet.bg,
    color: colorSet.color,
    fontWeight: 700,
    fontSize: '0.75rem',
    height: 28,
    borderRadius: 8,
  };
});

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  color: '#ffffff',
  fontWeight: 700,
  borderRadius: 12,
  padding: '10px 24px',
  textTransform: 'none',
  boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(59, 130, 246, 0.5)',
  },
}));

const SearchTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: alpha(theme.palette.background.paper, 0.9),
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme.palette.background.paper,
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
  '&:hover': {
    backgroundColor: selected
      ? theme.palette.primary.dark
      : alpha(theme.palette.primary.main, 0.2),
  },
}));

const InvoicePreviewContainer = styled(Paper)(({ theme }) => ({
  borderRadius: 16,
  overflow: 'hidden',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
  background: '#ffffff',
}));

const InvoicePreviewHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
  color: '#ffffff',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30px',
    background: '#ffffff',
    borderRadius: '30px 30px 0 0',
  },
}));

const InvoicePreviewBody = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  paddingTop: theme.spacing(2),
  background: '#ffffff',
}));

const InvoicePreviewFooter = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3, 4),
  background: alpha(theme.palette.grey[100], 0.5),
  borderTop: `1px solid ${theme.palette.divider}`,
}));

const InvoiceItemRow = styled(Box)(({ theme, isHeader }) => ({
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 1fr 1fr',
  gap: theme.spacing(2),
  padding: theme.spacing(1.5, 0),
  borderBottom: isHeader ? `2px solid ${theme.palette.divider}` : `1px solid ${alpha(theme.palette.divider, 0.5)}`,
  fontWeight: isHeader ? 700 : 400,
  '&:last-child': { borderBottom: 'none' },
}));

const TotalRow = styled(Box)(({ theme, isGrandTotal }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(1, 0),
  fontWeight: isGrandTotal ? 800 : 500,
  fontSize: isGrandTotal ? '1.25rem' : '1rem',
  color: isGrandTotal ? theme.palette.primary.main : theme.palette.text.primary,
  borderTop: isGrandTotal ? `2px solid ${theme.palette.divider}` : 'none',
  marginTop: isGrandTotal ? theme.spacing(1) : 0,
  paddingTop: isGrandTotal ? theme.spacing(2) : theme.spacing(1),
}));

const ActionToolbar = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
  borderBottom: `1px solid ${theme.palette.divider}`,
  backgroundColor: alpha(theme.palette.background.paper, 0.95),
  backdropFilter: 'blur(10px)',
  position: 'sticky',
  top: 0,
  zIndex: 10,
}));

// ============================================
// MOCK DATA
// ============================================
const mockInvoices = [
  {
    id: 'INV-2024-001',
    invoiceNumber: 'INV-2024-001',
    date: '2024-12-01',
    dueDate: '2024-12-15',
    status: 'paid',
    paidDate: '2024-12-01',
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      phone: '+91 98765 43210',
      address: 'Hyderabad, Telangana, India',
      gstin: '36AABCU9603R1ZM',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      phone: '+91 1800 123 4567',
      address: 'Bangalore, Karnataka, India',
      gstin: '29AABCT1234R1ZX',
      website: 'www.jobseekerpro.com',
    },
    items: [
      {
        id: 1,
        description: 'Premium Plan - Monthly Subscription',
        details: 'Priority Applications, AI Insights, Interview Coaching',
        quantity: 1,
        rate: 999.00,
        amount: 999.00,
        hsn: '998314',
      },
    ],
    subtotal: 999.00,
    discount: 0,
    discountType: 'percentage',
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 89.91 },
      { name: 'SGST', rate: 9, amount: 89.91 },
    ],
    totalTax: 179.82,
    total: 1178.82,
    currency: '₹',
    paymentMethod: 'Credit Card',
    paymentDetails: 'Visa ending in 4242',
    transactionId: 'TXN-2024-001',
    notes: 'Thank you for your business!',
    terms: 'Payment is due within 15 days of invoice date.',
    isRecurring: true,
    starred: true,
    labels: ['subscription', 'premium'],
  },
  {
    id: 'INV-2024-002',
    invoiceNumber: 'INV-2024-002',
    date: '2024-11-01',
    dueDate: '2024-11-15',
    status: 'paid',
    paidDate: '2024-11-02',
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      phone: '+91 98765 43210',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
      gstin: '29AABCT1234R1ZX',
    },
    items: [
      {
        id: 1,
        description: 'Premium Plan - Monthly Subscription',
        details: 'Priority Applications, AI Insights, Interview Coaching',
        quantity: 1,
        rate: 999.00,
        amount: 999.00,
        hsn: '998314',
      },
    ],
    subtotal: 999.00,
    discount: 0,
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 89.91 },
      { name: 'SGST', rate: 9, amount: 89.91 },
    ],
    totalTax: 179.82,
    total: 1178.82,
    currency: '₹',
    paymentMethod: 'Credit Card',
    paymentDetails: 'Visa ending in 4242',
    transactionId: 'TXN-2024-002',
    isRecurring: true,
    starred: false,
  },
  {
    id: 'INV-2024-003',
    invoiceNumber: 'INV-2024-003',
    date: '2024-10-15',
    dueDate: '2024-10-30',
    status: 'paid',
    paidDate: '2024-10-15',
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
    },
    items: [
      {
        id: 1,
        description: 'Resume Review Add-on',
        details: 'Expert Resume Review, Personalized Feedback, ATS Optimization',
        quantity: 1,
        rate: 299.00,
        amount: 299.00,
        hsn: '998314',
      },
    ],
    subtotal: 299.00,
    discount: 0,
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 26.91 },
      { name: 'SGST', rate: 9, amount: 26.91 },
    ],
    totalTax: 53.82,
    total: 352.82,
    currency: '₹',
    paymentMethod: 'UPI',
    paymentDetails: 'user@paytm',
    transactionId: 'TXN-2024-003',
    isRecurring: false,
    starred: false,
  },
  {
    id: 'INV-2024-004',
    invoiceNumber: 'INV-2024-004',
    date: '2024-10-01',
    dueDate: '2024-10-15',
    status: 'paid',
    paidDate: '2024-10-03',
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
    },
    items: [
      {
        id: 1,
        description: 'Premium Plan - Monthly Subscription',
        details: 'Priority Applications, AI Insights, Interview Coaching',
        quantity: 1,
        rate: 999.00,
        amount: 999.00,
        hsn: '998314',
      },
    ],
    subtotal: 999.00,
    discount: 0,
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 89.91 },
      { name: 'SGST', rate: 9, amount: 89.91 },
    ],
    totalTax: 179.82,
    total: 1178.82,
    currency: '₹',
    paymentMethod: 'Net Banking',
    paymentDetails: 'HDFC Bank',
    transactionId: 'TXN-2024-004',
    isRecurring: true,
    starred: false,
  },
  {
    id: 'INV-2024-005',
    invoiceNumber: 'INV-2024-005',
    date: '2024-09-20',
    dueDate: '2024-10-05',
    status: 'paid',
    paidDate: '2024-09-20',
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
    },
    items: [
      {
        id: 1,
        description: 'Interview Coaching Session',
        details: '1-on-1 Coaching, 60 Min Session, Mock Interview',
        quantity: 1,
        rate: 499.00,
        amount: 499.00,
        hsn: '998314',
      },
    ],
    subtotal: 499.00,
    discount: 0,
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 44.91 },
      { name: 'SGST', rate: 9, amount: 44.91 },
    ],
    totalTax: 89.82,
    total: 588.82,
    currency: '₹',
    paymentMethod: 'Wallet',
    paymentDetails: 'Paytm Wallet',
    transactionId: 'TXN-2024-005',
    isRecurring: false,
    starred: true,
  },
  {
    id: 'INV-2024-006',
    invoiceNumber: 'INV-2024-006',
    date: '2024-12-05',
    dueDate: '2024-12-20',
    status: 'pending',
    paidDate: null,
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
    },
    items: [
      {
        id: 1,
        description: 'Career Coaching Package',
        details: '3 Coaching Sessions, Career Roadmap, LinkedIn Optimization',
        quantity: 1,
        rate: 1499.00,
        amount: 1499.00,
        hsn: '998314',
      },
    ],
    subtotal: 1499.00,
    discount: 0,
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 134.91 },
      { name: 'SGST', rate: 9, amount: 134.91 },
    ],
    totalTax: 269.82,
    total: 1768.82,
    currency: '₹',
    paymentMethod: null,
    transactionId: null,
    notes: 'Payment pending.',
    isRecurring: false,
    starred: false,
  },
  {
    id: 'INV-2024-007',
    invoiceNumber: 'INV-2024-007',
    date: '2024-07-25',
    dueDate: '2024-08-10',
    status: 'refunded',
    paidDate: '2024-07-25',
    refundDate: '2024-07-28',
    refundReason: 'Service not as expected',
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
    },
    items: [
      {
        id: 1,
        description: 'Salary Insights Report',
        details: 'Detailed Salary Analysis, Industry Comparison',
        quantity: 1,
        rate: 199.00,
        amount: 199.00,
        hsn: '998314',
      },
    ],
    subtotal: 199.00,
    discount: 0,
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 17.91 },
      { name: 'SGST', rate: 9, amount: 17.91 },
    ],
    totalTax: 35.82,
    total: 234.82,
    currency: '₹',
    paymentMethod: 'Credit Card',
    paymentDetails: 'Visa ending in 4242',
    transactionId: 'TXN-2024-007',
    isRecurring: false,
    starred: false,
  },
  {
    id: 'INV-2024-008',
    invoiceNumber: 'INV-2024-008',
    date: '2024-11-20',
    dueDate: '2024-11-25',
    status: 'overdue',
    paidDate: null,
    customer: {
      name: 'Ranga Kumar',
      email: 'ranga.kumar@gmail.com',
      address: 'Hyderabad, Telangana, India',
    },
    company: {
      name: 'JobSeeker Pro',
      email: 'billing@jobseekerpro.com',
      address: 'Bangalore, Karnataka, India',
    },
    items: [
      {
        id: 1,
        description: 'Portfolio Builder Pro',
        details: 'Custom Portfolio Website, Hosting for 1 Year',
        quantity: 1,
        rate: 799.00,
        amount: 799.00,
        hsn: '998314',
      },
    ],
    subtotal: 799.00,
    discount: 10,
    discountType: 'percentage',
    taxDetails: [
      { name: 'CGST', rate: 9, amount: 64.71 },
      { name: 'SGST', rate: 9, amount: 64.71 },
    ],
    totalTax: 129.42,
    total: 848.52,
    currency: '₹',
    paymentMethod: null,
    transactionId: null,
    notes: 'Payment overdue. Please pay immediately.',
    terms: 'Late fee of 2% per week may apply.',
    isRecurring: false,
    starred: false,
  },
];

// ============================================
// MAIN COMPONENT
// ============================================
const Invoices = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // State Management
  const [invoices, setInvoices] = useState(mockInvoices);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2024');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('date');
  const [order, setOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('list');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [currentInvoice, setCurrentInvoice] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);
  const [exportMenuAnchor, setExportMenuAnchor] = useState(null);
  const [bulkActionMenuAnchor, setBulkActionMenuAnchor] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Calculate Statistics
  const stats = useMemo(() => {
    const paidInvoices = invoices.filter(inv => inv.status === 'paid');
    const pendingInvoices = invoices.filter(inv => inv.status === 'pending');
    const overdueInvoices = invoices.filter(inv => inv.status === 'overdue');
    const refundedInvoices = invoices.filter(inv => inv.status === 'refunded');

    return {
      totalInvoices: invoices.length,
      paidCount: paidInvoices.length,
      paidAmount: paidInvoices.reduce((sum, inv) => sum + inv.total, 0),
      pendingCount: pendingInvoices.length,
      pendingAmount: pendingInvoices.reduce((sum, inv) => sum + inv.total, 0),
      overdueCount: overdueInvoices.length,
      overdueAmount: overdueInvoices.reduce((sum, inv) => sum + inv.total, 0),
      refundedCount: refundedInvoices.length,
      refundedAmount: refundedInvoices.reduce((sum, inv) => sum + inv.total, 0),
      totalAmount: invoices.reduce((sum, inv) => sum + inv.total, 0),
    };
  }, [invoices]);

  // Filter Invoices
  const filteredInvoices = useMemo(() => {
    let result = [...invoices];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(inv =>
        inv.invoiceNumber.toLowerCase().includes(query) ||
        inv.items.some(item => item.description.toLowerCase().includes(query)) ||
        inv.transactionId?.toLowerCase().includes(query)
      );
    }

    if (selectedStatus !== 'all') {
      result = result.filter(inv => inv.status === selectedStatus);
    }

    if (selectedYear !== 'all') {
      result = result.filter(inv => inv.date.startsWith(selectedYear));
    }

    if (dateRange.start && dateRange.end) {
      result = result.filter(inv => {
        const invDate = new Date(inv.date);
        return invDate >= new Date(dateRange.start) && invDate <= new Date(dateRange.end);
      });
    }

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
        default:
          comparison = 0;
      }
      return order === 'desc' ? comparison : -comparison;
    });

    return result;
  }, [invoices, searchQuery, selectedStatus, selectedYear, dateRange, orderBy, order]);

  const paginatedInvoices = useMemo(() => {
    return filteredInvoices.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredInvoices, page, rowsPerPage]);

  // Handlers
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSelectInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    if (!isMobile) setPreviewOpen(true);
  };

  const handleToggleSelect = (invoiceId) => {
    setSelectedInvoices(prev =>
      prev.includes(invoiceId)
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  const handleSelectAll = () => {
    if (selectedInvoices.length === filteredInvoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(filteredInvoices.map(inv => inv.id));
    }
  };

  const handleToggleStar = (invoiceId) => {
    setInvoices(prev =>
      prev.map(inv =>
        inv.id === invoiceId ? { ...inv, starred: !inv.starred } : inv
      )
    );
    showSnackbar('Invoice updated!', 'success');
  };

  const handleDownload = (invoice, type) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`${type} downloaded successfully!`, 'success');
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
    showSnackbar('Print dialog opened', 'info');
  };

  const handleEmailInvoice = (invoice) => {
    showSnackbar(`Invoice ${invoice.invoiceNumber} sent to ${invoice.customer.email}!`, 'success');
  };

  const handleCopyInvoiceNumber = (invoiceNumber) => {
    navigator.clipboard.writeText(invoiceNumber);
    showSnackbar('Invoice number copied!', 'success');
  };

  const handleActionMenuOpen = (event, invoice) => {
    event.stopPropagation();
    setActionMenuAnchor(event.currentTarget);
    setCurrentInvoice(invoice);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setCurrentInvoice(null);
  };

  const handleExport = (format) => {
    setLoading(true);
    setExportMenuAnchor(null);
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`Invoices exported as ${format.toUpperCase()}!`, 'success');
    }, 1500);
  };

  const handleBulkAction = (action) => {
    setBulkActionMenuAnchor(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`${action} completed for ${selectedInvoices.length} invoices!`, 'success');
      setSelectedInvoices([]);
    }, 1500);
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid': return <CheckIcon fontSize="small" />;
      case 'pending': return <WarningIcon fontSize="small" />;
      case 'overdue': return <ErrorIcon fontSize="small" />;
      case 'refunded': return <AutorenewIcon fontSize="small" />;
      default: return <InfoIcon fontSize="small" />;
    }
  };

  const formatCurrency = (amount, currency = '₹') => {
    return `${currency}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
  };

  // Render Stats Cards
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>Total Invoices</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>{stats.totalInvoices}</Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>{formatCurrency(stats.totalAmount)}</Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <InvoiceLongIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>Paid</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>{stats.paidCount}</Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>{formatCurrency(stats.paidAmount)}</Typography>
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
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>Pending</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>{stats.pendingCount}</Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>{formatCurrency(stats.pendingAmount)}</Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <WarningIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>Overdue</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>{stats.overdueCount}</Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>{formatCurrency(stats.overdueAmount)}</Typography>
            </Box>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <ErrorIcon />
            </Avatar>
          </Box>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // Render Filters
  const renderFilters = () => (
    <ContentCard sx={{ mb: 3 }}>
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} justifyContent="space-between">
          <SearchTextField
            placeholder="Search invoices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: 'text.secondary' }} /></InputAdornment>,
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchQuery('')}><CloseIcon fontSize="small" /></IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ width: { xs: '100%', md: 350 } }}
          />
          <Stack direction="row" spacing={2} alignItems="center">
            {selectedInvoices.length > 0 && (
              <>
                <Chip label={`${selectedInvoices.length} selected`} onDelete={() => setSelectedInvoices([])} color="primary" />
                <Button variant="outlined" size="small" onClick={(e) => setBulkActionMenuAnchor(e.currentTarget)} endIcon={<ArrowDownIcon />}>
                  Bulk Actions
                </Button>
              </>
            )}
            <ToggleButtonGroup value={viewMode} exclusive onChange={(e, newMode) => newMode && setViewMode(newMode)} size="small">
              <ToggleButton value="list"><Tooltip title="List View"><ListViewIcon /></Tooltip></ToggleButton>
              <ToggleButton value="grid"><Tooltip title="Grid View"><GridViewIcon /></Tooltip></ToggleButton>
            </ToggleButtonGroup>
            <Button variant="outlined" startIcon={<ExportIcon />} onClick={(e) => setExportMenuAnchor(e.currentTarget)} sx={{ borderRadius: 2 }}>
              Export
            </Button>
            <Tooltip title="Refresh">
              <IconButton onClick={() => showSnackbar('Data refreshed!', 'info')}><RefreshIcon /></IconButton>
            </Tooltip>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Typography variant="body2" sx={{ fontWeight: 600, mr: 1, alignSelf: 'center' }}>Status:</Typography>
          {['all', 'paid', 'pending', 'overdue', 'refunded'].map((status) => (
            <FilterChip
              key={status}
              label={status === 'all' ? 'All' : `${status.charAt(0).toUpperCase() + status.slice(1)} (${
                status === 'paid' ? stats.paidCount :
                status === 'pending' ? stats.pendingCount :
                status === 'overdue' ? stats.overdueCount :
                stats.refundedCount
              })`}
              selected={selectedStatus === status}
              onClick={() => setSelectedStatus(status)}
              size="small"
            />
          ))}
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Year</InputLabel>
            <Select value={selectedYear} label="Year" onChange={(e) => setSelectedYear(e.target.value)}>
              <MenuItem value="all">All Years</MenuItem>
              <MenuItem value="2024">2024</MenuItem>
              <MenuItem value="2023">2023</MenuItem>
            </Select>
          </FormControl>
          <TextField label="From Date" type="date" size="small" value={dateRange.start}
            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
            InputLabelProps={{ shrink: true }} sx={{ minWidth: 150 }} />
          <TextField label="To Date" type="date" size="small" value={dateRange.end}
            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
            InputLabelProps={{ shrink: true }} sx={{ minWidth: 150 }} />
          {(dateRange.start || dateRange.end) && (
            <Button variant="text" size="small" onClick={() => setDateRange({ start: '', end: '' })} startIcon={<CloseIcon />}>
              Clear
            </Button>
          )}
        </Stack>
      </Stack>
    </ContentCard>
  );

  // Render Invoice Preview
  const renderInvoicePreview = (invoice) => (
    <InvoicePreviewContainer>
      <ActionToolbar>
        <Stack direction="row" spacing={1} sx={{ flex: 1 }}>
          <Tooltip title="Close"><IconButton size="small" onClick={() => setPreviewOpen(false)}><CloseIcon /></IconButton></Tooltip>
          <Divider orientation="vertical" flexItem />
          <Tooltip title="Download PDF"><IconButton size="small" onClick={() => handleDownload(invoice, 'PDF')}><PdfIcon /></IconButton></Tooltip>
          <Tooltip title="Print"><IconButton size="small" onClick={handlePrint}><PrintIcon /></IconButton></Tooltip>
          <Tooltip title="Email"><IconButton size="small" onClick={() => handleEmailInvoice(invoice)}><EmailIcon /></IconButton></Tooltip>
          <Tooltip title="Share"><IconButton size="small"><ShareIcon /></IconButton></Tooltip>
          <Divider orientation="vertical" flexItem />
          <Tooltip title="Zoom Out"><IconButton size="small" onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))}><ZoomOutIcon /></IconButton></Tooltip>
          <Chip label={`${zoomLevel}%`} size="small" />
          <Tooltip title="Zoom In"><IconButton size="small" onClick={() => setZoomLevel(prev => Math.min(150, prev + 10))}><ZoomInIcon /></IconButton></Tooltip>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Tooltip title="Open in New Tab"><IconButton size="small"><OpenInNewIcon /></IconButton></Tooltip>
          <Tooltip title="Fullscreen"><IconButton size="small"><FullscreenIcon /></IconButton></Tooltip>
        </Stack>
      </ActionToolbar>

      <Box sx={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', p: 2 }}>
        <InvoicePreviewHeader>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'flex-start' }}>
            <Box sx={{ mb: { xs: 2, md: 0 } }}>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>INVOICE</Typography>
              <Typography variant="h6" sx={{ opacity: 0.9 }}>{invoice.invoiceNumber}</Typography>
            </Box>
            <Box textAlign={{ xs: 'left', md: 'right' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>{invoice.company.name}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>{invoice.company.address}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>{invoice.company.email}</Typography>
              {invoice.company.gstin && <Typography variant="body2" sx={{ opacity: 0.8 }}>GSTIN: {invoice.company.gstin}</Typography>}
            </Box>
          </Stack>
        </InvoicePreviewHeader>

        <InvoicePreviewBody>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3, mt: -2 }}>
            <StatusChip status={invoice.status} label={invoice.status.toUpperCase()} icon={getStatusIcon(invoice.status)} sx={{ fontSize: '0.85rem', height: 32, px: 1 }} />
          </Box>

          <Grid container spacing={4} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>Bill To</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>{invoice.customer.name}</Typography>
              <Typography variant="body2" color="text.secondary">{invoice.customer.email}</Typography>
              {invoice.customer.phone && <Typography variant="body2" color="text.secondary">{invoice.customer.phone}</Typography>}
              <Typography variant="body2" color="text.secondary">{invoice.customer.address}</Typography>
              {invoice.customer.gstin && <Typography variant="body2" color="text.secondary">GSTIN: {invoice.customer.gstin}</Typography>}
            </Grid>
            <Grid item xs={12} md={6}>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Invoice Date:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDate(invoice.date)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Due Date:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDate(invoice.dueDate)}</Typography>
                </Box>
                {invoice.paidDate && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Paid Date:</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>{formatDate(invoice.paidDate)}</Typography>
                  </Box>
                )}
                {invoice.paymentMethod && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Payment Method:</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{invoice.paymentMethod}</Typography>
                  </Box>
                )}
                {invoice.transactionId && (
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Transaction ID:</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: 'monospace' }}>{invoice.transactionId}</Typography>
                  </Box>
                )}
              </Stack>
            </Grid>
          </Grid>

          <Paper sx={{ p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.grey[100], 0.5), mb: 3 }}>
            <InvoiceItemRow isHeader>
              <Typography variant="subtitle2">Description</Typography>
              <Typography variant="subtitle2" align="center">Qty</Typography>
              <Typography variant="subtitle2" align="right">Rate</Typography>
              <Typography variant="subtitle2" align="right">Amount</Typography>
            </InvoiceItemRow>
            {invoice.items.map((item, index) => (
              <InvoiceItemRow key={item.id || index}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.description}</Typography>
                  {item.details && <Typography variant="caption" color="text.secondary">{item.details}</Typography>}
                  {item.hsn && <Typography variant="caption" color="text.secondary" display="block">HSN: {item.hsn}</Typography>}
                </Box>
                <Typography variant="body2" align="center">{item.quantity}</Typography>
                <Typography variant="body2" align="right">{formatCurrency(item.rate, invoice.currency)}</Typography>
                <Typography variant="body2" align="right" sx={{ fontWeight: 600 }}>{formatCurrency(item.amount, invoice.currency)}</Typography>
              </InvoiceItemRow>
            ))}
          </Paper>

          <Box sx={{ maxWidth: 350, ml: 'auto' }}>
            <TotalRow>
              <Typography variant="body2">Subtotal</Typography>
              <Typography variant="body2">{formatCurrency(invoice.subtotal, invoice.currency)}</Typography>
            </TotalRow>
            {invoice.discount > 0 && (
              <TotalRow>
                <Typography variant="body2" color="success.main">Discount ({invoice.discountType === 'percentage' ? `${invoice.discount}%` : formatCurrency(invoice.discount)})</Typography>
                <Typography variant="body2" color="success.main">-{formatCurrency(invoice.discountType === 'percentage' ? (invoice.subtotal * invoice.discount / 100) : invoice.discount, invoice.currency)}</Typography>
              </TotalRow>
            )}
            {invoice.taxDetails?.map((tax, index) => (
              <TotalRow key={index}>
                <Typography variant="body2" color="text.secondary">{tax.name} ({tax.rate}%)</Typography>
                <Typography variant="body2">{formatCurrency(tax.amount, invoice.currency)}</Typography>
              </TotalRow>
            ))}
            <TotalRow isGrandTotal>
              <Typography>Total</Typography>
              <Typography>{formatCurrency(invoice.total, invoice.currency)}</Typography>
            </TotalRow>
          </Box>

          {(invoice.notes || invoice.terms) && (
            <Box sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}>
              {invoice.notes && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>Notes</Typography>
                  <Typography variant="body2" color="text.secondary">{invoice.notes}</Typography>
                </Box>
              )}
              {invoice.terms && (
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>Terms & Conditions</Typography>
                  <Typography variant="body2" color="text.secondary">{invoice.terms}</Typography>
                </Box>
              )}
            </Box>
          )}
        </InvoicePreviewBody>

        <InvoicePreviewFooter>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
            <Typography variant="caption" color="text.secondary">This is a computer-generated invoice and does not require a signature.</Typography>
            <Stack direction="row" spacing={2}>
              {(invoice.status === 'pending' || invoice.status === 'overdue') ? (
                <GradientButton startIcon={<PaymentIcon />}>Pay Now</GradientButton>
              ) : (
                <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleDownload(invoice, 'PDF')}>Download PDF</Button>
              )}
            </Stack>
          </Stack>
        </InvoicePreviewFooter>
      </Box>
    </InvoicePreviewContainer>
  );

  // Render Invoice List
  const renderInvoiceList = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={previewOpen && selectedInvoice ? 5 : 12}>
        <ContentCard sx={{ p: 0 }}>
          <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Checkbox
                checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                indeterminate={selectedInvoices.length > 0 && selectedInvoices.length < filteredInvoices.length}
                onChange={handleSelectAll}
              />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, flex: 1 }}>
                {filteredInvoices.length} Invoice{filteredInvoices.length !== 1 ? 's' : ''}
              </Typography>
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <Select value={orderBy} onChange={(e) => setOrderBy(e.target.value)} displayEmpty startAdornment={<SortIcon sx={{ mr: 1, color: 'text.secondary' }} />}>
                  <MenuItem value="date">Sort by Date</MenuItem>
                  <MenuItem value="amount">Sort by Amount</MenuItem>
                  <MenuItem value="status">Sort by Status</MenuItem>
                </Select>
              </FormControl>
              <IconButton onClick={() => setOrder(order === 'desc' ? 'asc' : 'desc')}>
                {order === 'desc' ? <ArrowDownIcon /> : <ArrowUpIcon />}
              </IconButton>
            </Stack>
          </Box>

          <List sx={{ p: 0 }}>
            {paginatedInvoices.map((invoice) => (
              <ListItem key={invoice.id} disablePadding sx={{ borderBottom: 1, borderColor: 'divider', '&:last-child': { borderBottom: 0 } }}>
                <InvoiceCard status={invoice.status} selected={selectedInvoice?.id === invoice.id} onClick={() => handleSelectInvoice(invoice)} sx={{ m: 0, borderRadius: 0, border: 0, borderLeft: 4, width: '100%' }}>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Checkbox checked={selectedInvoices.includes(invoice.id)} onChange={(e) => { e.stopPropagation(); handleToggleSelect(invoice.id); }} onClick={(e) => e.stopPropagation()} size="small" />
                      <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), width: 44, height: 44 }}>
                        <InvoiceLongIcon color="primary" />
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 0.5 }}>
                          <Box>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{invoice.invoiceNumber}</Typography>
                              {invoice.starred && <StarIcon sx={{ fontSize: 16, color: '#f59e0b' }} />}
                              {invoice.isRecurring && <Tooltip title="Recurring"><RecurringIcon sx={{ fontSize: 16, color: 'text.secondary' }} /></Tooltip>}
                            </Stack>
                            <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 300 }}>{invoice.items[0]?.description}</Typography>
                          </Box>
                          <StatusChip status={invoice.status} label={invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)} size="small" icon={getStatusIcon(invoice.status)} />
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Typography variant="caption" color="text.secondary"><CalendarIcon sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle' }} />{formatDate(invoice.date)}</Typography>
                            {invoice.dueDate && invoice.status !== 'paid' && (
                              <Typography variant="caption" color={invoice.status === 'overdue' ? 'error' : 'text.secondary'}>Due: {formatDate(invoice.dueDate)}</Typography>
                            )}
                          </Stack>
                          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'primary.main' }}>{formatCurrency(invoice.total, invoice.currency)}</Typography>
                        </Stack>
                      </Box>
                      <Stack direction="row" spacing={0.5}>
                        <Tooltip title={invoice.starred ? 'Unstar' : 'Star'}>
                          <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleToggleStar(invoice.id); }}>
                            {invoice.starred ? <StarIcon sx={{ color: '#f59e0b' }} fontSize="small" /> : <StarBorderIcon fontSize="small" />}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download">
                          <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleDownload(invoice, 'Invoice'); }}><DownloadIcon fontSize="small" /></IconButton>
                        </Tooltip>
                        <Tooltip title="More Actions">
                          <IconButton size="small" onClick={(e) => handleActionMenuOpen(e, invoice)}><MoreIcon fontSize="small" /></IconButton>
                        </Tooltip>
                      </Stack>
                    </Stack>
                  </CardContent>
                </InvoiceCard>
              </ListItem>
            ))}
            {filteredInvoices.length === 0 && (
              <Box sx={{ py: 8, textAlign: 'center' }}>
                <InvoiceLongIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">No invoices found</Typography>
                <Typography variant="body2" color="text.disabled">Try adjusting your search or filters</Typography>
              </Box>
            )}
          </List>

          {filteredInvoices.length > 0 && (
            <TablePagination rowsPerPageOptions={[5, 10, 25, 50]} component="div" count={filteredInvoices.length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} sx={{ borderTop: 1, borderColor: 'divider' }} />
          )}
        </ContentCard>
      </Grid>

      {previewOpen && selectedInvoice && !isMobile && (
        <Grid item xs={12} md={7}>
          <ContentCard sx={{ p: 0, position: 'sticky', top: 80 }}>{renderInvoicePreview(selectedInvoice)}</ContentCard>
        </Grid>
      )}
    </Grid>
  );

  // Render Grid View
  const renderGridView = () => (
    <Grid container spacing={3}>
      {paginatedInvoices.map((invoice, index) => (
        <Grid item xs={12} sm={6} lg={4} key={invoice.id}>
          <InvoiceCard status={invoice.status} selected={selectedInvoice?.id === invoice.id} onClick={() => { handleSelectInvoice(invoice); if (isMobile) setPreviewOpen(true); }} sx={{ animation: `${fadeIn} 0.4s ease-out ${index * 0.05}s`, animationFillMode: 'both' }}>
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), width: 40, height: 40 }}><InvoiceLongIcon color="primary" /></Avatar>
                    <Box>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{invoice.invoiceNumber}</Typography>
                        {invoice.starred && <StarIcon sx={{ fontSize: 14, color: '#f59e0b' }} />}
                      </Stack>
                      <Typography variant="caption" color="text.secondary">{formatDate(invoice.date)}</Typography>
                    </Box>
                  </Stack>
                  <StatusChip status={invoice.status} label={invoice.status} size="small" icon={getStatusIcon(invoice.status)} />
                </Stack>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>{invoice.items[0]?.description}</Typography>
                  <Typography variant="caption" color="text.secondary" noWrap>{invoice.items[0]?.details}</Typography>
                </Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    {invoice.status !== 'paid' && invoice.dueDate && <Typography variant="caption" color={invoice.status === 'overdue' ? 'error' : 'text.secondary'}>Due: {formatDate(invoice.dueDate)}</Typography>}
                    {invoice.status === 'paid' && invoice.paidDate && <Typography variant="caption" color="success.main">Paid: {formatDate(invoice.paidDate)}</Typography>}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>{formatCurrency(invoice.total, invoice.currency)}</Typography>
                </Stack>
              </Stack>
            </CardContent>
            <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
              <Button size="small" startIcon={<ViewIcon />} onClick={(e) => { e.stopPropagation(); handleSelectInvoice(invoice); setPreviewOpen(true); }}>View</Button>
              <Button size="small" startIcon={<DownloadIcon />} onClick={(e) => { e.stopPropagation(); handleDownload(invoice, 'PDF'); }}>Download</Button>
              <Box sx={{ flex: 1 }} />
              <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleToggleStar(invoice.id); }}>
                {invoice.starred ? <StarIcon sx={{ color: '#f59e0b' }} /> : <StarBorderIcon />}
              </IconButton>
            </CardActions>
          </InvoiceCard>
        </Grid>
      ))}
      {filteredInvoices.length === 0 && (
        <Grid item xs={12}>
          <ContentCard sx={{ py: 8, textAlign: 'center' }}>
            <InvoiceLongIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">No invoices found</Typography>
            <Typography variant="body2" color="text.disabled">Try adjusting your search or filters</Typography>
          </ContentCard>
        </Grid>
      )}
      {filteredInvoices.length > 0 && (
        <Grid item xs={12}>
          <ContentCard>
            <TablePagination rowsPerPageOptions={[6, 12, 24]} component="div" count={filteredInvoices.length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} />
          </ContentCard>
        </Grid>
      )}
    </Grid>
  );

  return (
    <PageContainer>
      {loading && <LinearProgress sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }} />}

      <Container maxWidth="xl">
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
          <Link underline="hover" color="inherit" href="/app/dashboard" sx={{ display: 'flex', alignItems: 'center' }}><HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />Dashboard</Link>
          <Link underline="hover" color="inherit" href="/app/billing-history">Billing & Plans</Link>
          <Typography color="text.primary" sx={{ fontWeight: 600 }}>Invoices</Typography>
        </Breadcrumbs>

        <HeaderCard>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'center' }} spacing={3}>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}><InvoiceLongIcon sx={{ fontSize: 32 }} /></Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 900 }}>Invoices</Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>View, download, and manage all your invoices</Typography>
                </Box>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
              <Button variant="contained" startIcon={<HistoryIcon />} sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700, '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }} href="/app/billing-history">Billing History</Button>
              <Button variant="contained" startIcon={<MembershipIcon />} sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white', fontWeight: 700, '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' } }} href="/app/subscription-plans">Subscription Plans</Button>
            </Stack>
          </Stack>
        </HeaderCard>

        {renderStatsCards()}
        {renderFilters()}
        {viewMode === 'list' ? renderInvoiceList() : renderGridView()}

        {/* Action Menu */}
        <Menu anchorEl={actionMenuAnchor} open={Boolean(actionMenuAnchor)} onClose={handleActionMenuClose} PaperProps={{ sx: { borderRadius: 2, minWidth: 200 } }}>
          <MenuItem onClick={() => { handleSelectInvoice(currentInvoice); setPreviewOpen(true); handleActionMenuClose(); }}><ListItemIcon><ViewIcon /></ListItemIcon><ListItemText>View Invoice</ListItemText></MenuItem>
          <MenuItem onClick={() => { handleDownload(currentInvoice, 'PDF'); handleActionMenuClose(); }}><ListItemIcon><PdfIcon /></ListItemIcon><ListItemText>Download PDF</ListItemText></MenuItem>
          <MenuItem onClick={() => { handlePrint(); handleActionMenuClose(); }}><ListItemIcon><PrintIcon /></ListItemIcon><ListItemText>Print</ListItemText></MenuItem>
          <Divider />
          <MenuItem onClick={() => { handleEmailInvoice(currentInvoice); handleActionMenuClose(); }}><ListItemIcon><EmailIcon /></ListItemIcon><ListItemText>Email Invoice</ListItemText></MenuItem>
          <MenuItem onClick={() => { handleCopyInvoiceNumber(currentInvoice?.invoiceNumber); handleActionMenuClose(); }}><ListItemIcon><CopyIcon /></ListItemIcon><ListItemText>Copy Invoice #</ListItemText></MenuItem>
          <MenuItem onClick={() => { handleToggleStar(currentInvoice?.id); handleActionMenuClose(); }}><ListItemIcon>{currentInvoice?.starred ? <StarIcon /> : <StarBorderIcon />}</ListItemIcon><ListItemText>{currentInvoice?.starred ? 'Unstar' : 'Star'}</ListItemText></MenuItem>
        </Menu>

        {/* Export Menu */}
        <Menu anchorEl={exportMenuAnchor} open={Boolean(exportMenuAnchor)} onClose={() => setExportMenuAnchor(null)} PaperProps={{ sx: { borderRadius: 2, minWidth: 180 } }}>
          <MenuItem onClick={() => handleExport('pdf')}><ListItemIcon><PdfIcon /></ListItemIcon><ListItemText>Export as PDF</ListItemText></MenuItem>
          <MenuItem onClick={() => handleExport('csv')}><ListItemIcon><GetAppIcon /></ListItemIcon><ListItemText>Export as CSV</ListItemText></MenuItem>
          <MenuItem onClick={() => handleExport('excel')}><ListItemIcon><GetAppIcon /></ListItemIcon><ListItemText>Export as Excel</ListItemText></MenuItem>
        </Menu>

        {/* Bulk Action Menu */}
        <Menu anchorEl={bulkActionMenuAnchor} open={Boolean(bulkActionMenuAnchor)} onClose={() => setBulkActionMenuAnchor(null)} PaperProps={{ sx: { borderRadius: 2, minWidth: 200 } }}>
          <MenuItem onClick={() => handleBulkAction('Download')}><ListItemIcon><DownloadIcon /></ListItemIcon><ListItemText>Download All</ListItemText></MenuItem>
          <MenuItem onClick={() => handleBulkAction('Email')}><ListItemIcon><EmailIcon /></ListItemIcon><ListItemText>Email All</ListItemText></MenuItem>
          <MenuItem onClick={() => handleBulkAction('Export')}><ListItemIcon><ExportIcon /></ListItemIcon><ListItemText>Export Selected</ListItemText></MenuItem>
          <Divider />
          <MenuItem onClick={() => handleBulkAction('Star')}><ListItemIcon><StarIcon /></ListItemIcon><ListItemText>Star All</ListItemText></MenuItem>
        </Menu>

        {/* Mobile Invoice Preview Dialog */}
        {isMobile && (
          <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} fullScreen PaperProps={{ sx: { bgcolor: 'background.default' } }}>
            <AppBar sx={{ position: 'relative', bgcolor: 'primary.main' }}>
              <Toolbar>
                <IconButton edge="start" color="inherit" onClick={() => setPreviewOpen(false)}><CloseIcon /></IconButton>
                <Typography sx={{ ml: 2, flex: 1, fontWeight: 700 }} variant="h6">{selectedInvoice?.invoiceNumber}</Typography>
                <IconButton color="inherit" onClick={() => handleDownload(selectedInvoice, 'PDF')}><DownloadIcon /></IconButton>
                <IconButton color="inherit" onClick={handlePrint}><PrintIcon /></IconButton>
              </Toolbar>
            </AppBar>
            <Box sx={{ p: 2, overflow: 'auto' }}>{selectedInvoice && renderInvoicePreview(selectedInvoice)}</Box>
          </Dialog>
        )}

        {/* Snackbar */}
        <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
          <Alert onClose={() => setSnackbar(prev => ({ ...prev, open: false }))} severity={snackbar.severity} variant="filled" sx={{ borderRadius: 2, fontWeight: 600 }}>{snackbar.message}</Alert>
        </Snackbar>

        {/* Speed Dial */}
        {!isMobile && (
          <SpeedDial ariaLabel="Quick Actions" sx={{ position: 'fixed', bottom: 32, right: 32 }} icon={<SpeedDialIcon />}>
            <SpeedDialAction icon={<ExportIcon />} tooltipTitle="Export All" onClick={() => handleExport('pdf')} />
            <SpeedDialAction icon={<RefreshIcon />} tooltipTitle="Refresh" onClick={() => showSnackbar('Data refreshed!', 'info')} />
            <SpeedDialAction icon={<HistoryIcon />} tooltipTitle="Billing History" onClick={() => window.location.href = '/app/billing-history'} />
            <SpeedDialAction icon={<MembershipIcon />} tooltipTitle="Subscription Plans" onClick={() => window.location.href = '/app/subscription-plans'} />
          </SpeedDial>
        )}
      </Container>
    </PageContainer>
  );
};

export default Invoices;