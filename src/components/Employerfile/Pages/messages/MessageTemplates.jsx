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
  InputAdornment,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Menu,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  Badge,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Add,
  Edit,
  Delete,
  ContentCopy,
  Visibility,
  Star,
  StarBorder,
  Search,
  FilterList,
  Sort,
  MoreVert,
  Close,
  Save,
  Send,
  Template,
  Description,
  Subject,
  Category,
  Label,
  CheckCircle,
  Info,
  Warning,
  TrendingUp,
  Schedule,
  Refresh,
  Download,
  Share,
  Code,
  FormatQuote,
  InsertEmoticon,
  AttachFile,
  Email,
  Business,
  Person,
  Group,
  Work,
  School,
  Event,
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

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const TemplateCard = styled(Card)(({ theme, featured }) => ({
  borderRadius: '12px',
  border: featured ? `2px solid ${theme.palette.primary.main}` : '1px solid',
  borderColor: featured ? theme.palette.primary.main : theme.palette.divider,
  backgroundColor: featured ? alpha(theme.palette.primary.main, 0.02) : 'transparent',
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.6s ease-out`,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
    borderColor: theme.palette.primary.main,
  },
}));

const CategoryChip = styled(Chip)(({ category, theme }) => {
  const categoryColors = {
    interview: { bg: '#2196f3', color: '#fff' },
    application: { bg: '#4caf50', color: '#fff' },
    offer: { bg: '#ff9800', color: '#fff' },
    rejection: { bg: '#f44336', color: '#fff' },
    'follow-up': { bg: '#9c27b0', color: '#fff' },
    general: { bg: '#607d8b', color: '#fff' },
  };

  const color = categoryColors[category] || categoryColors.general;

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
  };
});

const MessageTemplates = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0); // 0: All, 1: Interview, 2: Application, 3: Offer
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [createDialog, setCreateDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  // New Template Form
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    category: '',
    subject: '',
    body: '',
  });

  // Templates Data
  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: 'Interview Invitation',
      category: 'interview',
      subject: 'Interview Invitation - {{Position}}',
      body: 'Dear {{Name}},\n\nWe are pleased to invite you for an interview for the position of {{Position}} at {{Company}}.\n\nInterview Details:\nDate: {{Date}}\nTime: {{Time}}\nLocation: {{Location}}\nInterviewer: {{Interviewer}}\n\nPlease confirm your attendance by replying to this email.\n\nWe look forward to meeting you!\n\nBest regards,\n{{CompanyName}} Hiring Team',
      timesUsed: 145,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 2),
      starred: true,
      createdAt: new Date('2024-01-15'),
      variables: ['Name', 'Position', 'Company', 'Date', 'Time', 'Location', 'Interviewer', 'CompanyName'],
    },
    {
      id: 2,
      name: 'Application Received Confirmation',
      category: 'application',
      subject: 'Application Received - {{Position}} at {{Company}}',
      body: 'Dear {{Name}},\n\nThank you for applying to the {{Position}} position at {{Company}}.\n\nWe have received your application and our hiring team will review it carefully. If your qualifications match our requirements, we will contact you within {{TimeFrame}} to discuss the next steps.\n\nIn the meantime, feel free to explore our company culture and values at {{WebsiteURL}}.\n\nThank you for your interest in joining our team!\n\nBest regards,\n{{CompanyName}} Recruitment Team',
      timesUsed: 342,
      lastUsed: new Date(Date.now() - 1000 * 60 * 30),
      starred: true,
      createdAt: new Date('2024-01-10'),
      variables: ['Name', 'Position', 'Company', 'TimeFrame', 'WebsiteURL', 'CompanyName'],
    },
    {
      id: 3,
      name: 'Job Offer Letter',
      category: 'offer',
      subject: 'Job Offer - {{Position}} at {{Company}}',
      body: 'Dear {{Name}},\n\nWe are delighted to extend an offer of employment for the position of {{Position}} at {{Company}}.\n\nOffer Details:\n• Position: {{Position}}\n• Department: {{Department}}\n• Salary: {{Salary}}\n• Start Date: {{StartDate}}\n• Benefits: {{Benefits}}\n\nPlease find the detailed offer letter attached. We kindly ask you to review and sign it by {{ResponseDeadline}}.\n\nWe are excited about the possibility of you joining our team!\n\nCongratulations,\n{{HiringManager}}\n{{Title}}',
      timesUsed: 58,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      starred: false,
      createdAt: new Date('2024-02-01'),
      variables: ['Name', 'Position', 'Company', 'Department', 'Salary', 'StartDate', 'Benefits', 'ResponseDeadline', 'HiringManager', 'Title'],
    },
    {
      id: 4,
      name: 'Follow-up After Interview',
      category: 'follow-up',
      subject: 'Thank You - {{Position}} Interview',
      body: 'Dear {{Name}},\n\nThank you for taking the time to interview for the {{Position}} position at {{Company}} on {{InterviewDate}}.\n\nWe enjoyed learning more about your experience and skills. Our team is currently reviewing all candidates and we expect to make a decision by {{DecisionDate}}.\n\nIf you have any questions in the meantime, please don\'t hesitate to reach out.\n\nBest regards,\n{{Interviewer}}\n{{Company}}',
      timesUsed: 89,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 12),
      starred: false,
      createdAt: new Date('2024-01-20'),
      variables: ['Name', 'Position', 'Company', 'InterviewDate', 'DecisionDate', 'Interviewer'],
    },
    {
      id: 5,
      name: 'Application Status Update',
      category: 'follow-up',
      subject: 'Update on Your Application - {{Position}}',
      body: 'Dear {{Name}},\n\nI wanted to provide you with an update on your application for the {{Position}} position at {{Company}}.\n\n{{StatusUpdate}}\n\nWe appreciate your patience during our review process. If you have any questions, please feel free to contact me directly.\n\nBest regards,\n{{RecruiterName}}\n{{RecruiterTitle}}\n{{Company}}',
      timesUsed: 156,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 6),
      starred: true,
      createdAt: new Date('2024-01-25'),
      variables: ['Name', 'Position', 'Company', 'StatusUpdate', 'RecruiterName', 'RecruiterTitle'],
    },
    {
      id: 6,
      name: 'Regret Letter',
      category: 'rejection',
      subject: 'Update on Your Application - {{Position}}',
      body: 'Dear {{Name}},\n\nThank you for your interest in the {{Position}} position at {{Company}} and for taking the time to interview with our team.\n\nAfter careful consideration, we have decided to move forward with other candidates whose experience more closely aligns with our current needs.\n\nWe were impressed by your qualifications and encourage you to apply for future opportunities that match your skills and experience.\n\nWe wish you the best in your job search.\n\nSincerely,\n{{Company}} Hiring Team',
      timesUsed: 73,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      starred: false,
      createdAt: new Date('2024-02-05'),
      variables: ['Name', 'Position', 'Company'],
    },
    {
      id: 7,
      name: 'Second Round Interview Invitation',
      category: 'interview',
      subject: 'Second Round Interview - {{Position}}',
      body: 'Dear {{Name}},\n\nCongratulations! We would like to invite you to a second round interview for the {{Position}} position.\n\nThis interview will be with {{InterviewerTeam}} and will focus on {{InterviewFocus}}.\n\nInterview Details:\nDate: {{Date}}\nTime: {{Time}}\nDuration: {{Duration}}\nFormat: {{Format}}\n\nPlease prepare {{Preparation}} before the interview.\n\nLooking forward to speaking with you again!\n\nBest regards,\n{{RecruiterName}}',
      timesUsed: 67,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 18),
      starred: false,
      createdAt: new Date('2024-01-28'),
      variables: ['Name', 'Position', 'InterviewerTeam', 'InterviewFocus', 'Date', 'Time', 'Duration', 'Format', 'Preparation', 'RecruiterName'],
    },
    {
      id: 8,
      name: 'Technical Assessment Invitation',
      category: 'interview',
      subject: 'Technical Assessment - {{Position}}',
      body: 'Dear {{Name}},\n\nAs the next step in our hiring process for the {{Position}} role, we would like to invite you to complete a technical assessment.\n\nAssessment Details:\n• Platform: {{Platform}}\n• Duration: {{Duration}}\n• Deadline: {{Deadline}}\n• Focus Areas: {{FocusAreas}}\n\nAccess Link: {{AssessmentLink}}\n\nPlease complete the assessment by {{Deadline}}. If you need any accommodations or have questions, please let us know.\n\nGood luck!\n\n{{RecruiterName}}\n{{Company}}',
      timesUsed: 92,
      lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 8),
      starred: true,
      createdAt: new Date('2024-02-10'),
      variables: ['Name', 'Position', 'Platform', 'Duration', 'Deadline', 'FocusAreas', 'AssessmentLink', 'RecruiterName', 'Company'],
    },
  ]);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleCreateTemplate = () => {
    const template = {
      id: templates.length + 1,
      ...newTemplate,
      timesUsed: 0,
      lastUsed: null,
      starred: false,
      createdAt: new Date(),
      variables: extractVariables(newTemplate.subject + ' ' + newTemplate.body),
    };
    setTemplates([...templates, template]);
    setCreateDialog(false);
    setNewTemplate({ name: '', category: '', subject: '', body: '' });
  };

  const extractVariables = (text) => {
    const regex = /\{\{(\w+)\}\}/g;
    const matches = text.match(regex);
    if (!matches) return [];
    return [...new Set(matches.map(m => m.replace(/\{\{|\}\}/g, '')))];
  };

  const handleStarTemplate = (id) => {
    setTemplates(templates.map(t => t.id === id ? { ...t, starred: !t.starred } : t));
  };

  const handleDeleteTemplate = (id) => {
    setTemplates(templates.filter(t => t.id !== id));
    setDeleteDialog(false);
    setSelectedTemplate(null);
  };

  const handleDuplicateTemplate = (template) => {
    const duplicated = {
      ...template,
      id: templates.length + 1,
      name: `${template.name} (Copy)`,
      timesUsed: 0,
      lastUsed: null,
      createdAt: new Date(),
    };
    setTemplates([...templates, duplicated]);
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 0 || 
                      (activeTab === 1 && template.category === 'interview') ||
                      (activeTab === 2 && template.category === 'application') ||
                      (activeTab === 3 && template.category === 'offer') ||
                      (activeTab === 4 && template.category === 'follow-up');
    return matchesSearch && matchesTab;
  });

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return b.createdAt - a.createdAt;
      case 'popular':
        return b.timesUsed - a.timesUsed;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const categories = [
    { id: 'all', label: 'All Templates', count: templates.length },
    { id: 'interview', label: 'Interview', count: templates.filter(t => t.category === 'interview').length },
    { id: 'application', label: 'Application', count: templates.filter(t => t.category === 'application').length },
    { id: 'offer', label: 'Offer', count: templates.filter(t => t.category === 'offer').length },
    { id: 'follow-up', label: 'Follow-up', count: templates.filter(t => t.category === 'follow-up').length },
  ];

  const totalUsage = templates.reduce((sum, t) => sum + t.timesUsed, 0);
  const starredCount = templates.filter(t => t.starred).length;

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
            Loading Templates...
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
            <Link href="/messages" underline="hover" color="inherit">
              Messages
            </Link>
            <Typography color="text.primary">Templates</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                Message Templates
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>
                Manage and organize your message templates
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${templates.length} Templates`}
                  icon={<Template />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${totalUsage} Total Uses`}
                  icon={<TrendingUp />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${starredCount} Favorites`}
                  icon={<Star />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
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
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Filters and Search */}
        <Paper sx={{ borderRadius: '16px', mb: 3, p: 2 }}>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} alignItems="center">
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
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="recent">Most Recent</MenuItem>
                  <MenuItem value="popular">Most Used</MenuItem>
                  <MenuItem value="name">Name (A-Z)</MenuItem>
                </Select>
              </FormControl>
            </Stack>

            <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable">
              {categories.map((category, index) => (
                <Tab
                  key={category.id}
                  label={
                    <Badge badgeContent={category.count} color="primary">
                      {category.label}
                    </Badge>
                  }
                />
              ))}
            </Tabs>
          </Stack>
        </Paper>

        {/* Templates Grid */}
        {sortedTemplates.length > 0 ? (
          <Grid container spacing={3}>
            {sortedTemplates.map((template) => (
              <Grid item xs={12} md={6} lg={4} key={template.id}>
                <TemplateCard featured={template.starred}>
                  <CardContent>
                    <Stack spacing={2}>
                      {/* Header */}
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {template.name}
                          </Typography>
                          <CategoryChip
                            label={template.category}
                            category={template.category}
                            size="small"
                          />
                        </Box>
                        <Stack direction="row" spacing={0.5}>
                          <IconButton
                            size="small"
                            onClick={() => handleStarTemplate(template.id)}
                          >
                            {template.starred ? (
                              <Star sx={{ fontSize: 20, color: '#ffc107' }} />
                            ) : (
                              <StarBorder sx={{ fontSize: 20 }} />
                            )}
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              setAnchorEl(e.currentTarget);
                              setSelectedTemplate(template);
                            }}
                          >
                            <MoreVert sx={{ fontSize: 20 }} />
                          </IconButton>
                        </Stack>
                      </Stack>

                      {/* Subject Preview */}
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Subject:
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            mt: 0.5,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {template.subject}
                        </Typography>
                      </Box>

                      {/* Body Preview */}
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                          Message:
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            mt: 0.5,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                          }}
                        >
                          {template.body}
                        </Typography>
                      </Box>

                      <Divider />

                      {/* Variables */}
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                          Variables: {template.variables.length}
                        </Typography>
                        <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
                          {template.variables.slice(0, 4).map((variable) => (
                            <Chip
                              key={variable}
                              label={`{{${variable}}}`}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.7rem' }}
                            />
                          ))}
                          {template.variables.length > 4 && (
                            <Chip
                              label={`+${template.variables.length - 4}`}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.7rem' }}
                            />
                          )}
                        </Stack>
                      </Box>

                      {/* Stats */}
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={2}>
                          <Tooltip title="Times Used">
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Send sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="caption" color="text.secondary">
                                {template.timesUsed}
                              </Typography>
                            </Stack>
                          </Tooltip>
                          {template.lastUsed && (
                            <Tooltip title="Last Used">
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
                                <Typography variant="caption" color="text.secondary">
                                  {Math.floor((Date.now() - template.lastUsed) / (1000 * 60 * 60))}h ago
                                </Typography>
                              </Stack>
                            </Tooltip>
                          )}
                        </Stack>
                      </Stack>
                    </Stack>
                  </CardContent>

                  <CardActions>
                    <Button
                      size="small"
                      startIcon={<Visibility />}
                      onClick={() => {
                        setSelectedTemplate(template);
                        setPreviewDialog(true);
                      }}
                    >
                      Preview
                    </Button>
                    <Button
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => {
                        setSelectedTemplate(template);
                        setEditDialog(true);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      startIcon={<Send />}
                      component={Link}
                      href="/messages/compose"
                    >
                      Use
                    </Button>
                  </CardActions>
                </TemplateCard>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Paper sx={{ p: 8, textAlign: 'center', borderRadius: '16px' }}>
            <Template sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              No templates found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {searchQuery ? 'Try adjusting your search' : 'Create your first template to get started'}
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setCreateDialog(true)}
            >
              Create Template
            </Button>
          </Paper>
        )}

        {/* More Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              setEditDialog(true);
            }}
          >
            <ListItemIcon>
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleDuplicateTemplate(selectedTemplate);
              setAnchorEl(null);
            }}
          >
            <ListItemIcon>
              <ContentCopy fontSize="small" />
            </ListItemIcon>
            <ListItemText>Duplicate</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              setPreviewDialog(true);
            }}
          >
            <ListItemIcon>
              <Visibility fontSize="small" />
            </ListItemIcon>
            <ListItemText>Preview</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              setDeleteDialog(true);
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <Delete fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </Menu>

        {/* Create Template Dialog */}
        <Dialog
          open={createDialog}
          onClose={() => setCreateDialog(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Create New Template
              </Typography>
              <IconButton onClick={() => setCreateDialog(false)}>
                <Close />
              </IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                label="Template Name"
                placeholder="e.g., Interview Invitation"
                value={newTemplate.name}
                onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
              />
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={newTemplate.category}
                  label="Category"
                  onChange={(e) => setNewTemplate({ ...newTemplate, category: e.target.value })}
                >
                  <MenuItem value="interview">Interview</MenuItem>
                  <MenuItem value="application">Application</MenuItem>
                  <MenuItem value="offer">Offer</MenuItem>
                  <MenuItem value="follow-up">Follow-up</MenuItem>
                  <MenuItem value="rejection">Rejection</MenuItem>
                  <MenuItem value="general">General</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Subject"
                placeholder="Use {{Variable}} for dynamic content"
                value={newTemplate.subject}
                onChange={(e) => setNewTemplate({ ...newTemplate, subject: e.target.value })}
              />
              <TextField
                fullWidth
                multiline
                rows={10}
                label="Message Body"
                placeholder="Type your message template here... Use {{Variable}} for dynamic content"
                value={newTemplate.body}
                onChange={(e) => setNewTemplate({ ...newTemplate, body: e.target.value })}
              />
              <Alert severity="info" icon={<Info />}>
                <AlertTitle>Template Variables</AlertTitle>
                Use double curly braces for variables, e.g., {`{{Name}}, {{Position}}, {{Company}}`}
              </Alert>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setCreateDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              startIcon={<Save />}
              onClick={handleCreateTemplate}
              disabled={!newTemplate.name || !newTemplate.category || !newTemplate.subject || !newTemplate.body}
            >
              Create Template
            </Button>
          </DialogActions>
        </Dialog>

        {/* Preview Dialog */}
        <Dialog
          open={previewDialog}
          onClose={() => setPreviewDialog(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          {selectedTemplate && (
            <>
              <DialogTitle>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {selectedTemplate.name}
                  </Typography>
                  <IconButton onClick={() => setPreviewDialog(false)}>
                    <Close />
                  </IconButton>
                </Stack>
              </DialogTitle>
              <DialogContent>
                <Stack spacing={3}>
                  <Box>
                    <CategoryChip
                      label={selectedTemplate.category}
                      category={selectedTemplate.category}
                      size="small"
                    />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Subject:
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 1 }}>
                      {selectedTemplate.subject}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Message Body:
                    </Typography>
                    <Paper sx={{ p: 2, mt: 1, bgcolor: alpha('#667eea', 0.02), borderRadius: '8px' }}>
                      <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                        {selectedTemplate.body}
                      </Typography>
                    </Paper>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
                      Available Variables ({selectedTemplate.variables.length}):
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                      {selectedTemplate.variables.map((variable) => (
                        <Chip
                          key={variable}
                          label={`{{${variable}}}`}
                          size="small"
                          color="primary"
                        />
                      ))}
                    </Stack>
                  </Box>
                  <Divider />
                  <Stack direction="row" justifyContent="space-between">
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Times Used
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {selectedTemplate.timesUsed}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Created
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {selectedTemplate.createdAt.toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 2 }}>
                <Button onClick={() => setPreviewDialog(false)}>Close</Button>
                <Button
                  variant="contained"
                  startIcon={<Send />}
                  component={Link}
                  href="/messages/compose"
                >
                  Use Template
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteDialog}
          onClose={() => setDeleteDialog(false)}
          maxWidth="xs"
          PaperProps={{ sx: { borderRadius: '16px' } }}
        >
          <DialogContent sx={{ textAlign: 'center', py: 4 }}>
            <Warning sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Delete Template?
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This action cannot be undone. The template will be permanently deleted.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
            <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              color="error"
              startIcon={<Delete />}
              onClick={() => handleDeleteTemplate(selectedTemplate.id)}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </PageContainer>
  );
};

export default MessageTemplates;