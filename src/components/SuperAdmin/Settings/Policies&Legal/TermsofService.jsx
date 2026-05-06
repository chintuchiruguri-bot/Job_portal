/**
 * ============================================================
 * 📜 TERMS OF SERVICE - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive terms of service management with:
 * - Rich text editor for terms content
 * - Version management & history
 * - Section organization (TOC)
 * - Effective date tracking
 * - Change history audit log
 * - Preview functionality
 * - Multi-language support
 * - Template library
 * - Publish/Draft status
 * - Download/Export (PDF, HTML, TXT)
 * - User acceptance tracking
 * - Legal compliance checklist
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Switch, FormControlLabel,
  Dialog, DialogTitle, DialogContent, DialogActions, List, ListItem,
  ListItemText, ListItemIcon, Accordion, AccordionSummary, AccordionDetails,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Description, Save, Refresh, Visibility, Edit, History,
  Add, Delete, Download, Upload, Check, Cancel, Public,
  Language, CloudDownload, Schedule, ExpandMore, Gavel,
  VerifiedUser, Security, Error as ErrorIcon, Warning,
  CheckCircle, Info, Assignment, Article, FilePresent,
  ContentCopy, Publish, DraftsOutlined, FormatListNumbered,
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

const VersionCard = styled(Paper)(({ active }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${active ? COLORS.success.main : COLORS.border.main}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: COLORS.primary.main,
    transform: 'translateY(-2px)',
  },
}));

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

// Mock Terms Data
const TERMS_SECTIONS = [
  {
    id: 'introduction',
    title: '1. Introduction',
    order: 1,
    content: 'Welcome to HireAI. These Terms of Service ("Terms") govern your access to and use of our AI-powered hiring platform. By accessing or using HireAI, you agree to be bound by these Terms.',
    lastModified: '2024-12-28',
  },
  {
    id: 'definitions',
    title: '2. Definitions',
    order: 2,
    content: 'For purposes of these Terms: "Platform" refers to the HireAI website and services. "User" means any person or entity accessing the Platform. "Candidate" refers to job seekers using the Platform. "Employer" refers to companies or recruiters using the Platform.',
    lastModified: '2024-12-28',
  },
  {
    id: 'user-obligations',
    title: '3. User Obligations',
    order: 3,
    content: 'Users must provide accurate information, maintain account security, comply with applicable laws, not misuse the Platform, respect intellectual property rights, and not engage in prohibited activities including harassment, fraud, or unauthorized access.',
    lastModified: '2024-12-28',
  },
  {
    id: 'intellectual-property',
    title: '4. Intellectual Property',
    order: 4,
    content: 'All content, features, and functionality of the Platform are owned by HireAI and protected by copyright, trademark, and other intellectual property laws. Users retain ownership of content they submit but grant HireAI a license to use it.',
    lastModified: '2024-12-27',
  },
  {
    id: 'privacy-data',
    title: '5. Privacy & Data Protection',
    order: 5,
    content: 'Our collection and use of personal information is governed by our Privacy Policy. We comply with GDPR, CCPA, and other applicable data protection regulations. Users have rights to access, correct, and delete their personal data.',
    lastModified: '2024-12-27',
  },
  {
    id: 'payment-terms',
    title: '6. Payment Terms',
    order: 6,
    content: 'Subscription fees are billed in advance. All fees are non-refundable except as required by law. We reserve the right to modify pricing with 30 days notice. Taxes are additional and user\'s responsibility.',
    lastModified: '2024-12-26',
  },
  {
    id: 'termination',
    title: '7. Termination',
    order: 7,
    content: 'We may suspend or terminate access for violations of these Terms. Users may cancel subscriptions at any time. Upon termination, access to the Platform ceases and data may be deleted according to our retention policy.',
    lastModified: '2024-12-26',
  },
  {
    id: 'limitation-liability',
    title: '8. Limitation of Liability',
    order: 8,
    content: 'HireAI is provided "as is" without warranties. We are not liable for indirect, incidental, or consequential damages. Our total liability is limited to fees paid in the 12 months preceding the claim.',
    lastModified: '2024-12-25',
  },
  {
    id: 'governing-law',
    title: '9. Governing Law',
    order: 9,
    content: 'These Terms are governed by the laws of the State of California, USA. Disputes will be resolved through binding arbitration in San Francisco, California.',
    lastModified: '2024-12-25',
  },
  {
    id: 'changes-terms',
    title: '10. Changes to Terms',
    order: 10,
    content: 'We reserve the right to modify these Terms at any time. Material changes will be notified via email 30 days in advance. Continued use after changes constitutes acceptance of the new Terms.',
    lastModified: '2024-12-24',
  },
];

const VERSION_HISTORY = [
  {
    version: '3.0',
    effectiveDate: '2025-01-01',
    status: 'published',
    changes: 'Updated payment terms, added AI usage guidelines, clarified data retention policies',
    publishedBy: 'Legal Team',
    acceptances: 1247,
  },
  {
    version: '2.5',
    effectiveDate: '2024-10-01',
    status: 'archived',
    changes: 'GDPR compliance updates, enhanced privacy provisions, updated termination clauses',
    publishedBy: 'Legal Team',
    acceptances: 2856,
  },
  {
    version: '2.0',
    effectiveDate: '2024-05-01',
    status: 'archived',
    changes: 'Major restructure, added subscription tiers, updated intellectual property section',
    publishedBy: 'Legal Team',
    acceptances: 1934,
  },
];

const COMPLIANCE_CHECKLIST = [
  { item: 'Clear acceptance mechanism', status: 'complete', required: true },
  { item: 'Version control & history', status: 'complete', required: true },
  { item: 'Effective date clearly stated', status: 'complete', required: true },
  { item: 'Limitation of liability clause', status: 'complete', required: true },
  { item: 'Intellectual property rights', status: 'complete', required: true },
  { item: 'Termination provisions', status: 'complete', required: true },
  { item: 'Dispute resolution process', status: 'complete', required: true },
  { item: 'Governing law specification', status: 'complete', required: true },
  { item: 'Privacy policy reference', status: 'complete', required: true },
  { item: 'User obligations defined', status: 'complete', required: true },
  { item: 'Payment terms (if applicable)', status: 'complete', required: false },
  { item: 'Refund policy (if applicable)', status: 'complete', required: false },
];

const TEMPLATE_OPTIONS = [
  { id: 'saas', name: 'SaaS Platform', description: 'Standard terms for software-as-a-service' },
  { id: 'marketplace', name: 'Marketplace', description: 'Two-sided marketplace terms' },
  { id: 'ecommerce', name: 'E-Commerce', description: 'Online store and transactions' },
  { id: 'custom', name: 'Custom', description: 'Build from scratch' },
];

// Main Component
const TermsOfService = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [versionDialogOpen, setVersionDialogOpen] = useState(false);
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);

  const [termsData, setTermsData] = useState({
    effectiveDate: '2025-01-01',
    version: '3.0',
    status: 'published',
  });

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Terms of Service saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handlePublish = () => {
    setSnackbar({ open: true, message: 'Terms of Service published', severity: 'success' });
    setTermsData({ ...termsData, status: 'published' });
  };

  const handleEditSection = (section) => {
    setSelectedSection(section);
    setEditDialogOpen(true);
  };

  const handleExport = (format) => {
    setSnackbar({ open: true, message: `Exporting as ${format.toUpperCase()}...`, severity: 'info' });
  };

  const handleNewVersion = () => {
    setVersionDialogOpen(true);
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
                  <Gavel sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Terms of Service
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage legal terms and user agreements
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                {hasChanges ? (
                  <SecondaryButton startIcon={<Cancel />} onClick={() => setHasChanges(false)}>
                    Discard
                  </SecondaryButton>
                ) : (
                  <SecondaryButton startIcon={<History />} onClick={handleNewVersion}>
                    New Version
                  </SecondaryButton>
                )}
                <PrimaryButton 
                  startIcon={termsData.status === 'draft' ? <Publish /> : <Save />}
                  onClick={termsData.status === 'draft' ? handlePublish : handleSave}
                >
                  {termsData.status === 'draft' ? 'Publish' : 'Save'}
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Status Alert */}
        <Alert 
          severity={termsData.status === 'published' ? 'success' : 'warning'}
          sx={{ 
            mb: 3, 
            background: alpha(termsData.status === 'published' ? COLORS.success.main : COLORS.warning.main, 0.1),
            border: `1px solid ${termsData.status === 'published' ? COLORS.success.main : COLORS.warning.main}`,
            borderRadius: RADIUS.lg,
          }}
        >
          <AlertTitle>
            {termsData.status === 'published' ? 'Published Version' : 'Draft Version'}
          </AlertTitle>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2">
              Version {termsData.version} • Effective Date: {termsData.effectiveDate}
            </Typography>
            {termsData.status === 'published' && (
              <Chip 
                label="Live" 
                size="small" 
                sx={{ background: COLORS.success.main, color: '#fff', fontWeight: 700 }} 
              />
            )}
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
            <Tab label="Preview" />
            <Tab label="Version History" />
            <Tab label="Compliance" />
          </Tabs>

          {/* Content Editor Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Quick Actions */}
                <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2}>
                    <SecondaryButton startIcon={<Upload />} onClick={() => setTemplateDialogOpen(true)}>
                      Use Template
                    </SecondaryButton>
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
                    <Tooltip title="Export as TXT">
                      <IconButton onClick={() => handleExport('txt')} sx={{ color: COLORS.success.main }}>
                        <CloudDownload />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Stack>

                {/* Sections List */}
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
                        {TERMS_SECTIONS.map((section) => (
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

                {/* Metadata */}
                <SectionCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Document Metadata
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={4}>
                      <TextField
                        label="Version Number"
                        value={termsData.version}
                        onChange={(e) => {
                          setTermsData({ ...termsData, version: e.target.value });
                          setHasChanges(true);
                        }}
                        fullWidth
                        size="small"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField
                        label="Effective Date"
                        type="date"
                        value={termsData.effectiveDate}
                        onChange={(e) => {
                          setTermsData({ ...termsData, effectiveDate: e.target.value });
                          setHasChanges(true);
                        }}
                        fullWidth
                        size="small"
                        InputLabelProps={{ shrink: true }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            color: '#fff',
                            '& fieldset': { borderColor: COLORS.border.main },
                          },
                          '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={termsData.status === 'published'}
                            onChange={(e) => {
                              setTermsData({ ...termsData, status: e.target.checked ? 'published' : 'draft' });
                              setHasChanges(true);
                            }}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.success.main },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: COLORS.success.main },
                            }}
                          />
                        }
                        label={
                          <Typography sx={{ color: '#fff' }}>
                            {termsData.status === 'published' ? 'Published' : 'Draft'}
                          </Typography>
                        }
                      />
                    </Grid>
                  </Grid>
                </SectionCard>
              </Stack>
            </Box>
          )}

          {/* Preview Tab */}
          {activeTab === 1 && (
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
                        Terms of Service
                      </Typography>
                      <Typography sx={{ color: '#6b7280', fontSize: '1rem' }}>
                        Version {termsData.version} • Effective Date: {termsData.effectiveDate}
                      </Typography>
                    </Box>

                    {/* Sections */}
                    {TERMS_SECTIONS.map((section, i) => (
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
                        Last updated: {termsData.effectiveDate}
                      </Typography>
                    </Box>
                  </Stack>
                </PreviewBox>
              </Stack>
            </Box>
          )}

          {/* Version History Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Version History
                  </Typography>
                  <PrimaryButton startIcon={<Add />} onClick={handleNewVersion}>
                    Create New Version
                  </PrimaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {VERSION_HISTORY.map((version, i) => (
                    <Grid item xs={12} key={i}>
                      <VersionCard active={version.status === 'published'}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={2}>
                            <Stack spacing={0.5}>
                              <Chip
                                label={version.status}
                                size="small"
                                sx={{
                                  background: version.status === 'published' ? COLORS.success.bg : COLORS.text.tertiary + '20',
                                  color: version.status === 'published' ? COLORS.success.main : COLORS.text.tertiary,
                                  textTransform: 'capitalize',
                                  fontWeight: 700,
                                }}
                              />
                              <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                v{version.version}
                              </Typography>
                            </Stack>
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Stack spacing={1}>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                Changes:
                              </Typography>
                              <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                                {version.changes}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Published by {version.publishedBy} on {version.effectiveDate}
                              </Typography>
                            </Stack>
                          </Grid>
                          <Grid item xs={12} md={2}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.5rem' }}>
                                {version.acceptances.toLocaleString()}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                User Acceptances
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={12} md={2}>
                            <Stack direction="row" spacing={1} justifyContent="flex-end">
                              <Tooltip title="View">
                                <IconButton size="small" sx={{ color: COLORS.info.main }}>
                                  <Visibility />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Download">
                                <IconButton size="small" sx={{ color: COLORS.success.main }}>
                                  <Download />
                                </IconButton>
                              </Tooltip>
                              {version.status !== 'published' && (
                                <Tooltip title="Restore">
                                  <IconButton size="small" sx={{ color: COLORS.warning.main }}>
                                    <History />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Stack>
                          </Grid>
                        </Grid>
                      </VersionCard>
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
                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Compliance Status: Complete</AlertTitle>
                  All required legal elements are present in your Terms of Service.
                </Alert>

                {/* Compliance Checklist */}
                <SectionCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Legal Compliance Checklist
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ background: COLORS.background.paper }}>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Requirement</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Status</TableCell>
                          <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Required</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {COMPLIANCE_CHECKLIST.map((item, i) => (
                          <TableRow key={i} sx={{ '&:hover': { background: COLORS.background.paper } }}>
                            <TableCell sx={{ color: '#fff' }}>{item.item}</TableCell>
                            <TableCell>
                              {item.status === 'complete' ? (
                                <Chip
                                  icon={<CheckCircle />}
                                  label="Complete"
                                  size="small"
                                  sx={{ background: COLORS.success.bg, color: COLORS.success.main }}
                                />
                              ) : (
                                <Chip
                                  icon={<Warning />}
                                  label="Incomplete"
                                  size="small"
                                  sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }}
                                />
                              )}
                            </TableCell>
                            <TableCell>
                              {item.required ? (
                                <Chip label="Required" size="small" sx={{ background: COLORS.error.bg, color: COLORS.error.main }} />
                              ) : (
                                <Chip label="Optional" size="small" sx={{ background: COLORS.info.bg, color: COLORS.info.main }} />
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </SectionCard>

                {/* Best Practices */}
                <SectionCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Best Practices
                  </Typography>
                  <Stack spacing={2}>
                    {[
                      { title: 'Clear Language', desc: 'Use plain language that users can understand', icon: <CheckCircle sx={{ color: COLORS.success.main }} /> },
                      { title: 'Regular Updates', desc: 'Review and update terms at least annually', icon: <Schedule sx={{ color: COLORS.info.main }} /> },
                      { title: 'User Notification', desc: 'Notify users of material changes 30 days in advance', icon: <Public sx={{ color: COLORS.warning.main }} /> },
                      { title: 'Legal Review', desc: 'Have terms reviewed by legal counsel', icon: <VerifiedUser sx={{ color: COLORS.primary.main }} /> },
                    ].map((practice, i) => (
                      <Stack key={i} direction="row" spacing={2} alignItems="flex-start">
                        {practice.icon}
                        <Box>
                          <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                            {practice.title}
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {practice.desc}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </SectionCard>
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

        {/* Template Selection Dialog */}
        <Dialog
          open={templateDialogOpen}
          onClose={() => setTemplateDialogOpen(false)}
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
          <DialogTitle sx={{ color: '#fff', fontWeight: 700 }}>
            Choose Template
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={2}>
              {TEMPLATE_OPTIONS.map((template) => (
                <Paper
                  key={template.id}
                  sx={{
                    p: 2,
                    background: COLORS.background.secondary,
                    border: `1px solid ${COLORS.border.main}`,
                    borderRadius: RADIUS.md,
                    cursor: 'pointer',
                    '&:hover': {
                      borderColor: COLORS.primary.main,
                    },
                  }}
                >
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    {template.name}
                  </Typography>
                  <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                    {template.description}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setTemplateDialogOpen(false)}>
              Cancel
            </SecondaryButton>
          </DialogActions>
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

export default TermsOfService;