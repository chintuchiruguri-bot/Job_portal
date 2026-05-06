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
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  FileDownload as DownloadIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  PersonOutline as UserIcon,
  AdminPanelSettings as AdminIcon,
  Settings as SystemIcon,
  Security as SecurityIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as SuccessIcon,
} from '@mui/icons-material';

const AllActivity = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [selectedLog, setSelectedLog] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Mock data for all activity logs
  const allLogs = [
    {
      id: 'LOG001',
      timestamp: '2025-01-06 14:30:25',
      category: 'admin',
      user: {
        name: 'Sarah Admin',
        email: 'sarah.admin@company.com',
        avatar: '/avatars/admin1.jpg',
        id: 'ADM001',
      },
      action: 'User Account Modified',
      description: 'Updated user permissions for john.doe@company.com',
      severity: 'info',
      ip: '192.168.1.100',
      location: 'New York, USA',
      device: 'Chrome on Windows',
      status: 'success',
      details: {
        changes: ['Added role: Interviewer', 'Updated department: Engineering'],
        targetUser: 'john.doe@company.com',
        reason: 'Promotion to senior position',
      },
    },
    {
      id: 'LOG002',
      timestamp: '2025-01-06 14:25:18',
      category: 'security',
      user: {
        name: 'System',
        email: 'system@platform.com',
        avatar: null,
        id: 'SYS001',
      },
      action: 'Failed Login Attempt',
      description: 'Multiple failed login attempts detected',
      severity: 'warning',
      ip: '45.142.212.34',
      location: 'Unknown',
      device: 'Firefox on Linux',
      status: 'blocked',
      details: {
        attempts: 5,
        lastAttempt: '2025-01-06 14:25:18',
        targetAccount: 'admin@company.com',
        action: 'Account temporarily locked',
      },
    },
    {
      id: 'LOG003',
      timestamp: '2025-01-06 14:20:45',
      category: 'user',
      user: {
        name: 'John Candidate',
        email: 'john.candidate@email.com',
        avatar: '/avatars/user3.jpg',
        id: 'USR456',
      },
      action: 'Interview Completed',
      description: 'Completed AI interview for Software Engineer position',
      severity: 'success',
      ip: '192.168.1.50',
      location: 'San Francisco, USA',
      device: 'Chrome on MacOS',
      status: 'success',
      details: {
        position: 'Software Engineer',
        company: 'Tech Corp',
        duration: '45 minutes',
        score: '85%',
      },
    },
    {
      id: 'LOG004',
      timestamp: '2025-01-06 14:15:30',
      category: 'system',
      user: {
        name: 'System',
        email: 'system@platform.com',
        avatar: null,
        id: 'SYS001',
      },
      action: 'Backup Completed',
      description: 'Daily database backup completed successfully',
      severity: 'info',
      ip: '127.0.0.1',
      location: 'Server',
      device: 'Automated Task',
      status: 'success',
      details: {
        size: '2.4 GB',
        duration: '12 minutes',
        location: 'AWS S3 Bucket',
        retention: '30 days',
      },
    },
    {
      id: 'LOG005',
      timestamp: '2025-01-06 14:10:15',
      category: 'admin',
      user: {
        name: 'Michael Manager',
        email: 'michael.manager@company.com',
        avatar: '/avatars/admin2.jpg',
        id: 'ADM002',
      },
      action: 'Report Generated',
      description: 'Generated monthly analytics report',
      severity: 'info',
      ip: '192.168.1.105',
      location: 'London, UK',
      device: 'Safari on MacOS',
      status: 'success',
      details: {
        reportType: 'Monthly Analytics',
        period: 'December 2024',
        format: 'PDF',
        recipients: 3,
      },
    },
    {
      id: 'LOG006',
      timestamp: '2025-01-06 14:05:42',
      category: 'security',
      user: {
        name: 'System',
        email: 'system@platform.com',
        avatar: null,
        id: 'SYS001',
      },
      action: 'Suspicious Activity Detected',
      description: 'Unusual API request pattern detected',
      severity: 'critical',
      ip: '78.143.45.67',
      location: 'Russia',
      device: 'Python Script',
      status: 'blocked',
      details: {
        pattern: 'Rapid API calls',
        requests: 500,
        timeframe: '5 minutes',
        action: 'IP blocked automatically',
      },
    },
    {
      id: 'LOG007',
      timestamp: '2025-01-06 14:00:28',
      category: 'user',
      user: {
        name: 'Emma Recruiter',
        email: 'emma.recruiter@company.com',
        avatar: '/avatars/user4.jpg',
        id: 'USR789',
      },
      action: 'Job Posted',
      description: 'Published new job listing for Senior Developer',
      severity: 'success',
      ip: '192.168.1.75',
      location: 'Boston, USA',
      device: 'Chrome on Windows',
      status: 'success',
      details: {
        position: 'Senior Developer',
        department: 'Engineering',
        location: 'Remote',
        salary: '$120k-$150k',
      },
    },
    {
      id: 'LOG008',
      timestamp: '2025-01-06 13:55:10',
      category: 'system',
      user: {
        name: 'System',
        email: 'system@platform.com',
        avatar: null,
        id: 'SYS001',
      },
      action: 'System Update',
      description: 'Platform updated to version 2.5.3',
      severity: 'info',
      ip: '127.0.0.1',
      location: 'Server',
      device: 'Automated Deployment',
      status: 'success',
      details: {
        version: '2.5.3',
        changes: ['Bug fixes', 'Performance improvements', 'New features'],
        downtime: '2 minutes',
      },
    },
    {
      id: 'LOG009',
      timestamp: '2025-01-06 13:50:33',
      category: 'admin',
      user: {
        name: 'Sarah Admin',
        email: 'sarah.admin@company.com',
        avatar: '/avatars/admin1.jpg',
        id: 'ADM001',
      },
      action: 'Settings Changed',
      description: 'Updated platform security settings',
      severity: 'warning',
      ip: '192.168.1.100',
      location: 'New York, USA',
      device: 'Chrome on Windows',
      status: 'success',
      details: {
        settings: [
          'Enabled 2FA requirement',
          'Updated password policy',
          'Changed session timeout',
        ],
        previousValues: 'Stored for audit',
      },
    },
    {
      id: 'LOG010',
      timestamp: '2025-01-06 13:45:20',
      category: 'user',
      user: {
        name: 'David User',
        email: 'david.user@email.com',
        avatar: '/avatars/user5.jpg',
        id: 'USR101',
      },
      action: 'Profile Updated',
      description: 'Updated personal information and resume',
      severity: 'success',
      ip: '192.168.1.120',
      location: 'Chicago, USA',
      device: 'Mobile App on iOS',
      status: 'success',
      details: {
        changes: ['Updated resume', 'Added new skills', 'Changed profile picture'],
        completeness: '95%',
      },
    },
    {
      id: 'LOG011',
      timestamp: '2025-01-06 13:40:15',
      category: 'security',
      user: {
        name: 'System',
        email: 'system@platform.com',
        avatar: null,
        id: 'SYS001',
      },
      action: 'Certificate Renewal',
      description: 'SSL certificate renewed successfully',
      severity: 'info',
      ip: '127.0.0.1',
      location: 'Server',
      device: 'Automated Task',
      status: 'success',
      details: {
        domain: 'platform.com',
        provider: "Let's Encrypt",
        expiry: '2025-04-06',
        autoRenewal: 'Enabled',
      },
    },
    {
      id: 'LOG012',
      timestamp: '2025-01-06 13:35:08',
      category: 'admin',
      user: {
        name: 'Michael Manager',
        email: 'michael.manager@company.com',
        avatar: '/avatars/admin2.jpg',
        id: 'ADM002',
      },
      action: 'User Deleted',
      description: 'Permanently deleted inactive user account',
      severity: 'critical',
      ip: '192.168.1.105',
      location: 'London, UK',
      device: 'Safari on MacOS',
      status: 'success',
      details: {
        user: 'inactive.user@email.com',
        reason: 'Account inactive for 2 years',
        dataDeleted: 'All personal data removed',
        gdprCompliant: true,
      },
    },
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'admin':
        return <AdminIcon fontSize="small" />;
      case 'user':
        return <UserIcon fontSize="small" />;
      case 'system':
        return <SystemIcon fontSize="small" />;
      case 'security':
        return <SecurityIcon fontSize="small" />;
      default:
        return <InfoIcon fontSize="small" />;
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'success':
        return <SuccessIcon fontSize="small" sx={{ color: '#10b981' }} />;
      case 'info':
        return <InfoIcon fontSize="small" sx={{ color: '#3b82f6' }} />;
      case 'warning':
        return <WarningIcon fontSize="small" sx={{ color: '#f59e0b' }} />;
      case 'critical':
        return <ErrorIcon fontSize="small" sx={{ color: '#ef4444' }} />;
      default:
        return <InfoIcon fontSize="small" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'success':
        return '#10b981';
      case 'info':
        return '#3b82f6';
      case 'warning':
        return '#f59e0b';
      case 'critical':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'admin':
        return '#8b5cf6';
      case 'user':
        return '#3b82f6';
      case 'system':
        return '#6366f1';
      case 'security':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const filteredLogs = allLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = filterCategory === 'all' || log.category === filterCategory;
    const matchesSeverity = filterSeverity === 'all' || log.severity === filterSeverity;

    return matchesSearch && matchesCategory && matchesSeverity;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (log) => {
    setSelectedLog(log);
    setDetailsOpen(true);
  };

  const handleExport = () => {
    console.log('Exporting logs...');
  };

  const handleRefresh = () => {
    console.log('Refreshing logs...');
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
          All Activity Logs
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Comprehensive view of all system activities and events
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                12,543
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Total Events Today
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                3,421
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                User Actions
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                156
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Security Events
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: 'white',
            }}
          >
            <CardContent>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                23
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Critical Alerts
              </Typography>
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
                placeholder="Search logs..."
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
                <InputLabel>Category</InputLabel>
                <Select
                  value={filterCategory}
                  label="Category"
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  <MenuItem value="admin">Admin Actions</MenuItem>
                  <MenuItem value="user">User Actions</MenuItem>
                  <MenuItem value="system">System Events</MenuItem>
                  <MenuItem value="security">Security Events</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Severity</InputLabel>
                <Select
                  value={filterSeverity}
                  label="Severity"
                  onChange={(e) => setFilterSeverity(e.target.value)}
                >
                  <MenuItem value="all">All Severities</MenuItem>
                  <MenuItem value="success">Success</MenuItem>
                  <MenuItem value="info">Info</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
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
                <Tooltip title="Export Logs">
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

      {/* Logs Table */}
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
                <TableCell>Category</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Severity</TableCell>
                <TableCell>IP Address</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLogs
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((log) => (
                  <TableRow
                    key={log.id}
                    sx={{
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {log.timestamp}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getCategoryIcon(log.category)}
                        label={log.category.toUpperCase()}
                        size="small"
                        sx={{
                          background: `${getCategoryColor(log.category)}20`,
                          color: getCategoryColor(log.category),
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {log.user.avatar ? (
                          <Avatar
                            src={log.user.avatar}
                            alt={log.user.name}
                            sx={{ width: 32, height: 32 }}
                          />
                        ) : (
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#667eea' }}>
                            {log.user.name.charAt(0)}
                          </Avatar>
                        )}
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {log.user.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {log.user.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {log.action}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {log.description}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getSeverityIcon(log.severity)}
                        label={log.severity.toUpperCase()}
                        size="small"
                        sx={{
                          background: `${getSeverityColor(log.severity)}20`,
                          color: getSeverityColor(log.severity),
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {log.ip}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {log.location}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={log.status.toUpperCase()}
                        size="small"
                        sx={{
                          background:
                            log.status === 'success'
                              ? 'rgba(16, 185, 129, 0.2)'
                              : 'rgba(239, 68, 68, 0.2)',
                          color: log.status === 'success' ? '#10b981' : '#ef4444',
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => handleViewDetails(log)}
                          sx={{
                            color: '#667eea',
                            '&:hover': {
                              background: 'rgba(102, 126, 234, 0.1)',
                            },
                          }}
                        >
                          <ViewIcon />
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
          count={filteredLogs.length}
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
        {selectedLog && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '12px',
                    background: `${getCategoryColor(selectedLog.category)}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getCategoryColor(selectedLog.category),
                  }}
                >
                  {getCategoryIcon(selectedLog.category)}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {selectedLog.action}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Log ID: {selectedLog.id}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogContent>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    <Typography variant="body2">{selectedLog.description}</Typography>
                  </Alert>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Timestamp
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                    {selectedLog.timestamp}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Category
                  </Typography>
                  <Box>
                    <Chip
                      icon={getCategoryIcon(selectedLog.category)}
                      label={selectedLog.category.toUpperCase()}
                      size="small"
                      sx={{
                        background: `${getCategoryColor(selectedLog.category)}20`,
                        color: getCategoryColor(selectedLog.category),
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    User
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {selectedLog.user.avatar ? (
                      <Avatar src={selectedLog.user.avatar} alt={selectedLog.user.name} />
                    ) : (
                      <Avatar sx={{ bgcolor: '#667eea' }}>
                        {selectedLog.user.name.charAt(0)}
                      </Avatar>
                    )}
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {selectedLog.user.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedLog.user.email}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Severity
                  </Typography>
                  <Box>
                    <Chip
                      icon={getSeverityIcon(selectedLog.severity)}
                      label={selectedLog.severity.toUpperCase()}
                      size="small"
                      sx={{
                        background: `${getSeverityColor(selectedLog.severity)}20`,
                        color: getSeverityColor(selectedLog.severity),
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    IP Address
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                    {selectedLog.ip}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Location
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {selectedLog.location}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Device
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {selectedLog.device}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                    Status
                  </Typography>
                  <Chip
                    label={selectedLog.status.toUpperCase()}
                    size="small"
                    sx={{
                      background:
                        selectedLog.status === 'success'
                          ? 'rgba(16, 185, 129, 0.2)'
                          : 'rgba(239, 68, 68, 0.2)',
                      color: selectedLog.status === 'success' ? '#10b981' : '#ef4444',
                      fontWeight: 600,
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', my: 2 }} />
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                  >
                    Additional Details
                  </Typography>
                  <Box
                    sx={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: '8px',
                      p: 2,
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <pre
                      style={{
                        margin: 0,
                        fontFamily: 'monospace',
                        fontSize: '0.875rem',
                        whiteSpace: 'pre-wrap',
                        wordWrap: 'break-word',
                      }}
                    >
                      {JSON.stringify(selectedLog.details, null, 2)}
                    </pre>
                  </Box>
                </Grid>
              </Grid>
            </DialogContent>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogActions>
              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
              <Button
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                  },
                }}
              >
                Export Log
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default AllActivity;