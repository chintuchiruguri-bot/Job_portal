// ================================================================
// TUTORIALS PAGE - EMPLOYER DASHBOARD
// Comprehensive tutorial and training library
// Features: Videos, Guides, Categories, Progress Tracking, Resources
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Tabs,
  Tab,
  LinearProgress,
  IconButton,
  Badge,
  Dialog,
  DialogContent,
  DialogActions,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  PlayCircle as PlayIcon,
  VideoLibrary as VideoIcon,
  Article as ArticleIcon,
  Download as DownloadIcon,
  CheckCircle as CheckIcon,
  Schedule as TimeIcon,
  TrendingUp as TrendingIcon,
  Star as StarIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  ExpandMore as ExpandIcon,
  Close as CloseIcon,
  NavigateNext as NextIcon,
  NavigateBefore as BackIcon,
  School as SchoolIcon,
  EmojiEvents as TrophyIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  Assessment as AnalyticsIcon,
  Message as MessageIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled Components
const TutorialCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.2s',
  height: '100%',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const CategoryChip = styled(Chip)(({ theme }) => ({
  borderRadius: 8,
  fontWeight: 600,
  cursor: 'pointer',
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

const ProgressCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 12,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: 'white',
}));

const Tutorials = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState(0);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState([1, 3]);

  // Categories
  const categories = [
    { id: 'all', label: 'All Topics', count: 42 },
    { id: 'getting-started', label: 'Getting Started', count: 8 },
    { id: 'job-posting', label: 'Job Posting', count: 12 },
    { id: 'candidates', label: 'Candidates', count: 10 },
    { id: 'analytics', label: 'Analytics', count: 6 },
    { id: 'advanced', label: 'Advanced', count: 6 },
  ];

  // Video Tutorials
  const videoTutorials = [
    {
      id: 1,
      title: 'Getting Started: Your First Job Post',
      description: 'Learn how to create and publish your first job posting in under 5 minutes',
      duration: '4:32',
      views: 2543,
      category: 'getting-started',
      difficulty: 'Beginner',
      thumbnail: 'https://via.placeholder.com/400x225/667eea/ffffff?text=Tutorial+1',
      completed: false,
    },
    {
      id: 2,
      title: 'Advanced Candidate Filtering',
      description: 'Master the candidate search and filtering system to find perfect matches',
      duration: '8:15',
      views: 1876,
      category: 'candidates',
      difficulty: 'Intermediate',
      thumbnail: 'https://via.placeholder.com/400x225/10b981/ffffff?text=Tutorial+2',
      completed: false,
    },
    {
      id: 3,
      title: 'Understanding Analytics Dashboard',
      description: 'Deep dive into hiring metrics, reports, and data-driven decisions',
      duration: '12:20',
      views: 1654,
      category: 'analytics',
      difficulty: 'Advanced',
      thumbnail: 'https://via.placeholder.com/400x225/f59e0b/ffffff?text=Tutorial+3',
      completed: true,
    },
    {
      id: 4,
      title: 'Optimizing Job Post Visibility',
      description: 'Best practices for writing job posts that attract top talent',
      duration: '6:45',
      views: 1432,
      category: 'job-posting',
      difficulty: 'Intermediate',
      thumbnail: 'https://via.placeholder.com/400x225/8b5cf6/ffffff?text=Tutorial+4',
      completed: false,
    },
    {
      id: 5,
      title: 'Interview Scheduling Made Easy',
      description: 'Set up automated interview scheduling and calendar integration',
      duration: '5:30',
      views: 1287,
      category: 'candidates',
      difficulty: 'Beginner',
      thumbnail: 'https://via.placeholder.com/400x225/ec4899/ffffff?text=Tutorial+5',
      completed: false,
    },
    {
      id: 6,
      title: 'Building Your Talent Pool',
      description: 'Create and manage a database of potential candidates',
      duration: '7:10',
      views: 1123,
      category: 'candidates',
      difficulty: 'Intermediate',
      thumbnail: 'https://via.placeholder.com/400x225/3b82f6/ffffff?text=Tutorial+6',
      completed: false,
    },
  ];

  // Written Guides
  const writtenGuides = [
    {
      id: 1,
      title: 'Complete Guide to ATS Best Practices',
      description: '15-minute read on optimizing your applicant tracking system',
      readTime: '15 min',
      steps: 8,
      category: 'advanced',
    },
    {
      id: 2,
      title: 'Setting Up Your Company Profile',
      description: 'Step-by-step guide to creating an attractive employer brand',
      readTime: '8 min',
      steps: 5,
      category: 'getting-started',
    },
    {
      id: 3,
      title: 'Messaging Templates for Recruiters',
      description: 'Pre-written templates for candidate communication',
      readTime: '10 min',
      steps: 10,
      category: 'candidates',
    },
  ];

  // Learning Paths
  const learningPaths = [
    {
      id: 1,
      title: 'Beginner to Pro Recruiter',
      description: 'Complete learning path from basics to advanced recruiting',
      lessons: 12,
      duration: '2 hours',
      progress: 33,
    },
    {
      id: 2,
      title: 'Data-Driven Hiring Master',
      description: 'Master analytics and make informed hiring decisions',
      lessons: 8,
      duration: '1.5 hours',
      progress: 75,
    },
    {
      id: 3,
      title: 'Candidate Experience Excellence',
      description: 'Create an outstanding experience for applicants',
      lessons: 10,
      duration: '1 hour',
      progress: 0,
    },
  ];

  // Downloadable Resources
  const resources = [
    {
      id: 1,
      title: 'Job Description Templates Pack',
      description: '20+ professional templates for various roles',
      type: 'PDF',
      size: '2.4 MB',
    },
    {
      id: 2,
      title: 'Interview Question Bank',
      description: '100+ behavioral and technical questions',
      type: 'DOCX',
      size: '1.8 MB',
    },
    {
      id: 3,
      title: 'Hiring Metrics Spreadsheet',
      description: 'Track and analyze your hiring KPIs',
      type: 'XLSX',
      size: '856 KB',
    },
  ];

  const handleBookmark = (id) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((bid) => bid !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  const handlePlayVideo = (tutorial) => {
    setSelectedTutorial(tutorial);
    setVideoDialogOpen(true);
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      Beginner: 'success',
      Intermediate: 'warning',
      Advanced: 'error',
    };
    return colors[difficulty] || 'default';
  };

  const filteredTutorials = videoTutorials.filter((tutorial) => {
    const matchesCategory = selectedCategory === 'all' || tutorial.category === selectedCategory;
    const matchesSearch = tutorial.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tutorial.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1} sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight={900}>
            Tutorials & Training
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Learn everything you need to become a hiring expert
          </Typography>
        </Stack>

        {/* Progress Card */}
        <ProgressCard sx={{ mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar sx={{ width: 48, height: 48, bgcolor: 'white', color: 'primary.main' }}>
                    <TrophyIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      Your Learning Progress
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Keep going! You're doing great
                    </Typography>
                  </Box>
                </Stack>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2">Completed</Typography>
                    <Typography variant="body2" fontWeight={700}>
                      12 / 42 tutorials
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={28}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.3)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: 'white',
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckIcon />
                  <Typography variant="body2">3 tutorials this week</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <StarIcon />
                  <Typography variant="body2">Level 2 Recruiter</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <TimeIcon />
                  <Typography variant="body2">45 min watched</Typography>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </ProgressCard>

        {/* Search and Categories */}
        <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              placeholder="Search tutorials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {categories.map((category) => (
                <CategoryChip
                  key={category.id}
                  label={`${category.label} (${category.count})`}
                  color={selectedCategory === category.id ? 'primary' : 'default'}
                  variant={selectedCategory === category.id ? 'filled' : 'outlined'}
                  onClick={() => setSelectedCategory(category.id)}
                />
              ))}
            </Stack>
          </Stack>
        </Paper>

        {/* Tabs */}
        <Paper sx={{ mb: 4, borderRadius: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{ '& .MuiTab-root': { py: 2, fontWeight: 600 } }}
          >
            <Tab icon={<VideoIcon />} label="Video Tutorials" iconPosition="start" />
            <Tab icon={<ArticleIcon />} label="Written Guides" iconPosition="start" />
            <Tab icon={<SchoolIcon />} label="Learning Paths" iconPosition="start" />
            <Tab icon={<DownloadIcon />} label="Resources" iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Tab 1: Video Tutorials */}
        {activeTab === 0 && (
          <Grid container spacing={3}>
            {filteredTutorials.map((tutorial) => (
              <Grid item xs={12} sm={6} md={4} key={tutorial.id}>
                <TutorialCard>
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={tutorial.thumbnail}
                      alt={tutorial.title}
                      onError={(e) => {
                        // Fallback to a safe inline SVG data URL if external placeholder fails
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                          <svg xmlns="http://www.w3.org/2000/svg" width="400" height="225">
                            <rect width="100%" height="100%" fill="#e5e7eb" />
                            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="Arial, Helvetica, sans-serif" font-size="20">Tutorial</text>
                          </svg>
                        `);
                      }}
                    />
                    <IconButton
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        bgcolor: 'rgba(255,255,255,0.9)',
                        '&:hover': { bgcolor: 'white' },
                      }}
                      onClick={() => handlePlayVideo(tutorial)}
                    >
                      <PlayIcon sx={{ fontSize: 48, color: 'primary.main' }} />
                    </IconButton>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ position: 'absolute', top: 8, right: 8 }}
                    >
                      <Chip
                        label={tutorial.duration}
                        size="small"
                        sx={{ bgcolor: 'rgba(0,0,0,0.7)', color: 'white' }}
                      />
                      <IconButton
                        size="small"
                        sx={{ bgcolor: 'rgba(255,255,255,0.9)' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookmark(tutorial.id);
                        }}
                      >
                        {bookmarkedIds.includes(tutorial.id) ? (
                          <BookmarkIcon fontSize="small" color="warning" />
                        ) : (
                          <BookmarkBorderIcon fontSize="small" />
                        )}
                      </IconButton>
                    </Stack>
                    {tutorial.completed && (
                      <Chip
                        icon={<CheckIcon />}
                        label="Completed"
                        size="small"
                        color="success"
                        sx={{ position: 'absolute', bottom: 8, left: 8 }}
                      />
                    )}
                  </Box>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {tutorial.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {tutorial.description}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Chip
                        label={tutorial.difficulty}
                        size="small"
                        color={getDifficultyColor(tutorial.difficulty)}
                      />
                      <Chip
                        label={`${tutorial.views.toLocaleString()} views`}
                        size="small"
                        variant="outlined"
                      />
                    </Stack>
                  </CardContent>
                  <CardActions>
                    <Button
                      fullWidth
                      startIcon={<PlayIcon />}
                      onClick={() => handlePlayVideo(tutorial)}
                    >
                      Watch Now
                    </Button>
                  </CardActions>
                </TutorialCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Tab 2: Written Guides */}
        {activeTab === 1 && (
          <Stack spacing={2}>
            {writtenGuides.map((guide) => (
              <Paper key={guide.id} sx={{ p: 3, borderRadius: 3 }}>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main' }}>
                    <ArticleIcon sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {guide.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {guide.description}
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <Chip icon={<TimeIcon />} label={guide.readTime} size="small" />
                      <Chip label={`${guide.steps} steps`} size="small" variant="outlined" />
                    </Stack>
                  </Box>
                  <Button variant="contained" startIcon={<ArticleIcon />}>
                    Read Guide
                  </Button>
                </Stack>
              </Paper>
            ))}
          </Stack>
        )}

        {/* Tab 3: Learning Paths */}
        {activeTab === 2 && (
          <Grid container spacing={3}>
            {learningPaths.map((path) => (
              <Grid item xs={12} md={4} key={path.id}>
                <TutorialCard>
                  <CardContent>
                    <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', mb: 2 }}>
                      <SchoolIcon sx={{ fontSize: 28 }} />
                    </Avatar>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {path.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {path.description}
                    </Typography>
                    <Stack spacing={2}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Progress
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          {path.progress}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={path.progress}
                        sx={{ height: 6, borderRadius: 3 }}
                      />
                      <Stack direction="row" spacing={2}>
                        <Chip label={`${path.lessons} lessons`} size="small" />
                        <Chip label={path.duration} size="small" variant="outlined" />
                      </Stack>
                    </Stack>
                  </CardContent>
                  <CardActions>
                    <Button fullWidth variant="contained">
                      {path.progress === 0 ? 'Start Learning' : 'Continue'}
                    </Button>
                  </CardActions>
                </TutorialCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Tab 4: Resources */}
        {activeTab === 3 && (
          <Grid container spacing={3}>
            {resources.map((resource) => (
              <Grid item xs={12} sm={6} md={4} key={resource.id}>
                <TutorialCard>
                  <CardContent>
                    <Avatar
                      sx={{
                        width: 64,
                        height: 64,
                        bgcolor: alpha('#667eea', 0.1),
                        color: 'primary.main',
                        mb: 2,
                      }}
                    >
                      <DownloadIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {resource.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {resource.description}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Chip label={resource.type} size="small" color="primary" />
                      <Chip label={resource.size} size="small" variant="outlined" />
                    </Stack>
                  </CardContent>
                  <CardActions>
                    <Button fullWidth startIcon={<DownloadIcon />}>
                      Download
                    </Button>
                  </CardActions>
                </TutorialCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Video Player Dialog */}
        <Dialog
          open={videoDialogOpen}
          onClose={() => setVideoDialogOpen(false)}
          maxWidth="lg"
          fullWidth
        >
          {selectedTutorial && (
            <>
              <DialogContent sx={{ p: 0 }}>
                <Box sx={{ bgcolor: 'black', height: 500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Typography variant="h6" color="white">
                    Video Player: {selectedTutorial.title}
                  </Typography>
                </Box>
                <Box sx={{ p: 3 }}>
                  <Typography variant="h5" fontWeight={900} gutterBottom>
                    {selectedTutorial.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {selectedTutorial.description}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Chip label={selectedTutorial.difficulty} color={getDifficultyColor(selectedTutorial.difficulty)} />
                    <Chip label={selectedTutorial.duration} variant="outlined" />
                    <Chip label={`${selectedTutorial.views.toLocaleString()} views`} variant="outlined" />
                  </Stack>
                </Box>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setVideoDialogOpen(false)}>Close</Button>
                <Button variant="contained" startIcon={<CheckIcon />}>
                  Mark as Completed
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default Tutorials;