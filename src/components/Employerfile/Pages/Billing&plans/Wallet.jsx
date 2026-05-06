// ================================================================
// EMPLOYER WALLET - COMPLETE COMPONENT
// Professional business wallet management system for employers
// Features: Balance, Hiring Credits, Transactions, Add Funds, 
//           Withdrawals, Credit Packages, Team Spending, Analytics
// Matching Employer Dashboard Design System
// ================================================================

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Box, Container, Paper, Typography, Stack, Button, IconButton, Chip, Divider,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination,
  TextField, InputAdornment, Menu, MenuItem, Card, CardContent, CardActions, Grid,
  Alert, Dialog, DialogTitle, DialogContent, DialogActions, FormControl, Select,
  InputLabel, Avatar, Badge, Tooltip, LinearProgress, Collapse, List, ListItem,
  ListItemIcon, ListItemText, ListItemAvatar, ListItemSecondaryAction, Switch,
  FormControlLabel, Checkbox, ToggleButton, ToggleButtonGroup, Snackbar, Skeleton,
  Fade, Zoom, Slide, Grow, SpeedDial, SpeedDialAction, SpeedDialIcon, Breadcrumbs,
  Link, useMediaQuery, useTheme, Stepper, Step, StepLabel, StepContent, Tab, Tabs,
  CircularProgress, Radio, RadioGroup, FormLabel, Slider, Rating, AvatarGroup,
  ButtonGroup, OutlinedInput, AppBar, Toolbar,
} from '@mui/material';
import {
  AccountBalanceWallet as WalletIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Send as SendIcon,
  CallReceived as ReceiveIcon,
  History as HistoryIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  CreditCard as CardIcon,
  AccountBalance as BankIcon,
  PhoneAndroid as UPIIcon,
  QrCode as QrCodeIcon,
  QrCode2 as QrCode2Icon,
  ContentCopy as CopyIcon,
  Share as ShareIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Refresh as RefreshIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  MoreVert as MoreIcon,
  Visibility as ViewIcon,
  VisibilityOff as HideIcon,
  CheckCircle as CheckIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Close as CloseIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
  SwapHoriz as SwapIcon,
  LocalOffer as OfferIcon,
  CardGiftcard as GiftIcon,
  EmojiEvents as RewardIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Loyalty as LoyaltyIcon,
  Redeem as RedeemIcon,
  MonetizationOn as CoinIcon,
  Savings as SavingsIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon,
  ReceiptLong as InvoiceIcon,
  Shield as ShieldIcon,
  Security as SecurityIcon,
  Lock as LockIcon,
  LockOpen as LockOpenIcon,
  Verified as VerifiedIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  CalendarToday as CalendarIcon,
  Schedule as ScheduleIcon,
  AccessTime as TimeIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Store as StoreIcon,
  ShoppingCart as CartIcon,
  LocalAtm as AtmIcon,
  AttachMoney as MoneyIcon,
  CurrencyRupee as RupeeIcon,
  Percent as PercentIcon,
  Calculate as CalculateIcon,
  Analytics as AnalyticsIcon,
  PieChart as ChartIcon,
  ShowChart as GraphIcon,
  BarChart as BarChartIcon,
  Timeline as TimelineIcon,
  Speed as SpeedIcon,
  Bolt as BoltIcon,
  FlashOn as FlashIcon,
  AutoAwesome as AutoAwesomeIcon,
  Celebration as CelebrationIcon,
  Notifications as NotificationIcon,
  NotificationsActive as NotificationActiveIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  VideoCall as VideoIcon,
  KeyboardArrowDown as ArrowDownIconSmall,
  KeyboardArrowUp as ArrowUpIconSmall,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  ChevronRight as ChevronRightIcon,
  ChevronLeft as ChevronLeftIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon,
  Replay as ReplayIcon,
  Autorenew as AutorenewIcon,
  SyncAlt as SyncIcon,
  CompareArrows as CompareArrowsIcon,
  SwapVert as SwapVertIcon,
  AccountCircle as AccountIcon,
  Work as WorkIcon,
  Group as GroupIcon,
  Groups as TeamsIcon,
  PersonAdd as HireIcon,
  Assignment as AssignmentIcon,
  AssignmentTurnedIn as AssignmentDoneIcon,
  Description as DocIcon,
  Folder as FolderIcon,
  GetApp as GetAppIcon,
  Print as PrintIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Chat as ChatIcon,
  Forum as ForumIcon,
  Support as SupportIcon,
  Headset as HeadsetIcon,
  LiveHelp as LiveHelpIcon,
  Campaign as CampaignIcon,
  Rocket as RocketIcon,
  Diamond as DiamondIcon,
  CorporateFare as CorporateIcon,
  AdminPanelSettings as AdminIcon,
  ManageAccounts as ManageAccountsIcon,
  SupervisorAccount as SupervisorIcon,
  PostAdd as PostAddIcon,
  ViewCarousel as FeaturedIcon,
  Highlight as HighlightIcon,
  Inventory as InventoryIcon,
  Inventory2 as Inventory2Icon,
  ShoppingBag as ShoppingBagIcon,
  StoreMallDirectory as MallIcon,
  Assessment as AssessmentIcon,
  Leaderboard as LeaderboardIcon,
  Insights as InsightsIcon,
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

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }
  50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.6); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  padding: theme.spacing(3),
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
    : 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2),
  },
}));

const WalletCard = styled(Paper)(({ theme }) => ({
  borderRadius: 24,
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  boxShadow: '0 20px 60px rgba(139, 92, 246, 0.4)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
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
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(-30%, 30%)',
  },
}));

const CreditsCard = styled(Paper)(({ theme }) => ({
  borderRadius: 20,
  padding: theme.spacing(3),
  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out 0.1s both`,
  boxShadow: '0 15px 40px rgba(245, 158, 11, 0.3)',
}));

const StatsCard = styled(Paper)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(2.5),
  background: gradient || theme.palette.background.paper,
  color: gradient ? '#ffffff' : theme.palette.text.primary,
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  boxShadow: gradient
    ? '0 10px 30px rgba(0, 0, 0, 0.2)'
    : theme.palette.mode === 'dark'
      ? '0 4px 20px rgba(0, 0, 0, 0.3)'
      : '0 4px 20px rgba(0, 0, 0, 0.08)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: gradient
      ? '0 15px 40px rgba(0, 0, 0, 0.25)'
      : '0 8px 30px rgba(0, 0, 0, 0.12)',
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

const QuickActionCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(2.5),
  background: gradient,
  color: '#ffffff',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  '&:hover': {
    transform: 'translateY(-5px) scale(1.02)',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
  },
}));

const CreditPackageCard = styled(Card)(({ theme, selected, featured }) => ({
  borderRadius: 16,
  padding: theme.spacing(3),
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  border: selected
    ? `3px solid ${theme.palette.primary.main}`
    : featured
      ? `2px solid ${theme.palette.warning.main}`
      : `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  background: featured
    ? `linear-gradient(135deg, ${alpha(theme.palette.warning.light, 0.1)} 0%, ${alpha(theme.palette.warning.main, 0.05)} 100%)`
    : theme.palette.background.paper,
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: `0 15px 40px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
  ...(selected && {
    animation: `${glow} 2s ease-in-out infinite`,
  }),
}));

const TransactionRow = styled(TableRow)(({ theme, type }) => ({
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  borderLeft: `4px solid ${
    type === 'credit' ? '#10b981' :
    type === 'debit' ? '#ef4444' :
    type === 'refund' ? '#6b7280' :
    type === 'pending' ? '#f59e0b' :
    '#8b5cf6'
  }`,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
    transform: 'scale(1.002)',
  },
}));

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  color: '#ffffff',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 28px',
  textTransform: 'none',
  boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(139, 92, 246, 0.5)',
  },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  color: '#ffffff',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 28px',
  textTransform: 'none',
  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(245, 158, 11, 0.5)',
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

const StyledTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    height: 3,
    borderRadius: 3,
    background: 'linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%)',
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  fontWeight: 600,
  textTransform: 'none',
  minWidth: 120,
  '&.Mui-selected': {
    color: theme.palette.primary.main,
  },
}));

// ============================================
// MOCK DATA - EMPLOYER SPECIFIC
// ============================================
const walletData = {
  balance: 125650.00,
  currency: '₹',
  walletId: 'EMP-WAL-2024-TCS001',
  companyName: 'Lanciere Technologies India Pvt Ltd',
  isVerified: true,
  accountType: 'Business Premium',
  monthlyLimit: 500000,
  usedLimit: 125650,
  hiringCredits: 450,
  totalCreditsUsed: 2350,
  totalHires: 47,
  avgCostPerHire: 5320,
  totalSpentThisMonth: 89450,
  totalSpentLastMonth: 112300,
  pendingRefunds: 2500,
  teamMembers: 12,
  departments: ['Engineering', 'Product', 'Design', 'Marketing', 'HR'],
};

const transactions = [
  {
    id: 'TXN-E001',
    date: '2024-12-10T14:30:00',
    type: 'debit',
    category: 'job_posting',
    description: 'Featured Job Post - Senior React Developer',
    amount: 2999,
    status: 'completed',
    paymentMethod: 'Wallet Balance',
    reference: 'JOB-2024-1089',
    department: 'Engineering',
    postedBy: 'Priya Sharma',
    balance: 125650,
  },
  {
    id: 'TXN-E002',
    date: '2024-12-10T11:15:00',
    type: 'credit',
    category: 'topup',
    description: 'Wallet Top-up via NEFT',
    amount: 50000,
    status: 'completed',
    paymentMethod: 'Bank Transfer - HDFC',
    reference: 'NEFT-87654321',
    balance: 128649,
  },
  {
    id: 'TXN-E003',
    date: '2024-12-09T16:45:00',
    type: 'debit',
    category: 'credits',
    description: 'Hiring Credits Pack - 100 Credits',
    amount: 9999,
    status: 'completed',
    paymentMethod: 'Wallet Balance',
    reference: 'CRED-2024-0456',
    creditsAdded: 100,
    balance: 78649,
  },
  {
    id: 'TXN-E004',
    date: '2024-12-09T10:20:00',
    type: 'debit',
    category: 'interview',
    description: 'AI Interview - 5 Candidates',
    amount: 2495,
    status: 'completed',
    paymentMethod: 'Hiring Credits (25)',
    reference: 'INT-2024-0892',
    department: 'Product',
    balance: 88648,
  },
  {
    id: 'TXN-E005',
    date: '2024-12-08T14:00:00',
    type: 'debit',
    category: 'premium',
    description: 'Premium Candidate Access - 10 Profiles',
    amount: 4999,
    status: 'completed',
    paymentMethod: 'Wallet Balance',
    reference: 'PREM-2024-0234',
    department: 'Engineering',
    balance: 91143,
  },
  {
    id: 'TXN-E006',
    date: '2024-12-08T09:30:00',
    type: 'refund',
    category: 'refund',
    description: 'Refund - Cancelled Job Posting',
    amount: 1499,
    status: 'completed',
    paymentMethod: 'Auto Credit',
    reference: 'REF-2024-0178',
    balance: 96142,
  },
  {
    id: 'TXN-E007',
    date: '2024-12-07T17:30:00',
    type: 'debit',
    category: 'subscription',
    description: 'Monthly Subscription - Business Pro',
    amount: 14999,
    status: 'completed',
    paymentMethod: 'Auto-Debit',
    reference: 'SUB-2024-1207',
    balance: 94643,
  },
  {
    id: 'TXN-E008',
    date: '2024-12-07T11:00:00',
    type: 'pending',
    category: 'withdrawal',
    description: 'Withdrawal to HDFC Bank',
    amount: 25000,
    status: 'pending',
    paymentMethod: 'Bank Transfer',
    reference: 'WTH-2024-0089',
    estimatedDate: '2024-12-09',
    balance: 109642,
  },
  {
    id: 'TXN-E009',
    date: '2024-12-06T15:45:00',
    type: 'debit',
    category: 'boost',
    description: 'Job Boost - Product Manager Role',
    amount: 1999,
    status: 'completed',
    paymentMethod: 'Wallet Balance',
    reference: 'BST-2024-0567',
    boostDays: 7,
    balance: 134642,
  },
  {
    id: 'TXN-E010',
    date: '2024-12-05T10:00:00',
    type: 'credit',
    category: 'bonus',
    description: 'Referral Bonus - Company Referral',
    amount: 5000,
    status: 'completed',
    paymentMethod: 'System Credit',
    reference: 'BON-2024-0345',
    balance: 136641,
  },
];

const creditPackages = [
  {
    id: 'pack-1',
    name: 'Starter',
    credits: 50,
    price: 4999,
    pricePerCredit: 99.98,
    savings: 0,
    features: ['50 AI Interviews', 'Basic Analytics', 'Email Support'],
    popular: false,
  },
  {
    id: 'pack-2',
    name: 'Professional',
    credits: 100,
    price: 8999,
    pricePerCredit: 89.99,
    savings: 10,
    features: ['100 AI Interviews', 'Advanced Analytics', 'Priority Support', 'Bulk Actions'],
    popular: true,
  },
  {
    id: 'pack-3',
    name: 'Business',
    credits: 250,
    price: 19999,
    pricePerCredit: 79.99,
    savings: 20,
    features: ['250 AI Interviews', 'Premium Analytics', 'Dedicated Manager', 'API Access', 'Custom Reports'],
    popular: false,
  },
  {
    id: 'pack-4',
    name: 'Enterprise',
    credits: 500,
    price: 34999,
    pricePerCredit: 69.99,
    savings: 30,
    features: ['500 AI Interviews', 'Full Analytics Suite', 'Dedicated Support Team', 'White-label Options', 'Custom Integrations', 'SLA Guarantee'],
    popular: false,
  },
];

const teamSpending = [
  { department: 'Engineering', spent: 45000, budget: 60000, transactions: 23, color: '#8b5cf6' },
  { department: 'Product', spent: 18000, budget: 25000, transactions: 12, color: '#3b82f6' },
  { department: 'Design', spent: 12000, budget: 15000, transactions: 8, color: '#ec4899' },
  { department: 'Marketing', spent: 8500, budget: 20000, transactions: 6, color: '#f59e0b' },
  { department: 'HR', spent: 5950, budget: 10000, transactions: 4, color: '#10b981' },
];

const offers = [
  {
    id: 'offer-1',
    title: '25% Extra Credits',
    description: 'Get 25% extra hiring credits on packs above ₹10,000',
    code: 'HIRE25',
    maxDiscount: 5000,
    validTill: '2024-12-31',
    minPurchase: 10000,
    terms: 'Valid on credit packs only. Max bonus: 125 credits.',
  },
  {
    id: 'offer-2',
    title: 'First Job Post Free',
    description: 'Post your first featured job absolutely free',
    code: 'FIRSTJOB',
    maxDiscount: 2999,
    validTill: '2024-12-20',
    minPurchase: 0,
    terms: 'Valid for new employers only. One-time use.',
  },
  {
    id: 'offer-3',
    title: 'Bulk Hiring Discount',
    description: '15% off on 10+ AI interviews booked together',
    code: 'BULK15',
    maxDiscount: 3000,
    validTill: '2024-12-25',
    minPurchase: 5000,
    terms: 'Minimum 10 interviews required. Auto-applied at checkout.',
  },
];

const linkedAccounts = [
  { id: 1, type: 'bank', name: 'HDFC Bank', number: 'XXXX XXXX 4242', primary: true, verified: true },
  { id: 2, type: 'bank', name: 'ICICI Bank', number: 'XXXX XXXX 8756', primary: false, verified: true },
];

// ============================================
// MAIN COMPONENT
// ============================================
const EmployerWallet = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  // State Management
  const [activeTab, setActiveTab] = useState(0);
  const [showBalance, setShowBalance] = useState(true);
  const [transactionFilter, setTransactionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [transactionDetailOpen, setTransactionDetailOpen] = useState(false);
  const [addFundsOpen, setAddFundsOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [buyCreditsOpen, setBuyCreditsOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [addFundsStep, setAddFundsStep] = useState(0);
  const [addFundsAmount, setAddFundsAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState(linkedAccounts[0]);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  // Filtered Transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter(txn => {
      const matchesFilter = transactionFilter === 'all' || txn.type === transactionFilter;
      const matchesSearch = txn.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           txn.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [transactionFilter, searchQuery]);

  // Handlers
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleTransactionClick = useCallback((transaction) => {
    setSelectedTransaction(transaction);
    setTransactionDetailOpen(true);
  }, []);

  const handleCopyWalletId = useCallback(() => {
    navigator.clipboard.writeText(walletData.walletId);
    showSnackbar('Wallet ID copied to clipboard!', 'success');
  }, []);

  const handleApplyPromo = useCallback(() => {
    if (promoCode.toUpperCase() === 'HIRE25') {
      setPromoApplied(true);
      showSnackbar('Promo code applied! 25% extra credits on eligible packs', 'success');
    } else {
      showSnackbar('Invalid promo code', 'error');
    }
  }, [promoCode]);

  const handleAddFunds = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAddFundsOpen(false);
      setAddFundsStep(0);
      setAddFundsAmount('');
      setPaymentMethod('');
      showSnackbar(`₹${addFundsAmount} added to your wallet successfully!`, 'success');
    }, 2000);
  }, [addFundsAmount]);

  const handleWithdraw = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setWithdrawOpen(false);
      setWithdrawAmount('');
      showSnackbar('Withdrawal request submitted. Funds will be credited within 24-48 hours.', 'success');
    }, 1500);
  }, []);

  const handleBuyCredits = useCallback(() => {
    if (!selectedPackage) {
      showSnackbar('Please select a credit package', 'warning');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setBuyCreditsOpen(false);
      setSelectedPackage(null);
      showSnackbar(`${selectedPackage.credits} hiring credits added to your account!`, 'success');
    }, 2000);
  }, [selectedPackage]);

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTransactionIcon = (category) => {
    const icons = {
      job_posting: <PostAddIcon />,
      topup: <AddIcon />,
      credits: <CoinIcon />,
      interview: <VideoIcon />,
      premium: <DiamondIcon />,
      refund: <ReplayIcon />,
      subscription: <CardIcon />,
      withdrawal: <ArrowDownIcon />,
      boost: <RocketIcon />,
      bonus: <GiftIcon />,
    };
    return icons[category] || <ReceiptIcon />;
  };

  const getStatusColor = (status) => {
    const colors = {
      completed: '#10b981',
      pending: '#f59e0b',
      failed: '#ef4444',
      processing: '#3b82f6',
    };
    return colors[status] || '#6b7280';
  };

  // ============================================
  // RENDER: MAIN WALLET CARD
  // ============================================
  const renderWalletCard = () => (
    <WalletCard elevation={0}>
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 3 }}>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Business Wallet
              </Typography>
              {walletData.isVerified && (
                <Chip
                  icon={<VerifiedIcon sx={{ fontSize: 14, color: '#ffffff !important' }} />}
                  label="Verified"
                  size="small"
                  sx={{
                    height: 22,
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                  }}
                />
              )}
              <Chip
                label={walletData.accountType}
                size="small"
                sx={{
                  height: 22,
                  bgcolor: 'rgba(245, 158, 11, 0.3)',
                  color: '#fef3c7',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                }}
              />
            </Stack>
            <Typography variant="h6" sx={{ fontWeight: 600, opacity: 0.9 }}>
              {walletData.companyName}
            </Typography>
          </Box>
          <IconButton onClick={() => setShowBalance(!showBalance)} sx={{ color: 'white' }}>
            {showBalance ? <ViewIcon /> : <HideIcon />}
          </IconButton>
        </Stack>

        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>Available Balance</Typography>
          <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: 1 }}>
            {showBalance ? formatCurrency(walletData.balance) : '₹ ••••••'}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={6} md={3}>
            <Box sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <CoinIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>Hiring Credits</Typography>
              </Stack>
              <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>
                {showBalance ? walletData.hiringCredits : '•••'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <HireIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>Total Hires</Typography>
              </Stack>
              <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>
                {walletData.totalHires}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <AnalyticsIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>Avg Cost/Hire</Typography>
              </Stack>
              <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>
                {showBalance ? formatCurrency(walletData.avgCostPerHire) : '•••'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6} md={3}>
            <Box sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <TeamsIcon sx={{ fontSize: 20 }} />
                <Typography variant="body2" sx={{ opacity: 0.8 }}>Team Members</Typography>
              </Stack>
              <Typography variant="h5" sx={{ fontWeight: 800, mt: 1 }}>
                {walletData.teamMembers}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>Wallet ID</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                {walletData.walletId}
              </Typography>
              <IconButton size="small" onClick={handleCopyWalletId} sx={{ color: 'white', opacity: 0.7 }}>
                <CopyIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setAddFundsOpen(true)}
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                fontWeight: 700,
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.3)' },
              }}
            >
              Add Funds
            </Button>
            <Button
              variant="outlined"
              startIcon={<ArrowDownIcon />}
              onClick={() => setWithdrawOpen(true)}
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.5)',
                color: 'white',
                fontWeight: 700,
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255, 255, 255, 0.1)' },
              }}
            >
              Withdraw
            </Button>
          </Stack>
        </Stack>

        {/* Monthly Limit Progress */}
        <Box sx={{ mt: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>Monthly Spending</Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              {formatCurrency(walletData.usedLimit)} / {formatCurrency(walletData.monthlyLimit)}
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={(walletData.usedLimit / walletData.monthlyLimit) * 100}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'rgba(255, 255, 255, 0.2)',
              '& .MuiLinearProgress-bar': {
                bgcolor: '#fbbf24',
                borderRadius: 4,
              },
            }}
          />
        </Box>
      </Box>
    </WalletCard>
  );

  // ============================================
  // RENDER: QUICK STATS
  // ============================================
  const renderQuickStats = () => (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <TrendingUpIcon />
            </Avatar>
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>This Month</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {formatCurrency(walletData.totalSpentThisMonth)}
              </Typography>
            </Box>
          </Stack>
        </StatsCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <TrendingDownIcon />
            </Avatar>
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>Last Month</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {formatCurrency(walletData.totalSpentLastMonth)}
              </Typography>
            </Box>
          </Stack>
        </StatsCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <CoinIcon />
            </Avatar>
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>Credits Used</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {walletData.totalCreditsUsed}
              </Typography>
            </Box>
          </Stack>
        </StatsCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <StatsCard gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <ScheduleIcon />
            </Avatar>
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>Pending Refunds</Typography>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {formatCurrency(walletData.pendingRefunds)}
              </Typography>
            </Box>
          </Stack>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================
  // RENDER: QUICK ACTIONS
  // ============================================
  const renderQuickActions = () => (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={6} md={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)" onClick={() => setAddFundsOpen(true)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <AddIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Add Funds</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" onClick={() => setBuyCreditsOpen(true)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <CoinIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Buy Credits</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)" onClick={() => setWithdrawOpen(true)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <ArrowDownIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Withdraw</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 48, height: 48 }}>
              <OfferIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Offers</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
    </Grid>
  );

  // ============================================
  // RENDER: TRANSACTIONS TAB
  // ============================================
  const renderTransactionsTab = () => (
    <Box>
      {/* Filters */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          placeholder="Search transactions..."
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 250 }}
        />
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {['all', 'credit', 'debit', 'refund', 'pending'].map((filter) => (
            <FilterChip
              key={filter}
              label={filter.charAt(0).toUpperCase() + filter.slice(1)}
              onClick={() => setTransactionFilter(filter)}
              selected={transactionFilter === filter}
            />
          ))}
        </Stack>
        <Button startIcon={<DownloadIcon />} variant="outlined" sx={{ ml: 'auto' }}>
          Export
        </Button>
      </Stack>

      {/* Transactions Table */}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Transaction</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTransactions
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((txn) => (
                <TransactionRow key={txn.id} type={txn.type} onClick={() => handleTransactionClick(txn)}>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar
                        sx={{
                          bgcolor: alpha(
                            txn.type === 'credit' ? '#10b981' :
                            txn.type === 'debit' ? '#ef4444' :
                            txn.type === 'refund' ? '#6b7280' : '#f59e0b',
                            0.1
                          ),
                          color: txn.type === 'credit' ? '#10b981' :
                                 txn.type === 'debit' ? '#ef4444' :
                                 txn.type === 'refund' ? '#6b7280' : '#f59e0b',
                        }}
                      >
                        {getTransactionIcon(txn.category)}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {txn.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {txn.id}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{formatDate(txn.date)}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={txn.category.replace('_', ' ').toUpperCase()}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.65rem',
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={txn.status.toUpperCase()}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.65rem',
                        bgcolor: alpha(getStatusColor(txn.status), 0.1),
                        color: getStatusColor(txn.status),
                      }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 700,
                        color: txn.type === 'credit' || txn.type === 'refund' ? '#10b981' : '#ef4444',
                      }}
                    >
                      {txn.type === 'credit' || txn.type === 'refund' ? '+' : '-'}{formatCurrency(txn.amount)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small">
                      <MoreIcon />
                    </IconButton>
                  </TableCell>
                </TransactionRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredTransactions.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );

  // ============================================
  // RENDER: CREDIT PACKAGES TAB
  // ============================================
  const renderCreditsTab = () => (
    <Box>
      {/* Current Credits Summary */}
      <CreditsCard sx={{ mb: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>Available Hiring Credits</Typography>
            <Typography variant="h3" sx={{ fontWeight: 900 }}>{walletData.hiringCredits}</Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="body2" sx={{ opacity: 0.9 }}>Total Used</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{walletData.totalCreditsUsed}</Typography>
          </Box>
        </Stack>
        <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.2)' }} />
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          💡 1 credit = 1 AI Interview. Buy in bulk to save up to 30%!
        </Typography>
      </CreditsCard>

      {/* Promo Code */}
      <ContentCard sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Have a Promo Code?</Typography>
        <Stack direction="row" spacing={2}>
          <TextField
            placeholder="Enter promo code"
            size="small"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            sx={{ flex: 1 }}
          />
          <Button variant="contained" onClick={handleApplyPromo} disabled={promoApplied}>
            {promoApplied ? 'Applied ✓' : 'Apply'}
          </Button>
        </Stack>
        {promoApplied && (
          <Alert severity="success" sx={{ mt: 2, borderRadius: 2 }}>
            25% extra credits will be applied on eligible packs!
          </Alert>
        )}
      </ContentCard>

      {/* Credit Packages */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Choose a Credit Pack</Typography>
      <Grid container spacing={3}>
        {creditPackages.map((pack) => (
          <Grid item xs={12} sm={6} md={3} key={pack.id}>
            <CreditPackageCard
              selected={selectedPackage?.id === pack.id}
              featured={pack.popular}
              onClick={() => setSelectedPackage(pack)}
            >
              {pack.popular && (
                <Chip
                  label="MOST POPULAR"
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: -12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    bgcolor: '#f59e0b',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '0.65rem',
                  }}
                />
              )}
              {pack.savings > 0 && (
                <Chip
                  label={`SAVE ${pack.savings}%`}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    bgcolor: '#10b981',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '0.6rem',
                  }}
                />
              )}
              <Stack alignItems="center" spacing={2} sx={{ pt: pack.popular ? 2 : 0 }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: pack.popular ? '#f59e0b' : alpha(theme.palette.primary.main, 0.1),
                    color: pack.popular ? 'white' : theme.palette.primary.main,
                  }}
                >
                  <CoinIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box textAlign="center">
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>{pack.name}</Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: theme.palette.primary.main }}>
                    {pack.credits}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">credits</Typography>
                </Box>
                <Box textAlign="center">
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    {formatCurrency(pack.price)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ₹{pack.pricePerCredit.toFixed(2)}/credit
                  </Typography>
                </Box>
                <List dense sx={{ width: '100%' }}>
                  {pack.features.slice(0, 3).map((feature, idx) => (
                    <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 28 }}>
                        <CheckIcon sx={{ fontSize: 16, color: '#10b981' }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={feature}
                        primaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                  ))}
                </List>
                <Button
                  fullWidth
                  variant={selectedPackage?.id === pack.id ? 'contained' : 'outlined'}
                  sx={{ mt: 'auto' }}
                >
                  {selectedPackage?.id === pack.id ? 'Selected' : 'Select'}
                </Button>
              </Stack>
            </CreditPackageCard>
          </Grid>
        ))}
      </Grid>

      {selectedPackage && (
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <GradientButton
            size="large"
            startIcon={<ShoppingCartIcon />}
            onClick={handleBuyCredits}
          >
            Buy {selectedPackage.credits} Credits for {formatCurrency(selectedPackage.price)}
          </GradientButton>
        </Box>
      )}
    </Box>
  );

  // ============================================
  // RENDER: TEAM SPENDING TAB
  // ============================================
  const renderTeamSpendingTab = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Department-wise Spending</Typography>
      <Grid container spacing={3}>
        {teamSpending.map((dept, index) => (
          <Grid item xs={12} md={6} key={index}>
            <ContentCard>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{dept.department}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {dept.transactions} transactions
                  </Typography>
                </Box>
                <Chip
                  label={`${((dept.spent / dept.budget) * 100).toFixed(0)}%`}
                  size="small"
                  sx={{
                    bgcolor: alpha(dept.color, 0.1),
                    color: dept.color,
                    fontWeight: 700,
                  }}
                />
              </Stack>
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">Spent</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {formatCurrency(dept.spent)} / {formatCurrency(dept.budget)}
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={(dept.spent / dept.budget) * 100}
                  sx={{
                    height: 10,
                    borderRadius: 5,
                    bgcolor: alpha(dept.color, 0.1),
                    '& .MuiLinearProgress-bar': {
                      bgcolor: dept.color,
                      borderRadius: 5,
                    },
                  }}
                />
              </Box>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" color="text.secondary">
                  Remaining: {formatCurrency(dept.budget - dept.spent)}
                </Typography>
                <Button size="small" endIcon={<ChevronRightIcon />}>View Details</Button>
              </Stack>
            </ContentCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // ============================================
  // RENDER: OFFERS TAB
  // ============================================
  const renderOffersTab = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Available Offers</Typography>
      <Grid container spacing={3}>
        {offers.map((offer) => (
          <Grid item xs={12} md={4} key={offer.id}>
            <ContentCard sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 100,
                  height: 100,
                  background: 'linear-gradient(135deg, transparent 50%, rgba(139, 92, 246, 0.1) 50%)',
                }}
              />
              <Stack spacing={2}>
                <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), width: 56, height: 56 }}>
                  <OfferIcon sx={{ color: theme.palette.primary.main, fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>{offer.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{offer.description}</Typography>
                </Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip
                    label={offer.code}
                    sx={{
                      fontWeight: 800,
                      fontFamily: 'monospace',
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      color: theme.palette.primary.main,
                    }}
                  />
                  <IconButton
                    size="small"
                    onClick={() => {
                      navigator.clipboard.writeText(offer.code);
                      showSnackbar('Promo code copied!', 'success');
                    }}
                  >
                    <CopyIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Valid till: {new Date(offer.validTill).toLocaleDateString()}
                </Typography>
                <Divider />
                <Typography variant="caption" color="text.secondary">
                  {offer.terms}
                </Typography>
                <Button variant="outlined" fullWidth>
                  Apply & Buy Credits
                </Button>
              </Stack>
            </ContentCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // ============================================
  // RENDER: SETTINGS TAB
  // ============================================
  const renderSettingsTab = () => (
    <Box>
      <Grid container spacing={3}>
        {/* Wallet Settings */}
        <Grid item xs={12} md={6}>
          <ContentCard>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Wallet Settings</Typography>
            <Stack spacing={2}>
              <FormControlLabel
                control={<Switch defaultChecked color="primary" />}
                label="Auto-debit for Subscriptions"
              />
              <FormControlLabel
                control={<Switch defaultChecked color="primary" />}
                label="Low Balance Alerts (Below ₹5,000)"
              />
              <FormControlLabel
                control={<Switch defaultChecked color="primary" />}
                label="Transaction Notifications"
              />
              <FormControlLabel
                control={<Switch color="primary" />}
                label="Weekly Spending Reports"
              />
              <FormControlLabel
                control={<Switch color="primary" />}
                label="Department Budget Alerts"
              />
            </Stack>
          </ContentCard>
        </Grid>

        {/* Linked Bank Accounts */}
        <Grid item xs={12} md={6}>
          <ContentCard>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Linked Bank Accounts</Typography>
              <Button startIcon={<AddIcon />} size="small">Add Account</Button>
            </Stack>
            <Stack spacing={2}>
              {linkedAccounts.map((account) => (
                <Paper
                  key={account.id}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    border: `1px solid ${account.primary ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
                    bgcolor: account.primary ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                        <BankIcon color="primary" />
                      </Avatar>
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {account.name}
                          </Typography>
                          {account.primary && (
                            <Chip label="Primary" size="small" color="primary" sx={{ height: 20, fontSize: '0.65rem' }} />
                          )}
                          {account.verified && (
                            <VerifiedIcon sx={{ fontSize: 16, color: '#10b981' }} />
                          )}
                        </Stack>
                        <Typography variant="caption" color="text.secondary">
                          {account.number}
                        </Typography>
                      </Box>
                    </Stack>
                    <IconButton size="small">
                      <MoreIcon />
                    </IconButton>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </ContentCard>
        </Grid>

        {/* Security Settings */}
        <Grid item xs={12} md={6}>
          <ContentCard>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Security</Typography>
            <Stack spacing={2}>
              <Button variant="outlined" startIcon={<LockIcon />} fullWidth sx={{ justifyContent: 'flex-start' }}>
                Change Transaction PIN
              </Button>
              <Button variant="outlined" startIcon={<SecurityIcon />} fullWidth sx={{ justifyContent: 'flex-start' }}>
                Enable Two-Factor Authentication
              </Button>
              <Button variant="outlined" startIcon={<HistoryIcon />} fullWidth sx={{ justifyContent: 'flex-start' }}>
                View Login Activity
              </Button>
              <Button variant="outlined" startIcon={<TeamsIcon />} fullWidth sx={{ justifyContent: 'flex-start' }}>
                Manage Team Access
              </Button>
            </Stack>
          </ContentCard>
        </Grid>

        {/* Spending Limits */}
        <Grid item xs={12} md={6}>
          <ContentCard>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Spending Limits</Typography>
            <Stack spacing={3}>
              <Box>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography variant="body2">Monthly Limit</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(500000)}</Typography>
                </Stack>
                <Slider
                  defaultValue={500000}
                  min={100000}
                  max={1000000}
                  step={50000}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => formatCurrency(value)}
                />
              </Box>
              <Box>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography variant="body2">Single Transaction Limit</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(50000)}</Typography>
                </Stack>
                <Slider
                  defaultValue={50000}
                  min={10000}
                  max={200000}
                  step={10000}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(value) => formatCurrency(value)}
                />
              </Box>
              <Button variant="contained" fullWidth>Save Limits</Button>
            </Stack>
          </ContentCard>
        </Grid>
      </Grid>
    </Box>
  );

  // ============================================
  // RENDER: ADD FUNDS DIALOG
  // ============================================
  const renderAddFundsDialog = () => (
    <Dialog
      open={addFundsOpen}
      onClose={() => { setAddFundsOpen(false); setAddFundsStep(0); }}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Add Funds to Wallet</Typography>
          <IconButton onClick={() => { setAddFundsOpen(false); setAddFundsStep(0); }}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stepper activeStep={addFundsStep} orientation="vertical">
          {/* Step 1: Amount */}
          <Step>
            <StepLabel>Enter Amount</StepLabel>
            <StepContent>
              <Stack spacing={3} sx={{ mt: 2 }}>
                <TextField
                  label="Amount"
                  type="number"
                  value={addFundsAmount}
                  onChange={(e) => setAddFundsAmount(e.target.value)}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  fullWidth
                />
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {[10000, 25000, 50000, 100000, 200000].map((amount) => (
                    <Chip
                      key={amount}
                      label={formatCurrency(amount)}
                      onClick={() => setAddFundsAmount(amount.toString())}
                      variant={addFundsAmount === amount.toString() ? 'filled' : 'outlined'}
                      color={addFundsAmount === amount.toString() ? 'primary' : 'default'}
                      sx={{ mb: 1 }}
                    />
                  ))}
                </Stack>
                <Button
                  variant="contained"
                  onClick={() => setAddFundsStep(1)}
                  disabled={!addFundsAmount || parseFloat(addFundsAmount) < 1000}
                >
                  Continue
                </Button>
              </Stack>
            </StepContent>
          </Step>

          {/* Step 2: Payment Method */}
          <Step>
            <StepLabel>Select Payment Method</StepLabel>
            <StepContent>
              <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <Stack spacing={2} sx={{ mt: 2 }}>
                  {[
                    { value: 'neft', label: 'NEFT/RTGS', icon: <BankIcon />, desc: 'Bank Transfer' },
                    { value: 'upi', label: 'UPI', icon: <UPIIcon />, desc: 'Google Pay, PhonePe, etc.' },
                    { value: 'card', label: 'Credit/Debit Card', icon: <CardIcon />, desc: 'Visa, Mastercard, RuPay' },
                    { value: 'netbanking', label: 'Net Banking', icon: <BankIcon />, desc: 'All major banks' },
                  ].map((method) => (
                    <Paper
                      key={method.value}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        cursor: 'pointer',
                        border: `2px solid ${paymentMethod === method.value ? theme.palette.primary.main : 'transparent'}`,
                        bgcolor: paymentMethod === method.value ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
                      }}
                      onClick={() => setPaymentMethod(method.value)}
                    >
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Radio value={method.value} />
                        <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                          {method.icon}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{method.label}</Typography>
                          <Typography variant="caption" color="text.secondary">{method.desc}</Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </RadioGroup>
              <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                <Button onClick={() => setAddFundsStep(0)}>Back</Button>
                <Button
                  variant="contained"
                  onClick={() => setAddFundsStep(2)}
                  disabled={!paymentMethod}
                >
                  Continue
                </Button>
              </Stack>
            </StepContent>
          </Step>

          {/* Step 3: Confirm */}
          <Step>
            <StepLabel>Confirm & Pay</StepLabel>
            <StepContent>
              <Stack spacing={2} sx={{ mt: 2 }}>
                <Paper sx={{ p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                  <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2">Amount</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(parseFloat(addFundsAmount) || 0)}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2">Payment Method</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{paymentMethod?.toUpperCase()}</Typography>
                    </Stack>
                    <Divider />
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total</Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>
                        {formatCurrency(parseFloat(addFundsAmount) || 0)}
                      </Typography>
                    </Stack>
                  </Stack>
                </Paper>
                <Alert severity="info" sx={{ borderRadius: 2 }}>
                  <Typography variant="caption">
                    🔒 Your transaction is secured with 256-bit SSL encryption
                  </Typography>
                </Alert>
                <Stack direction="row" spacing={2}>
                  <Button onClick={() => setAddFundsStep(1)}>Back</Button>
                  <GradientButton onClick={handleAddFunds} disabled={loading} fullWidth>
                    {loading ? <CircularProgress size={24} color="inherit" /> : `Pay ${formatCurrency(parseFloat(addFundsAmount) || 0)}`}
                  </GradientButton>
                </Stack>
              </Stack>
            </StepContent>
          </Step>
        </Stepper>
      </DialogContent>
    </Dialog>
  );

  // ============================================
  // RENDER: WITHDRAW DIALOG
  // ============================================
  const renderWithdrawDialog = () => (
    <Dialog
      open={withdrawOpen}
      onClose={() => setWithdrawOpen(false)}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Withdraw Funds</Typography>
          <IconButton onClick={() => setWithdrawOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            Available Balance: <strong>{formatCurrency(walletData.balance)}</strong>
          </Alert>

          <TextField
            label="Withdrawal Amount"
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start">₹</InputAdornment>,
            }}
            fullWidth
          />

          <Stack direction="row" spacing={1} flexWrap="wrap">
            {[10000, 25000, 50000, 100000].map((amount) => (
              <Chip
                key={amount}
                label={formatCurrency(amount)}
                onClick={() => setWithdrawAmount(amount.toString())}
                variant={withdrawAmount === amount.toString() ? 'filled' : 'outlined'}
                color={withdrawAmount === amount.toString() ? 'primary' : 'default'}
                sx={{ mb: 1 }}
              />
            ))}
            <Chip
              label="Full Balance"
              onClick={() => setWithdrawAmount(walletData.balance.toString())}
              variant="outlined"
              sx={{ mb: 1 }}
            />
          </Stack>

          <FormControl fullWidth>
            <InputLabel>Select Bank Account</InputLabel>
            <Select
              value={selectedBank?.id || ''}
              label="Select Bank Account"
              onChange={(e) => setSelectedBank(linkedAccounts.find(a => a.id === e.target.value))}
            >
              {linkedAccounts.map((account) => (
                <MenuItem key={account.id} value={account.id}>
                  {account.name} - {account.number}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Alert severity="warning" sx={{ borderRadius: 2 }}>
            <Typography variant="caption">
              ⏱️ Withdrawal requests are processed within 24-48 business hours.
              Minimum withdrawal: ₹1,000
            </Typography>
          </Alert>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={() => setWithdrawOpen(false)}>Cancel</Button>
        <GradientButton
          onClick={handleWithdraw}
          disabled={loading || !withdrawAmount || parseFloat(withdrawAmount) < 1000 || parseFloat(withdrawAmount) > walletData.balance}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Withdraw'}
        </GradientButton>
      </DialogActions>
    </Dialog>
  );

  // ============================================
  // RENDER: TRANSACTION DETAIL DIALOG
  // ============================================
  const renderTransactionDetailDialog = () => (
    <Dialog
      open={transactionDetailOpen}
      onClose={() => setTransactionDetailOpen(false)}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      {selectedTransaction && (
        <>
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Transaction Details</Typography>
              <IconButton onClick={() => setTransactionDetailOpen(false)}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Box textAlign="center">
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: alpha(
                      selectedTransaction.type === 'credit' || selectedTransaction.type === 'refund' ? '#10b981' : '#ef4444',
                      0.1
                    ),
                  }}
                >
                  {getTransactionIcon(selectedTransaction.category)}
                </Avatar>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    color: selectedTransaction.type === 'credit' || selectedTransaction.type === 'refund' ? '#10b981' : '#ef4444',
                  }}
                >
                  {selectedTransaction.type === 'credit' || selectedTransaction.type === 'refund' ? '+' : '-'}
                  {formatCurrency(selectedTransaction.amount)}
                </Typography>
                <Chip
                  label={selectedTransaction.status.toUpperCase()}
                  sx={{
                    mt: 1,
                    fontWeight: 700,
                    bgcolor: alpha(getStatusColor(selectedTransaction.status), 0.1),
                    color: getStatusColor(selectedTransaction.status),
                  }}
                />
              </Box>

              <Divider />

              <Stack spacing={2}>
                {[
                  { label: 'Description', value: selectedTransaction.description },
                  { label: 'Transaction ID', value: selectedTransaction.id },
                  { label: 'Reference', value: selectedTransaction.reference },
                  { label: 'Date & Time', value: formatDate(selectedTransaction.date) },
                  { label: 'Payment Method', value: selectedTransaction.paymentMethod },
                  { label: 'Category', value: selectedTransaction.category.replace('_', ' ').toUpperCase() },
                  selectedTransaction.department && { label: 'Department', value: selectedTransaction.department },
                  { label: 'Balance After', value: formatCurrency(selectedTransaction.balance) },
                ].filter(Boolean).map((item, idx) => (
                  <Stack key={idx} direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.value}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button startIcon={<DownloadIcon />} variant="outlined">Download Receipt</Button>
            <Button startIcon={<SupportIcon />} variant="outlined">Report Issue</Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <PageContainer>
      {loading && <LinearProgress sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }} />}

      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
          <Link underline="hover" color="inherit" href="/employer-dashboard" sx={{ display: 'flex', alignItems: 'center' }}>
            <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />Dashboard
          </Link>
          <Link underline="hover" color="inherit" href="/employer-dashboard/billing">
            Billing & Plans
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 600 }}>Wallet</Typography>
        </Breadcrumbs>

        {/* Page Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>Business Wallet</Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your hiring budget, credits, and transactions
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button startIcon={<RefreshIcon />} variant="outlined">Refresh</Button>
            <Button startIcon={<DownloadIcon />} variant="outlined">Export Statement</Button>
          </Stack>
        </Stack>

        {/* Main Wallet Card */}
        {renderWalletCard()}

        {/* Quick Stats */}
        <Box sx={{ mt: 3 }}>
          {renderQuickStats()}
        </Box>

        {/* Quick Actions */}
        {renderQuickActions()}

        {/* Tabbed Content */}
        <ContentCard>
          <StyledTabs
            value={activeTab}
            onChange={handleTabChange}
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons="auto"
          >
            <StyledTab icon={<HistoryIcon />} label="Transactions" iconPosition="start" />
            <StyledTab icon={<CoinIcon />} label="Buy Credits" iconPosition="start" />
            <StyledTab icon={<TeamsIcon />} label="Team Spending" iconPosition="start" />
            <StyledTab icon={<OfferIcon />} label="Offers" iconPosition="start" />
            <StyledTab icon={<SettingsIcon />} label="Settings" iconPosition="start" />
          </StyledTabs>

          <Box sx={{ mt: 3 }}>
            {activeTab === 0 && renderTransactionsTab()}
            {activeTab === 1 && renderCreditsTab()}
            {activeTab === 2 && renderTeamSpendingTab()}
            {activeTab === 3 && renderOffersTab()}
            {activeTab === 4 && renderSettingsTab()}
          </Box>
        </ContentCard>
      </Container>

      {/* Dialogs */}
      {renderAddFundsDialog()}
      {renderWithdrawDialog()}
      {renderTransactionDetailDialog()}

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: 2, fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Speed Dial */}
      {!isMobile && (
        <SpeedDial
          ariaLabel="Wallet Actions"
          sx={{ position: 'fixed', bottom: 32, right: 32 }}
          icon={<SpeedDialIcon />}
        >
          <SpeedDialAction icon={<AddIcon />} tooltipTitle="Add Funds" onClick={() => setAddFundsOpen(true)} />
          <SpeedDialAction icon={<CoinIcon />} tooltipTitle="Buy Credits" onClick={() => setBuyCreditsOpen(true)} />
          <SpeedDialAction icon={<ArrowDownIcon />} tooltipTitle="Withdraw" onClick={() => setWithdrawOpen(true)} />
          <SpeedDialAction icon={<RefreshIcon />} tooltipTitle="Refresh" onClick={() => showSnackbar('Data refreshed!', 'info')} />
        </SpeedDial>
      )}
    </PageContainer>
  );
};

export default EmployerWallet;