/**
 * ============================================================
 * 💰 TAX CONFIGURATION - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive tax management system with:
 * - Regional tax rate configuration
 * - VAT/GST management
 * - Sales tax nexus tracking
 * - Tax exemption rules
 * - Reverse charge mechanism
 * - Digital services tax
 * - Tax ID validation
 * - Tax reporting
 * - Multi-jurisdiction support
 * - Automated tax calculations
 * - Compliance monitoring
 * - Tax filing integration
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Select, MenuItem, FormControl, InputLabel,
  InputAdornment, Accordion, AccordionSummary, AccordionDetails,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Receipt, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, Public, Language,
  CloudDownload, AttachMoney, AccountBalance, Assessment,
  Error as ErrorIcon, Warning, CheckCircle, Info, ExpandMore,
  Description, Flag, LocalOffer, BarChart, Security,
  Verified, Report, Calculate, Policy, Business,
  LocationOn, Gavel, Article, ShowChart,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;

const COLORS = {
  primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5', bg: 'rgba(99,102,241,0.08)' },
  secondary: { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed', bg: 'rgba(139,92,246,0.08)' },
  success: { main: '#10b981', light: '#34d399', dark: '#059669', bg: 'rgba(16,185,129,0.08)' },
  warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706', bg: 'rgba(245,158,11,0.08)' },
  error: { main: '#ef4444', light: '#f87171', dark: '#dc2626', bg: 'rgba(239,68,68,0.08)' },
  info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2', bg: 'rgba(6,182,212,0.08)' },
  text: { primary: '#0f172a', secondary: '#475569', tertiary: '#94a3b8' },
  background: { default: '#0a0a0f', paper: '#1a1a2e', secondary: '#16162a' },
  border: { main: 'rgba(255,255,255,0.1)', light: 'rgba(255,255,255,0.05)' },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
};

const RADIUS = { xs: 6, sm: 10, md: 14, lg: 18, xl: 24 };

// Styled Components
const PageContainer = styled(Box)({
  minHeight: '100vh',
  background: COLORS.background.default,
  padding: '24px 0',
});

const PageHeader = styled(Box)({
  background: `linear-gradient(135deg, ${COLORS.background.paper} 0%, ${COLORS.background.secondary} 100%)`,
  borderRadius: RADIUS.xl,
  padding: '32px',
  marginBottom: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const TaxCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
});

const RegionCard = styled(Paper)(({ active }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${active ? COLORS.primary.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-2px)',
  },
}));

const ComplianceCard = styled(Paper)(({ status }) => {
  const getStatusColor = () => {
    if (status === 'compliant') return COLORS.success.main;
    if (status === 'warning') return COLORS.warning.main;
    return COLORS.error.main;
  };

  return {
    background: COLORS.background.secondary,
    borderRadius: RADIUS.lg,
    padding: '20px',
    border: `2px solid ${getStatusColor()}`,
    transition: 'all 0.3s ease',
  };
});

const PrimaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  background: GRADIENTS.primary,
  color: '#fff',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 16px ${alpha(COLORS.primary.main, 0.3)}` },
});

const SecondaryButton = styled(Button)({
  borderRadius: RADIUS.md,
  padding: '10px 24px',
  fontWeight: 600,
  textTransform: 'none',
  color: '#fff',
  border: `2px solid ${COLORS.border.main}`,
  '&:hover': { borderColor: COLORS.primary.main, background: COLORS.primary.bg },
});

// Mock Tax Configuration Data
const TAX_REGIONS = [
  {
    id: 'us',
    name: 'United States',
    flag: '🇺🇸',
    taxType: 'Sales Tax',
    nexusStates: 8,
    averageRate: 7.25,
    totalCollected: 89234,
    transactionCount: 8234,
    compliance: 'compliant',
    autoCalculation: true,
    lastUpdated: '2024-12-28',
  },
  {
    id: 'eu',
    name: 'European Union',
    flag: '🇪🇺',
    taxType: 'VAT',
    nexusStates: 27,
    averageRate: 21.0,
    totalCollected: 156789,
    transactionCount: 5678,
    compliance: 'compliant',
    autoCalculation: true,
    lastUpdated: '2024-12-28',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    taxType: 'VAT',
    nexusStates: 1,
    averageRate: 20.0,
    totalCollected: 45678,
    transactionCount: 2345,
    compliance: 'compliant',
    autoCalculation: true,
    lastUpdated: '2024-12-27',
  },
  {
    id: 'ca',
    name: 'Canada',
    flag: '🇨🇦',
    taxType: 'GST/HST',
    nexusStates: 13,
    averageRate: 12.0,
    totalCollected: 34567,
    transactionCount: 2567,
    compliance: 'compliant',
    autoCalculation: true,
    lastUpdated: '2024-12-27',
  },
  {
    id: 'au',
    name: 'Australia',
    flag: '🇦🇺',
    taxType: 'GST',
    nexusStates: 8,
    averageRate: 10.0,
    totalCollected: 23456,
    transactionCount: 1567,
    compliance: 'compliant',
    autoCalculation: true,
    lastUpdated: '2024-12-26',
  },
  {
    id: 'in',
    name: 'India',
    flag: '🇮🇳',
    taxType: 'GST',
    nexusStates: 36,
    averageRate: 18.0,
    totalCollected: 67890,
    transactionCount: 3456,
    compliance: 'warning',
    autoCalculation: true,
    lastUpdated: '2024-12-25',
  },
];

const TAX_RATES = [
  {
    country: 'United States',
    code: 'US',
    flag: '🇺🇸',
    state: 'California',
    taxType: 'Sales Tax',
    rate: 7.25,
    stateRate: 6.00,
    localRate: 1.25,
    applicableTo: 'Digital Services',
    threshold: 500000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'United States',
    code: 'US',
    flag: '🇺🇸',
    state: 'New York',
    taxType: 'Sales Tax',
    rate: 8.875,
    stateRate: 4.00,
    localRate: 4.875,
    applicableTo: 'Digital Services',
    threshold: 500000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'Germany',
    code: 'DE',
    flag: '🇩🇪',
    state: 'N/A',
    taxType: 'VAT',
    rate: 19.0,
    stateRate: 19.0,
    localRate: 0,
    applicableTo: 'All Services',
    threshold: 10000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'United Kingdom',
    code: 'GB',
    flag: '🇬🇧',
    state: 'N/A',
    taxType: 'VAT',
    rate: 20.0,
    stateRate: 20.0,
    localRate: 0,
    applicableTo: 'All Services',
    threshold: 85000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'France',
    code: 'FR',
    flag: '🇫🇷',
    state: 'N/A',
    taxType: 'VAT',
    rate: 20.0,
    stateRate: 20.0,
    localRate: 0,
    applicableTo: 'All Services',
    threshold: 10000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'Canada',
    code: 'CA',
    flag: '🇨🇦',
    state: 'Ontario',
    taxType: 'HST',
    rate: 13.0,
    stateRate: 13.0,
    localRate: 0,
    applicableTo: 'All Services',
    threshold: 30000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'Australia',
    code: 'AU',
    flag: '🇦🇺',
    state: 'N/A',
    taxType: 'GST',
    rate: 10.0,
    stateRate: 10.0,
    localRate: 0,
    applicableTo: 'All Services',
    threshold: 75000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
  {
    country: 'India',
    code: 'IN',
    flag: '🇮🇳',
    state: 'Maharashtra',
    taxType: 'GST',
    rate: 18.0,
    stateRate: 9.0,
    localRate: 9.0,
    applicableTo: 'Digital Services',
    threshold: 2000000,
    effectiveDate: '2024-01-01',
    status: 'active',
  },
];

const EXEMPTIONS = [
  {
    id: 'exempt-1',
    name: 'Non-Profit Organizations',
    description: 'Tax exempt for registered non-profit entities',
    type: 'Organization Type',
    applicableRegions: ['US', 'EU', 'CA'],
    requiresVerification: true,
    documentRequired: 'Tax Exemption Certificate',
    activeCustomers: 234,
    status: 'active',
  },
  {
    id: 'exempt-2',
    name: 'Educational Institutions',
    description: 'Tax exempt for accredited educational organizations',
    type: 'Organization Type',
    applicableRegions: ['US', 'UK', 'CA'],
    requiresVerification: true,
    documentRequired: 'Education Accreditation',
    activeCustomers: 456,
    status: 'active',
  },
  {
    id: 'exempt-3',
    name: 'Government Agencies',
    description: 'Tax exempt for government entities',
    type: 'Organization Type',
    applicableRegions: ['US', 'EU', 'UK', 'CA', 'AU'],
    requiresVerification: true,
    documentRequired: 'Government ID',
    activeCustomers: 89,
    status: 'active',
  },
  {
    id: 'exempt-4',
    name: 'Resellers',
    description: 'Tax exempt for verified resellers',
    type: 'Business Model',
    applicableRegions: ['US'],
    requiresVerification: true,
    documentRequired: 'Resale Certificate',
    activeCustomers: 123,
    status: 'active',
  },
];

const COMPLIANCE_CHECKLIST = [
  {
    category: 'Registration & Licensing',
    items: [
      { item: 'Tax registration in all nexus jurisdictions', status: 'complete' },
      { item: 'Valid tax identification numbers', status: 'complete' },
      { item: 'Business licenses current', status: 'complete' },
      { item: 'Nexus determination documented', status: 'complete' },
    ],
  },
  {
    category: 'Tax Collection',
    items: [
      { item: 'Automated tax calculation enabled', status: 'complete' },
      { item: 'Correct tax rates configured', status: 'complete' },
      { item: 'Product taxability rules defined', status: 'complete' },
      { item: 'Exemption management system active', status: 'complete' },
    ],
  },
  {
    category: 'Reporting & Filing',
    items: [
      { item: 'Monthly tax reports generated', status: 'complete' },
      { item: 'Quarterly filings up to date', status: 'complete' },
      { item: 'Annual reconciliation completed', status: 'in-progress' },
      { item: 'Audit trail maintained', status: 'complete' },
    ],
  },
  {
    category: 'Documentation',
    items: [
      { item: 'Exemption certificates on file', status: 'complete' },
      { item: 'Transaction records archived', status: 'complete' },
      { item: 'Tax policy documentation current', status: 'complete' },
      { item: 'Customer tax IDs validated', status: 'in-progress' },
    ],
  },
];

const TAX_ANALYTICS = {
  totalTaxCollected: 417614,
  averageTaxRate: 14.8,
  transactionCount: 24081,
  exemptTransactions: 902,
  nexusJurisdictions: 93,
  complianceScore: 96,
  pendingReturns: 3,
  overdueReturns: 0,
};

const REVERSE_CHARGE_RULES = [
  {
    id: 'rc-1',
    name: 'EU B2B Services',
    description: 'Reverse charge applies for B2B digital services in EU',
    region: 'EU',
    condition: 'Valid VAT ID provided',
    taxShift: 'From Supplier to Customer',
    status: 'active',
  },
  {
    id: 'rc-2',
    name: 'UK B2B Services',
    description: 'Reverse charge for B2B services post-Brexit',
    region: 'UK',
    condition: 'Valid UK VAT ID',
    taxShift: 'From Supplier to Customer',
    status: 'active',
  },
];

// Main Component
const TaxConfiguration = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedRate, setSelectedRate] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [rateDialogOpen, setRateDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Tax configuration saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditRegion = (region) => {
    setSelectedRegion(region);
    setEditDialogOpen(true);
  };

  const handleEditRate = (rate) => {
    setSelectedRate(rate);
    setRateDialogOpen(true);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting tax data...', severity: 'info' });
  };

  const handleSyncRates = () => {
    setSnackbar({ open: true, message: 'Syncing tax rates from external service...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Tax rates updated', severity: 'success' });
    }, 2000);
  };

  const compliancePercentage = useMemo(() => {
    const allItems = COMPLIANCE_CHECKLIST.flatMap(cat => cat.items);
    const completedItems = allItems.filter(item => item.status === 'complete').length;
    return Math.round((completedItems / allItems.length) * 100);
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Receipt sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Tax Configuration
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage tax rates, compliance, and reporting
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleSyncRates}>
                  Sync Rates
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Tax Analytics Overview */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <TaxCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Tax Collected
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  ${TAX_ANALYTICS.totalTaxCollected.toLocaleString()}
                </Typography>
              </Stack>
            </TaxCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <TaxCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Avg Tax Rate
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {TAX_ANALYTICS.averageTaxRate}%
                </Typography>
              </Stack>
            </TaxCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <TaxCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Nexus Jurisdictions
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {TAX_ANALYTICS.nexusJurisdictions}
                </Typography>
              </Stack>
            </TaxCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <TaxCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Compliance Score
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.8rem' }}>
                  {TAX_ANALYTICS.complianceScore}%
                </Typography>
              </Stack>
            </TaxCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <GlassCard sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            sx={{
              borderBottom: `1px solid ${COLORS.border.main}`,
              '& .MuiTab-root': { color: COLORS.text.tertiary, textTransform: 'none', fontWeight: 600 },
              '& .Mui-selected': { color: COLORS.primary.main },
            }}
          >
            <Tab label="Regional Overview" />
            <Tab label="Tax Rates" />
            <Tab label="Exemptions" />
            <Tab label="Compliance" />
            <Tab label="Reporting" />
          </Tabs>

          {/* Regional Overview Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Tax Regions
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    Add Region
                  </SecondaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {TAX_REGIONS.map((region, i) => (
                    <Grid item xs={12} md={6} key={region.id}>
                      <RegionCard 
                        onClick={() => handleEditRegion(region)}
                        sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 56, height: 56, background: COLORS.primary.bg, fontSize: '2rem' }}>
                              {region.flag}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                                {region.name}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Chip
                                  label={region.taxType}
                                  size="small"
                                  sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
                                />
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {region.nexusStates} jurisdictions
                                </Typography>
                              </Stack>
                            </Box>
                            <Chip
                              icon={region.compliance === 'compliant' ? <CheckCircle /> : <Warning />}
                              label={region.compliance}
                              sx={{
                                background: region.compliance === 'compliant' ? COLORS.success.bg : COLORS.warning.bg,
                                color: region.compliance === 'compliant' ? COLORS.success.main : COLORS.warning.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Avg Rate
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  {region.averageRate}%
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Collected
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  ${region.totalCollected.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Transactions
                                </Typography>
                                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  {region.transactionCount.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={3}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Auto-Calc
                                </Typography>
                                <Chip
                                  label={region.autoCalculation ? 'ON' : 'OFF'}
                                  size="small"
                                  sx={{
                                    background: region.autoCalculation ? COLORS.success.bg : COLORS.error.bg,
                                    color: region.autoCalculation ? COLORS.success.main : COLORS.error.main,
                                    fontWeight: 700,
                                    height: 24,
                                  }}
                                />
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Last updated: {region.lastUpdated}
                          </Typography>
                        </Stack>
                      </RegionCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Reverse Charge Rules */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Reverse Charge Mechanism
                  </Typography>
                  <Grid container spacing={2}>
                    {REVERSE_CHARGE_RULES.map((rule) => (
                      <Grid item xs={12} md={6} key={rule.id}>
                        <TaxCard>
                          <Stack spacing={2}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {rule.name}
                              </Typography>
                              <Chip
                                label={rule.status}
                                size="small"
                                sx={{
                                  background: COLORS.success.bg,
                                  color: COLORS.success.main,
                                  textTransform: 'capitalize',
                                }}
                              />
                            </Stack>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {rule.description}
                            </Typography>
                            <Stack direction="row" spacing={2}>
                              <Box>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Region
                                </Typography>
                                <Chip label={rule.region} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }} />
                              </Box>
                              <Box>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                  Condition
                                </Typography>
                                <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                                  {rule.condition}
                                </Typography>
                              </Box>
                            </Stack>
                          </Stack>
                        </TaxCard>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Tax Rates Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Tax Rate Configuration
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                      Export
                    </SecondaryButton>
                    <PrimaryButton startIcon={<Add />}>
                      Add Rate
                    </PrimaryButton>
                  </Stack>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Automatic Tax Calculation</AlertTitle>
                  Tax rates are automatically applied based on customer location and product type. Rates sync daily from tax authorities.
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Location</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Tax Type</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Total Rate</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Breakdown</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Threshold</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Effective Date</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {TAX_RATES.map((rate, i) => (
                        <TableRow 
                          key={i} 
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary, cursor: 'pointer' },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both`,
                          }}
                          onClick={() => handleEditRate(rate)}
                        >
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Typography sx={{ fontSize: '1.5rem' }}>{rate.flag}</Typography>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {rate.state !== 'N/A' ? `${rate.state}, ${rate.country}` : rate.country}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {rate.code}
                                </Typography>
                              </Box>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={rate.taxType}
                              size="small"
                              sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.2rem' }}>
                              {rate.rate}%
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Stack spacing={0.5}>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                State: {rate.stateRate}%
                              </Typography>
                              {rate.localRate > 0 && (
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  Local: {rate.localRate}%
                                </Typography>
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            ${rate.threshold.toLocaleString()}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {rate.effectiveDate}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={rate.status}
                              size="small"
                              sx={{
                                background: COLORS.success.bg,
                                color: COLORS.success.main,
                                textTransform: 'capitalize',
                                fontWeight: 700,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Edit">
                                <IconButton 
                                  size="small" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditRate(rate);
                                  }}
                                  sx={{ color: COLORS.primary.main }}
                                >
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                  <Delete sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Stack>
            </Box>
          )}

          {/* Exemptions Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Tax Exemptions
                  </Typography>
                  <PrimaryButton startIcon={<Add />}>
                    New Exemption
                  </PrimaryButton>
                </Stack>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Verification Required</AlertTitle>
                  All tax exemptions require valid documentation and periodic renewal. Expired exemptions are automatically deactivated.
                </Alert>

                <Grid container spacing={3}>
                  {EXEMPTIONS.map((exemption, i) => (
                    <Grid item xs={12} key={exemption.id}>
                      <TaxCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={4}>
                            <Stack spacing={1}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <LocalOffer sx={{ color: COLORS.warning.main, fontSize: 20 }} />
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {exemption.name}
                                </Typography>
                              </Stack>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {exemption.description}
                              </Typography>
                              <Chip
                                label={exemption.type}
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main, width: 'fit-content' }}
                              />
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Active Customers
                              </Typography>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                                {exemption.activeCustomers}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={6} md={2}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Verification
                              </Typography>
                              <Chip
                                icon={exemption.requiresVerification ? <Verified /> : <CheckCircle />}
                                label={exemption.requiresVerification ? 'Required' : 'Not Required'}
                                size="small"
                                sx={{
                                  background: exemption.requiresVerification ? COLORS.warning.bg : COLORS.success.bg,
                                  color: exemption.requiresVerification ? COLORS.warning.main : COLORS.success.main,
                                }}
                              />
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={3}>
                            <Stack spacing={0.5}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Applicable Regions
                              </Typography>
                              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                                {exemption.applicableRegions.map((region, idx) => (
                                  <Chip
                                    key={idx}
                                    label={region}
                                    size="small"
                                    sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }}
                                  />
                                ))}
                              </Stack>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} md={1}>
                            <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                              <Tooltip title="Edit">
                                <IconButton size="small" sx={{ color: COLORS.primary.main }}>
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" sx={{ color: COLORS.error.main }}>
                                  <Delete sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Grid>
                        </Grid>
                      </TaxCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Compliance Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Tax Compliance Status
                </Typography>

                {/* Overall Compliance */}
                <ComplianceCard status="compliant">
                  <Stack direction="row" spacing={3} alignItems="center">
                    <Avatar sx={{ width: 64, height: 64, background: GRADIENTS.success }}>
                      <CheckCircle sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem', mb: 0.5 }}>
                        {compliancePercentage}% Compliant
                      </Typography>
                      <Typography sx={{ color: COLORS.text.tertiary }}>
                        Meeting tax compliance requirements across all jurisdictions
                      </Typography>
                    </Box>
                    <Stack spacing={1} alignItems="flex-end">
                      <Chip
                        label={`${TAX_ANALYTICS.pendingReturns} Pending Returns`}
                        sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontWeight: 700 }}
                      />
                      <Chip
                        label={`${TAX_ANALYTICS.overdueReturns} Overdue`}
                        sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                      />
                    </Stack>
                  </Stack>
                </ComplianceCard>

                {/* Detailed Checklist */}
                {COMPLIANCE_CHECKLIST.map((category, i) => (
                  <Accordion 
                    key={i}
                    sx={{
                      background: COLORS.background.secondary,
                      border: `1px solid ${COLORS.border.main}`,
                      borderRadius: RADIUS.lg,
                      '&:before': { display: 'none' },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMore sx={{ color: '#fff' }} />}
                      sx={{
                        '& .MuiAccordionSummary-content': {
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        },
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {category.category}
                        </Typography>
                        <Chip
                          label={`${category.items.filter(i => i.status === 'complete').length}/${category.items.length}`}
                          size="small"
                          sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                        />
                      </Stack>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={1.5}>
                        {category.items.map((item, idx) => (
                          <Stack key={idx} direction="row" spacing={2} alignItems="center">
                            {item.status === 'complete' ? (
                              <CheckCircle sx={{ color: COLORS.success.main, fontSize: 20 }} />
                            ) : (
                              <Warning sx={{ color: COLORS.warning.main, fontSize: 20 }} />
                            )}
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', flex: 1 }}>
                              {item.item}
                            </Typography>
                            <Chip
                              label={item.status === 'complete' ? 'Complete' : 'In Progress'}
                              size="small"
                              sx={{
                                background: item.status === 'complete' ? COLORS.success.bg : COLORS.warning.bg,
                                color: item.status === 'complete' ? COLORS.success.main : COLORS.warning.main,
                                fontWeight: 600,
                              }}
                            />
                          </Stack>
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>
            </Box>
          )}

          {/* Reporting Tab */}
          {activeTab === 4 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Tax Reporting & Analytics
                </Typography>

                {/* Quick Stats */}
                <Grid container spacing={3}>
                  <Grid item xs={6} md={3}>
                    <TaxCard>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Total Transactions
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                          {TAX_ANALYTICS.transactionCount.toLocaleString()}
                        </Typography>
                      </Stack>
                    </TaxCard>
                  </Grid>

                  <Grid item xs={6} md={3}>
                    <TaxCard>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Exempt Transactions
                        </Typography>
                        <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '2rem' }}>
                          {TAX_ANALYTICS.exemptTransactions}
                        </Typography>
                      </Stack>
                    </TaxCard>
                  </Grid>

                  <Grid item xs={6} md={3}>
                    <TaxCard>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Effective Tax Rate
                        </Typography>
                        <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '2rem' }}>
                          {((TAX_ANALYTICS.totalTaxCollected / (TAX_ANALYTICS.transactionCount * 99)) * 100).toFixed(2)}%
                        </Typography>
                      </Stack>
                    </TaxCard>
                  </Grid>

                  <Grid item xs={6} md={3}>
                    <TaxCard>
                      <Stack spacing={1}>
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          Filing Deadline
                        </Typography>
                        <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '2rem' }}>
                          15 Days
                        </Typography>
                      </Stack>
                    </TaxCard>
                  </Grid>
                </Grid>

                {/* Report Types */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TaxCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Available Reports
                      </Typography>
                      <Stack spacing={2}>
                        {[
                          { name: 'Monthly Tax Summary', period: 'Last 30 days', icon: <BarChart /> },
                          { name: 'Quarterly Filing Report', period: 'Q4 2024', icon: <Assessment /> },
                          { name: 'Annual Reconciliation', period: 'Year 2024', icon: <ShowChart /> },
                          { name: 'Exemption Certificate Report', period: 'Current', icon: <Description /> },
                        ].map((report, i) => (
                          <Stack 
                            key={i}
                            direction="row" 
                            justifyContent="space-between" 
                            alignItems="center"
                            sx={{
                              p: 2,
                              background: COLORS.background.paper,
                              borderRadius: RADIUS.md,
                            }}
                          >
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar sx={{ width: 40, height: 40, background: COLORS.primary.bg, color: COLORS.primary.main }}>
                                {report.icon}
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {report.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {report.period}
                                </Typography>
                              </Box>
                            </Stack>
                            <IconButton sx={{ color: COLORS.primary.main }}>
                              <Download />
                            </IconButton>
                          </Stack>
                        ))}
                      </Stack>
                    </TaxCard>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TaxCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Tax by Region
                      </Typography>
                      <Stack spacing={2}>
                        {TAX_REGIONS.slice(0, 5).map((region) => (
                          <Box key={region.id}>
                            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography sx={{ fontSize: '1.2rem' }}>{region.flag}</Typography>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {region.name}
                                </Typography>
                              </Stack>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                                ${region.totalCollected.toLocaleString()}
                              </Typography>
                            </Stack>
                          </Box>
                        ))}
                      </Stack>
                    </TaxCard>
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Region Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          {selectedRegion && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Region: {selectedRegion.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Region Name"
                    defaultValue={selectedRegion.name}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <FormControl fullWidth>
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Tax Type</InputLabel>
                    <Select
                      defaultValue={selectedRegion.taxType}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      <MenuItem value="Sales Tax">Sales Tax</MenuItem>
                      <MenuItem value="VAT">VAT</MenuItem>
                      <MenuItem value="GST">GST</MenuItem>
                      <MenuItem value="GST/HST">GST/HST</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedRegion.autoCalculation}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Automatic Tax Calculation</Typography>}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setEditDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Region settings updated', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Edit Rate Dialog */}
        <Dialog
          open={rateDialogOpen}
          onClose={() => setRateDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              background: COLORS.background.paper,
              border: `1px solid ${COLORS.border.main}`,
              borderRadius: RADIUS.xl,
            },
          }}
        >
          {selectedRate && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Tax Rate: {selectedRate.state !== 'N/A' ? `${selectedRate.state}, ${selectedRate.country}` : selectedRate.country}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="State/Province Rate"
                        type="number"
                        defaultValue={selectedRate.stateRate}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">%</InputAdornment>,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        label="Local Rate"
                        type="number"
                        defaultValue={selectedRate.localRate}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">%</InputAdornment>,
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                  </Grid>

                  <TextField
                    label="Economic Nexus Threshold"
                    type="number"
                    defaultValue={selectedRate.threshold}
                    fullWidth
                    helperText="Annual revenue threshold for tax collection obligation"
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                      '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <TextField
                    label="Effective Date"
                    type="date"
                    defaultValue={selectedRate.effectiveDate}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setRateDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setRateDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Tax rate updated', severity: 'success' });
                  }}
                >
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default TaxConfiguration;