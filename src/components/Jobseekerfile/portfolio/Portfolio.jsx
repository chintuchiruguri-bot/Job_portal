import React, { useState, useMemo, useCallback } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
  Chip,
  IconButton,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Autocomplete,
  Stack,
  Divider,
  Container,
  Avatar,
  Badge,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Alert,
  AlertTitle,
  Snackbar,
  Menu,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tooltip,
  Slider,
  ToggleButton,
  ToggleButtonGroup,
  LinearProgress,
  CircularProgress,
  Rating,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Add,
  Edit,
  Delete,
  GitHub,
  Launch,
  WorkspacePremium,
  Code,
  Person,
  FolderSpecial,
  Star,
  Visibility,
  Share,
  Download,
  Upload,
  Save,
  Refresh,
  Settings,
  ColorLens,
  ViewModule,
  ViewList,
  DragIndicator,
  Image,
  Link as LinkIcon,
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  Twitter,
  Instagram,
  Facebook,
  YouTube,
  Language,
  EmojiEvents,
  School,
  Work,
  TrendingUp,
  Assessment,
  Timeline,
  ShowChart,
  People,
  Forum,
  RateReview,
  ThumbUp,
  Comment,
  FormatQuote,
  AttachFile,
  PhotoCamera,
  VideoLibrary,
  Description,
  PictureAsPdf,
  InsertDriveFile,
  CloudDownload,
  Print,
  ContentCopy,
  Check,
  Close,
  ExpandMore,
  ChevronRight,
  ArrowBack,
  ArrowForward,
  ZoomIn,
  ZoomOut,
  Fullscreen,
  FullscreenExit,
  Public,
  Lock,
  VerifiedUser,
  Lightbulb,
  AutoAwesome,
  Celebration,
  LocalFireDepartment,
  Whatshot,
  TrendingUpOutlined,
  Update,
  History,
  CalendarToday,
  Category,
  Label,
  Bookmark,
  BookmarkBorder,
  Favorite,
  FavoriteBorder,
  Search,
  FilterList,
  StarBorder,
} from '@mui/icons-material';

// Advanced Animations
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.05); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
  50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
`;

// Styled Components
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #F0F9FF 0%, #E0E7FF 50%, #FEF3C7 100%)',
  backgroundSize: '400% 400%',
  animation: `${shimmer} 15s ease infinite`,
  position: 'relative',
  padding: theme.spacing(4),
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
    animation: `${float} 20s ease-in-out infinite`,
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 24,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s ease',
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 700,
  fontSize: '0.95rem',
  minHeight: 48,
  borderRadius: '12px 12px 0 0',
  '&.Mui-selected': {
    background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    color: '#fff',
  },
}));

const ProjectCard = styled(Card)(({ theme, template }) => {
  const templates = {
    minimal: {
      borderRadius: 16,
      border: '1px solid #E5E7EB',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    },
    modern: {
      borderRadius: 20,
      border: '2px solid #BFDBFE',
      boxShadow: '0 4px 16px rgba(59, 130, 246, 0.15)',
      background: 'linear-gradient(135deg, #FFFFFF 0%, #EFF6FF 100%)',
    },
    elegant: {
      borderRadius: 24,
      border: '1px solid #F3E8FF',
      boxShadow: '0 8px 24px rgba(139, 92, 246, 0.12)',
      background: '#FFFFFF',
    },
  };

  return {
    ...templates[template] || templates.minimal,
    transition: 'all 0.3s ease',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
    },
  };
});

const PremiumButton = styled(Button)(({ variant: buttonVariant = 'primary' }) => {
  const variants = {
    primary: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    purple: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
  };

  return {
    background: variants[buttonVariant] || variants.primary,
    color: '#ffffff',
    fontWeight: 700,
    borderRadius: 12,
    textTransform: 'none',
    padding: '12px 32px',
    boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.5)',
    },
  };
});

const SkillChip = styled(Chip)(({ level }) => {
  const levels = {
    expert: { bg: '#DCFCE7', color: '#166534', border: '#BBF7D0' },
    advanced: { bg: '#DBEAFE', color: '#1E40AF', border: '#BFDBFE' },
    intermediate: { bg: '#FEF3C7', color: '#92400E', border: '#FDE68A' },
    beginner: { bg: '#FEE2E2', color: '#991B1B', border: '#FECACA' },
  };

  const config = levels[level] || levels.intermediate;

  return {
    borderRadius: 8,
    fontWeight: 700,
    fontSize: '0.8rem',
    backgroundColor: config.bg,
    color: config.color,
    border: `1px solid ${config.border}`,
    '&:hover': {
      transform: 'translateY(-2px)',
    },
  };
});

const FeaturedBadge = styled(Box)({
  position: 'absolute',
  top: 16,
  right: 16,
  background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
  color: '#ffffff',
  padding: '8px 16px',
  borderRadius: 24,
  fontWeight: 800,
  fontSize: '0.75rem',
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  zIndex: 10,
  animation: `${pulse} 2s ease-in-out infinite`,
});

// Mock Data
const skillsLibrary = [
  'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'Java', 'TypeScript', 'JavaScript',
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'MySQL',
  'GraphQL', 'REST APIs', 'Material-UI', 'Tailwind CSS', 'Next.js', 'Express',
  'Django', 'Flask', 'Spring Boot', 'Redis', 'RabbitMQ', 'Microservices',
  'Git', 'CI/CD', 'Terraform', 'Jenkins', 'GitHub Actions', 'Webpack',
];

const projectCategories = [
  'Web Development',
  'Mobile Apps',
  'Data Science',
  'Machine Learning',
  'DevOps',
  'UI/UX Design',
  'E-commerce',
  'SaaS',
  'Open Source',
  'IoT',
];

const initialProjects = [
  {
    id: 1,
    title: 'AI-Powered E-commerce Platform',
    description: 'Built a full-stack e-commerce platform with AI-powered product recommendations, real-time inventory management, and secure payment integration. Implemented microservices architecture with 99.9% uptime.',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
    demoUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/example/ecommerce',
    featured: true,
    category: 'Web Development',
    status: 'Completed',
    duration: '6 months',
    teamSize: 5,
    role: 'Lead Developer',
    achievements: [
      'Increased conversion rate by 45%',
      'Reduced page load time by 60%',
      'Handled 10K+ concurrent users',
    ],
    metrics: {
      users: '50K+',
      performance: 98,
      code: '15K lines',
    },
    tags: ['Featured', 'Production', 'Award Winner'],
    startDate: '2024-01',
    endDate: '2024-06',
    client: 'TechCorp Inc',
    testimonial: {
      text: 'Outstanding work! The platform exceeded our expectations.',
      author: 'John Smith',
      position: 'CTO',
    },
  },
  {
    id: 2,
    title: 'Real-Time Collaboration Tool',
    description: 'Developed a Kanban-style task management application with real-time updates using WebSockets. Features include team collaboration, file sharing, and advanced analytics dashboard.',
    skills: ['React', 'Socket.io', 'Material-UI', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    demoUrl: 'https://tasks.example.com',
    repoUrl: 'https://github.com/example/tasks',
    featured: false,
    category: 'SaaS',
    status: 'In Progress',
    duration: '4 months',
    teamSize: 3,
    role: 'Full Stack Developer',
    achievements: [
      'Real-time sync across devices',
      '1000+ active users',
    ],
    metrics: {
      users: '1K+',
      performance: 95,
      code: '8K lines',
    },
    tags: ['Active', 'SaaS'],
    startDate: '2024-07',
    endDate: null,
  },
];

const portfolioTemplates = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and simple design',
    preview: 'Minimal template with focus on content',
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary and vibrant',
    preview: 'Gradient backgrounds and bold typography',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'Professional and sophisticated',
    preview: 'Refined design with subtle animations',
  },
];

export default function UltimatePortfolioBuilder() {
  const [currentTab, setCurrentTab] = useState(0);
  const [projects, setProjects] = useState(initialProjects);
  const [editingProject, setEditingProject] = useState(null);
  const [projectDialogOpen, setProjectDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(false);

  const [portfolioSettings, setPortfolioSettings] = useState({
    profile: {
      name: 'John Doe',
      title: 'Senior Full Stack Developer',
      location: 'San Francisco, CA',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      bio: 'Passionate software engineer with 8+ years of experience building scalable web applications. Specialized in React, Node.js, and cloud architecture.',
      avatar: 'https://i.pravatar.cc/300',
      coverImage: null,
    },
    skills: [
      { name: 'React', level: 'expert', years: 5 },
      { name: 'Node.js', level: 'expert', years: 5 },
      { name: 'TypeScript', level: 'advanced', years: 4 },
      { name: 'AWS', level: 'advanced', years: 3 },
      { name: 'Docker', level: 'intermediate', years: 2 },
    ],
    socialLinks: {
      github: 'https://github.com/johndoe',
      linkedin: 'https://linkedin.com/in/johndoe',
      twitter: 'https://twitter.com/johndoe',
      portfolio: 'https://johndoe.dev',
    },
    achievements: [
      {
        id: 1,
        title: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        date: '2024-01',
        icon: 'award',
      },
      {
        id: 2,
        title: 'Open Source Contributor',
        issuer: 'GitHub',
        date: '2023-06',
        icon: 'code',
      },
    ],
    testimonials: [
      {
        id: 1,
        text: 'John is an exceptional developer who consistently delivers high-quality work.',
        author: 'Sarah Johnson',
        position: 'Product Manager',
        company: 'TechCorp',
        avatar: 'https://i.pravatar.cc/150?img=1',
        rating: 5,
      },
      {
        id: 2,
        text: 'Working with John was a pleasure. His technical expertise is outstanding.',
        author: 'Mike Chen',
        position: 'Engineering Lead',
        company: 'StartupXYZ',
        avatar: 'https://i.pravatar.cc/150?img=2',
        rating: 5,
      },
    ],
    template: 'modern',
    theme: {
      primaryColor: '#3B82F6',
      secondaryColor: '#8B5CF6',
      accentColor: '#F59E0B',
      fontFamily: 'Inter',
    },
    visibility: 'public',
    seo: {
      title: 'John Doe - Full Stack Developer Portfolio',
      description: 'Professional portfolio showcasing web development projects',
      keywords: ['React', 'Node.js', 'Full Stack Developer'],
    },
  });

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleProjectSave = useCallback((project) => {
    if (project.id) {
      setProjects(prev => prev.map(p => p.id === project.id ? project : p));
      showSnackbar('Project updated successfully!', 'success');
    } else {
      setProjects(prev => [...prev, { ...project, id: Date.now() }]);
      showSnackbar('Project added successfully!', 'success');
    }
    setProjectDialogOpen(false);
    setEditingProject(null);
  }, [showSnackbar]);

  const handleDeleteProject = useCallback((projectId) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    showSnackbar('Project deleted successfully!', 'success');
  }, [showSnackbar]);

  const openProjectDialog = useCallback((project = null) => {
    setEditingProject(project || {
      title: '',
      description: '',
      skills: [],
      image: '',
      demoUrl: '',
      repoUrl: '',
      featured: false,
      category: '',
      status: 'Completed',
      duration: '',
      teamSize: 1,
      role: '',
      achievements: [],
      metrics: { users: '', performance: 0, code: '' },
      tags: [],
      startDate: '',
      endDate: '',
    });
    setProjectDialogOpen(true);
  }, []);

  const handleExport = useCallback((format) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      showSnackbar(`Portfolio exported as ${format.toUpperCase()}!`, 'success');
      setExportDialogOpen(false);
    }, 1500);
  }, [showSnackbar]);

  const handleDuplicateProject = useCallback((project) => {
    const duplicated = { ...project, id: Date.now(), title: `${project.title} (Copy)` };
    setProjects(prev => [...prev, duplicated]);
    showSnackbar('Project duplicated successfully!', 'success');
  }, [showSnackbar]);

  const toggleFeatured = useCallback((projectId) => {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, featured: !p.featured } : p
    ));
  }, []);

  const featuredProjects = useMemo(() => projects.filter(p => p.featured), [projects]);
  const activeProjects = useMemo(() => projects.filter(p => p.status === 'In Progress'), [projects]);
  const completedProjects = useMemo(() => projects.filter(p => p.status === 'Completed'), [projects]);

  return (
    <GradientBackground>
      <Container maxWidth="xl">
        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}>
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Header */}
        <GlassCard sx={{ mb: 4, animation: `${fadeInUp} 0.6s ease-out` }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 88,
                    height: 88,
                    background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                    animation: `${float} 3s ease-in-out infinite`,
                    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)',
                  }}
                >
                  <FolderSpecial sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#1E293B', mb: 1 }}>
                    Portfolio Builder Pro
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Create stunning portfolios with drag-and-drop simplicity
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Chip
                      icon={<AutoAwesome />}
                      label={`${projects.length} Projects`}
                      size="small"
                      sx={{ bgcolor: '#DBEAFE', color: '#1E40AF', fontWeight: 700 }}
                    />
                    <Chip
                      icon={<Star />}
                      label={`${featuredProjects.length} Featured`}
                      size="small"
                      sx={{ bgcolor: '#FEF3C7', color: '#92400E', fontWeight: 700 }}
                    />
                  </Stack>
                </Box>
              </Box>

              <Stack direction="row" spacing={2}>
                <Tooltip title="Export Portfolio">
                  <IconButton
                    onClick={() => setExportDialogOpen(true)}
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.2)' },
                    }}
                  >
                    <Download />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Settings">
                  <IconButton
                    onClick={() => setSettingsDialogOpen(true)}
                    sx={{
                      bgcolor: 'rgba(139, 92, 246, 0.1)',
                      '&:hover': { bgcolor: 'rgba(139, 92, 246, 0.2)' },
                    }}
                  >
                    <Settings />
                  </IconButton>
                </Tooltip>
                <PremiumButton
                  startIcon={<Visibility />}
                  onClick={() => setPreviewMode(!previewMode)}
                  variant={previewMode ? 'success' : 'primary'}
                >
                  {previewMode ? 'Edit Mode' : 'Preview'}
                </PremiumButton>
              </Stack>
            </Box>
          </CardContent>
        </GlassCard>

        {!previewMode ? (
          <Grid container spacing={3}>
            {/* Left Sidebar - Editor */}
            <Grid item xs={12} lg={4}>
              <GlassCard sx={{ position: 'sticky', top: 24 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
                    Portfolio Editor
                  </Typography>

                  <Tabs
                    value={currentTab}
                    onChange={(e, v) => setCurrentTab(v)}
                    variant="fullWidth"
                    sx={{ mb: 3 }}
                  >
                    <StyledTab label="Profile" icon={<Person />} iconPosition="start" />
                    <StyledTab label="Projects" icon={<Code />} iconPosition="start" />
                    <StyledTab label="Skills" icon={<WorkspacePremium />} iconPosition="start" />
                  </Tabs>

                  {/* Profile Tab */}
                  {currentTab === 0 && (
                    <Stack spacing={3}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Badge
                          overlap="circular"
                          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                          badgeContent={
                            <IconButton
                              size="small"
                              sx={{
                                bgcolor: '#3B82F6',
                                color: '#fff',
                                '&:hover': { bgcolor: '#2563EB' },
                              }}
                            >
                              <PhotoCamera sx={{ fontSize: 16 }} />
                            </IconButton>
                          }
                        >
                          <Avatar
                            src={portfolioSettings.profile.avatar}
                            sx={{
                              width: 120,
                              height: 120,
                              border: '4px solid #fff',
                              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                            }}
                          />
                        </Badge>
                      </Box>

                      <TextField
                        fullWidth
                        label="Full Name"
                        value={portfolioSettings.profile.name}
                        onChange={(e) => setPortfolioSettings(prev => ({
                          ...prev,
                          profile: { ...prev.profile, name: e.target.value },
                        }))}
                      />

                      <TextField
                        fullWidth
                        label="Professional Title"
                        value={portfolioSettings.profile.title}
                        onChange={(e) => setPortfolioSettings(prev => ({
                          ...prev,
                          profile: { ...prev.profile, title: e.target.value },
                        }))}
                      />

                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Bio"
                        value={portfolioSettings.profile.bio}
                        onChange={(e) => setPortfolioSettings(prev => ({
                          ...prev,
                          profile: { ...prev.profile, bio: e.target.value },
                        }))}
                      />

                      <Divider />

                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        Contact Information
                      </Typography>

                      <TextField
                        fullWidth
                        label="Email"
                        value={portfolioSettings.profile.email}
                        InputProps={{
                          startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />,
                        }}
                      />

                      <TextField
                        fullWidth
                        label="Phone"
                        value={portfolioSettings.profile.phone}
                        InputProps={{
                          startAdornment: <Phone sx={{ mr: 1, color: 'text.secondary' }} />,
                        }}
                      />

                      <TextField
                        fullWidth
                        label="Location"
                        value={portfolioSettings.profile.location}
                        InputProps={{
                          startAdornment: <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />,
                        }}
                      />
                    </Stack>
                  )}

                  {/* Projects Tab */}
                  {currentTab === 1 && (
                    <Stack spacing={3}>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            Project Statistics
                          </Typography>
                        </Box>
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: '#EFF6FF' }}>
                              <Typography variant="h4" sx={{ fontWeight: 900, color: '#2563EB' }}>
                                {projects.length}
                              </Typography>
                              <Typography variant="caption">Total Projects</Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: '#DCFCE7' }}>
                              <Typography variant="h4" sx={{ fontWeight: 900, color: '#166534' }}>
                                {completedProjects.length}
                              </Typography>
                              <Typography variant="caption">Completed</Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: '#FEF3C7' }}>
                              <Typography variant="h4" sx={{ fontWeight: 900, color: '#92400E' }}>
                                {activeProjects.length}
                              </Typography>
                              <Typography variant="caption">In Progress</Typography>
                            </Paper>
                          </Grid>
                          <Grid item xs={6}>
                            <Paper sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: '#FEE2E2' }}>
                              <Typography variant="h4" sx={{ fontWeight: 900, color: '#991B1B' }}>
                                {featuredProjects.length}
                              </Typography>
                              <Typography variant="caption">Featured</Typography>
                            </Paper>
                          </Grid>
                        </Grid>
                      </Box>

                      <Divider />

                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                          View Mode
                        </Typography>
                        <ToggleButtonGroup
                          value={viewMode}
                          exclusive
                          onChange={(e, v) => v && setViewMode(v)}
                          fullWidth
                        >
                          <ToggleButton value="grid">
                            <ViewModule sx={{ mr: 1 }} /> Grid
                          </ToggleButton>
                          <ToggleButton value="list">
                            <ViewList sx={{ mr: 1 }} /> List
                          </ToggleButton>
                        </ToggleButtonGroup>
                      </Box>

                      <PremiumButton
                        variant="primary"
                        startIcon={<Add />}
                        onClick={() => openProjectDialog()}
                        fullWidth
                      >
                        Add New Project
                      </PremiumButton>

                      <Alert severity="info" sx={{ borderRadius: 2 }}>
                        <AlertTitle sx={{ fontWeight: 800 }}>Pro Tip</AlertTitle>
                        <Typography variant="body2">
                          Feature your best projects to make them stand out!
                        </Typography>
                      </Alert>
                    </Stack>
                  )}

                  {/* Skills Tab */}
                  {currentTab === 2 && (
                    <Stack spacing={3}>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                          Technical Skills ({portfolioSettings.skills.length})
                        </Typography>
                        <Stack spacing={2}>
                          {portfolioSettings.skills.map((skill, idx) => (
                            <Box key={idx}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  {skill.name}
                                </Typography>
                                <Chip
                                  label={skill.level}
                                  size="small"
                                  level={skill.level}
                                  component={SkillChip}
                                />
                              </Box>
                              <LinearProgress
                                variant="determinate"
                                value={
                                  skill.level === 'expert' ? 100 :
                                  skill.level === 'advanced' ? 80 :
                                  skill.level === 'intermediate' ? 60 : 40
                                }
                                sx={{
                                  height: 8,
                                  borderRadius: 4,
                                  bgcolor: '#E5E7EB',
                                }}
                              />
                            </Box>
                          ))}
                        </Stack>
                      </Box>

                      <Divider />

                      <Autocomplete
                        multiple
                        options={skillsLibrary}
                        renderTags={(value, getTagProps) =>
                          value.map((option, index) => (
                            <Chip
                              key={option}
                              label={option}
                              size="small"
                              {...getTagProps({ index })}
                            />
                          ))
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Add Skills"
                            placeholder="Search skills..."
                          />
                        )}
                      />

                      <Button
                        variant="outlined"
                        fullWidth
                        sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2 }}
                      >
                        Import from LinkedIn
                      </Button>
                    </Stack>
                  )}
                </CardContent>
              </GlassCard>
            </Grid>

            {/* Main Content - Projects */}
            <Grid item xs={12} lg={8}>
              <GlassCard>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
                        My Projects
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Showcasing {projects.length} professional {projects.length === 1 ? 'project' : 'projects'}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1}>
                      <IconButton>
                        <Search />
                      </IconButton>
                      <IconButton>
                        <FilterList />
                      </IconButton>
                    </Stack>
                  </Box>

                  {projects.length === 0 ? (
                    <Box
                      sx={{
                        textAlign: 'center',
                        py: 12,
                        border: '3px dashed #E5E7EB',
                        borderRadius: 4,
                        bgcolor: '#F9FAFB',
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 100,
                          height: 100,
                          mx: 'auto',
                          mb: 3,
                          bgcolor: '#DBEAFE',
                          color: '#2563EB',
                        }}
                      >
                        <FolderSpecial sx={{ fontSize: 56 }} />
                      </Avatar>
                      <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                        No Projects Yet
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        Start building your portfolio by adding your first project
                      </Typography>
                      <PremiumButton variant="primary" startIcon={<Add />} onClick={() => openProjectDialog()}>
                        Add Your First Project
                      </PremiumButton>
                    </Box>
                  ) : (
                    <Grid container spacing={3}>
                      {projects.map((project) => (
                        <Grid item xs={12} key={project.id}>
                          <ProjectCard template={portfolioSettings.template}>
                            <Box sx={{ position: 'relative' }}>
                              {project.featured && (
                                <FeaturedBadge>
                                  <Star sx={{ fontSize: 14 }} />
                                  Featured
                                </FeaturedBadge>
                              )}
                              <CardMedia
                                component="img"
                                image={project.image}
                                alt={project.title}
                                sx={{
                                  width: '100%',
                                  height: 280,
                                  objectFit: 'cover',
                                }}
                              />
                              <Box
                                sx={{
                                  position: 'absolute',
                                  top: 16,
                                  left: 16,
                                  display: 'flex',
                                  gap: 1,
                                  flexWrap: 'wrap',
                                }}
                              >
                                <Chip
                                  label={project.category}
                                  size="small"
                                  sx={{
                                    bgcolor: 'rgba(255, 255, 255, 0.95)',
                                    fontWeight: 700,
                                    backdropFilter: 'blur(10px)',
                                  }}
                                />
                                <Chip
                                  label={project.status}
                                  size="small"
                                  sx={{
                                    bgcolor: project.status === 'Completed' ? '#DCFCE7' : '#FEF3C7',
                                    color: project.status === 'Completed' ? '#166534' : '#92400E',
                                    fontWeight: 700,
                                  }}
                                />
                              </Box>
                            </Box>

                            <CardContent sx={{ p: 3 }}>
                              <Typography variant="h5" sx={{ fontWeight: 900, mb: 1.5 }}>
                                {project.title}
                              </Typography>

                              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.8 }}>
                                {project.description}
                              </Typography>

                              {project.role && (
                                <Box sx={{ mb: 2 }}>
                                  <Chip
                                    icon={<Person />}
                                    label={project.role}
                                    size="small"
                                    sx={{ fontWeight: 600 }}
                                  />
                                </Box>
                              )}

                              {project.achievements && project.achievements.length > 0 && (
                                <Box sx={{ mb: 2.5 }}>
                                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
                                    Key Achievements:
                                  </Typography>
                                  <List dense sx={{ pl: 0 }}>
                                    {project.achievements.map((achievement, idx) => (
                                      <ListItem key={idx} sx={{ pl: 0, py: 0.5 }}>
                                        <ListItemIcon sx={{ minWidth: 32 }}>
                                          <TrendingUp sx={{ fontSize: 16, color: '#10B981' }} />
                                        </ListItemIcon>
                                        <ListItemText
                                          primary={achievement}
                                          primaryTypographyProps={{ variant: 'caption', fontWeight: 600 }}
                                        />
                                      </ListItem>
                                    ))}
                                  </List>
                                </Box>
                              )}

                              <Box sx={{ mb: 2.5 }}>
                                <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
                                  Technologies:
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                  {project.skills.map((skill) => (
                                    <Chip
                                      key={skill}
                                      label={skill}
                                      size="small"
                                      sx={{
                                        bgcolor: '#EFF6FF',
                                        color: '#1E40AF',
                                        fontWeight: 700,
                                        border: '1px solid #BFDBFE',
                                      }}
                                    />
                                  ))}
                                </Stack>
                              </Box>

                              {project.metrics && (
                                <Grid container spacing={2} sx={{ mb: 2 }}>
                                  <Grid item xs={4}>
                                    <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: '#F9FAFB', borderRadius: 2 }}>
                                      <Typography variant="h6" sx={{ fontWeight: 900, color: '#3B82F6' }}>
                                        {project.metrics.users}
                                      </Typography>
                                      <Typography variant="caption">Users</Typography>
                                    </Paper>
                                  </Grid>
                                  <Grid item xs={4}>
                                    <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: '#F9FAFB', borderRadius: 2 }}>
                                      <Typography variant="h6" sx={{ fontWeight: 900, color: '#10B981' }}>
                                        {project.metrics.performance}%
                                      </Typography>
                                      <Typography variant="caption">Score</Typography>
                                    </Paper>
                                  </Grid>
                                  <Grid item xs={4}>
                                    <Paper sx={{ p: 1.5, textAlign: 'center', bgcolor: '#F9FAFB', borderRadius: 2 }}>
                                      <Typography variant="h6" sx={{ fontWeight: 900, color: '#F59E0B' }}>
                                        {project.metrics.code}
                                      </Typography>
                                      <Typography variant="caption">Code</Typography>
                                    </Paper>
                                  </Grid>
                                </Grid>
                              )}
                            </CardContent>

                            <CardActions sx={{ px: 3, pb: 3, pt: 0, gap: 1, flexWrap: 'wrap' }}>
                              {project.demoUrl && (
                                <Button
                                  startIcon={<Launch />}
                                  href={project.demoUrl}
                                  target="_blank"
                                  sx={{ textTransform: 'none', fontWeight: 700 }}
                                >
                                  Live Demo
                                </Button>
                              )}
                              {project.repoUrl && (
                                <Button
                                  startIcon={<GitHub />}
                                  href={project.repoUrl}
                                  target="_blank"
                                  sx={{ textTransform: 'none', fontWeight: 700 }}
                                >
                                  Source Code
                                </Button>
                              )}
                              <Box sx={{ flex: 1 }} />
                              <Tooltip title="Feature Project">
                                <IconButton onClick={() => toggleFeatured(project.id)}>
                                  {project.featured ? <Star sx={{ color: '#F59E0B' }} /> : <StarBorder />}
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Duplicate">
                                <IconButton onClick={() => handleDuplicateProject(project)}>
                                  <ContentCopy />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Edit">
                                <IconButton onClick={() => openProjectDialog(project)}>
                                  <Edit />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton onClick={() => handleDeleteProject(project.id)} color="error">
                                  <Delete />
                                </IconButton>
                              </Tooltip>
                            </CardActions>
                          </ProjectCard>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </CardContent>
              </GlassCard>
            </Grid>
          </Grid>
        ) : (
          /* Preview Mode */
          <GlassCard>
            <CardContent sx={{ p: 0 }}>
              {/* Hero Section */}
              <Box
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#fff',
                  p: 8,
                  textAlign: 'center',
                }}
              >
                <Avatar
                  src={portfolioSettings.profile.avatar}
                  sx={{
                    width: 160,
                    height: 160,
                    mx: 'auto',
                    mb: 3,
                    border: '6px solid rgba(255,255,255,0.3)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                  }}
                />
                <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
                  {portfolioSettings.profile.name}
                </Typography>
                <Typography variant="h5" sx={{ mb: 3, opacity: 0.9 }}>
                  {portfolioSettings.profile.title}
                </Typography>
                <Typography variant="body1" sx={{ maxWidth: 600, mx: 'auto', mb: 4, opacity: 0.9 }}>
                  {portfolioSettings.profile.bio}
                </Typography>
                <Stack direction="row" spacing={2} justifyContent="center">
                  {Object.entries(portfolioSettings.socialLinks).map(([key, value]) => (
                    value && (
                      <IconButton
                        key={key}
                        href={value}
                        target="_blank"
                        sx={{
                          bgcolor: 'rgba(255,255,255,0.2)',
                          color: '#fff',
                          '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
                        }}
                      >
                        {key === 'github' && <GitHub />}
                        {key === 'linkedin' && <LinkedIn />}
                        {key === 'twitter' && <Twitter />}
                        {key === 'portfolio' && <Language />}
                      </IconButton>
                    )
                  ))}
                </Stack>
              </Box>

              {/* Projects Section */}
              <Box sx={{ p: 6 }}>
                <Typography variant="h4" sx={{ fontWeight: 900, mb: 4, textAlign: 'center' }}>
                  Featured Projects
                </Typography>
                <Grid container spacing={4}>
                  {featuredProjects.map((project) => (
                    <Grid item xs={12} md={6} key={project.id}>
                      <ProjectCard template={portfolioSettings.template}>
                        <CardMedia
                          component="img"
                          image={project.image}
                          alt={project.title}
                          sx={{ height: 240 }}
                        />
                        <CardContent>
                          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                            {project.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {project.description}
                          </Typography>
                          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                            {project.skills.map((skill) => (
                              <Chip key={skill} label={skill} size="small" />
                            ))}
                          </Stack>
                        </CardContent>
                      </ProjectCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </CardContent>
          </GlassCard>
        )}

        {/* Project Dialog */}
        <Dialog
          open={projectDialogOpen}
          onClose={() => setProjectDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h5" sx={{ fontWeight: 900 }}>
              {editingProject?.id ? 'Edit Project' : 'Add New Project'}
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Stepper activeStep={0} orientation="vertical">
              <Step>
                <StepLabel>Basic Information</StepLabel>
                <StepContent>
                  <Stack spacing={2.5} sx={{ mt: 2 }}>
                    <TextField
                      fullWidth
                      label="Project Title"
                      value={editingProject?.title || ''}
                      onChange={(e) => setEditingProject(prev => ({ ...prev, title: e.target.value }))}
                    />
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      label="Description"
                      value={editingProject?.description || ''}
                      onChange={(e) => setEditingProject(prev => ({ ...prev, description: e.target.value }))}
                    />
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Select
                          fullWidth
                          value={editingProject?.category || ''}
                          onChange={(e) => setEditingProject(prev => ({ ...prev, category: e.target.value }))}
                          displayEmpty
                        >
                          <MenuItem value="">Select Category</MenuItem>
                          {projectCategories.map((cat) => (
                            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                          ))}
                        </Select>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Select
                          fullWidth
                          value={editingProject?.status || 'Completed'}
                          onChange={(e) => setEditingProject(prev => ({ ...prev, status: e.target.value }))}
                        >
                          <MenuItem value="Completed">Completed</MenuItem>
                          <MenuItem value="In Progress">In Progress</MenuItem>
                          <MenuItem value="Planning">Planning</MenuItem>
                        </Select>
                      </Grid>
                    </Grid>
                  </Stack>
                </StepContent>
              </Step>
              <Step>
                <StepLabel>Technical Details</StepLabel>
                <StepContent>
                  <Stack spacing={2.5} sx={{ mt: 2 }}>
                    <Autocomplete
                      multiple
                      options={skillsLibrary}
                      value={editingProject?.skills || []}
                      onChange={(e, newValue) => setEditingProject(prev => ({ ...prev, skills: newValue }))}
                      renderTags={(value, getTagProps) =>
                        value.map((option, index) => (
                          <Chip key={option} label={option} size="small" {...getTagProps({ index })} />
                        ))
                      }
                      renderInput={(params) => <TextField {...params} label="Technologies" />}
                    />
                    <TextField
                      fullWidth
                      label="Your Role"
                      value={editingProject?.role || ''}
                      onChange={(e) => setEditingProject(prev => ({ ...prev, role: e.target.value }))}
                    />
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="Duration"
                          value={editingProject?.duration || ''}
                          onChange={(e) => setEditingProject(prev => ({ ...prev, duration: e.target.value }))}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          type="number"
                          label="Team Size"
                          value={editingProject?.teamSize || 1}
                          onChange={(e) => setEditingProject(prev => ({ ...prev, teamSize: parseInt(e.target.value) }))}
                        />
                      </Grid>
                    </Grid>
                  </Stack>
                </StepContent>
              </Step>
              <Step>
                <StepLabel>Links & Media</StepLabel>
                <StepContent>
                  <Stack spacing={2.5} sx={{ mt: 2 }}>
                    <TextField
                      fullWidth
                      label="Image URL"
                      value={editingProject?.image || ''}
                      onChange={(e) => setEditingProject(prev => ({ ...prev, image: e.target.value }))}
                      InputProps={{
                        startAdornment: <Image sx={{ mr: 1, color: 'text.secondary' }} />,
                      }}
                    />
                    <TextField
                      fullWidth
                      label="Live Demo URL"
                      value={editingProject?.demoUrl || ''}
                      onChange={(e) => setEditingProject(prev => ({ ...prev, demoUrl: e.target.value }))}
                      InputProps={{
                        startAdornment: <Launch sx={{ mr: 1, color: 'text.secondary' }} />,
                      }}
                    />
                    <TextField
                      fullWidth
                      label="Repository URL"
                      value={editingProject?.repoUrl || ''}
                      onChange={(e) => setEditingProject(prev => ({ ...prev, repoUrl: e.target.value }))}
                      InputProps={{
                        startAdornment: <GitHub sx={{ mr: 1, color: 'text.secondary' }} />,
                      }}
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={editingProject?.featured || false}
                          onChange={(e) => setEditingProject(prev => ({ ...prev, featured: e.target.checked }))}
                        />
                      }
                      label="Feature this project"
                    />
                  </Stack>
                </StepContent>
              </Step>
            </Stepper>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setProjectDialogOpen(false)}>Cancel</Button>
            <PremiumButton
              onClick={() => handleProjectSave(editingProject)}
              disabled={!editingProject?.title}
            >
              {editingProject?.id ? 'Update' : 'Add'} Project
            </PremiumButton>
          </DialogActions>
        </Dialog>

        {/* Export Dialog */}
        <Dialog
          open={exportDialogOpen}
          onClose={() => setExportDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Export Portfolio
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Choose a format to export your portfolio
            </Typography>
            <Grid container spacing={2}>
              {[
                { format: 'PDF', icon: <PictureAsPdf />, color: '#EF4444' },
                { format: 'HTML', icon: <Code />, color: '#3B82F6' },
                { format: 'JSON', icon: <Description />, color: '#10B981' },
              ].map((item) => (
                <Grid item xs={4} key={item.format}>
                  <Paper
                    sx={{
                      p: 3,
                      textAlign: 'center',
                      cursor: 'pointer',
                      borderRadius: 3,
                      border: '2px solid #E5E7EB',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: item.color,
                        transform: 'translateY(-4px)',
                      },
                    }}
                    onClick={() => handleExport(item.format)}
                  >
                    <Box sx={{ color: item.color, mb: 1 }}>{item.icon}</Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {item.format}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setExportDialogOpen(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </GradientBackground>
  );
}