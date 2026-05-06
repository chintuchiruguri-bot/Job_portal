// ================================================================
// JOBSEEKER WALLET - COMPLETE COMPONENT
// Professional digital wallet management system
// Features: Balance, Transactions, Add Money, Withdraw, Rewards, Offers
// Matching JobSeeker Dashboard Design System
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
  ButtonGroup, OutlinedInput, InputLabel as MuiInputLabel,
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
  Info as InfoOutlinedIcon,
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
  School as SchoolIcon,
  LocalLibrary as LibraryIcon,
  MenuBook as BookIcon,
  VideoCall as VideoIcon,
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
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 5px rgba(16, 185, 129, 0.5); }
  50% { box-shadow: 0 0 25px rgba(16, 185, 129, 0.8); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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

const WalletCard = styled(Paper)(({ theme }) => ({
  borderRadius: 24,
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  boxShadow: '0 20px 60px rgba(16, 185, 129, 0.4)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(30%, -30%)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(-30%, 30%)',
  },
}));

const QuickActionCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(2),
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  '&:hover': {
    transform: 'translateY(-5px) scale(1.02)',
    boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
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

const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  padding: theme.spacing(2.5),
  background: gradient || theme.palette.background.paper,
  position: 'relative',
  overflow: 'hidden',
  animation: `${scaleIn} 0.5s ease-out`,
  transition: 'all 0.3s ease',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
  },
}));

const TransactionItem = styled(ListItem)(({ theme, type }) => {
  const colors = {
    credit: '#10b981',
    debit: '#ef4444',
    pending: '#f59e0b',
    refund: '#6b7280',
    reward: '#8b5cf6',
    cashback: '#06b6d4',
  };

  return {
    borderRadius: 12,
    marginBottom: theme.spacing(1),
    padding: theme.spacing(2),
    backgroundColor: alpha(theme.palette.background.paper, 0.8),
    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
    borderLeft: `4px solid ${colors[type] || '#6b7280'}`,
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.05),
      transform: 'translateX(5px)',
    },
  };
});

const StatusChip = styled(Chip)(({ status }) => {
  const colors = {
    completed: { bg: '#10b981', color: '#ffffff' },
    success: { bg: '#10b981', color: '#ffffff' },
    pending: { bg: '#f59e0b', color: '#ffffff' },
    processing: { bg: '#3b82f6', color: '#ffffff' },
    failed: { bg: '#ef4444', color: '#ffffff' },
    cancelled: { bg: '#6b7280', color: '#ffffff' },
    refunded: { bg: '#64748b', color: '#ffffff' },
  };
  const colorSet = colors[status] || colors.pending;

  return {
    backgroundColor: colorSet.bg,
    color: colorSet.color,
    fontWeight: 700,
    fontSize: '0.7rem',
    height: 24,
    borderRadius: 6,
  };
});

const GradientButton = styled(Button)(({ theme, variant: buttonVariant, color: buttonColor }) => {
  const gradients = {
    primary: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    secondary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  };

  return {
    background: gradients[buttonColor] || gradients.primary,
    color: '#ffffff',
    fontWeight: 700,
    borderRadius: 12,
    padding: '12px 28px',
    textTransform: 'none',
    boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(16, 185, 129, 0.5)',
    },
    '&:disabled': {
      background: '#9ca3af',
      color: '#ffffff',
    },
  };
});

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

const RewardCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  padding: theme.spacing(2),
  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.02)',
    boxShadow: '0 10px 30px rgba(251, 191, 36, 0.4)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 100,
    height: 100,
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '50%',
  },
}));

const OfferBanner = styled(Paper)(({ theme }) => ({
  borderRadius: 16,
  padding: theme.spacing(2, 3),
  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: theme.spacing(2),
  animation: `${pulse} 2s infinite`,
}));

const PaymentMethodCard = styled(Card)(({ theme, selected }) => ({
  borderRadius: 12,
  padding: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  border: selected 
    ? `2px solid ${theme.palette.primary.main}`
    : `1px solid ${alpha(theme.palette.divider, 0.2)}`,
  backgroundColor: selected 
    ? alpha(theme.palette.primary.main, 0.05)
    : theme.palette.background.paper,
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-2px)',
  },
}));

const AmountButton = styled(Button)(({ theme, selected }) => ({
  borderRadius: 12,
  padding: theme.spacing(1.5, 3),
  fontWeight: 700,
  fontSize: '1rem',
  border: selected 
    ? `2px solid ${theme.palette.primary.main}`
    : `1px solid ${alpha(theme.palette.divider, 0.3)}`,
  backgroundColor: selected 
    ? alpha(theme.palette.primary.main, 0.1)
    : 'transparent',
  color: selected ? theme.palette.primary.main : theme.palette.text.primary,
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
  },
}));

// ============================================
// MOCK DATA
// ============================================
const mockWalletData = {
  balance: 4599.50,
  currency: '₹',
  lastUpdated: new Date().toISOString(),
  walletId: 'WAL-JS-2024-001',
  isKycVerified: true,
  monthlyLimit: 100000,
  usedLimit: 15678.82,
  rewardPoints: 2450,
  cashbackEarned: 856.50,
  totalCredits: 25678.82,
  totalDebits: 21079.32,
};

const mockTransactions = [
  {
    id: 'TXN-001',
    date: '2024-12-09T10:30:00',
    type: 'credit',
    category: 'add_money',
    description: 'Added to Wallet',
    amount: 2000.00,
    status: 'completed',
    paymentMethod: 'UPI',
    reference: 'UPI123456789',
    balance: 4599.50,
  },
  {
    id: 'TXN-002',
    date: '2024-12-08T15:45:00',
    type: 'debit',
    category: 'subscription',
    description: 'Premium Plan Subscription',
    amount: 999.00,
    status: 'completed',
    paymentMethod: 'Wallet',
    reference: 'SUB-2024-001',
    balance: 2599.50,
  },
  {
    id: 'TXN-003',
    date: '2024-12-08T12:20:00',
    type: 'cashback',
    category: 'cashback',
    description: 'Cashback on Subscription',
    amount: 99.00,
    status: 'completed',
    paymentMethod: 'System',
    reference: 'CB-2024-001',
    balance: 3598.50,
  },
  {
    id: 'TXN-004',
    date: '2024-12-07T09:15:00',
    type: 'credit',
    category: 'add_money',
    description: 'Added to Wallet',
    amount: 1500.00,
    status: 'completed',
    paymentMethod: 'Credit Card',
    reference: 'CC-4242-001',
    balance: 3499.50,
  },
  {
    id: 'TXN-005',
    date: '2024-12-06T18:30:00',
    type: 'debit',
    category: 'purchase',
    description: 'Resume Review Service',
    amount: 299.00,
    status: 'completed',
    paymentMethod: 'Wallet',
    reference: 'PUR-2024-001',
    balance: 1999.50,
  },
  {
    id: 'TXN-006',
    date: '2024-12-05T14:00:00',
    type: 'reward',
    category: 'reward',
    description: 'Referral Bonus',
    amount: 200.00,
    status: 'completed',
    paymentMethod: 'System',
    reference: 'REF-2024-001',
    balance: 2298.50,
  },
  {
    id: 'TXN-007',
    date: '2024-12-04T11:45:00',
    type: 'debit',
    category: 'purchase',
    description: 'Interview Coaching Session',
    amount: 499.00,
    status: 'completed',
    paymentMethod: 'Wallet',
    reference: 'PUR-2024-002',
    balance: 2098.50,
  },
  {
    id: 'TXN-008',
    date: '2024-12-03T16:20:00',
    type: 'pending',
    category: 'withdrawal',
    description: 'Withdrawal to Bank',
    amount: 1000.00,
    status: 'pending',
    paymentMethod: 'Bank Transfer',
    reference: 'WD-2024-001',
    balance: 2597.50,
  },
  {
    id: 'TXN-009',
    date: '2024-12-02T10:00:00',
    type: 'refund',
    category: 'refund',
    description: 'Refund for Cancelled Service',
    amount: 199.00,
    status: 'completed',
    paymentMethod: 'System',
    reference: 'REF-2024-002',
    balance: 3597.50,
  },
  {
    id: 'TXN-010',
    date: '2024-12-01T08:30:00',
    type: 'credit',
    category: 'add_money',
    description: 'Added to Wallet',
    amount: 3000.00,
    status: 'completed',
    paymentMethod: 'Net Banking',
    reference: 'NB-HDFC-001',
    balance: 3398.50,
  },
];

const mockRewards = [
  {
    id: 'RWD-001',
    title: 'Welcome Bonus',
    description: 'Get ₹100 on your first wallet top-up',
    points: 100,
    type: 'bonus',
    expiresIn: '30 days',
    isRedeemed: false,
  },
  {
    id: 'RWD-002',
    title: 'Referral Reward',
    description: 'Earn ₹200 for each friend you refer',
    points: 200,
    type: 'referral',
    expiresIn: 'No expiry',
    isRedeemed: false,
  },
  {
    id: 'RWD-003',
    title: 'Premium Cashback',
    description: '10% cashback on Premium subscription',
    points: 99,
    type: 'cashback',
    expiresIn: '7 days',
    isRedeemed: true,
  },
  {
    id: 'RWD-004',
    title: 'Achievement Unlocked',
    description: 'Complete 5 mock interviews',
    points: 150,
    type: 'achievement',
    expiresIn: '15 days',
    isRedeemed: false,
  },
];

const mockOffers = [
  {
    id: 'OFF-001',
    title: '20% Extra on Add Money',
    description: 'Add ₹500 or more and get 20% extra',
    code: 'WALLET20',
    validTill: '2024-12-31',
    minAmount: 500,
    maxCashback: 200,
  },
  {
    id: 'OFF-002',
    title: 'Flat ₹50 Cashback',
    description: 'On first subscription payment via wallet',
    code: 'FIRSTSUB50',
    validTill: '2024-12-20',
    minAmount: 299,
    maxCashback: 50,
  },
];

const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: <UPIIcon />, description: 'Google Pay, PhonePe, Paytm' },
  { id: 'card', name: 'Credit/Debit Card', icon: <CardIcon />, description: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', name: 'Net Banking', icon: <BankIcon />, description: 'All major banks' },
  { id: 'wallet', name: 'Other Wallets', icon: <WalletIcon />, description: 'Paytm, Amazon Pay' },
];

// ============================================
// MAIN COMPONENT
// ============================================
const Wallet = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  // State Management
  const [walletData, setWalletData] = useState(mockWalletData);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [rewards, setRewards] = useState(mockRewards);
  const [offers, setOffers] = useState(mockOffers);
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showBalance, setShowBalance] = useState(true);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Dialog States
  const [addMoneyOpen, setAddMoneyOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [transactionDetailOpen, setTransactionDetailOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [redeemRewardOpen, setRedeemRewardOpen] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);

  // Add Money State
  const [addMoneyAmount, setAddMoneyAmount] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('upi');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [addMoneyStep, setAddMoneyStep] = useState(0);

  // Withdraw State
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankAccount, setBankAccount] = useState('');

  // Calculate Statistics
  const stats = useMemo(() => {
    const thisMonth = transactions.filter(t => {
      const txnDate = new Date(t.date);
      const now = new Date();
      return txnDate.getMonth() === now.getMonth() && txnDate.getFullYear() === now.getFullYear();
    });

    const credits = thisMonth.filter(t => ['credit', 'reward', 'cashback', 'refund'].includes(t.type));
    const debits = thisMonth.filter(t => t.type === 'debit');

    return {
      monthlyCredits: credits.reduce((sum, t) => sum + t.amount, 0),
      monthlyDebits: debits.reduce((sum, t) => sum + t.amount, 0),
      totalTransactions: thisMonth.length,
      pendingCount: transactions.filter(t => t.status === 'pending').length,
    };
  }, [transactions]);

  // Filter Transactions
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(query) ||
        t.reference.toLowerCase().includes(query) ||
        t.id.toLowerCase().includes(query)
      );
    }

    if (selectedType !== 'all') {
      result = result.filter(t => t.type === selectedType);
    }

    if (dateRange.start && dateRange.end) {
      result = result.filter(t => {
        const txnDate = new Date(t.date);
        return txnDate >= new Date(dateRange.start) && txnDate <= new Date(dateRange.end);
      });
    }

    return result;
  }, [transactions, searchQuery, selectedType, dateRange]);

  const paginatedTransactions = useMemo(() => {
    return filteredTransactions.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredTransactions, page, rowsPerPage]);

  // Handlers
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleAddMoney = () => {
    if (!addMoneyAmount || parseFloat(addMoneyAmount) <= 0) {
      showSnackbar('Please enter a valid amount', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const amount = parseFloat(addMoneyAmount);
      const bonus = promoApplied ? Math.min(amount * 0.2, 200) : 0;
      
      setWalletData(prev => ({
        ...prev,
        balance: prev.balance + amount + bonus,
      }));

      const newTransaction = {
        id: `TXN-${Date.now()}`,
        date: new Date().toISOString(),
        type: 'credit',
        category: 'add_money',
        description: `Added to Wallet${bonus > 0 ? ` (+₹${bonus} bonus)` : ''}`,
        amount: amount + bonus,
        status: 'completed',
        paymentMethod: paymentMethods.find(p => p.id === selectedPaymentMethod)?.name,
        reference: `${selectedPaymentMethod.toUpperCase()}-${Date.now()}`,
        balance: walletData.balance + amount + bonus,
      };

      setTransactions(prev => [newTransaction, ...prev]);
      setLoading(false);
      setAddMoneyOpen(false);
      setAddMoneyAmount('');
      setPromoCode('');
      setPromoApplied(false);
      setAddMoneyStep(0);
      showSnackbar(`₹${(amount + bonus).toFixed(2)} added to wallet successfully!`, 'success');
    }, 2000);
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      showSnackbar('Please enter a valid amount', 'error');
      return;
    }

    if (parseFloat(withdrawAmount) > walletData.balance) {
      showSnackbar('Insufficient balance', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const amount = parseFloat(withdrawAmount);
      
      setWalletData(prev => ({
        ...prev,
        balance: prev.balance - amount,
      }));

      const newTransaction = {
        id: `TXN-${Date.now()}`,
        date: new Date().toISOString(),
        type: 'pending',
        category: 'withdrawal',
        description: 'Withdrawal to Bank',
        amount: amount,
        status: 'pending',
        paymentMethod: 'Bank Transfer',
        reference: `WD-${Date.now()}`,
        balance: walletData.balance - amount,
      };

      setTransactions(prev => [newTransaction, ...prev]);
      setLoading(false);
      setWithdrawOpen(false);
      setWithdrawAmount('');
      setBankAccount('');
      showSnackbar('Withdrawal initiated! Amount will be credited within 24 hours.', 'success');
    }, 2000);
  };

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'WALLET20') {
      setPromoApplied(true);
      showSnackbar('Promo code applied! You\'ll get 20% extra (max ₹200)', 'success');
    } else {
      showSnackbar('Invalid promo code', 'error');
    }
  };

  const handleRedeemReward = (reward) => {
    setSelectedReward(reward);
    setRedeemRewardOpen(true);
  };

  const confirmRedeemReward = () => {
    if (selectedReward) {
      setWalletData(prev => ({
        ...prev,
        balance: prev.balance + selectedReward.points,
        rewardPoints: prev.rewardPoints - selectedReward.points,
      }));

      setRewards(prev =>
        prev.map(r =>
          r.id === selectedReward.id ? { ...r, isRedeemed: true } : r
        )
      );

      const newTransaction = {
        id: `TXN-${Date.now()}`,
        date: new Date().toISOString(),
        type: 'reward',
        category: 'reward',
        description: `Redeemed: ${selectedReward.title}`,
        amount: selectedReward.points,
        status: 'completed',
        paymentMethod: 'System',
        reference: `RDM-${selectedReward.id}`,
        balance: walletData.balance + selectedReward.points,
      };

      setTransactions(prev => [newTransaction, ...prev]);
      setRedeemRewardOpen(false);
      setSelectedReward(null);
      showSnackbar(`₹${selectedReward.points} added to your wallet!`, 'success');
    }
  };

  const handleViewTransaction = (transaction) => {
    setSelectedTransaction(transaction);
    setTransactionDetailOpen(true);
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    showSnackbar('Copied to clipboard!', 'success');
  };

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const getTransactionIcon = (type, category) => {
    switch (type) {
      case 'credit':
        return <ArrowDownIcon sx={{ color: '#10b981' }} />;
      case 'debit':
        return <ArrowUpIcon sx={{ color: '#ef4444' }} />;
      case 'cashback':
        return <CoinIcon sx={{ color: '#06b6d4' }} />;
      case 'reward':
        return <RewardIcon sx={{ color: '#8b5cf6' }} />;
      case 'refund':
        return <ReplayIcon sx={{ color: '#6b7280' }} />;
      case 'pending':
        return <ScheduleIcon sx={{ color: '#f59e0b' }} />;
      default:
        return <SwapIcon sx={{ color: '#6b7280' }} />;
    }
  };

  const formatCurrency = (amount, currency = '₹') => {
    return `${currency}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit', minute: '2-digit',
    });
  };

  // Render Wallet Card
  const renderWalletCard = () => (
    <WalletCard>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'flex-start' }} spacing={3}>
        {/* Balance Section */}
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>Available Balance</Typography>
            <IconButton size="small" onClick={() => setShowBalance(!showBalance)} sx={{ color: 'white' }}>
              {showBalance ? <HideIcon fontSize="small" /> : <ViewIcon fontSize="small" />}
            </IconButton>
            {walletData.isKycVerified && (
              <Chip
                icon={<VerifiedIcon sx={{ fontSize: 16 }} />}
                label="KYC Verified"
                size="small"
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600 }}
              />
            )}
          </Stack>
          <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
            {showBalance ? formatCurrency(walletData.balance) : '₹ ••••••'}
          </Typography>
          <Stack direction="row" spacing={3}>
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>Reward Points</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                <StarIcon sx={{ fontSize: 18, mr: 0.5, verticalAlign: 'middle' }} />
                {walletData.rewardPoints}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>Cashback Earned</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {formatCurrency(walletData.cashbackEarned)}
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Quick Actions */}
        <Stack direction={{ xs: 'row', md: 'column' }} spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddMoneyOpen(true)}
            sx={{
              bgcolor: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontWeight: 700,
              px: 3,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
            }}
          >
            Add Money
          </Button>
          <Button
            variant="contained"
            startIcon={<SendIcon />}
            onClick={() => setWithdrawOpen(true)}
            sx={{
              bgcolor: 'rgba(255,255,255,0.15)',
              color: 'white',
              fontWeight: 700,
              px: 3,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' },
            }}
          >
            Withdraw
          </Button>
        </Stack>
      </Stack>

      {/* Wallet ID & Limit */}
      <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid rgba(255,255,255,0.2)', position: 'relative', zIndex: 1 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'center' }} spacing={2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" sx={{ opacity: 0.8 }}>Wallet ID:</Typography>
            <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>{walletData.walletId}</Typography>
            <IconButton size="small" onClick={() => handleCopyToClipboard(walletData.walletId)} sx={{ color: 'white' }}>
              <CopyIcon fontSize="small" />
            </IconButton>
          </Stack>
          <Box sx={{ minWidth: 200 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>Monthly Limit Used</Typography>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                {formatCurrency(walletData.usedLimit)} / {formatCurrency(walletData.monthlyLimit)}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(walletData.usedLimit / walletData.monthlyLimit) * 100}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.2)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: 'white',
                  borderRadius: 3,
                },
              }}
            />
          </Box>
        </Stack>
      </Box>
    </WalletCard>
  );

  // Render Stats Cards
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={6} md={3}>
        <StatsCard>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>This Month Credits</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#10b981' }}>
                +{formatCurrency(stats.monthlyCredits)}
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: alpha('#10b981', 0.1), width: 44, height: 44 }}>
              <TrendingUpIcon sx={{ color: '#10b981' }} />
            </Avatar>
          </Stack>
        </StatsCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <StatsCard>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>This Month Debits</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#ef4444' }}>
                -{formatCurrency(stats.monthlyDebits)}
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: alpha('#ef4444', 0.1), width: 44, height: 44 }}>
              <TrendingDownIcon sx={{ color: '#ef4444' }} />
            </Avatar>
          </Stack>
        </StatsCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <StatsCard>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>Transactions</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>{stats.totalTransactions}</Typography>
              <Typography variant="caption" color="text.secondary">This month</Typography>
            </Box>
            <Avatar sx={{ bgcolor: alpha('#3b82f6', 0.1), width: 44, height: 44 }}>
              <SwapIcon sx={{ color: '#3b82f6' }} />
            </Avatar>
          </Stack>
        </StatsCard>
      </Grid>
      <Grid item xs={6} md={3}>
        <StatsCard>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>Pending</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#f59e0b' }}>{stats.pendingCount}</Typography>
              <Typography variant="caption" color="text.secondary">Transactions</Typography>
            </Box>
            <Avatar sx={{ bgcolor: alpha('#f59e0b', 0.1), width: 44, height: 44 }}>
              <ScheduleIcon sx={{ color: '#f59e0b' }} />
            </Avatar>
          </Stack>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // Render Offers Banner
  const renderOffersBanner = () => (
    <OfferBanner>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
          <OfferIcon />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{offers[0].title}</Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>{offers[0].description}</Typography>
        </Box>
      </Stack>
      <Button
        variant="contained"
        size="small"
        sx={{
          bgcolor: 'rgba(255,255,255,0.2)',
          color: 'white',
          fontWeight: 700,
          '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
        }}
        onClick={() => {
          setPromoCode(offers[0].code);
          setAddMoneyOpen(true);
        }}
      >
        Claim Now
      </Button>
    </OfferBanner>
  );

  // Render Quick Actions
  const renderQuickActions = () => (
    <Grid container spacing={2} sx={{ mb: 4 }}>
      <Grid item xs={6} sm={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)" onClick={() => setAddMoneyOpen(true)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <AddIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Add Money</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
      <Grid item xs={6} sm={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" onClick={() => setWithdrawOpen(true)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <SendIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Withdraw</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
      <Grid item xs={6} sm={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)" onClick={() => setActiveTab(2)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <GiftIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Rewards</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
      <Grid item xs={6} sm={3}>
        <QuickActionCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" onClick={() => setActiveTab(3)}>
          <Stack alignItems="center" spacing={1}>
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
              <OfferIcon />
            </Avatar>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Offers</Typography>
          </Stack>
        </QuickActionCard>
      </Grid>
    </Grid>
  );

  // Render Transactions Tab
  const renderTransactionsTab = () => (
    <Box>
      {/* Filters */}
      <ContentCard sx={{ mb: 3 }}>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} justifyContent="space-between">
            <SearchTextField
              placeholder="Search transactions..."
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
              sx={{ width: { xs: '100%', md: 300 } }}
            />
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" startIcon={<DownloadIcon />} sx={{ borderRadius: 2 }}>Export</Button>
              <IconButton onClick={() => showSnackbar('Data refreshed!', 'info')}><RefreshIcon /></IconButton>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {['all', 'credit', 'debit', 'cashback', 'reward', 'pending'].map((type) => (
              <FilterChip
                key={type}
                label={type.charAt(0).toUpperCase() + type.slice(1)}
                selected={selectedType === type}
                onClick={() => setSelectedType(type)}
                size="small"
              />
            ))}
          </Stack>
        </Stack>
      </ContentCard>

      {/* Transaction List */}
      <ContentCard sx={{ p: 0 }}>
        <List sx={{ p: 0 }}>
          {paginatedTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              type={transaction.type}
              onClick={() => handleViewTransaction(transaction)}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: alpha(theme.palette.background.default, 0.8) }}>
                  {getTransactionIcon(transaction.type, transaction.category)}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{transaction.description}</Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: ['credit', 'cashback', 'reward', 'refund'].includes(transaction.type)
                          ? '#10b981'
                          : transaction.type === 'pending' ? '#f59e0b' : '#ef4444',
                      }}
                    >
                      {['credit', 'cashback', 'reward', 'refund'].includes(transaction.type) ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </Typography>
                  </Stack>
                }
                secondary={
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 0.5 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="caption" color="text.secondary">
                        {formatDate(transaction.date)} • {formatTime(transaction.date)}
                      </Typography>
                      <StatusChip status={transaction.status} label={transaction.status} size="small" />
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      Balance: {formatCurrency(transaction.balance)}
                    </Typography>
                  </Stack>
                }
              />
            </TransactionItem>
          ))}

          {filteredTransactions.length === 0 && (
            <Box sx={{ py: 8, textAlign: 'center' }}>
              <HistoryIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">No transactions found</Typography>
              <Typography variant="body2" color="text.disabled">Try adjusting your search or filters</Typography>
            </Box>
          )}
        </List>

        {filteredTransactions.length > 0 && (
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredTransactions.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ borderTop: 1, borderColor: 'divider' }}
          />
        )}
      </ContentCard>
    </Box>
  );

  // Render Rewards Tab
  const renderRewardsTab = () => (
    <Box>
      {/* Rewards Summary */}
      <ContentCard sx={{ mb: 3, background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)', color: 'white' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ md: 'center' }} spacing={2}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
              <StarIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <Box>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>Available Reward Points</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900 }}>{walletData.rewardPoints}</Typography>
            </Box>
          </Stack>
          <Box textAlign={{ xs: 'left', md: 'right' }}>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 0.5 }}>Equivalent Value</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>{formatCurrency(walletData.rewardPoints)}</Typography>
          </Box>
        </Stack>
      </ContentCard>

      {/* Rewards List */}
      <Grid container spacing={3}>
        {rewards.map((reward) => (
          <Grid item xs={12} sm={6} md={4} key={reward.id}>
            <RewardCard sx={{ opacity: reward.isRedeemed ? 0.6 : 1 }}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                    {reward.type === 'bonus' && <GiftIcon />}
                    {reward.type === 'referral' && <PersonIcon />}
                    {reward.type === 'cashback' && <CoinIcon />}
                    {reward.type === 'achievement' && <RewardIcon />}
                  </Avatar>
                  <Chip
                    label={reward.isRedeemed ? 'Redeemed' : `₹${reward.points}`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      fontWeight: 700,
                    }}
                  />
                </Stack>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{reward.title}</Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>{reward.description}</Typography>
                </Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    <TimeIcon sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle' }} />
                    {reward.expiresIn}
                  </Typography>
                  {!reward.isRedeemed && (
                    <Button
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        fontWeight: 700,
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                      }}
                      onClick={() => handleRedeemReward(reward)}
                    >
                      Redeem
                    </Button>
                  )}
                </Stack>
              </Stack>
            </RewardCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // Render Offers Tab
  const renderOffersTab = () => (
    <Grid container spacing={3}>
      {offers.map((offer) => (
        <Grid item xs={12} md={6} key={offer.id}>
          <ContentCard sx={{ border: `2px dashed ${alpha(theme.palette.primary.main, 0.3)}` }}>
            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>{offer.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{offer.description}</Typography>
                </Box>
                <Chip label="Active" color="success" size="small" />
              </Stack>
              <Divider />
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="caption" color="text.secondary">Promo Code</Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: 'monospace', color: 'primary.main' }}>
                      {offer.code}
                    </Typography>
                    <IconButton size="small" onClick={() => handleCopyToClipboard(offer.code)}>
                      <CopyIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Box>
                <Box textAlign="right">
                  <Typography variant="caption" color="text.secondary">Valid Till</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDate(offer.validTill)}</Typography>
                </Box>
              </Stack>
              <Alert severity="info" sx={{ borderRadius: 2 }}>
                Min. amount: {formatCurrency(offer.minAmount)} • Max cashback: {formatCurrency(offer.maxCashback)}
              </Alert>
              <Button
                variant="contained"
                fullWidth
                onClick={() => {
                  setPromoCode(offer.code);
                  setAddMoneyOpen(true);
                }}
                sx={{ borderRadius: 2 }}
              >
                Apply & Add Money
              </Button>
            </Stack>
          </ContentCard>
        </Grid>
      ))}
    </Grid>
  );

  // Render Settings Tab
  const renderSettingsTab = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <ContentCard>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Wallet Settings</Typography>
          <Stack spacing={3}>
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Enable Auto-Pay for Subscriptions"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Transaction Notifications"
            />
            <FormControlLabel
              control={<Switch />}
              label="Marketing Notifications"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Low Balance Alert (Below ₹100)"
            />
          </Stack>
        </ContentCard>
      </Grid>
      <Grid item xs={12} md={6}>
        <ContentCard>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Security</Typography>
          <Stack spacing={2}>
            <Button variant="outlined" startIcon={<LockIcon />} fullWidth sx={{ justifyContent: 'flex-start', borderRadius: 2 }}>
              Change Wallet PIN
            </Button>
            <Button variant="outlined" startIcon={<SecurityIcon />} fullWidth sx={{ justifyContent: 'flex-start', borderRadius: 2 }}>
              Two-Factor Authentication
            </Button>
            <Button variant="outlined" startIcon={<HistoryIcon />} fullWidth sx={{ justifyContent: 'flex-start', borderRadius: 2 }}>
              Login Activity
            </Button>
            <Button variant="outlined" startIcon={<ShieldIcon />} fullWidth sx={{ justifyContent: 'flex-start', borderRadius: 2 }}>
              Linked Devices
            </Button>
          </Stack>
        </ContentCard>
      </Grid>
      <Grid item xs={12}>
        <ContentCard>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Linked Bank Accounts</Typography>
          <Stack spacing={2}>
            <Paper sx={{ p: 2, borderRadius: 2, border: `1px solid ${alpha(theme.palette.divider, 0.2)}` }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ bgcolor: alpha('#3b82f6', 0.1) }}>
                    <BankIcon sx={{ color: '#3b82f6' }} />
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>HDFC Bank</Typography>
                    <Typography variant="body2" color="text.secondary">XXXX XXXX XXXX 4242</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip label="Primary" color="primary" size="small" />
                  <IconButton size="small"><MoreIcon /></IconButton>
                </Stack>
              </Stack>
            </Paper>
            <Button variant="outlined" startIcon={<AddIcon />} sx={{ borderRadius: 2, borderStyle: 'dashed' }}>
              Add Bank Account
            </Button>
          </Stack>
        </ContentCard>
      </Grid>
    </Grid>
  );

  // Render Add Money Dialog
  const renderAddMoneyDialog = () => (
    <Dialog open={addMoneyOpen} onClose={() => setAddMoneyOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" sx={{ fontWeight: 800 }}>Add Money to Wallet</Typography>
          <IconButton onClick={() => setAddMoneyOpen(false)}><CloseIcon /></IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stepper activeStep={addMoneyStep} orientation="vertical" sx={{ mt: 2 }}>
          {/* Step 1: Amount */}
          <Step>
            <StepLabel>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Enter Amount</Typography>
            </StepLabel>
            <StepContent>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Amount"
                  type="number"
                  value={addMoneyAmount}
                  onChange={(e) => setAddMoneyAmount(e.target.value)}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Quick Select</Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {quickAmounts.map((amount) => (
                      <AmountButton
                        key={amount}
                        selected={addMoneyAmount === amount.toString()}
                        onClick={() => setAddMoneyAmount(amount.toString())}
                      >
                        ₹{amount}
                      </AmountButton>
                    ))}
                  </Stack>
                </Box>
                <Stack direction="row" spacing={1}>
                  <TextField
                    fullWidth
                    label="Promo Code (Optional)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                  <Button
                    variant="outlined"
                    onClick={handleApplyPromo}
                    disabled={!promoCode || promoApplied}
                    sx={{ minWidth: 100, borderRadius: 2 }}
                  >
                    {promoApplied ? 'Applied!' : 'Apply'}
                  </Button>
                </Stack>
                {promoApplied && (
                  <Alert severity="success" sx={{ borderRadius: 2 }}>
                    20% extra on add money (max ₹200) will be credited!
                  </Alert>
                )}
                <Button variant="contained" onClick={() => setAddMoneyStep(1)} disabled={!addMoneyAmount} sx={{ borderRadius: 2 }}>
                  Continue
                </Button>
              </Stack>
            </StepContent>
          </Step>

          {/* Step 2: Payment Method */}
          <Step>
            <StepLabel>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Select Payment Method</Typography>
            </StepLabel>
            <StepContent>
              <Stack spacing={2}>
                {paymentMethods.map((method) => (
                  <PaymentMethodCard
                    key={method.id}
                    selected={selectedPaymentMethod === method.id}
                    onClick={() => setSelectedPaymentMethod(method.id)}
                  >
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                        {method.icon}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{method.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{method.description}</Typography>
                      </Box>
                      <Radio checked={selectedPaymentMethod === method.id} />
                    </Stack>
                  </PaymentMethodCard>
                ))}
                <Stack direction="row" spacing={2}>
                  <Button variant="outlined" onClick={() => setAddMoneyStep(0)} sx={{ flex: 1, borderRadius: 2 }}>
                    Back
                  </Button>
                  <Button variant="contained" onClick={() => setAddMoneyStep(2)} sx={{ flex: 1, borderRadius: 2 }}>
                    Continue
                  </Button>
                </Stack>
              </Stack>
            </StepContent>
          </Step>

          {/* Step 3: Confirm */}
          <Step>
            <StepLabel>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Confirm & Pay</Typography>
            </StepLabel>
            <StepContent>
              <Stack spacing={3}>
                <Paper sx={{ p: 2, borderRadius: 2, bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                  <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">Amount</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>{formatCurrency(parseFloat(addMoneyAmount) || 0)}</Typography>
                    </Stack>
                    {promoApplied && (
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="success.main">Bonus (20%)</Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: 'success.main' }}>
                          +{formatCurrency(Math.min((parseFloat(addMoneyAmount) || 0) * 0.2, 200))}
                        </Typography>
                      </Stack>
                    )}
                    <Divider />
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Total Credit</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
                        {formatCurrency((parseFloat(addMoneyAmount) || 0) + (promoApplied ? Math.min((parseFloat(addMoneyAmount) || 0) * 0.2, 200) : 0))}
                      </Typography>
                    </Stack>
                  </Stack>
                </Paper>
                <Stack direction="row" spacing={1} alignItems="center">
                  <ShieldIcon sx={{ color: 'success.main', fontSize: 20 }} />
                  <Typography variant="caption" color="text.secondary">
                    Your payment is secured with 256-bit SSL encryption
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={2}>
                  <Button variant="outlined" onClick={() => setAddMoneyStep(1)} sx={{ flex: 1, borderRadius: 2 }}>
                    Back
                  </Button>
                  <GradientButton onClick={handleAddMoney} disabled={loading} sx={{ flex: 1 }}>
                    {loading ? <CircularProgress size={24} color="inherit" /> : `Pay ${formatCurrency(parseFloat(addMoneyAmount) || 0)}`}
                  </GradientButton>
                </Stack>
              </Stack>
            </StepContent>
          </Step>
        </Stepper>
      </DialogContent>
    </Dialog>
  );

  // Render Withdraw Dialog
  const renderWithdrawDialog = () => (
    <Dialog open={withdrawOpen} onClose={() => setWithdrawOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" sx={{ fontWeight: 800 }}>Withdraw to Bank</Typography>
          <IconButton onClick={() => setWithdrawOpen(false)}><CloseIcon /></IconButton>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            Available Balance: <strong>{formatCurrency(walletData.balance)}</strong>
          </Alert>
          <TextField
            fullWidth
            label="Amount to Withdraw"
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start">₹</InputAdornment>,
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
          />
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Quick Select</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {[500, 1000, 2000, walletData.balance].map((amount, index) => (
                <AmountButton
                  key={index}
                  selected={withdrawAmount === amount.toString()}
                  onClick={() => setWithdrawAmount(amount.toString())}
                >
                  {index === 3 ? 'Full Balance' : `₹${amount}`}
                </AmountButton>
              ))}
            </Stack>
          </Box>
          <Paper sx={{ p: 2, borderRadius: 2, border: `1px solid ${alpha(theme.palette.divider, 0.2)}` }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ bgcolor: alpha('#3b82f6', 0.1) }}>
                <BankIcon sx={{ color: '#3b82f6' }} />
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>HDFC Bank</Typography>
                <Typography variant="body2" color="text.secondary">XXXX XXXX XXXX 4242</Typography>
              </Box>
              <Chip label="Primary" color="primary" size="small" />
            </Stack>
          </Paper>
          <Alert severity="warning" sx={{ borderRadius: 2 }}>
            Withdrawal will be processed within 24 hours. A fee of ₹5 may apply for instant transfers.
          </Alert>
          <GradientButton onClick={handleWithdraw} disabled={loading || !withdrawAmount || parseFloat(withdrawAmount) > walletData.balance} fullWidth>
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Withdraw'}
          </GradientButton>
        </Stack>
      </DialogContent>
    </Dialog>
  );

  // Render Transaction Detail Dialog
  const renderTransactionDetailDialog = () => (
    <Dialog open={transactionDetailOpen} onClose={() => setTransactionDetailOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      {selectedTransaction && (
        <>
          <DialogTitle sx={{ pb: 1 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Transaction Details</Typography>
              <IconButton onClick={() => setTransactionDetailOpen(false)}><CloseIcon /></IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Box textAlign="center">
                <Avatar sx={{ width: 64, height: 64, mx: 'auto', mb: 2, bgcolor: alpha(theme.palette.background.default, 0.8) }}>
                  {getTransactionIcon(selectedTransaction.type, selectedTransaction.category)}
                </Avatar>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: ['credit', 'cashback', 'reward', 'refund'].includes(selectedTransaction.type)
                      ? '#10b981'
                      : selectedTransaction.type === 'pending' ? '#f59e0b' : '#ef4444',
                  }}
                >
                  {['credit', 'cashback', 'reward', 'refund'].includes(selectedTransaction.type) ? '+' : '-'}
                  {formatCurrency(selectedTransaction.amount)}
                </Typography>
                <StatusChip status={selectedTransaction.status} label={selectedTransaction.status} sx={{ mt: 1 }} />
              </Box>

              <Divider />

              <Stack spacing={2}>
                {[
                  { label: 'Description', value: selectedTransaction.description },
                  { label: 'Transaction ID', value: selectedTransaction.id },
                  { label: 'Reference', value: selectedTransaction.reference },
                  { label: 'Date & Time', value: `${formatDate(selectedTransaction.date)} at ${formatTime(selectedTransaction.date)}` },
                  { label: 'Payment Method', value: selectedTransaction.paymentMethod },
                  { label: 'Balance After', value: formatCurrency(selectedTransaction.balance) },
                ].map((item, index) => (
                  <Stack key={index} direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.value}</Typography>
                  </Stack>
                ))}
              </Stack>

              <Divider />

              <Stack direction="row" spacing={2}>
                <Button variant="outlined" startIcon={<DownloadIcon />} fullWidth sx={{ borderRadius: 2 }}>
                  Download Receipt
                </Button>
                <Button variant="outlined" startIcon={<HelpIcon />} fullWidth sx={{ borderRadius: 2 }}>
                  Report Issue
                </Button>
              </Stack>
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );

  // Render Redeem Reward Dialog
  const renderRedeemRewardDialog = () => (
    <Dialog open={redeemRewardOpen} onClose={() => setRedeemRewardOpen(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      {selectedReward && (
        <>
          <DialogTitle>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Redeem Reward</Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} alignItems="center" sx={{ py: 2 }}>
              <Avatar sx={{ width: 64, height: 64, bgcolor: '#fbbf24' }}>
                <GiftIcon sx={{ fontSize: 32 }} />
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 700, textAlign: 'center' }}>{selectedReward.title}</Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center">{selectedReward.description}</Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'success.main' }}>+{formatCurrency(selectedReward.points)}</Typography>
              <Alert severity="info" sx={{ borderRadius: 2, width: '100%' }}>
                This amount will be added to your wallet balance.
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button variant="outlined" onClick={() => setRedeemRewardOpen(false)} sx={{ borderRadius: 2 }}>Cancel</Button>
            <GradientButton onClick={confirmRedeemReward}>Confirm Redeem</GradientButton>
          </DialogActions>
        </>
      )}
    </Dialog>
  );

  return (
    <PageContainer>
      {loading && <LinearProgress sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }} />}

      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
          <Link underline="hover" color="inherit" href="/app/dashboard" sx={{ display: 'flex', alignItems: 'center' }}>
            <HomeIcon sx={{ mr: 0.5, fontSize: 20 }} />Dashboard
          </Link>
          <Typography color="text.primary" sx={{ fontWeight: 600 }}>Wallet</Typography>
        </Breadcrumbs>

        {/* Wallet Card */}
        {renderWalletCard()}

        {/* Stats Cards */}
        <Box sx={{ mt: 4 }}>
          {renderStatsCards()}
        </Box>

        {/* Offers Banner */}
        {renderOffersBanner()}

        {/* Quick Actions */}
        {renderQuickActions()}

        {/* Tabs */}
        <ContentCard sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant={isMobile ? 'scrollable' : 'standard'}
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                fontWeight: 600,
                textTransform: 'none',
                minWidth: 120,
              },
            }}
          >
            <Tab icon={<HistoryIcon />} label="Transactions" iconPosition="start" />
            <Tab icon={<AnalyticsIcon />} label="Analytics" iconPosition="start" />
            <Tab icon={<GiftIcon />} label="Rewards" iconPosition="start" />
            <Tab icon={<OfferIcon />} label="Offers" iconPosition="start" />
            <Tab icon={<SettingsIcon />} label="Settings" iconPosition="start" />
          </Tabs>
        </ContentCard>

        {/* Tab Content */}
        {activeTab === 0 && renderTransactionsTab()}
        {activeTab === 1 && (
          <ContentCard>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Spending Analytics</Typography>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Detailed analytics and spending insights coming soon!
            </Alert>
          </ContentCard>
        )}
        {activeTab === 2 && renderRewardsTab()}
        {activeTab === 3 && renderOffersTab()}
        {activeTab === 4 && renderSettingsTab()}

        {/* Dialogs */}
        {renderAddMoneyDialog()}
        {renderWithdrawDialog()}
        {renderTransactionDetailDialog()}
        {renderRedeemRewardDialog()}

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
          <SpeedDial ariaLabel="Quick Actions" sx={{ position: 'fixed', bottom: 32, right: 32 }} icon={<SpeedDialIcon />}>
            <SpeedDialAction icon={<AddIcon />} tooltipTitle="Add Money" onClick={() => setAddMoneyOpen(true)} />
            <SpeedDialAction icon={<SendIcon />} tooltipTitle="Withdraw" onClick={() => setWithdrawOpen(true)} />
            <SpeedDialAction icon={<GiftIcon />} tooltipTitle="Rewards" onClick={() => setActiveTab(2)} />
            <SpeedDialAction icon={<RefreshIcon />} tooltipTitle="Refresh" onClick={() => showSnackbar('Data refreshed!', 'info')} />
          </SpeedDial>
        )}
      </Container>
    </PageContainer>
  );
};

export default Wallet;