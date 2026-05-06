import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Avatar,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Divider,
  Alert,
  LinearProgress,
  Badge,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  FileDownload as DownloadIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  PersonOutline as UserIcon,
  WorkOutline as JobIcon,
  Description as ResumeIcon,
  VideoCall as InterviewIcon,
  Payment as PaymentIcon,
  Settings as SettingsIcon,
  Login as LoginIcon,
  Logout as LogoutIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Upload as UploadIcon,
  Share as ShareIcon,
  Bookmark as BookmarkIcon,
  Message as MessageIcon,
  Notifications as NotificationIcon,
  AccountCircle as ProfileIcon,
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';

const UserActions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterActionType, setFilterActionType] = useState('all');
  const [filterUserType, setFilterUserType] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [selectedAction, setSelectedAction] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Mock data for user actions
  const userActions = [
    {
      id: 'USR-ACT-001',
      timestamp: '2025-01-06 15:30:45',
      user: {
        name: 'John Candidate',
        email: 'john.candidate@email.com',
        avatar: '/avatars/user1.jpg',
        type: 'jobseeker',
        id: 'JS12345',
      },
      actionType: 'profile',
      action: 'Profile Updated',
      description: 'Updated personal information and skills',
      details: {
        fieldsUpdated: ['phone', 'location', 'skills', 'experience'],
        changes: {
          phone: { old: '+1-555-0100', new: '+1-555-0101' },
          location: { old: 'New York, NY', new: 'Boston, MA' },
          skills: { added: ['React', 'Node.js'], removed: [] },
        },
      },
      ip: '192.168.1.50',
      location: 'Boston, USA',
      device: 'Chrome on Windows 11',
      duration: '12 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-002',
      timestamp: '2025-01-06 15:25:20',
      user: {
        name: 'Sarah Recruiter',
        email: 'sarah.recruiter@techcorp.com',
        avatar: '/avatars/user2.jpg',
        type: 'employer',
        id: 'EMP789',
      },
      actionType: 'job',
      action: 'Job Posted',
      description: 'Published new job listing for Senior Developer',
      details: {
        jobTitle: 'Senior Full Stack Developer',
        department: 'Engineering',
        location: 'Remote',
        salary: '$120k-$150k',
        positions: 2,
        skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      },
      ip: '192.168.1.75',
      location: 'San Francisco, USA',
      device: 'Safari on MacOS',
      duration: '25 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-003',
      timestamp: '2025-01-06 15:20:10',
      user: {
        name: 'Michael Candidate',
        email: 'michael.candidate@email.com',
        avatar: '/avatars/user3.jpg',
        type: 'jobseeker',
        id: 'JS67890',
      },
      actionType: 'interview',
      action: 'Interview Completed',
      description: 'Completed AI interview for Software Engineer position',
      details: {
        position: 'Software Engineer',
        company: 'Tech Corp Inc',
        interviewType: 'Technical',
        duration: '45 minutes',
        questionsAnswered: 15,
        score: 85,
        performance: {
          technical: 88,
          behavioral: 82,
          communication: 85,
        },
      },
      ip: '192.168.1.60',
      location: 'Chicago, USA',
      device: 'Chrome on MacOS',
      duration: '45 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-004',
      timestamp: '2025-01-06 15:15:35',
      user: {
        name: 'Emma Manager',
        email: 'emma.manager@company.com',
        avatar: '/avatars/user4.jpg',
        type: 'employer',
        id: 'EMP456',
      },
      actionType: 'candidate',
      action: 'Candidate Reviewed',
      description: 'Reviewed and shortlisted 5 candidates',
      details: {
        candidatesReviewed: 5,
        shortlisted: 3,
        rejected: 2,
        timeSpent: '18 minutes',
        position: 'Frontend Developer',
        nextSteps: 'Schedule interviews for shortlisted candidates',
      },
      ip: '192.168.1.80',
      location: 'New York, USA',
      device: 'Firefox on Linux',
      duration: '18 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-005',
      timestamp: '2025-01-06 15:10:22',
      user: {
        name: 'David Candidate',
        email: 'david.candidate@email.com',
        avatar: '/avatars/user5.jpg',
        type: 'jobseeker',
        id: 'JS24680',
      },
      actionType: 'application',
      action: 'Job Application Submitted',
      description: 'Applied for Data Scientist position at AI Corp',
      details: {
        position: 'Data Scientist',
        company: 'AI Corp',
        coverLetter: true,
        customResume: true,
        questionsAnswered: 8,
        attachments: ['resume.pdf', 'portfolio.pdf'],
      },
      ip: '192.168.1.65',
      location: 'Seattle, USA',
      device: 'Mobile App on iOS',
      duration: '15 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-006',
      timestamp: '2025-01-06 15:05:15',
      user: {
        name: 'Lisa Recruiter',
        email: 'lisa.recruiter@startup.com',
        avatar: '/avatars/user6.jpg',
        type: 'employer',
        id: 'EMP321',
      },
      actionType: 'interview',
      action: 'Interview Scheduled',
      description: 'Scheduled 3 interviews for this week',
      details: {
        interviewsScheduled: 3,
        positions: ['Backend Developer', 'DevOps Engineer', 'Product Manager'],
        dates: ['2025-01-08', '2025-01-09', '2025-01-10'],
        notificationsSent: true,
        calendarInvites: true,
      },
      ip: '192.168.1.85',
      location: 'Austin, USA',
      device: 'Chrome on Windows 11',
      duration: '10 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-007',
      timestamp: '2025-01-06 15:00:48',
      user: {
        name: 'Robert Candidate',
        email: 'robert.candidate@email.com',
        avatar: '/avatars/user7.jpg',
        type: 'jobseeker',
        id: 'JS13579',
      },
      actionType: 'resume',
      action: 'Resume Updated',
      description: 'Uploaded new resume version 3.0',
      details: {
        fileName: 'Robert_Smith_Resume_v3.pdf',
        fileSize: '245 KB',
        sections: ['Summary', 'Experience', 'Education', 'Skills', 'Certifications'],
        format: 'PDF',
        aiScore: 92,
        suggestions: 'Excellent format and content',
      },
      ip: '192.168.1.70',
      location: 'Miami, USA',
      device: 'Chrome on MacOS',
      duration: '8 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-008',
      timestamp: '2025-01-06 14:55:30',
      user: {
        name: 'Jessica Manager',
        email: 'jessica.manager@enterprise.com',
        avatar: '/avatars/user8.jpg',
        type: 'employer',
        id: 'EMP654',
      },
      actionType: 'settings',
      action: 'Company Settings Updated',
      description: 'Modified hiring workflow and notification preferences',
      details: {
        changes: [
          'Updated interview stages',
          'Modified email templates',
          'Changed notification settings',
          'Updated team permissions',
        ],
        affectedUsers: 15,
        effectiveDate: 'Immediate',
      },
      ip: '192.168.1.90',
      location: 'Los Angeles, USA',
      device: 'Safari on MacOS',
      duration: '20 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-009',
      timestamp: '2025-01-06 14:50:12',
      user: {
        name: 'Chris Candidate',
        email: 'chris.candidate@email.com',
        avatar: '/avatars/user9.jpg',
        type: 'jobseeker',
        id: 'JS97531',
      },
      actionType: 'search',
      action: 'Job Search Performed',
      description: 'Searched and saved 12 job listings',
      details: {
        searchQuery: 'Remote Python Developer',
        resultsFound: 47,
        jobsViewed: 23,
        jobsSaved: 12,
        jobsApplied: 3,
        filters: {
          location: 'Remote',
          salary: '$80k+',
          experience: '3-5 years',
        },
      },
      ip: '192.168.1.55',
      location: 'Denver, USA',
      device: 'Mobile App on Android',
      duration: '35 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-010',
      timestamp: '2025-01-06 14:45:25',
      user: {
        name: 'Amanda Recruiter',
        email: 'amanda.recruiter@company.com',
        avatar: '/avatars/user10.jpg',
        type: 'employer',
        id: 'EMP987',
      },
      actionType: 'payment',
      action: 'Subscription Renewed',
      description: 'Renewed premium subscription for 1 year',
      details: {
        plan: 'Enterprise Premium',
        duration: '12 months',
        amount: '$11,988',
        features: [
          'Unlimited job postings',
          'Advanced AI screening',
          'Priority support',
          'Custom branding',
        ],
        paymentMethod: 'Credit Card ending in 4242',
        nextBilling: '2026-01-06',
      },
      ip: '192.168.1.95',
      location: 'Phoenix, USA',
      device: 'Chrome on Windows 11',
      duration: '5 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-011',
      timestamp: '2025-01-06 14:40:18',
      user: {
        name: 'Kevin Candidate',
        email: 'kevin.candidate@email.com',
        avatar: '/avatars/user11.jpg',
        type: 'jobseeker',
        id: 'JS86420',
      },
      actionType: 'message',
      action: 'Messages Sent',
      description: 'Sent follow-up messages to 3 recruiters',
      details: {
        messagesSent: 3,
        recipients: ['recruiter1@company.com', 'recruiter2@startup.com', 'recruiter3@corp.com'],
        subject: 'Following up on application',
        responseRate: '67%',
        avgResponseTime: '4 hours',
      },
      ip: '192.168.1.58',
      location: 'Portland, USA',
      device: 'Mobile App on iOS',
      duration: '12 minutes',
      status: 'completed',
    },
    {
      id: 'USR-ACT-012',
      timestamp: '2025-01-06 14:35:40',
      user: {
        name: 'Nicole Manager',
        email: 'nicole.manager@tech.com',
        avatar: '/avatars/user12.jpg',
        type: 'employer',
        id: 'EMP147',
      },
      actionType: 'report',
      action: 'Analytics Report Generated',
      description: 'Generated monthly hiring analytics report',
      details: {
        reportType: 'Monthly Hiring Analytics',
        period: 'December 2024',
        metrics: {
          jobsPosted: 25,
          applicationsReceived: 342,
          interviewsConducted: 87,
          offersExtended: 12,
          hiresMade: 8,
        },
        format: 'PDF + Excel',
        recipients: 5,
      },
      ip: '192.168.1.92',
      location: 'Dallas, USA',
      device: 'Chrome on MacOS',
      duration: '15 minutes',
      status: 'completed',
    },
  ];

  // Activity type distribution data for chart
  const activityDistribution = [
    { name: 'Profile Updates', value: 245, color: '#667eea' },
    { name: 'Job Applications', value: 189, color: '#3b82f6' },
    { name: 'Interviews', value: 156, color: '#10b981' },
    { name: 'Job Postings', value: 134, color: '#f59e0b' },
    { name: 'Messages', value: 98, color: '#ec4899' },
    { name: 'Others', value: 67, color: '#6b7280' },
  ];

  const getActionTypeIcon = (type) => {
    switch (type) {
      case 'profile':
        return <ProfileIcon fontSize="small" />;
      case 'job':
        return <JobIcon fontSize="small" />;
      case 'interview':
        return <InterviewIcon fontSize="small" />;
      case 'application':
        return <UploadIcon fontSize="small" />;
      case 'resume':
        return <ResumeIcon fontSize="small" />;
      case 'search':
        return <SearchIcon fontSize="small" />;
      case 'message':
        return <MessageIcon fontSize="small" />;
      case 'payment':
        return <PaymentIcon fontSize="small" />;
      case 'settings':
        return <SettingsIcon fontSize="small" />;
      case 'candidate':
        return <UserIcon fontSize="small" />;
      case 'report':
        return <DownloadIcon fontSize="small" />;
      default:
        return <UserIcon fontSize="small" />;
    }
  };

  const getActionTypeColor = (type) => {
    switch (type) {
      case 'profile':
        return '#667eea';
      case 'job':
        return '#3b82f6';
      case 'interview':
        return '#10b981';
      case 'application':
        return '#f59e0b';
      case 'resume':
        return '#ec4899';
      case 'search':
        return '#6366f1';
      case 'message':
        return '#14b8a6';
      case 'payment':
        return '#8b5cf6';
      case 'settings':
        return '#ef4444';
      case 'candidate':
        return '#06b6d4';
      case 'report':
        return '#84cc16';
      default:
        return '#6b7280';
    }
  };

  const getUserTypeBadgeColor = (type) => {
    switch (type) {
      case 'jobseeker':
        return '#3b82f6';
      case 'employer':
        return '#8b5cf6';
      case 'admin':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const filteredActions = userActions.filter((action) => {
    const matchesSearch =
      action.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesActionType = filterActionType === 'all' || action.actionType === filterActionType;
    const matchesUserType = filterUserType === 'all' || action.user.type === filterUserType;

    return matchesSearch && matchesActionType && matchesUserType;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (action) => {
    setSelectedAction(action);
    setDetailsOpen(true);
  };

  const handleExport = () => {
    console.log('Exporting user actions...');
  };

  const handleRefresh = () => {
    console.log('Refreshing user actions...');
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1,
          }}
        >
          User Actions
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Monitor and analyze user activities across the platform
        </Typography>
      </Box>

      {/* Stats and Chart */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Stats Cards */}
        <Grid item xs={12} md={8}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={6}>
              <Card
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <UserIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        8,432
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Actions Today
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <Card
                sx={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  color: 'white',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <LoginIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        2,156
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Active Users
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <Card
                sx={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <UploadIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        342
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Applications
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <Card
                sx={{
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: 'white',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '12px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <InterviewIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        156
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Interviews
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Activity Distribution Chart */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              height: '100%',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Activity Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={activityDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {activityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0, 0, 0, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value, entry) => (
                      <span style={{ fontSize: '0.75rem' }}>
                        {value}: {entry.payload.value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Card
        sx={{
          mb: 3,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search user actions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Action Type</InputLabel>
                <Select
                  value={filterActionType}
                  label="Action Type"
                  onChange={(e) => setFilterActionType(e.target.value)}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  <MenuItem value="profile">Profile Updates</MenuItem>
                  <MenuItem value="job">Job Postings</MenuItem>
                  <MenuItem value="interview">Interviews</MenuItem>
                  <MenuItem value="application">Applications</MenuItem>
                  <MenuItem value="resume">Resume Updates</MenuItem>
                  <MenuItem value="search">Job Search</MenuItem>
                  <MenuItem value="message">Messages</MenuItem>
                  <MenuItem value="payment">Payments</MenuItem>
                  <MenuItem value="settings">Settings</MenuItem>
                  <MenuItem value="candidate">Candidate Review</MenuItem>
                  <MenuItem value="report">Reports</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>User Type</InputLabel>
                <Select
                  value={filterUserType}
                  label="User Type"
                  onChange={(e) => setFilterUserType(e.target.value)}
                >
                  <MenuItem value="all">All Users</MenuItem>
                  <MenuItem value="jobseeker">Job Seekers</MenuItem>
                  <MenuItem value="employer">Employers</MenuItem>
                  <MenuItem value="admin">Admins</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={dateRange}
                  label="Time Range"
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  <MenuItem value="today">Today</MenuItem>
                  <MenuItem value="week">This Week</MenuItem>
                  <MenuItem value="month">This Month</MenuItem>
                  <MenuItem value="custom">Custom Range</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={12} md={2}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title="Export Actions">
                  <IconButton
                    onClick={handleExport}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      },
                    }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Refresh">
                  <IconButton
                    onClick={handleRefresh}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      },
                    }}
                  >
                    <RefreshIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Actions Table */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Timestamp</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Action Type</TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredActions
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((action) => (
                  <TableRow
                    key={action.id}
                    sx={{
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {action.timestamp}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {action.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Badge
                          overlap="circular"
                          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                          badgeContent={
                            <Box
                              sx={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                bgcolor: getUserTypeBadgeColor(action.user.type),
                                border: '2px solid #1e293b',
                              }}
                            />
                          }
                        >
                          <Avatar
                            src={action.user.avatar}
                            alt={action.user.name}
                            sx={{ width: 40, height: 40 }}
                          />
                        </Badge>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {action.user.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {action.user.type === 'jobseeker' ? 'Job Seeker' : 'Employer'}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getActionTypeIcon(action.actionType)}
                        label={action.actionType
                          .replace(/_/g, ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                        size="small"
                        sx={{
                          background: `${getActionTypeColor(action.actionType)}20`,
                          color: getActionTypeColor(action.actionType),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {action.action}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {action.description}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {action.duration}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {action.location}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {action.device}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={action.status.toUpperCase()}
                        size="small"
                        sx={{
                          background: 'rgba(16, 185, 129, 0.2)',
                          color: '#10b981',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => handleViewDetails(action)}
                          sx={{
                            color: '#667eea',
                            '&:hover': {
                              background: 'rgba(102, 126, 234, 0.1)',
                            },
                          }}
                        >
                          <ViewIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredActions.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      {/* Details Dialog */}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        {selectedAction && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '12px',
                    background: `${getActionTypeColor(selectedAction.actionType)}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getActionTypeColor(selectedAction.actionType),
                  }}
                >
                  {getActionTypeIcon(selectedAction.actionType)}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {selectedAction.action}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Action ID: {selectedAction.id}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogContent>
              <Grid container spacing={3}>
                {/* Alert Box */}
                <Grid item xs={12}>
                  <Alert severity="info">
                    <Typography variant="body2">{selectedAction.description}</Typography>
                  </Alert>
                </Grid>

                {/* User Information */}
                <Grid item xs={12}>
                  <Card
                    sx={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                      >
                        User Information
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Avatar
                          src={selectedAction.user.avatar}
                          alt={selectedAction.user.name}
                          sx={{ width: 60, height: 60 }}
                        />
                        <Box>
                          <Typography variant="body1" sx={{ fontWeight: 700 }}>
                            {selectedAction.user.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {selectedAction.user.email}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                            <Chip
                              label={
                                selectedAction.user.type === 'jobseeker'
                                  ? 'Job Seeker'
                                  : 'Employer'
                              }
                              size="small"
                              sx={{
                                background: `${getUserTypeBadgeColor(selectedAction.user.type)}20`,
                                color: getUserTypeBadgeColor(selectedAction.user.type),
                                fontWeight: 600,
                                fontSize: '0.7rem',
                              }}
                            />
                            <Chip
                              label={selectedAction.user.id}
                              size="small"
                              sx={{
                                background: 'rgba(107, 114, 128, 0.2)',
                                color: '#6b7280',
                                fontWeight: 600,
                                fontSize: '0.7rem',
                              }}
                            />
                          </Box>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Action Details */}
                <Grid item xs={12}>
                  <Card
                    sx={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                      >
                        Action Details
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Typography variant="caption" color="text.secondary">
                            Timestamp
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                          >
                            {selectedAction.timestamp}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="caption" color="text.secondary">
                            Duration
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedAction.duration}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="caption" color="text.secondary">
                            IP Address
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                          >
                            {selectedAction.ip}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="caption" color="text.secondary">
                            Location
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedAction.location}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="caption" color="text.secondary">
                            Device
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedAction.device}
                          </Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Additional Details */}
                <Grid item xs={12}>
                  <Card
                    sx={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                      >
                        Additional Information
                      </Typography>
                      <Box
                        sx={{
                          background: 'rgba(0, 0, 0, 0.2)',
                          borderRadius: '8px',
                          p: 2,
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                        }}
                      >
                        <pre
                          style={{
                            margin: 0,
                            fontFamily: 'monospace',
                            fontSize: '0.875rem',
                            whiteSpace: 'pre-wrap',
                            wordWrap: 'break-word',
                            color: '#e5e7eb',
                          }}
                        >
                          {JSON.stringify(selectedAction.details, null, 2)}
                        </pre>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </DialogContent>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogActions>
              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                  },
                }}
              >
                Export Details
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default UserActions;