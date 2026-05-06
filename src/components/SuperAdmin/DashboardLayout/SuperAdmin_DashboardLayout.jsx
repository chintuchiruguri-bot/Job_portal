/**
 * ============================================================
 * 👑 SUPER ADMIN LAYOUT - ENHANCED WITH COLLAPSED MENU POPOVER
 * ============================================================
 * Professional layout with:
 * - Advanced header with search, notifications, profile
 * - Collapsible sidebar with nested menus
 * - **NEW: Popover menus when sidebar is collapsed**
 * - Badge support for pending actions
 * - Theme toggle and fullscreen mode
 * - Responsive design (mobile/tablet/desktop)
 * - Active route highlighting
 * - Smooth animations
 * ============================================================
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Badge,
  Menu,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  InputBase,
  Tooltip,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
  Paper,
  Popover,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Fullscreen as FullscreenIcon,
  FullscreenExit as FullscreenExitIcon,
  Help as HelpIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  AccountCircle as ProfileIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  AdminPanelSettings as AdminIcon,
  Business as BusinessIcon,
  VideoCall as VideoCallIcon,
  Payment as PaymentIcon,
  Analytics as AnalyticsIcon,
  Security as SecurityIcon,
  ExpandLess,
  ExpandMore,
  Circle as CircleIcon,
  AttachMoney as MoneyIcon,
  BarChart as ChartIcon,
  Shield as ShieldIcon,
  Lock as LockIcon,
  VerifiedUser as VerifiedIcon,
  Storage as StorageIcon,
  Policy as PolicyIcon,
  Description as DocIcon,
  Tune as TuneIcon,
  AutoAwesome as AiIcon,
  Flag as FlagIcon,
  Extension as ExtensionIcon,
  Apartment as CompanyIcon,
  TrendingUp as TrendingIcon,
  PieChart as PieIcon,
  Timeline as TimelineIcon,
  CreditCard as CardIcon,
  Receipt as ReceiptIcon,
  AccountBalance as BankIcon,
  HourglassEmpty as PendingIcon,
  Category as CategoryIcon,
  Warning as WarningIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';

// ============================================================
// ANIMATIONS & KEYFRAMES
// ============================================================

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const slideIn = keyframes`
  from { 
    opacity: 0;
    transform: translateX(-10px);
  }
  to { 
    opacity: 1;
    transform: translateX(0);
  }
`;

// ============================================================
// CONSTANTS
// ============================================================

const drawerWidth = 280;
const collapsedDrawerWidth = 72;

// ============================================================
// STYLED COMPONENTS
// ============================================================

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.95) 0%, rgba(26, 26, 38, 0.98) 100%)',
  backdropFilter: 'blur(20px)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
  zIndex: theme.zIndex.drawer + 1,
}));

const StyledDrawer = styled(Drawer)(({ theme, collapsed }) => ({
  width: collapsed ? collapsedDrawerWidth : drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: collapsed ? collapsedDrawerWidth : drawerWidth,
    boxSizing: 'border-box',
    background: 'linear-gradient(180deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
    backdropFilter: 'blur(20px)',
    borderRight: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    overflowX: 'hidden',
  },
}));

const SearchBox = styled(Box)(({ theme }) => ({
  position: 'relative',
  borderRadius: 12,
  background: 'rgba(255, 255, 255, 0.08)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.12)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  '&:focus-within': {
    background: 'rgba(255, 255, 255, 0.15)',
    border: '1px solid rgba(102, 126, 234, 0.5)',
    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
  },
  marginLeft: theme.spacing(2),
  marginRight: theme.spacing(2),
  width: 'auto',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: '400px',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'rgba(255, 255, 255, 0.6)',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: '#fff',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.5, 1.5, 1.5, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    fontSize: '0.95rem',
    '&::placeholder': {
      color: 'rgba(255, 255, 255, 0.5)',
    },
  },
}));

const MenuItemButton = styled(ListItemButton)(({ theme, active, collapsed, nested }) => ({
  minHeight: collapsed ? 56 : 48,
  justifyContent: collapsed ? 'center' : 'initial',
  px: collapsed ? 2 : nested ? 4 : 2.5,
  py: 1.5,
  mb: 0.5,
  mx: collapsed ? 1 : 1.5,
  borderRadius: 12,
  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: active 
      ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)'
      : 'transparent',
    borderRadius: 12,
    transition: 'all 0.3s ease',
  },
  border: active ? '1px solid rgba(102, 126, 234, 0.3)' : '1px solid transparent',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transform: collapsed ? 'none' : 'translateX(4px)',
    '&::before': {
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
    },
  },
  ...(active && {
    '& .MuiListItemIcon-root': {
      color: '#667eea',
    },
    '& .MuiListItemText-primary': {
      color: '#fff',
      fontWeight: 600,
    },
  }),
}));

const MenuIcon_Styled = styled(ListItemIcon)(({ collapsed }) => ({
  minWidth: 0,
  mr: collapsed ? 0 : 2,
  justifyContent: 'center',
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
}));

const LogoContainer = styled(Box)(({ theme, collapsed }) => ({
  padding: theme.spacing(2, 2, 1.5, 2),
  display: 'flex',
  alignItems: 'center',
  justifyContent: collapsed ? 'center' : 'flex-start',
  gap: collapsed ? 0 : theme.spacing(2),
  minHeight: 70,
  transition: 'all 0.3s ease',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  marginBottom: theme.spacing(1),
}));

const StatusDot = styled(CircleIcon)(({ status }) => ({
  fontSize: 8,
  marginRight: 8,
  color: status === 'online' ? '#4ade80' : status === 'warning' ? '#fbbf24' : '#ef4444',
  animation: `${pulse} 2s infinite`,
}));

const NotificationDot = styled(Box)({
  width: 8,
  height: 8,
  borderRadius: '50%',
  background: '#ef4444',
  position: 'absolute',
  top: 8,
  right: 8,
  animation: `${pulse} 2s infinite`,
});

// **NEW: Styled Popover for Collapsed Menu**
const StyledPopover = styled(Popover)(({ theme }) => ({
  '& .MuiPopover-paper': {
    background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
    minWidth: 260,
    maxWidth: 320,
    maxHeight: '80vh',
    overflowY: 'auto',
    animation: `${slideIn} 0.2s ease-out`,
    ml: 1,
  },
}));

const PopoverMenuItem = styled(ListItemButton)(({ theme, active, nested }) => ({
  py: 1.2,
  px: nested ? 3 : 2,
  borderRadius: 8,
  mx: 1,
  mb: 0.5,
  transition: 'all 0.2s ease',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: active 
      ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)'
      : 'transparent',
    borderRadius: 8,
  },
  border: active ? '1px solid rgba(102, 126, 234, 0.3)' : '1px solid transparent',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transform: 'translateX(4px)',
  },
  ...(active && {
    '& .MuiListItemIcon-root': {
      color: '#667eea',
    },
    '& .MuiListItemText-primary': {
      color: '#fff',
      fontWeight: 600,
    },
  }),
}));

// ============================================================
// MENU CONFIGURATION (Complete structure from your requirements)
// ============================================================

const menuConfig = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: DashboardIcon,
    path: '/super-admin/dashboard',
  },
  {
    id: 'users',
    label: 'User Management',
    icon: PeopleIcon,
    badge: 23,
    children: [
      {
        id: 'jobseekers',
        label: 'Jobseekers',
        icon: PersonIcon,
        children: [
          { id: 'all-jobseekers', label: 'All Jobseekers', path: '/super-admin/users/jobseekers' },
          { id: 'jobseeker-verification', label: 'Verification Queue', path: '/super-admin/users/jobseekers/verification', badge: 8 },
          { id: 'jobseeker-approved', label: 'Approved', path: '/super-admin/users/jobseekers/approved' },
          { id: 'jobseeker-pending', label: 'Pending', path: '/super-admin/users/jobseekers/pending', badge: 5 },
          { id: 'jobseeker-hold', label: 'On Hold', path: '/super-admin/users/jobseekers/hold' },
          { id: 'jobseeker-rejected', label: 'Rejected', path: '/super-admin/users/jobseekers/rejected' },
          { id: 'jobseeker-deleted', label: 'Deleted', path: '/super-admin/users/jobseekers/deleted' },
        ],
      },
      {
        id: 'employers',
        label: 'Employers',
        icon: WorkIcon,
        children: [
          { id: 'all-employers', label: 'All Employers', path: '/super-admin/users/employers' },
          { id: 'employer-verification', label: 'Verification Queue', path: '/super-admin/users/employers/verification', badge: 6 },
          { id: 'employer-approved', label: 'Approved', path: '/super-admin/users/employers/approved' },
          { id: 'employer-pending', label: 'Pending', path: '/super-admin/users/employers/pending', badge: 4 },
          { id: 'employer-hold', label: 'On Hold', path: '/super-admin/users/employers/hold' },
          { id: 'employer-rejected', label: 'Rejected', path: '/super-admin/users/employers/rejected' },
          { id: 'employer-deleted', label: 'Deleted', path: '/super-admin/users/employers/deleted' },
        ],
      },
      {
        id: 'admins',
        label: 'Admins',
        icon: AdminIcon,
        children: [
          { id: 'all-admins', label: 'All Admins', path: '/super-admin/users/admins' },
          { id: 'create-admin', label: 'Create New Admin', path: '/super-admin/users/admins/new' },
          { id: 'admin-roles', label: 'Roles & Permissions', path: '/super-admin/users/admins/roles-permissions' },
          { id: 'active-admins', label: 'Active Admins', path: '/super-admin/users/admins/active' },
          { id: 'inactive-admins', label: 'Inactive Admins', path: '/super-admin/users/admins/inactive' },
          { id: 'admin-logs', label: 'Activity Logs', path: '/super-admin/users/admins/logs' },
        ],
      },
    ],
  },
  {
    id: 'companies',
    label: 'Companies',
    icon: BusinessIcon,
    badge: 12,
    children: [
      { id: 'all-companies', label: 'All Companies', path: '/super-admin/companies', icon: CompanyIcon },
      { 
        id: 'company-verification', 
        label: 'Verification', 
        icon: VerifiedIcon,
        children: [
          { id: 'doc-verification', label: 'Document Verification', path: '/super-admin/companies/verification/documents', badge: 7 },
          { id: 'pending-approvals', label: 'Pending Approvals', path: '/super-admin/companies/verification/pending', badge: 5 },
          { id: 'approved-companies', label: 'Approved', path: '/super-admin/companies/verification/approved' },
          { id: 'hold-companies', label: 'On Hold', path: '/super-admin/companies/verification/hold' },
          { id: 'rejected-companies', label: 'Rejected', path: '/super-admin/companies/verification/rejected' },
        ],
      },
      { id: 'company-profiles', label: 'Company Profiles', path: '/super-admin/companies/profiles', icon: DocIcon },
      { id: 'assign-admins', label: 'Assign Admins', path: '/super-admin/companies/assign-admins', icon: AdminIcon },
      { id: 'company-performance', label: 'Performance', path: '/super-admin/companies/performance', icon: TrendingIcon },
      { id: 'compliance', label: 'Compliance Tracking', path: '/super-admin/companies/compliance', icon: ShieldIcon },
    ],
  },
  {
    id: 'ai-interviews',
    label: 'AI Interviews',
    icon: VideoCallIcon,
    badge: 15,
    children: [
      {
        id: 'recordings',
        label: 'Interview Recordings',
        icon: VideoCallIcon,
        children: [
          { id: 'all-recordings', label: 'All Recordings', path: '/super-admin/ai-interviews/recordings' },
          { id: 'flagged-interviews', label: 'Flagged Interviews', path: '/super-admin/ai-interviews/recordings/flagged', badge: 3 },
          { id: 'search-recordings', label: 'Search Recordings', path: '/super-admin/ai-interviews/recordings/search' },
          { id: 'export-data', label: 'Export Data', path: '/super-admin/ai-interviews/recordings/export' },
        ],
      },
      {
        id: 'fraud-detection',
        label: 'Fraud Detection',
        icon: SecurityIcon,
        children: [
          { id: 'detected-fraud', label: 'Detected Cases', path: '/super-admin/ai-interviews/fraud/detected', badge: 5 },
          { id: 'investigation-queue', label: 'Investigation Queue', path: '/super-admin/ai-interviews/fraud/investigation', badge: 3 },
          { id: 'declined-interviews', label: 'Declined', path: '/super-admin/ai-interviews/fraud/declined' },
          { id: 'fraud-patterns', label: 'Fraud Patterns', path: '/super-admin/ai-interviews/fraud/patterns' },
        ],
      },
      {
        id: 'ai-config',
        label: 'AI Configuration',
        icon: AiIcon,
        children: [
          { id: 'interview-templates', label: 'Templates', path: '/super-admin/ai-interviews/config/templates' },
          { id: 'question-banks', label: 'Question Banks', path: '/super-admin/ai-interviews/config/questions' },
          { id: 'scoring-algorithms', label: 'Scoring', path: '/super-admin/ai-interviews/config/scoring' },
          { id: 'ai-model-settings', label: 'Model Settings', path: '/super-admin/ai-interviews/config/model' },
          { id: 'performance-tuning', label: 'Performance Tuning', path: '/super-admin/ai-interviews/config/tuning' },
        ],
      },
      {
        id: 'interview-analytics',
        label: 'Analytics',
        icon: ChartIcon,
        children: [
          { id: 'success-rates', label: 'Success Rates', path: '/super-admin/ai-interviews/analytics/success' },
          { id: 'average-scores', label: 'Average Scores', path: '/super-admin/ai-interviews/analytics/scores' },
          { id: 'time-analytics', label: 'Time Analytics', path: '/super-admin/ai-interviews/analytics/time' },
          { id: 'feedback-analysis', label: 'Feedback', path: '/super-admin/ai-interviews/analytics/feedback' },
        ],
      },
    ],
  },
  {
    id: 'payments',
    label: 'Payment Control',
    icon: PaymentIcon,
    badge: 19,
    children: [
      {
        id: 'payment-overview',
        label: 'Overview',
        icon: MoneyIcon,
        children: [
          { id: 'today-transactions', label: 'Today', path: '/super-admin/payments/overview/today' },
          { id: 'weekly-summary', label: 'This Week', path: '/super-admin/payments/overview/week' },
          { id: 'monthly-summary', label: 'This Month', path: '/super-admin/payments/overview/month' },
          { id: 'yearly-summary', label: 'This Year', path: '/super-admin/payments/overview/year' },
        ],
      },
      {
        id: 'reports-analysis',
        label: 'Reports & Analysis',
        icon: AnalyticsIcon,
        children: [
          { id: 'revenue-reports', label: 'Revenue Reports', path: '/super-admin/payments/reports/revenue' },
          { id: 'payment-analysis', label: 'Payment Analysis', path: '/super-admin/payments/reports/analysis' },
          { id: 'transaction-history', label: 'Transactions', path: '/super-admin/payments/reports/transactions' },
          { id: 'refund-management', label: 'Refunds', path: '/super-admin/payments/reports/refunds' },
          { id: 'failed-payments', label: 'Failed Payments', path: '/super-admin/payments/reports/failed' },
        ],
      },
      {
        id: 'plans-pricing',
        label: 'Plans & Pricing',
        icon: CardIcon,
        children: [
          { id: 'subscription-plans', label: 'Subscription Plans', path: '/super-admin/payments/plans' },
          { id: 'plan-management', label: 'Manage Plans', path: '/super-admin/payments/plans/manage' },
          { id: 'offers-discounts', label: 'Offers & Discounts', path: '/super-admin/payments/plans/offers' },
          { id: 'custom-plans', label: 'Custom Plans', path: '/super-admin/payments/plans/custom' },
          { id: 'plan-analytics', label: 'Plan Analytics', path: '/super-admin/payments/plans/analytics' },
        ],
      },
      {
        id: 'pending-actions',
        label: 'Pending Actions',
        icon: PendingIcon,
        badge: 12,
        children: [
          { id: 'pending-approvals', label: 'Approvals', path: '/super-admin/payments/pending/approvals', badge: 7 },
          { id: 'refund-requests', label: 'Refund Requests', path: '/super-admin/payments/pending/refunds', badge: 5 },
          { id: 'dispute-resolution', label: 'Disputes', path: '/super-admin/payments/pending/disputes' },
          { id: 'manual-interventions', label: 'Manual Review', path: '/super-admin/payments/pending/manual' },
        ],
      },
      {
        id: 'payment-gateways',
        label: 'Payment Gateways',
        icon: BankIcon,
        children: [
          { id: 'gateway-config', label: 'Configuration', path: '/super-admin/payments/gateways/config' },
          { id: 'active-gateways', label: 'Active Gateways', path: '/super-admin/payments/gateways/active' },
          { id: 'gateway-performance', label: 'Performance', path: '/super-admin/payments/gateways/performance' },
          { id: 'integration-settings', label: 'Integrations', path: '/super-admin/payments/gateways/integrations' },
        ],
      },
    ],
  },
  {
    id: 'settings',
    label: 'Platform Settings',
    icon: SettingsIcon,
    children: [
      {
        id: 'global-settings',
        label: 'Global Settings',
        icon: SettingsIcon,
        children: [
          { id: 'platform-branding', label: 'Branding', path: '/super-admin/settings/global/branding' },
          { id: 'logo-identity', label: 'Logo & Identity', path: '/super-admin/settings/global/logo' },
          { id: 'color-schemes', label: 'Color Schemes', path: '/super-admin/settings/global/colors' },
          { id: 'email-templates', label: 'Email Templates', path: '/super-admin/settings/global/emails' },
        ],
      },
      {
        id: 'policies-legal',
        label: 'Policies & Legal',
        icon: PolicyIcon,
        children: [
          { id: 'terms-service', label: 'Terms of Service', path: '/super-admin/settings/policies/terms' },
          { id: 'privacy-policy', label: 'Privacy Policy', path: '/super-admin/settings/policies/privacy' },
          { id: 'cookie-policy', label: 'Cookie Policy', path: '/super-admin/settings/policies/cookies' },
          { id: 'gdpr-compliance', label: 'GDPR', path: '/super-admin/settings/policies/gdpr' },
          { id: 'data-retention', label: 'Data Retention', path: '/super-admin/settings/policies/retention' },
        ],
      },
      {
        id: 'pricing-config',
        label: 'Pricing',
        icon: MoneyIcon,
        children: [
          { id: 'base-pricing', label: 'Base Pricing', path: '/super-admin/settings/pricing/base' },
          { id: 'regional-pricing', label: 'Regional Pricing', path: '/super-admin/settings/pricing/regional' },
          { id: 'volume-discounts', label: 'Volume Discounts', path: '/super-admin/settings/pricing/discounts' },
          { id: 'tax-configuration', label: 'Tax Config', path: '/super-admin/settings/pricing/tax' },
        ],
      },
      {
        id: 'ai-parameters',
        label: 'AI Parameters',
        icon: AiIcon,
        children: [
          { id: 'model-selection', label: 'Model Selection', path: '/super-admin/settings/ai/models' },
          { id: 'confidence-thresholds', label: 'Thresholds', path: '/super-admin/settings/ai/thresholds' },
          { id: 'duration-limits', label: 'Duration Limits', path: '/super-admin/settings/ai/duration' },
          { id: 'question-complexity', label: 'Complexity', path: '/super-admin/settings/ai/complexity' },
          { id: 'scoring-weights', label: 'Scoring Weights', path: '/super-admin/settings/ai/weights' },
        ],
      },
      {
        id: 'feature-management',
        label: 'Features',
        icon: FlagIcon,
        children: [
          { id: 'enable-disable', label: 'Enable/Disable', path: '/super-admin/settings/features/toggle' },
          { id: 'beta-features', label: 'Beta Features', path: '/super-admin/settings/features/beta' },
          { id: 'feature-flags', label: 'Feature Flags', path: '/super-admin/settings/features/flags' },
          { id: 'ab-testing', label: 'A/B Testing', path: '/super-admin/settings/features/ab-testing' },
        ],
      },
      {
        id: 'integration-settings',
        label: 'Integrations',
        icon: ExtensionIcon,
        children: [
          { id: 'third-party-apis', label: 'Third-party APIs', path: '/super-admin/settings/integrations/apis' },
          { id: 'webhooks', label: 'Webhooks', path: '/super-admin/settings/integrations/webhooks' },
          { id: 'sso-config', label: 'SSO Configuration', path: '/super-admin/settings/integrations/sso' },
          { id: 'calendar-integrations', label: 'Calendar', path: '/super-admin/settings/integrations/calendar' },
        ],
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics & Insights',
    icon: AnalyticsIcon,
    children: [
      {
        id: 'platform-analytics',
        label: 'Platform Analytics',
        icon: ChartIcon,
        children: [
          { id: 'user-growth', label: 'User Growth', path: '/super-admin/analytics/platform/growth' },
          { id: 'engagement-metrics', label: 'Engagement', path: '/super-admin/analytics/platform/engagement' },
          { id: 'conversion-funnels', label: 'Conversions', path: '/super-admin/analytics/platform/conversions' },
          { id: 'retention-analysis', label: 'Retention', path: '/super-admin/analytics/platform/retention' },
        ],
      },
      {
        id: 'revenue-analytics',
        label: 'Revenue Analytics',
        icon: MoneyIcon,
        children: [
          { id: 'revenue-trends', label: 'Revenue Trends', path: '/super-admin/analytics/revenue/trends' },
          { id: 'mrr-arr', label: 'MRR/ARR', path: '/super-admin/analytics/revenue/mrr-arr' },
          { id: 'customer-ltv', label: 'Customer LTV', path: '/super-admin/analytics/revenue/ltv' },
          { id: 'churn-analysis', label: 'Churn', path: '/super-admin/analytics/revenue/churn' },
        ],
      },
      {
        id: 'interview-analytics',
        label: 'Interview Analytics',
        icon: VideoCallIcon,
        children: [
          { id: 'interview-volume', label: 'Volume', path: '/super-admin/analytics/interviews/volume' },
          { id: 'success-rates', label: 'Success Rates', path: '/super-admin/analytics/interviews/success' },
          { id: 'ai-performance', label: 'AI Performance', path: '/super-admin/analytics/interviews/ai' },
          { id: 'quality-metrics', label: 'Quality', path: '/super-admin/analytics/interviews/quality' },
        ],
      },
      {
        id: 'company-analytics',
        label: 'Company Analytics',
        icon: BusinessIcon,
        children: [
          { id: 'top-companies', label: 'Top Companies', path: '/super-admin/analytics/companies/top' },
          { id: 'hiring-trends', label: 'Hiring Trends', path: '/super-admin/analytics/companies/hiring' },
          { id: 'job-posting', label: 'Job Postings', path: '/super-admin/analytics/companies/jobs' },
          { id: 'company-engagement', label: 'Engagement', path: '/super-admin/analytics/companies/engagement' },
        ],
      },
      {
        id: 'skill-trends',
        label: 'Skill Trends',
        icon: TrendingIcon,
        children: [
          { id: 'demand-skills', label: 'In-Demand Skills', path: '/super-admin/analytics/skills/demand' },
          { id: 'skill-growth', label: 'Skill Growth', path: '/super-admin/analytics/skills/growth' },
          { id: 'industry-trends', label: 'Industry Trends', path: '/super-admin/analytics/skills/industry' },
          { id: 'skill-gap', label: 'Skill Gap', path: '/super-admin/analytics/skills/gap' },
        ],
      },
      {
        id: 'custom-reports',
        label: 'Custom Reports',
        icon: DocIcon,
        children: [
          { id: 'report-builder', label: 'Report Builder', path: '/super-admin/analytics/custom/builder' },
          { id: 'scheduled-reports', label: 'Scheduled', path: '/super-admin/analytics/custom/scheduled' },
          { id: 'export-data', label: 'Export Data', path: '/super-admin/analytics/custom/export' },
          { id: 'visualizations', label: 'Visualizations', path: '/super-admin/analytics/custom/viz' },
        ],
      },
    ],
  },
  {
    id: 'security',
    label: 'Security & Compliance',
    icon: SecurityIcon,
    children: [
      {
        id: 'audit-logs',
        label: 'Audit Logs',
        icon: DocIcon,
        children: [
          { id: 'all-logs', label: 'All Activity', path: '/super-admin/security/logs/all' },
          { id: 'admin-actions', label: 'Admin Actions', path: '/super-admin/security/logs/admin' },
          { id: 'user-actions', label: 'User Actions', path: '/super-admin/security/logs/user' },
          { id: 'system-events', label: 'System Events', path: '/super-admin/security/logs/system' },
          { id: 'security-events', label: 'Security Events', path: '/super-admin/security/logs/security' },
        ],
      },
      {
        id: 'data-retention',
        label: 'Data Retention',
        icon: StorageIcon,
        children: [
          { id: 'retention-policies', label: 'Policies', path: '/super-admin/security/retention/policies' },
          { id: 'data-archival', label: 'Archival', path: '/super-admin/security/retention/archival' },
          { id: 'data-deletion', label: 'Deletion', path: '/super-admin/security/retention/deletion' },
          { id: 'backup-management', label: 'Backups', path: '/super-admin/security/retention/backups' },
        ],
      },
      {
        id: 'privacy-gdpr',
        label: 'Privacy & GDPR',
        icon: LockIcon,
        children: [
          { id: 'access-requests', label: 'Access Requests', path: '/super-admin/security/privacy/access' },
          { id: 'right-forgotten', label: 'Right to be Forgotten', path: '/super-admin/security/privacy/forgotten' },
          { id: 'consent-management', label: 'Consent', path: '/super-admin/security/privacy/consent' },
          { id: 'privacy-reports', label: 'Reports', path: '/super-admin/security/privacy/reports' },
        ],
      },
      {
        id: 'fraud-detection',
        label: 'Fraud Detection',
        icon: ShieldIcon,
        children: [
          { id: 'fraud-dashboard', label: 'Dashboard', path: '/super-admin/security/fraud/dashboard' },
          { id: 'detection-rules', label: 'Detection Rules', path: '/super-admin/security/fraud/rules' },
          { id: 'blocked-users', label: 'Blocked Users', path: '/super-admin/security/fraud/blocked' },
          { id: 'suspicious-activity', label: 'Suspicious', path: '/super-admin/security/fraud/suspicious' },
          { id: 'fraud-analytics', label: 'Analytics', path: '/super-admin/security/fraud/analytics' },
        ],
      },
      {
        id: 'security-incidents',
        label: 'Security Incidents',
        icon: WarningIcon,
        children: [
          { id: 'incident-reports', label: 'Reports', path: '/super-admin/security/incidents/reports' },
          { id: 'threat-monitoring', label: 'Monitoring', path: '/super-admin/security/incidents/monitoring' },
          { id: 'security-alerts', label: 'Alerts', path: '/super-admin/security/incidents/alerts' },
          { id: 'incident-response', label: 'Response', path: '/super-admin/security/incidents/response' },
        ],
      },
    ],
  },
];

// ============================================================
// MAIN COMPONENT
// ============================================================

const SuperAdminLayout = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // State Management
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState(['users']);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // **NEW: State for Collapsed Menu Popover**
  const [popoverAnchor, setPopoverAnchor] = useState(null);
  const [popoverContent, setPopoverContent] = useState(null);
  const [popoverExpandedMenus, setPopoverExpandedMenus] = useState([]);

  // Mock Data
  const user = {
    name: 'Super Admin',
    email: 'superadmin@portal.com',
    role: 'Super Administrator',
    avatar: null,
  };

  const notifications = [
    { id: 1, title: 'New Verification Request', message: '5 companies pending verification', time: '2 min ago', unread: true },
    { id: 2, title: 'Fraud Alert', message: 'Suspicious activity detected', time: '15 min ago', unread: true },
    { id: 3, title: 'Payment Dispute', message: 'New dispute from TechCorp', time: '30 min ago', unread: true },
    { id: 4, title: 'System Update', message: 'Maintenance at 2 AM', time: '1 hour ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  // Event Handlers
  const handleDrawerToggle = useCallback(() => {
    if (isMobile) {
      setMobileDrawerOpen(!mobileDrawerOpen);
    } else {
      setCollapsed(!collapsed);
      // Close popover when toggling collapse
      setPopoverAnchor(null);
      setPopoverContent(null);
    }
  }, [isMobile, mobileDrawerOpen, collapsed]);

  const handleMenuClick = useCallback((menuId, path) => {
    if (path) {
      navigate(path);
      if (isMobile) {
        setMobileDrawerOpen(false);
      }
      // Close popover on navigation
      setPopoverAnchor(null);
      setPopoverContent(null);
    }
  }, [navigate, isMobile]);

  const handleMenuExpand = useCallback((menuId) => {
    setExpandedMenus(prev =>
      prev.includes(menuId) ? prev.filter(id => id !== menuId) : [...prev, menuId]
    );
  }, []);

  // **NEW: Popover Menu Handlers**
  const handlePopoverOpen = useCallback((event, item) => {
    if (collapsed && item.children) {
      setPopoverAnchor(event.currentTarget);
      setPopoverContent(item);
      setPopoverExpandedMenus([]);
    }
  }, [collapsed]);

  const handlePopoverClose = useCallback(() => {
    setPopoverAnchor(null);
    setPopoverContent(null);
    setPopoverExpandedMenus([]);
  }, []);

  const handlePopoverMenuExpand = useCallback((menuId) => {
    setPopoverExpandedMenus(prev =>
      prev.includes(menuId) ? prev.filter(id => id !== menuId) : [...prev, menuId]
    );
  }, []);

  const isRouteActive = (path) => {
    if (!path) return false;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const hasActiveChild = (children) => {
    if (!children) return false;
    return children.some(child => 
      isRouteActive(child.path) || (child.children && hasActiveChild(child.children))
    );
  };

  // Auto-expand menus with active children
  useEffect(() => {
    menuConfig.forEach(menu => {
      if (menu.children && hasActiveChild(menu.children)) {
        if (!expandedMenus.includes(menu.id)) {
          setExpandedMenus(prev => [...prev, menu.id]);
        }
        menu.children.forEach(child => {
          if (child.children && hasActiveChild(child.children)) {
            const nestedId = `${menu.id}-${child.id}`;
            if (!expandedMenus.includes(nestedId)) {
              setExpandedMenus(prev => [...prev, nestedId]);
            }
          }
        });
      }
    });
  }, [location.pathname]);

  // **NEW: Render Popover Menu Items (Recursive)**
  const renderPopoverMenuItem = (item, level = 0, parentId = '') => {
    const menuId = parentId ? `${parentId}-${item.id}` : item.id;
    const isExpanded = popoverExpandedMenus.includes(menuId);
    const hasChildren = item.children && item.children.length > 0;
    const isActive = isRouteActive(item.path);
    const hasActiveDescendant = hasChildren && hasActiveChild(item.children);
    const Icon = item.icon || CircleIcon;

    return (
      <React.Fragment key={item.id}>
        <PopoverMenuItem
          onClick={() => {
            if (hasChildren) {
              handlePopoverMenuExpand(menuId);
            } else if (item.path) {
              handleMenuClick(item.id, item.path);
            }
          }}
          active={isActive || (hasChildren && hasActiveDescendant)}
          nested={level > 0}
        >
          <ListItemIcon sx={{ minWidth: 36, color: isActive || hasActiveDescendant ? '#667eea' : 'rgba(255,255,255,0.7)' }}>
            <Icon sx={{ fontSize: level > 0 ? 18 : 20 }} />
          </ListItemIcon>
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{
              fontSize: level > 0 ? '0.85rem' : '0.9rem',
              fontWeight: isActive || hasActiveDescendant ? 600 : 400,
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          />
          {item.badge && !hasChildren && (
            <Chip
              label={item.badge}
              size="small"
              sx={{
                height: 18,
                fontSize: '0.7rem',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#fff',
                fontWeight: 600,
              }}
            />
          )}
          {hasChildren && (
            <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
              {isExpanded ? (
                <ExpandLess sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
              ) : (
                <ChevronRightIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
              )}
            </Box>
          )}
        </PopoverMenuItem>

        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding sx={{ pl: level > 0 ? 2 : 1 }}>
              {item.children.map(child => renderPopoverMenuItem(child, level + 1, menuId))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  // Render Menu Item (Recursive for nested menus)
  const renderMenuItem = (item, level = 0, parentId = '') => {
    const menuId = parentId ? `${parentId}-${item.id}` : item.id;
    const isExpanded = expandedMenus.includes(menuId);
    const hasChildren = item.children && item.children.length > 0;
    const isActive = isRouteActive(item.path);
    const hasActiveDescendant = hasChildren && hasActiveChild(item.children);
    const Icon = item.icon || CircleIcon;

    if (collapsed && level === 0) {
      return (
        <Tooltip key={item.id} title={item.label} placement="right" arrow>
          <MenuItemButton
            onClick={(e) => {
              if (hasChildren) {
                handlePopoverOpen(e, item);
              } else {
                handleMenuClick(item.id, item.path);
              }
            }}
            active={isActive || hasActiveDescendant}
            collapsed={collapsed}
            onMouseEnter={(e) => hasChildren && handlePopoverOpen(e, item)}
          >
            <MenuIcon_Styled collapsed={collapsed}>
              <Icon sx={{ fontSize: 22 }} />
              {item.badge && (
                <Badge
                  badgeContent={item.badge}
                  color="error"
                  sx={{ position: 'absolute', top: -4, right: -4 }}
                />
              )}
            </MenuIcon_Styled>
          </MenuItemButton>
        </Tooltip>
      );
    }

    return (
      <React.Fragment key={item.id}>
        <MenuItemButton
          onClick={() => hasChildren ? handleMenuExpand(menuId) : handleMenuClick(item.id, item.path)}
          active={isActive || (hasChildren && hasActiveDescendant)}
          nested={level > 0}
          sx={{ pl: 2.5 + (level * 2) }}
        >
          <MenuIcon_Styled collapsed={false}>
            <Icon sx={{ fontSize: level > 0 ? 20 : 22 }} />
          </MenuIcon_Styled>
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{
              fontSize: level > 0 ? '0.875rem' : '0.95rem',
              fontWeight: isActive || hasActiveDescendant ? 600 : 400,
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          />
          {item.badge && !hasChildren && (
            <Chip
              label={item.badge}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.75rem',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: '#fff',
                fontWeight: 600,
              }}
            />
          )}
          {hasChildren && (
            isExpanded ? <ExpandLess sx={{ color: 'rgba(255,255,255,0.6)' }} /> : <ExpandMore sx={{ color: 'rgba(255,255,255,0.6)' }} />
          )}
        </MenuItemButton>

        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children.map(child => renderMenuItem(child, level + 1, menuId))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  // Drawer Content
  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo Section */}
      <LogoContainer collapsed={collapsed}>
        <Avatar
          sx={{
            width: collapsed ? 40 : 48,
            height: collapsed ? 40 : 48,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontSize: collapsed ? 18 : 20,
            fontWeight: 700,
          }}
        >
          SA
        </Avatar>
        {!collapsed && (
          <Box>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>
              AI Job Portal
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
              Super Administrator
            </Typography>
          </Box>
        )}
      </LogoContainer>

      {/* Menu Items */}
      <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', px: 0.5, py: 1 }}>
        <List component="nav" disablePadding>
          {menuConfig.map(item => renderMenuItem(item))}
        </List>
      </Box>

      {/* System Status Footer */}
      <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(0, 0, 0, 0.2)' }}>
        {!collapsed ? (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <StatusDot status="online" />
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                System Online
              </Typography>
            </Box>
            <Tooltip title={collapsed ? 'Expand' : 'Collapse'}>
              <IconButton size="small" onClick={handleDrawerToggle} sx={{ color: 'rgba(255,255,255,0.6)' }}>
                {collapsed ? <MenuIcon /> : <CloseIcon />}
              </IconButton>
            </Tooltip>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <StatusDot status="online" />
          </Box>
        )}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#1a1a26' }}>
      {/* App Bar */}
      <StyledAppBar position="fixed">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Left Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ color: '#fff' }}>
              <MenuIcon />
            </IconButton>

            {/* Search Box */}
            <SearchBox component="form" onSubmit={(e) => e.preventDefault()}>
              <SearchIconWrapper><SearchIcon /></SearchIconWrapper>
              <StyledInputBase
                placeholder="Search anything... (⌘K)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </SearchBox>
          </Box>

          {/* Right Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
              <IconButton onClick={() => setDarkMode(!darkMode)} sx={{ color: '#fff' }}>
                {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>

            <Tooltip title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}>
              <IconButton
                onClick={() => {
                  if (!document.fullscreenElement) {
                    document.documentElement.requestFullscreen();
                    setIsFullscreen(true);
                  } else {
                    document.exitFullscreen();
                    setIsFullscreen(false);
                  }
                }}
                sx={{ color: '#fff' }}
              >
                {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Help & Support">
              <IconButton sx={{ color: '#fff' }}><HelpIcon /></IconButton>
            </Tooltip>

            <Tooltip title="Notifications">
              <IconButton onClick={(e) => setNotificationAnchor(e.currentTarget)} sx={{ color: '#fff' }}>
                <Badge badgeContent={unreadCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Profile Menu */}
            <Box
              onClick={(e) => setProfileMenuAnchor(e.currentTarget)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                cursor: 'pointer',
                px: 2,
                py: 1,
                borderRadius: 2,
                '&:hover': { background: 'rgba(255,255,255,0.1)' },
              }}
            >
              <Avatar sx={{ width: 36, height: 36, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                SA
              </Avatar>
              {!isMobile && (
                <Box>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, lineHeight: 1.2 }}>
                    {user.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    {user.role}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Toolbar>
      </StyledAppBar>

      {/* Sidebar Drawer - Desktop */}
      {!isMobile && (
        <StyledDrawer variant="permanent" open collapsed={collapsed}>
          {drawerContent}
        </StyledDrawer>
      )}

      {/* Sidebar Drawer - Mobile */}
      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              background: 'linear-gradient(180deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* **NEW: Collapsed Menu Popover** */}
      <StyledPopover
        open={Boolean(popoverAnchor)}
        anchorEl={popoverAnchor}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        disableRestoreFocus
        sx={{
          pointerEvents: 'none',
          '& .MuiPopover-paper': {
            pointerEvents: 'auto',
          },
        }}
        onMouseLeave={handlePopoverClose}
      >
        {popoverContent && (
          <Box sx={{ p: 1 }}>
            {/* Popover Header */}
            <Box sx={{ px: 1, py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.1)', mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <popoverContent.icon sx={{ color: '#667eea', fontSize: 22 }} />
                <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>
                  {popoverContent.label}
                </Typography>
              </Box>
            </Box>

            {/* Popover Menu Items */}
            <List component="nav" disablePadding>
              {popoverContent.children?.map(child => renderPopoverMenuItem(child))}
            </List>
          </Box>
        )}
      </StyledPopover>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          transition: 'margin 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minHeight: 'calc(100vh - 64px)',
          animation: `${fadeIn} 0.3s ease-out`,
        }}
      >
        <Outlet />
      </Box>

      {/* Notification Menu */}
      <Menu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={() => setNotificationAnchor(null)}
        PaperProps={{
          sx: {
            mt: 1.5,
            width: 380,
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ color: '#fff' }}>Notifications</Typography>
        </Box>
        <List>
          {notifications.map((notif) => (
            <ListItem key={notif.id} sx={{ position: 'relative' }}>
              {notif.unread && <NotificationDot />}
              <ListItemText
                primary={<Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>{notif.title}</Typography>}
                secondary={
                  <>
                    <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{notif.message}</Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>{notif.time}</Typography>
                  </>
                }
              />
            </ListItem>
          ))}
        </List>
      </Menu>

      {/* Profile Menu */}
      <Menu
        anchorEl={profileMenuAnchor}
        open={Boolean(profileMenuAnchor)}
        onClose={() => setProfileMenuAnchor(null)}
        PaperProps={{
          sx: {
            mt: 1.5,
            width: 240,
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
          },
        }}
      >
        <MenuItem sx={{ color: '#fff' }}>
          <ListItemIcon><ProfileIcon sx={{ color: '#fff' }} /></ListItemIcon>
          My Profile
        </MenuItem>
        <MenuItem sx={{ color: '#fff' }}>
          <ListItemIcon><SettingsIcon sx={{ color: '#fff' }} /></ListItemIcon>
          Settings
        </MenuItem>
        <Divider />
        <MenuItem sx={{ color: '#ef4444' }} onClick={() => navigate('/login')}>
          <ListItemIcon><LogoutIcon sx={{ color: '#ef4444' }} /></ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default SuperAdminLayout;