// src/admin/constants/adminTheme.js

export const adminTheme = {
  name: 'Blue and White Clean',
  
  // PRIMARY COLORS
  primary: {
    main: '#2563EB',
    light: '#3B82F6',
    dark: '#1D4ED8',
    gradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 50%, #1E40AF 100%)',
    gradientAlt: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)',
    gradientVertical: 'linear-gradient(180deg, #3B82F6 0%, #2563EB 100%)',
  },
  
  secondary: {
    main: '#1E40AF',
    light: '#2563EB',
    dark: '#1E3A8A',
  },
  
  // ACCENT COLORS (Category-based)
  accents: {
    blue: '#3B82F6',
    orange: '#F97316',
    green: '#10B981',
    purple: '#8B5CF6',
    pink: '#EC4899',
    yellow: '#F59E0B',
    red: '#EF4444',
    cyan: '#06B6D4',
    teal: '#14B8A6',
  },
  
  // BACKGROUNDS
  background: {
    default: '#FFFFFF',
    paper: '#F9FAFB',
    gradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 50%, #1E40AF 100%)',
    gradientDark: 'linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%)',
    
    glass: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px) saturate(180%)',
      border: '1px solid rgba(37, 99, 235, 0.1)',
      boxShadow: '0 8px 32px 0 rgba(37, 99, 235, 0.1)',
    },
    
    cardLight: {
      background: 'rgba(255, 255, 255, 1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(229, 231, 235, 1)',
      boxShadow: '0 4px 16px rgba(37, 99, 235, 0.08)',
    },
    
    hover: 'rgba(37, 99, 235, 0.05)',
    hoverLight: 'rgba(37, 99, 235, 0.03)',
  },
  
  // TEXT COLORS
  text: {
    primary: '#111827',
    secondary: 'rgba(17, 24, 39, 0.7)',
    disabled: 'rgba(17, 24, 39, 0.4)',
    onLight: '#111827',
    onLightSecondary: '#6B7280',
  },
  
  // STATUS COLORS
  status: {
    pending: '#F59E0B',
    approved: '#10B981',
    rejected: '#EF4444',
    reviewing: '#3B82F6',
    completed: '#10B981',
    flagged: '#F97316',
    active: '#10B981',
    inactive: '#9CA3AF',
  },
  
  // CHART COLORS
  charts: {
    primary: '#3B82F6',
    secondary: '#F97316',
    tertiary: '#10B981',
    quaternary: '#8B5CF6',
    series: ['#3B82F6', '#F97316', '#10B981', '#8B5CF6', '#EC4899', '#F59E0B'],
  },
  
  // SIDEBAR
  sidebar: {
    width: 280,
    collapsedWidth: 80,
    background: 'rgba(255, 255, 255, 0.98)',
    backgroundGradient: 'linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(249, 250, 251, 0.98) 100%)',
    itemHover: 'rgba(37, 99, 235, 0.08)',
    itemActive: 'rgba(37, 99, 235, 0.12)',
    itemActiveBorder: '#2563EB',
  },
  
  // HEADER
  header: {
    height: 70,
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(229, 231, 235, 1)',
  },
};

// GLASSMORPHISM UTILITY
export const glassmorphismStyles = {
  glass: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid rgba(229, 231, 235, 1)',
    boxShadow: '0 8px 32px 0 rgba(37, 99, 235, 0.1)',
    borderRadius: '16px',
  },
  
  glassLight: {
    background: 'rgba(255, 255, 255, 1)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(229, 231, 235, 1)',
    boxShadow: '0 4px 16px rgba(37, 99, 235, 0.08)',
    borderRadius: '16px',
  },
  
  glassDark: {
    background: 'rgba(249, 250, 251, 0.95)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(229, 231, 235, 1)',
    boxShadow: '0 8px 32px 0 rgba(37, 99, 235, 0.12)',
    borderRadius: '16px',
  },
  
  glassHover: {
    background: 'rgba(255, 255, 255, 1)',
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 40px 0 rgba(37, 99, 235, 0.15)',
  },
};

export default adminTheme;