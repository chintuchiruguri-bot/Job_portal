/**
 * ============================================================
 * 🌍 REGIONAL PRICING - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive regional pricing management with:
 * - Geographic pricing zones
 * - Currency-specific pricing
 * - Purchasing power parity (PPP) adjustments
 * - Country/region overrides
 * - Exchange rate management
 * - Price localization
 * - Regional pricing analytics
 * - Automatic price updates
 * - Price comparison across regions
 * - Market-based pricing strategy
 * - Regional subscription metrics
 * - Conversion rate optimization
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
  InputAdornment, Slider,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Public, Save, Refresh, Visibility, Edit, Add, Delete,
  Download, Settings, Check, Cancel, TrendingUp, Language,
  CloudDownload, AttachMoney, Euro, CurrencyPound, CurrencyYen,
  Error as ErrorIcon, Warning, CheckCircle, Info, Flag,
  CompareArrows, Sync, Calculate, BarChart, PieChart,
  ShowChart, Map, LocationOn, AccountBalance, Percent,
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

const RegionCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-2px)',
  },
});

const CountryCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '16px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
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

// Mock Regional Pricing Data
const PRICING_REGIONS = [
  {
    id: 'north-america',
    name: 'North America',
    flag: '🇺🇸',
    baseCurrency: 'USD',
    countries: 3,
    subscribers: 12456,
    mrr: 432180,
    pppAdjustment: 1.0,
    exchangeRate: 1.0,
    autoUpdate: true,
    lastUpdated: '2024-12-28',
  },
  {
    id: 'europe',
    name: 'Europe',
    flag: '🇪🇺',
    baseCurrency: 'EUR',
    countries: 27,
    subscribers: 5678,
    mrr: 189234,
    pppAdjustment: 0.95,
    exchangeRate: 0.92,
    autoUpdate: true,
    lastUpdated: '2024-12-28',
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    baseCurrency: 'GBP',
    countries: 1,
    subscribers: 2345,
    mrr: 82145,
    pppAdjustment: 0.98,
    exchangeRate: 0.79,
    autoUpdate: true,
    lastUpdated: '2024-12-28',
  },
  {
    id: 'asia-pacific',
    name: 'Asia Pacific',
    flag: '🌏',
    baseCurrency: 'USD',
    countries: 15,
    subscribers: 8234,
    mrr: 234567,
    pppAdjustment: 0.75,
    exchangeRate: 1.0,
    autoUpdate: true,
    lastUpdated: '2024-12-27',
  },
  {
    id: 'latin-america',
    name: 'Latin America',
    flag: '🌎',
    baseCurrency: 'USD',
    countries: 12,
    subscribers: 3456,
    mrr: 67890,
    pppAdjustment: 0.65,
    exchangeRate: 1.0,
    autoUpdate: true,
    lastUpdated: '2024-12-27',
  },
  {
    id: 'middle-east',
    name: 'Middle East',
    flag: '🇦🇪',
    baseCurrency: 'USD',
    countries: 8,
    subscribers: 1234,
    mrr: 45678,
    pppAdjustment: 0.85,
    exchangeRate: 1.0,
    autoUpdate: true,
    lastUpdated: '2024-12-26',
  },
];

const COUNTRY_PRICING = [
  {
    country: 'United States',
    code: 'US',
    flag: '🇺🇸',
    currency: 'USD',
    region: 'north-america',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 99,
    adjustedPriceEnterprise: 499,
    pppIndex: 1.0,
    subscribers: 8234,
    conversionRate: 14.2,
    avgRevenue: 52.50,
  },
  {
    country: 'Canada',
    code: 'CA',
    flag: '🇨🇦',
    currency: 'CAD',
    region: 'north-america',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 135,
    adjustedPriceEnterprise: 680,
    pppIndex: 0.98,
    subscribers: 2567,
    conversionRate: 13.8,
    avgRevenue: 48.30,
  },
  {
    country: 'United Kingdom',
    code: 'GB',
    flag: '🇬🇧',
    currency: 'GBP',
    region: 'uk',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 79,
    adjustedPriceEnterprise: 399,
    pppIndex: 0.98,
    subscribers: 2345,
    conversionRate: 12.5,
    avgRevenue: 35.20,
  },
  {
    country: 'Germany',
    code: 'DE',
    flag: '🇩🇪',
    currency: 'EUR',
    region: 'europe',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 92,
    adjustedPriceEnterprise: 465,
    pppIndex: 0.95,
    subscribers: 1890,
    conversionRate: 11.8,
    avgRevenue: 33.40,
  },
  {
    country: 'France',
    code: 'FR',
    flag: '🇫🇷',
    currency: 'EUR',
    region: 'europe',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 92,
    adjustedPriceEnterprise: 465,
    pppIndex: 0.94,
    subscribers: 1456,
    conversionRate: 10.9,
    avgRevenue: 31.80,
  },
  {
    country: 'India',
    code: 'IN',
    flag: '🇮🇳',
    currency: 'INR',
    region: 'asia-pacific',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 3999,
    adjustedPriceEnterprise: 19999,
    pppIndex: 0.48,
    subscribers: 3456,
    conversionRate: 15.7,
    avgRevenue: 18.20,
  },
  {
    country: 'Brazil',
    code: 'BR',
    flag: '🇧🇷',
    currency: 'BRL',
    region: 'latin-america',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 320,
    adjustedPriceEnterprise: 1620,
    pppIndex: 0.62,
    subscribers: 1789,
    conversionRate: 13.4,
    avgRevenue: 26.50,
  },
  {
    country: 'Australia',
    code: 'AU',
    flag: '🇦🇺',
    currency: 'AUD',
    region: 'asia-pacific',
    basePriceFree: 0,
    basePricePro: 99,
    basePriceEnterprise: 499,
    adjustedPricePro: 145,
    adjustedPriceEnterprise: 735,
    pppIndex: 0.92,
    subscribers: 1567,
    conversionRate: 12.1,
    avgRevenue: 44.60,
  },
];

const EXCHANGE_RATES = [
  { currency: 'USD', rate: 1.0, symbol: '$', lastUpdated: '2024-12-28 14:30' },
  { currency: 'EUR', rate: 0.92, symbol: '€', lastUpdated: '2024-12-28 14:30' },
  { currency: 'GBP', rate: 0.79, symbol: '£', lastUpdated: '2024-12-28 14:30' },
  { currency: 'JPY', rate: 149.50, symbol: '¥', lastUpdated: '2024-12-28 14:30' },
  { currency: 'CAD', rate: 1.36, symbol: 'C$', lastUpdated: '2024-12-28 14:30' },
  { currency: 'AUD', rate: 1.47, symbol: 'A$', lastUpdated: '2024-12-28 14:30' },
  { currency: 'INR', rate: 83.20, symbol: '₹', lastUpdated: '2024-12-28 14:30' },
  { currency: 'BRL', rate: 5.15, symbol: 'R$', lastUpdated: '2024-12-28 14:30' },
];

const PPP_STRATEGIES = [
  {
    name: 'No Adjustment',
    description: 'Use base USD pricing for all regions',
    adjustment: 1.0,
    recommended: false,
  },
  {
    name: 'Conservative',
    description: 'Small adjustments (±10%) based on PPP',
    adjustment: 0.9,
    recommended: false,
  },
  {
    name: 'Moderate',
    description: 'Medium adjustments (±25%) based on PPP',
    adjustment: 0.75,
    recommended: true,
  },
  {
    name: 'Aggressive',
    description: 'Large adjustments (±50%) based on PPP',
    adjustment: 0.5,
    recommended: false,
  },
];

// Main Component
const RegionalPricing = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [countryDialogOpen, setCountryDialogOpen] = useState(false);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Regional pricing saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleEditRegion = (region) => {
    setSelectedRegion(region);
    setEditDialogOpen(true);
  };

  const handleEditCountry = (country) => {
    setSelectedCountry(country);
    setCountryDialogOpen(true);
  };

  const handleSyncRates = () => {
    setSnackbar({ open: true, message: 'Syncing exchange rates...', severity: 'info' });
    setTimeout(() => {
      setSnackbar({ open: true, message: 'Exchange rates updated', severity: 'success' });
    }, 2000);
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting regional pricing data...', severity: 'info' });
  };

  const totalMRR = PRICING_REGIONS.reduce((sum, region) => sum + region.mrr, 0);
  const totalSubscribers = PRICING_REGIONS.reduce((sum, region) => sum + region.subscribers, 0);

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <Public sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Regional Pricing
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage pricing across different geographic regions
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Sync />} onClick={handleSyncRates}>
                  Sync Rates
                </SecondaryButton>
                <PrimaryButton startIcon={<Save />} onClick={handleSave} disabled={!hasChanges}>
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Global Metrics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <RegionCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Regions
                </Typography>
                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                  {PRICING_REGIONS.length}
                </Typography>
              </Stack>
            </RegionCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <RegionCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total Countries
                </Typography>
                <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '2rem' }}>
                  {PRICING_REGIONS.reduce((sum, r) => sum + r.countries, 0)}
                </Typography>
              </Stack>
            </RegionCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <RegionCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Global Subscribers
                </Typography>
                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '2rem' }}>
                  {totalSubscribers.toLocaleString()}
                </Typography>
              </Stack>
            </RegionCard>
          </Grid>

          <Grid item xs={6} md={3}>
            <RegionCard>
              <Stack spacing={1}>
                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                  Total MRR
                </Typography>
                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '2rem' }}>
                  ${totalMRR.toLocaleString()}
                </Typography>
              </Stack>
            </RegionCard>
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
            <Tab label="Country Pricing" />
            <Tab label="Exchange Rates" />
            <Tab label="PPP Strategy" />
          </Tabs>

          {/* Regional Overview Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Pricing Regions
                  </Typography>
                  <SecondaryButton startIcon={<Add />}>
                    Add Region
                  </SecondaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {PRICING_REGIONS.map((region, i) => (
                    <Grid item xs={12} md={6} key={region.id}>
                      <RegionCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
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
                                  label={region.baseCurrency}
                                  size="small"
                                  sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, fontWeight: 700 }}
                                />
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                  {region.countries} countries
                                </Typography>
                              </Stack>
                            </Box>
                            <IconButton 
                              size="small" 
                              onClick={() => handleEditRegion(region)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              <Edit sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Stack>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Metrics */}
                          <Grid container spacing={2}>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Subscribers
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  {region.subscribers.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  Monthly Revenue
                                </Typography>
                                <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  ${region.mrr.toLocaleString()}
                                </Typography>
                              </Stack>
                            </Grid>
                            <Grid item xs={4}>
                              <Stack spacing={0.5}>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  % of Total
                                </Typography>
                                <Typography sx={{ color: COLORS.warning.main, fontWeight: 700, fontSize: '1.3rem' }}>
                                  {((region.mrr / totalMRR) * 100).toFixed(1)}%
                                </Typography>
                              </Stack>
                            </Grid>
                          </Grid>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          {/* Settings */}
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                PPP Adjustment
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {(region.pppAdjustment * 100).toFixed(0)}%
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Exchange Rate
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {region.exchangeRate.toFixed(4)}
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Auto-Update
                              </Typography>
                              <Chip
                                label={region.autoUpdate ? 'Enabled' : 'Disabled'}
                                size="small"
                                sx={{
                                  background: region.autoUpdate ? COLORS.success.bg : COLORS.error.bg,
                                  color: region.autoUpdate ? COLORS.success.main : COLORS.error.main,
                                  fontWeight: 700,
                                }}
                              />
                            </Stack>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Last updated: {region.lastUpdated}
                            </Typography>
                          </Stack>
                        </Stack>
                      </RegionCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Country Pricing Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Country-Specific Pricing
                  </Typography>
                  <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                    Export Pricing
                  </SecondaryButton>
                </Stack>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Country</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Currency</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Pro Price</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Enterprise Price</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>PPP Index</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Subscribers</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Conv. Rate</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {COUNTRY_PRICING.map((country, i) => (
                        <TableRow 
                          key={country.code} 
                          sx={{ 
                            '&:hover': { background: COLORS.background.secondary, cursor: 'pointer' },
                            animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both`,
                          }}
                          onClick={() => handleEditCountry(country)}
                        >
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Typography sx={{ fontSize: '1.5rem' }}>{country.flag}</Typography>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                  {country.country}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {country.code}
                                </Typography>
                              </Box>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={country.currency}
                              size="small"
                              sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontWeight: 700 }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {country.adjustedPricePro} {country.currency}
                          </TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>
                            {country.adjustedPriceEnterprise} {country.currency}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography sx={{ color: COLORS.warning.main, fontWeight: 600 }}>
                                {(country.pppIndex * 100).toFixed(0)}%
                              </Typography>
                              {country.pppIndex < 0.8 && (
                                <Chip
                                  label="Adjusted"
                                  size="small"
                                  sx={{ background: COLORS.warning.bg, color: COLORS.warning.main, fontSize: '0.7rem', height: 20 }}
                                />
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>
                            {country.subscribers.toLocaleString()}
                          </TableCell>
                          <TableCell sx={{ color: COLORS.success.main, fontWeight: 600 }}>
                            {country.conversionRate}%
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title="Edit">
                                <IconButton 
                                  size="small" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditCountry(country);
                                  }}
                                  sx={{ color: COLORS.primary.main }}
                                >
                                  <Edit sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="View Analytics">
                                <IconButton size="small" sx={{ color: COLORS.info.main }}>
                                  <BarChart sx={{ fontSize: 18 }} />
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

          {/* Exchange Rates Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Currency Exchange Rates
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Refresh />} onClick={handleSyncRates}>
                      Sync from API
                    </SecondaryButton>
                  </Stack>
                </Stack>

                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Automatic Updates</AlertTitle>
                  Exchange rates are automatically updated every 24 hours. Last update: {EXCHANGE_RATES[0].lastUpdated}
                </Alert>

                <Grid container spacing={3}>
                  {EXCHANGE_RATES.map((rate, i) => (
                    <Grid item xs={12} md={3} key={rate.currency}>
                      <RegionCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                              {rate.currency}
                            </Typography>
                            <Avatar sx={{ width: 40, height: 40, background: COLORS.primary.bg, color: COLORS.primary.main }}>
                              {rate.symbol}
                            </Avatar>
                          </Stack>

                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                              1 USD =
                            </Typography>
                            <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '2rem' }}>
                              {rate.rate.toFixed(4)}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {rate.currency}
                            </Typography>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Updated: {rate.lastUpdated}
                          </Typography>

                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              size="small"
                              startIcon={<Edit />}
                              sx={{ color: COLORS.primary.main, borderColor: COLORS.primary.main }}
                              variant="outlined"
                            >
                              Override
                            </Button>
                          </Stack>
                        </Stack>
                      </RegionCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Exchange Rate Settings */}
                <RegionCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Exchange Rate Settings
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <FormControlLabel
                        control={
                          <Switch
                            defaultChecked
                            onChange={() => setHasChanges(true)}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                            }}
                          />
                        }
                        label={<Typography sx={{ color: '#fff' }}>Auto-update exchange rates</Typography>}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControlLabel
                        control={
                          <Switch
                            defaultChecked
                            onChange={() => setHasChanges(true)}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                            }}
                          />
                        }
                        label={<Typography sx={{ color: '#fff' }}>Apply to active subscriptions</Typography>}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel sx={{ color: COLORS.text.tertiary }}>Update Frequency</InputLabel>
                        <Select
                          defaultValue="daily"
                          onChange={() => setHasChanges(true)}
                          sx={{
                            color: '#fff',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                            '& .MuiSvgIcon-root': { color: '#fff' },
                          }}
                        >
                          <MenuItem value="hourly">Hourly</MenuItem>
                          <MenuItem value="daily">Daily</MenuItem>
                          <MenuItem value="weekly">Weekly</MenuItem>
                          <MenuItem value="manual">Manual Only</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel sx={{ color: COLORS.text.tertiary }}>Exchange Rate Provider</InputLabel>
                        <Select
                          defaultValue="openexchange"
                          onChange={() => setHasChanges(true)}
                          sx={{
                            color: '#fff',
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                            '& .MuiSvgIcon-root': { color: '#fff' },
                          }}
                        >
                          <MenuItem value="openexchange">Open Exchange Rates</MenuItem>
                          <MenuItem value="currencylayer">CurrencyLayer</MenuItem>
                          <MenuItem value="fixer">Fixer.io</MenuItem>
                          <MenuItem value="custom">Custom API</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </RegionCard>
              </Stack>
            </Box>
          )}

          {/* PPP Strategy Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Purchasing Power Parity Strategy
                </Typography>

                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Price Adjustment Strategy</AlertTitle>
                  Adjust prices based on purchasing power parity to maximize conversions and revenue in different markets.
                </Alert>

                <Grid container spacing={3}>
                  {PPP_STRATEGIES.map((strategy, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <RegionCard 
                        sx={{ 
                          animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both`,
                          border: strategy.recommended ? `2px solid ${COLORS.primary.main}` : `1px solid ${COLORS.border.main}`,
                          position: 'relative',
                        }}
                      >
                        {strategy.recommended && (
                          <Chip
                            label="Recommended"
                            size="small"
                            sx={{
                              position: 'absolute',
                              top: 16,
                              right: 16,
                              background: COLORS.primary.main,
                              color: '#fff',
                              fontWeight: 700,
                            }}
                          />
                        )}
                        <Stack spacing={2}>
                          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                            {strategy.name}
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {strategy.description}
                          </Typography>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Example: $99 USD Base Price
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="baseline">
                              <Box>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  US Price
                                </Typography>
                                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                  $99
                                </Typography>
                              </Box>
                              <CompareArrows sx={{ color: COLORS.text.tertiary }} />
                              <Box>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  India Price (PPP 0.48)
                                </Typography>
                                <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                  ${(99 * (strategy.adjustment + 0.48 * (1 - strategy.adjustment))).toFixed(0)}
                                </Typography>
                              </Box>
                            </Stack>
                          </Box>

                          <Button
                            variant={strategy.recommended ? 'contained' : 'outlined'}
                            fullWidth
                            sx={{
                              background: strategy.recommended ? GRADIENTS.primary : 'transparent',
                              color: strategy.recommended ? '#fff' : COLORS.primary.main,
                              borderColor: COLORS.primary.main,
                            }}
                          >
                            {strategy.recommended ? 'Currently Active' : 'Apply Strategy'}
                          </Button>
                        </Stack>
                      </RegionCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Custom PPP Settings */}
                <RegionCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Custom PPP Configuration
                  </Typography>
                  <Stack spacing={3}>
                    <Box>
                      <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 2 }}>
                        Adjustment Factor: {50}%
                      </Typography>
                      <Slider
                        defaultValue={50}
                        onChange={() => setHasChanges(true)}
                        valueLabelDisplay="auto"
                        sx={{
                          color: COLORS.primary.main,
                          '& .MuiSlider-thumb': {
                            width: 20,
                            height: 20,
                          },
                        }}
                      />
                      <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          No Adjustment
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Full PPP
                        </Typography>
                      </Stack>
                    </Box>

                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Apply to new subscriptions</Typography>}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <FormControlLabel
                          control={
                            <Switch
                              defaultChecked={false}
                              onChange={() => setHasChanges(true)}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                              }}
                            />
                          }
                          label={<Typography sx={{ color: '#fff' }}>Grandfather existing subscribers</Typography>}
                        />
                      </Grid>
                    </Grid>
                  </Stack>
                </RegionCard>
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
                    <InputLabel sx={{ color: COLORS.text.tertiary }}>Base Currency</InputLabel>
                    <Select
                      defaultValue={selectedRegion.baseCurrency}
                      sx={{
                        color: '#fff',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: COLORS.border.main },
                        '& .MuiSvgIcon-root': { color: '#fff' },
                      }}
                    >
                      {EXCHANGE_RATES.map((rate) => (
                        <MenuItem key={rate.currency} value={rate.currency}>
                          {rate.currency}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <TextField
                    label="PPP Adjustment"
                    type="number"
                    defaultValue={selectedRegion.pppAdjustment}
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

                  <FormControlLabel
                    control={
                      <Switch
                        defaultChecked={selectedRegion.autoUpdate}
                        sx={{
                          '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main },
                          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.primary.main },
                        }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Auto-update prices</Typography>}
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

        {/* Edit Country Dialog */}
        <Dialog
          open={countryDialogOpen}
          onClose={() => setCountryDialogOpen(false)}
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
          {selectedCountry && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Pricing: {selectedCountry.country} {selectedCountry.flag}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        label="Pro Price"
                        type="number"
                        defaultValue={selectedCountry.adjustedPricePro}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">{selectedCountry.currency}</InputAdornment>,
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
                        label="Enterprise Price"
                        type="number"
                        defaultValue={selectedCountry.adjustedPriceEnterprise}
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">{selectedCountry.currency}</InputAdornment>,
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
                    label="PPP Index"
                    type="number"
                    defaultValue={selectedCountry.pppIndex}
                    fullWidth
                    helperText="Purchasing Power Parity index relative to USD"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                      '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                    <AlertTitle>Price Override</AlertTitle>
                    These custom prices will override automatic PPP calculations for this country.
                  </Alert>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setCountryDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setCountryDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Country pricing updated', severity: 'success' });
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

export default RegionalPricing;