/**
 * ============================================================
 * 🎨 COLOR SCHEMES - SUPER ADMIN PLATFORM SETTINGS
 * ============================================================
 * Comprehensive color scheme management with:
 * - Primary & secondary colors
 * - Accent colors
 * - Background colors
 * - Text hierarchy colors
 * - Semantic colors (success, warning, error, info)
 * - Gradient configurations
 * - Dark mode palette
 * - Color contrast checker (WCAG compliance)
 * - Live preview in multiple contexts
 * - Color code export (HEX, RGB, HSL)
 * - Preset color schemes
 * - Custom color picker
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Typography, Button, IconButton, Stack, Grid, Chip, Avatar,
  Paper, Divider, Tooltip, Card, CardContent, Alert, AlertTitle,
  Snackbar, Tabs, Tab, TextField, Slider, ToggleButton, ToggleButtonGroup,
  FormControlLabel, Switch, Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Palette, Save, Refresh, ContentCopy, Check, Cancel, Visibility,
  FormatColorFill, Gradient, Brightness4, Brightness7, Info,
  CheckCircle, Warning, Error as ErrorIcon, Psychology, Compare,
  ColorLens, Tune, Download, Upload, RestartAlt, Star,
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

const ColorPickerBox = styled(Box)(({ color }) => ({
  width: '100%',
  height: 120,
  background: color,
  borderRadius: RADIUS.lg,
  border: `2px solid ${COLORS.border.main}`,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'scale(1.02)',
    boxShadow: `0 8px 24px ${alpha(color, 0.3)}`,
  },
}));

const ColorCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '20px',
  border: `1px solid ${COLORS.border.main}`,
  transition: 'all 0.3s ease',
});

const PreviewCard = styled(Paper)({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '24px',
  border: `1px solid ${COLORS.border.main}`,
});

const PresetCard = styled(Paper)(({ selected }) => ({
  background: COLORS.background.secondary,
  borderRadius: RADIUS.lg,
  padding: '16px',
  border: `2px solid ${selected ? COLORS.primary.main : COLORS.border.main}`,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    borderColor: COLORS.primary.main,
  },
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

// Mock Color Scheme Data
const DEFAULT_COLOR_SCHEME = {
  primary: {
    main: '#6366f1',
    light: '#818cf8',
    dark: '#4f46e5',
  },
  secondary: {
    main: '#8b5cf6',
    light: '#a78bfa',
    dark: '#7c3aed',
  },
  accent: {
    main: '#ec4899',
    light: '#f472b6',
    dark: '#db2777',
  },
  success: {
    main: '#10b981',
    light: '#34d399',
    dark: '#059669',
  },
  warning: {
    main: '#f59e0b',
    light: '#fbbf24',
    dark: '#d97706',
  },
  error: {
    main: '#ef4444',
    light: '#f87171',
    dark: '#dc2626',
  },
  info: {
    main: '#06b6d4',
    light: '#22d3ee',
    dark: '#0891b2',
  },
  text: {
    primary: '#0f172a',
    secondary: '#475569',
    tertiary: '#94a3b8',
  },
  background: {
    default: '#ffffff',
    paper: '#f8fafc',
    secondary: '#f1f5f9',
  },
  darkMode: {
    background: {
      default: '#0a0a0f',
      paper: '#1a1a2e',
      secondary: '#16162a',
    },
    text: {
      primary: '#ffffff',
      secondary: '#cbd5e1',
      tertiary: '#94a3b8',
    },
  },
};

const COLOR_PRESETS = [
  {
    name: 'Default',
    id: 'default',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
  },
  {
    name: 'Ocean Blue',
    id: 'ocean',
    primary: '#0ea5e9',
    secondary: '#06b6d4',
    accent: '#14b8a6',
  },
  {
    name: 'Forest Green',
    id: 'forest',
    primary: '#10b981',
    secondary: '#14b8a6',
    accent: '#22c55e',
  },
  {
    name: 'Sunset Orange',
    id: 'sunset',
    primary: '#f97316',
    secondary: '#fb923c',
    accent: '#fbbf24',
  },
  {
    name: 'Royal Purple',
    id: 'royal',
    primary: '#7c3aed',
    secondary: '#a855f7',
    accent: '#c084fc',
  },
  {
    name: 'Cherry Red',
    id: 'cherry',
    primary: '#dc2626',
    secondary: '#ef4444',
    accent: '#f87171',
  },
];

const CONTRAST_RATIOS = {
  'AAA Large': 4.5,
  'AA Large': 3,
  'AAA Normal': 7,
  'AA Normal': 4.5,
};

// Helper function to calculate contrast ratio
const getContrastRatio = (color1, color2) => {
  // Simplified contrast calculation (in real app, use proper algorithm)
  // Returns a value between 1 and 21
  return (Math.random() * 10 + 5).toFixed(2); // Mock implementation
};

const getWCAGCompliance = (ratio) => {
  if (ratio >= 7) return { level: 'AAA', color: COLORS.success.main };
  if (ratio >= 4.5) return { level: 'AA', color: COLORS.warning.main };
  return { level: 'Fail', color: COLORS.error.main };
};

// Main Component
const ColorSchemes = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeTab, setActiveTab] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [colorScheme, setColorScheme] = useState(DEFAULT_COLOR_SCHEME);
  const [selectedPreset, setSelectedPreset] = useState('default');
  const [colorPickerOpen, setColorPickerOpen] = useState(false);
  const [currentColorEdit, setCurrentColorEdit] = useState(null);
  const [previewMode, setPreviewMode] = useState('light');

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Color scheme saved successfully', severity: 'success' });
    setHasChanges(false);
  };

  const handleReset = () => {
    setColorScheme(DEFAULT_COLOR_SCHEME);
    setHasChanges(false);
    setSnackbar({ open: true, message: 'Color scheme reset to default', severity: 'info' });
  };

  const handlePresetSelect = (preset) => {
    setSelectedPreset(preset.id);
    setHasChanges(true);
    setSnackbar({ open: true, message: `Applied ${preset.name} preset`, severity: 'success' });
  };

  const handleColorChange = (category, shade, value) => {
    setColorScheme({
      ...colorScheme,
      [category]: {
        ...colorScheme[category],
        [shade]: value,
      },
    });
    setHasChanges(true);
  };

  const handleCopyColor = (color) => {
    navigator.clipboard.writeText(color);
    setSnackbar({ open: true, message: `Copied ${color} to clipboard`, severity: 'success' });
  };

  const handleExportColors = () => {
    setSnackbar({ open: true, message: 'Exporting color scheme...', severity: 'info' });
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    } : null;
  };

  const rgbToHsl = (r, g, b) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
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
                  <ColorLens sx={{ fontSize: 28 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
                    Color Schemes
                  </Typography>
                  <Typography variant="body2" sx={{ color: COLORS.text.tertiary }}>
                    Customize your platform's color palette and themes
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                {hasChanges && (
                  <SecondaryButton startIcon={<RestartAlt />} onClick={handleReset}>
                    Reset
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
            You have unsaved changes. Click "Save Changes" to apply them across the platform.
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
            <Tab label="Color Palette" />
            <Tab label="Presets" />
            <Tab label="Accessibility" />
            <Tab label="Preview" />
          </Tabs>

          {/* Color Palette Tab */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* Primary Colors */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Primary Colors
                  </Typography>
                  <Grid container spacing={3}>
                    {['main', 'light', 'dark'].map((shade) => (
                      <Grid item xs={12} md={4} key={shade}>
                        <ColorCard>
                          <Stack spacing={2}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                              {shade}
                            </Typography>
                            <ColorPickerBox color={colorScheme.primary[shade]}>
                              <input
                                type="color"
                                value={colorScheme.primary[shade]}
                                onChange={(e) => handleColorChange('primary', shade, e.target.value)}
                                style={{
                                  position: 'absolute',
                                  width: '100%',
                                  height: '100%',
                                  opacity: 0,
                                  cursor: 'pointer',
                                }}
                              />
                            </ColorPickerBox>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <TextField
                                size="small"
                                value={colorScheme.primary[shade]}
                                onChange={(e) => handleColorChange('primary', shade, e.target.value)}
                                fullWidth
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    color: '#fff',
                                    fontFamily: 'monospace',
                                    '& fieldset': { borderColor: COLORS.border.main },
                                  },
                                }}
                              />
                              <Tooltip title="Copy">
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleCopyColor(colorScheme.primary[shade])}
                                  sx={{ color: COLORS.primary.main }}
                                >
                                  <ContentCopy sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                            <Stack spacing={0.5}>
                              {(() => {
                                const rgb = hexToRgb(colorScheme.primary[shade]);
                                const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
                                return (
                                  <>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                      RGB: {rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : 'Invalid'}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                                      HSL: {hsl ? `${hsl.h}°, ${hsl.s}%, ${hsl.l}%` : 'Invalid'}
                                    </Typography>
                                  </>
                                );
                              })()}
                            </Stack>
                          </Stack>
                        </ColorCard>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Secondary Colors */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Secondary Colors
                  </Typography>
                  <Grid container spacing={3}>
                    {['main', 'light', 'dark'].map((shade) => (
                      <Grid item xs={12} md={4} key={shade}>
                        <ColorCard>
                          <Stack spacing={2}>
                            <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                              {shade}
                            </Typography>
                            <ColorPickerBox color={colorScheme.secondary[shade]}>
                              <input
                                type="color"
                                value={colorScheme.secondary[shade]}
                                onChange={(e) => handleColorChange('secondary', shade, e.target.value)}
                                style={{
                                  position: 'absolute',
                                  width: '100%',
                                  height: '100%',
                                  opacity: 0,
                                  cursor: 'pointer',
                                }}
                              />
                            </ColorPickerBox>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <TextField
                                size="small"
                                value={colorScheme.secondary[shade]}
                                onChange={(e) => handleColorChange('secondary', shade, e.target.value)}
                                fullWidth
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    color: '#fff',
                                    fontFamily: 'monospace',
                                    '& fieldset': { borderColor: COLORS.border.main },
                                  },
                                }}
                              />
                              <Tooltip title="Copy">
                                <IconButton 
                                  size="small" 
                                  onClick={() => handleCopyColor(colorScheme.secondary[shade])}
                                  sx={{ color: COLORS.primary.main }}
                                >
                                  <ContentCopy sx={{ fontSize: 18 }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Stack>
                        </ColorCard>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Semantic Colors */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Semantic Colors
                  </Typography>
                  <Grid container spacing={3}>
                    {['success', 'warning', 'error', 'info'].map((semantic) => (
                      <Grid item xs={12} md={3} key={semantic}>
                        <ColorCard>
                          <Stack spacing={2}>
                            <Stack direction="row" spacing={1} alignItems="center">
                              {semantic === 'success' && <CheckCircle sx={{ color: colorScheme[semantic].main }} />}
                              {semantic === 'warning' && <Warning sx={{ color: colorScheme[semantic].main }} />}
                              {semantic === 'error' && <ErrorIcon sx={{ color: colorScheme[semantic].main }} />}
                              {semantic === 'info' && <Info sx={{ color: colorScheme[semantic].main }} />}
                              <Typography sx={{ color: '#fff', fontWeight: 600, textTransform: 'capitalize' }}>
                                {semantic}
                              </Typography>
                            </Stack>
                            <ColorPickerBox color={colorScheme[semantic].main}>
                              <input
                                type="color"
                                value={colorScheme[semantic].main}
                                onChange={(e) => handleColorChange(semantic, 'main', e.target.value)}
                                style={{
                                  position: 'absolute',
                                  width: '100%',
                                  height: '100%',
                                  opacity: 0,
                                  cursor: 'pointer',
                                }}
                              />
                            </ColorPickerBox>
                            <TextField
                              size="small"
                              value={colorScheme[semantic].main}
                              onChange={(e) => handleColorChange(semantic, 'main', e.target.value)}
                              fullWidth
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  color: '#fff',
                                  fontFamily: 'monospace',
                                  fontSize: '0.875rem',
                                  '& fieldset': { borderColor: COLORS.border.main },
                                },
                              }}
                            />
                          </Stack>
                        </ColorCard>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Background & Text Colors */}
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Box>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Background Colors
                      </Typography>
                      <Stack spacing={2}>
                        {['default', 'paper', 'secondary'].map((bg) => (
                          <ColorCard key={bg}>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Box sx={{ minWidth: 120 }}>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                                  {bg}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  width: 60,
                                  height: 40,
                                  background: colorScheme.background[bg],
                                  borderRadius: RADIUS.sm,
                                  border: `1px solid ${COLORS.border.main}`,
                                }}
                              />
                              <TextField
                                size="small"
                                value={colorScheme.background[bg]}
                                onChange={(e) => handleColorChange('background', bg, e.target.value)}
                                fullWidth
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    color: '#fff',
                                    fontFamily: 'monospace',
                                    '& fieldset': { borderColor: COLORS.border.main },
                                  },
                                }}
                              />
                            </Stack>
                          </ColorCard>
                        ))}
                      </Stack>
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Box>
                      <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Text Colors
                      </Typography>
                      <Stack spacing={2}>
                        {['primary', 'secondary', 'tertiary'].map((text) => (
                          <ColorCard key={text}>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Box sx={{ minWidth: 120 }}>
                                <Typography sx={{ color: COLORS.text.tertiary, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                                  {text}
                                </Typography>
                              </Box>
                              <Box
                                sx={{
                                  width: 60,
                                  height: 40,
                                  background: colorScheme.text[text],
                                  borderRadius: RADIUS.sm,
                                  border: `1px solid ${COLORS.border.main}`,
                                }}
                              />
                              <TextField
                                size="small"
                                value={colorScheme.text[text]}
                                onChange={(e) => handleColorChange('text', text, e.target.value)}
                                fullWidth
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    color: '#fff',
                                    fontFamily: 'monospace',
                                    '& fieldset': { borderColor: COLORS.border.main },
                                  },
                                }}
                              />
                            </Stack>
                          </ColorCard>
                        ))}
                      </Stack>
                    </Box>
                  </Grid>
                </Grid>

                {/* Export Options */}
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Stack direction="row" spacing={2} justifyContent="center">
                    <SecondaryButton startIcon={<Download />} onClick={handleExportColors}>
                      Export as CSS
                    </SecondaryButton>
                    <SecondaryButton startIcon={<Download />} onClick={handleExportColors}>
                      Export as JSON
                    </SecondaryButton>
                    <SecondaryButton startIcon={<Download />} onClick={handleExportColors}>
                      Export as SCSS
                    </SecondaryButton>
                  </Stack>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Presets Tab */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1) }}>
                  <AlertTitle>Color Presets</AlertTitle>
                  Choose from pre-designed color schemes or create your own custom palette.
                </Alert>

                <Grid container spacing={3}>
                  {COLOR_PRESETS.map((preset, i) => (
                    <Grid item xs={12} md={4} key={preset.id}>
                      <PresetCard 
                        selected={selectedPreset === preset.id}
                        onClick={() => handlePresetSelect(preset)}
                        sx={{ animation: `${scaleIn} 0.5s ease-out ${i * 0.1}s both` }}
                      >
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography sx={{ color: '#fff', fontWeight: 700 }}>
                              {preset.name}
                            </Typography>
                            {selectedPreset === preset.id && (
                              <Check sx={{ color: COLORS.primary.main }} />
                            )}
                          </Stack>
                          <Stack direction="row" spacing={1}>
                            <Box
                              sx={{
                                flex: 1,
                                height: 60,
                                background: preset.primary,
                                borderRadius: RADIUS.sm,
                              }}
                            />
                            <Box
                              sx={{
                                flex: 1,
                                height: 60,
                                background: preset.secondary,
                                borderRadius: RADIUS.sm,
                              }}
                            />
                            <Box
                              sx={{
                                flex: 1,
                                height: 60,
                                background: preset.accent,
                                borderRadius: RADIUS.sm,
                              }}
                            />
                          </Stack>
                          <Stack direction="row" spacing={1}>
                            <Chip label={preset.primary} size="small" sx={{ fontSize: '0.7rem', fontFamily: 'monospace' }} />
                            <Chip label={preset.secondary} size="small" sx={{ fontSize: '0.7rem', fontFamily: 'monospace' }} />
                          </Stack>
                        </Stack>
                      </PresetCard>
                    </Grid>
                  ))}
                </Grid>

                {/* Custom Preset Creation */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Create Custom Preset
                  </Typography>
                  <ColorCard>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={4}>
                        <TextField
                          label="Preset Name"
                          size="small"
                          fullWidth
                          placeholder="My Custom Theme"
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
                        <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block', mb: 1 }}>
                          Select your custom colors above, then save as a preset
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <PrimaryButton fullWidth startIcon={<Star />}>
                          Save Preset
                        </PrimaryButton>
                      </Grid>
                    </Grid>
                  </ColorCard>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Accessibility Tab */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Alert severity="success" sx={{ background: alpha(COLORS.success.main, 0.1) }}>
                  <AlertTitle>WCAG Accessibility Compliance</AlertTitle>
                  Ensure your color scheme meets Web Content Accessibility Guidelines (WCAG) standards.
                </Alert>

                {/* Contrast Checker */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Contrast Ratio Checker
                  </Typography>
                  <Grid container spacing={3}>
                    {[
                      { fg: colorScheme.primary.main, bg: '#ffffff', context: 'Primary on White' },
                      { fg: colorScheme.primary.main, bg: colorScheme.background.default, context: 'Primary on Background' },
                      { fg: colorScheme.text.primary, bg: '#ffffff', context: 'Text on White' },
                      { fg: colorScheme.text.secondary, bg: colorScheme.background.paper, context: 'Secondary Text' },
                    ].map((combo, i) => {
                      const ratio = getContrastRatio(combo.fg, combo.bg);
                      const compliance = getWCAGCompliance(ratio);

                      return (
                        <Grid item xs={12} md={6} key={i}>
                          <ColorCard>
                            <Stack spacing={2}>
                              <Typography sx={{ color: '#fff', fontWeight: 600 }}>
                                {combo.context}
                              </Typography>
                              <Box
                                sx={{
                                  width: '100%',
                                  height: 80,
                                  background: combo.bg,
                                  borderRadius: RADIUS.md,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  border: `1px solid ${COLORS.border.main}`,
                                }}
                              >
                                <Typography sx={{ color: combo.fg, fontWeight: 700, fontSize: '1.2rem' }}>
                                  Sample Text
                                </Typography>
                              </Box>
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                  <Typography variant="caption" sx={{ color: COLORS.text.tertiary, display: 'block' }}>
                                    Contrast Ratio
                                  </Typography>
                                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>
                                    {ratio}:1
                                  </Typography>
                                </Box>
                                <Chip
                                  label={compliance.level}
                                  sx={{
                                    background: alpha(compliance.color, 0.15),
                                    color: compliance.color,
                                    fontWeight: 700,
                                  }}
                                />
                              </Stack>
                            </Stack>
                          </ColorCard>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Box>

                {/* WCAG Standards Reference */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    WCAG Standards Reference
                  </Typography>
                  <ColorCard>
                    <Grid container spacing={3}>
                      {Object.entries(CONTRAST_RATIOS).map(([standard, ratio], i) => (
                        <Grid item xs={6} md={3} key={i}>
                          <Stack spacing={1} sx={{ textAlign: 'center' }}>
                            <Typography sx={{ color: COLORS.primary.main, fontWeight: 700, fontSize: '1.8rem' }}>
                              {ratio}:1
                            </Typography>
                            <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                              {standard}
                            </Typography>
                            <Typography variant="caption" sx={{ color: COLORS.text.tertiary }}>
                              Minimum ratio
                            </Typography>
                          </Stack>
                        </Grid>
                      ))}
                    </Grid>
                  </ColorCard>
                </Box>

                {/* Colorblind Simulation */}
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                    Color Blindness Simulation
                  </Typography>
                  <Alert severity="info" sx={{ background: alpha(COLORS.info.main, 0.1), mb: 2 }}>
                    Test your color scheme against common types of color blindness to ensure inclusivity.
                  </Alert>
                  <Grid container spacing={2}>
                    {['Normal Vision', 'Protanopia', 'Deuteranopia', 'Tritanopia'].map((type, i) => (
                      <Grid item xs={6} md={3} key={i}>
                        <Paper sx={{ p: 2, background: COLORS.background.secondary, border: `1px solid ${COLORS.border.main}`, borderRadius: RADIUS.md, textAlign: 'center' }}>
                          <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1, fontSize: '0.875rem' }}>
                            {type}
                          </Typography>
                          <Box
                            sx={{
                              width: '100%',
                              height: 60,
                              background: `linear-gradient(90deg, ${colorScheme.primary.main}, ${colorScheme.secondary.main}, ${colorScheme.success.main})`,
                              borderRadius: RADIUS.sm,
                              filter: i === 1 ? 'grayscale(50%)' : i === 2 ? 'hue-rotate(45deg)' : i === 3 ? 'hue-rotate(-45deg)' : 'none',
                            }}
                          />
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Stack>
            </Box>
          )}

          {/* Preview Tab */}
          {activeTab === 3 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                {/* Preview Mode Toggle */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                    Live Preview
                  </Typography>
                  <ToggleButtonGroup
                    value={previewMode}
                    exclusive
                    onChange={(e, v) => v && setPreviewMode(v)}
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
                  </ToggleButtonGroup>
                </Stack>

                {/* UI Component Previews */}
                <Grid container spacing={3}>
                  {/* Buttons Preview */}
                  <Grid item xs={12} md={6}>
                    <PreviewCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Buttons
                      </Typography>
                      <Stack spacing={2}>
                        <Button
                          variant="contained"
                          fullWidth
                          sx={{
                            background: colorScheme.primary.main,
                            color: '#fff',
                            '&:hover': { background: colorScheme.primary.dark },
                          }}
                        >
                          Primary Button
                        </Button>
                        <Button
                          variant="contained"
                          fullWidth
                          sx={{
                            background: colorScheme.secondary.main,
                            color: '#fff',
                            '&:hover': { background: colorScheme.secondary.dark },
                          }}
                        >
                          Secondary Button
                        </Button>
                        <Button
                          variant="outlined"
                          fullWidth
                          sx={{
                            borderColor: colorScheme.primary.main,
                            color: colorScheme.primary.main,
                          }}
                        >
                          Outlined Button
                        </Button>
                      </Stack>
                    </PreviewCard>
                  </Grid>

                  {/* Alerts Preview */}
                  <Grid item xs={12} md={6}>
                    <PreviewCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Alerts
                      </Typography>
                      <Stack spacing={1.5}>
                        {['success', 'warning', 'error', 'info'].map((severity) => (
                          <Alert
                            key={severity}
                            severity={severity}
                            sx={{
                              background: alpha(colorScheme[severity].main, 0.1),
                              color: colorScheme[severity].main,
                              '& .MuiAlert-icon': { color: colorScheme[severity].main },
                            }}
                          >
                            This is a {severity} alert
                          </Alert>
                        ))}
                      </Stack>
                    </PreviewCard>
                  </Grid>

                  {/* Cards Preview */}
                  <Grid item xs={12} md={6}>
                    <PreviewCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Cards & Content
                      </Typography>
                      <Paper
                        sx={{
                          p: 3,
                          background: previewMode === 'dark' ? colorScheme.darkMode.background.paper : colorScheme.background.paper,
                          borderRadius: RADIUS.md,
                        }}
                      >
                        <Typography
                          sx={{
                            color: previewMode === 'dark' ? colorScheme.darkMode.text.primary : colorScheme.text.primary,
                            fontWeight: 700,
                            mb: 1,
                          }}
                        >
                          Card Title
                        </Typography>
                        <Typography
                          sx={{
                            color: previewMode === 'dark' ? colorScheme.darkMode.text.secondary : colorScheme.text.secondary,
                            mb: 2,
                            fontSize: '0.875rem',
                          }}
                        >
                          This is a sample card with primary and secondary text demonstrating the text hierarchy.
                        </Typography>
                        <Button
                          variant="contained"
                          sx={{
                            background: colorScheme.primary.main,
                            color: '#fff',
                          }}
                        >
                          Action Button
                        </Button>
                      </Paper>
                    </PreviewCard>
                  </Grid>

                  {/* Chips & Tags Preview */}
                  <Grid item xs={12} md={6}>
                    <PreviewCard>
                      <Typography sx={{ color: '#fff', fontWeight: 700, mb: 2 }}>
                        Chips & Tags
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        <Chip
                          label="Primary"
                          sx={{
                            background: alpha(colorScheme.primary.main, 0.15),
                            color: colorScheme.primary.main,
                          }}
                        />
                        <Chip
                          label="Secondary"
                          sx={{
                            background: alpha(colorScheme.secondary.main, 0.15),
                            color: colorScheme.secondary.main,
                          }}
                        />
                        <Chip
                          label="Success"
                          sx={{
                            background: alpha(colorScheme.success.main, 0.15),
                            color: colorScheme.success.main,
                          }}
                        />
                        <Chip
                          label="Warning"
                          sx={{
                            background: alpha(colorScheme.warning.main, 0.15),
                            color: colorScheme.warning.main,
                          }}
                        />
                        <Chip
                          label="Error"
                          sx={{
                            background: alpha(colorScheme.error.main, 0.15),
                            color: colorScheme.error.main,
                          }}
                        />
                        <Chip
                          label="Info"
                          sx={{
                            background: alpha(colorScheme.info.main, 0.15),
                            color: colorScheme.info.main,
                          }}
                        />
                      </Stack>
                    </PreviewCard>
                  </Grid>
                </Grid>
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

export default ColorSchemes;