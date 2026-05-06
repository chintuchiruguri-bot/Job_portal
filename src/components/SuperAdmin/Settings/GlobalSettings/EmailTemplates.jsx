/**
 * ============================================================
 * ✉️ EMAIL TEMPLATES - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive email template management with:
 * - Template library (transactional, marketing, system)
 * - Visual template editor
 * - Dynamic variable/placeholder system
 * - Subject line customization
 * - Email preview (mobile & desktop)
 * - Send test emails
 * - Template categories
 * - HTML & plain text versions
 * - Template versioning
 * - Import/export templates
 * - Email client compatibility preview
 * - A/B testing support
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Select, MenuItem, FormControl,
  InputLabel, Switch, FormControlLabel, Dialog, DialogTitle,
  DialogContent, DialogActions, List, ListItem, ListItemText,
  ListItemIcon, ToggleButton, ToggleButtonGroup, Menu,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Email, Save, Refresh, Visibility, Edit, Delete, Add,
  Send, ContentCopy, Download, Upload, Code, Description,
  PhoneAndroid, Computer, Check, Cancel, Settings, History,
  CompareArrows, Language, Schedule, AttachFile, Image,
  FormatBold, FormatItalic, Link, List as ListIcon,
  FormatQuote, ColorLens, Subject, Star, StarBorder,
} from '@mui/icons-material';

// Design System
const fadeIn = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}`;
const scaleIn = keyframes`from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}`;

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

const TemplateCard = styled(Paper)(({ selected }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: COLORS.primary.main,
    boxShadow: `0 8px 24px ${alpha(COLORS.primary.main, 0.2)}`,
  },
}));

const PreviewBox = styled(Box)(({ device }) => ({
  background: '#ffffff',
  borderRadius: device === 'mobile' ? RADIUS.lg : RADIUS.md,
  border: `1px solid ${COLORS.border.main}`,
  padding: device === 'mobile' ? '20px' : '40px',
  minHeight: device === 'mobile' ? '500px' : '600px',
  maxWidth: device === 'mobile' ? '375px' : '100%',
  margin: device === 'mobile' ? '0 auto' : '0',
  boxShadow: device === 'mobile' ? `0 4px 20px ${alpha('#000', 0.1)}` : 'none',
}));

const EditorToolbar = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.md,
  padding: '12px 16px',
  border: `1px solid ${COLORS.border.main}`,
  marginBottom: '16px',
});

const VariableChip = styled(Chip)({
  background: COLORS.primary.bg,
  color: COLORS.primary.main,
  fontFamily: 'monospace',
  fontWeight: 600,
  cursor: 'pointer',
  '&:hover': {
    background: COLORS.primary.main,
    color: '#fff',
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

// Mock Email Templates Data
const EMAIL_TEMPLATES = [
  {
    id: 'welcome',
    name: 'Welcome Email',
    category: 'transactional',
    subject: 'Welcome to {{platform_name}}! 🎉',
    description: 'Sent when a new user signs up',
    lastModified: '2024-12-28',
    status: 'active',
    favorite: true,
    preview: 'Hi {{user_name}}, Welcome aboard! We\'re excited to have you...',
  },
  {
    id: 'password-reset',
    name: 'Password Reset',
    category: 'transactional',
    subject: 'Reset Your Password',
    description: 'Password reset request email',
    lastModified: '2024-12-27',
    status: 'active',
    favorite: true,
    preview: 'We received a request to reset your password...',
  },
  {
    id: 'interview-scheduled',
    name: 'Interview Scheduled',
    category: 'transactional',
    subject: 'Your Interview is Scheduled for {{interview_date}}',
    description: 'Interview confirmation email',
    lastModified: '2024-12-26',
    status: 'active',
    favorite: false,
    preview: 'Your AI interview has been scheduled for {{interview_date}}...',
  },
  {
    id: 'interview-reminder',
    name: 'Interview Reminder',
    category: 'transactional',
    subject: 'Reminder: Interview Tomorrow',
    description: '24-hour interview reminder',
    lastModified: '2024-12-25',
    status: 'active',
    favorite: false,
    preview: 'This is a friendly reminder about your upcoming interview...',
  },
  {
    id: 'interview-complete',
    name: 'Interview Complete',
    category: 'transactional',
    subject: 'Interview Completed - Next Steps',
    description: 'Post-interview follow-up',
    lastModified: '2024-12-24',
    status: 'active',
    favorite: false,
    preview: 'Thank you for completing your interview. Here are the next steps...',
  },
  {
    id: 'payment-success',
    name: 'Payment Confirmation',
    category: 'transactional',
    subject: 'Payment Received - Invoice #{{invoice_number}}',
    description: 'Payment confirmation email',
    lastModified: '2024-12-23',
    status: 'active',
    favorite: true,
    preview: 'Thank you for your payment of {{amount}}...',
  },
  {
    id: 'subscription-renewal',
    name: 'Subscription Renewal',
    category: 'transactional',
    subject: 'Your Subscription Will Renew Soon',
    description: 'Subscription renewal notice',
    lastModified: '2024-12-22',
    status: 'active',
    favorite: false,
    preview: 'Your {{plan_name}} subscription will renew on {{renewal_date}}...',
  },
  {
    id: 'weekly-digest',
    name: 'Weekly Digest',
    category: 'marketing',
    subject: 'Your Weekly Update from {{platform_name}}',
    description: 'Weekly activity summary',
    lastModified: '2024-12-21',
    status: 'active',
    favorite: false,
    preview: 'Here\'s what happened this week on your account...',
  },
  {
    id: 'feature-announcement',
    name: 'Feature Announcement',
    category: 'marketing',
    subject: '🚀 New Feature: {{feature_name}}',
    description: 'New feature launch email',
    lastModified: '2024-12-20',
    status: 'draft',
    favorite: false,
    preview: 'We\'re excited to announce a new feature...',
  },
  {
    id: 'system-maintenance',
    name: 'System Maintenance',
    category: 'system',
    subject: 'Scheduled Maintenance - {{maintenance_date}}',
    description: 'Maintenance notification',
    lastModified: '2024-12-19',
    status: 'active',
    favorite: false,
    preview: 'We will be performing scheduled maintenance on {{maintenance_date}}...',
  },
];

const TEMPLATE_VARIABLES = [
  { name: '{{user_name}}', description: 'User\'s full name' },
  { name: '{{user_email}}', description: 'User\'s email address' },
  { name: '{{user_first_name}}', description: 'User\'s first name' },
  { name: '{{platform_name}}', description: 'Platform name' },
  { name: '{{company_name}}', description: 'Company name' },
  { name: '{{interview_date}}', description: 'Interview date and time' },
  { name: '{{interview_link}}', description: 'Interview join link' },
  { name: '{{reset_link}}', description: 'Password reset link' },
  { name: '{{verification_link}}', description: 'Email verification link' },
  { name: '{{amount}}', description: 'Payment amount' },
  { name: '{{invoice_number}}', description: 'Invoice number' },
  { name: '{{plan_name}}', description: 'Subscription plan name' },
  { name: '{{renewal_date}}', description: 'Renewal date' },
  { name: '{{support_email}}', description: 'Support email address' },
  { name: '{{current_year}}', description: 'Current year' },
];

const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'All Templates', count: 10, icon: <Email /> },
  { id: 'transactional', label: 'Transactional', count: 7, icon: <Send /> },
  { id: 'marketing', label: 'Marketing', count: 2, icon: <Star /> },
  { id: 'system', label: 'System', count: 1, icon: <Settings /> },
];

// Main Component
const EmailTemplates = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [testEmailDialogOpen, setTestEmailDialogOpen] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const [editData, setEditData] = useState({
    subject: '',
    content: '',
  });

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'all') return EMAIL_TEMPLATES;
    return EMAIL_TEMPLATES.filter(t => t.category === selectedCategory);
  }, [selectedCategory]);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Email template saved successfully', severity: 'success' });
    setHasChanges(false);
    setEditDialogOpen(false);
  };

  const handleEditTemplate = (template) => {
    setSelectedTemplate(template);
    setEditData({
      subject: template.subject,
      content: template.preview,
    });
    setEditDialogOpen(true);
  };

  const handleSendTest = () => {
    setSnackbar({ open: true, message: 'Test email sent successfully', severity: 'success' });
    setTestEmailDialogOpen(false);
  };

  const handleCopyTemplate = (template) => {
    setSnackbar({ open: true, message: `Template "${template.name}" copied`, severity: 'success' });
  };

  const handleDeleteTemplate = (template) => {
    setSnackbar({ open: true, message: `Template "${template.name}" deleted`, severity: 'warning' });
  };

  const handleToggleFavorite = (templateId) => {
    setSnackbar({ open: true, message: 'Favorite status updated', severity: 'success' });
  };

  const handleExport = () => {
    setSnackbar({ open: true, message: 'Exporting templates...', severity: 'info' });
  };

  const handleInsertVariable = (variable) => {
    setEditData({ ...editData, content: editData.content + ' ' + variable });
    setHasChanges(true);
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
                  <Email sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Email Templates
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage and customize email templates
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <SecondaryButton startIcon={<Download />} onClick={handleExport}>
                  Export
                </SecondaryButton>
                <PrimaryButton startIcon={<Add />}>
                  New Template
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Category Filter */}
        <Paper sx={{ p: 2, mb: 3, background: COLORS.background.paper, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
          <Grid container spacing={2}>
            {TEMPLATE_CATEGORIES.map((category) => (
              <Grid item xs={6} md={3} key={category.id}>
                <Paper
                  onClick={() => setSelectedCategory(category.id)}
                  sx={{
                    p: 2,
                    background: selectedCategory === category.id ? COLORS.primary.bg : COLORS.background.secondary,
                    border: `2px solid ${selectedCategory === category.id ? COLORS.primary.main : COLORS.border.main}`,
                    borderRadius: RADIUS.md,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: COLORS.primary.main,
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ width: 40, height: 40, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                      {category.icon}
                    </Avatar>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                        {category.count}
                      </Typography>
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                        {category.label}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>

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
            <Tab label="Template Library" />
            <Tab label="Preview" />
            <Tab label="Variables" />
          </Tabs>

          {/* Template Library Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                {filteredTemplates.map((template, i) => (
                  <Grid item xs={12} md={6} key={template.id}>
                    <TemplateCard 
                      selected={selectedTemplate?.id === template.id}
                      onClick={() => setSelectedTemplate(template)}
                      sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.05}s both` }}
                    >
                      <Stack spacing={2}>
                        {/* Header */}
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                {template.name}
                              </Typography>
                              <IconButton 
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleFavorite(template.id);
                                }}
                                sx={{ color: template.favorite ? COLORS.warning.main : COLORS.text.tertiary }}
                              >
                                {template.favorite ? <Star sx={{ fontSize: 18 }} /> : <StarBorder sx={{ fontSize: 18 }} />}
                              </IconButton>
                            </Stack>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                              {template.description}
                            </Typography>
                            <Stack direction="row" spacing={1}>
                              <Chip 
                                label={template.category}
                                size="small"
                                sx={{ 
                                  background: COLORS.primary.bg,
                                  color: COLORS.primary.main,
                                  textTransform: 'capitalize',
                                  fontSize: '0.7rem',
                                  height: 20,
                                }}
                              />
                              <Chip 
                                label={template.status}
                                size="small"
                                sx={{ 
                                  background: template.status === 'active' ? COLORS.success.bg : COLORS.warning.bg,
                                  color: template.status === 'active' ? COLORS.success.main : COLORS.warning.main,
                                  textTransform: 'capitalize',
                                  fontSize: '0.7rem',
                                  height: 20,
                                }}
                              />
                            </Stack>
                          </Box>
                        </Stack>

                        {/* Subject */}
                        <Box
                          sx={{
                            p: 2,
                            background: COLORS.background.paper,
                            borderRadius: RADIUS.sm,
                            border: `1px solid ${COLORS.border.main}`,
                          }}
                        >
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 0.5 }}>
                            Subject Line
                          </Typography>
                          <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                            {template.subject}
                          </Typography>
                        </Box>

                        {/* Preview */}
                        <Box>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                            Preview
                          </Typography>
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', lineHeight: 1.6 }}>
                            {template.preview}
                          </Typography>
                        </Box>

                        {/* Metadata */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                            Modified: {template.lastModified}
                          </Typography>
                        </Stack>

                        {/* Actions */}
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            startIcon={<Edit />}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditTemplate(template);
                            }}
                            sx={{ flex: 1, color: COLORS.primary.main, borderColor: COLORS.primary.main }}
                            variant="outlined"
                          >
                            Edit
                          </Button>
                          <Button
                            size="small"
                            startIcon={<Send />}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTemplate(template);
                              setTestEmailDialogOpen(true);
                            }}
                            sx={{ flex: 1, color: COLORS.success.main, borderColor: COLORS.success.main }}
                            variant="outlined"
                          >
                            Test
                          </Button>
                          <Tooltip title="Duplicate">
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopyTemplate(template);
                              }}
                              sx={{ color: COLORS.info.main }}
                            >
                              <ContentCopy sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteTemplate(template);
                              }}
                              sx={{ color: COLORS.error.main }}
                            >
                              <Delete sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Stack>
                    </TemplateCard>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Preview Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Preview Controls */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    {selectedTemplate ? selectedTemplate.name : 'Select a template'}
                  </Typography>
                  <ToggleButtonGroup
                    value={previewDevice}
                    exclusive
                    onChange={(e, v) => v && setPreviewDevice(v)}
                    size="small"
                    sx={{
                      '& .MuiToggleButton-root': {
                        color: COLORS.text.tertiary,
                        borderColor: COLORS.border.main,
                        '&.Mui-selected': {
                          background: COLORS.primary.main,
                          color: '#fff',
                        },
                      },
                    }}
                  >
                    <ToggleButton value="desktop">
                      <Computer sx={{ mr: 0.5, fontSize: 18 }} /> Desktop
                    </ToggleButton>
                    <ToggleButton value="mobile">
                      <PhoneAndroid sx={{ mr: 0.5, fontSize: 18 }} /> Mobile
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Stack>

                {selectedTemplate ? (
                  <PreviewBox device={previewDevice}>
                    <Stack spacing={2}>
                      {/* Email Header */}
                      <Box sx={{ pb: 2, borderBottom: '1px solid #e5e7eb' }}>
                        <Typography sx={{ color: '#111827', fontWeight: 700, fontSize: '1.1rem', mb: 1 }}>
                          {selectedTemplate.subject.replace(/{{platform_name}}/g, 'HireAI')}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem' }}>H</Avatar>
                          <Typography sx={{ color: '#6b7280', fontSize: '0.875rem' }}>
                            from HireAI &lt;no-reply@hireai.com&gt;
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Email Body */}
                      <Box>
                        <Typography sx={{ color: '#111827', fontSize: '0.95rem', lineHeight: 1.7, mb: 2 }}>
                          {selectedTemplate.preview.replace(/{{user_name}}/g, 'John Doe').replace(/{{platform_name}}/g, 'HireAI')}
                        </Typography>
                        
                        {/* Sample CTA Button */}
                        <Button
                          variant="contained"
                          sx={{
                            background: COLORS.primary.main,
                            color: '#fff',
                            textTransform: 'none',
                            borderRadius: '8px',
                            padding: '12px 32px',
                            fontWeight: 600,
                            mb: 3,
                          }}
                        >
                          Get Started
                        </Button>

                        {/* Footer */}
                        <Box sx={{ pt: 3, borderTop: '1px solid #e5e7eb' }}>
                          <Typography sx={{ color: '#9ca3af', fontSize: '0.8rem', lineHeight: 1.6 }}>
                            Best regards,<br />
                            The HireAI Team<br /><br />
                            © 2024 HireAI. All rights reserved.<br />
                            123 Tech Street, San Francisco, CA 94105
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>
                  </PreviewBox>
                ) : (
                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                    <AlertTitle>No Template Selected</AlertTitle>
                    Please select a template from the library to preview.
                  </Alert>
                )}

                {/* Email Client Compatibility */}
                {selectedTemplate && (
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                      Email Client Compatibility
                    </Typography>
                    <Grid container spacing={2}>
                      {[
                        { name: 'Gmail', compatibility: 98, icon: '📧' },
                        { name: 'Outlook', compatibility: 95, icon: '📨' },
                        { name: 'Apple Mail', compatibility: 99, icon: '✉️' },
                        { name: 'Yahoo Mail', compatibility: 92, icon: '📮' },
                        { name: 'Mobile Clients', compatibility: 97, icon: '📱' },
                      ].map((client, i) => (
                        <Grid item xs={6} md={2.4} key={i}>
                          <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md, textAlign: 'center' }}>
                            <Typography sx={{ fontSize: '2rem', mb: 0.5 }}>{client.icon}</Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem', mb: 0.5 }}>
                              {client.name}
                            </Typography>
                            <Typography sx={{ color: COLORS.success.main, fontWeight: 700 }}>
                              {client.compatibility}%
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}
              </Stack>
            </Box>
          )}

          {/* Variables Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Dynamic Variables</AlertTitle>
                  Use these variables in your email templates to personalize content. They will be automatically replaced with actual values when emails are sent.
                </Alert>

                {/* Variables Grid */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Available Variables
                  </Typography>
                  <Grid container spacing={2}>
                    {TEMPLATE_VARIABLES.map((variable, i) => (
                      <Grid item xs={12} md={6} key={i}>
                        <Paper
                          sx={{
                            p: 2,
                            background: COLORS.background.secondary,
                            border: `1px solid ${COLORS.border.main}`,
                            borderRadius: RADIUS.md,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: COLORS.primary.main,
                            },
                          }}
                        >
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontFamily: 'monospace', mb: 0.5 }}>
                                {variable.name}
                              </Typography>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {variable.description}
                              </Typography>
                            </Box>
                            <Tooltip title="Copy">
                              <IconButton
                                size="small"
                                onClick={() => {
                                  navigator.clipboard.writeText(variable.name);
                                  setSnackbar({ open: true, message: 'Variable copied', severity: 'success' });
                                }}
                                sx={{ color: COLORS.primary.main }}
                              >
                                <ContentCopy sx={{ fontSize: 18 }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Variable Examples */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Usage Examples
                  </Typography>
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Stack spacing={2}>
                      {[
                        {
                          before: 'Hello {{user_name}}, welcome to {{platform_name}}!',
                          after: 'Hello John Doe, welcome to HireAI!',
                        },
                        {
                          before: 'Your interview is scheduled for {{interview_date}}.',
                          after: 'Your interview is scheduled for December 30, 2024 at 2:00 PM.',
                        },
                        {
                          before: 'Thank you for your payment of {{amount}}.',
                          after: 'Thank you for your payment of $99.00.',
                        },
                      ].map((example, i) => (
                        <Box key={i}>
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                            <Chip label="Before" size="small" sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }} />
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', fontFamily: 'monospace' }}>
                              {example.before}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Chip label="After" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                            <Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>
                              {example.after}
                            </Typography>
                          </Stack>
                          {i < 2 && <Divider sx={{ borderColor: COLORS.border.main, my: 2 }} />}
                        </Box>
                      ))}
                    </Stack>
                  </Paper>
                </Box>

                {/* Custom Variables */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Create Custom Variable
                  </Typography>
                  <Paper sx={{ p: 3, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={4}>
                        <TextField
                          label="Variable Name"
                          size="small"
                          fullWidth
                          placeholder="e.g., custom_field"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          label="Description"
                          size="small"
                          fullWidth
                          placeholder="Describe what this variable represents"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              color: '#fff',
                              '& fieldset': { borderColor: COLORS.border.main },
                            },
                            '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <PrimaryButton fullWidth startIcon={<Add />}>
                          Add
                        </PrimaryButton>
                      </Grid>
                    </Grid>
                  </Paper>
                </Box>
              </Stack>
            </Box>
          )}
        </GlassCard>

        {/* Edit Template Dialog */}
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
          {selectedTemplate && (
            <>
              <DialogTitle sx={{ color: '#fff', fontWeight: 700, borderBottom: `1px solid ${COLORS.border.main}` }}>
                Edit Template: {selectedTemplate.name}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <Stack spacing={3}>
                  {/* Subject Line */}
                  <TextField
                    label="Subject Line"
                    value={editData.subject}
                    onChange={(e) => {
                      setEditData({ ...editData, subject: e.target.value });
                      setHasChanges(true);
                    }}
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        color: '#fff',
                        '& fieldset': { borderColor: COLORS.border.main },
                      },
                      '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    }}
                  />

                  {/* Editor Toolbar */}
                  <EditorToolbar>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                        <FormatBold />
                      </IconButton>
                      <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                        <FormatItalic />
                      </IconButton>
                      <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                        <Link />
                      </IconButton>
                      <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                        <ListIcon />
                      </IconButton>
                      <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                        <FormatQuote />
                      </IconButton>
                      <IconButton size="small" sx={{ color: COLORS.text.tertiary }}>
                        <Image />
                      </IconButton>
                      <Divider orientation="vertical" flexItem sx={{ borderColor: COLORS.border.main, mx: 1 }} />
                      <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'flex', alignItems: 'center', px: 1 }}>
                        Insert Variable:
                      </Typography>
                      <VariableChip
                        label="{{user_name}}"
                        size="small"
                        onClick={() => handleInsertVariable('{{user_name}}')}
                      />
                      <VariableChip
                        label="{{platform_name}}"
                        size="small"
                        onClick={() => handleInsertVariable('{{platform_name}}')}
                      />
                    </Stack>
                  </EditorToolbar>

                  {/* Content Editor */}
                  <TextField
                    label="Email Content"
                    value={editData.content}
                    onChange={(e) => {
                      setEditData({ ...editData, content: e.target.value });
                      setHasChanges(true);
                    }}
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

                  {/* Options */}
                  <Stack direction="row" spacing={2}>
                    <FormControlLabel
                      control={<Switch defaultChecked sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main } }} />}
                      label={<Typography sx={{ color: '#fff' }}>Include header</Typography>}
                    />
                    <FormControlLabel
                      control={<Switch defaultChecked sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: COLORS.primary.main } }} />}
                      label={<Typography sx={{ color: '#fff' }}>Include footer</Typography>}
                    />
                  </Stack>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3, borderTop: `1px solid ${COLORS.border.main}` }}>
                <SecondaryButton onClick={() => setEditDialogOpen(false)}>
                  Cancel
                </SecondaryButton>
                <Button
                  startIcon={<Visibility />}
                  sx={{ color: COLORS.info.main }}
                >
                  Preview
                </Button>
                <PrimaryButton startIcon={<Save />} onClick={handleSave}>
                  Save Changes
                </PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Test Email Dialog */}
        <Dialog
          open={testEmailDialogOpen}
          onClose={() => setTestEmailDialogOpen(false)}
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
            Send Test Email
          </DialogTitle>
          <DialogContent sx={{ mt: 2 }}>
            <Stack spacing={3}>
              <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                Send a test email to verify the template before using it in production.
              </Alert>

              <TextField
                label="Recipient Email"
                type="email"
                fullWidth
                placeholder="test@example.com"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />

              <TextField
                label="Test Data (Optional)"
                multiline
                rows={4}
                fullWidth
                placeholder='{"user_name": "John Doe", "interview_date": "Dec 30, 2024"}'
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#fff',
                    fontFamily: 'monospace',
                    '& fieldset': { borderColor: COLORS.border.main },
                  },
                  '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <SecondaryButton onClick={() => setTestEmailDialogOpen(false)}>
              Cancel
            </SecondaryButton>
            <PrimaryButton startIcon={<Send />} onClick={handleSendTest}>
              Send Test Email
            </PrimaryButton>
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

export default EmailTemplates;