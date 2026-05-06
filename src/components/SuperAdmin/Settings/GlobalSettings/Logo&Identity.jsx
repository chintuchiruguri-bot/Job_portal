/**
 * ============================================================
 * 🎨 LOGO & IDENTITY - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive logo and brand identity management with:
 * - Multiple logo variations (primary, white, dark, icon)
 * - Logo upload and management
 * - Logo preview in different contexts
 * - Size specifications
 * - Format requirements
 * - Usage guidelines
 * - Download options
 * - Safe space visualization
 * - Brand mark management
 * - Watermark settings
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Switch, FormControlLabel, Tabs, Tab, ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Image, Save, Refresh, CloudUpload, Download, Visibility,
  Check, Cancel, AddPhotoAlternate, Delete, ContentCopy,
  ZoomIn, ZoomOut, Palette, Brightness4, Brightness7,
  CropOriginal, AspectRatio, FormatPaint, CheckCircle,
  ErrorOutline, Info, Warning, Business, SmartDisplay,
  Article, Public, Email, Description,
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

const UploadBox = styled(Box)({
  border: `2px dashed ${COLORS.border.main}`,
  borderRadius: RADIUS.lg,
  padding: '40px',
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  background: COLORS.background.secondary,
  '&:hover': {
    borderColor: COLORS.primary.main,
    background: COLORS.primary.bg,
  },
});

const LogoPreviewBox = styled(Box)(({ bgColor = '#ffffff' }) => ({
  width: '100%',
  height: 200,
  background: bgColor,
  borderRadius: RADIUS.lg,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: `1px solid ${COLORS.border.main}`,
  position: 'relative',
  overflow: 'hidden',
}));

const ContextPreviewCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(COLORS.primary.main, 0.2)}`,
  },
});

const GuidelineCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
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

// Mock Logo Data
const LOGO_VARIATIONS = [
  {
    id: 'primary',
    name: 'Primary Logo',
    description: 'Full color logo for light backgrounds',
    file: 'logo-primary.svg',
    size: '245 KB',
    dimensions: '2000x500px',
    format: 'SVG',
    uploaded: '2024-12-15',
    status: 'active',
  },
  {
    id: 'white',
    name: 'White Logo',
    description: 'White version for dark backgrounds',
    file: 'logo-white.svg',
    size: '198 KB',
    dimensions: '2000x500px',
    format: 'SVG',
    uploaded: '2024-12-15',
    status: 'active',
  },
  {
    id: 'dark',
    name: 'Dark Logo',
    description: 'Dark version for light backgrounds',
    file: 'logo-dark.svg',
    size: '203 KB',
    dimensions: '2000x500px',
    format: 'SVG',
    uploaded: '2024-12-15',
    status: 'active',
  },
  {
    id: 'icon',
    name: 'Icon/Symbol',
    description: 'Logo mark for small spaces',
    file: 'logo-icon.svg',
    size: '85 KB',
    dimensions: '500x500px',
    format: 'SVG',
    uploaded: '2024-12-15',
    status: 'active',
  },
];

const SIZE_SPECIFICATIONS = [
  { context: 'Website Header', minWidth: 180, maxWidth: 280, height: 60, format: 'SVG, PNG' },
  { context: 'Mobile App', minWidth: 160, maxWidth: 200, height: 48, format: 'SVG, PNG' },
  { context: 'Email Signature', minWidth: 200, maxWidth: 300, height: 60, format: 'PNG' },
  { context: 'Social Media Profile', minWidth: 400, maxWidth: 400, height: 400, format: 'PNG, JPG' },
  { context: 'Favicon', minWidth: 32, maxWidth: 32, height: 32, format: 'ICO, PNG' },
  { context: 'Print Materials', minWidth: 300, maxWidth: null, height: null, format: 'SVG, PDF, EPS' },
];

const USAGE_GUIDELINES = {
  dos: [
    'Always use official logo files provided',
    'Maintain minimum clear space around logo',
    'Use appropriate logo variation for background',
    'Ensure logo is clearly visible and legible',
    'Scale proportionally - maintain aspect ratio',
    'Use vector formats (SVG) when possible',
  ],
  donts: [
    'Do not distort, stretch or rotate the logo',
    'Do not change logo colors or add effects',
    'Do not use low-resolution versions',
    'Do not place logo on busy backgrounds',
    'Do not add drop shadows or outlines',
    'Do not recreate or modify the logo',
  ],
};

const CONTEXT_PREVIEWS = [
  {
    name: 'Website Header',
    icon: <Public />,
    bgColor: '#ffffff',
    logoColor: 'primary',
  },
  {
    name: 'Dark Mode',
    icon: <Brightness4 />,
    bgColor: '#0a0a0f',
    logoColor: 'white',
  },
  {
    name: 'Email',
    icon: <Email />,
    bgColor: '#f8fafc',
    logoColor: 'dark',
  },
  {
    name: 'Document',
    icon: <Description />,
    bgColor: '#ffffff',
    logoColor: 'primary',
  },
];

// Main Component
const LogoIdentity = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [previewBg, setPreviewBg] = useState('light');
  const [selectedVariation, setSelectedVariation] = useState('primary');

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Logo settings saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleReset = () => {
    setHasChanges(false);
    setSnackbar({ open: true, message: 'Changes discarded', severity: 'info' });
  };

  const handleUpload = (variationId) => {
    setHasChanges(true);
    setSnackbar({ open: true, message: 'Logo uploaded successfully', severity: 'success' });
  };

  const handleDownload = (variation) => {
    setSnackbar({ open: true, message: `Downloading ${variation.name}...`, severity: 'info' });
  };

  const handleDelete = (variation) => {
    setHasChanges(true);
    setSnackbar({ open: true, message: `${variation.name} deleted`, severity: 'warning' });
  };

  const getPreviewBgColor = () => {
    if (previewBg === 'light') return '#ffffff';
    if (previewBg === 'dark') return '#0a0a0f';
    if (previewBg === 'gray') return '#64748b';
    return '#ffffff';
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
                  <Image sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Logo & Identity
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Manage your platform's logo variations and brand identity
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
            <Tab label="Logo Variations" />
            <Tab label="Usage Guidelines" />
            <Tab label="Context Preview" />
            <Tab label="Download Assets" />
          </Tabs>

          {/* Logo Variations Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* Logo Preview Section */}
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                      Logo Preview
                    </Typography>
                    <ToggleButtonGroup
                      value={previewBg}
                      exclusive
                      onChange={(e, v) => v && setPreviewBg(v)}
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
                      <ToggleButton value="light">
                        <Brightness7 sx={{ mr: 0.5, fontSize: 18 }} /> Light
                      </ToggleButton>
                      <ToggleButton value="dark">
                        <Brightness4 sx={{ mr: 0.5, fontSize: 18 }} /> Dark
                      </ToggleButton>
                      <ToggleButton value="gray">
                        <Palette sx={{ mr: 0.5, fontSize: 18 }} /> Gray
                      </ToggleButton>
                    </ToggleButtonGroup>
                  </Stack>

                  <LogoPreviewBox bgColor={getPreviewBgColor()}>
                    {/* Placeholder logo - would show actual uploaded logo */}
                    <Box
                      sx={{
                        width: 240,
                        height: 60,
                        background: previewBg === 'dark' ? '#ffffff' : GRADIENTS.primary,
                        borderRadius: RADIUS.sm,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                      }}
                    >
                      <Typography sx={{ color: previewBg === 'dark' ? COLORS.primary.main : '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                        HireAI
                      </Typography>
                    </Box>

                    {/* Clear space visualization */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        border: `2px dashed ${alpha(COLORS.primary.main, 0.3)}`,
                        pointerEvents: 'none',
                      }}
                    />
                  </LogoPreviewBox>

                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mt: 1, textAlign: 'center' }}>
                    Dashed border indicates minimum clear space (20px)
                  </Typography>
                </Box>

                {/* Logo Variations Grid */}
                <Grid container spacing={3}>
                  {LOGO_VARIATIONS.map((variation, i) => (
                    <Grid item xs={12} md={6} key={variation.id}>
                      <ContextPreviewCard sx={{ animation: `${fadeIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          {/* Header */}
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Box>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {variation.name}
                                </Typography>
                                <Chip
                                  icon={<CheckCircle />}
                                  label={variation.status}
                                  size="small"
                                  sx={{
                                    background: COLORS.success.bg,
                                    color: COLORS.success.main,
                                    textTransform: 'capitalize',
                                    fontWeight: 600,
                                    fontSize: '0.7rem',
                                    height: 20,
                                  }}
                                />
                              </Stack>
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                {variation.description}
                              </Typography>
                            </Box>
                          </Stack>

                          {/* Upload/Preview Area */}
                          <UploadBox>
                            <Image sx={{ fontSize: 64, color: COLORS.text.tertiary, mb: 2 }} />
                            <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                              {variation.file}
                            </Typography>
                            <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 2 }}>
                              <Chip label={variation.format} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }} />
                              <Chip label={variation.dimensions} size="small" sx={{ background: COLORS.info.bg, color: COLORS.info.main }} />
                              <Chip label={variation.size} size="small" sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }} />
                            </Stack>
                            <input
                              type="file"
                              accept=".svg,.png,.jpg"
                              style={{ display: 'none' }}
                              id={`logo-upload-${variation.id}`}
                              onChange={() => handleUpload(variation.id)}
                            />
                            <label htmlFor={`logo-upload-${variation.id}`}>
                              <Button
                                component="span"
                                startIcon={<AddPhotoAlternate />}
                                sx={{ color: COLORS.primary.main }}
                              >
                                Replace Logo
                              </Button>
                            </label>
                          </UploadBox>

                          {/* Metadata */}
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                Uploaded:
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                                {variation.uploaded}
                              </Typography>
                            </Stack>
                          </Stack>

                          {/* Actions */}
                          <Stack direction="row" spacing={1}>
                            <Button
                              size="small"
                              startIcon={<Visibility />}
                              sx={{ flex: 1, color: COLORS.info.main, borderColor: COLORS.info.main }}
                              variant="outlined"
                            >
                              Preview
                            </Button>
                            <Button
                              size="small"
                              startIcon={<Download />}
                              onClick={() => handleDownload(variation)}
                              sx={{ flex: 1, color: COLORS.success.main, borderColor: COLORS.success.main }}
                              variant="outlined"
                            >
                              Download
                            </Button>
                            <Tooltip title="Delete">
                              <IconButton
                                size="small"
                                onClick={() => handleDelete(variation)}
                                sx={{ color: COLORS.error.main }}
                              >
                                <Delete />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      </ContextPreviewCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Size Specifications */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Size Specifications
                  </Typography>
                  <Paper sx={{ background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.lg }}>
                    <Box sx={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                          <tr style={{ borderBottom: `1px solid ${COLORS.border.main}` }}>
                            <th style={{ padding: '16px', textAlign: 'left', color: '#fff', fontWeight: 700 }}>Context</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: '#fff', fontWeight: 700 }}>Min Width</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: '#fff', fontWeight: 700 }}>Max Width</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: '#fff', fontWeight: 700 }}>Height</th>
                            <th style={{ padding: '16px', textAlign: 'left', color: '#fff', fontWeight: 700 }}>Format</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SIZE_SPECIFICATIONS.map((spec, i) => (
                            <tr key={i} style={{ borderBottom: i < SIZE_SPECIFICATIONS.length - 1 ? `1px solid ${COLORS.border.main}` : 'none' }}>
                              <td style={{ padding: '16px', color: '#fff', fontWeight: 600 }}>{spec.context}</td>
                              <td style={{ padding: '16px', color: COLORS.primary.main }}>{spec.minWidth}px</td>
                              <td style={{ padding: '16px', color: COLORS.warning.main }}>{spec.maxWidth ? `${spec.maxWidth}px` : 'No limit'}</td>
                              <td style={{ padding: '16px', color: COLORS.info.main }}>{spec.height ? `${spec.height}px` : 'Auto'}</td>
                              <td style={{ padding: '16px', color: COLORS.text.tertiary }}>{spec.format}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </Box>
                  </Paper>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Usage Guidelines Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Logo Usage Guidelines</AlertTitle>
                  Follow these guidelines to maintain consistent brand representation across all channels.
                </Alert>

                <Grid container spacing={3}>
                  {/* Do's */}
                  <Grid item xs={12} md={6}>
                    <GuidelineCard>
                      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                        <Avatar sx={{ width: 40, height: 40, background: COLORS.success.bg }}>
                          <Check sx={{ color: COLORS.success.main }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                          Do's
                        </Typography>
                      </Stack>
                      <Stack spacing={1.5}>
                        {USAGE_GUIDELINES.dos.map((rule, i) => (
                          <Stack key={i} direction="row" spacing={1.5} alignItems="flex-start">
                            <Check sx={{ color: COLORS.success.main, fontSize: 20, mt: 0.25, flexShrink: 0 }} />
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {rule}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </GuidelineCard>
                  </Grid>

                  {/* Don'ts */}
                  <Grid item xs={12} md={6}>
                    <GuidelineCard>
                      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                        <Avatar sx={{ width: 40, height: 40, background: COLORS.error.bg }}>
                          <Cancel sx={{ color: COLORS.error.main }} />
                        </Avatar>
                        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                          Don'ts
                        </Typography>
                      </Stack>
                      <Stack spacing={1.5}>
                        {USAGE_GUIDELINES.donts.map((rule, i) => (
                          <Stack key={i} direction="row" spacing={1.5} alignItems="flex-start">
                            <Cancel sx={{ color: COLORS.error.main, fontSize: 20, mt: 0.25, flexShrink: 0 }} />
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                              {rule}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </GuidelineCard>
                  </Grid>
                </Grid>

                {/* Clear Space Guidelines */}
                <GuidelineCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Clear Space Requirements
                  </Typography>
                  <Stack spacing={2}>
                    <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem' }}>
                      Always maintain a minimum clear space around the logo equal to the height of the letter "H" in HireAI. 
                      This ensures the logo has proper breathing room and remains visually distinct.
                    </Typography>
                    <Box
                      sx={{
                        width: '100%',
                        maxWidth: 400,
                        height: 150,
                        background: '#ffffff',
                        borderRadius: RADIUS.md,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        margin: '0 auto',
                      }}
                    >
                      <Box
                        sx={{
                          width: 180,
                          height: 48,
                          background: GRADIENTS.primary,
                          borderRadius: RADIUS.xs,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                          HireAI
                        </Typography>
                      </Box>
                      {/* Clear space indicators */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 20,
                          left: 20,
                          right: 20,
                          bottom: 20,
                          border: `2px dashed ${COLORS.primary.main}`,
                          pointerEvents: 'none',
                        }}
                      />
                    </Box>
                  </Stack>
                </GuidelineCard>

                {/* Aspect Ratio */}
                <GuidelineCard>
                  <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Maintain Aspect Ratio
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" sx={{ color: COLORS.success.main, display: 'block', mb: 1, fontWeight: 600 }}>
                          ✓ CORRECT
                        </Typography>
                        <Box
                          sx={{
                            width: '100%',
                            height: 100,
                            background: '#ffffff',
                            borderRadius: RADIUS.md,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              width: 160,
                              height: 40,
                              background: GRADIENTS.primary,
                              borderRadius: RADIUS.xs,
                            }}
                          />
                        </Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mt: 1 }}>
                          Proportional scaling
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" sx={{ color: COLORS.error.main, display: 'block', mb: 1, fontWeight: 600 }}>
                          ✗ INCORRECT
                        </Typography>
                        <Box
                          sx={{
                            width: '100%',
                            height: 100,
                            background: '#ffffff',
                            borderRadius: RADIUS.md,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              width: 180,
                              height: 60,
                              background: GRADIENTS.primary,
                              borderRadius: RADIUS.xs,
                              opacity: 0.5,
                            }}
                          />
                        </Box>
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mt: 1 }}>
                          Stretched/distorted
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </GuidelineCard>
              </Stack>
            </Box>
          )}

          {/* Context Preview Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  Logo in Different Contexts
                </Typography>

                <Grid container spacing={3}>
                  {CONTEXT_PREVIEWS.map((context, i) => (
                    <Grid item xs={12} md={6} key={i}>
                      <ContextPreviewCard sx={{ animation: `${scaleIn} 0.5s ease-out ${i * 0.1}s both` }}>
                        <Stack spacing={2}>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ width: 40, height: 40, background: alpha(COLORS.primary.main, 0.15), color: COLORS.primary.main }}>
                              {context.icon}
                            </Avatar>
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {context.name}
                            </Typography>
                          </Stack>

                          <Box
                            sx={{
                              width: '100%',
                              height: 200,
                              background: context.bgColor,
                              borderRadius: RADIUS.md,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              border: `1px solid ${COLORS.border.main}`,
                            }}
                          >
                            <Box
                              sx={{
                                width: 200,
                                height: 50,
                                background: context.bgColor === '#0a0a0f' ? '#ffffff' : GRADIENTS.primary,
                                borderRadius: RADIUS.xs,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Typography sx={{ color: context.bgColor === '#0a0a0f' ? COLORS.primary.main : '#fff', fontWeight: 700, fontSize: '1.2rem' }}>
                                HireAI
                              </Typography>
                            </Box>
                          </Box>

                          <Stack direction="row" spacing={1}>
                            <Chip label={context.logoColor} size="small" sx={{ background: COLORS.primary.bg, color: COLORS.primary.main }} />
                            <Chip label="Proper contrast" size="small" sx={{ background: COLORS.success.bg, color: COLORS.success.main }} />
                          </Stack>
                        </Stack>
                      </ContextPreviewCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Additional Context Examples */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Social Media Variations
                  </Typography>
                  <Grid container spacing={2}>
                    {[
                      { name: 'Profile Picture', size: '400x400px', aspect: '1:1' },
                      { name: 'Cover Photo', size: '1500x500px', aspect: '3:1' },
                      { name: 'Story/Post', size: '1080x1920px', aspect: '9:16' },
                      { name: 'Banner Ad', size: '728x90px', aspect: '~8:1' },
                    ].map((variant, i) => (
                      <Grid item xs={6} md={3} key={i}>
                        <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md, textAlign: 'center' }}>
                          <AspectRatio sx={{ fontSize: 32, color: COLORS.primary.main, mb: 1 }} />
                          <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem', mb: 0.5 }}>
                            {variant.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                            {variant.size}
                          </Typography>
                          <Chip label={variant.aspect} size="small" sx={{ mt: 1, background: COLORS.info.bg, color: COLORS.info.main }} />
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Download Assets Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>Logo Asset Package</AlertTitle>
                  Download all logo variations in multiple formats for different use cases.
                </Alert>

                {/* Quick Download Buttons */}
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <PrimaryButton fullWidth startIcon={<Download />}>
                      Download All Assets (ZIP)
                    </PrimaryButton>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <SecondaryButton fullWidth startIcon={<Download />}>
                      Download Web Package
                    </SecondaryButton>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <SecondaryButton fullWidth startIcon={<Download />}>
                      Download Print Package
                    </SecondaryButton>
                  </Grid>
                </Grid>

                {/* Individual Downloads */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Individual Assets
                  </Typography>
                  <Stack spacing={2}>
                    {LOGO_VARIATIONS.map((variation, i) => (
                      <GuidelineCard key={variation.id}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={5}>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Avatar sx={{ width: 48, height: 48, background: COLORS.primary.bg }}>
                                <Image sx={{ color: COLORS.primary.main }} />
                              </Avatar>
                              <Box>
                                <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                                  {variation.name}
                                </Typography>
                                <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                  {variation.dimensions}
                                </Typography>
                              </Box>
                            </Stack>
                          </Grid>
                          <Grid item xs={12} md={3}>
                            <Stack direction="row" spacing={1}>
                              <Chip label={variation.format} size="small" sx={{ background: COLORS.info.bg, color: COLORS.info.main }} />
                              <Chip label={variation.size} size="small" sx={{ background: COLORS.warning.bg, color: COLORS.warning.main }} />
                            </Stack>
                          </Grid>
                          <Grid item xs={12} md={4}>
                            <Stack direction="row" spacing={1} justifyContent="flex-end">
                              <Button size="small" startIcon={<Download />} sx={{ color: COLORS.primary.main }}>
                                SVG
                              </Button>
                              <Button size="small" startIcon={<Download />} sx={{ color: COLORS.primary.main }}>
                                PNG
                              </Button>
                              <Button size="small" startIcon={<Download />} sx={{ color: COLORS.primary.main }}>
                                PDF
                              </Button>
                            </Stack>
                          </Grid>
                        </Grid>
                      </GuidelineCard>
                    ))}
                  </Stack>
                </Box>

                {/* File Format Guide */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    File Format Guide
                  </Typography>
                  <Grid container spacing={2}>
                    {[
                      { format: 'SVG', use: 'Web & Digital', quality: 'Vector (Scalable)', color: COLORS.primary.main },
                      { format: 'PNG', use: 'Web & Digital', quality: 'Raster (Transparent)', color: COLORS.success.main },
                      { format: 'JPG', use: 'Photos & Images', quality: 'Raster (Compressed)', color: COLORS.warning.main },
                      { format: 'PDF', use: 'Print & Documents', quality: 'Vector (Print-ready)', color: COLORS.info.main },
                      { format: 'EPS', use: 'Professional Print', quality: 'Vector (Industry std)', color: COLORS.secondary.main },
                      { format: 'ICO', use: 'Favicon', quality: 'Raster (Multi-size)', color: COLORS.error.main },
                    ].map((fmt, i) => (
                      <Grid item xs={6} md={4} key={i}>
                        <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md }}>
                          <Stack spacing={1}>
                            <Chip label={fmt.format} sx={{ background: alpha(fmt.color, 0.15), color: fmt.color, fontWeight: 700 }} />
                            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                              {fmt.use}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              {fmt.quality}
                            </Typography>
                          </Stack>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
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

export default LogoIdentity;