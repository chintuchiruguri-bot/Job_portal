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
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  FileDownload as DownloadIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  Security as SecurityIcon,
  Block as BlockIcon,
  VpnKey as KeyIcon,
  Lock as LockIcon,
  LockOpen as UnlockIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Shield as ShieldIcon,
  GppBad as ThreatIcon,
  Fingerprint as FingerprintIcon,
  PhonelinkLock as DeviceIcon,
  VpnLock as VpnIcon,
  Report as ReportIcon,
  Login as LoginIcon,
  Logout as LogoutIcon,
  Password as PasswordIcon,
  Verified as VerifiedIcon,
  Cancel as FailedIcon,
  CheckCircle as SuccessIcon,
  AdminPanelSettings as AdminIcon,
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

const SecurityEvents = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterEventType, setFilterEventType] = useState('all');
  const [filterThreatLevel, setFilterThreatLevel] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Threat distribution data for pie chart
  const threatDistribution = [
    { name: 'Failed Login', value: 145, color: '#ef4444' },
    { name: 'Suspicious IP', value: 89, color: '#f59e0b' },
    { name: 'Rate Limit', value: 67, color: '#f97316' },
    { name: 'SQL Injection', value: 23, color: '#dc2626' },
    { name: 'XSS Attempt', value: 18, color: '#b91c1c' },
    { name: 'Others', value: 34, color: '#6b7280' },
  ];

  // Security events over time for bar chart
  const securityTrends = [
    { date: 'Jan 1', critical: 12, high: 34, medium: 56, low: 89 },
    { date: 'Jan 2', critical: 8, high: 28, medium: 62, low: 94 },
    { date: 'Jan 3', critical: 15, high: 42, medium: 58, low: 87 },
    { date: 'Jan 4', critical: 6, high: 25, medium: 71, low: 102 },
    { date: 'Jan 5', critical: 10, high: 38, medium: 64, low: 95 },
    { date: 'Jan 6', critical: 14, high: 45, medium: 69, low: 98 },
  ];

  // Mock data for security events
  const securityEvents = [
    {
      id: 'SEC-EVT-001',
      timestamp: '2025-01-06 15:50:45',
      eventType: 'failed_login',
      event: 'Multiple Failed Login Attempts',
      description: 'Suspicious login activity detected from unknown IP',
      threatLevel: 'critical',
      user: {
        target: 'admin@platform.com',
        attacker: 'Unknown',
        ip: '45.142.212.89',
      },
      details: {
        attempts: 15,
        timeWindow: '5 minutes',
        location: 'Unknown (VPN detected)',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        credentials: 'Multiple usernames attempted',
        action: 'Account temporarily locked',
        duration: '30 minutes',
      },
      response: {
        automated: true,
        action: 'IP blocked, account locked',
        notified: ['security@platform.com', 'admin@platform.com'],
        timestamp: '2025-01-06 15:51:00',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-002',
      timestamp: '2025-01-06 15:40:22',
      eventType: 'sql_injection',
      event: 'SQL Injection Attempt Detected',
      description: 'Malicious SQL query detected in API request',
      threatLevel: 'critical',
      user: {
        target: 'API Endpoint',
        attacker: 'Unknown',
        ip: '78.143.67.234',
      },
      details: {
        endpoint: '/api/v1/users/search',
        method: 'POST',
        payload: "admin' OR '1'='1' --",
        sqlPattern: 'Classic SQL injection pattern',
        blocked: true,
        wafRule: 'SQL-001',
        confidence: '99.8%',
      },
      response: {
        automated: true,
        action: 'Request blocked by WAF',
        notified: ['security@platform.com'],
        timestamp: '2025-01-06 15:40:23',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-003',
      timestamp: '2025-01-06 15:30:18',
      eventType: 'xss_attempt',
      event: 'Cross-Site Scripting (XSS) Attempt',
      description: 'Malicious script injection detected in user input',
      threatLevel: 'high',
      user: {
        target: 'Job Application Form',
        attacker: 'Unknown',
        ip: '92.156.78.123',
      },
      details: {
        field: 'Cover Letter',
        payload: '<script>alert("XSS")</script>',
        detectionMethod: 'Input validation',
        sanitized: true,
        pattern: 'XSS-SCRIPT-TAG',
        confidence: '100%',
      },
      response: {
        automated: true,
        action: 'Input sanitized, submission rejected',
        notified: ['security@platform.com'],
        timestamp: '2025-01-06 15:30:19',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-004',
      timestamp: '2025-01-06 15:20:35',
      eventType: 'rate_limit',
      event: 'API Rate Limit Exceeded',
      description: 'Unusual API request volume from single source',
      threatLevel: 'medium',
      user: {
        target: 'Public API',
        attacker: 'api-client-xyz',
        ip: '34.78.123.45',
      },
      details: {
        endpoint: '/api/v1/jobs',
        rateLimit: '1000/hour',
        actualRequests: 5420,
        timeWindow: '1 hour',
        pattern: 'Automated scraping',
        apiKey: 'key_xyz789',
        throttled: true,
      },
      response: {
        automated: true,
        action: 'Rate limiting enforced, API key suspended',
        notified: ['api-admin@platform.com'],
        timestamp: '2025-01-06 15:20:36',
      },
      status: 'throttled',
      resolved: true,
    },
    {
      id: 'SEC-EVT-005',
      timestamp: '2025-01-06 15:10:50',
      eventType: 'suspicious_activity',
      event: 'Suspicious User Behavior Detected',
      description: 'Abnormal activity pattern detected for user account',
      threatLevel: 'medium',
      user: {
        target: 'user@email.com',
        attacker: null,
        ip: '192.168.1.75',
      },
      details: {
        userId: 'USR12345',
        anomalies: [
          'Login from new device',
          'Location change (USA to Russia)',
          'Unusual access times',
          'Bulk data download attempt',
        ],
        riskScore: 78,
        previousScore: 12,
        behaviorChange: 'Significant',
      },
      response: {
        automated: true,
        action: 'Enhanced monitoring enabled, 2FA required',
        notified: ['user@email.com', 'security@platform.com'],
        timestamp: '2025-01-06 15:10:52',
      },
      status: 'monitoring',
      resolved: false,
    },
    {
      id: 'SEC-EVT-006',
      timestamp: '2025-01-06 15:00:28',
      eventType: 'brute_force',
      event: 'Brute Force Attack Detected',
      description: 'Systematic password guessing attack in progress',
      threatLevel: 'critical',
      user: {
        target: 'Multiple accounts',
        attacker: 'Unknown',
        ip: '185.234.56.78',
      },
      details: {
        targetAccounts: 45,
        attempts: 2340,
        timeWindow: '15 minutes',
        pattern: 'Dictionary attack',
        successRate: '0%',
        tools: 'Automated brute force tool detected',
      },
      response: {
        automated: true,
        action: 'IP range blocked, firewall rule added',
        notified: ['security@platform.com'],
        timestamp: '2025-01-06 15:00:30',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-007',
      timestamp: '2025-01-06 14:50:15',
      eventType: 'unauthorized_access',
      event: 'Unauthorized Access Attempt',
      description: 'Attempt to access restricted admin panel',
      threatLevel: 'high',
      user: {
        target: 'Admin Panel',
        attacker: 'user@email.com',
        ip: '192.168.1.88',
      },
      details: {
        userId: 'USR67890',
        userRole: 'jobseeker',
        attemptedAccess: '/admin/users',
        requiredRole: 'super_admin',
        method: 'Direct URL manipulation',
      },
      response: {
        automated: true,
        action: 'Access denied, security alert logged',
        notified: ['security@platform.com'],
        timestamp: '2025-01-06 14:50:16',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-008',
      timestamp: '2025-01-06 14:40:42',
      eventType: 'data_breach_attempt',
      event: 'Data Exfiltration Attempt',
      description: 'Suspicious bulk data export detected',
      threatLevel: 'critical',
      user: {
        target: 'User Database',
        attacker: 'compromised-api-key',
        ip: '67.89.123.45',
      },
      details: {
        recordsAttempted: 50000,
        recordsExported: 0,
        dataType: 'User personal information',
        method: 'API bulk export',
        apiKey: 'key_compromised_123',
        blocked: true,
      },
      response: {
        automated: true,
        action: 'Export blocked, API key revoked, incident reported',
        notified: [
          'security@platform.com',
          'compliance@platform.com',
          'cto@platform.com',
        ],
        timestamp: '2025-01-06 14:40:43',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-009',
      timestamp: '2025-01-06 14:30:55',
      eventType: 'phishing_attempt',
      event: 'Phishing Campaign Detected',
      description: 'Suspicious emails sent to platform users',
      threatLevel: 'high',
      user: {
        target: 'Platform users',
        attacker: 'spoofed-email@fake-domain.com',
        ip: '123.45.67.89',
      },
      details: {
        emailsSent: 150,
        recipients: 'Platform users',
        subject: 'Urgent: Verify Your Account',
        content: 'Fake login page link',
        domain: 'fake-platform-login.com',
        blockedBy: 'Email filter',
      },
      response: {
        automated: true,
        action: 'Emails quarantined, domain blacklisted, users warned',
        notified: ['security@platform.com', 'All affected users'],
        timestamp: '2025-01-06 14:31:00',
      },
      status: 'contained',
      resolved: true,
    },
    {
      id: 'SEC-EVT-010',
      timestamp: '2025-01-06 14:20:30',
      eventType: 'malware_detected',
      event: 'Malware Upload Attempt',
      description: 'Malicious file uploaded through resume upload',
      threatLevel: 'critical',
      user: {
        target: 'File Upload System',
        attacker: 'suspicious-user@email.com',
        ip: '98.76.54.32',
      },
      details: {
        fileName: 'resume.exe',
        fileType: 'Executable (disguised as PDF)',
        malwareType: 'Trojan.Generic',
        scanResult: 'INFECTED',
        quarantined: true,
        signatures: ['Trojan:Win32/Generic', 'Backdoor.Agent'],
      },
      response: {
        automated: true,
        action: 'File quarantined, user account suspended, IP blocked',
        notified: ['security@platform.com'],
        timestamp: '2025-01-06 14:20:31',
      },
      status: 'blocked',
      resolved: true,
    },
    {
      id: 'SEC-EVT-011',
      timestamp: '2025-01-06 14:10:18',
      eventType: 'session_hijacking',
      event: 'Session Hijacking Attempt',
      description: 'Suspicious session activity detected',
      threatLevel: 'high',
      user: {
        target: 'user-session-xyz',
        attacker: 'Unknown',
        ip: '156.78.90.123',
      },
      details: {
        userId: 'USR45678',
        sessionId: 'sess_abc123xyz',
        anomaly: 'Session used from two different IPs simultaneously',
        locations: ['New York, USA', 'Moscow, Russia'],
        action: 'Session invalidated',
      },
      response: {
        automated: true,
        action: 'Session terminated, user re-authentication required',
        notified: ['user@email.com', 'security@platform.com'],
        timestamp: '2025-01-06 14:10:19',
      },
      status: 'terminated',
      resolved: true,
    },
    {
      id: 'SEC-EVT-012',
      timestamp: '2025-01-06 14:00:45',
      eventType: 'privilege_escalation',
      event: 'Privilege Escalation Attempt',
      description: 'Attempt to gain elevated privileges detected',
      threatLevel: 'critical',
      user: {
        target: 'System Privileges',
        attacker: 'insider-user@company.com',
        ip: '192.168.1.92',
      },
      details: {
        userId: 'USR98765',
        currentRole: 'company_admin',
        attemptedRole: 'super_admin',
        method: 'API parameter manipulation',
        endpoint: '/api/v1/auth/elevate',
        blocked: true,
      },
      response: {
        automated: true,
        action: 'Request blocked, account flagged for review',
        notified: ['security@platform.com', 'compliance@platform.com'],
        timestamp: '2025-01-06 14:00:46',
      },
      status: 'blocked',
      resolved: false,
    },
  ];

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'failed_login':
        return <LoginIcon fontSize="small" />;
      case 'sql_injection':
        return <ThreatIcon fontSize="small" />;
      case 'xss_attempt':
        return <ThreatIcon fontSize="small" />;
      case 'rate_limit':
        return <BlockIcon fontSize="small" />;
      case 'suspicious_activity':
        return <WarningIcon fontSize="small" />;
      case 'brute_force':
        return <ShieldIcon fontSize="small" />;
      case 'unauthorized_access':
        return <LockIcon fontSize="small" />;
      case 'data_breach_attempt':
        return <ErrorIcon fontSize="small" />;
      case 'phishing_attempt':
        return <ReportIcon fontSize="small" />;
      case 'malware_detected':
        return <ThreatIcon fontSize="small" />;
      case 'session_hijacking':
        return <DeviceIcon fontSize="small" />;
      case 'privilege_escalation':
        return <AdminIcon fontSize="small" />;
      default:
        return <SecurityIcon fontSize="small" />;
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'failed_login':
        return '#ef4444';
      case 'sql_injection':
        return '#dc2626';
      case 'xss_attempt':
        return '#b91c1c';
      case 'rate_limit':
        return '#f97316';
      case 'suspicious_activity':
        return '#f59e0b';
      case 'brute_force':
        return '#dc2626';
      case 'unauthorized_access':
        return '#ef4444';
      case 'data_breach_attempt':
        return '#991b1b';
      case 'phishing_attempt':
        return '#dc2626';
      case 'malware_detected':
        return '#7f1d1d';
      case 'session_hijacking':
        return '#ef4444';
      case 'privilege_escalation':
        return '#991b1b';
      default:
        return '#6b7280';
    }
  };

  const getThreatLevelColor = (level) => {
    switch (level) {
      case 'critical':
        return '#dc2626';
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'blocked':
        return '#ef4444';
      case 'throttled':
        return '#f59e0b';
      case 'monitoring':
        return '#3b82f6';
      case 'contained':
        return '#10b981';
      case 'terminated':
        return '#dc2626';
      default:
        return '#6b7280';
    }
  };

  const filteredEvents = securityEvents.filter((event) => {
    const matchesSearch =
      event.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.user.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.user.ip.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesEventType = filterEventType === 'all' || event.eventType === filterEventType;
    const matchesThreatLevel =
      filterThreatLevel === 'all' || event.threatLevel === filterThreatLevel;

    return matchesSearch && matchesEventType && matchesThreatLevel;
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
    console.log('Exporting security events...');
  };

  const handleRefresh = () => {
    console.log('Refreshing security events...');
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 1,
          }}
        >
          Security Events
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Monitor and respond to security threats and suspicious activities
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
                  background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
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
                      <ThreatIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        376
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Threats Detected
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
                      <BlockIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        342
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Threats Blocked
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
                        Critical Events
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
                      <ShieldIcon />
                    </Box>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        99.1%
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        Protection Rate
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Threat Distribution Pie Chart */}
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
                Threat Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={threatDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {threatDistribution.map((entry, index) => (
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

      {/* Security Trends Bar Chart */}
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
            Security Events Trend (Last 6 Days)
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={securityTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '0.75rem' }} />
              <RechartsTooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="critical" stackId="a" fill="#dc2626" name="Critical" />
              <Bar dataKey="high" stackId="a" fill="#ef4444" name="High" />
              <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium" />
              <Bar dataKey="low" stackId="a" fill="#10b981" name="Low" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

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
                placeholder="Search security events..."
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
                  <MenuItem value="failed_login">Failed Login</MenuItem>
                  <MenuItem value="sql_injection">SQL Injection</MenuItem>
                  <MenuItem value="xss_attempt">XSS Attempt</MenuItem>
                  <MenuItem value="rate_limit">Rate Limit</MenuItem>
                  <MenuItem value="suspicious_activity">Suspicious Activity</MenuItem>
                  <MenuItem value="brute_force">Brute Force</MenuItem>
                  <MenuItem value="unauthorized_access">Unauthorized Access</MenuItem>
                  <MenuItem value="data_breach_attempt">Data Breach</MenuItem>
                  <MenuItem value="phishing_attempt">Phishing</MenuItem>
                  <MenuItem value="malware_detected">Malware</MenuItem>
                  <MenuItem value="session_hijacking">Session Hijacking</MenuItem>
                  <MenuItem value="privilege_escalation">Privilege Escalation</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={4} md={2}>
              <FormControl fullWidth>
                <InputLabel>Threat Level</InputLabel>
                <Select
                  value={filterThreatLevel}
                  label="Threat Level"
                  onChange={(e) => setFilterThreatLevel(e.target.value)}
                >
                  <MenuItem value="all">All Levels</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="low">Low</MenuItem>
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
                      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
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
                      background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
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
                <TableCell>Target</TableCell>
                <TableCell>Attacker IP</TableCell>
                <TableCell>Threat Level</TableCell>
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
                        {event.user.target}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        sx={{ fontFamily: 'monospace', fontWeight: 600, color: '#ef4444' }}
                      >
                        {event.user.ip}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={event.threatLevel.toUpperCase()}
                        size="small"
                        sx={{
                          background: `${getThreatLevelColor(event.threatLevel)}20`,
                          color: getThreatLevelColor(event.threatLevel),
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
                            color: '#ef4444',
                            '&:hover': {
                              background: 'rgba(239, 68, 68, 0.1)',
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
                {/* Critical Alert */}
                <Grid item xs={12}>
                  <Alert
                    severity={
                      selectedEvent.threatLevel === 'critical'
                        ? 'error'
                        : selectedEvent.threatLevel === 'high'
                          ? 'warning'
                          : 'info'
                    }
                    icon={<ShieldIcon />}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {selectedEvent.description}
                    </Typography>
                  </Alert>
                </Grid>

                {/* Event Overview */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#ef4444' }}
                    >
                      Security Event Overview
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
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Threat Level
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            label={selectedEvent.threatLevel.toUpperCase()}
                            size="small"
                            sx={{
                              background: `${getThreatLevelColor(selectedEvent.threatLevel)}20`,
                              color: getThreatLevelColor(selectedEvent.threatLevel),
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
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
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Resolved
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={
                              selectedEvent.resolved ? (
                                <SuccessIcon fontSize="small" />
                              ) : (
                                <WarningIcon fontSize="small" />
                              )
                            }
                            label={selectedEvent.resolved ? 'YES' : 'NO'}
                            size="small"
                            sx={{
                              background: selectedEvent.resolved
                                ? 'rgba(16, 185, 129, 0.2)'
                                : 'rgba(245, 158, 11, 0.2)',
                              color: selectedEvent.resolved ? '#10b981' : '#f59e0b',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Attacker Information */}
                <Grid item xs={12} md={6}>
                  <Paper
                    sx={{
                      p: 2,
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mb: 2, color: '#ef4444' }}
                    >
                      Attacker Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Target
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedEvent.user.target}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Attacker
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedEvent.user.attacker || 'Unknown'}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          IP Address
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontWeight: 600, color: '#ef4444' }}
                        >
                          {selectedEvent.user.ip}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>

                {/* Response Actions */}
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
                      Automated Response
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">
                          Automated
                        </Typography>
                        <Box sx={{ mt: 0.5 }}>
                          <Chip
                            icon={<VerifiedIcon fontSize="small" />}
                            label={selectedEvent.response.automated ? 'YES' : 'NO'}
                            size="small"
                            sx={{
                              background: 'rgba(16, 185, 129, 0.2)',
                              color: '#10b981',
                              fontWeight: 600,
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">
                          Action Taken
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {selectedEvent.response.action}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">
                          Response Time
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontWeight: 600 }}
                        >
                          {selectedEvent.response.timestamp}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Notifications Sent
                        </Typography>
                        <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {selectedEvent.response.notified.map((email, index) => (
                            <Chip
                              key={index}
                              label={email}
                              size="small"
                              sx={{
                                background: 'rgba(59, 130, 246, 0.2)',
                                color: '#3b82f6',
                                fontWeight: 600,
                                fontSize: '0.7rem',
                              }}
                            />
                          ))}
                        </Box>
                      </Grid>
                    </Grid>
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
                      sx={{ fontWeight: 700, mb: 2, color: '#ef4444' }}
                    >
                      Detailed Event Information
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
                variant="outlined"
                color="error"
                startIcon={<BlockIcon />}
                sx={{ mr: 1 }}
              >
                Block IP Permanently
              </Button>
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                sx={{
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
                  },
                }}
              >
                Export Event Report
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default SecurityEvents;