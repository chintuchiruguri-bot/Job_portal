import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  Chip,
  Divider,
  Avatar,
  LinearProgress,
  List,
  ListItemIcon,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Menu,
  Alert,
  AlertTitle,
  Tooltip,
  Badge,
  Breadcrumbs,
  Link,
  Collapse,
  Rating,
  Stepper,
  Step,
  StepLabel,
  InputAdornment,
  CircularProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  ArrowBack,
  Edit,
  Delete,
  Share,
  MoreVert,
  Visibility,
  ContentCopy,
  Pause,
  PlayArrow,
  CheckCircle,
  Cancel,
  People,
  TrendingUp,
  TrendingDown,
  LocationOn,
  AttachMoney,
  Work,
  Business,
  Category,
  Schedule,
  CalendarToday,
  AccessTime,
  Event,
  Email,
  Phone,
  Launch,
  Download,
  Print,
  Send,
  PersonAdd,
  Assignment,
  Description,
  InsertDriveFile,
  Star,
  StarBorder,
  Bookmark,
  BookmarkBorder,
  FiberManualRecord,
  Warning,
  Info,
  Error,
  Close,
  Search,
  FilterList,
  Sort,
  ExpandMore,
  ExpandLess,
  Timeline,
  BarChart,
  PieChart,
  ShowChart,
  Speed,
  Timer,
  LocalOffer,
  EmojiEvents,
  ThumbUp,
  ThumbDown,
  ChatBubble,
  Notifications,
  NotificationsActive,
  Link as LinkIcon,
  Public,
  Language,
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

const slideIn = keyframes`
  from {
    transform: translateX(-20px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme?.palette?.background?.default || '#f5f5f5',
  minHeight: '100vh',
  padding: theme?.spacing?.(4, 0) || '32px 0',
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(4),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
}));

const StatCard = styled(Paper)(({ theme, gradient }) => ({
  padding: theme?.spacing?.(2.5) || 20,
  borderRadius: '16px',
  background: gradient || `linear-gradient(135deg, ${theme?.palette?.primary?.main || '#1976d2'} 0%, ${theme?.palette?.primary?.dark || '#1565c0'} 100%)`,
  color: '#fff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.6s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '100px',
    height: '100px',
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(30%, -30%)',
  },
}));

const ContentCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  animation: `${slideIn} 0.4s ease-out`,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
}));

const ApplicantCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    transform: 'translateY(-2px)',
  },
}));

const StatusBadge = styled(Chip)(({ status, theme }) => {
  const colors = {
    active: { bg: '#4caf50', color: '#fff' },
    paused: { bg: '#ff9800', color: '#fff' },
    closed: { bg: '#757575', color: '#fff' },
    draft: { bg: '#9e9e9e', color: '#fff' },
    expired: { bg: '#f44336', color: '#fff' },
  };

  const statusColor = colors[status] || colors.active;

  return {
    backgroundColor: statusColor.bg,
    color: statusColor.color,
    fontWeight: 600,
    fontSize: '0.75rem',
    height: '24px',
  };
});

const ApplicationStatusChip = styled(Chip)(({ appstatus, theme }) => {
  const colors = {
    applied: { bg: '#2196f3', color: '#fff' },
    screening: { bg: '#00bcd4', color: '#fff' },
    shortlisted: { bg: '#9c27b0', color: '#fff' },
    interviewing: { bg: '#ff9800', color: '#fff' },
    offered: { bg: '#4caf50', color: '#fff' },
    hired: { bg: '#4caf50', color: '#fff' },
    rejected: { bg: '#f44336', color: '#fff' },
    withdrawn: { bg: '#757575', color: '#fff' },
  };

  const statusColor = colors[appstatus] || colors.applied;

  return {
    backgroundColor: statusColor.bg,
    color: statusColor.color,
    fontWeight: 600,
    fontSize: '0.7rem',
    height: '22px',
  };
});

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  // State Management
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [jobData, setJobData] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [editDialog, setEditDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [shareDialog, setShareDialog] = useState(false);
  const [applicantDialog, setApplicantDialog] = useState(false);
  const [statusChangeDialog, setStatusChangeDialog] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    description: true,
    requirements: true,
    benefits: true,
  });
  const [bookmarked, setBookmarked] = useState(false);

  // Load Data
  useEffect(() => {
    loadJobDetails(jobId);
    loadApplicants(jobId);
  }, [jobId]);

  useEffect(() => {
    applyFilters();
  }, [applicants, searchQuery, filterStatus, sortBy]);

  const loadJobDetails = async (id) => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockJob = {
        id: 1,
        title: 'Senior Full Stack Developer',
        company: 'TechCorp Inc.',
        department: 'Engineering',
        location: 'San Francisco, CA',
        remote: true,
        type: 'Full-time',
        experience: 'Senior',
        status: 'active',
        postedDate: new Date('2025-11-10'),
        deadline: new Date('2025-12-10'),
        startDate: new Date('2026-01-15'),
        salary: { min: 120000, max: 150000, currency: 'USD' },
        openings: 2,
        views: 1234,
        applications: 87,
        shortlisted: 12,
        interviewed: 5,
        offered: 2,
        hired: 0,
        urgent: true,
        featured: true,
        description: `We are seeking a talented Senior Full Stack Developer to join our growing engineering team. 

In this role, you will be responsible for designing, developing, and maintaining our web applications using modern technologies. You'll work alongside a dynamic team of engineers who are passionate about building scalable and high-quality software solutions.

This is an exciting opportunity to work on challenging projects, mentor junior developers, and have a significant impact on our product roadmap.`,
        responsibilities: [
          'Design and develop full-stack web applications using React, Node.js, and modern technologies',
          'Write clean, maintainable, and well-tested code',
          'Collaborate with product managers, designers, and other engineers',
          'Participate in code reviews and provide constructive feedback',
          'Mentor junior developers and contribute to team growth',
          'Optimize application performance and scalability',
          'Stay current with emerging technologies and best practices',
        ],
        qualifications: [
          "Bachelor's degree in Computer Science or related field",
          '5+ years of professional software development experience',
          'Strong proficiency in JavaScript, React, and Node.js',
          'Experience with databases (SQL and NoSQL)',
          'Excellent problem-solving and communication skills',
          'Experience with Agile development methodologies',
        ],
        niceToHave: [
          'Experience with TypeScript',
          'Knowledge of cloud platforms (AWS, GCP, or Azure)',
          'Understanding of DevOps practices',
          'Open source contributions',
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Git'],
        benefits: [
          'Health Insurance',
          'Dental Insurance',
          'Vision Insurance',
          '401(k)',
          'Stock Options',
          'Paid Time Off',
          'Flexible Hours',
          'Remote Work',
          'Professional Development',
          'Gym Membership',
        ],
        teamSize: '15-20 engineers',
        reportingTo: 'VP of Engineering',
        workMode: 'hybrid',
      };

      // If an id is provided, set it on the mock data for demo purposes
      const jobWithId = id ? { ...mockJob, id: Number(id) } : mockJob;
      setJobData(jobWithId);
      setLoading(false);
    }, 1000);
  };

  const loadApplicants = async (id) => {
    // Simulate API call
    setTimeout(() => {
      const mockApplicants = [
        {
          id: 1,
          name: 'John Smith',
          email: 'john.smith@email.com',
          phone: '+1 (555) 123-4567',
          location: 'San Francisco, CA',
          appliedDate: new Date('2025-11-15'),
          status: 'interviewing',
          rating: 4.5,
          experience: '6 years',
          education: "Master's in Computer Science",
          currentRole: 'Software Engineer at Google',
          skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
          resumeUrl: '#',
          portfolioUrl: 'https://johnsmith.dev',
          matchScore: 92,
          avatar: 'JS',
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          email: 'sarah.j@email.com',
          phone: '+1 (555) 234-5678',
          location: 'Remote',
          appliedDate: new Date('2025-11-14'),
          status: 'shortlisted',
          rating: 4.8,
          experience: '7 years',
          education: "Bachelor's in Software Engineering",
          currentRole: 'Senior Developer at Microsoft',
          skills: ['JavaScript', 'React', 'Python', 'Docker'],
          resumeUrl: '#',
          portfolioUrl: 'https://sarahjohnson.com',
          matchScore: 95,
          avatar: 'SJ',
        },
        {
          id: 3,
          name: 'Michael Chen',
          email: 'michael.chen@email.com',
          phone: '+1 (555) 345-6789',
          location: 'San Jose, CA',
          appliedDate: new Date('2025-11-13'),
          status: 'offered',
          rating: 4.9,
          experience: '8 years',
          education: "Master's in CS from Stanford",
          currentRole: 'Lead Engineer at Facebook',
          skills: ['React', 'Node.js', 'GraphQL', 'Kubernetes'],
          resumeUrl: '#',
          portfolioUrl: 'https://michaelchen.io',
          matchScore: 98,
          avatar: 'MC',
        },
        {
          id: 4,
          name: 'Emily Davis',
          email: 'emily.davis@email.com',
          phone: '+1 (555) 456-7890',
          location: 'Oakland, CA',
          appliedDate: new Date('2025-11-16'),
          status: 'screening',
          rating: 4.3,
          experience: '5 years',
          education: "Bachelor's in Computer Science",
          currentRole: 'Full Stack Developer at Stripe',
          skills: ['Vue.js', 'Node.js', 'MongoDB', 'Redis'],
          resumeUrl: '#',
          portfolioUrl: null,
          matchScore: 88,
          avatar: 'ED',
        },
        {
          id: 5,
          name: 'David Wilson',
          email: 'david.w@email.com',
          phone: '+1 (555) 567-8901',
          location: 'Remote',
          appliedDate: new Date('2025-11-12'),
          status: 'applied',
          rating: 4.1,
          experience: '4 years',
          education: "Bachelor's in Information Technology",
          currentRole: 'Software Developer at Startup',
          skills: ['React', 'Express', 'MySQL'],
          resumeUrl: '#',
          portfolioUrl: 'https://davidwilson.dev',
          matchScore: 85,
          avatar: 'DW',
        },
        {
          id: 6,
          name: 'Lisa Anderson',
          email: 'lisa.anderson@email.com',
          phone: '+1 (555) 678-9012',
          location: 'Berkeley, CA',
          appliedDate: new Date('2025-11-11'),
          status: 'rejected',
          rating: 3.8,
          experience: '3 years',
          education: "Bachelor's in CS",
          currentRole: 'Junior Developer',
          skills: ['HTML', 'CSS', 'JavaScript'],
          resumeUrl: '#',
          portfolioUrl: null,
          matchScore: 72,
          avatar: 'LA',
        },
        {
          id: 7,
          name: 'Robert Brown',
          email: 'robert.brown@email.com',
          phone: '+1 (555) 789-0123',
          location: 'San Francisco, CA',
          appliedDate: new Date('2025-11-17'),
          status: 'shortlisted',
          rating: 4.6,
          experience: '6 years',
          education: "Master's in Software Engineering",
          currentRole: 'Senior Engineer at Netflix',
          skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS'],
          resumeUrl: '#',
          portfolioUrl: 'https://robertbrown.tech',
          matchScore: 93,
          avatar: 'RB',
        },
        {
          id: 8,
          name: 'Jennifer Lee',
          email: 'jennifer.lee@email.com',
          phone: '+1 (555) 890-1234',
          location: 'Remote',
          appliedDate: new Date('2025-11-16'),
          status: 'interviewing',
          rating: 4.7,
          experience: '7 years',
          education: "PhD in Computer Science",
          currentRole: 'Staff Engineer at Uber',
          skills: ['React', 'Node.js', 'Python', 'Machine Learning'],
          resumeUrl: '#',
          portfolioUrl: 'https://jenniferlee.ai',
          matchScore: 96,
          avatar: 'JL',
        },
      ];

      // Optionally filter applicants by job id if needed. For now, include all.
      setApplicants(mockApplicants);
    }, 800);
  };

  const applyFilters = () => {
    let filtered = [...applicants];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (app) =>
          app.name.toLowerCase().includes(query) ||
          app.email.toLowerCase().includes(query) ||
          app.currentRole.toLowerCase().includes(query)
      );
    }

    // Status Filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter((app) => app.status === filterStatus);
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.appliedDate - a.appliedDate);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.appliedDate - b.appliedDate);
        break;
      case 'matchScore':
        filtered.sort((a, b) => b.matchScore - a.matchScore);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredApplicants(filtered);
    setPage(0);
  };

  const handleToggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleMenuOpen = (event, applicant) => {
    setAnchorEl(event.currentTarget);
    setSelectedApplicant(applicant);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewApplicant = () => {
    setApplicantDialog(true);
    handleMenuClose();
  };

  const handleStatusChange = (newStatus) => {
    setApplicants((prev) =>
      prev.map((app) =>
        app.id === selectedApplicant.id ? { ...app, status: newStatus } : app
      )
    );
    setStatusChangeDialog(false);
    setSelectedApplicant(null);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatSalary = (salary) => {
    return `$${(salary / 1000).toFixed(0)}k`;
  };

  const getDaysAgo = (date) => {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  };

  const paginatedApplicants = filteredApplicants.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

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
            Loading Job Details...
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (!jobData) {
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
        <Alert severity="error">
          <AlertTitle>Job Not Found</AlertTitle>
          The requested job could not be found.
        </Alert>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/employer-dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Link href="/employer-dashboard/jobs" underline="hover" color="inherit">
              Jobs
            </Link>
            <Typography color="text.primary">{jobData.title}</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Button
                  startIcon={<ArrowBack />}
                  onClick={() => navigate(-1)}
                  sx={{ borderRadius: '12px' }}
                >
                  Back
                </Button>
                <StatusBadge
                  label={jobData.status.charAt(0).toUpperCase() + jobData.status.slice(1)}
                  status={jobData.status}
                  icon={<FiberManualRecord sx={{ fontSize: 12 }} />}
                />
                {jobData.urgent && (
                  <Chip label="🔥 Urgent" color="error" size="small" />
                )}
                {jobData.featured && (
                  <Chip label="⭐ Featured" color="warning" size="small" />
                )}
              </Stack>

              <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                {jobData.title}
              </Typography>

              <Stack direction="row" spacing={3} flexWrap="wrap" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Business sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Typography variant="body1" color="text.secondary">
                    {jobData.company}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.5} alignItems="center">
                  <LocationOn sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Typography variant="body1" color="text.secondary">
                    {jobData.location}
                  </Typography>
                  {jobData.remote && (
                    <Chip label="Remote" size="small" sx={{ ml: 1 }} />
                  )}
                </Stack>

                <Stack direction="row" spacing={0.5} alignItems="center">
                  <AttachMoney sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Typography variant="body1" color="text.secondary">
                    {formatSalary(jobData.salary.min)} - {formatSalary(jobData.salary.max)}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Work sx={{ fontSize: 20, color: 'text.secondary' }} />
                  <Typography variant="body1" color="text.secondary">
                    {jobData.type}
                  </Typography>
                </Stack>
              </Stack>

              <Stack direction="row" spacing={2}>
                <Chip icon={<CalendarToday />} label={`Posted ${getDaysAgo(jobData.postedDate)}`} variant="outlined" />
                <Chip icon={<Timer />} label={`Deadline: ${formatDate(jobData.deadline)}`} variant="outlined" />
                <Chip icon={<People />} label={`${jobData.openings} openings`} variant="outlined" />
              </Stack>
            </Box>

            <Stack spacing={1}>
              <Stack direction="row" spacing={1}>
                <Tooltip title={bookmarked ? 'Remove Bookmark' : 'Bookmark Job'}>
                  <IconButton
                    onClick={() => setBookmarked(!bookmarked)}
                    sx={{
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    {bookmarked ? <Bookmark color="warning" /> : <BookmarkBorder />}
                  </IconButton>
                </Tooltip>

                <Tooltip title="Edit Job">
                  <IconButton
                    onClick={() => setEditDialog(true)}
                    sx={{
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Share Job">
                  <IconButton
                    onClick={() => setShareDialog(true)}
                    sx={{
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Share />
                  </IconButton>
                </Tooltip>

                <Tooltip title="More Options">
                  <IconButton
                    sx={{
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <MoreVert />
                  </IconButton>
                </Tooltip>
              </Stack>

              <Button
                fullWidth
                variant="contained"
                color={jobData.status === 'active' ? 'warning' : 'success'}
                startIcon={jobData.status === 'active' ? <Pause /> : <PlayArrow />}
                sx={{ borderRadius: '12px' }}
              >
                {jobData.status === 'active' ? 'Pause Job' : 'Activate Job'}
              </Button>

              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<Delete />}
                onClick={() => setDeleteDialog(true)}
                sx={{ borderRadius: '12px' }}
              >
                Delete Job
              </Button>
            </Stack>
          </Stack>
        </HeaderCard>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard>
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Visibility />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Total Views
                  </Typography>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {jobData.views.toLocaleString()}
                </Typography>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard sx={{ background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)' }}>
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <People />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Applications
                  </Typography>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {jobData.applications}
                </Typography>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard sx={{ background: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)' }}>
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckCircle />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Shortlisted
                  </Typography>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {jobData.shortlisted}
                </Typography>
              </Stack>
            </StatCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard sx={{ background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)' }}>
              <Stack spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Event />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Interviewed
                  </Typography>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {jobData.interviewed}
                </Typography>
              </Stack>
            </StatCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)} sx={{ px: 2 }}>
            <Tab
              label={
                <Badge badgeContent={jobData.applications} color="primary">
                  Applicants
                </Badge>
              }
            />
            <Tab label="Job Details" />
            <Tab label="Analytics" />
            <Tab label="Activity" />
          </Tabs>
        </Paper>

        {/* Tab Content */}
        {activeTab === 0 && (
          <ContentCard>
            {/* Filters */}
            <Grid container spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  placeholder="Search applicants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ borderRadius: '12px' }}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Filter by Status</InputLabel>
                  <Select
                    value={filterStatus}
                    label="Filter by Status"
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <MenuItem value="all">All Statuses</MenuItem>
                    <MenuItem value="applied">Applied</MenuItem>
                    <MenuItem value="screening">Screening</MenuItem>
                    <MenuItem value="shortlisted">Shortlisted</MenuItem>
                    <MenuItem value="interviewing">Interviewing</MenuItem>
                    <MenuItem value="offered">Offered</MenuItem>
                    <MenuItem value="hired">Hired</MenuItem>
                    <MenuItem value="rejected">Rejected</MenuItem>
                    <MenuItem value="withdrawn">Withdrawn</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Sort By</InputLabel>
                  <Select
                    value={sortBy}
                    label="Sort By"
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <MenuItem value="recent">Most Recent</MenuItem>
                    <MenuItem value="oldest">Oldest First</MenuItem>
                    <MenuItem value="matchScore">Match Score</MenuItem>
                    <MenuItem value="rating">Rating</MenuItem>
                    <MenuItem value="name">Name (A-Z)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={2}>
                <Typography variant="body2" color="text.secondary">
                  Showing {paginatedApplicants.length} of {filteredApplicants.length}
                </Typography>
              </Grid>
            </Grid>

            {/* Applicants List */}
            <Stack spacing={2}>
              {paginatedApplicants.map((applicant) => (
                <ApplicantCard key={applicant.id}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs="auto">
                      <Avatar
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: alpha('#2196f3', 0.1),
                          color: '#2196f3',
                          fontWeight: 700,
                        }}
                      >
                        {applicant.avatar}
                      </Avatar>
                    </Grid>

                    <Grid item xs>
                      <Stack spacing={0.5}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {applicant.name}
                          </Typography>
                          <ApplicationStatusChip
                            label={applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                            appstatus={applicant.status}
                            size="small"
                          />
                          <Chip
                            label={`${applicant.matchScore}% Match`}
                            size="small"
                            color={applicant.matchScore >= 90 ? 'success' : applicant.matchScore >= 80 ? 'primary' : 'default'}
                          />
                        </Stack>

                        <Typography variant="body2" color="text.secondary">
                          {applicant.currentRole}
                        </Typography>

                        <Stack direction="row" spacing={2} flexWrap="wrap">
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <LocationOn sx={{ fontSize: 16 }} />
                            <Typography variant="caption">{applicant.location}</Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Work sx={{ fontSize: 16 }} />
                            <Typography variant="caption">{applicant.experience}</Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <CalendarToday sx={{ fontSize: 16 }} />
                            <Typography variant="caption">
                              Applied {getDaysAgo(applicant.appliedDate)}
                            </Typography>
                          </Stack>
                          <Rating value={applicant.rating} precision={0.5} size="small" readOnly />
                        </Stack>
                      </Stack>
                    </Grid>

                    <Grid item xs="auto">
                      <Stack direction="row" spacing={1}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Visibility />}
                          onClick={() => {
                            setSelectedApplicant(applicant);
                            handleViewApplicant();
                          }}
                        >
                          View
                        </Button>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<Email />}
                        >
                          Contact
                        </Button>
                        <IconButton size="small" onClick={(e) => handleMenuOpen(e, applicant)}>
                          <MoreVert />
                        </IconButton>
                      </Stack>
                    </Grid>
                  </Grid>
                </ApplicantCard>
              ))}
            </Stack>

            {/* Pagination */}
            <TablePagination
              component="div"
              count={filteredApplicants.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[10, 25, 50]}
            />
          </ContentCard>
        )}

        {activeTab === 1 && (
          <ContentCard>
            <Stack spacing={3}>
              {/* Description */}
              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2, cursor: 'pointer' }}
                  onClick={() => handleToggleSection('description')}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Job Description
                  </Typography>
                  <IconButton size="small">
                    {expandedSections.description ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </Stack>
                <Collapse in={expandedSections.description}>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                    {jobData.description}
                  </Typography>
                </Collapse>
              </Box>

              <Divider />

              {/* Responsibilities */}
              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2, cursor: 'pointer' }}
                  onClick={() => handleToggleSection('requirements')}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Key Responsibilities
                  </Typography>
                  <IconButton size="small">
                    {expandedSections.requirements ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </Stack>
                <Collapse in={expandedSections.requirements}>
                  <List>
                    {jobData.responsibilities.map((resp, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CheckCircle color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={resp} />
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              </Box>

              <Divider />

              {/* Qualifications */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Required Qualifications
                </Typography>
                <List>
                  {jobData.qualifications.map((qual, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircle color="success" />
                      </ListItemIcon>
                      <ListItemText primary={qual} />
                    </ListItem>
                  ))}
                </List>
              </Box>

              {/* Nice to Have */}
              {jobData.niceToHave.length > 0 && (
                <>
                  <Divider />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Nice to Have
                    </Typography>
                    <List>
                      {jobData.niceToHave.map((item, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <StarBorder color="action" />
                          </ListItemIcon>
                          <ListItemText primary={item} />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                </>
              )}

              <Divider />

              {/* Skills */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Required Skills
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {jobData.skills.map((skill) => (
                    <Chip key={skill} label={skill} color="primary" sx={{ m: 0.5 }} />
                  ))}
                </Stack>
              </Box>

              <Divider />

              {/* Benefits */}
              <Box>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2, cursor: 'pointer' }}
                  onClick={() => handleToggleSection('benefits')}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Benefits & Perks
                  </Typography>
                  <IconButton size="small">
                    {expandedSections.benefits ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </Stack>
                <Collapse in={expandedSections.benefits}>
                  <Grid container spacing={2}>
                    {jobData.benefits.map((benefit) => (
                      <Grid item xs={12} sm={6} md={4} key={benefit}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <CheckCircle color="success" sx={{ fontSize: 20 }} />
                          <Typography variant="body2">{benefit}</Typography>
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Collapse>
              </Box>

              <Divider />

              {/* Additional Info */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Team Size
                  </Typography>
                  <Typography variant="body1">{jobData.teamSize}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Reports To
                  </Typography>
                  <Typography variant="body1">{jobData.reportingTo}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Work Mode
                  </Typography>
                  <Typography variant="body1">
                    {jobData.workMode.charAt(0).toUpperCase() + jobData.workMode.slice(1)}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Expected Start Date
                  </Typography>
                  <Typography variant="body1">{formatDate(jobData.startDate)}</Typography>
                </Grid>
              </Grid>
            </Stack>
          </ContentCard>
        )}

        {activeTab === 2 && (
          <ContentCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Analytics & Insights
            </Typography>
            <Alert severity="info">
              <AlertTitle>Coming Soon</AlertTitle>
              Detailed analytics and insights about this job posting will be available here.
            </Alert>
          </ContentCard>
        )}

        {activeTab === 3 && (
          <ContentCard>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Activity Timeline
            </Typography>
            <Alert severity="info">
              <AlertTitle>Coming Soon</AlertTitle>
              Activity timeline showing all actions taken on this job will be displayed here.
            </Alert>
          </ContentCard>
        )}
      </Container>

      {/* Applicant Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{ sx: { borderRadius: '12px', minWidth: 200 } }}
      >
        <MenuItem onClick={handleViewApplicant}>
          <ListItemIcon>
            <Visibility fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Profile</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => setStatusChangeDialog(true)}>
          <ListItemIcon>
            <Edit fontSize="small" />
          </ListItemIcon>
          <ListItemText>Change Status</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Event fontSize="small" />
          </ListItemIcon>
          <ListItemText>Schedule Interview</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          <ListItemText>Download Resume</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <Cancel fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Reject</ListItemText>
        </MenuItem>
      </Menu>

      {/* Applicant Details Dialog */}
      <Dialog
        open={applicantDialog}
        onClose={() => setApplicantDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        {selectedApplicant && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Applicant Details
                </Typography>
                <IconButton onClick={() => setApplicantDialog(false)}>
                  <Close />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      bgcolor: alpha('#2196f3', 0.1),
                      color: '#2196f3',
                      fontSize: '2rem',
                      fontWeight: 700,
                    }}
                  >
                    {selectedApplicant.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      {selectedApplicant.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {selectedApplicant.currentRole}
                    </Typography>
                    <Rating value={selectedApplicant.rating} precision={0.5} size="small" readOnly />
                  </Box>
                </Stack>

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2">{selectedApplicant.email}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body2">{selectedApplicant.phone}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body2">{selectedApplicant.location}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Experience
                    </Typography>
                    <Typography variant="body2">{selectedApplicant.experience}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Education
                    </Typography>
                    <Typography variant="body2">{selectedApplicant.education}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Skills
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {selectedApplicant.skills.map((skill) => (
                        <Chip key={skill} label={skill} size="small" />
                      ))}
                    </Stack>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Match Score
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={selectedApplicant.matchScore}
                        sx={{ flex: 1, height: 8, borderRadius: 4 }}
                        color={selectedApplicant.matchScore >= 90 ? 'success' : 'primary'}
                      />
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {selectedApplicant.matchScore}%
                      </Typography>
                    </Stack>
                  </Grid>
                </Grid>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setApplicantDialog(false)}>Close</Button>
              <Button variant="outlined" startIcon={<Download />}>
                Download Resume
              </Button>
              <Button variant="contained" startIcon={<Email />}>
                Contact
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Share Dialog */}
      <Dialog
        open={shareDialog}
        onClose={() => setShareDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>Share Job</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Job URL"
              value={`https://jobs.company.com/${jobData.id}`}
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton>
                      <ContentCopy />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Alert severity="info">
              Share this job posting with potential candidates or on social media.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setShareDialog(false)}>Close</Button>
          <Button variant="contained">Copy Link</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" spacing={1} alignItems="center">
            <Warning color="error" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Delete Job?
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{jobData.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Status Change Dialog */}
      <Dialog
        open={statusChangeDialog}
        onClose={() => setStatusChangeDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>Change Applicant Status</DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>New Status</InputLabel>
            <Select defaultValue={selectedApplicant?.status || ''}>
              <MenuItem value="applied">Applied</MenuItem>
              <MenuItem value="screening">Screening</MenuItem>
              <MenuItem value="shortlisted">Shortlisted</MenuItem>
              <MenuItem value="interviewing">Interviewing</MenuItem>
              <MenuItem value="offered">Offered</MenuItem>
              <MenuItem value="hired">Hired</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
              <MenuItem value="withdrawn">Withdrawn</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setStatusChangeDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => handleStatusChange('shortlisted')}>
            Update Status
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default JobDetails;