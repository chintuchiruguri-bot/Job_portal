/**
 * ============================================================
 * 🎨 BRANDING - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive platform branding management with:
 * - Platform name & tagline
 * - Brand voice & messaging
 * - Favicon management
 * - Social media metadata
 * - Brand guidelines
 * - Platform description
 * - Mission & vision
 * - Brand assets preview
 * - SEO metadata
 * - Multi-language support
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, TextField, Switch, FormControlLabel, Select, MenuItem,
  FormControl, InputLabel, Tabs, Tab,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Palette, Save, Refresh, CloudUpload, Visibility, Edit,
  Check, Cancel, Image, Language, Description, Public,
  TrendingUp, Business, Info, AddPhotoAlternate,
  Facebook, Twitter, LinkedIn, Instagram, YouTube,
  ContentCopy, Download, Delete, Settings,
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

const UploadBox = styled(Box)({
  border: `2px dashed ${COLORS.border.main}`,
  borderRadius: RADIUS.lg,
  padding: '40px',
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: COLORS.primary.main,
    background: COLORS.primary.bg,
  },
});

const PreviewCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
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

// Mock Branding Data
const BRANDING_DATA = {
  platformName: 'HireAI',
  tagline: 'AI-Powered Hiring Made Simple',
  description: 'Transform your hiring process with intelligent AI interviews, automated screening, and data-driven candidate insights.',
  mission: 'To revolutionize the recruitment industry by making hiring faster, fairer, and more efficient through cutting-edge AI technology.',
  vision: 'To be the world\'s leading AI-powered hiring platform, connecting millions of job seekers with their dream opportunities.',
  brandVoice: 'Professional yet approachable, innovative, trustworthy, empowering',
  targetAudience: 'HR professionals, recruiters, hiring managers, and enterprise organizations',
  valueProposition: 'Save 70% of screening time while improving candidate quality by 45%',
  favicon: '/favicon.ico',
  seoTitle: 'HireAI - AI-Powered Hiring & Recruitment Platform',
  seoDescription: 'Streamline your hiring process with AI-powered interviews, automated candidate screening, and intelligent matching. Join 10,000+ companies hiring smarter.',
  seoKeywords: 'AI hiring, recruitment software, video interview platform, candidate screening, automated hiring',
  socialPreview: {
    title: 'HireAI - Revolutionizing Recruitment with AI',
    description: 'Transform your hiring process with intelligent AI interviews',
    image: '/social-preview.jpg',
  },
};

const SOCIAL_PLATFORMS = [
  { name: 'Facebook', icon: <Facebook />, color: '#1877f2', handle: '@hireai' },
  { name: 'Twitter', icon: <Twitter />, color: '#1da1f2', handle: '@hire_ai' },
  { name: 'LinkedIn', icon: <LinkedIn />, color: '#0077b5', handle: 'company/hireai' },
  { name: 'Instagram', icon: <Instagram />, color: '#e4405f', handle: '@hireai' },
  { name: 'YouTube', icon: <YouTube />, color: '#ff0000', handle: '@HireAIPlatform' },
];

const BRAND_GUIDELINES = [
  {
    category: 'Logo Usage',
    rules: [
      'Maintain minimum clear space of 20px around logo',
      'Do not distort or stretch the logo',
      'Use provided color variations only',
      'Minimum size: 32px height for digital, 0.5 inch for print',
    ],
  },
  {
    category: 'Typography',
    rules: [
      'Primary font: Inter (Headings)',
      'Secondary font: Inter (Body text)',
      'Minimum font size: 14px for body text',
      'Line height: 1.5 for optimal readability',
    ],
  },
  {
    category: 'Color Application',
    rules: [
      'Use primary colors for CTAs and key elements',
      'Maintain WCAG AA contrast ratios',
      'Use neutral colors for text hierarchy',
      'Limit color palette to maintain consistency',
    ],
  },
  {
    category: 'Voice & Tone',
    rules: [
      'Professional yet approachable in all communications',
      'Use active voice and clear language',
      'Avoid jargon unless addressing technical audience',
      'Be concise and action-oriented',
    ],
  },
];

// Main Component
const Branding = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  
  const [brandingData, setBrandingData] = useState(BRANDING_DATA);

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Branding settings saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleReset = () => {
    setBrandingData(BRANDING_DATA);
    setHasChanges(false);
    setSnackbar({ open: true, message: 'Changes discarded', severity: 'info' });
  };

  const handleChange = (field, value) => {
    setBrandingData({ ...brandingData, [field]: value });
    setHasChanges(true);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setSnackbar({ open: true, message: 'Copied to clipboard', severity: 'success' });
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
                  <Palette sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Platform Branding
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage your platform's brand identity and messaging
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                {hasChanges && (
                  <SecondaryButton startIcon={<Cancel />} onClick={handleReset}>
                    Discard
                  </SecondaryButton>
                )}
                <PrimaryButton 
                  startIcon={<Save />} 
                  onClick={handleSave}
                  disabled={!hasChanges}
                >
                  Save Changes
                </PrimaryButton>
              </Stack>
            </Grid>
          </Grid>
        </PageHeader>

        {/* Unsaved Changes Alert */}
        {hasChanges && (
          <Alert 
            severity="warning" 
            sx={{ 
              mb: 3, 
              background: alpha(COLORS.warning.main, 0.1),
              border: `1px solid ${COLORS.warning.main}`,
              borderRadius: RADIUS.lg,
            }}
          >
            <AlertTitle>Unsaved Changes</AlertTitle>
            You have unsaved changes. Click "Save Changes" to apply them.
          </Alert>
        )}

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
            <Tab label="Basic Information" />
            <Tab label="Brand Messaging" />
            <Tab label="SEO & Social" />
            <Tab label="Brand Guidelines" />
          </Tabs>

          {/* Basic Information Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* Platform Name & Tagline */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Platform Name"
                      value={brandingData.platformName}
                      onChange={(e) => handleChange('platformName', e.target.value)}
                      fullWidth
                      required
                      helperText="Your platform's official name"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                        '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Tagline"
                      value={brandingData.tagline}
                      onChange={(e) => handleChange('tagline', e.target.value)}
                      fullWidth
                      required
                      helperText="Short, memorable phrase (max 60 characters)"
                      inputProps={{ maxLength: 60 }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                        '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                      }}
                    />
                  </Grid>
                </Grid>

                {/* Platform Description */}
                <TextField
                  label="Platform Description"
                  value={brandingData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                  required
                  helperText="Brief description of your platform (150-200 characters)"
                  inputProps={{ maxLength: 200 }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />

                {/* Favicon Upload */}
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Favicon
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={8}>
                      <UploadBox>
                        <CloudUpload sx={{ fontSize: 48, color: COLORS.primary.main, mb: 2 }} />
                        <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                          Upload Favicon
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          Recommended: 32x32px or 16x16px, ICO or PNG format
                        </Typography>
                        <input
                          type="file"
                          accept=".ico,.png"
                          style={{ display: 'none' }}
                          id="favicon-upload"
                        />
                        <label htmlFor="favicon-upload">
                          <Button
                            component="span"
                            startIcon={<AddPhotoAlternate />}
                            sx={{ mt: 2, color: COLORS.primary.main }}
                          >
                            Choose File
                          </Button>
                        </label>
                      </UploadBox>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <PreviewCard>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 2 }}>
                          Current Favicon
                        </Typography>
                        <Box
                          sx={{
                            width: 64,
                            height: 64,
                            background: COLORS.background.paper,
                            borderRadius: RADIUS.sm,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: `1px solid ${COLORS.border.main}`,
                          }}
                        >
                          <Image sx={{ color: COLORS.text.tertiary, fontSize: 32 }} />
                        </Box>
                        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                          <Tooltip title="Preview">
                            <IconButton size="small" sx={{ color: COLORS.info.main }}>
                              <Visibility />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Download">
                            <IconButton size="small" sx={{ color: COLORS.success.main }}>
                              <Download />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" sx={{ color: COLORS.error.main }}>
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </PreviewCard>
                    </Grid>
                  </Grid>
                </Box>

                {/* Preview Section */}
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Browser Tab Preview
                  </Typography>
                  <PreviewCard>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ width: 40, height: 40, background: COLORS.primary.main }}>
                        <Business />
                      </Avatar>
                      <Box>
                        <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                          {brandingData.platformName}
                        </Typography>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                          {brandingData.tagline}
                        </Typography>
                      </Box>
                    </Stack>
                  </PreviewCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Brand Messaging Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* Mission */}
                <TextField
                  label="Mission Statement"
                  value={brandingData.mission}
                  onChange={(e) => handleChange('mission', e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                  required
                  helperText="What is your platform's purpose and goal?"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />

                {/* Vision */}
                <TextField
                  label="Vision Statement"
                  value={brandingData.vision}
                  onChange={(e) => handleChange('vision', e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                  required
                  helperText="Where do you see your platform in the future?"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />

                {/* Brand Voice */}
                <TextField
                  label="Brand Voice"
                  value={brandingData.brandVoice}
                  onChange={(e) => handleChange('brandVoice', e.target.value)}
                  fullWidth
                  required
                  helperText="Describe your brand's personality and tone"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />

                {/* Target Audience */}
                <TextField
                  label="Target Audience"
                  value={brandingData.targetAudience}
                  onChange={(e) => handleChange('targetAudience', e.target.value)}
                  fullWidth
                  required
                  helperText="Who is your primary audience?"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />

                {/* Value Proposition */}
                <TextField
                  label="Value Proposition"
                  value={brandingData.valueProposition}
                  onChange={(e) => handleChange('valueProposition', e.target.value)}
                  multiline
                  rows={2}
                  fullWidth
                  required
                  helperText="What unique value do you provide?"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: '#fff',
                      '& fieldset': { borderColor: COLORS.border.main },
                    },
                    '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                    '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                  }}
                />

                {/* Messaging Preview */}
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Preview
                  </Typography>
                  <PreviewCard>
                    <Stack spacing={2}>
                      <Box>
                        <Chip label="Mission" size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main, mb: 1 }} />
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {brandingData.mission}
                        </Typography>
                      </Box>
                      <Divider sx={{ borderColor: COLORS.border.main }} />
                      <Box>
                        <Chip label="Vision" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main, mb: 1 }} />
                        <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                          {brandingData.vision}
                        </Typography>
                      </Box>
                    </Stack>
                  </PreviewCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* SEO & Social Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* SEO Settings */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    SEO Metadata
                  </Typography>
                  <Stack spacing={3}>
                    <TextField
                      label="SEO Title"
                      value={brandingData.seoTitle}
                      onChange={(e) => handleChange('seoTitle', e.target.value)}
                      fullWidth
                      required
                      helperText={`${brandingData.seoTitle.length}/60 characters (optimal: 50-60)`}
                      inputProps={{ maxLength: 60 }}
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
                      label="SEO Description"
                      value={brandingData.seoDescription}
                      onChange={(e) => handleChange('seoDescription', e.target.value)}
                      multiline
                      rows={3}
                      fullWidth
                      required
                      helperText={`${brandingData.seoDescription.length}/160 characters (optimal: 120-160)`}
                      inputProps={{ maxLength: 160 }}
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
                      label="SEO Keywords"
                      value={brandingData.seoKeywords}
                      onChange={(e) => handleChange('seoKeywords', e.target.value)}
                      fullWidth
                      helperText="Comma-separated keywords (5-10 recommended)"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          color: '#fff',
                          '& fieldset': { borderColor: COLORS.border.main },
                        },
                        '& .MuiInputLabel-root': { color: COLORS.text.tertiary },
                        '& .MuiFormHelperText-root': { color: COLORS.text.tertiary },
                      }}
                    />
                  </Stack>
                </Box>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                {/* Social Media */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Social Media Profiles
                  </Typography>
                  <Grid container spacing={2}>
                    {SOCIAL_PLATFORMS.map((platform, i) => (
                      <Grid item xs={12} md={6} key={i}>
                        <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ width: 40, height: 40, background: alpha(platform.color, 0.15), color: platform.color }}>
                              {platform.icon}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem', mb: 0.5 }}>
                                {platform.name}
                              </Typography>
                              <TextField
                                size="small"
                                defaultValue={platform.handle}
                                fullWidth
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    color: '#fff',
                                    fontSize: '0.875rem',
                                    '& fieldset': { borderColor: COLORS.border.main },
                                  },
                                }}
                              />
                            </Box>
                            <Tooltip title="Copy">
                              <IconButton size="small" onClick={() => handleCopy(platform.handle)} sx={{ color: COLORS.primary.main }}>
                                <ContentCopy />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                <Divider sx={{ borderColor: COLORS.border.main }} />

                {/* Social Preview */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Social Media Preview
                  </Typography>
                  <PreviewCard>
                    <Box
                      sx={{
                        width: '100%',
                        height: 200,
                        background: `linear-gradient(135deg, ${COLORS.primary.main} 0%, ${COLORS.secondary.main} 100%)`,
                        borderRadius: RADIUS.md,
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Image sx={{ fontSize: 64, color: 'rgba(255,255,255,0.3)' }} />
                    </Box>
                    <Typography sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                      {brandingData.socialPreview.title}
                    </Typography>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', mb: 1 }}>
                      {brandingData.socialPreview.description}
                    </Typography>
                    <Typography sx={{ color: COLORS.primary.main, fontSize: '0.75rem' }}>
                      platform.com
                    </Typography>
                  </PreviewCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Brand Guidelines Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Brand Guidelines</AlertTitle>
                  These guidelines ensure consistent brand representation across all touchpoints.
                </Alert>

                {BRAND_GUIDELINES.map((guideline, i) => (
                  <PreviewCard key={i}>
                    <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                      {guideline.category}
                    </Typography>
                    <Stack spacing={1.5}>
                      {guideline.rules.map((rule, idx) => (
                        <Stack key={idx} direction="row" spacing={1.5} alignItems="flex-start">
                          <Check sx={{ color: COLORS.success.main, fontSize: 20, mt: 0.25 }} />
                          <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                            {rule}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </PreviewCard>
                ))}

                {/* Download Guidelines */}
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <PrimaryButton startIcon={<Download />}>
                    Download Complete Brand Guidelines (PDF)
                  </PrimaryButton>
                </Box>
              </Stack>
            </Box>
          )}
        </GlassCard>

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

export default Branding;