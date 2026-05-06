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
  Paper,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Storage as StorageIcon,
  Schedule as ScheduleIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  FileDownload as DownloadIcon,
  Refresh as RefreshIcon,
  Security as SecurityIcon,
  Policy as PolicyIcon,
  Archive as ArchiveIcon,
  DeleteForever as PurgeIcon,
  Verified as VerifiedIcon,
  Timer as TimerIcon,
  Category as CategoryIcon,
  Description as DocumentIcon,
} from '@mui/icons-material';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const Policies = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  // Policy distribution data
  const policyDistribution = [
    { name: 'User Data', value: 8, color: '#667eea' },
    { name: 'Interview Records', value: 5, color: '#3b82f6' },
    { name: 'Financial', value: 4, color: '#10b981' },
    { name: 'Audit Logs', value: 3, color: '#f59e0b' },
    { name: 'System Data', value: 6, color: '#ec4899' },
  ];

  // Retention timeline data
  const retentionTimeline = [
    { period: '30 Days', policies: 5 },
    { period: '90 Days', policies: 8 },
    { period: '1 Year', policies: 6 },
    { period: '2 Years', policies: 4 },
    { period: '5 Years', policies: 3 },
  ];

  // Mock data for retention policies
  const retentionPolicies = [
    {
      id: 'POL-001',
      name: 'User Account Data Retention',
      description: 'Standard retention policy for user account information',
      category: 'user_data',
      dataTypes: [
        'Personal Information',
        'Contact Details',
        'Profile Data',
        'Authentication History',
      ],
      retentionPeriod: '7 years',
      retentionDays: 2555,
      afterEvent: 'Account deletion',
      autoDelete: true,
      archiveBeforeDelete: true,
      archivePeriod: '30 days before deletion',
      status: 'active',
      compliance: ['GDPR', 'CCPA', 'SOC2'],
      createdBy: 'Sarah Wilson',
      createdDate: '2024-01-15',
      lastModified: '2024-12-20',
      affectedRecords: 125450,
      applicableRegions: ['EU', 'US', 'UK', 'Global'],
      legalBasis: 'Legal obligation, Legitimate interest',
      exceptions: ['Legal hold', 'Active disputes'],
      automaticReview: true,
      reviewInterval: '6 months',
      nextReview: '2025-06-15',
    },
    {
      id: 'POL-002',
      name: 'Interview Recording Retention',
      description: 'Retention policy for AI interview video and audio recordings',
      category: 'interview_records',
      dataTypes: [
        'Video Recordings',
        'Audio Recordings',
        'Transcripts',
        'AI Analysis Results',
        'Performance Metrics',
      ],
      retentionPeriod: '2 years',
      retentionDays: 730,
      afterEvent: 'Interview completion',
      autoDelete: true,
      archiveBeforeDelete: true,
      archivePeriod: '60 days before deletion',
      status: 'active',
      compliance: ['GDPR', 'Employment Law', 'Data Protection Act'],
      createdBy: 'Michael Chen',
      createdDate: '2024-02-10',
      lastModified: '2025-01-05',
      affectedRecords: 45678,
      applicableRegions: ['EU', 'US', 'UK'],
      legalBasis: 'Contractual necessity, Legitimate interest',
      exceptions: ['Candidate request', 'Dispute resolution'],
      automaticReview: true,
      reviewInterval: '3 months',
      nextReview: '2025-04-05',
    },
    {
      id: 'POL-003',
      name: 'Payment Transaction Records',
      description: 'Financial transaction and payment history retention',
      category: 'financial',
      dataTypes: [
        'Payment Records',
        'Invoice Data',
        'Subscription History',
        'Refund Records',
        'Tax Documents',
      ],
      retentionPeriod: '10 years',
      retentionDays: 3650,
      afterEvent: 'Transaction date',
      autoDelete: false,
      archiveBeforeDelete: true,
      archivePeriod: '90 days before deletion',
      status: 'active',
      compliance: ['SOX', 'Tax Regulations', 'PCI-DSS'],
      createdBy: 'Emily Rodriguez',
      createdDate: '2024-01-05',
      lastModified: '2024-11-15',
      affectedRecords: 234567,
      applicableRegions: ['Global'],
      legalBasis: 'Legal obligation',
      exceptions: ['None - Legal requirement'],
      automaticReview: true,
      reviewInterval: '12 months',
      nextReview: '2025-11-15',
    },
    {
      id: 'POL-004',
      name: 'Job Application Data',
      description: 'Retention policy for job applications and candidate data',
      category: 'user_data',
      dataTypes: [
        'Resumes/CVs',
        'Cover Letters',
        'Application Forms',
        'Supporting Documents',
        'Candidate Communications',
      ],
      retentionPeriod: '1 year',
      retentionDays: 365,
      afterEvent: 'Application rejection or position filled',
      autoDelete: true,
      archiveBeforeDelete: true,
      archivePeriod: '30 days before deletion',
      status: 'active',
      compliance: ['GDPR', 'EEOC', 'Employment Law'],
      createdBy: 'David Kumar',
      createdDate: '2024-03-20',
      lastModified: '2024-12-10',
      affectedRecords: 89234,
      applicableRegions: ['EU', 'US'],
      legalBasis: 'Consent, Legitimate interest',
      exceptions: ['Candidate consent for future roles'],
      automaticReview: true,
      reviewInterval: '6 months',
      nextReview: '2025-06-10',
    },
    {
      id: 'POL-005',
      name: 'Audit Log Retention',
      description: 'Security and system audit log retention policy',
      category: 'audit_logs',
      dataTypes: [
        'System Logs',
        'Security Events',
        'Admin Actions',
        'User Activities',
        'API Access Logs',
      ],
      retentionPeriod: '3 years',
      retentionDays: 1095,
      afterEvent: 'Log creation',
      autoDelete: true,
      archiveBeforeDelete: true,
      archivePeriod: '180 days before deletion',
      status: 'active',
      compliance: ['SOC2', 'ISO 27001', 'GDPR'],
      createdBy: 'Sarah Wilson',
      createdDate: '2024-01-10',
      lastModified: '2024-10-25',
      affectedRecords: 5678901,
      applicableRegions: ['Global'],
      legalBasis: 'Legal obligation, Security requirements',
      exceptions: ['Security incidents', 'Legal proceedings'],
      automaticReview: true,
      reviewInterval: '6 months',
      nextReview: '2025-04-25',
    },
    {
      id: 'POL-006',
      name: 'Email Communications',
      description: 'Retention policy for platform email communications',
      category: 'communication',
      dataTypes: [
        'User Emails',
        'System Notifications',
        'Marketing Communications',
        'Support Tickets',
      ],
      retentionPeriod: '90 days',
      retentionDays: 90,
      afterEvent: 'Email sent/received',
      autoDelete: true,
      archiveBeforeDelete: false,
      archivePeriod: null,
      status: 'active',
      compliance: ['GDPR', 'CAN-SPAM'],
      createdBy: 'Michael Chen',
      createdDate: '2024-02-15',
      lastModified: '2024-12-01',
      affectedRecords: 1234567,
      applicableRegions: ['EU', 'US'],
      legalBasis: 'Legitimate interest',
      exceptions: ['User complaints', 'Legal holds'],
      automaticReview: true,
      reviewInterval: '3 months',
      nextReview: '2025-03-01',
    },
    {
      id: 'POL-007',
      name: 'Temporary Session Data',
      description: 'Short-term retention for session and cache data',
      category: 'system_data',
      dataTypes: [
        'Session Tokens',
        'Cache Data',
        'Temporary Files',
        'Search History',
      ],
      retentionPeriod: '30 days',
      retentionDays: 30,
      afterEvent: 'Session end',
      autoDelete: true,
      archiveBeforeDelete: false,
      archivePeriod: null,
      status: 'active',
      compliance: ['GDPR', 'Privacy Policy'],
      createdBy: 'Emily Rodriguez',
      createdDate: '2024-01-20',
      lastModified: '2024-09-15',
      affectedRecords: 8901234,
      applicableRegions: ['Global'],
      legalBasis: 'Technical necessity',
      exceptions: ['None'],
      automaticReview: false,
      reviewInterval: null,
      nextReview: null,
    },
    {
      id: 'POL-008',
      name: 'Backup Data Retention',
      description: 'Retention policy for system backups and snapshots',
      category: 'system_data',
      dataTypes: [
        'Database Backups',
        'File Backups',
        'System Snapshots',
        'Configuration Backups',
      ],
      retentionPeriod: '1 year',
      retentionDays: 365,
      afterEvent: 'Backup creation',
      autoDelete: true,
      archiveBeforeDelete: false,
      archivePeriod: null,
      status: 'active',
      compliance: ['SOC2', 'ISO 27001', 'Disaster Recovery'],
      createdBy: 'David Kumar',
      createdDate: '2024-01-08',
      lastModified: '2024-11-20',
      affectedRecords: 0,
      applicableRegions: ['Global'],
      legalBasis: 'Business continuity',
      exceptions: ['Critical backups'],
      automaticReview: true,
      reviewInterval: '6 months',
      nextReview: '2025-05-20',
    },
    {
      id: 'POL-009',
      name: 'Marketing Analytics Data',
      description: 'Retention for marketing and analytics tracking data',
      category: 'analytics',
      dataTypes: [
        'Page Views',
        'Click Data',
        'User Behavior',
        'Conversion Metrics',
        'A/B Test Results',
      ],
      retentionPeriod: '2 years',
      retentionDays: 730,
      afterEvent: 'Data collection',
      autoDelete: true,
      archiveBeforeDelete: true,
      archivePeriod: '90 days before deletion',
      status: 'active',
      compliance: ['GDPR', 'ePrivacy Directive'],
      createdBy: 'Sarah Wilson',
      createdDate: '2024-03-01',
      lastModified: '2024-12-15',
      affectedRecords: 3456789,
      applicableRegions: ['EU', 'US'],
      legalBasis: 'Consent, Legitimate interest',
      exceptions: ['User opt-out'],
      automaticReview: true,
      reviewInterval: '6 months',
      nextReview: '2025-06-15',
    },
    {
      id: 'POL-010',
      name: 'Deleted Account Data',
      description: 'Grace period retention for deleted user accounts',
      category: 'user_data',
      dataTypes: [
        'Deleted Profiles',
        'Account Recovery Data',
        'Final State Snapshot',
      ],
      retentionPeriod: '30 days',
      retentionDays: 30,
      afterEvent: 'Account deletion request',
      autoDelete: true,
      archiveBeforeDelete: false,
      archivePeriod: null,
      status: 'active',
      compliance: ['GDPR Right to Erasure'],
      createdBy: 'Michael Chen',
      createdDate: '2024-02-20',
      lastModified: '2024-10-10',
      affectedRecords: 5678,
      applicableRegions: ['EU', 'Global'],
      legalBasis: 'Grace period for account recovery',
      exceptions: ['Legal hold', 'Unresolved disputes'],
      automaticReview: true,
      reviewInterval: '3 months',
      nextReview: '2025-01-10',
    },
    {
      id: 'POL-011',
      name: 'Contract Documents',
      description: 'Retention policy for employment contracts and agreements',
      category: 'legal',
      dataTypes: [
        'Employment Contracts',
        'NDAs',
        'Service Agreements',
        'Amendment Documents',
      ],
      retentionPeriod: '7 years',
      retentionDays: 2555,
      afterEvent: 'Contract termination',
      autoDelete: false,
      archiveBeforeDelete: true,
      archivePeriod: '1 year before deletion',
      status: 'active',
      compliance: ['Employment Law', 'Contract Law'],
      createdBy: 'Emily Rodriguez',
      createdDate: '2024-01-12',
      lastModified: '2024-08-30',
      affectedRecords: 12345,
      applicableRegions: ['Global'],
      legalBasis: 'Legal obligation',
      exceptions: ['Active contracts'],
      automaticReview: true,
      reviewInterval: '12 months',
      nextReview: '2025-08-30',
    },
    {
      id: 'POL-012',
      name: 'Incident Response Data',
      description: 'Security incident and response documentation retention',
      category: 'security',
      dataTypes: [
        'Incident Reports',
        'Investigation Records',
        'Response Actions',
        'Post-Mortem Analysis',
      ],
      retentionPeriod: '5 years',
      retentionDays: 1825,
      afterEvent: 'Incident closure',
      autoDelete: false,
      archiveBeforeDelete: true,
      archivePeriod: '1 year before deletion',
      status: 'active',
      compliance: ['SOC2', 'ISO 27001', 'Incident Response'],
      createdBy: 'David Kumar',
      createdDate: '2024-01-18',
      lastModified: '2024-09-25',
      affectedRecords: 234,
      applicableRegions: ['Global'],
      legalBasis: 'Security compliance',
      exceptions: ['Ongoing investigations'],
      automaticReview: true,
      reviewInterval: '6 months',
      nextReview: '2025-03-25',
    },
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'user_data':
        return '#667eea';
      case 'interview_records':
        return '#3b82f6';
      case 'financial':
        return '#10b981';
      case 'audit_logs':
        return '#f59e0b';
      case 'communication':
        return '#ec4899';
      case 'system_data':
        return '#8b5cf6';
      case 'analytics':
        return '#06b6d4';
      case 'legal':
        return '#14b8a6';
      case 'security':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'user_data':
        return <StorageIcon fontSize="small" />;
      case 'interview_records':
        return <ArchiveIcon fontSize="small" />;
      case 'financial':
        return <DocumentIcon fontSize="small" />;
      case 'audit_logs':
        return <SecurityIcon fontSize="small" />;
      case 'communication':
        return <InfoIcon fontSize="small" />;
      case 'system_data':
        return <CategoryIcon fontSize="small" />;
      case 'analytics':
        return <TimerIcon fontSize="small" />;
      case 'legal':
        return <PolicyIcon fontSize="small" />;
      case 'security':
        return <WarningIcon fontSize="small" />;
      default:
        return <StorageIcon fontSize="small" />;
    }
  };

  const filteredPolicies = retentionPolicies.filter((policy) => {
    const matchesSearch =
      policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      policy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      policy.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      policy.dataTypes.some((type) => type.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filterStatus === 'all' || policy.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || policy.category === filterCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (policy) => {
    setSelectedPolicy(policy);
    setDetailsOpen(true);
  };

  const handleEdit = (policy) => {
    setSelectedPolicy(policy);
    setEditOpen(true);
  };

  const handleDelete = (policy) => {
    console.log('Delete policy:', policy.id);
  };

  const handleExport = () => {
    console.log('Exporting retention policies...');
  };

  const handleRefresh = () => {
    console.log('Refreshing policies...');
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
          Data Retention Policies
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage data retention policies and compliance requirements
        </Typography>
      </Box>

      {/* Stats and Charts */}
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
                      <PolicyIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        26
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Active Policies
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
                      <VerifiedIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        100%
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Compliance Rate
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
                      <StorageIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        12.4M
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Managed Records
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
                      <ScheduleIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        8
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Upcoming Reviews
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Policy Distribution Pie Chart */}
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
                Policy Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={policyDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {policyDistribution.map((entry, index) => (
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

      {/* Retention Timeline Chart */}
      <Card
        sx={{
          mb: 3,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Retention Period Distribution
          </Typography>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={retentionTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="period" stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="policies" fill="#667eea" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Filters and Actions */}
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
                placeholder="Search policies..."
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
                <InputLabel>Status</InputLabel>
                <Select
                  value={filterStatus}
                  label="Status"
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
                </Select>
              </FormControl>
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
                  <MenuItem value="user_data">User Data</MenuItem>
                  <MenuItem value="interview_records">Interview Records</MenuItem>
                  <MenuItem value="financial">Financial</MenuItem>
                  <MenuItem value="audit_logs">Audit Logs</MenuItem>
                  <MenuItem value="communication">Communication</MenuItem>
                  <MenuItem value="system_data">System Data</MenuItem>
                  <MenuItem value="analytics">Analytics</MenuItem>
                  <MenuItem value="legal">Legal</MenuItem>
                  <MenuItem value="security">Security</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={12} md={4}>
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                <Tooltip title="Add Policy">
                  <IconButton
                    onClick={() => setAddOpen(true)}
                    sx={{
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                      },
                    }}
                  >
                    <AddIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Export Policies">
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

      {/* Policies Table */}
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
                <TableCell>Policy ID</TableCell>
                <TableCell>Policy Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Retention Period</TableCell>
                <TableCell>Auto Delete</TableCell>
                <TableCell>Affected Records</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredPolicies
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((policy) => (
                  <TableRow
                    key={policy.id}
                    sx={{
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                        {policy.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {policy.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {policy.description}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getCategoryIcon(policy.category)}
                        label={policy.category
                          .replace(/_/g, ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                        size="small"
                        sx={{
                          background: `${getCategoryColor(policy.category)}20`,
                          color: getCategoryColor(policy.category),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {policy.retentionPeriod}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ({policy.retentionDays} days)
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={policy.autoDelete ? <CheckIcon fontSize="small" /> : <CloseIcon fontSize="small" />}
                        label={policy.autoDelete ? 'YES' : 'NO'}
                        size="small"
                        sx={{
                          background: policy.autoDelete
                            ? 'rgba(16, 185, 129, 0.2)'
                            : 'rgba(239, 68, 68, 0.2)',
                          color: policy.autoDelete ? '#10b981' : '#ef4444',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {policy.affectedRecords.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={policy.status.toUpperCase()}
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
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewDetails(policy)}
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
                        <Tooltip title="Edit Policy">
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(policy)}
                            sx={{
                              color: '#3b82f6',
                              '&:hover': {
                                background: 'rgba(59, 130, 246, 0.1)',
                              },
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Policy">
                          <IconButton
                            size="small"
                            onClick={() => handleDelete(policy)}
                            sx={{
                              color: '#ef4444',
                              '&:hover': {
                                background: 'rgba(239, 68, 68, 0.1)',
                              },
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredPolicies.length}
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
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        {selectedPolicy && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '12px',
                    background: `${getCategoryColor(selectedPolicy.category)}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getCategoryColor(selectedPolicy.category),
                  }}
                >
                  {getCategoryIcon(selectedPolicy.category)}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {selectedPolicy.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Policy ID: {selectedPolicy.id}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogContent>
              <Grid container spacing={3}>
                {/* Policy Overview */}
                <Grid item xs={12}>
                  <Alert severity="info">
                    <Typography variant="body2">{selectedPolicy.description}</Typography>
                  </Alert>
                </Grid>

                {/* Basic Information */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Policy Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Category
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={getCategoryIcon(selectedPolicy.category)}
                            label={selectedPolicy.category
                              .replace(/_/g, ' ')
                              .replace(/\b\w/g, (l) => l.toUpperCase())}
                            size="small"
                            sx={{
                              background: `${getCategoryColor(selectedPolicy.category)}20`,
                              color: getCategoryColor(selectedPolicy.category),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Retention Period
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedPolicy.retentionPeriod}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Retention Days
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedPolicy.retentionDays} days
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          After Event
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedPolicy.afterEvent}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Auto Delete
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={
                              selectedPolicy.autoDelete ? (
                                <CheckIcon fontSize="small" />
                              ) : (
                                <CloseIcon fontSize="small" />
                              )
                            }
                            label={selectedPolicy.autoDelete ? 'ENABLED' : 'DISABLED'}
                            size="small"
                            sx={{
                              background: selectedPolicy.autoDelete
                                ? 'rgba(16, 185, 129, 0.2)'
                                : 'rgba(239, 68, 68, 0.2)',
                              color: selectedPolicy.autoDelete ? '#10b981' : '#ef4444',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Archive Before Delete
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={
                              selectedPolicy.archiveBeforeDelete ? (
                                <CheckIcon fontSize="small" />
                              ) : (
                                <CloseIcon fontSize="small" />
                              )
                            }
                            label={selectedPolicy.archiveBeforeDelete ? 'YES' : 'NO'}
                            size="small"
                            sx={{
                              background: selectedPolicy.archiveBeforeDelete
                                ? 'rgba(16, 185, 129, 0.2)'
                                : 'rgba(107, 114, 128, 0.2)',
                              color: selectedPolicy.archiveBeforeDelete ? '#10b981' : '#6b7280',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      {selectedPolicy.archivePeriod && (
                        <Grid item xs={12}>
                          <Typography variant="caption" color="text.secondary">
                            Archive Period
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedPolicy.archivePeriod}
                          </Typography>
                        </Grid>
                      )}
                    </Grid>
                  </Paper>
                </Grid>

                {/* Statistics */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Policy Statistics
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Affected Records
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#667eea' }}>
                          {selectedPolicy.affectedRecords.toLocaleString()}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Created By
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedPolicy.createdBy}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Created Date
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedPolicy.createdDate}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Last Modified
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedPolicy.lastModified}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Status
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedPolicy.status.toUpperCase()}
                            size="small"
                            sx={{
                              background: 'rgba(16, 185, 129, 0.2)',
                              color: '#10b981',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Data Types */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Data Types Covered
                    </Typography>
                    <List dense>
                      {selectedPolicy.dataTypes.map((type, index) => (
                        <ListItem key={index}>
                          <ListItemIcon sx={{ minWidth: 35 }}>
                            <CheckIcon sx={{ color: '#10b981' }} fontSize="small" />
                          </ListItemIcon>
                          <ListItemText
                            primary={type}
                            primaryTypographyProps={{
                              variant: 'body2',
                              fontWeight: 600,
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Paper>
                </Grid>

                {/* Compliance */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Compliance Standards
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedPolicy.compliance.map((standard, index) => (
                        <Chip
                          key={index}
                          icon={<VerifiedIcon fontSize="small" />}
                          label={standard}
                          size="small"
                          sx={{
                            background: 'rgba(16, 185, 129, 0.2)',
                            color: '#10b981',
                            fontWeight: 600,
                          }}
                        />
                      ))}
                    </Box>
                  </Paper>
                </Grid>

                {/* Applicable Regions */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Applicable Regions
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedPolicy.applicableRegions.map((region, index) => (
                        <Chip
                          key={index}
                          label={region}
                          size="small"
                          sx={{
                            background: 'rgba(59, 130, 246, 0.2)',
                            color: '#3b82f6',
                            fontWeight: 600,
                          }}
                        />
                      ))}
                    </Box>
                  </Paper>
                </Grid>

                {/* Legal Basis */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#667eea' }}
                    >
                      Legal Basis
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {selectedPolicy.legalBasis}
                    </Typography>
                  </Paper>
                </Grid>

                {/* Exceptions */}
                <Grid item xs={12}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(245, 158, 11, 0.1)',
                      border: '1px solid rgba(245, 158, 11, 0.2)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#f59e0b' }}
                    >
                      Exceptions & Special Cases
                    </Typography>
                    <List dense>
                      {selectedPolicy.exceptions.map((exception, index) => (
                        <ListItem key={index}>
                          <ListItemIcon sx={{ minWidth: 35 }}>
                            <WarningIcon sx={{ color: '#f59e0b' }} fontSize="small" />
                          </ListItemIcon>
                          <ListItemText
                            primary={exception}
                            primaryTypographyProps={{
                              variant: 'body2',
                              fontWeight: 600,
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Paper>
                </Grid>

                {/* Review Schedule */}
                {selectedPolicy.automaticReview && (
                  <Grid item xs={12}>
                    <Paper
                      sx={{
                        p: 2,
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.2)',
                      }}
                    >
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 700, mb: 2, color: '#10b981' }}
                      >
                        Automatic Review Schedule
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={4}>
                          <Typography variant="caption" color="text.secondary">
                            Review Interval
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Every {selectedPolicy.reviewInterval}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Typography variant="caption" color="text.secondary">
                            Next Review Date
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {selectedPolicy.nextReview}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Typography variant="caption" color="text.secondary">
                            Auto Review Enabled
                          </Typography>
                          <Box sx={{ mt: 0.5 }}>
                            <Chip
                              icon={<CheckIcon fontSize="small" />}
                              label="YES"
                              size="small"
                              sx={{
                                background: 'rgba(16, 185, 129, 0.2)',
                                color: '#10b981',
                                fontWeight: 600,
                              }}
                            />
                          </Box>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogActions>
              <Button onClick={() => setDetailsOpen(false)}>Close</Button>
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => {
                  setDetailsOpen(false);
                  setEditOpen(true);
                }}
                sx={{ mr: 1 }}
              >
                Edit Policy
              </Button>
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
                Export Policy
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Policies;