/**
 * ============================================================
 * 📝 COMPANY PROFILES - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive company profile management:
 * - Profile completeness tracking (0-100%)
 * - Profile editing capabilities
 * - Logo and banner management
 * - Social media links
 * - Company culture and benefits
 * - Office locations
 * - Team information
 * - Contact details
 * - Industry and tags
 * - Public profile preview
 * - Dark glassmorphism theme
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Menu,
  MenuItem,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  LinearProgress,
  Badge,
  Tabs,
  Tab,
  TextareaAutosize,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Business as BusinessIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  EventNote as CalendarIcon,
  Language as WebsiteIcon,
  Category as IndustryIcon,
  People as PeopleIcon,
  Image as ImageIcon,
  Link as LinkIcon,
  Facebook as FacebookIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
  Instagram as InstagramIcon,
  YouTube as YouTubeIcon,
  Star as StarIcon,
  CheckCircle as CompleteIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  LocalOffer as TagIcon,
  Description as DescIcon,
  Apartment as OfficeIcon,
  CardGiftcard as BenefitsIcon,
  EmojiEvents as CultureIcon,
  Public as PublicIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';

// ============================================================
// STYLED COMPONENTS (Dark Glassmorphism Theme)
// ============================================================

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: 'transparent',
}));

const StatsCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const GridCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'transparent',
  '& .MuiTableCell-root': {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
  },
  '& .MuiTableRow-root:hover': {
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  color: '#fff',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#667eea',
  },
  '& .MuiSvgIcon-root': {
    color: '#fff',
  },
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: '#667eea',
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const CompletenessBadge = styled(Chip)(({ completeness }) => {
  let colors;
  if (completeness === 100) {
    colors = { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' };
  } else if (completeness >= 75) {
    colors = { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' };
  } else if (completeness >= 50) {
    colors = { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' };
  } else {
    colors = { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' };
  }

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledTextarea = styled(TextareaAutosize)(({ theme }) => ({
  width: '100%',
  minHeight: 100,
  padding: theme.spacing(1.5),
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: 8,
  color: '#fff',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  resize: 'vertical',
  '&:focus': {
    outline: 'none',
    border: '1px solid #667eea',
  },
}));

// ============================================================
// PROFILE SECTIONS
// ============================================================

const profileSections = [
  { id: 'basic', label: 'Basic Info', weight: 20, icon: InfoIcon },
  { id: 'contact', label: 'Contact Details', weight: 15, icon: EmailIcon },
  { id: 'description', label: 'Company Description', weight: 15, icon: DescIcon },
  { id: 'social', label: 'Social Media', weight: 10, icon: LinkIcon },
  { id: 'benefits', label: 'Benefits & Perks', weight: 15, icon: BenefitsIcon },
  { id: 'culture', label: 'Company Culture', weight: 10, icon: CultureIcon },
  { id: 'locations', label: 'Office Locations', weight: 10, icon: OfficeIcon },
  { id: 'logo', label: 'Logo & Banner', weight: 5, icon: ImageIcon },
];

// ============================================================
// MOCK DATA - COMPANY PROFILES
// ============================================================

const mockCompanyProfiles = [
  {
    id: 1,
    name: 'Tech Innovations Pvt Ltd',
    industry: 'IT & Software',
    size: '201-1000',
    location: { city: 'Bangalore', state: 'Karnataka' },
    email: 'hr@techinnovations.com',
    phone: '+91 80 4567 8901',
    website: 'www.techinnovations.com',
    founded: 2015,
    employeeCount: 450,
    profileCompleteness: 95,
    hasLogo: true,
    hasBanner: true,
    description: 'Leading technology solutions provider specializing in AI and cloud computing.',
    tags: ['AI', 'Cloud Computing', 'Machine Learning', 'SaaS'],
    socialMedia: {
      linkedin: 'linkedin.com/company/tech-innovations',
      twitter: 'twitter.com/techinnovations',
      facebook: 'facebook.com/techinnovations',
    },
    benefits: ['Health Insurance', 'Flexible Hours', 'Remote Work', 'Learning Budget'],
    culture: 'Innovation-driven, collaborative environment with focus on work-life balance.',
    offices: [
      { city: 'Bangalore', address: 'Koramangala, Bangalore 560034', isPrimary: true },
      { city: 'Mumbai', address: 'Andheri East, Mumbai 400069', isPrimary: false },
    ],
    lastUpdated: '2024-01-20',
  },
  {
    id: 2,
    name: 'Global Finance Solutions',
    industry: 'Finance & Banking',
    size: '1000+',
    location: { city: 'Mumbai', state: 'Maharashtra' },
    email: 'careers@globalfinance.com',
    phone: '+91 22 2345 6789',
    website: 'www.globalfinance.com',
    founded: 2010,
    employeeCount: 2500,
    profileCompleteness: 100,
    hasLogo: true,
    hasBanner: true,
    description: 'Global banking and financial services company with presence across India.',
    tags: ['Banking', 'Investment', 'Financial Services', 'FinTech'],
    socialMedia: {
      linkedin: 'linkedin.com/company/global-finance',
      twitter: 'twitter.com/globalfinance',
      facebook: '',
      instagram: 'instagram.com/globalfinance',
    },
    benefits: ['Medical Insurance', 'Pension Plan', 'Performance Bonus', 'Stock Options'],
    culture: 'Professional, growth-oriented culture with emphasis on integrity and excellence.',
    offices: [
      { city: 'Mumbai', address: 'BKC, Mumbai 400051', isPrimary: true },
      { city: 'Delhi', address: 'Connaught Place, Delhi 110001', isPrimary: false },
      { city: 'Bangalore', address: 'MG Road, Bangalore 560001', isPrimary: false },
    ],
    lastUpdated: '2024-01-22',
  },
  {
    id: 4,
    name: 'Manufacturing Excellence Ltd',
    industry: 'Manufacturing',
    size: '201-1000',
    location: { city: 'Pune', state: 'Maharashtra' },
    email: 'recruitment@mfgexcellence.com',
    phone: '+91 20 4567 8901',
    website: 'www.mfgexcellence.com',
    founded: 2012,
    employeeCount: 680,
    profileCompleteness: 70,
    hasLogo: true,
    hasBanner: false,
    description: 'Automotive parts manufacturing with focus on quality and innovation.',
    tags: ['Manufacturing', 'Automotive', 'Engineering'],
    socialMedia: {
      linkedin: 'linkedin.com/company/mfg-excellence',
      twitter: '',
      facebook: 'facebook.com/mfgexcellence',
    },
    benefits: ['Health Coverage', 'Transport Allowance', 'Meal Subsidy'],
    culture: 'Quality-focused, safety-first manufacturing environment.',
    offices: [
      { city: 'Pune', address: 'Hinjewadi, Pune 411057', isPrimary: true },
    ],
    lastUpdated: '2024-01-15',
  },
  {
    id: 6,
    name: 'E-Shop India',
    industry: 'E-commerce',
    size: '51-200',
    location: { city: 'Bangalore', state: 'Karnataka' },
    email: 'careers@eshopindia.com',
    phone: '+91 80 3456 7890',
    website: 'www.eshopindia.com',
    founded: 2019,
    employeeCount: 180,
    profileCompleteness: 85,
    hasLogo: true,
    hasBanner: true,
    description: 'Fast-growing e-commerce platform for fashion and lifestyle products.',
    tags: ['E-commerce', 'Fashion', 'Retail', 'Technology'],
    socialMedia: {
      linkedin: 'linkedin.com/company/eshop-india',
      twitter: 'twitter.com/eshopindia',
      facebook: 'facebook.com/eshopindia',
      instagram: 'instagram.com/eshopindia',
      youtube: 'youtube.com/eshopindia',
    },
    benefits: ['Flexible Hours', 'Work from Home', 'Employee Discounts', 'Health Insurance'],
    culture: 'Fast-paced, entrepreneurial culture with focus on customer satisfaction.',
    offices: [
      { city: 'Bangalore', address: 'Whitefield, Bangalore 560066', isPrimary: true },
      { city: 'Delhi', address: 'Nehru Place, Delhi 110019', isPrimary: false },
    ],
    lastUpdated: '2024-01-18',
  },
  {
    id: 10,
    name: 'Hospitality Services Ltd',
    industry: 'Hospitality',
    size: '201-1000',
    location: { city: 'Goa', state: 'Goa' },
    email: 'careers@hospitalityservices.com',
    phone: '+91 832 2345 6789',
    website: 'www.hospitalityservices.com',
    founded: 2008,
    employeeCount: 890,
    profileCompleteness: 60,
    hasLogo: true,
    hasBanner: false,
    description: 'Premium hospitality services across beach resorts and hotels.',
    tags: ['Hospitality', 'Tourism', 'Hotels'],
    socialMedia: {
      linkedin: 'linkedin.com/company/hospitality-services',
      instagram: 'instagram.com/hospitalityservices',
    },
    benefits: ['Accommodation', 'Meals', 'Tips', 'Training'],
    culture: 'Service-oriented, guest-focused hospitality environment.',
    offices: [
      { city: 'Goa', address: 'Calangute, Goa 403516', isPrimary: true },
    ],
    lastUpdated: '2024-01-10',
  },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const complete = companies.filter(c => c.profileCompleteness === 100).length;
  const incomplete = companies.filter(c => c.profileCompleteness < 75).length;
  const avgCompleteness = Math.round(
    companies.reduce((sum, c) => sum + c.profileCompleteness, 0) / total
  );

  return { total, complete, incomplete, avgCompleteness };
};

// ============================================================
// PROFILE DIALOG
// ============================================================

const ProfileDialog = ({ open, onClose, company, onSave }) => {
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState(company || {});

  if (!company) return null;

  const handleSave = () => {
    onSave(editedData);
    setEditMode(false);
    onClose();
  };

  // Calculate section completion
  const getSectionCompletion = () => {
    const sections = {
      basic: editedData.name && editedData.industry && editedData.size && editedData.founded,
      contact: editedData.email && editedData.phone && editedData.website,
      description: editedData.description && editedData.description.length > 50,
      social: Object.values(editedData.socialMedia || {}).filter(Boolean).length >= 2,
      benefits: (editedData.benefits || []).length >= 3,
      culture: editedData.culture && editedData.culture.length > 30,
      locations: (editedData.offices || []).length >= 1,
      logo: editedData.hasLogo,
    };

    const completedSections = Object.values(sections).filter(Boolean).length;
    return Math.round((completedSections / 8) * 100);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: '#667eea', width: 56, height: 56 }}>
              <BusinessIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <CompletenessBadge
                  label={`${company.profileCompleteness}% Complete`}
                  completeness={company.profileCompleteness}
                  size="small"
                />
                {!editMode && (
                  <Button
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={() => setEditMode(true)}
                    sx={{
                      color: '#667eea',
                      textTransform: 'none',
                      '&:hover': { background: 'rgba(102, 126, 234, 0.1)' },
                    }}
                  >
                    Edit Profile
                  </Button>
                )}
              </Box>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        {/* Completeness Progress */}
        <InfoCard sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Profile Completeness
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <LinearProgress
              variant="determinate"
              value={company.profileCompleteness}
              sx={{
                flex: 1,
                height: 10,
                borderRadius: 5,
                bgcolor: 'rgba(255,255,255,0.1)',
                '& .MuiLinearProgress-bar': {
                  bgcolor: company.profileCompleteness === 100 ? '#22c55e' : '#fbbf24',
                  borderRadius: 5,
                },
              }}
            />
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, minWidth: 60 }}>
              {company.profileCompleteness}%
            </Typography>
          </Box>
          <Grid container spacing={1}>
            {profileSections.map((section) => {
              const SectionIcon = section.icon;
              const isComplete = Math.random() > 0.3; // Mock completion status
              return (
                <Grid item xs={6} md={3} key={section.id}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      p: 1,
                      bgcolor: 'rgba(255,255,255,0.03)',
                      borderRadius: 2,
                      border: `1px solid ${isComplete ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                    }}
                  >
                    {isComplete ? (
                      <CompleteIcon sx={{ fontSize: 16, color: '#22c55e' }} />
                    ) : (
                      <WarningIcon sx={{ fontSize: 16, color: '#ef4444' }} />
                    )}
                    <Typography variant="caption" sx={{ color: '#fff', fontSize: '0.7rem' }}>
                      {section.label}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </InfoCard>

        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 48 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Basic Info" />
          <Tab label="Description & Culture" />
          <Tab label="Benefits & Perks" />
          <Tab label="Social Media" />
          <Tab label="Locations" />
        </Tabs>

        {/* Tab 1: Basic Info */}
        {tabValue === 0 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Company Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Company Name"
                    value={editMode ? editedData.name : company.name}
                    onChange={(e) => editMode && setEditedData({ ...editedData, name: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Industry"
                    value={editMode ? editedData.industry : company.industry}
                    onChange={(e) => editMode && setEditedData({ ...editedData, industry: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Company Size"
                    value={editMode ? editedData.size : company.size}
                    onChange={(e) => editMode && setEditedData({ ...editedData, size: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Founded Year"
                    value={editMode ? editedData.founded : company.founded}
                    onChange={(e) => editMode && setEditedData({ ...editedData, founded: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Employee Count"
                    value={editMode ? editedData.employeeCount : company.employeeCount}
                    onChange={(e) => editMode && setEditedData({ ...editedData, employeeCount: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Website"
                    value={editMode ? editedData.website : company.website}
                    onChange={(e) => editMode && setEditedData({ ...editedData, website: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Contact Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Email"
                    value={editMode ? editedData.email : company.email}
                    onChange={(e) => editMode && setEditedData({ ...editedData, email: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <SearchField
                    fullWidth
                    size="small"
                    label="Phone"
                    value={editMode ? editedData.phone : company.phone}
                    onChange={(e) => editMode && setEditedData({ ...editedData, phone: e.target.value })}
                    disabled={!editMode}
                  />
                </Grid>
              </Grid>
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Industry Tags
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {(company.tags || []).map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    size="small"
                    icon={<TagIcon sx={{ fontSize: 14 }} />}
                    sx={{
                      bgcolor: 'rgba(102, 126, 234, 0.2)',
                      color: '#667eea',
                      border: '1px solid #667eea',
                    }}
                  />
                ))}
              </Box>
            </InfoCard>
          </Box>
        )}

        {/* Tab 2: Description & Culture */}
        {tabValue === 1 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Company Description
              </Typography>
              {editMode ? (
                <StyledTextarea
                  placeholder="Enter company description..."
                  value={editedData.description || ''}
                  onChange={(e) => setEditedData({ ...editedData, description: e.target.value })}
                  minRows={5}
                />
              ) : (
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {company.description}
                </Typography>
              )}
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Company Culture
              </Typography>
              {editMode ? (
                <StyledTextarea
                  placeholder="Describe company culture..."
                  value={editedData.culture || ''}
                  onChange={(e) => setEditedData({ ...editedData, culture: e.target.value })}
                  minRows={4}
                />
              ) : (
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {company.culture}
                </Typography>
              )}
            </InfoCard>
          </Box>
        )}

        {/* Tab 3: Benefits & Perks */}
        {tabValue === 2 && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
              Employee Benefits & Perks
            </Typography>
            <List>
              {(company.benefits || []).map((benefit, index) => (
                <ListItem
                  key={index}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.03)',
                    borderRadius: 2,
                    mb: 1,
                    border: '1px solid rgba(34, 197, 94, 0.3)',
                  }}
                >
                  <BenefitsIcon sx={{ color: '#22c55e', mr: 2 }} />
                  <ListItemText
                    primary={benefit}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 500 } }}
                  />
                </ListItem>
              ))}
            </List>
          </InfoCard>
        )}

        {/* Tab 4: Social Media */}
        {tabValue === 3 && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
              Social Media Links
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <LinkedInIcon sx={{ color: '#0077b5' }} />
                  <SearchField
                    fullWidth
                    size="small"
                    label="LinkedIn"
                    value={company.socialMedia?.linkedin || ''}
                    disabled={!editMode}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <TwitterIcon sx={{ color: '#1da1f2' }} />
                  <SearchField
                    fullWidth
                    size="small"
                    label="Twitter"
                    value={company.socialMedia?.twitter || ''}
                    disabled={!editMode}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <FacebookIcon sx={{ color: '#4267b2' }} />
                  <SearchField
                    fullWidth
                    size="small"
                    label="Facebook"
                    value={company.socialMedia?.facebook || ''}
                    disabled={!editMode}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <InstagramIcon sx={{ color: '#e1306c' }} />
                  <SearchField
                    fullWidth
                    size="small"
                    label="Instagram"
                    value={company.socialMedia?.instagram || ''}
                    disabled={!editMode}
                  />
                </Box>
              </Grid>
            </Grid>
          </InfoCard>
        )}

        {/* Tab 5: Locations */}
        {tabValue === 4 && (
          <InfoCard>
            <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
              Office Locations
            </Typography>
            <List>
              {(company.offices || []).map((office, index) => (
                <ListItem
                  key={index}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.03)',
                    borderRadius: 2,
                    mb: 1,
                    border: '1px solid rgba(102, 126, 234, 0.3)',
                  }}
                >
                  <OfficeIcon sx={{ color: '#667eea', mr: 2 }} />
                  <ListItemText
                    primary={office.city}
                    secondary={office.address}
                    primaryTypographyProps={{ sx: { color: '#fff', fontWeight: 600 } }}
                    secondaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.7)' } }}
                  />
                  {office.isPrimary && (
                    <Chip
                      label="Primary"
                      size="small"
                      sx={{
                        bgcolor: 'rgba(34, 197, 94, 0.2)',
                        color: '#22c55e',
                        border: '1px solid #22c55e',
                      }}
                    />
                  )}
                </ListItem>
              ))}
            </List>
          </InfoCard>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2, gap: 1 }}>
        {editMode ? (
          <>
            <Button
              onClick={() => setEditMode(false)}
              startIcon={<CancelIcon />}
              sx={{ color: 'rgba(255,255,255,0.7)' }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSave}
              sx={{
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                '&:hover': { background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' },
              }}
            >
              Save Changes
            </Button>
          </>
        ) : (
          <>
            <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Close
            </Button>
            <Button
              variant="outlined"
              startIcon={<PublicIcon />}
              sx={{
                borderColor: '#667eea',
                color: '#667eea',
                '&:hover': { borderColor: '#5568d3', background: 'rgba(102, 126, 234, 0.1)' },
              }}
            >
              View Public Profile
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const CompanyProfiles = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    industry: 'all',
    completeness: 'all',
  });

  const stats = calculateStats(mockCompanyProfiles);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockCompanyProfiles.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower) ||
        company.location.city.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.industry !== 'all' && company.industry !== filters.industry) return false;
      
      if (filters.completeness === 'complete' && company.profileCompleteness < 100) return false;
      if (filters.completeness === 'incomplete' && company.profileCompleteness >= 75) return false;

      return true;
    });
  }, [searchQuery, filters]);

  // Pagination
  const paginatedCompanies = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredCompanies.slice(start, start + rowsPerPage);
  }, [filteredCompanies, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedCompanies.map(c => c.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewProfile = (company) => {
    setSelectedCompany(company);
    setProfileDialogOpen(true);
  };

  const handleSaveProfile = (editedData) => {
    console.log('Saving profile:', editedData);
    setSnackbar({
      open: true,
      message: '✅ Profile updated successfully',
      severity: 'success'
    });
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredCompanies.length} profiles to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get unique industries
  const uniqueIndustries = [...new Set(mockCompanyProfiles.map(c => c.industry))];

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Profiles
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <BusinessIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Complete Profiles
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.complete}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <CompleteIcon sx={{ color: '#22c55e', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Needs Attention
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.incomplete}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Completeness
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.avgCompleteness}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <InfoIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <SearchField
          placeholder="Search by company name, industry, location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newView) => newView && setViewMode(newView)}
            size="small"
            sx={{
              '& .MuiToggleButton-root': {
                color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.2)',
                '&.Mui-selected': {
                  background: 'rgba(102, 126, 234, 0.2)',
                  color: '#667eea',
                  border: '1px solid #667eea',
                },
              },
            }}
          >
            <ToggleButton value="table"><TableViewIcon /></ToggleButton>
            <ToggleButton value="grid"><GridViewIcon /></ToggleButton>
          </ToggleButtonGroup>

          <Tooltip title="Refresh">
            <ActionButton><RefreshIcon /></ActionButton>
          </Tooltip>

          <Tooltip title="Export">
            <ActionButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <ExportIcon />
            </ActionButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              sx: {
                background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <MenuItem onClick={() => handleExport('excel')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to Excel
            </MenuItem>
            <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to CSV
            </MenuItem>
            <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to PDF
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Filters */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Industry</InputLabel>
            <StyledSelect
              value={filters.industry}
              onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
              label="Industry"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Industries</MenuItem>
              {uniqueIndustries.map((ind) => (
                <MenuItem key={ind} value={ind} sx={{ color: '#fff' }}>
                  {ind}
                </MenuItem>
              ))}
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Profile Completeness</InputLabel>
            <StyledSelect
              value={filters.completeness}
              onChange={(e) => setFilters({ ...filters, completeness: e.target.value })}
              label="Profile Completeness"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Profiles</MenuItem>
              <MenuItem value="complete" sx={{ color: '#fff' }}>Complete (100%)</MenuItem>
              <MenuItem value="incomplete" sx={{ color: '#fff' }}>Needs Attention (&lt;75%)</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );

  // ============================================================
  // RENDER TABLE VIEW
  // ============================================================
  const renderTableView = () => (
    <DataCard>
      <StyledTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selected.length === paginatedCompanies.length && paginatedCompanies.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedCompanies.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Profile Completeness</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Last Updated</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Logo/Banner</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Social Links</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCompanies.map((company) => (
              <TableRow key={company.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(company.id)}
                    onChange={() => handleSelectOne(company.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: '#667eea' }}>
                      <BusinessIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {company.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {company.industry}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <CompletenessBadge
                      label={`${company.profileCompleteness}%`}
                      completeness={company.profileCompleteness}
                      size="small"
                    />
                    <LinearProgress
                      variant="determinate"
                      value={company.profileCompleteness}
                      sx={{
                        mt: 0.5,
                        height: 4,
                        borderRadius: 2,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: company.profileCompleteness === 100 ? '#22c55e' : '#fbbf24',
                          borderRadius: 2,
                        },
                      }}
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(company.lastUpdated).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {company.hasLogo && (
                      <Chip
                        label="Logo"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(34, 197, 94, 0.2)',
                          color: '#22c55e',
                          border: '1px solid #22c55e',
                          fontSize: '0.7rem',
                        }}
                      />
                    )}
                    {company.hasBanner && (
                      <Chip
                        label="Banner"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(139, 92, 246, 0.2)',
                          color: '#8b5cf6',
                          border: '1px solid #8b5cf6',
                          fontSize: '0.7rem',
                        }}
                      />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {Object.values(company.socialMedia || {}).filter(Boolean).length} links
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="View Profile">
                      <ActionButton size="small" onClick={() => handleViewProfile(company)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Edit Profile">
                      <ActionButton size="small">
                        <EditIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredCompanies.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        sx={{ color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      />
    </DataCard>
  );

  // ============================================================
  // RENDER GRID VIEW
  // ============================================================
  const renderGridView = () => (
    <>
      <Grid container spacing={3}>
        {paginatedCompanies.map((company) => (
          <Grid item xs={12} sm={6} md={4} key={company.id}>
            <GridCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Checkbox
                  checked={selected.includes(company.id)}
                  onChange={() => handleSelectOne(company.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <CompletenessBadge
                  label={`${company.profileCompleteness}%`}
                  completeness={company.profileCompleteness}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5 }}>
                  <BusinessIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                  {company.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
                  {company.industry}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Profile Completeness
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={company.profileCompleteness}
                  sx={{
                    mt: 0.5,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: company.profileCompleteness === 100 ? '#22c55e' : '#fbbf24',
                      borderRadius: 4,
                    },
                  }}
                />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                  {company.hasLogo && (
                    <Chip
                      label="Logo"
                      size="small"
                      sx={{
                        bgcolor: 'rgba(34, 197, 94, 0.2)',
                        color: '#22c55e',
                        border: '1px solid #22c55e',
                        fontSize: '0.65rem',
                      }}
                    />
                  )}
                  {company.hasBanner && (
                    <Chip
                      label="Banner"
                      size="small"
                      sx={{
                        bgcolor: 'rgba(139, 92, 246, 0.2)',
                        color: '#8b5cf6',
                        border: '1px solid #8b5cf6',
                        fontSize: '0.65rem',
                      }}
                    />
                  )}
                </Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                  Social Links: {Object.values(company.socialMedia || {}).filter(Boolean).length}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block' }}>
                  Updated: {new Date(company.lastUpdated).toLocaleDateString()}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                startIcon={<ViewIcon />}
                onClick={() => handleViewProfile(company)}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                View Profile
              </Button>
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredCompanies.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          sx={{ color: '#fff' }}
        />
      </Box>
    </>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          Company Profiles
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage and edit comprehensive company profiles
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Profile Dialog */}
      <ProfileDialog
        open={profileDialogOpen}
        onClose={() => setProfileDialogOpen(false)}
        company={selectedCompany}
        onSave={handleSaveProfile}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            borderRadius: 3,
            background: {
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }[snackbar.severity],
            color: '#fff',
            fontWeight: 700,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '& .MuiAlert-icon': { color: '#fff' },
            '& .MuiAlert-action': { color: '#fff' },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default CompanyProfiles;