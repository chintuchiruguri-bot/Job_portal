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
  Paper,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  FileDownload as DownloadIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  Settings as SettingsIcon,
  Storage as StorageIcon,
  CloudUpload as BackupIcon,
  CloudDownload as RestoreIcon,
  Update as UpdateIcon,
  Code as CodeIcon,
  DataObject as DatabaseIcon,
  Speed as PerformanceIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  CheckCircle as SuccessIcon,
  Memory as MemoryIcon,
  Dns as ServerIcon,
  Security as SecurityIcon,
  Schedule as CronIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const SystemEvents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterEventType, setFilterEventType] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // System health data for charts
  const systemHealthData = [
    { time: '00:00', cpu: 45, memory: 62, disk: 55 },
    { time: '04:00', cpu: 38, memory: 58, disk: 56 },
    { time: '08:00', cpu: 72, memory: 75, disk: 58 },
    { time: '12:00', cpu: 85, memory: 82, disk: 60 },
    { time: '16:00', cpu: 68, memory: 71, disk: 62 },
    { time: '20:00', cpu: 52, memory: 65, disk: 63 },
  ];

  // Mock data for system events
  const systemEvents = [
    {
      id: 'SYS-EVT-001',
      timestamp: '2025-01-06 15:45:30',
      eventType: 'backup',
      event: 'Database Backup Completed',
      description: 'Daily automated database backup completed successfully',
      severity: 'info',
      component: 'Backup Service',
      details: {
        backupId: 'BKP-2025-01-06-001',
        size: '2.4 GB',
        duration: '12 minutes',
        destination: 'AWS S3: s3://backups/db/2025-01-06/',
        tables: 42,
        records: 1245678,
        compression: 'gzip',
        retention: '30 days',
        type: 'Full Backup',
      },
      impact: 'none',
      status: 'completed',
      resolution: null,
    },
    {
      id: 'SYS-EVT-002',
      timestamp: '2025-01-06 15:30:15',
      eventType: 'update',
      event: 'System Update Applied',
      description: 'Platform updated to version 2.5.4 with security patches',
      severity: 'warning',
      component: 'Update Manager',
      details: {
        version: '2.5.4',
        previousVersion: '2.5.3',
        updateType: 'Security Patch',
        changesApplied: [
          'Fixed authentication vulnerability',
          'Updated SSL certificates',
          'Patched database injection flaw',
          'Improved rate limiting',
        ],
        downtime: '2 minutes',
        affectedServices: ['Auth Service', 'API Gateway'],
        rollbackAvailable: true,
      },
      impact: 'low',
      status: 'completed',
      resolution: 'System successfully updated and services restored',
    },
    {
      id: 'SYS-EVT-003',
      timestamp: '2025-01-06 15:15:42',
      eventType: 'performance',
      event: 'High CPU Usage Detected',
      description: 'CPU usage exceeded 90% threshold on server node-03',
      severity: 'warning',
      component: 'Monitoring Service',
      details: {
        server: 'node-03.production.platform.com',
        metric: 'CPU Usage',
        threshold: '90%',
        peakValue: '94.2%',
        duration: '8 minutes',
        cause: 'Concurrent video processing jobs',
        action: 'Auto-scaled additional nodes',
        resolution: 'Load balanced across new nodes',
      },
      impact: 'medium',
      status: 'resolved',
      resolution: 'Auto-scaling triggered and load distributed',
    },
    {
      id: 'SYS-EVT-004',
      timestamp: '2025-01-06 15:00:28',
      eventType: 'database',
      event: 'Database Connection Pool Exhausted',
      description: 'Database connection pool reached maximum capacity',
      severity: 'critical',
      component: 'Database Service',
      details: {
        database: 'PostgreSQL Primary',
        maxConnections: 200,
        activeConnections: 200,
        waitingQueries: 45,
        duration: '5 minutes',
        cause: 'Surge in concurrent user requests',
        action: 'Increased pool size to 300',
        additionalSteps: ['Optimized slow queries', 'Added read replicas'],
      },
      impact: 'high',
      status: 'resolved',
      resolution: 'Pool size increased and queries optimized',
    },
    {
      id: 'SYS-EVT-005',
      timestamp: '2025-01-06 14:45:10',
      eventType: 'storage',
      event: 'Disk Space Threshold Warning',
      description: 'Storage volume exceeded 80% capacity threshold',
      severity: 'warning',
      component: 'Storage Manager',
      details: {
        volume: '/mnt/data-primary',
        totalSpace: '1 TB',
        usedSpace: '850 GB',
        utilization: '85%',
        threshold: '80%',
        growthRate: '5 GB/day',
        estimatedFull: '30 days',
        recommendation: 'Expand volume or implement data archival',
      },
      impact: 'medium',
      status: 'monitoring',
      resolution: 'Cleanup scheduled and volume expansion planned',
    },
    {
      id: 'SYS-EVT-006',
      timestamp: '2025-01-06 14:30:55',
      eventType: 'security',
      event: 'SSL Certificate Renewed',
      description: 'SSL certificates automatically renewed for all domains',
      severity: 'info',
      component: 'Certificate Manager',
      details: {
        provider: "Let's Encrypt",
        domains: [
          'platform.com',
          'api.platform.com',
          'cdn.platform.com',
          'ws.platform.com',
        ],
        validFrom: '2025-01-06',
        validUntil: '2025-04-06',
        algorithm: 'RSA 2048',
        autoRenewal: true,
        nextRenewal: '2025-03-22',
      },
      impact: 'none',
      status: 'completed',
      resolution: null,
    },
    {
      id: 'SYS-EVT-007',
      timestamp: '2025-01-06 14:15:20',
      eventType: 'cron',
      event: 'Scheduled Job Failed',
      description: 'Email digest generation job failed with timeout error',
      severity: 'error',
      component: 'Cron Scheduler',
      details: {
        jobName: 'weekly-email-digest',
        schedule: '0 14 * * MON',
        error: 'TimeoutError: Job exceeded 30 minute limit',
        attempts: 3,
        lastSuccess: '2024-12-30 14:15:00',
        affectedUsers: 1245,
        action: 'Job requeued with extended timeout',
        newTimeout: '60 minutes',
      },
      impact: 'medium',
      status: 'retry',
      resolution: 'Job requeued with increased timeout',
    },
    {
      id: 'SYS-EVT-008',
      timestamp: '2025-01-06 14:00:45',
      eventType: 'api',
      event: 'API Rate Limit Exceeded',
      description: 'Multiple API clients exceeded rate limits',
      severity: 'warning',
      component: 'API Gateway',
      details: {
        affectedClients: 12,
        endpoint: '/api/v1/interviews',
        rateLimit: '1000 requests/hour',
        peakRate: '1450 requests/hour',
        timeWindow: '13:00 - 14:00',
        throttledRequests: 450,
        action: 'Rate limiting enforced',
        notification: 'Clients notified via email',
      },
      impact: 'low',
      status: 'completed',
      resolution: 'Rate limits enforced and clients notified',
    },
    {
      id: 'SYS-EVT-009',
      timestamp: '2025-01-06 13:45:30',
      eventType: 'server',
      event: 'Server Node Failure',
      description: 'Application server node-05 became unresponsive',
      severity: 'critical',
      component: 'Load Balancer',
      details: {
        server: 'node-05.production.platform.com',
        lastHeartbeat: '2025-01-06 13:43:00',
        healthChecks: {
          http: 'failed',
          tcp: 'failed',
          ping: 'timeout',
        },
        affectedUsers: 234,
        action: 'Node removed from load balancer pool',
        recovery: 'Node automatically restarted',
        recoveryTime: '3 minutes',
      },
      impact: 'high',
      status: 'resolved',
      resolution: 'Node restarted and returned to service',
    },
    {
      id: 'SYS-EVT-010',
      timestamp: '2025-01-06 13:30:15',
      eventType: 'cache',
      event: 'Cache Invalidation Triggered',
      description: 'Global cache invalidated due to configuration update',
      severity: 'info',
      component: 'Cache Service',
      details: {
        cacheType: 'Redis Cluster',
        reason: 'Configuration update',
        keysInvalidated: 45678,
        cacheSize: '2.3 GB',
        hitRateImpact: 'Temporary drop from 95% to 12%',
        recoveryTime: '15 minutes',
        expectedHitRate: '95% after warmup',
      },
      impact: 'low',
      status: 'completed',
      resolution: 'Cache warming completed successfully',
    },
    {
      id: 'SYS-EVT-011',
      timestamp: '2025-01-06 13:15:42',
      eventType: 'deployment',
      event: 'Application Deployment',
      description: 'New version deployed to production environment',
      severity: 'info',
      component: 'CI/CD Pipeline',
      details: {
        version: 'v2.5.4',
        environment: 'Production',
        deploymentType: 'Rolling Update',
        containers: 12,
        successfulDeployments: 12,
        failedDeployments: 0,
        duration: '8 minutes',
        downtime: 'Zero downtime',
        healthChecks: 'All passed',
      },
      impact: 'none',
      status: 'completed',
      resolution: null,
    },
    {
      id: 'SYS-EVT-012',
      timestamp: '2025-01-06 13:00:20',
      eventType: 'monitoring',
      event: 'Alert Rule Triggered',
      description: 'Memory usage alert triggered for multiple servers',
      severity: 'warning',
      component: 'Monitoring Service',
      details: {
        alertRule: 'High Memory Usage',
        threshold: '85%',
        affectedServers: ['node-01', 'node-02', 'node-04'],
        peakUsage: {
          'node-01': '88%',
          'node-02': '87%',
          'node-04': '89%',
        },
        duration: '10 minutes',
        action: 'Memory cleanup scripts executed',
        notifiedTeam: ['ops-team@platform.com'],
      },
      impact: 'medium',
      status: 'resolved',
      resolution: 'Memory usage normalized after cleanup',
    },
  ];

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'backup':
        return <BackupIcon fontSize="small" />;
      case 'update':
        return <UpdateIcon fontSize="small" />;
      case 'performance':
        return <PerformanceIcon fontSize="small" />;
      case 'database':
        return <DatabaseIcon fontSize="small" />;
      case 'storage':
        return <StorageIcon fontSize="small" />;
      case 'security':
        return <SecurityIcon fontSize="small" />;
      case 'cron':
        return <CronIcon fontSize="small" />;
      case 'api':
        return <CodeIcon fontSize="small" />;
      case 'server':
        return <ServerIcon fontSize="small" />;
      case 'cache':
        return <MemoryIcon fontSize="small" />;
      case 'deployment':
        return <CodeIcon fontSize="small" />;
      case 'monitoring':
        return <PerformanceIcon fontSize="small" />;
      default:
        return <SettingsIcon fontSize="small" />;
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'backup':
        return '#10b981';
      case 'update':
        return '#3b82f6';
      case 'performance':
        return '#f59e0b';
      case 'database':
        return '#8b5cf6';
      case 'storage':
        return '#06b6d4';
      case 'security':
        return '#ef4444';
      case 'cron':
        return '#ec4899';
      case 'api':
        return '#6366f1';
      case 'server':
        return '#f97316';
      case 'cache':
        return '#14b8a6';
      case 'deployment':
        return '#84cc16';
      case 'monitoring':
        return '#a855f7';
      default:
        return '#6b7280';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'info':
        return <InfoIcon fontSize="small" />;
      case 'warning':
        return <WarningIcon fontSize="small" />;
      case 'error':
        return <ErrorIcon fontSize="small" />;
      case 'critical':
        return <ErrorIcon fontSize="small" />;
      default:
        return <InfoIcon fontSize="small" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'info':
        return '#3b82f6';
      case 'warning':
        return '#f59e0b';
      case 'error':
        return '#ef4444';
      case 'critical':
        return '#dc2626';
      default:
        return '#6b7280';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'none':
        return '#6b7280';
      case 'low':
        return '#10b981';
      case 'medium':
        return '#f59e0b';
      case 'high':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'resolved':
        return '#3b82f6';
      case 'monitoring':
        return '#f59e0b';
      case 'retry':
        return '#ec4899';
      case 'failed':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const filteredEvents = systemEvents.filter((event) => {
    const matchesSearch =
      event.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.component.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesEventType = filterEventType === 'all' || event.eventType === filterEventType;
    const matchesSeverity = filterSeverity === 'all' || event.severity === filterSeverity;

    return matchesSearch && matchesEventType && matchesSeverity;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewDetails = (event) => {
    setSelectedEvent(event);
    setDetailsOpen(true);
  };

  const handleExport = () => {
    console.log('Exporting system events...');
  };

  const handleRefresh = () => {
    console.log('Refreshing system events...');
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
          System Events
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Monitor system operations, performance, and infrastructure events
        </Typography>
      </Box>

      {/* Stats and System Health */}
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
                      <SettingsIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        342
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Events Today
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
                      <SuccessIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        99.8%
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        System Uptime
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
                      <WarningIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        23
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Active Warnings
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={6}>
              <Card
                sx={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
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
                      <ErrorIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        5
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Critical Issues
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* System Health Chart */}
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
                System Health (24h)
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={systemHealthData}>
                  <defs>
                    <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#667eea" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="memoryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0, 0, 0, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="cpu"
                    stroke="#667eea"
                    fillOpacity={1}
                    fill="url(#cpuGradient)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="memory"
                    stroke="#f59e0b"
                    fillOpacity={1}
                    fill="url(#memoryGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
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
                placeholder="Search system events..."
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
                <InputLabel>Event Type</InputLabel>
                <Select
                  value={filterEventType}
                  label="Event Type"
                  onChange={(e) => setFilterEventType(e.target.value)}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  <MenuItem value="backup">Backup</MenuItem>
                  <MenuItem value="update">Updates</MenuItem>
                  <MenuItem value="performance">Performance</MenuItem>
                  <MenuItem value="database">Database</MenuItem>
                  <MenuItem value="storage">Storage</MenuItem>
                  <MenuItem value="security">Security</MenuItem>
                  <MenuItem value="cron">Scheduled Jobs</MenuItem>
                  <MenuItem value="api">API</MenuItem>
                  <MenuItem value="server">Server</MenuItem>
                  <MenuItem value="cache">Cache</MenuItem>
                  <MenuItem value="deployment">Deployment</MenuItem>
                  <MenuItem value="monitoring">Monitoring</MenuItem>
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
                  <MenuItem value="info">Info</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="error">Error</MenuItem>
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
                <Tooltip title="Export Events">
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

      {/* Events Table */}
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
                <TableCell>Event Type</TableCell>
                <TableCell>Event</TableCell>
                <TableCell>Component</TableCell>
                <TableCell>Severity</TableCell>
                <TableCell>Impact</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEvents
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((event) => (
                  <TableRow
                    key={event.id}
                    sx={{
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {event.timestamp}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getEventTypeIcon(event.eventType)}
                        label={event.eventType
                          .replace(/_/g, ' ')
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                        size="small"
                        sx={{
                          background: `${getEventTypeColor(event.eventType)}20`,
                          color: getEventTypeColor(event.eventType),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {event.event}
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
                        {event.description}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {event.component}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        icon={getSeverityIcon(event.severity)}
                        label={event.severity.toUpperCase()}
                        size="small"
                        sx={{
                          background: `${getSeverityColor(event.severity)}20`,
                          color: getSeverityColor(event.severity),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={event.impact.toUpperCase()}
                        size="small"
                        sx={{
                          background: `${getImpactColor(event.impact)}20`,
                          color: getImpactColor(event.impact),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={event.status.toUpperCase()}
                        size="small"
                        sx={{
                          background: `${getStatusColor(event.status)}20`,
                          color: getStatusColor(event.status),
                          fontWeight: 600,
                          fontSize: '0.7rem',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => handleViewDetails(event)}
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
          count={filteredEvents.length}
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
        {selectedEvent && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '12px',
                    background: `${getEventTypeColor(selectedEvent.eventType)}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: getEventTypeColor(selectedEvent.eventType),
                  }}
                >
                  {getEventTypeIcon(selectedEvent.eventType)}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {selectedEvent.event}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Event ID: {selectedEvent.id}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
            <DialogContent>
              <Grid container spacing={3}>
                {/* Alert Box */}
                <Grid item xs={12}>
                  <Alert
                    severity={
                      selectedEvent.severity === 'critical' || selectedEvent.severity === 'error'
                        ? 'error'
                        : selectedEvent.severity === 'warning'
                          ? 'warning'
                          : 'info'
                    }
                  >
                    <Typography variant="body2">{selectedEvent.description}</Typography>
                  </Alert>
                </Grid>

                {/* Event Information */}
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
                      Event Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Timestamp
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                        >
                          {selectedEvent.timestamp}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Event Type
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={getEventTypeIcon(selectedEvent.eventType)}
                            label={selectedEvent.eventType
                              .replace(/_/g, ' ')
                              .replace(/\b\w/g, (l) => l.toUpperCase())}
                            size="small"
                            sx={{
                              background: `${getEventTypeColor(selectedEvent.eventType)}20`,
                              color: getEventTypeColor(selectedEvent.eventType),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Component
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedEvent.component}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Severity
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={getSeverityIcon(selectedEvent.severity)}
                            label={selectedEvent.severity.toUpperCase()}
                            size="small"
                            sx={{
                              background: `${getSeverityColor(selectedEvent.severity)}20`,
                              color: getSeverityColor(selectedEvent.severity),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Impact
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedEvent.impact.toUpperCase()}
                            size="small"
                            sx={{
                              background: `${getImpactColor(selectedEvent.impact)}20`,
                              color: getImpactColor(selectedEvent.impact),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Status
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedEvent.status.toUpperCase()}
                            size="small"
                            sx={{
                              background: `${getStatusColor(selectedEvent.status)}20`,
                              color: getStatusColor(selectedEvent.status),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Resolution Information */}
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
                      Resolution
                    </Typography>
                    {selectedEvent.resolution ? (
                      <Box
                        sx={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          borderRadius: '8px',
                          p: 2,
                          border: '1px solid rgba(16, 185, 129, 0.2)',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <SuccessIcon sx={{ color: '#10b981' }} fontSize="small" />
                          <Typography variant="subtitle2" sx={{ color: '#10b981' }}>
                            Resolved
                          </Typography>
                        </Box>
                        <Typography variant="body2">{selectedEvent.resolution}</Typography>
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          background: 'rgba(107, 114, 128, 0.1)',
                          borderRadius: '8px',
                          p: 2,
                          border: '1px solid rgba(107, 114, 128, 0.2)',
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          No resolution required for this event.
                        </Typography>
                      </Box>
                    )}
                  </Paper>
                </Grid>

                {/* Detailed Information */}
                <Grid item xs={12}>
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
                      Detailed Information
                    </Typography>
                    <Box
                      sx={{
                        background: 'rgba(0, 0, 0, 0.3)',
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
                        {JSON.stringify(selectedEvent.details, null, 2)}
                      </pre>
                    </Box>
                  </Paper>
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
                Export Event Log
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default SystemEvents;
