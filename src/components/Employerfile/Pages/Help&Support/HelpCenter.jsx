// ================================================================
// HELP CENTER PAGE - EMPLOYER DASHBOARD
// Comprehensive help documentation and knowledge base
// Features: Search, Categories, FAQs, Guides, Popular Articles
// ================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  TextField,
  InputAdornment,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Avatar,
  Divider,
  Tabs,
  Tab,
  Alert,
  Breadcrumbs,
  Link,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  ExpandMore as ExpandIcon,
  Help as HelpIcon,
  Article as ArticleIcon,
  VideoLibrary as VideoIcon,
  RocketLaunch as StartIcon,
  TrendingUp as TrendingIcon,
  NavigateNext as NextIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  Payment as PaymentIcon,
  Settings as SettingsIcon,
  Security as SecurityIcon,
  Message as MessageIcon,
  Assessment as AnalyticsIcon,
  QuestionAnswer as QAIcon,
  BookmarkBorder as BookmarkIcon,
  ThumbUp as LikeIcon,
  AccessTime as TimeIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

// Styled Components
const SearchBox = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  borderRadius: 16,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: 'white',
  marginBottom: theme.spacing(4),
}));

const CategoryCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  cursor: 'pointer',
  transition: 'all 0.2s',
  height: '100%',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
    borderColor: theme.palette.primary.main,
  },
}));

const ArticleCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 12,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  cursor: 'pointer',
  transition: 'all 0.2s',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, 0.02),
  },
}));

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Categories Data
  const categories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <StartIcon />,
      color: '#667eea',
      description: 'Learn the basics of using the platform',
      articleCount: 12,
    },
    {
      id: 'job-posting',
      title: 'Job Posting',
      icon: <WorkIcon />,
      color: '#10b981',
      description: 'Create and manage job postings',
      articleCount: 18,
    },
    {
      id: 'candidates',
      title: 'Managing Candidates',
      icon: <PeopleIcon />,
      color: '#3b82f6',
      description: 'Review and communicate with applicants',
      articleCount: 15,
    },
    {
      id: 'billing',
      title: 'Billing & Plans',
      icon: <PaymentIcon />,
      color: '#f59e0b',
      description: 'Subscription and payment information',
      articleCount: 10,
    },
    {
      id: 'analytics',
      title: 'Analytics & Reports',
      icon: <AnalyticsIcon />,
      color: '#8b5cf6',
      description: 'Understanding your hiring metrics',
      articleCount: 8,
    },
    {
      id: 'account',
      title: 'Account Settings',
      icon: <SettingsIcon />,
      color: '#ec4899',
      description: 'Manage your profile and preferences',
      articleCount: 14,
    },
  ];

  // Popular Articles
  const popularArticles = [
    {
      id: 1,
      title: 'How to create your first job posting',
      category: 'Job Posting',
      views: 2543,
      helpful: 189,
      readTime: '5 min',
    },
    {
      id: 2,
      title: 'Understanding the candidate review process',
      category: 'Managing Candidates',
      views: 1876,
      helpful: 142,
      readTime: '7 min',
    },
    {
      id: 3,
      title: 'How to upgrade your subscription plan',
      category: 'Billing & Plans',
      views: 1654,
      helpful: 134,
      readTime: '4 min',
    },
    {
      id: 4,
      title: 'Setting up interview scheduling',
      category: 'Managing Candidates',
      views: 1432,
      helpful: 98,
      readTime: '6 min',
    },
    {
      id: 5,
      title: 'Optimizing job posts for better visibility',
      category: 'Job Posting',
      views: 1287,
      helpful: 87,
      readTime: '8 min',
    },
  ];

  // FAQ Data
  const faqs = [
    {
      category: 'General',
      questions: [
        {
          q: 'How do I get started with the platform?',
          a: 'Getting started is easy! First, complete your company profile, then create your first job posting. You can use our templates to speed up the process. Once posted, candidates can start applying immediately.',
        },
        {
          q: 'What are the different subscription plans?',
          a: 'We offer four plans: Free (5 jobs/month), Starter ($99/month, 20 jobs), Professional ($199/month, 50 jobs), and Enterprise (custom pricing, unlimited). Each plan includes different features and support levels.',
        },
        {
          q: 'Can I try the platform for free?',
          a: 'Yes! We offer a Free plan with 5 job posts per month. All paid plans also come with a 14-day free trial, no credit card required.',
        },
      ],
    },
    {
      category: 'Job Posting',
      questions: [
        {
          q: 'How long does it take for a job to go live?',
          a: 'Jobs are published immediately after you submit them. However, featured jobs may take up to 2 hours for review to ensure quality standards.',
        },
        {
          q: 'Can I edit a job posting after it is published?',
          a: 'Yes, you can edit your job postings at any time. Changes are reflected immediately. You can also pause or close postings whenever needed.',
        },
        {
          q: 'How do I make my job posting stand out?',
          a: 'Use featured job slots, add compelling descriptions, include salary ranges, and use relevant keywords. Our analytics can show you how to improve visibility.',
        },
      ],
    },
    {
      category: 'Candidates',
      questions: [
        {
          q: 'How do I contact candidates?',
          a: 'You can message candidates directly through our messaging system. All conversations are tracked in your Messages tab for easy reference.',
        },
        {
          q: 'Can I save candidates for future positions?',
          a: 'Yes! Add candidates to your Talent Pool to keep them for future opportunities. You can organize them by skills, experience, or other criteria.',
        },
        {
          q: 'What is the screening questions feature?',
          a: 'Screening questions help filter candidates automatically. You can set required answers, and applicants who do not meet criteria can be auto-rejected or flagged.',
        },
      ],
    },
    {
      category: 'Billing',
      questions: [
        {
          q: 'When will my card be charged?',
          a: 'Your card is charged on your monthly or annual billing date. You will receive an invoice via email. You can view all past invoices in the Billing section.',
        },
        {
          q: 'Can I cancel my subscription anytime?',
          a: 'Yes, you can cancel anytime. Your access continues until the end of your billing period. No refunds for partial months.',
        },
        {
          q: 'Do you offer discounts for annual billing?',
          a: 'Yes! Annual billing saves you up to 17% compared to monthly billing. The discount is automatically applied when you choose yearly billing.',
        },
      ],
    },
  ];

  // Quick Links
  const navigate = useNavigate();

  const quickLinks = [
    { title: 'Video Tutorials', icon: <VideoIcon />, path: '/employer-dashboard/tutorials' },
    { title: 'Contact Support', icon: <MessageIcon />, path: '/employer-dashboard/support' },
    { title: 'Submit Feedback', icon: <QAIcon />, path: '/employer-dashboard/feedback-form' },
    { title: 'System Status', icon: <SecurityIcon />, path: '/employer-dashboard/status' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4 }}>
      <Container maxWidth="xl">
        {/* Search Section */}
        <SearchBox>
          <Stack spacing={3} alignItems="center">
            <Avatar sx={{ width: 64, height: 64, bgcolor: 'white', color: 'primary.main' }}>
              <HelpIcon sx={{ fontSize: 32 }} />
            </Avatar>
            <Typography variant="h4" fontWeight={900} textAlign="center">
              How can we help you?
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }} textAlign="center">
              Search our knowledge base or browse categories below
            </Typography>
            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{ width: '100%', maxWidth: 600 }}
            >
              <TextField
                fullWidth
                placeholder="Search for help articles, guides, and tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  sx: {
                    bgcolor: 'white',
                    borderRadius: 3,
                    '& fieldset': { border: 'none' },
                  },
                }}
              />
            </Box>
          </Stack>
        </SearchBox>

        {/* Quick Links */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {quickLinks.map((link, index) => (
            <Grid item xs={6} sm={3} key={index}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={link.icon}
                onClick={() => navigate(link.path)}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                {link.title}
              </Button>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <Paper sx={{ mb: 4, borderRadius: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{ '& .MuiTab-root': { py: 2, fontWeight: 600 } }}
          >
            <Tab label="Browse by Category" />
            <Tab label="Popular Articles" />
            <Tab label="FAQs" />
          </Tabs>
        </Paper>

        {/* Tab 1: Categories */}
        {activeTab === 0 && (
          <Box>
            <Typography variant="h5" fontWeight={900} gutterBottom>
              Browse Help Topics
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Find answers organized by topic
            </Typography>

            <Grid container spacing={3}>
              {categories.map((category) => (
                <Grid item xs={12} sm={6} md={4} key={category.id}>
                  <CategoryCard onClick={() => setSelectedCategory(category)}>
                    <CardContent>
                      <Stack spacing={2}>
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: alpha(category.color, 0.1),
                            color: category.color,
                          }}
                        >
                          {category.icon}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={700} gutterBottom>
                            {category.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {category.description}
                          </Typography>
                        </Box>
                        <Chip
                          label={`${category.articleCount} articles`}
                          size="small"
                          sx={{ width: 'fit-content' }}
                        />
                      </Stack>
                    </CardContent>
                  </CategoryCard>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Tab 2: Popular Articles */}
        {activeTab === 1 && (
          <Box>
            <Typography variant="h5" fontWeight={900} gutterBottom>
              Popular Articles
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Most viewed and helpful articles
            </Typography>

            <Stack spacing={2}>
              {popularArticles.map((article, index) => (
                <ArticleCard key={article.id}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Typography
                      variant="h5"
                      fontWeight={900}
                      color="text.secondary"
                      sx={{ minWidth: 40 }}
                    >
                      {index + 1}
                    </Typography>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" fontWeight={700} gutterBottom>
                        {article.title}
                      </Typography>
                      <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                        <Chip label={article.category} size="small" variant="outlined" />
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <ViewIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {article.views.toLocaleString()} views
                          </Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <LikeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {article.helpful} helpful
                          </Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <TimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {article.readTime}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                    <Button size="small" endIcon={<NextIcon />}>
                      Read
                    </Button>
                  </Stack>
                </ArticleCard>
              ))}
            </Stack>
          </Box>
        )}

        {/* Tab 3: FAQs */}
        {activeTab === 2 && (
          <Box>
            <Typography variant="h5" fontWeight={900} gutterBottom>
              Frequently Asked Questions
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Quick answers to common questions
            </Typography>

            <Stack spacing={3}>
              {faqs.map((section, idx) => (
                <Paper key={idx} sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {section.category}
                  </Typography>
                  <Stack spacing={1}>
                    {section.questions.map((item, qIdx) => (
                      <Accordion
                        key={qIdx}
                        sx={{
                          boxShadow: 'none',
                          '&:before': { display: 'none' },
                          border: `1px solid ${alpha('#000', 0.05)}`,
                          borderRadius: '8px !important',
                          mb: 1,
                        }}
                      >
                        <AccordionSummary expandIcon={<ExpandIcon />}>
                          <Typography variant="body1" fontWeight={600}>
                            {item.q}
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2" color="text.secondary">
                            {item.a}
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    ))}
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>
        )}

        {/* Still Need Help */}
        <Paper
          sx={{
            mt: 4,
            p: 4,
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha('#667eea', 0.05)} 0%, ${alpha('#764ba2', 0.05)} 100%)`,
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Still need help?
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Cannot find what you are looking for? Our support team is here to help you 24/7
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" fullWidth>
                  Contact Support
                </Button>
                <Button variant="contained" fullWidth>
                  Submit Ticket
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default HelpCenter;