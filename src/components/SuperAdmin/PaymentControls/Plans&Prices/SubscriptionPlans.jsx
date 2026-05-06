/**
 * ============================================================
 * 📋 SUBSCRIPTION PLANS - SUPER ADMIN PAYMENT CONTROL
 * ============================================================
 * Comprehensive plan management with:
 * - Active subscription plans overview
 * - Plan features and pricing
 * - Subscriber statistics
 * - Plan comparison
 * - Revenue by plan
 * - Plan performance metrics
 * - Feature matrix
 * - Usage limits
 * - Plan activation/deactivation
 * - Quick edit capabilities
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, FormControl, Select, MenuItem, Tabs, Tab, LinearProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  ToggleButtonGroup, ToggleButton, Badge, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemIcon, ListItemText, Collapse,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  CardMembership, TrendingUp, TrendingDown, CheckCircle, Star,
  Edit, Visibility, Add, Settings, ContentCopy, Delete,
  People, MonetizationOn, Assessment, Timeline, BarChart,
  EmojiEvents, WorkspacePremium, BusinessCenter, Verified,
  Check, Close, Remove, ExpandMore, ExpandLess, Info,
  CloudDownload, Refresh, CompareArrows, Speed, Storage,
  Psychology, VideoCameraFront, Groups, Support, Security,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const slideIn = keyframes`from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}`;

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
  warning: 'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  gold: 'linear-gradient(135deg, #f59e0b 0%, #eab308 100%)',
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
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
});

const StatCard = styled(Paper)(({ color = COLORS.primary.main }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    background: color,
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
  },
}));

const GlassCard = styled(Paper)({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  border: `1px solid ${COLORS.border.main}`,
  backdropFilter: 'blur(20px)',
  transition: 'all 0.3s ease',
});

const PlanCard = styled(Paper)(({ featured }) => ({
  background: COLORS.background.paper,
  borderRadius: RADIUS.xl,
  padding: '32px',
  border: featured ? `2px solid ${COLORS.warning.main}` : `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: `0 12px 32px ${alpha(COLORS.primary.main, 0.2)}`,
  },
}));

const TrendChip = styled(Chip)(({ trend }) => ({
  background: trend === 'up' ? alpha(COLORS.success.main, 0.15) : trend === 'down' ? alpha(COLORS.error.main, 0.15) : alpha(COLORS.info.main, 0.15),
  color: trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main,
  border: `1px solid ${trend === 'up' ? COLORS.success.main : trend === 'down' ? COLORS.error.main : COLORS.info.main}`,
  fontWeight: 700,
}));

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

// Mock Plans Data
const PLAN_METRICS = {
  totalPlans: { value: 4, active: 4, inactive: 0 },
  totalSubscribers: { value: 4622, change: 28.5, trend: 'up' },
  totalMRR: { value: 8380650, change: 24.8, trend: 'up' },
  avgRevenuePer: { value: 1813, change: 15.7, trend: 'up' },
};

const SUBSCRIPTION_PLANS = [
  {
    id: 'plan-001',
    name: 'Standard',
    tagline: 'Perfect for small teams',
    icon: <BusinessCenter />,
    price: {
      monthly: 2700,
      annual: 27000,
      currency: 'INR',
    },
    billingCycle: 'monthly',
    status: 'active',
    featured: false,
    color: COLORS.info.main,
    subscribers: {
      total: 1876,
      new: 234,
      renewed: 567,
      churned: 45,
      growth: 15.2,
    },
    revenue: {
      mrr: 1423150,
      arr: 17077800,
      percentage: 17.0,
    },
    features: [
      { name: 'AI Interviews', value: '50/month', included: true },
      { name: 'Video Recording', value: 'Unlimited', included: true },
      { name: 'Candidate Storage', value: '500', included: true },
      { name: 'Question Banks', value: 'Basic', included: true },
      { name: 'Analytics Dashboard', value: 'Basic', included: true },
      { name: 'Email Support', value: '48 hours', included: true },
      { name: 'Custom Branding', value: false, included: false },
      { name: 'API Access', value: false, included: false },
      { name: 'Dedicated Support', value: false, included: false },
      { name: 'Advanced Analytics', value: false, included: false },
    ],
    limits: {
      interviews: 50,
      storage: 500,
      users: 5,
      customQuestions: 100,
    },
  },
  {
    id: 'plan-002',
    name: 'Business',
    tagline: 'Ideal for growing companies',
    icon: <WorkspacePremium />,
    price: {
      monthly: 5000,
      annual: 50000,
      currency: 'INR',
    },
    billingCycle: 'monthly',
    status: 'active',
    featured: false,
    color: COLORS.success.main,
    subscribers: {
      total: 1245,
      new: 178,
      renewed: 445,
      churned: 32,
      growth: 18.9,
    },
    revenue: {
      mrr: 1900000,
      arr: 22800000,
      percentage: 22.7,
    },
    features: [
      { name: 'AI Interviews', value: '150/month', included: true },
      { name: 'Video Recording', value: 'Unlimited', included: true },
      { name: 'Candidate Storage', value: '2000', included: true },
      { name: 'Question Banks', value: 'Standard', included: true },
      { name: 'Analytics Dashboard', value: 'Advanced', included: true },
      { name: 'Email Support', value: '24 hours', included: true },
      { name: 'Custom Branding', value: 'Basic', included: true },
      { name: 'API Access', value: 'Limited', included: true },
      { name: 'Dedicated Support', value: false, included: false },
      { name: 'Advanced Analytics', value: false, included: false },
    ],
    limits: {
      interviews: 150,
      storage: 2000,
      users: 15,
      customQuestions: 500,
    },
  },
  {
    id: 'plan-003',
    name: 'Premium Plus',
    tagline: 'Advanced features for enterprises',
    icon: <Star />,
    price: {
      monthly: 12000,
      annual: 120000,
      currency: 'INR',
    },
    billingCycle: 'monthly',
    status: 'active',
    featured: true,
    color: COLORS.warning.main,
    subscribers: {
      total: 934,
      new: 156,
      renewed: 389,
      churned: 28,
      growth: 24.8,
    },
    revenue: {
      mrr: 3120000,
      arr: 37440000,
      percentage: 37.2,
    },
    features: [
      { name: 'AI Interviews', value: '500/month', included: true },
      { name: 'Video Recording', value: 'Unlimited', included: true },
      { name: 'Candidate Storage', value: '10000', included: true },
      { name: 'Question Banks', value: 'Premium', included: true },
      { name: 'Analytics Dashboard', value: 'Premium', included: true },
      { name: 'Email Support', value: '12 hours', included: true },
      { name: 'Custom Branding', value: 'Full', included: true },
      { name: 'API Access', value: 'Full', included: true },
      { name: 'Dedicated Support', value: 'Business Hours', included: true },
      { name: 'Advanced Analytics', value: true, included: true },
    ],
    limits: {
      interviews: 500,
      storage: 10000,
      users: 50,
      customQuestions: 2000,
    },
  },
  {
    id: 'plan-004',
    name: 'Enterprise Pro',
    tagline: 'Ultimate solution for large organizations',
    icon: <EmojiEvents />,
    price: {
      monthly: 25000,
      annual: 250000,
      currency: 'INR',
    },
    billingCycle: 'monthly',
    status: 'active',
    featured: false,
    color: COLORS.primary.main,
    subscribers: {
      total: 567,
      new: 89,
      renewed: 267,
      churned: 15,
      growth: 32.5,
    },
    revenue: {
      mrr: 3937500,
      arr: 47250000,
      percentage: 47.0,
    },
    features: [
      { name: 'AI Interviews', value: 'Unlimited', included: true },
      { name: 'Video Recording', value: 'Unlimited', included: true },
      { name: 'Candidate Storage', value: 'Unlimited', included: true },
      { name: 'Question Banks', value: 'Enterprise', included: true },
      { name: 'Analytics Dashboard', value: 'Enterprise', included: true },
      { name: 'Email Support', value: '4 hours', included: true },
      { name: 'Custom Branding', value: 'White Label', included: true },
      { name: 'API Access', value: 'Unlimited', included: true },
      { name: 'Dedicated Support', value: '24/7', included: true },
      { name: 'Advanced Analytics', value: true, included: true },
    ],
    limits: {
      interviews: -1, // unlimited
      storage: -1, // unlimited
      users: -1, // unlimited
      customQuestions: -1, // unlimited
    },
  },
];

const FEATURE_COMPARISON = [
  { category: 'AI Interviews', features: [
    { name: 'Monthly Interviews', standard: '50', business: '150', premium: '500', enterprise: 'Unlimited' },
    { name: 'AI Question Generation', standard: true, business: true, premium: true, enterprise: true },
    { name: 'Adaptive Difficulty', standard: false, business: true, premium: true, enterprise: true },
    { name: 'Multi-language Support', standard: false, business: false, premium: true, enterprise: true },
  ]},
  { category: 'Storage & Data', features: [
    { name: 'Candidate Storage', standard: '500', business: '2000', premium: '10000', enterprise: 'Unlimited' },
    { name: 'Video Storage', standard: '50 GB', business: '200 GB', premium: '1 TB', enterprise: 'Unlimited' },
    { name: 'Data Retention', standard: '6 months', business: '1 year', premium: '2 years', enterprise: 'Unlimited' },
  ]},
  { category: 'Analytics & Reporting', features: [
    { name: 'Basic Analytics', standard: true, business: true, premium: true, enterprise: true },
    { name: 'Advanced Reports', standard: false, business: true, premium: true, enterprise: true },
    { name: 'Custom Dashboards', standard: false, business: false, premium: true, enterprise: true },
    { name: 'API Analytics', standard: false, business: false, premium: true, enterprise: true },
  ]},
  { category: 'Support', features: [
    { name: 'Email Support', standard: '48h', business: '24h', premium: '12h', enterprise: '4h' },
    { name: 'Phone Support', standard: false, business: false, premium: true, enterprise: true },
    { name: 'Dedicated Manager', standard: false, business: false, premium: false, enterprise: true },
    { name: 'Priority Support', standard: false, business: false, premium: true, enterprise: true },
  ]},
];

// Main Component
const SubscriptionPlans = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [comparisonExpanded, setComparisonExpanded] = useState({});

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting plans data...', severity: 'info' });
  };

  const handleRefresh = () => {
    setSnackbar({ open: true, message: 'Plans data refreshed', severity: 'success' });
  };

  const handleViewDetails = (plan) => {
    setSelectedPlan(plan);
    setDetailsDialogOpen(true);
  };

  const toggleComparison = (category) => {
    setComparisonExpanded(prev => ({...prev, [category]: !prev[category]}));
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Page Header */}
        <PageHeader sx={{ animation: `${fadeIn} 0.5s ease-out` }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, background: GRADIENTS.primary }}>
                  <CardMembership sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Subscription Plans
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage pricing plans and subscription tiers
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Refresh />} onClick={handleRefresh}>
                  Refresh
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />}>
                  New Plan
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Summary Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Total Plans', 
              value: PLAN_METRICS.totalPlans.value,
              subtext: `${PLAN_METRICS.totalPlans.active} Active`,
              icon: <CardMembership />, 
              color: COLORS.primary.main,
            },
            { 
              label: 'Total Subscribers', 
              data: PLAN_METRICS.totalSubscribers, 
              icon: <People />, 
              color: COLORS.success.main,
            },
            { 
              label: 'Total MRR', 
              data: PLAN_METRICS.totalMRR, 
              icon: <MonetizationOn />, 
              color: COLORS.warning.main,
              format: 'currency',
            },
            { 
              label: 'Avg Revenue/Subscriber', 
              data: PLAN_METRICS.avgRevenuePer, 
              icon: <Assessment />, 
              color: COLORS.info.main,
              format: 'currency',
            },
          ].map((metric, i) => (
            <Grid item xs={6} md={3} key={i}>
              <StatCard color={metric.color} sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Avatar sx={{ width: 48, height: 48, background: alpha(metric.color, 0.15), color: metric.color }}>
                    {metric.icon}
                  </Avatar>
                  {metric.data && (
                    <TrendChip 
                      label={`${metric.data.change > 0 ? '+' : ''}${metric.data.change}%`}
                      trend={metric.data.trend}
                      size="small"
                    />
                  )}
                </Stack>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                  {metric.format === 'currency' && metric.data ? 
                    `₹${(metric.data.value / 1000000).toFixed(1)}M` :
                   metric.format === 'currency' && metric.value ?
                    `₹${metric.value}` :
                   metric.data?.value || metric.value}
                </Typography>
                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                  {metric.label}
                </Typography>
                {metric.subtext && (
                  <Typography variant="caption" sx={{ color: COLORS.success.main, display: 'block', mt: 0.5 }}>
                    {metric.subtext}
                  </Typography>
                )}
              </StatCard>
            </Grid>
          ))}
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
            <Tab label="All Plans" />
            <Tab label="Feature Comparison" />
            <Tab label="Performance" />
          </Tabs>

          {/* All Plans Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {SUBSCRIPTION_PLANS.map((plan, i) => (
                  <Grid item xs={12} md={6} lg={3} key={plan.id}>
                    <PlanCard 
                      featured={plan.featured}
                      sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}
                    >
                      {plan.featured && (
                        <Chip 
                          label="Most Popular"
                          icon={<Star />}
                          sx={{ 
                            position: 'absolute',
                            top: 16,
                            right: 16,
                            background: GRADIENTS.gold,
                            color: '#fff',
                            fontWeight: 700,
                          }}
                        />
                      )}

                      <Stack spacing={3}>
                        {/* Plan Header */}
                        <Box>
                          <Avatar sx={{ 
                            width: 64, 
                            height: 64, 
                            background: alpha(plan.color, 0.15), 
                            color: plan.color,
                            mb: 2,
                          }}>
                            {plan.icon}
                          </Avatar>
                          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                            {plan.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {plan.tagline}
                          </Typography>
                        </Box>

                        {/* Pricing */}
                        <Box>
                          <Stack direction="row" alignItems="baseline" spacing={1}>
                            <Typography variant="h3" sx={{ color: plan.color, fontWeight: 700 }}>
                              ₹{(plan.price.monthly / 1000).toFixed(1)}K
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              /month
                            </Typography>
                          </Stack>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            ₹{(plan.price.annual / 1000).toFixed(0)}K billed annually
                          </Typography>
                        </Box>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        {/* Subscribers & Revenue */}
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                                Subscribers
                              </Typography>
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                                {plan.subscribers.total}
                              </Typography>
                              <TrendChip 
                                label={`+${plan.subscribers.growth}%`}
                                trend="up"
                                size="small"
                                sx={{ mt: 0.5 }}
                              />
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                                MRR
                              </Typography>
                              <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1rem' }}>
                                ₹{(plan.revenue.mrr / 1000000).toFixed(1)}M
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mt: 0.5 }}>
                                {plan.revenue.percentage}% of total
                              </Typography>
                            </Paper>
                          </Grid>
                        </Grid>

                        {/* Top Features */}
                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1.5 }}>
                            Key Features
                          </Typography>
                          <Stack spacing={1}>
                            {plan.features.slice(0, 4).map((feature, idx) => (
                              <Stack key={idx} direction="row" spacing={1} alignItems="center">
                                <Check sx={{ fontSize: 16, color: plan.color }} />
                                <Typography variant="caption" sx={{ color: '#fff' }}>
                                  {feature.name}: <span style={{ color: plan.color }}>{typeof feature.value === 'boolean' ? (feature.value ? 'Yes' : 'No') : feature.value}</span>
                                </Typography>
                              </Stack>
                            ))}
                          </Stack>
                        </Box>

                        {/* Actions */}
                        <Stack spacing={1.5}>
                          <PrimaryButton 
                            startIcon={<Visibility />}
                            onClick={() => handleViewDetails(plan)}
                            fullWidth
                            sx={{ background: `linear-gradient(135deg, ${plan.color} 0%, ${alpha(plan.color, 0.7)} 100%)` }}
                          >
                            View Details
                          </PrimaryButton>
                          <Stack direction="row" spacing={1}>
                            <SecondaryButton 
                              startIcon={<Edit />}
                              size="small"
                              fullWidth
                            >
                              Edit
                            </SecondaryButton>
                            <SecondaryButton 
                              startIcon={<ContentCopy />}
                              size="small"
                              fullWidth
                            >
                              Clone
                            </SecondaryButton>
                          </Stack>
                        </Stack>

                        {/* Status */}
                        <Box sx={{ textAlign: 'center' }}>
                          <Chip 
                            label={plan.status}
                            size="small"
                            sx={{ 
                              background: plan.status === 'active' ? COLORS.success.bg : COLORS.error.bg,
                              color: plan.status === 'active' ? COLORS.success.main : COLORS.error.main,
                              textTransform: 'capitalize',
                              fontWeight: 700,
                            }}
                          />
                        </Box>
                      </Stack>
                    </PlanCard>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Feature Comparison Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Plan Feature Comparison
              </Typography>

              <Stack spacing={2}>
                {FEATURE_COMPARISON.map((category, i) => (
                  <GlassCard key={i}>
                    <Box 
                      sx={{ 
                        p: 2, 
                        cursor: 'pointer',
                        borderBottom: comparisonExpanded[category.category] ? `1px solid ${COLORS.border.main}` : 'none',
                      }}
                      onClick={() => toggleComparison(category.category)}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {category.category}
                        </Typography>
                        {comparisonExpanded[category.category] ? <ExpandLess sx={{ color: COLORS.text.tertiary }} /> : <ExpandMore sx={{ color: COLORS.text.tertiary }} />}
                      </Stack>
                    </Box>
                    <Collapse in={comparisonExpanded[category.category]}>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow sx={{ background: COLORS.background.secondary }}>
                              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Feature</TableCell>
                              <TableCell sx={{ color: COLORS.info.main, fontWeight: 700 }}>Standard</TableCell>
                              <TableCell sx={{ color: COLORS.success.main, fontWeight: 700 }}>Business</TableCell>
                              <TableCell sx={{ color: COLORS.warning.main, fontWeight: 700 }}>Premium Plus</TableCell>
                              <TableCell sx={{ color: COLORS.primary.main, fontWeight: 700 }}>Enterprise Pro</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {category.features.map((feature, idx) => (
                              <TableRow key={idx}>
                                <TableCell sx={{ color: '#fff' }}>{feature.name}</TableCell>
                                <TableCell>
                                  {typeof feature.standard === 'boolean' ? (
                                    feature.standard ? 
                                    <Check sx={{ color: COLORS.success.main }} /> : 
                                    <Close sx={{ color: COLORS.error.main }} />
                                  ) : (
                                    <Typography sx={{ color: '#fff' }}>{feature.standard}</Typography>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {typeof feature.business === 'boolean' ? (
                                    feature.business ? 
                                    <Check sx={{ color: COLORS.success.main }} /> : 
                                    <Close sx={{ color: COLORS.error.main }} />
                                  ) : (
                                    <Typography sx={{ color: '#fff' }}>{feature.business}</Typography>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {typeof feature.premium === 'boolean' ? (
                                    feature.premium ? 
                                    <Check sx={{ color: COLORS.success.main }} /> : 
                                    <Close sx={{ color: COLORS.error.main }} />
                                  ) : (
                                    <Typography sx={{ color: '#fff' }}>{feature.premium}</Typography>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {typeof feature.enterprise === 'boolean' ? (
                                    feature.enterprise ? 
                                    <Check sx={{ color: COLORS.success.main }} /> : 
                                    <Close sx={{ color: COLORS.error.main }} />
                                  ) : (
                                    <Typography sx={{ color: '#fff' }}>{feature.enterprise}</Typography>
                                  )}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Collapse>
                  </GlassCard>
                ))}
              </Stack>
            </Box>
          )}

          {/* Performance Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
                Plan Performance Metrics
              </Typography>

              <Grid container spacing={3}>
                {SUBSCRIPTION_PLANS.map((plan, i) => (
                  <Grid item xs={12} md={6} key={plan.id}>
                    <GlassCard sx={{ p: 3 }}>
                      <Stack spacing={2.5}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ width: 48, height: 48, background: alpha(plan.color, 0.15), color: plan.color }}>
                            {plan.icon}
                          </Avatar>
                          <Box>
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                              {plan.name}
                            </Typography>
                            <TrendChip 
                              label={`+${plan.subscribers.growth}% growth`}
                              trend="up"
                              size="small"
                            />
                          </Box>
                        </Stack>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Total Subscribers
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.3rem' }}>
                              {plan.subscribers.total}
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              New This Month
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700, fontSize: '1.3rem' }}>
                              +{plan.subscribers.new}
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Renewed
                            </Typography>
                            <Typography sx={{ color: COLORS.info.main, fontWeight: 700, fontSize: '1.3rem' }}>
                              {plan.subscribers.renewed}
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                              Churned
                            </Typography>
                            <Typography sx={{ color: COLORS.error.main, fontWeight: 700, fontSize: '1.3rem' }}>
                              {plan.subscribers.churned}
                            </Typography>
                          </Grid>
                        </Grid>

                        <Divider sx={{ borderColor: COLORS.border.main }} />

                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Monthly Recurring Revenue
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              ₹{(plan.revenue.mrr / 1000000).toFixed(2)}M
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={plan.revenue.percentage}
                            sx={{ 
                              height: 10, 
                              borderRadius: RADIUS.sm,
                              background: COLORS.background.secondary,
                              '& .MuiLinearProgress-bar': { background: plan.color },
                            }}
                          />
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mt: 0.5 }}>
                            {plan.revenue.percentage}% of total MRR
                          </Typography>
                        </Box>

                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Annual Recurring Revenue
                            </Typography>
                            <Typography sx={{ color: COLORS.primary.main, fontWeight: 700 }}>
                              ₹{(plan.revenue.arr / 1000000).toFixed(2)}M
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                    </GlassCard>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </GlassCard>

        {/* Plan Details Dialog */}
        <Dialog
          open={detailsDialogOpen}
          onClose={() => setDetailsDialogOpen(false)}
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
          {selectedPlan && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 48, height: 48, background: alpha(selectedPlan.color, 0.15), color: selectedPlan.color }}>
                    {selectedPlan.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      {selectedPlan.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                      {selectedPlan.tagline}
                    </Typography>
                  </Box>
                </Stack>
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {/* Pricing Info */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Pricing
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                          Monthly Price
                        </Typography>
                        <Typography sx={{ color: selectedPlan.color, fontWeight: 700, fontSize: '1.5rem' }}>
                          ₹{selectedPlan.price.monthly.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                          Annual Price
                        </Typography>
                        <Typography sx={{ color: selectedPlan.color, fontWeight: 700, fontSize: '1.5rem' }}>
                          ₹{selectedPlan.price.annual.toLocaleString()}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>

                  {/* All Features */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      All Features
                    </Typography>
                    <List>
                      {selectedPlan.features.map((feature, idx) => (
                        <ListItem key={idx} sx={{ px: 0 }}>
                          <ListItemIcon>
                            {feature.included ? 
                              <Check sx={{ color: COLORS.success.main }} /> : 
                              <Close sx={{ color: COLORS.error.main }} />
                            }
                          </ListItemIcon>
                          <ListItemText
                            primary={feature.name}
                            secondary={typeof feature.value === 'boolean' ? (feature.value ? 'Included' : 'Not included') : feature.value}
                            primaryTypographyProps={{ color: '#fff', fontWeight: 600 }}
                            secondaryTypographyProps={{ color: COLORS.text.tertiary }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Paper>

                  {/* Usage Limits */}
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Typography variant="subtitle2" sx={{ color: COLORS.text.tertiary, mb: 2 }}>
                      Usage Limits
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Interviews
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedPlan.limits.interviews === -1 ? 'Unlimited' : selectedPlan.limits.interviews}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Storage
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedPlan.limits.storage === -1 ? 'Unlimited' : selectedPlan.limits.storage}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Users
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedPlan.limits.users === -1 ? 'Unlimited' : selectedPlan.limits.users}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Custom Questions
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          {selectedPlan.limits.customQuestions === -1 ? 'Unlimited' : selectedPlan.limits.customQuestions}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <SecondaryButton onClick={() => setDetailsDialogOpen(false)}>
                  Close
                </SecondaryButton>
                <PrimaryButton startIcon={<Edit />}>
                  Edit Plan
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

export default SubscriptionPlans;