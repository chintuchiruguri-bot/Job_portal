/**
 * ============================================================
 * 🔒 PRIVACY POLICY - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive privacy policy management with:
 * - Data collection disclosure
 * - User rights (GDPR, CCPA compliance)
 * - Third-party integrations
 * - Cookie policy integration
 * - Data retention policies
 * - Security measures
 * - Version management
 * - Multi-regulation compliance
 * - Data processing purposes
 * - International transfers
 * - Contact information
 * - Automated decision-making disclosure
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, ListItemIcon, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Accordion, AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Security, Save, Refresh, Visibility, Edit, History,
  Add, Delete, Download, Shield, Check, Cancel, Public,
  Language, CloudDownload, Schedule, ExpandMore, Lock,
  VerifiedUser, Policy, Error as ErrorIcon, Warning,
  CheckCircle, Info, Assignment, Cookie, Share, Storage,
  DataUsage, AdminPanelSettings, PersonSearch, Email,
  FormatListNumbered, Publish, DraftsOutlined, Gavel,
  Payment,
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

const SectionCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
  },
});

const DataCategoryCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const PreviewBox = styled(Box)({
  background: '#ffffff',
  borderRadius: RADIUS.lg,
  padding: '40px',
  border: `1px solid ${COLORS.border.main}`,
  minHeight: '600px',
  maxHeight: '800px',
  overflowY: 'auto',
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

// Mock Privacy Policy Data
const PRIVACY_SECTIONS = [
  {
    id: 'introduction',
    title: '1. Introduction',
    order: 1,
    content: 'HireAI ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered hiring platform.',
    lastModified: '2024-12-28',
  },
  {
    id: 'information-collection',
    title: '2. Information We Collect',
    order: 2,
    content: 'We collect information you provide directly (account details, resumes, interview responses), information collected automatically (usage data, device information, cookies), and information from third parties (OAuth providers, background check services, payment processors).',
    lastModified: '2024-12-28',
  },
  {
    id: 'data-usage',
    title: '3. How We Use Your Information',
    order: 3,
    content: 'We use your information to provide and improve our services, conduct AI-powered interviews, match candidates with employers, communicate with you, process payments, ensure platform security, and comply with legal obligations.',
    lastModified: '2024-12-27',
  },
  {
    id: 'data-sharing',
    title: '4. Information Sharing',
    order: 4,
    content: 'We share information with employers (when you apply for jobs), service providers (hosting, analytics, payment processing), legal authorities (when required by law), and in business transfers (mergers, acquisitions). We never sell your personal information.',
    lastModified: '2024-12-27',
  },
  {
    id: 'user-rights',
    title: '5. Your Privacy Rights',
    order: 5,
    content: 'You have the right to access, correct, delete, port, restrict processing, object to processing, and withdraw consent. GDPR users have additional rights including data portability and the right to lodge complaints with supervisory authorities.',
    lastModified: '2024-12-26',
  },
  {
    id: 'cookies',
    title: '6. Cookies & Tracking',
    order: 6,
    content: 'We use essential cookies, analytics cookies, and preference cookies. You can control cookies through your browser settings. Third-party services like Google Analytics may also set cookies. See our Cookie Policy for details.',
    lastModified: '2024-12-26',
  },
  {
    id: 'data-security',
    title: '7. Data Security',
    order: 7,
    content: 'We implement industry-standard security measures including encryption (TLS/SSL), access controls, regular security audits, employee training, and incident response procedures. However, no system is 100% secure.',
    lastModified: '2024-12-25',
  },
  {
    id: 'data-retention',
    title: '8. Data Retention',
    order: 8,
    content: 'We retain account data for the duration of your account plus 90 days, interview data for 2 years, payment records for 7 years (legal requirement), and analytics data for 26 months. You may request deletion subject to legal obligations.',
    lastModified: '2024-12-25',
  },
  {
    id: 'international-transfers',
    title: '9. International Data Transfers',
    order: 9,
    content: 'Your data may be transferred to and processed in countries outside your residence. We use Standard Contractual Clauses (SCCs) and other approved mechanisms to ensure adequate protection when transferring data internationally.',
    lastModified: '2024-12-24',
  },
  {
    id: 'childrens-privacy',
    title: '10. Children\'s Privacy',
    order: 10,
    content: 'Our platform is not intended for individuals under 18. We do not knowingly collect information from minors. If we become aware of such collection, we will delete the information immediately.',
    lastModified: '2024-12-24',
  },
  {
    id: 'automated-decisions',
    title: '11. Automated Decision-Making',
    order: 11,
    content: 'We use AI to analyze interview responses and provide candidate assessments. While these assessments assist employers, final hiring decisions are made by humans. You have the right to request human review of AI assessments.',
    lastModified: '2024-12-23',
  },
  {
    id: 'policy-changes',
    title: '12. Changes to Privacy Policy',
    order: 12,
    content: 'We may update this Privacy Policy periodically. Material changes will be notified via email 30 days in advance. Continued use after changes constitutes acceptance. Previous versions are available upon request.',
    lastModified: '2024-12-23',
  },
];

const DATA_CATEGORIES = [
  {
    category: 'Account Information',
    icon: <AdminPanelSettings />,
    color: COLORS.primary.main,
    items: ['Name', 'Email address', 'Phone number', 'Profile photo', 'Job preferences'],
    purpose: 'Account creation and management',
    retention: 'Duration of account + 90 days',
    thirdParty: false,
  },
  {
    category: 'Professional Data',
    icon: <Assignment />,
    color: COLORS.info.main,
    items: ['Resume/CV', 'Work history', 'Education', 'Skills', 'Certifications'],
    purpose: 'Job matching and candidate evaluation',
    retention: '2 years after last activity',
    thirdParty: true,
  },
  {
    category: 'Interview Data',
    icon: <DataUsage />,
    color: COLORS.success.main,
    items: ['Video recordings', 'Audio transcripts', 'AI assessments', 'Response analysis'],
    purpose: 'Candidate evaluation and platform improvement',
    retention: '2 years or until deletion requested',
    thirdParty: true,
  },
  {
    category: 'Usage Information',
    icon: <Public />,
    color: COLORS.warning.main,
    items: ['IP address', 'Browser type', 'Device information', 'Pages visited', 'Click patterns'],
    purpose: 'Platform analytics and security',
    retention: '26 months',
    thirdParty: true,
  },
  {
    category: 'Payment Information',
    icon: <Payment />,
    color: COLORS.error.main,
    items: ['Billing address', 'Payment method (tokenized)', 'Transaction history'],
    purpose: 'Payment processing',
    retention: '7 years (legal requirement)',
    thirdParty: true,
  },
];

const USER_RIGHTS = [
  {
    right: 'Access',
    description: 'Request a copy of your personal data',
    gdpr: true,
    ccpa: true,
    icon: <PersonSearch />,
  },
  {
    right: 'Correction',
    description: 'Update or correct inaccurate information',
    gdpr: true,
    ccpa: false,
    icon: <Edit />,
  },
  {
    right: 'Deletion',
    description: 'Request deletion of your personal data',
    gdpr: true,
    ccpa: true,
    icon: <Delete />,
  },
  {
    right: 'Portability',
    description: 'Receive your data in machine-readable format',
    gdpr: true,
    ccpa: false,
    icon: <Download />,
  },
  {
    right: 'Restriction',
    description: 'Limit how we process your data',
    gdpr: true,
    ccpa: false,
    icon: <Lock />,
  },
  {
    right: 'Objection',
    description: 'Object to certain types of processing',
    gdpr: true,
    ccpa: true,
    icon: <Cancel />,
  },
  {
    right: 'Opt-Out of Sale',
    description: 'We do not sell personal information',
    gdpr: false,
    ccpa: true,
    icon: <Shield />,
  },
  {
    right: 'Non-Discrimination',
    description: 'Equal service regardless of privacy choices',
    gdpr: false,
    ccpa: true,
    icon: <VerifiedUser />,
  },
];

const THIRD_PARTY_SERVICES = [
  {
    service: 'Google Analytics',
    purpose: 'Usage analytics',
    dataShared: 'Usage patterns, demographics',
    region: 'USA',
    privacy: 'https://policies.google.com/privacy',
  },
  {
    service: 'Stripe',
    purpose: 'Payment processing',
    dataShared: 'Payment information, billing address',
    region: 'USA',
    privacy: 'https://stripe.com/privacy',
  },
  {
    service: 'AWS',
    purpose: 'Cloud hosting',
    dataShared: 'All platform data',
    region: 'USA, EU',
    privacy: 'https://aws.amazon.com/privacy',
  },
  {
    service: 'SendGrid',
    purpose: 'Email delivery',
    dataShared: 'Email address, name',
    region: 'USA',
    privacy: 'https://www.twilio.com/legal/privacy',
  },
  {
    service: 'OpenAI',
    purpose: 'AI interview analysis',
    dataShared: 'Interview responses (anonymized)',
    region: 'USA',
    privacy: 'https://openai.com/privacy',
  },
];

const COMPLIANCE_STATUS = [
  { regulation: 'GDPR', status: 'compliant', region: 'EU', requirements: 12 },
  { regulation: 'CCPA', status: 'compliant', region: 'California, USA', requirements: 8 },
  { regulation: 'PIPEDA', status: 'compliant', region: 'Canada', requirements: 7 },
  { regulation: 'LGPD', status: 'in-progress', region: 'Brazil', requirements: 10 },
];

// Main Component
const PrivacyPolicy = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const [policyData, setPolicyData] = useState({
    effectiveDate: '2025-01-01',
    version: '2.0',
    status: 'published',
  });

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Privacy Policy saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handlePublish = () => {
    setSnackbar({ open: true, message: 'Privacy Policy published', severity: 'success' });
    setPolicyData({ ...policyData, status: 'published' });
  };

  const handleEditSection = (section) => {
    setSelectedSection(section);
    setEditDialogOpen(true);
  };

  const handleExport = (format) => {
    setSnackbar({ open: true, message: `Exporting as ${format.toUpperCase()}...`, severity: 'info' });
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
                  <Security sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Privacy Policy
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage data privacy disclosures and user rights
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                {hasChanges && (
                  <SecondaryButton startIcon={<Cancel />} onClick={() => setHasChanges(false)}>
                    Discard
                  </SecondaryButton>
                )}
                <PrimaryButton 
                  startIcon={policyData.status === 'draft' ? <Publish /> : <Save />}
                  onClick={policyData.status === 'draft' ? handlePublish : handleSave}
                >
                  {policyData.status === 'draft' ? 'Publish' : 'Save'}
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Status Alert */}
        <Alert 
          severity="success"
          sx={{ 
            mb: 3, 
            background: alpha(COLORS.success.main, 0.1),
            border: `1px solid ${COLORS.success.main}`,
            borderRadius: RADIUS.lg,
          }}
        >
          <AlertTitle>Published & Compliant</AlertTitle>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2">
              Version {policyData.version} • Effective Date: {policyData.effectiveDate}
            </Typography>
            <Chip label="GDPR Compliant" size="small" sx={{ background: COLORS.success.main, color: '#fff', fontWeight: 700 }} />
            <Chip label="CCPA Compliant" size="small" sx={{ background: COLORS.success.main, color: '#fff', fontWeight: 700 }} />
          </Stack>
        </Alert>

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
            <Tab label="Content Editor" />
            <Tab label="Data Categories" />
            <Tab label="User Rights" />
            <Tab label="Third Parties" />
            <Tab label="Preview" />
          </Tabs>

          {/* Content Editor Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Quick Actions */}
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Add />}>
                      Add Section
                    </SecondaryButton>
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Export as PDF">
                      <IconButton onClick={() => handleExport('pdf')} sx={{ color: COLORS.error.main }}>
                        <CloudDownload />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Export as HTML">
                      <IconButton onClick={() => handleExport('html')} sx={{ color: COLORS.info.main }}>
                        <CloudDownload />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>

                {/* Sections Grid */}
                <Grid container spacing={3}>
                  {/* Table of Contents */}
                  <Grid item xs={12} md={4}>
                    <SectionCard>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                        <FormatListNumbered sx={{ color: COLORS.primary.main }} />
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          Table of Contents
                        </Typography>
                      </Stack>
                      <List dense>
                        {PRIVACY_SECTIONS.map((section) => (
                          <ListItem
                            key={section.id}
                            button
                            onClick={() => setSelectedSection(section)}
                            selected={selectedSection?.id === section.id}
                            sx={{
                              borderRadius: RADIUS.sm,
                              mb: 0.5,
                              '&.Mui-selected': {
                                background: COLORS.primary.bg,
                                '&:hover': { background: COLORS.primary.bg },
                              },
                            }}
                          >
                            <ListItemText
                              primary={section.title}
                              primaryTypographyProps={{
                                sx: {
                                  color: selectedSection?.id === section.id ? COLORS.primary.main : '#fff',
                                  fontWeight: selectedSection?.id === section.id ? 700 : 500,
                                  fontSize: '0.875rem',
                                },
                              }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </SectionCard>
                  </Grid>

                  {/* Section Content */}
                  <Grid item xs={12} md={8}>
                    {selectedSection ? (
                      <SectionCard>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                              {selectedSection.title}
                            </Typography>
                            <Button
                              startIcon={<Edit />}
                              onClick={() => handleEditSection(selectedSection)}
                              sx={{ color: COLORS.primary.main }}
                            >
                              Edit
                            </Button>
                          </Stack>
                          <Divider sx={{ borderColor: COLORS.border.main }} />
                          <Typography sx={{ color: COLORS.text.tertiary, lineHeight: 1.8 }}>
                            {selectedSection.content}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Last modified: {selectedSection.lastModified}
                          </Typography>
                        </Stack>
                      </SectionCard>
                    ) : (
                      <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                        <AlertTitle>No Section Selected</AlertTitle>
                        Select a section from the table of contents to view and edit.
                      </Alert>
                    )}
                  </Grid>
                </Grid>
              </Stack>
            </Box>
          )}

          {/* Data Categories Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Data Collection Categories
                </Typography>

                <Grid container spacing={3}>
                  {DATA_CATEGORIES.map((category, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <DataCategoryCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: alpha(category.color, 0.15), color: category.color }}>
                              {category.icon}
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {category.category}
                              </Typography>
                              {category.thirdParty && (
                                <Chip
                                  label="Shared with third parties"
                                  size="small"
                                  sx={{
                                    background: COLORS.warning.bg,
                                    color: COLORS.warning.main,
                                    fontSize: '0.7rem',
                                    height: 20,
                                    mt: 0.5,
                                  }}
                                />
                              )}
                            </Box>
                          </Stack>

                          <Box>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              Data Items
                            </Typography>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                              {category.items.map((item, idx) => (
                                <Chip
                                  key={idx}
                                  label={item}
                                  size="small"
                                  sx={{
                                    background: COLORS.background.paper,
                                    color: COLORS.text.tertiary,
                                    fontSize: '0.75rem',
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>

                          <Divider sx={{ borderColor: COLORS.border.main }} />

                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Purpose:
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                                {category.purpose}
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Retention:
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                                {category.retention}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Stack>
                      </DataCategoryCard>
                    </Grid>
                  ))}
                </Grid>
              </Stack>
            </Box>
          )}

          {/* User Rights Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Data Subject Rights</AlertTitle>
                  Users have the following rights under GDPR and CCPA regulations.
                </Alert>

                <Grid container spacing={3}>
                  {USER_RIGHTS.map((right, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <SectionCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 48, height: 48, background: COLORS.primary.bg, color: COLORS.primary.main }}>
                              {right.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                Right to {right.right}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {right.description}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack direction="row" spacing={1}>
                            {right.gdpr && (
                              <Chip
                                label="GDPR"
                                size="small"
                                sx={{ background: COLORS.success.bg, color: COLORS.success.main, fontWeight: 700 }}
                              />
                            )}
                            {right.ccpa && (
                              <Chip
                                label="CCPA"
                                size="small"
                                sx={{ background: COLORS.info.bg, color: COLORS.info.main, fontWeight: 700 }}
                              />
                            )}
                          </Stack>
                        </Stack>
                      </SectionCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Contact Information */}
                <SectionCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Exercise Your Rights
                  </Typography>
                  <Stack spacing={2}>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                      To exercise any of these rights, please contact us at:
                    </Typography>
                    <Stack direction="row" spacing={3}>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Email
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                          privacy@hireai.com
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Data Protection Officer
                        </Typography>
                        <Typography sx={{ color: COLORS.primary.main, fontWeight: 600 }}>
                          dpo@hireai.com
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                          Response Time
                        </Typography>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          30 days
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                </SectionCard>
              </Stack>
            </Box>
          )}

          {/* Third Parties Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="warning" sx={{ background: alpha(COLORS.warning.main, 0.1) }}>
                  <AlertTitle>Third-Party Service Providers</AlertTitle>
                  We share data with the following third-party services to provide our platform.
                </Alert>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: COLORS.background.secondary }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Service</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Purpose</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Data Shared</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Region</TableCell>
                        <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Privacy Policy</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {THIRD_PARTY_SERVICES.map((service, i) => (
                        <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.secondary } }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{service.service}</TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>{service.purpose}</TableCell>
                          <TableCell sx={{ color: COLORS.text.tertiary }}>{service.dataShared}</TableCell>
                          <TableCell>
                            <Chip label={service.region} size="small" sx={{ background: COLORS.info.bg, color: COLORS.info.main }} />
                          </TableCell>
                          <TableCell>
                            <Button
                              size="small"
                              href={service.privacy}
                              target="_blank"
                              sx={{ color: COLORS.primary.main, textTransform: 'none' }}
                            >
                              View Policy
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Compliance Status */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Regulatory Compliance
                  </Typography>
                  <Grid container spacing={2}>
                    {COMPLIANCE_STATUS.map((compliance, i) => (
                      <Grid item xs={6} md={3} key={i}>
                        <SectionCard sx={{ textAlign: 'center' }}>
                          <Typography sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
                            {compliance.regulation}
                          </Typography>
                          <Chip
                            label={compliance.status}
                            size="small"
                            sx={{
                              background: compliance.status === 'compliant' ? COLORS.success.bg : COLORS.warning.bg,
                              color: compliance.status === 'compliant' ? COLORS.success.main : COLORS.warning.main,
                              textTransform: 'capitalize',
                              fontWeight: 700,
                              mb: 1,
                            }}
                          />
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            {compliance.region}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            {compliance.requirements} requirements met
                          </Typography>
                        </SectionCard>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Preview Tab */}
          {activeTab === 4 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Document Preview
                  </Typography>
                  <SecondaryButton startIcon={<CloudDownload />} onClick={() => handleExport('pdf')}>
                    Download Preview
                  </SecondaryButton>
                </Stack>

                <PreviewBox>
                  <Stack spacing={4}>
                    {/* Header */}
                    <Box sx={{ textAlign: 'center', pb: 3, borderBottom: '2px solid #e5e7eb' }}>
                      <Typography sx={{ color: '#111827', fontSize: '2.5rem', fontWeight: 700, mb: 1 }}>
                        Privacy Policy
                      </Typography>
                      <Typography sx={{ color: '#6b7280', fontSize: '1rem' }}>
                        Version {policyData.version} • Effective Date: {policyData.effectiveDate}
                      </Typography>
                    </Box>

                    {/* Sections */}
                    {PRIVACY_SECTIONS.map((section) => (
                      <Box key={section.id}>
                        <Typography sx={{ color: '#111827', fontSize: '1.5rem', fontWeight: 700, mb: 2 }}>
                          {section.title}
                        </Typography>
                        <Typography sx={{ color: '#374151', fontSize: '1rem', lineHeight: 1.8 }}>
                          {section.content}
                        </Typography>
                      </Box>
                    ))}

                    {/* Footer */}
                    <Box sx={{ pt: 4, borderTop: '2px solid #e5e7eb', textAlign: 'center' }}>
                      <Typography sx={{ color: '#9ca3af', fontSize: '0.875rem' }}>
                        © 2024 HireAI. All rights reserved.<br />
                        Contact us: privacy@hireai.com<br />
                        Last updated: {policyData.effectiveDate}
                      </Typography>
                    </Box>
                  </Stack>
                </PreviewBox>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Section Dialog */}
        <Dialog
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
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
          {selectedSection && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
                Edit Section: {selectedSection.title}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  <TextField
                    label="Section Title"
                    defaultValue={selectedSection.title}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />
                  <TextField
                    label="Content"
                    defaultValue={selectedSection.content}
                    multiline
                    rows={12}
                    fullWidth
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
                <SecondaryButton onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton
                  startIcon={<Save />}
                  onClick={() => {
                    setEditDialogOpen(false);
                    setHasChanges(true);
                    setSnackbar({ open: true, message: 'Section updated', severity: 'success' });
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
            onClose={() => setSnackbar({ ...snackbar, open: false})}
            sx={{ borderRadius: RADIUS.lg }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default PrivacyPolicy;