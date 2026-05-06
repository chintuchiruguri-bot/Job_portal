/**
 * ============================================================
 * 🛡️ COMPLIANCE TRACKING - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive compliance monitoring system:
 * - Compliance score tracking (0-100%)
 * - Document expiry monitoring
 * - Regulatory requirements checklist
 * - Compliance status tracking
 * - Audit trail logging
 * - Expiry alerts (30/60/90 days)
 * - Document categories (Tax, Legal, Safety, Insurance)
 * - Renewal reminders
 * - Compliance history
 * - Bulk compliance actions
 * - Compliance reports
 * - Regulatory authority tracking
 * - Non-compliance penalties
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
  Tooltip,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Menu,
  MenuItem,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  LinearProgress,
  Badge,
  Tabs,
  Tab,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Business as BusinessIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Visibility as ViewIcon,
  Shield as ShieldIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Schedule as ScheduleIcon,
  Description as DocumentIcon,
  Upload as UploadIcon,
  Notifications as NotificationsIcon,
  History as HistoryIcon,
  Gavel as LegalIcon,
  AccountBalance as TaxIcon,
  HealthAndSafety as SafetyIcon,
  Security as SecurityIcon,
  LocalHospital as InsuranceIcon,
  Event as CalendarIcon,
  TrendingUp as TrendingUpIcon,
  Assessment as AssessmentIcon,
  Info as InfoIcon,
  VerifiedUser as VerifiedIcon,
  Report as ReportIcon,
} from '@mui/icons-material';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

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

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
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

const ComplianceBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    compliant: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    expiringSoon: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    expired: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    nonCompliant: { bg: 'rgba(127, 29, 29, 0.3)', border: '#7f1d1d', text: '#fca5a5' },
  };

  const colors = statusColors[status] || statusColors.compliant;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const ExpiryBadge = styled(Chip)(({ daysLeft }) => {
  let colors;
  if (daysLeft < 0) {
    colors = { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' };
  } else if (daysLeft <= 30) {
    colors = { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' };
  } else if (daysLeft <= 60) {
    colors = { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' };
  } else if (daysLeft <= 90) {
    colors = { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' };
  } else {
    colors = { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' };
  }

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

// ============================================================
// DOCUMENT CATEGORIES
// ============================================================

const documentCategories = [
  { id: 'tax', label: 'Tax Documents', icon: TaxIcon, color: '#667eea' },
  { id: 'legal', label: 'Legal Documents', icon: LegalIcon, color: '#8b5cf6' },
  { id: 'safety', label: 'Safety Certificates', icon: SafetyIcon, color: '#22c55e' },
  { id: 'insurance', label: 'Insurance Policies', icon: InsuranceIcon, color: '#3b82f6' },
  { id: 'security', label: 'Security Clearances', icon: SecurityIcon, color: '#f97316' },
  { id: 'other', label: 'Other Documents', icon: DocumentIcon, color: '#9ca3af' },
];

// ============================================================
// CHART COLORS
// ============================================================

const PIE_COLORS = ['#22c55e', '#fbbf24', '#f97316', '#ef4444'];

// ============================================================
// MOCK DATA - COMPANY COMPLIANCE
// ============================================================

const mockCompanyCompliance = [
  {
    id: 1,
    name: 'Tech Innovations Pvt Ltd',
    industry: 'IT & Software',
    complianceScore: 95,
    status: 'compliant',
    totalDocuments: 12,
    compliantDocuments: 12,
    expiringDocuments: 0,
    expiredDocuments: 0,
    lastAudit: '2024-01-15',
    nextAudit: '2024-04-15',
    documents: [
      { type: 'GST Certificate', category: 'tax', expiryDate: '2025-03-31', daysLeft: 95, status: 'compliant' },
      { type: 'Company Registration', category: 'legal', expiryDate: '2026-06-30', daysLeft: 551, status: 'compliant' },
      { type: 'Fire Safety Certificate', category: 'safety', expiryDate: '2024-12-31', daysLeft: 340, status: 'compliant' },
      { type: 'Liability Insurance', category: 'insurance', expiryDate: '2024-11-30', daysLeft: 309, status: 'compliant' },
    ],
    penalties: 0,
    warnings: 0,
  },
  {
    id: 2,
    name: 'Global Finance Solutions',
    industry: 'Finance & Banking',
    complianceScore: 100,
    status: 'compliant',
    totalDocuments: 15,
    compliantDocuments: 15,
    expiringDocuments: 0,
    expiredDocuments: 0,
    lastAudit: '2024-01-20',
    nextAudit: '2024-04-20',
    documents: [
      { type: 'GST Certificate', category: 'tax', expiryDate: '2025-03-31', daysLeft: 95, status: 'compliant' },
      { type: 'RBI License', category: 'legal', expiryDate: '2026-12-31', daysLeft: 735, status: 'compliant' },
      { type: 'SEBI Registration', category: 'legal', expiryDate: '2025-09-30', daysLeft: 278, status: 'compliant' },
      { type: 'Professional Indemnity', category: 'insurance', expiryDate: '2024-10-31', daysLeft: 279, status: 'compliant' },
    ],
    penalties: 0,
    warnings: 0,
  },
  {
    id: 4,
    name: 'Manufacturing Excellence Ltd',
    industry: 'Manufacturing',
    complianceScore: 78,
    status: 'expiringSoon',
    totalDocuments: 10,
    compliantDocuments: 7,
    expiringDocuments: 3,
    expiredDocuments: 0,
    lastAudit: '2023-12-10',
    nextAudit: '2024-03-10',
    documents: [
      { type: 'GST Certificate', category: 'tax', expiryDate: '2024-02-28', daysLeft: 33, status: 'expiringSoon' },
      { type: 'Factory License', category: 'legal', expiryDate: '2024-03-15', daysLeft: 49, status: 'expiringSoon' },
      { type: 'Pollution Control', category: 'safety', expiryDate: '2024-02-15', daysLeft: 20, status: 'expiringSoon' },
      { type: 'Workers Insurance', category: 'insurance', expiryDate: '2024-08-31', daysLeft: 218, status: 'compliant' },
    ],
    penalties: 0,
    warnings: 3,
  },
  {
    id: 6,
    name: 'E-Shop India',
    industry: 'E-commerce',
    complianceScore: 65,
    status: 'expired',
    totalDocuments: 8,
    compliantDocuments: 5,
    expiringDocuments: 1,
    expiredDocuments: 2,
    lastAudit: '2023-11-20',
    nextAudit: '2024-02-20',
    documents: [
      { type: 'GST Certificate', category: 'tax', expiryDate: '2024-01-15', daysLeft: -10, status: 'expired' },
      { type: 'E-commerce License', category: 'legal', expiryDate: '2024-01-20', daysLeft: -5, status: 'expired' },
      { type: 'Cyber Security Cert', category: 'security', expiryDate: '2024-03-31', daysLeft: 65, status: 'expiringSoon' },
      { type: 'Business Insurance', category: 'insurance', expiryDate: '2024-09-30', daysLeft: 248, status: 'compliant' },
    ],
    penalties: 2,
    warnings: 2,
  },
  {
    id: 10,
    name: 'Hospitality Services Ltd',
    industry: 'Hospitality',
    complianceScore: 55,
    status: 'nonCompliant',
    totalDocuments: 9,
    compliantDocuments: 4,
    expiringDocuments: 2,
    expiredDocuments: 3,
    lastAudit: '2023-10-15',
    nextAudit: '2024-01-15',
    documents: [
      { type: 'GST Certificate', category: 'tax', expiryDate: '2023-12-31', daysLeft: -25, status: 'expired' },
      { type: 'Tourism License', category: 'legal', expiryDate: '2024-01-10', daysLeft: -15, status: 'expired' },
      { type: 'Food Safety License', category: 'safety', expiryDate: '2023-12-15', daysLeft: -41, status: 'expired' },
      { type: 'Health & Safety', category: 'safety', expiryDate: '2024-02-28', daysLeft: 33, status: 'expiringSoon' },
      { type: 'Liability Insurance', category: 'insurance', expiryDate: '2024-03-15', daysLeft: 49, status: 'expiringSoon' },
    ],
    penalties: 3,
    warnings: 5,
  },
];

// Compliance overview data for charts
const complianceOverviewData = [
  { name: 'Compliant', value: 2, color: '#22c55e' },
  { name: 'Expiring Soon', value: 1, color: '#fbbf24' },
  { name: 'Expired', value: 1, color: '#f97316' },
  { name: 'Non-Compliant', value: 1, color: '#ef4444' },
];

const documentStatusData = [
  { category: 'Tax', compliant: 4, expiring: 1, expired: 0 },
  { category: 'Legal', compliant: 6, expiring: 2, expired: 2 },
  { category: 'Safety', compliant: 3, expiring: 2, expired: 1 },
  { category: 'Insurance', compliant: 5, expiring: 0, expired: 0 },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const compliant = companies.filter(c => c.status === 'compliant').length;
  const expiring = companies.filter(c => c.expiringDocuments > 0).length;
  const nonCompliant = companies.filter(c => c.status === 'nonCompliant' || c.status === 'expired').length;
  const avgScore = Math.round(companies.reduce((sum, c) => sum + c.complianceScore, 0) / total);
  const totalExpired = companies.reduce((sum, c) => sum + c.expiredDocuments, 0);
  const totalPenalties = companies.reduce((sum, c) => sum + c.penalties, 0);

  return { total, compliant, expiring, nonCompliant, avgScore, totalExpired, totalPenalties };
};

// ============================================================
// COMPLIANCE DETAILS DIALOG
// ============================================================

const ComplianceDetailsDialog = ({ open, onClose, company }) => {
  const [tabValue, setTabValue] = useState(0);

  if (!company) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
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
              <ShieldIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <ComplianceBadge
                  label={`${company.complianceScore}% Compliant`}
                  status={company.status}
                  size="small"
                />
                {company.expiredDocuments > 0 && (
                  <Badge badgeContent={company.expiredDocuments} color="error">
                    <Chip
                      label="Expired Docs"
                      size="small"
                      sx={{
                        bgcolor: 'rgba(239, 68, 68, 0.2)',
                        color: '#ef4444',
                        border: '1px solid #ef4444',
                        fontSize: '0.7rem',
                      }}
                    />
                  </Badge>
                )}
              </Box>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Alert for non-compliance */}
        {(company.status === 'expired' || company.status === 'nonCompliant') && (
          <Alert
            severity="error"
            icon={<ErrorIcon />}
            sx={{
              mb: 3,
              bgcolor: 'rgba(239, 68, 68, 0.1)',
              color: '#ef4444',
              border: '1px solid #ef4444',
              '& .MuiAlert-icon': { color: '#ef4444' },
            }}
          >
            <strong>Compliance Issue Detected!</strong> This company has {company.expiredDocuments} expired document(s) and {company.warnings} warning(s).
          </Alert>
        )}

        {company.status === 'expiringSoon' && (
          <Alert
            severity="warning"
            icon={<WarningIcon />}
            sx={{
              mb: 3,
              bgcolor: 'rgba(251, 191, 36, 0.1)',
              color: '#fbbf24',
              border: '1px solid #fbbf24',
              '& .MuiAlert-icon': { color: '#fbbf24' },
            }}
          >
            <strong>Expiry Warning!</strong> This company has {company.expiringDocuments} document(s) expiring within 90 days.
          </Alert>
        )}

        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 48 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Documents" />
          <Tab label="Audit Information" />
          <Tab label="Penalties & Warnings" />
        </Tabs>

        {/* Tab 1: Documents */}
        {tabValue === 0 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Compliance Score Breakdown
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: '#fff' }}>Overall Compliance</Typography>
                  <Typography variant="h5" sx={{ color: company.complianceScore >= 90 ? '#22c55e' : company.complianceScore >= 70 ? '#fbbf24' : '#ef4444', fontWeight: 700 }}>
                    {company.complianceScore}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={company.complianceScore}
                  sx={{
                    height: 12,
                    borderRadius: 6,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: company.complianceScore >= 90 ? '#22c55e' : company.complianceScore >= 70 ? '#fbbf24' : '#ef4444',
                      borderRadius: 6,
                    },
                  }}
                />
              </Box>

              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Compliant
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {company.compliantDocuments}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(251, 191, 36, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Expiring
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                      {company.expiringDocuments}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(239, 68, 68, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Expired
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#ef4444', fontWeight: 700 }}>
                      {company.expiredDocuments}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Total
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {company.totalDocuments}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Document Details
              </Typography>
              <List>
                {company.documents.map((doc, index) => {
                  const category = documentCategories.find(c => c.id === doc.category);
                  const CategoryIcon = category?.icon || DocumentIcon;

                  return (
                    <ListItem
                      key={index}
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.03)',
                        borderRadius: 2,
                        mb: 1,
                        border: `1px solid ${doc.status === 'expired' ? '#ef4444' : doc.status === 'expiringSoon' ? '#fbbf24' : '#22c55e'}20`,
                      }}
                    >
                      <CategoryIcon sx={{ color: category?.color, mr: 2, fontSize: 28 }} />
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                              {doc.type}
                            </Typography>
                            <Chip
                              label={category?.label}
                              size="small"
                              sx={{
                                bgcolor: `${category?.color}20`,
                                color: category?.color,
                                border: `1px solid ${category?.color}`,
                                fontSize: '0.65rem',
                                height: 20,
                              }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box sx={{ mt: 0.5 }}>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                              Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                            </Typography>
                            {doc.daysLeft < 0 && (
                              <Typography variant="caption" sx={{ color: '#ef4444', ml: 2 }}>
                                • Expired {Math.abs(doc.daysLeft)} days ago
                              </Typography>
                            )}
                            {doc.daysLeft >= 0 && doc.daysLeft <= 90 && (
                              <Typography variant="caption" sx={{ color: '#fbbf24', ml: 2 }}>
                                • Expires in {doc.daysLeft} days
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                      <ExpiryBadge
                        label={doc.daysLeft < 0 ? 'EXPIRED' : `${doc.daysLeft}d`}
                        daysLeft={doc.daysLeft}
                        size="small"
                      />
                    </ListItem>
                  );
                })}
              </List>
            </InfoCard>
          </Box>
        )}

        {/* Tab 2: Audit Information */}
        {tabValue === 1 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Audit Schedule
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <HistoryIcon sx={{ color: '#667eea' }} />
                      <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600 }}>
                        Last Audit
                      </Typography>
                    </Box>
                    <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {new Date(company.lastAudit).toLocaleDateString()}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      {Math.floor((new Date() - new Date(company.lastAudit)) / (1000 * 60 * 60 * 24))} days ago
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ p: 2, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CalendarIcon sx={{ color: '#22c55e' }} />
                      <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600 }}>
                        Next Audit
                      </Typography>
                    </Box>
                    <Typography variant="h5" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {new Date(company.nextAudit).toLocaleDateString()}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      in {Math.floor((new Date(company.nextAudit) - new Date()) / (1000 * 60 * 60 * 24))} days
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Compliance Checklist
              </Typography>
              <Stepper orientation="vertical">
                <Step active completed={company.complianceScore >= 90}>
                  <StepLabel
                    StepIconComponent={() => (
                      company.complianceScore >= 90 ? <CheckCircleIcon sx={{ color: '#22c55e' }} /> : <ErrorIcon sx={{ color: '#ef4444' }} />
                    )}
                  >
                    <Typography sx={{ color: '#fff' }}>All documents uploaded and valid</Typography>
                  </StepLabel>
                </Step>
                <Step active completed={company.expiredDocuments === 0}>
                  <StepLabel
                    StepIconComponent={() => (
                      company.expiredDocuments === 0 ? <CheckCircleIcon sx={{ color: '#22c55e' }} /> : <ErrorIcon sx={{ color: '#ef4444' }} />
                    )}
                  >
                    <Typography sx={{ color: '#fff' }}>No expired documents</Typography>
                  </StepLabel>
                </Step>
                <Step active completed={company.expiringDocuments === 0}>
                  <StepLabel
                    StepIconComponent={() => (
                      company.expiringDocuments === 0 ? <CheckCircleIcon sx={{ color: '#22c55e' }} /> : <WarningIcon sx={{ color: '#fbbf24' }} />
                    )}
                  >
                    <Typography sx={{ color: '#fff' }}>No documents expiring soon</Typography>
                  </StepLabel>
                </Step>
                <Step active completed={company.penalties === 0}>
                  <StepLabel
                    StepIconComponent={() => (
                      company.penalties === 0 ? <CheckCircleIcon sx={{ color: '#22c55e' }} /> : <ErrorIcon sx={{ color: '#ef4444' }} />
                    )}
                  >
                    <Typography sx={{ color: '#fff' }}>No outstanding penalties</Typography>
                  </StepLabel>
                </Step>
              </Stepper>
            </InfoCard>
          </Box>
        )}

        {/* Tab 3: Penalties & Warnings */}
        {tabValue === 2 && (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Penalties
                  </Typography>
                  {company.penalties > 0 ? (
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 80, height: 80 }}>
                          <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                            {company.penalties}
                          </Typography>
                        </Avatar>
                      </Box>
                      <Alert severity="error" sx={{ bgcolor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
                        This company has {company.penalties} active penalty/penalties for non-compliance.
                      </Alert>
                    </Box>
                  ) : (
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                        <CheckCircleIcon sx={{ fontSize: 80, color: '#22c55e' }} />
                      </Box>
                      <Alert severity="success" sx={{ bgcolor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
                        No penalties. Company is in good standing.
                      </Alert>
                    </Box>
                  )}
                </InfoCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Warnings
                  </Typography>
                  {company.warnings > 0 ? (
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 80, height: 80 }}>
                          <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                            {company.warnings}
                          </Typography>
                        </Avatar>
                      </Box>
                      <Alert severity="warning" sx={{ bgcolor: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24' }}>
                        This company has {company.warnings} active warning(s) for compliance issues.
                      </Alert>
                    </Box>
                  ) : (
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                        <CheckCircleIcon sx={{ fontSize: 80, color: '#22c55e' }} />
                      </Box>
                      <Alert severity="success" sx={{ bgcolor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
                        No warnings. Excellent compliance record.
                      </Alert>
                    </Box>
                  )}
                </InfoCard>
              </Grid>
            </Grid>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        {company.expiredDocuments > 0 && (
          <Button
            variant="outlined"
            startIcon={<NotificationsIcon />}
            sx={{
              borderColor: '#ef4444',
              color: '#ef4444',
              '&:hover': { borderColor: '#dc2626', background: 'rgba(239, 68, 68, 0.1)' },
            }}
          >
            Send Reminder
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const ComplianceTracking = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
  });

  const stats = calculateStats(mockCompanyCompliance);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockCompanyCompliance.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.status === 'compliant' && company.status !== 'compliant') return false;
      if (filters.status === 'expiring' && company.expiringDocuments === 0) return false;
      if (filters.status === 'expired' && company.expiredDocuments === 0) return false;

      return true;
    });
  }, [searchQuery, filters]);

  // Pagination
  const paginatedCompanies = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredCompanies.slice(start, start + rowsPerPage);
  }, [filteredCompanies, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedCompanies.map(c => c.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (company) => {
    setSelectedCompany(company);
    setDetailsDialogOpen(true);
  };

  const handleSendReminder = () => {
    console.log('Sending compliance reminder to selected companies:', selected);
    setSnackbar({
      open: true,
      message: `📧 Reminders sent to ${selected.length} companies`,
      severity: 'success'
    });
    setSelected([]);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredCompanies.length} compliance reports to ${format}`);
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
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Compliance
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.avgScore}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <ShieldIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Compliant
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.compliant}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Non-Compliant
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.nonCompliant}
                </Typography>
              </Box>
              <Badge badgeContent={stats.totalExpired} color="error">
                <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                  <ErrorIcon sx={{ color: '#ef4444', fontSize: 28 }} />
                </Avatar>
              </Badge>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Expiring Soon
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.expiring}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER CHARTS SECTION
  // ============================================================
  const renderCharts = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {/* Compliance Overview Pie Chart */}
      <Grid item xs={12} lg={6}>
        <DataCard>
          <CardContent>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Compliance Overview
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={complianceOverviewData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {complianceOverviewData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </CardContent>
        </DataCard>
      </Grid>

      {/* Document Status by Category */}
      <Grid item xs={12} lg={6}>
        <DataCard>
          <CardContent>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Document Status by Category
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart data={documentStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="category" stroke="#fff" />
                <YAxis stroke="#fff" />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                />
                <Legend />
                <Bar dataKey="compliant" fill="#22c55e" name="Compliant" />
                <Bar dataKey="expiring" fill="#fbbf24" name="Expiring" />
                <Bar dataKey="expired" fill="#ef4444" name="Expired" />
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </DataCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <SearchField
          placeholder="Search by company name, industry..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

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
              <DownloadIcon sx={{ mr: 1 }} /> Export to Excel
            </MenuItem>
            <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to CSV
            </MenuItem>
            <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to PDF
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Filters */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Compliance Status</InputLabel>
            <StyledSelect
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              label="Compliance Status"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Status</MenuItem>
              <MenuItem value="compliant" sx={{ color: '#fff' }}>Compliant</MenuItem>
              <MenuItem value="expiring" sx={{ color: '#fff' }}>Expiring Soon</MenuItem>
              <MenuItem value="expired" sx={{ color: '#fff' }}>Expired/Non-Compliant</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Document Category</InputLabel>
            <StyledSelect
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              label="Document Category"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Categories</MenuItem>
              {documentCategories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id} sx={{ color: '#fff' }}>
                  {cat.label}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>

      {selected.length > 0 && (
        <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2, border: '1px solid rgba(102, 126, 234, 0.3)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography sx={{ color: '#fff' }}>
              {selected.length} companies selected
            </Typography>
            <Button
              size="small"
              startIcon={<NotificationsIcon />}
              onClick={handleSendReminder}
              sx={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                color: '#fff',
                '&:hover': { background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
              }}
            >
              Send Compliance Reminder
            </Button>
          </Box>
        </Box>
      )}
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
                  checked={selected.length === paginatedCompanies.length && paginatedCompanies.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedCompanies.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Compliance Score</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Documents</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Issues</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCompanies.map((company) => (
              <TableRow key={company.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(company.id)}
                    onChange={() => handleSelectOne(company.id)}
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
                        {company.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {company.industry}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700 }}>
                        {company.complianceScore}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={company.complianceScore}
                      sx={{
                        height: 4,
                        borderRadius: 2,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: company.complianceScore >= 90 ? '#22c55e' : company.complianceScore >= 70 ? '#fbbf24' : '#ef4444',
                          borderRadius: 2,
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Chip
                      label={`${company.compliantDocuments}/${company.totalDocuments}`}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(34, 197, 94, 0.2)',
                        color: '#22c55e',
                        border: '1px solid #22c55e',
                        fontSize: '0.7rem',
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5, flexDirection: 'column' }}>
                    {company.expiredDocuments > 0 && (
                      <Chip
                        label={`${company.expiredDocuments} Expired`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(239, 68, 68, 0.2)',
                          color: '#ef4444',
                          border: '1px solid #ef4444',
                          fontSize: '0.65rem',
                        }}
                      />
                    )}
                    {company.expiringDocuments > 0 && (
                      <Chip
                        label={`${company.expiringDocuments} Expiring`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(251, 191, 36, 0.2)',
                          color: '#fbbf24',
                          border: '1px solid #fbbf24',
                          fontSize: '0.65rem',
                        }}
                      />
                    )}
                    {company.penalties > 0 && (
                      <Chip
                        label={`${company.penalties} Penalties`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(239, 68, 68, 0.2)',
                          color: '#ef4444',
                          border: '1px solid #ef4444',
                          fontSize: '0.65rem',
                        }}
                      />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <ComplianceBadge
                    label={
                      company.status === 'compliant' ? 'Compliant' :
                      company.status === 'expiringSoon' ? 'Expiring Soon' :
                      company.status === 'expired' ? 'Expired' : 'Non-Compliant'
                    }
                    status={company.status}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Tooltip title="View Details">
                    <ActionButton size="small" onClick={() => handleViewDetails(company)}>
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
        count={filteredCompanies.length}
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
        {paginatedCompanies.map((company) => (
          <Grid item xs={12} sm={6} md={4} key={company.id}>
            <GridCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Checkbox
                  checked={selected.includes(company.id)}
                  onChange={() => handleSelectOne(company.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <ComplianceBadge
                  label={`${company.complianceScore}%`}
                  status={company.status}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5 }}>
                  <ShieldIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
                  {company.industry}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Compliance Score
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={company.complianceScore}
                  sx={{
                    mt: 0.5,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: company.complianceScore >= 90 ? '#22c55e' : company.complianceScore >= 70 ? '#fbbf24' : '#ef4444',
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Grid container spacing={1} sx={{ mb: 2 }}>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Compliant
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {company.compliantDocuments}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(239, 68, 68, 0.1)', borderRadius: 1 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Expired
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#ef4444', fontWeight: 700 }}>
                      {company.expiredDocuments}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              {(company.penalties > 0 || company.warnings > 0) && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 2,
                    bgcolor: 'rgba(239, 68, 68, 0.1)',
                    color: '#ef4444',
                    fontSize: '0.75rem',
                    py: 0.5,
                  }}
                >
                  {company.penalties} penalties, {company.warnings} warnings
                </Alert>
              )}

              <Button
                fullWidth
                variant="contained"
                startIcon={<ViewIcon />}
                onClick={() => handleViewDetails(company)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                View Details
              </Button>
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredCompanies.length}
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
          Compliance Tracking
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Monitor regulatory compliance and document expiry
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Charts Section */}
      {renderCharts()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Compliance Details Dialog */}
      <ComplianceDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        company={selectedCompany}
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
            background: {
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }[snackbar.severity],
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

export default ComplianceTracking;