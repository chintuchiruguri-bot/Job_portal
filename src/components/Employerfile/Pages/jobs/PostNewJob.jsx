// ================================================================
// POST NEW JOBS - 2024 ULTRA MODERN VERSION
// Premium UI/UX with glassmorphism, advanced animations, AI features
// ================================================================

import React, { useState, useMemo } from 'react';
import {
  Box, Container, Paper, Typography, Button, IconButton, Stack, Grid,
  Card, CardContent, CardActions, Chip, TextField, Select, MenuItem,
  FormControl, InputLabel, Divider, Alert, AlertTitle, Dialog,
  DialogTitle, DialogContent, DialogActions, Stepper, Step, StepLabel,
  Tabs, Tab, List, ListItem, ListItemIcon, ListItemText, Checkbox,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  LinearProgress, CircularProgress, Tooltip, Badge, InputAdornment,
  Collapse, alpha, Avatar, ToggleButtonGroup, ToggleButton, Fade, Grow, Zoom,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Add, CloudUpload, Download, ContentCopy, Delete, Edit, Publish,
  Save, Preview, Close, CheckCircle, Warning, Info, Error, Refresh,
  Search, FilterList, Sort, MoreVert, Work, Business, LocationOn,
  AttachMoney, Category, People, Schedule, Description, Assignment,
  FolderOpen, InsertDriveFile, TableChart, Code, AutoAwesome,
  Psychology, Settings, Visibility, Launch, GetApp, BookmarkBorder,
  Star, StarBorder, TrendingUp, Speed, Timer, CalendarToday,
  RocketLaunch, Lightbulb, Gradient, AutoFixHigh, Verified,
} from '@mui/icons-material';

// ============================================
// PREMIUM ANIMATIONS
// ============================================
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeInScale = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.9; }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.3); }
  50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.6); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
`;

// ============================================
// STYLED COMPONENTS - PREMIUM DESIGN
// ============================================

const PageContainer = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '400px',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)',
    zIndex: 0,
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '28px',
  padding: theme.spacing(5),
  background: 'linear-gradient(145deg, #667eea 0%, #764ba2 50%, #f59e0b 100%)',
  color: '#fff',
  marginBottom: theme.spacing(5),
  animation: `${fadeInUp} 0.8s ease-out`,
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 24px 80px rgba(102, 126, 234, 0.3)',
  zIndex: 1,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -100,
    right: -100,
    width: 300,
    height: 300,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    animation: `${float} 6s ease-in-out infinite`,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -150,
    left: -150,
    width: 400,
    height: 400,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.08)',
    animation: `${float} 8s ease-in-out infinite`,
  },
}));

const ActionCard = styled(Card)(({ theme }) => ({
  borderRadius: '24px',
  cursor: 'pointer',
  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
  animation: `${fadeInScale} 0.6s ease-out`,
  border: `2px solid ${alpha(theme.palette.divider, 0.08)}`,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: -100,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
    transition: 'left 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
    borderColor: theme.palette.primary.main,
    '&::before': {
      left: '100%',
    },
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(24px) saturate(180%)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 12px 48px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
  transition: 'all 0.3s ease',
  position: 'relative',
  zIndex: 1,
}));

const TemplateCard = styled(Card)(({ theme, selected }) => ({
  borderRadius: '20px',
  border: `3px solid ${selected ? theme.palette.primary.main : 'transparent'}`,
  background: selected 
    ? 'linear-gradient(145deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.05) 100%)'
    : 'rgba(255, 255, 255, 0.98)',
  cursor: 'pointer',
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': selected ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  } : {},
  '&:hover': {
    borderColor: theme.palette.primary.main,
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(102, 126, 234, 0.2)',
  },
}));

const StatCard = styled(Paper)(({ theme, gradient }) => ({
  padding: theme.spacing(3.5),
  borderRadius: '20px',
  textAlign: 'center',
  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
  background: gradient || 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    transition: 'all 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: '0 16px 56px rgba(0, 0, 0, 0.15)',
  },
  '&:hover::before': {
    top: -30,
    right: -30,
    width: 200,
    height: 200,
  },
}));

const AIButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  borderRadius: '16px',
  textTransform: 'none',
  fontWeight: 800,
  fontSize: '1rem',
  padding: '14px 32px',
  animation: `${pulse} 3s ease-in-out infinite`,
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 12px 32px rgba(102, 126, 234, 0.4)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
    transition: 'left 0.5s ease',
  },
  '&:hover': {
    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
    transform: 'translateY(-4px)',
    boxShadow: '0 16px 48px rgba(102, 126, 234, 0.5)',
    '&::before': {
      left: '100%',
    },
  },
}));

const GradientButton = styled(Button)(({ gradient, variant }) => ({
  background: variant === 'outlined' 
    ? 'transparent'
    : gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: variant === 'outlined' ? '#667eea' : 'white',
  fontWeight: 800,
  borderRadius: '16px',
  padding: '14px 32px',
  textTransform: 'none',
  fontSize: '1rem',
  border: variant === 'outlined' ? '2px solid #667eea' : 'none',
  boxShadow: variant === 'outlined' ? 'none' : '0 12px 32px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  '&:hover': {
    transform: 'translateY(-4px) scale(1.02)',
    boxShadow: variant === 'outlined'
      ? '0 8px 24px rgba(102, 126, 234, 0.2)'
      : '0 16px 48px rgba(102, 126, 234, 0.5)',
  },
}));

const IconWrapper = styled(Box)(({ color }) => ({
  width: 96,
  height: 96,
  borderRadius: '24px',
  background: `linear-gradient(135deg, ${alpha(color, 0.12)} 0%, ${alpha(color, 0.08)} 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: color,
  position: 'relative',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: -2,
    borderRadius: '24px',
    background: `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.5)} 100%)`,
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover::before': {
    opacity: 0.2,
  },
}));

const FloatingActionButton = styled(Paper)(({ theme }) => ({
  position: 'fixed',
  bottom: 32,
  right: 32,
  padding: theme.spacing(2.5),
  borderRadius: '20px',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  boxShadow: '0 16px 48px rgba(102, 126, 234, 0.4)',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  zIndex: 1000,
  animation: `${float} 3s ease-in-out infinite`,
  '&:hover': {
    transform: 'scale(1.1)',
    boxShadow: '0 20px 60px rgba(102, 126, 234, 0.5)',
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================
const PostNewJobs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedTemplates, setSelectedTemplates] = useState([]);
  const [importDialog, setImportDialog] = useState(false);
  const [bulkCreateDialog, setBulkCreateDialog] = useState(false);
  const [aiGenerateDialog, setAIGenerateDialog] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [jobsToCreate, setJobsToCreate] = useState([]);
  const [generatingAI, setGeneratingAI] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const statistics = {
    templatesAvailable: 12,
    jobsCreatedToday: 8,
    draftsSaved: 15,
    avgCompletionTime: '5 min',
    activeJobs: 47,
    totalApplicants: 1240,
  };

  const jobTemplates = [
    {
      id: 1,
      name: 'Software Engineer',
      category: 'Engineering',
      icon: '💻',
      used: 45,
      rating: 4.8,
      featured: true,
      description: 'Full stack development position',
      color: '#2196f3',
    },
    {
      id: 2,
      name: 'Product Manager',
      category: 'Product',
      icon: '📊',
      used: 32,
      rating: 4.9,
      featured: true,
      description: 'Lead product strategy and roadmap',
      color: '#4caf50',
    },
    {
      id: 3,
      name: 'UX/UI Designer',
      category: 'Design',
      icon: '🎨',
      used: 28,
      rating: 4.7,
      featured: false,
      description: 'Create user-centered designs',
      color: '#ff9800',
    },
    {
      id: 4,
      name: 'Data Scientist',
      category: 'Analytics',
      icon: '📈',
      used: 23,
      rating: 4.6,
      featured: true,
      description: 'Build predictive models',
      color: '#9c27b0',
    },
    {
      id: 5,
      name: 'DevOps Engineer',
      category: 'Engineering',
      icon: '⚙️',
      used: 19,
      rating: 4.5,
      featured: false,
      description: 'Infrastructure and CI/CD',
      color: '#f44336',
    },
    {
      id: 6,
      name: 'Marketing Manager',
      category: 'Marketing',
      icon: '📢',
      used: 27,
      rating: 4.7,
      featured: false,
      description: 'Drive marketing campaigns',
      color: '#e91e63',
    },
    {
      id: 7,
      name: 'Sales Executive',
      category: 'Sales',
      icon: '💼',
      used: 34,
      rating: 4.6,
      featured: false,
      description: 'Generate revenue and close deals',
      color: '#00bcd4',
    },
    {
      id: 8,
      name: 'HR Manager',
      category: 'Human Resources',
      icon: '👥',
      used: 15,
      rating: 4.8,
      featured: false,
      description: 'Manage employee relations',
      color: '#8bc34a',
    },
    {
      id: 9,
      name: 'Backend Developer',
      category: 'Engineering',
      icon: '🔧',
      used: 21,
      rating: 4.7,
      featured: false,
      description: 'Build scalable APIs',
      color: '#3f51b5',
    },
    {
      id: 10,
      name: 'Frontend Developer',
      category: 'Engineering',
      icon: '🌐',
      used: 25,
      rating: 4.8,
      featured: true,
      description: 'Create responsive UIs',
      color: '#009688',
    },
    {
      id: 11,
      name: 'Mobile Developer',
      category: 'Engineering',
      icon: '📱',
      used: 18,
      rating: 4.6,
      featured: false,
      description: 'iOS and Android apps',
      color: '#ff5722',
    },
    {
      id: 12,
      name: 'Business Analyst',
      category: 'Business',
      icon: '📋',
      used: 16,
      rating: 4.5,
      featured: false,
      description: 'Analyze business processes',
      color: '#607d8b',
    },
  ];

  const creationMethods = [
    {
      id: 'single',
      title: 'Quick Post',
      description: 'Create one job with our smart wizard',
      icon: <Add sx={{ fontSize: 48 }} />,
      color: '#2196f3',
      route: '/employer-dashboard/create-job/wizard',
    },
    {
      id: 'template',
      title: 'From Templates',
      description: 'Choose from 12+ pre-built templates',
      icon: <FolderOpen sx={{ fontSize: 48 }} />,
      color: '#4caf50',
      action: () => setActiveTab(1),
    },
    {
      id: 'import',
      title: 'Import File',
      description: 'Upload CSV or Excel with bulk jobs',
      icon: <CloudUpload sx={{ fontSize: 48 }} />,
      color: '#ff9800',
      action: () => setImportDialog(true),
    },
    {
      id: 'duplicate',
      title: 'Clone Jobs',
      description: 'Duplicate your successful postings',
      icon: <ContentCopy sx={{ fontSize: 48 }} />,
      color: '#9c27b0',
      action: () => {},
    },
    {
      id: 'bulk',
      title: 'Bulk Create',
      description: 'Create multiple jobs at once',
      icon: <Assignment sx={{ fontSize: 48 }} />,
      color: '#f44336',
      action: () => setBulkCreateDialog(true),
    },
    {
      id: 'ai',
      title: 'AI Generator',
      description: 'Let AI write job descriptions',
      icon: <Psychology sx={{ fontSize: 48 }} />,
      color: '#667eea',
      action: () => setAIGenerateDialog(true),
    },
  ];

  const categories = ['all', 'Engineering', 'Product', 'Design', 'Analytics', 'Marketing', 'Sales'];

  const filteredTemplates = useMemo(() => {
    return jobTemplates.filter(template => {
      const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
      const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          template.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [filterCategory, searchQuery]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setTimeout(() => {
        setJobsToCreate([
          { title: 'Senior Software Engineer', department: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', status: 'Ready' },
          { title: 'Product Designer', department: 'Design', location: 'New York, NY', type: 'Full-time', status: 'Ready' },
          { title: 'Data Analyst', department: 'Analytics', location: 'Remote', type: 'Full-time', status: 'Ready' },
        ]);
      }, 1500);
    }
  };

  const handleTemplateSelect = (templateId) => {
    setSelectedTemplates(prev =>
      prev.includes(templateId) ? prev.filter(id => id !== templateId) : [...prev, templateId]
    );
  };

  const handleBulkCreate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setBulkCreateDialog(false);
      alert(`Successfully created ${selectedTemplates.length} jobs!`);
      setSelectedTemplates([]);
    }, 2000);
  };

  const handleAIGenerate = () => {
    setGeneratingAI(true);
    setTimeout(() => {
      setJobsToCreate([
        { title: 'AI-Generated Software Engineer', department: 'Engineering', description: 'AI-generated description...', status: 'Generated' },
        { title: 'AI-Generated Product Manager', department: 'Product', description: 'AI-generated description...', status: 'Generated' },
      ]);
      setGeneratingAI(false);
    }, 3000);
  };

  const handleImport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setImportDialog(false);
      alert(`Successfully imported ${jobsToCreate.length} jobs!`);
      setJobsToCreate([]);
      setUploadedFile(null);
    }, 2000);
  };

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Premium Header */}
        <HeaderCard>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" alignItems="center" spacing={3} sx={{ mb: 2 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    animation: `${float} 4s ease-in-out infinite`,
                  }}
                >
                  <RocketLaunch sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontWeight: 900, 
                      mb: 1,
                      textShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    }}
                  >
                    Post New Jobs
                  </Typography>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      opacity: 0.95, 
                      fontWeight: 500,
                      textShadow: '0 1px 4px rgba(0,0,0,0.1)',
                    }}
                  >
                    Create single or multiple job postings with AI-powered tools
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mt: 3 }}>
                {[
                  { label: `${statistics.templatesAvailable} Templates`, icon: <FolderOpen /> },
                  { label: `${statistics.jobsCreatedToday} Created Today`, icon: <CheckCircle /> },
                  { label: `${statistics.draftsSaved} Drafts`, icon: <Save /> },
                  { label: `${statistics.avgCompletionTime} Avg Time`, icon: <Timer /> },
                ].map((stat, idx) => (
                  <Chip
                    key={idx}
                    label={stat.label}
                    icon={React.cloneElement(stat.icon, { sx: { color: 'white !important' } })}
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.25)',
                      color: '#fff',
                      backdropFilter: 'blur(10px)',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      height: 40,
                      px: 2,
                      border: '1px solid rgba(255,255,255,0.3)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    }}
                  />
                ))}
              </Stack>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <GradientButton
                  fullWidth
                  size="large"
                  startIcon={<Add />}
                  onClick={() => window.location.href = '/employer-dashboard/create-job/wizard'}
                  sx={{ 
                    bgcolor: '#fff !important',
                    color: '#667eea !important',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15) !important',
                  }}
                >
                  Quick Post Single Job
                </GradientButton>
                <GradientButton
                  fullWidth
                  variant="outlined"
                  size="large"
                  startIcon={<Download />}
                  sx={{
                    borderColor: '#fff !important',
                    color: '#fff !important',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.15) !important',
                    },
                  }}
                >
                  Download Template
                </GradientButton>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Statistics Grid */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { value: statistics.templatesAvailable, label: 'Available Templates', icon: <FolderOpen />, gradient: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)', color: '#2196f3' },
            { value: statistics.jobsCreatedToday, label: 'Jobs Created Today', icon: <CheckCircle />, gradient: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)', color: '#4caf50' },
            { value: statistics.draftsSaved, label: 'Drafts Saved', icon: <Save />, gradient: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)', color: '#ff9800' },
            { value: statistics.activeJobs, label: 'Active Jobs', icon: <Work />, gradient: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)', color: '#9c27b0' },
          ].map((stat, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Zoom in timeout={300 + idx * 100}>
                <StatCard>
                  <Stack spacing={2} alignItems="center">
                    <IconWrapper color={stat.color}>
                      {React.cloneElement(stat.icon, { sx: { fontSize: 40 } })}
                    </IconWrapper>
                    <Box>
                      <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" fontWeight={600}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Stack>
                </StatCard>
              </Zoom>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <GlassCard sx={{ mb: 5 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{
              px: 2,
              '& .MuiTab-root': {
                py: 3,
                fontWeight: 800,
                fontSize: '1rem',
                textTransform: 'none',
              },
              '& .Mui-selected': {
                color: '#667eea',
              },
              '& .MuiTabs-indicator': {
                height: 4,
                borderRadius: '4px 4px 0 0',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              },
            }}
          >
            <Tab label="Creation Methods" icon={<RocketLaunch />} iconPosition="start" />
            <Tab label="Template Library" icon={<FolderOpen />} iconPosition="start" />
            <Tab label="Bulk Operations" icon={<Assignment />} iconPosition="start" />
          </Tabs>
        </GlassCard>

        {/* Tab 1: Creation Methods */}
        {activeTab === 0 && (
          <Fade in timeout={600}>
            <Grid container spacing={4}>
              {creationMethods.map((method, idx) => (
                <Grid item xs={12} sm={6} md={4} key={method.id}>
                  <Grow in timeout={400 + idx * 100}>
                    <ActionCard
                      onClick={() => {
                        if (method.action) return method.action();
                        if (method.route) return (window.location.href = method.route);
                      }}
                    >
                      <CardContent sx={{ p: 4 }}>
                        <Stack spacing={3} alignItems="center">
                          <IconWrapper color={method.color}>
                            {method.icon}
                          </IconWrapper>
                          <Box textAlign="center">
                            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                              {method.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                              {method.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </ActionCard>
                  </Grow>
                </Grid>
              ))}
            </Grid>
          </Fade>
        )}

        {/* Tab 2: Template Library */}
        {activeTab === 1 && (
          <Fade in timeout={600}>
            <Box>
              <GlassCard sx={{ p: 3, mb: 4 }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      placeholder="Search templates..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                          bgcolor: 'rgba(255,255,255,0.5)',
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <ToggleButtonGroup
                      value={filterCategory}
                      exclusive
                      onChange={(e, v) => v && setFilterCategory(v)}
                      sx={{
                        width: '100%',
                        '& .MuiToggleButton-root': {
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 700,
                          flex: 1,
                          '&.Mui-selected': {
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                          },
                        },
                      }}
                    >
                      {categories.slice(0, 4).map(cat => (
                        <ToggleButton key={cat} value={cat}>
                          {cat === 'all' ? 'All' : cat}
                        </ToggleButton>
                      ))}
                    </ToggleButtonGroup>
                  </Grid>
                </Grid>
              </GlassCard>

              <Grid container spacing={3}>
                {filteredTemplates.map((template, idx) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={template.id}>
                    <Grow in timeout={300 + idx * 50}>
                      <TemplateCard selected={selectedTemplates.includes(template.id)}>
                        <CardContent sx={{ p: 3 }}>
                          <Stack spacing={2.5}>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                              <Typography variant="h2">{template.icon}</Typography>
                              <Stack direction="row" spacing={0.5}>
                                {template.featured && (
                                  <Tooltip title="Featured">
                                    <Star sx={{ fontSize: 24, color: '#ffc107' }} />
                                  </Tooltip>
                                )}
                                <Checkbox
                                  checked={selectedTemplates.includes(template.id)}
                                  onChange={() => handleTemplateSelect(template.id)}
                                  icon={<StarBorder />}
                                  checkedIcon={<Star sx={{ color: '#667eea' }} />}
                                />
                              </Stack>
                            </Stack>

                            <Box>
                              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                                {template.name}
                              </Typography>
                              <Chip 
                                label={template.category} 
                                size="small" 
                                sx={{ 
                                  mb: 1.5,
                                  fontWeight: 700,
                                  bgcolor: alpha(template.color, 0.12),
                                  color: template.color,
                                }}
                              />
                              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                {template.description}
                              </Typography>
                            </Box>

                            <Divider />

                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <Star sx={{ fontSize: 18, color: '#ffc107' }} />
                                <Typography variant="body2" fontWeight={700}>{template.rating}</Typography>
                              </Stack>
                              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                                Used {template.used}x
                              </Typography>
                            </Stack>
                          </Stack>
                        </CardContent>
                      </TemplateCard>
                    </Grow>
                  </Grid>
                ))}
              </Grid>

              {selectedTemplates.length > 0 && (
                <Paper
                  sx={{
                    position: 'fixed',
                    bottom: 32,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    p: 3,
                    borderRadius: 5,
                    background: 'linear-gradient(145deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    boxShadow: '0 16px 56px rgba(102, 126, 234, 0.4)',
                    zIndex: 1000,
                    minWidth: 400,
                  }}
                >
                  <Stack direction="row" spacing={3} alignItems="center" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                        <CheckCircle />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800}>
                          {selectedTemplates.length} Selected
                        </Typography>
                        <Typography variant="caption">
                          Ready to create jobs
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={2}>
                      <Button
                        variant="contained"
                        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Add />}
                        onClick={handleBulkCreate}
                        disabled={loading}
                        sx={{
                          bgcolor: 'white',
                          color: '#667eea',
                          fontWeight: 800,
                          '&:hover': {
                            bgcolor: 'rgba(255,255,255,0.9)',
                          },
                        }}
                      >
                        {loading ? 'Creating...' : 'Create Jobs'}
                      </Button>
                      <IconButton
                        onClick={() => setSelectedTemplates([])}
                        sx={{ color: 'white' }}
                      >
                        <Close />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Paper>
              )}
            </Box>
          </Fade>
        )}

        {/* Tab 3: Bulk Operations */}
        {activeTab === 2 && (
          <Fade in timeout={600}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <GlassCard sx={{ p: 4 }}>
                  <Stack spacing={3}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <IconWrapper color="#2196f3">
                        <CloudUpload sx={{ fontSize: 32 }} />
                      </IconWrapper>
                      <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        Import Jobs
                      </Typography>
                    </Stack>
                    <Stack spacing={2}>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        startIcon={<CloudUpload />}
                        onClick={() => setImportDialog(true)}
                        sx={{ 
                          borderRadius: 3,
                          borderWidth: 2,
                          fontWeight: 700,
                          py: 1.5,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Import from CSV/Excel
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        startIcon={<Code />}
                        sx={{ 
                          borderRadius: 3,
                          borderWidth: 2,
                          fontWeight: 700,
                          py: 1.5,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Import from JSON
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        startIcon={<Download />}
                        sx={{ 
                          borderRadius: 3,
                          borderWidth: 2,
                          fontWeight: 700,
                          py: 1.5,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Download Sample Template
                      </Button>
                    </Stack>
                  </Stack>
                </GlassCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <GlassCard sx={{ p: 4 }}>
                  <Stack spacing={3}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <IconWrapper color="#4caf50">
                        <GetApp sx={{ fontSize: 32 }} />
                      </IconWrapper>
                      <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        Export Jobs
                      </Typography>
                    </Stack>
                    <Stack spacing={2}>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        startIcon={<GetApp />}
                        sx={{ 
                          borderRadius: 3,
                          borderWidth: 2,
                          fontWeight: 700,
                          py: 1.5,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Export Active Jobs
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        startIcon={<GetApp />}
                        sx={{ 
                          borderRadius: 3,
                          borderWidth: 2,
                          fontWeight: 700,
                          py: 1.5,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Export All Jobs
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        startIcon={<GetApp />}
                        sx={{ 
                          borderRadius: 3,
                          borderWidth: 2,
                          fontWeight: 700,
                          py: 1.5,
                          '&:hover': { borderWidth: 2 },
                        }}
                      >
                        Export as Templates
                      </Button>
                    </Stack>
                  </Stack>
                </GlassCard>
              </Grid>

              <Grid item xs={12}>
                <GlassCard sx={{ p: 4 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                    Bulk Actions
                  </Typography>
                  <Grid container spacing={2}>
                    {[
                      { label: 'Duplicate Selected', icon: <ContentCopy />, color: '#9c27b0' },
                      { label: 'Publish Selected', icon: <Publish />, color: '#4caf50' },
                      { label: 'Bulk Edit', icon: <Edit />, color: '#2196f3' },
                      { label: 'Delete Selected', icon: <Delete />, color: '#f44336', error: true },
                    ].map((action, idx) => (
                      <Grid item xs={12} sm={6} md={3} key={idx}>
                        <Button
                          fullWidth
                          variant="outlined"
                          size="large"
                          startIcon={action.icon}
                          color={action.error ? 'error' : 'primary'}
                          sx={{ 
                            borderRadius: 3,
                            borderWidth: 2,
                            fontWeight: 700,
                            py: 1.5,
                            '&:hover': { borderWidth: 2 },
                          }}
                        >
                          {action.label}
                        </Button>
                      </Grid>
                    ))}
                  </Grid>
                </GlassCard>
              </Grid>
            </Grid>
          </Fade>
        )}
      </Container>

      {/* Import Dialog */}
      <Dialog
        open={importDialog}
        onClose={() => setImportDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 5,
            boxShadow: '0 24px 80px rgba(0,0,0,0.2)',
          },
        }}
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ bgcolor: alpha('#2196f3', 0.12), color: '#2196f3' }}>
                <CloudUpload />
              </Avatar>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                Import Jobs from File
              </Typography>
            </Stack>
            <IconButton onClick={() => setImportDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={4} sx={{ mt: 2 }}>
            <Alert 
              severity="info" 
              icon={<Info />}
              sx={{ borderRadius: 3 }}
            >
              <AlertTitle sx={{ fontWeight: 800 }}>Supported Formats</AlertTitle>
              Upload CSV or Excel file with job details. Download our template for the required format.
            </Alert>

            <Box
              sx={{
                border: '3px dashed',
                borderColor: 'divider',
                borderRadius: 4,
                p: 6,
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'primary.main',
                  bgcolor: alpha('#2196f3', 0.03),
                  transform: 'scale(1.02)',
                },
              }}
              component="label"
            >
              <input type="file" hidden accept=".csv,.xlsx,.xls" onChange={handleFileUpload} />
              <CloudUpload sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                Click to upload or drag and drop
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                CSV or Excel file (Max 10MB)
              </Typography>
            </Box>

            {uploadedFile && (
              <Alert 
                severity="success" 
                icon={<CheckCircle />}
                sx={{ borderRadius: 3 }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <AlertTitle sx={{ fontWeight: 800 }}>File Uploaded</AlertTitle>
                    <Typography variant="body2" fontWeight={600}>{uploadedFile.name}</Typography>
                  </Box>
                  <IconButton
                    size="small"
                    onClick={() => {
                      setUploadedFile(null);
                      setJobsToCreate([]);
                    }}
                  >
                    <Close />
                  </IconButton>
                </Stack>
              </Alert>
            )}

            {jobsToCreate.length > 0 && (
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Preview ({jobsToCreate.length} jobs found)
                </Typography>
                <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 800 }}>Title</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Department</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Location</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {jobsToCreate.map((job, idx) => (
                        <TableRow key={idx}>
                          <TableCell sx={{ fontWeight: 600 }}>{job.title}</TableCell>
                          <TableCell>{job.department}</TableCell>
                          <TableCell>{job.location}</TableCell>
                          <TableCell>
                            <Chip label={job.status} size="small" color="success" sx={{ fontWeight: 700 }} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setImportDialog(false)} sx={{ fontWeight: 700 }}>
            Cancel
          </Button>
          <GradientButton
            onClick={handleImport}
            disabled={!uploadedFile || loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <CloudUpload />}
          >
            {loading ? 'Importing...' : `Import ${jobsToCreate.length} Jobs`}
          </GradientButton>
        </DialogActions>
      </Dialog>

      {/* AI Generate Dialog */}
      <Dialog
        open={aiGenerateDialog}
        onClose={() => setAIGenerateDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 5,
            boxShadow: '0 24px 80px rgba(102, 126, 234, 0.3)',
          },
        }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                animation: `${pulse} 2s ease-in-out infinite`,
              }}
            >
              <Psychology />
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              AI Job Generation
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={4} sx={{ mt: 2 }}>
            <Alert 
              severity="info" 
              icon={<AutoAwesome />}
              sx={{ borderRadius: 3 }}
            >
              <AlertTitle sx={{ fontWeight: 800 }}>AI-Powered Job Creation</AlertTitle>
              Our AI will generate complete job postings based on your company profile and industry standards.
            </Alert>

            <TextField
              fullWidth
              label="Number of Jobs"
              type="number"
              defaultValue={5}
              InputProps={{
                inputProps: { min: 1, max: 20 },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                },
              }}
            />

            <FormControl fullWidth>
              <InputLabel>Department Focus</InputLabel>
              <Select 
                defaultValue=""
                sx={{
                  borderRadius: 3,
                }}
              >
                <MenuItem value="">All Departments</MenuItem>
                <MenuItem value="engineering">Engineering</MenuItem>
                <MenuItem value="product">Product</MenuItem>
                <MenuItem value="design">Design</MenuItem>
                <MenuItem value="marketing">Marketing</MenuItem>
                <MenuItem value="sales">Sales</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setAIGenerateDialog(false)} sx={{ fontWeight: 700 }}>
            Cancel
          </Button>
          <AIButton
            onClick={handleAIGenerate}
            disabled={generatingAI}
            startIcon={generatingAI ? <CircularProgress size={20} color="inherit" /> : <AutoAwesome />}
          >
            {generatingAI ? 'Generating...' : 'Generate Jobs'}
          </AIButton>
        </DialogActions>
      </Dialog>

      {/* Floating Quick Action */}
      <FloatingActionButton onClick={() => window.location.href = '/employer-dashboard/create-job/wizard'}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Add sx={{ fontSize: 32 }} />
          <Typography variant="body1" fontWeight={800}>
            Quick Post
          </Typography>
        </Stack>
      </FloatingActionButton>
    </PageContainer>
  );
};

export default PostNewJobs;