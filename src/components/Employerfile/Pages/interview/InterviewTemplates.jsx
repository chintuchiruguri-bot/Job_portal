import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Avatar,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Badge,
  Tooltip,
  Rating,
  Menu,
  CircularProgress,
  Breadcrumbs,
  Link,
  Checkbox,
  ToggleButton,
  ToggleButtonGroup,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControlLabel,
  Radio,
  RadioGroup,
  Switch,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Assignment,
  Description,
  Psychology,
  Code,
  Group,
  Person,
  Business,
  School,
  EmojiEvents,
  Lightbulb,
  QuestionAnswer,
  Help,
  CheckCircle,
  Cancel,
  Star,
  StarBorder,
  Add,
  Edit,
  Delete,
  ContentCopy,
  Visibility,
  Download,
  Upload,
  Share,
  MoreVert,
  Close,
  Search,
  FilterList,
  Sort,
  Refresh,
  Category,
  Label,
  LocalOffer,
  Info,
  Warning,
  Error as ErrorIcon,
  SaveAlt,
  CloudUpload,
  CreateNewFolder,
  Folder,
  FolderOpen,
  InsertDriveFile,
  Assessment,
  Timeline,
  Speed,
  TrendingUp,
  ExpandMore,
  DragIndicator,
  AutoAwesome,
  SmartToy,
  Extension,
  Build,
  Settings,
} from '@mui/icons-material';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(4),
  background: `linear-gradient(135deg, #00bcd4 0%, #0097a7 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const StatCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '12px',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.6s ease-out`,
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
}));

const TemplateCard = styled(Card)(({ theme, selected, featured }) => ({
  borderRadius: '16px',
  marginBottom: theme.spacing(2),
  border: `2px solid ${
    selected ? theme.palette.primary.main : 
    featured ? theme.palette.warning.main :
    'transparent'
  }`,
  backgroundColor: selected 
    ? alpha(theme.palette.primary.main, 0.02) 
    : featured
    ? alpha(theme.palette.warning.main, 0.02)
    : theme.palette.background.paper,
  transition: 'all 0.3s ease',
  position: 'relative',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
    transform: 'translateY(-2px)',
  },
}));

const CategoryChip = styled(Chip)(({ category, theme }) => {
  const categoryColors = {
    technical: { bg: '#3f51b5', color: '#fff' },
    behavioral: { bg: '#009688', color: '#fff' },
    leadership: { bg: '#e91e63', color: '#fff' },
    'problem-solving': { bg: '#ff9800', color: '#fff' },
    communication: { bg: '#00bcd4', color: '#fff' },
    'culture-fit': { bg: '#9c27b0', color: '#fff' },
    general: { bg: '#607d8b', color: '#fff' },
  };

  const color = categoryColors[category] || categoryColors.general;

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const AIBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 10,
  right: 10,
  background: `linear-gradient(45deg, #667eea 30%, #764ba2 90%)`,
  borderRadius: '12px',
  padding: '4px 12px',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  animation: `${shimmer} 2s linear infinite`,
  backgroundSize: '1000px 100%',
}));

const QuestionItem = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(1),
  borderRadius: '12px',
  border: `1px solid ${theme.palette.divider}`,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
  },
}));

const InterviewTemplates = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid, list
  const [tabValue, setTabValue] = useState(0); // 0: All, 1: My Templates, 2: Favorites, 3: AI Generated
  const [templates, setTemplates] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [selectedTemplates, setSelectedTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [anchorEl, setAnchorEl] = useState(null);
  const [detailsDialog, setDetailsDialog] = useState(false);
  const [createDialog, setCreateDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [aiGenerateDialog, setAiGenerateDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);

  // Statistics
  const [stats, setStats] = useState({
    total: 0,
    myTemplates: 0,
    favorites: 0,
    aiGenerated: 0,
    technical: 0,
    behavioral: 0,
    mostUsed: 0,
  });

  // Categories
  const categories = [
    { id: 'technical', name: 'Technical', icon: <Code />, color: '#3f51b5' },
    { id: 'behavioral', name: 'Behavioral', icon: <Psychology />, color: '#009688' },
    { id: 'leadership', name: 'Leadership', icon: <EmojiEvents />, color: '#e91e63' },
    { id: 'problem-solving', name: 'Problem Solving', icon: <Lightbulb />, color: '#ff9800' },
    { id: 'communication', name: 'Communication', icon: <Group />, color: '#00bcd4' },
    { id: 'culture-fit', name: 'Culture Fit', icon: <Business />, color: '#9c27b0' },
    { id: 'general', name: 'General', icon: <QuestionAnswer />, color: '#607d8b' },
  ];

  // Load Templates
  useEffect(() => {
    loadTemplates();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [templates, searchQuery, filterCategory, filterDifficulty, sortBy, tabValue]);

  const loadTemplates = async () => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockTemplates = [
        {
          id: 1,
          name: 'Full Stack Developer - Technical Assessment',
          description: 'Comprehensive technical interview template for full stack positions',
          category: 'technical',
          difficulty: 'advanced',
          duration: 90,
          questionCount: 15,
          isAIGenerated: false,
          isFavorite: true,
          isMyTemplate: true,
          createdBy: 'You',
          createdDate: new Date('2025-10-15'),
          lastUsed: new Date('2025-11-10'),
          usageCount: 24,
          avgScore: 78,
          tags: ['react', 'node.js', 'system-design', 'algorithms'],
          questions: [
            {
              id: 1,
              question: 'Explain the difference between REST and GraphQL. When would you use each?',
              type: 'open-ended',
              difficulty: 'intermediate',
              estimatedTime: 5,
              category: 'architecture',
              rubric: {
                excellent: 'Demonstrates deep understanding of both approaches with practical examples',
                good: 'Explains key differences with some examples',
                average: 'Basic understanding but lacks depth',
                poor: 'Cannot explain differences clearly',
              },
            },
            {
              id: 2,
              question: 'Implement a debounce function in JavaScript.',
              type: 'coding',
              difficulty: 'intermediate',
              estimatedTime: 15,
              category: 'javascript',
              rubric: {
                excellent: 'Clean, efficient implementation with edge case handling',
                good: 'Working solution with minor issues',
                average: 'Partial implementation',
                poor: 'Incorrect or incomplete',
              },
            },
            {
              id: 3,
              question: 'Design a URL shortener system like bit.ly.',
              type: 'system-design',
              difficulty: 'advanced',
              estimatedTime: 20,
              category: 'system-design',
              rubric: {
                excellent: 'Comprehensive design with scalability considerations',
                good: 'Solid design with most components covered',
                average: 'Basic design missing key components',
                poor: 'Incomplete or flawed design',
              },
            },
          ],
          featured: true,
        },
        {
          id: 2,
          name: 'Product Manager - Strategic Thinking',
          description: 'Evaluate product sense and strategic decision-making abilities',
          category: 'behavioral',
          difficulty: 'advanced',
          duration: 60,
          questionCount: 12,
          isAIGenerated: false,
          isFavorite: true,
          isMyTemplate: true,
          createdBy: 'You',
          createdDate: new Date('2025-10-20'),
          lastUsed: new Date('2025-11-12'),
          usageCount: 18,
          avgScore: 82,
          tags: ['product-strategy', 'prioritization', 'metrics', 'user-research'],
          questions: [
            {
              id: 1,
              question: 'Tell me about a time you had to make a difficult prioritization decision.',
              type: 'behavioral',
              difficulty: 'intermediate',
              estimatedTime: 7,
              category: 'prioritization',
              rubric: {
                excellent: 'Clear STAR format with measurable impact',
                good: 'Good example with some details',
                average: 'Basic example lacking depth',
                poor: 'Vague or incomplete answer',
              },
            },
          ],
          featured: true,
        },
        {
          id: 3,
          name: 'Data Scientist - ML & Statistics',
          description: 'Assess machine learning knowledge and statistical reasoning',
          category: 'technical',
          difficulty: 'advanced',
          duration: 120,
          questionCount: 20,
          isAIGenerated: true,
          isFavorite: false,
          isMyTemplate: false,
          createdBy: 'AI Generated',
          createdDate: new Date('2025-11-01'),
          lastUsed: new Date('2025-11-08'),
          usageCount: 8,
          avgScore: 75,
          tags: ['machine-learning', 'statistics', 'python', 'deep-learning'],
          questions: [
            {
              id: 1,
              question: 'Explain the bias-variance tradeoff in machine learning.',
              type: 'open-ended',
              difficulty: 'intermediate',
              estimatedTime: 5,
              category: 'ml-theory',
              rubric: {
                excellent: 'Deep understanding with practical examples',
                good: 'Solid explanation of concepts',
                average: 'Basic understanding',
                poor: 'Incomplete or incorrect explanation',
              },
            },
          ],
          featured: false,
        },
        {
          id: 4,
          name: 'Leadership & Team Management',
          description: 'Evaluate leadership skills and team management capabilities',
          category: 'leadership',
          difficulty: 'intermediate',
          duration: 45,
          questionCount: 10,
          isAIGenerated: false,
          isFavorite: false,
          isMyTemplate: true,
          createdBy: 'You',
          createdDate: new Date('2025-09-15'),
          lastUsed: new Date('2025-10-28'),
          usageCount: 15,
          avgScore: 80,
          tags: ['leadership', 'management', 'conflict-resolution', 'coaching'],
          questions: [
            {
              id: 1,
              question: 'Describe your approach to handling conflict within a team.',
              type: 'behavioral',
              difficulty: 'intermediate',
              estimatedTime: 6,
              category: 'conflict-resolution',
              rubric: {
                excellent: 'Demonstrates mature conflict resolution with examples',
                good: 'Good approach with some examples',
                average: 'Basic understanding',
                poor: 'Limited experience or poor approach',
              },
            },
          ],
          featured: false,
        },
        {
          id: 5,
          name: 'UX Designer - Portfolio Review',
          description: 'Structured template for reviewing design portfolios and process',
          category: 'technical',
          difficulty: 'intermediate',
          duration: 60,
          questionCount: 12,
          isAIGenerated: false,
          isFavorite: true,
          isMyTemplate: true,
          createdBy: 'You',
          createdDate: new Date('2025-10-05'),
          lastUsed: new Date('2025-11-15'),
          usageCount: 12,
          avgScore: 85,
          tags: ['ux', 'design-thinking', 'user-research', 'prototyping'],
          questions: [
            {
              id: 1,
              question: 'Walk me through your design process for a recent project.',
              type: 'portfolio',
              difficulty: 'intermediate',
              estimatedTime: 10,
              category: 'design-process',
              rubric: {
                excellent: 'Clear process with user research and iteration',
                good: 'Structured approach with good examples',
                average: 'Basic process explanation',
                poor: 'Unclear or unstructured process',
              },
            },
          ],
          featured: false,
        },
        {
          id: 6,
          name: 'Communication Skills Assessment',
          description: 'Evaluate verbal and written communication abilities',
          category: 'communication',
          difficulty: 'beginner',
          duration: 30,
          questionCount: 8,
          isAIGenerated: true,
          isFavorite: false,
          isMyTemplate: false,
          createdBy: 'AI Generated',
          createdDate: new Date('2025-11-05'),
          lastUsed: null,
          usageCount: 3,
          avgScore: 72,
          tags: ['communication', 'presentation', 'writing', 'listening'],
          questions: [
            {
              id: 1,
              question: 'Explain a complex technical concept to a non-technical stakeholder.',
              type: 'scenario',
              difficulty: 'beginner',
              estimatedTime: 5,
              category: 'technical-communication',
              rubric: {
                excellent: 'Clear, simple explanation without jargon',
                good: 'Understandable with minimal jargon',
                average: 'Somewhat clear but uses too much jargon',
                poor: 'Confusing or overly technical',
              },
            },
          ],
          featured: false,
        },
        {
          id: 7,
          name: 'Problem Solving & Critical Thinking',
          description: 'Test analytical and problem-solving capabilities',
          category: 'problem-solving',
          difficulty: 'intermediate',
          duration: 45,
          questionCount: 10,
          isAIGenerated: false,
          isFavorite: false,
          isMyTemplate: false,
          createdBy: 'HR Team',
          createdDate: new Date('2025-08-20'),
          lastUsed: new Date('2025-11-05'),
          usageCount: 22,
          avgScore: 76,
          tags: ['problem-solving', 'critical-thinking', 'logic', 'analysis'],
          questions: [
            {
              id: 1,
              question: 'You have 100 coins and need to split them into two piles. How would you approach this optimization problem?',
              type: 'problem',
              difficulty: 'intermediate',
              estimatedTime: 8,
              category: 'logic',
              rubric: {
                excellent: 'Systematic approach with optimal solution',
                good: 'Logical approach with valid solution',
                average: 'Basic approach but misses optimization',
                poor: 'Unclear or incorrect approach',
              },
            },
          ],
          featured: false,
        },
        {
          id: 8,
          name: 'Culture Fit & Values Alignment',
          description: 'Assess alignment with company values and culture',
          category: 'culture-fit',
          difficulty: 'beginner',
          duration: 30,
          questionCount: 8,
          isAIGenerated: false,
          isFavorite: true,
          isMyTemplate: true,
          createdBy: 'You',
          createdDate: new Date('2025-09-10'),
          lastUsed: new Date('2025-11-14'),
          usageCount: 28,
          avgScore: 88,
          tags: ['culture', 'values', 'work-style', 'motivation'],
          questions: [
            {
              id: 1,
              question: 'What type of work environment brings out your best performance?',
              type: 'open-ended',
              difficulty: 'beginner',
              estimatedTime: 4,
              category: 'work-style',
              rubric: {
                excellent: 'Clear self-awareness and alignment',
                good: 'Good understanding of preferences',
                average: 'Basic awareness',
                poor: 'Unclear or contradictory',
              },
            },
          ],
          featured: false,
        },
      ];

      setTemplates(mockTemplates);
      calculateStats(mockTemplates);
      setLoading(false);
    }, 1000);
  };

  const calculateStats = (templateList) => {
    const stats = {
      total: templateList.length,
      myTemplates: templateList.filter(t => t.isMyTemplate).length,
      favorites: templateList.filter(t => t.isFavorite).length,
      aiGenerated: templateList.filter(t => t.isAIGenerated).length,
      technical: templateList.filter(t => t.category === 'technical').length,
      behavioral: templateList.filter(t => t.category === 'behavioral').length,
      mostUsed: Math.max(...templateList.map(t => t.usageCount), 0),
    };

    setStats(stats);
  };

  const applyFilters = () => {
    let filtered = [...templates];

    // Tab Filter
    switch (tabValue) {
      case 1: // My Templates
        filtered = filtered.filter(t => t.isMyTemplate);
        break;
      case 2: // Favorites
        filtered = filtered.filter(t => t.isFavorite);
        break;
      case 3: // AI Generated
        filtered = filtered.filter(t => t.isAIGenerated);
        break;
      default: // All
        break;
    }

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (template) =>
          template.name.toLowerCase().includes(query) ||
          template.description.toLowerCase().includes(query) ||
          template.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category Filter
    if (filterCategory !== 'all') {
      filtered = filtered.filter((template) => template.category === filterCategory);
    }

    // Difficulty Filter
    if (filterDifficulty !== 'all') {
      filtered = filtered.filter((template) => template.difficulty === filterDifficulty);
    }

    // Sort
    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.usageCount - a.usageCount);
        break;
      case 'recent':
        filtered.sort((a, b) => b.createdDate - a.createdDate);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'score':
        filtered.sort((a, b) => b.avgScore - a.avgScore);
        break;
      default:
        break;
    }

    setFilteredTemplates(filtered);
  };

  const handleSelectTemplate = (id) => {
    setSelectedTemplates((prev) =>
      prev.includes(id) ? prev.filter((tId) => tId !== id) : [...prev, id]
    );
  };

  const handleToggleFavorite = (id) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isFavorite: !t.isFavorite } : t))
    );
  };

  const handleMenuOpen = (event, template) => {
    setAnchorEl(event.currentTarget);
    setSelectedTemplate(template);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={60} />
          <Typography variant="h6" color="text.secondary">
            Loading Interview Templates...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Link href="/interviews" underline="hover" color="inherit">
              Interviews
            </Link>
            <Typography color="text.primary">Interview Templates</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Interview Templates
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Create, manage, and AI-generate interview question templates
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${stats.total} Templates`}
                  icon={<Assignment />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${stats.myTemplates} My Templates`}
                  icon={<Person />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${stats.favorites} Favorites`}
                  icon={<Star />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<Add />}
                  onClick={() => setCreateDialog(true)}
                  sx={{
                    bgcolor: '#fff',
                    color: 'primary.main',
                    borderRadius: '12px',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                  }}
                >
                  Create Template
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  startIcon={<AutoAwesome />}
                  onClick={() => setAiGenerateDialog(true)}
                  sx={{
                    borderColor: '#fff',
                    color: '#fff',
                    borderRadius: '12px',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  AI Generate
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(0)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#00bcd4', mb: 0.5 }}>
                {stats.total}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total Templates
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(1)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#2196f3', mb: 0.5 }}>
                {stats.myTemplates}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                My Templates
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(2)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#ffc107', mb: 0.5 }}>
                {stats.favorites}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Favorites
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(3)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#9c27b0', mb: 0.5 }}>
                {stats.aiGenerated}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                AI Generated
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setFilterCategory('technical')}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#3f51b5', mb: 0.5 }}>
                {stats.technical}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Technical
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setFilterCategory('behavioral')}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#009688', mb: 0.5 }}>
                {stats.behavioral}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Behavioral
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#4caf50', mb: 0.5 }}>
                {stats.mostUsed}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Most Used
              </Typography>
            </StatCard>
          </Grid>
        </Grid>

        {/* Categories */}
        <Paper sx={{ p: 3, borderRadius: '16px', mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Template Categories
          </Typography>
          <Grid container spacing={2}>
            {categories.map((category) => (
              <Grid item xs={12} sm={6} md={12/7} key={category.id}>
                <Paper
                  sx={{
                    p: 2,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: `2px solid ${filterCategory === category.id ? category.color : 'transparent'}`,
                    bgcolor: filterCategory === category.id ? alpha(category.color, 0.05) : 'background.paper',
                    '&:hover': {
                      borderColor: category.color,
                      transform: 'translateY(-2px)',
                    },
                  }}
                  onClick={() => setFilterCategory(filterCategory === category.id ? 'all' : category.id)}
                >
                  <Stack spacing={1} alignItems="center">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        bgcolor: alpha(category.color, 0.1),
                        color: category.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {category.icon}
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }}>
                      {category.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {templates.filter(t => t.category === category.id).length}
                    </Typography>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label={`All (${stats.total})`} icon={<Assignment />} iconPosition="start" />
            <Tab label={`My Templates (${stats.myTemplates})`} icon={<Person />} iconPosition="start" />
            <Tab label={`Favorites (${stats.favorites})`} icon={<Star />} iconPosition="start" />
            <Tab label={`AI Generated (${stats.aiGenerated})`} icon={<SmartToy />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Filters */}
        <Paper sx={{ p: 3, borderRadius: '16px', mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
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
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={filterCategory}
                  label="Category"
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Difficulty</InputLabel>
                <Select
                  value={filterDifficulty}
                  label="Difficulty"
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                >
                  <MenuItem value="all">All Levels</MenuItem>
                  <MenuItem value="beginner">Beginner</MenuItem>
                  <MenuItem value="intermediate">Intermediate</MenuItem>
                  <MenuItem value="advanced">Advanced</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="popular">Most Popular</MenuItem>
                  <MenuItem value="recent">Most Recent</MenuItem>
                  <MenuItem value="name">Name (A-Z)</MenuItem>
                  <MenuItem value="score">Highest Score</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="body2" color="text.secondary">
                  {filteredTemplates.length} templates
                </Typography>
                {selectedTemplates.length > 0 && (
                  <Chip
                    label={`${selectedTemplates.length} selected`}
                    size="small"
                    color="primary"
                    onDelete={() => setSelectedTemplates([])}
                  />
                )}
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Templates Grid */}
        <Grid container spacing={3}>
          {filteredTemplates.map((template) => (
            <Grid item xs={12} md={6} lg={4} key={template.id}>
              <TemplateCard
                selected={selectedTemplates.includes(template.id)}
                featured={template.featured}
              >
                {template.isAIGenerated && (
                  <AIBadge>
                    <SmartToy sx={{ fontSize: 16, color: '#fff' }} />
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      AI
                    </Typography>
                  </AIBadge>
                )}

                <CardContent>
                  <Stack spacing={2}>
                    {/* Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Checkbox
                          checked={selectedTemplates.includes(template.id)}
                          onChange={() => handleSelectTemplate(template.id)}
                        />
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: alpha('#00bcd4', 0.1),
                            color: '#00bcd4',
                          }}
                        >
                          <Assignment />
                        </Avatar>
                      </Stack>

                      <Stack direction="row" spacing={0.5}>
                        <IconButton
                          size="small"
                          onClick={() => handleToggleFavorite(template.id)}
                        >
                          {template.isFavorite ? (
                            <Star sx={{ fontSize: 20, color: '#ffc107' }} />
                          ) : (
                            <StarBorder sx={{ fontSize: 20 }} />
                          )}
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, template)}
                        >
                          <MoreVert sx={{ fontSize: 20 }} />
                        </IconButton>
                      </Stack>
                    </Stack>

                    {/* Template Info */}
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {template.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {template.description}
                      </Typography>
                    </Box>

                    {/* Category & Difficulty */}
                    <Stack direction="row" spacing={1}>
                      <CategoryChip
                        label={categories.find(c => c.id === template.category)?.name || template.category}
                        category={template.category}
                        size="small"
                      />
                      <Chip
                        label={template.difficulty}
                        size="small"
                        variant="outlined"
                        color={
                          template.difficulty === 'advanced' ? 'error' :
                          template.difficulty === 'intermediate' ? 'warning' :
                          'success'
                        }
                      />
                    </Stack>

                    <Divider />

                    {/* Stats */}
                    <Grid container spacing={2}>
                      <Grid item xs={4}>
                        <Stack alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                            {template.questionCount}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Questions
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={4}>
                        <Stack alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>
                            {template.duration}m
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Duration
                          </Typography>
                        </Stack>
                      </Grid>
                      <Grid item xs={4}>
                        <Stack alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 700, color: 'warning.main' }}>
                            {template.avgScore}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Avg Score
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>

                    {/* Usage Stats */}
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" color="text.secondary">
                          Used {template.usageCount} times
                        </Typography>
                        {template.lastUsed && (
                          <Typography variant="caption" color="text.secondary">
                            Last: {formatDate(template.lastUsed)}
                          </Typography>
                        )}
                      </Stack>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" color="text.secondary">
                          By: {template.createdBy}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {formatDate(template.createdDate)}
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Tags */}
                    <Box>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap">
                        {template.tags.slice(0, 4).map(tag => (
                          <Chip key={tag} label={tag} size="small" sx={{ fontSize: '0.65rem', height: 20, mb: 0.5 }} />
                        ))}
                        {template.tags.length > 4 && (
                          <Chip label={`+${template.tags.length - 4}`} size="small" sx={{ fontSize: '0.65rem', height: 20 }} />
                        )}
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="small"
                      startIcon={<Visibility />}
                      onClick={() => {
                        setSelectedTemplate(template);
                        setDetailsDialog(true);
                      }}
                    >
                      View
                    </Button>
                    <Button
                      fullWidth
                      variant="contained"
                      size="small"
                      startIcon={<Assignment />}
                    >
                      Use
                    </Button>
                  </Stack>
                </CardActions>
              </TemplateCard>
            </Grid>
          ))}
        </Grid>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <Paper sx={{ p: 6, borderRadius: '16px', textAlign: 'center' }}>
            <Assignment sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
              No Templates Found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Adjust your filters or create a new template
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setCreateDialog(true)}
              >
                Create Template
              </Button>
              <Button
                variant="outlined"
                startIcon={<AutoAwesome />}
                onClick={() => setAiGenerateDialog(true)}
              >
                AI Generate
              </Button>
            </Stack>
          </Paper>
        )}
      </Container>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{ sx: { borderRadius: '12px', minWidth: 220 } }}
      >
        <MenuItem onClick={() => {
          setDetailsDialog(true);
          handleMenuClose();
        }}>
          <ListItemIcon>
            <Visibility fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => {
          setEditDialog(true);
          handleMenuClose();
        }}>
          <ListItemIcon>
            <Edit fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit Template</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <ContentCopy fontSize="small" />
          </ListItemIcon>
          <ListItemText>Duplicate</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          <ListItemText>Export</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <Share fontSize="small" />
          </ListItemIcon>
          <ListItemText>Share</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem sx={{ color: 'error.main' }} onClick={handleMenuClose}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Details Dialog */}
      <Dialog
        open={detailsDialog}
        onClose={() => setDetailsDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        {selectedTemplate && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {selectedTemplate.name}
                </Typography>
                <IconButton onClick={() => setDetailsDialog(false)}>
                  <Close />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={3}>
                {/* Template Info */}
                <Box>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {selectedTemplate.description}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <CategoryChip
                      label={categories.find(c => c.id === selectedTemplate.category)?.name}
                      category={selectedTemplate.category}
                    />
                    <Chip
                      label={selectedTemplate.difficulty}
                      variant="outlined"
                      color={
                        selectedTemplate.difficulty === 'advanced' ? 'error' :
                        selectedTemplate.difficulty === 'intermediate' ? 'warning' :
                        'success'
                      }
                    />
                    {selectedTemplate.isAIGenerated && (
                      <Chip
                        label="AI Generated"
                        icon={<SmartToy />}
                        sx={{ bgcolor: alpha('#9c27b0', 0.1), color: '#9c27b0' }}
                      />
                    )}
                  </Stack>
                </Box>

                <Divider />

                {/* Stats */}
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        {selectedTemplate.questionCount}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Questions
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                        {selectedTemplate.duration}m
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Duration
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'warning.main' }}>
                        {selectedTemplate.avgScore}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Avg Score
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: 'info.main' }}>
                        {selectedTemplate.usageCount}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Uses
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                <Divider />

                {/* Questions */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Sample Questions ({selectedTemplate.questions.length} shown)
                  </Typography>
                  <Stack spacing={2}>
                    {selectedTemplate.questions.map((question) => (
                      <QuestionItem key={question.id}>
                        <Stack spacing={1}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Typography variant="body2" sx={{ fontWeight: 600, flex: 1 }}>
                              {question.question}
                            </Typography>
                            <Chip
                              label={question.type}
                              size="small"
                              variant="outlined"
                            />
                          </Stack>
                          <Stack direction="row" spacing={1}>
                            <Chip label={question.category} size="small" />
                            <Chip label={`${question.estimatedTime} min`} size="small" />
                            <Chip
                              label={question.difficulty}
                              size="small"
                              color={
                                question.difficulty === 'advanced' ? 'error' :
                                question.difficulty === 'intermediate' ? 'warning' :
                                'success'
                              }
                            />
                          </Stack>
                        </Stack>
                      </QuestionItem>
                    ))}
                  </Stack>
                </Box>

                {/* Tags */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Tags
                  </Typography>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap">
                    {selectedTemplate.tags.map(tag => (
                      <Chip key={tag} label={tag} size="small" sx={{ mb: 0.5 }} />
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setDetailsDialog(false)}>Close</Button>
              <Button variant="outlined" startIcon={<Edit />}>
                Edit
              </Button>
              <Button variant="contained" startIcon={<Assignment />}>
                Use Template
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* AI Generate Dialog */}
      <Dialog
        open={aiGenerateDialog}
        onClose={() => setAiGenerateDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={1} alignItems="center">
            <AutoAwesome color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              AI-Generate Interview Template
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <Alert severity="info" icon={<SmartToy />}>
              <AlertTitle>AI-Powered Template Generation</AlertTitle>
              Our AI will generate customized interview questions based on your requirements
            </Alert>
            <TextField
              fullWidth
              label="Job Role"
              placeholder="e.g., Senior Full Stack Developer"
            />
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select defaultValue="">
                {categories.map(cat => (
                  <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Difficulty Level</InputLabel>
              <Select defaultValue="intermediate">
                <MenuItem value="beginner">Beginner</MenuItem>
                <MenuItem value="intermediate">Intermediate</MenuItem>
                <MenuItem value="advanced">Advanced</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              type="number"
              label="Number of Questions"
              defaultValue={15}
              InputProps={{ inputProps: { min: 5, max: 30 } }}
            />
            <TextField
              fullWidth
              type="number"
              label="Duration (minutes)"
              defaultValue={60}
              InputProps={{ inputProps: { min: 15, max: 180 } }}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Specific Requirements (Optional)"
              placeholder="Add any specific topics or skills to focus on..."
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAiGenerateDialog(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<AutoAwesome />}>
            Generate Template
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create Dialog */}
      <Dialog
        open={createDialog}
        onClose={() => setCreateDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>Create New Template</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField fullWidth label="Template Name" placeholder="e.g., Backend Developer Interview" />
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Description"
              placeholder="Brief description of the template..."
            />
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select defaultValue="">
                {categories.map(cat => (
                  <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Difficulty Level</InputLabel>
              <Select defaultValue="intermediate">
                <MenuItem value="beginner">Beginner</MenuItem>
                <MenuItem value="intermediate">Intermediate</MenuItem>
                <MenuItem value="advanced">Advanced</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              type="number"
              label="Expected Duration (minutes)"
              defaultValue={60}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
          <Button variant="contained" startIcon={<Add />}>
            Create & Add Questions
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default InterviewTemplates;