import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  Stack,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormGroup,
  RadioGroup,
  Radio,
  LinearProgress,
  Divider,
  IconButton,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  FileDownload,
  CloudDownload,
  Refresh,
  Search,
  FilterList,
  CheckCircle,
  Pending,
  Error as ErrorIcon,
  Delete,
  Visibility,
  ContentCopy,
  FolderZip,
  InsertDriveFile,
  TableChart,
  DataObject,
  Description,
  ExpandMore,
  TrendingUp,
  TrendingDown,
  AccessTime,
  Storage,
  Speed,
  Settings,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

// ==================== CONSTANTS ====================

const COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  chart: {
    blue: '#6366f1',
    purple: '#8b5cf6',
    green: '#10b981',
    orange: '#f59e0b',
    red: '#ef4444',
    cyan: '#06b6d4',
    pink: '#ec4899',
    yellow: '#eab308',
  },
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    tertiary: 'rgba(255, 255, 255, 0.5)',
  },
};

const GRADIENTS = {
  primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  card: 'linear-gradient(135deg, rgba(102, 102, 255, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
};

const RADIUS = {
  xs: '8px',
  sm: '12px',
  md: '16px',
  lg: '20px',
  xl: '24px',
};

// ==================== MOCK DATA ====================

const OVERALL_METRICS = [
  {
    label: 'Total Exports',
    value: '12,847',
    change: '+18.5%',
    trend: 'up',
    icon: FileDownload,
    gradient: GRADIENTS.primary,
  },
  {
    label: 'Data Exported',
    value: '2.4 TB',
    change: '+24.7%',
    trend: 'up',
    icon: Storage,
    gradient: GRADIENTS.success,
  },
  {
    label: 'Avg Export Time',
    value: '3.2 min',
    change: '-0.8 min',
    trend: 'up',
    icon: Speed,
    gradient: GRADIENTS.info,
  },
  {
    label: 'Success Rate',
    value: '98.6%',
    change: '+1.2pp',
    trend: 'up',
    icon: CheckCircle,
    gradient: GRADIENTS.warning,
  },
];

const EXPORT_FORMATS = [
  {
    format: 'CSV',
    icon: TableChart,
    description: 'Comma-separated values for spreadsheet applications',
    fileExtension: '.csv',
    avgSize: '2.4 MB',
    recommended: ['Data Analysis', 'Excel', 'Quick Reports'],
    features: ['Lightweight', 'Universal Support', 'Easy to Parse'],
    limitations: ['No Formatting', 'Single Sheet Only'],
  },
  {
    format: 'Excel',
    icon: InsertDriveFile,
    description: 'Microsoft Excel workbook with formatting and formulas',
    fileExtension: '.xlsx',
    avgSize: '3.8 MB',
    recommended: ['Complex Reports', 'Charts', 'Multiple Sheets'],
    features: ['Rich Formatting', 'Formulas', 'Multiple Sheets'],
    limitations: ['Larger File Size', 'Slower Processing'],
  },
  {
    format: 'JSON',
    icon: DataObject,
    description: 'JavaScript Object Notation for API integration',
    fileExtension: '.json',
    avgSize: '3.1 MB',
    recommended: ['API Integration', 'Web Apps', 'Data Transfer'],
    features: ['Structured Data', 'Hierarchical', 'Machine Readable'],
    limitations: ['Not Human Friendly', 'Larger than CSV'],
  },
  {
    format: 'PDF',
    icon: Description,
    description: 'Portable document format for sharing and printing',
    fileExtension: '.pdf',
    avgSize: '1.2 MB',
    recommended: ['Reports', 'Presentations', 'Archives'],
    features: ['Professional Look', 'Print Ready', 'Universal Viewing'],
    limitations: ['Not Editable', 'No Data Analysis'],
  },
];

const DATA_CATEGORIES = [
  {
    category: 'Interview Data',
    icon: '🎯',
    totalRecords: 234567,
    datasets: [
      { name: 'Interview Records', records: 234567, size: '456 MB', fields: 25 },
      { name: 'AI Performance Scores', records: 234567, size: '123 MB', fields: 15 },
      { name: 'Video Recordings Metadata', records: 178923, size: '89 MB', fields: 12 },
      { name: 'Interview Feedback', records: 189234, size: '234 MB', fields: 18 },
      { name: 'Candidate Responses', records: 456789, size: '678 MB', fields: 20 },
    ],
  },
  {
    category: 'Company Data',
    icon: '🏢',
    totalRecords: 145678,
    datasets: [
      { name: 'Company Profiles', records: 2847, size: '23 MB', fields: 30 },
      { name: 'Job Postings', records: 145678, size: '345 MB', fields: 28 },
      { name: 'Applications', records: 567890, size: '892 MB', fields: 22 },
      { name: 'Hiring Activity', records: 123456, size: '234 MB', fields: 16 },
    ],
  },
  {
    category: 'Candidate Data',
    icon: '👤',
    totalRecords: 456789,
    datasets: [
      { name: 'Candidate Profiles', records: 456789, size: '789 MB', fields: 35 },
      { name: 'Skills & Certifications', records: 456789, size: '234 MB', fields: 12 },
      { name: 'Work History', records: 389234, size: '456 MB', fields: 18 },
      { name: 'Education Records', records: 423567, size: '345 MB', fields: 14 },
      { name: 'Resume Documents', records: 378923, size: '1.2 GB', fields: 8 },
    ],
  },
  {
    category: 'Analytics Data',
    icon: '📊',
    totalRecords: 2847,
    datasets: [
      { name: 'Skill Demand Metrics', records: 2847, size: '45 MB', fields: 22 },
      { name: 'Salary Data', records: 189234, size: '123 MB', fields: 15 },
      { name: 'Industry Trends', records: 24, size: '2 MB', fields: 35 },
      { name: 'Regional Statistics', records: 156, size: '12 MB', fields: 28 },
    ],
  },
];

const EXPORT_HISTORY = [
  {
    id: 1,
    name: 'Q4_Interview_Analytics_Export',
    format: 'Excel',
    category: 'Interview Data',
    size: '45.2 MB',
    records: 12456,
    status: 'Completed',
    createdBy: 'John Doe',
    createdAt: '2025-01-05 14:23:45',
    completedAt: '2025-01-05 14:26:12',
    duration: 147,
    downloadCount: 3,
    expiresAt: '2025-02-05',
  },
  {
    id: 2,
    name: 'Candidate_Database_Full_Export',
    format: 'CSV',
    category: 'Candidate Data',
    size: '234.8 MB',
    records: 456789,
    status: 'Completed',
    createdBy: 'Jane Smith',
    createdAt: '2025-01-05 10:15:23',
    completedAt: '2025-01-05 10:23:45',
    duration: 502,
    downloadCount: 5,
    expiresAt: '2025-02-05',
  },
  {
    id: 3,
    name: 'Skill_Trends_Report_2024',
    format: 'PDF',
    category: 'Analytics Data',
    size: '12.4 MB',
    records: 2847,
    status: 'Completed',
    createdBy: 'Mike Johnson',
    createdAt: '2025-01-04 16:45:12',
    completedAt: '2025-01-04 16:46:34',
    duration: 82,
    downloadCount: 12,
    expiresAt: '2025-02-04',
  },
  {
    id: 4,
    name: 'Company_Profiles_JSON_Export',
    format: 'JSON',
    category: 'Company Data',
    size: '67.9 MB',
    records: 145678,
    status: 'Completed',
    createdBy: 'Sarah Williams',
    createdAt: '2025-01-04 09:30:00',
    completedAt: '2025-01-04 09:34:23',
    duration: 263,
    downloadCount: 2,
    expiresAt: '2025-02-04',
  },
  {
    id: 5,
    name: 'Monthly_Hiring_Stats_December',
    format: 'Excel',
    category: 'Company Data',
    size: '23.6 MB',
    records: 34567,
    status: 'Completed',
    createdBy: 'David Chen',
    createdAt: '2025-01-03 11:20:15',
    completedAt: '2025-01-03 11:22:48',
    duration: 153,
    downloadCount: 8,
    expiresAt: '2025-02-03',
  },
  {
    id: 6,
    name: 'Interview_Videos_Metadata',
    format: 'CSV',
    category: 'Interview Data',
    size: '89.3 MB',
    records: 178923,
    status: 'Processing',
    createdBy: 'Lisa Anderson',
    createdAt: '2025-01-05 15:10:30',
    completedAt: null,
    duration: null,
    downloadCount: 0,
    expiresAt: null,
  },
  {
    id: 7,
    name: 'AI_Performance_Metrics_Archive',
    format: 'JSON',
    category: 'Interview Data',
    size: '156.7 MB',
    records: 234567,
    status: 'Failed',
    createdBy: 'Alex Kumar',
    createdAt: '2025-01-05 08:45:00',
    completedAt: null,
    duration: null,
    downloadCount: 0,
    expiresAt: null,
    errorMessage: 'Database connection timeout during export',
  },
  {
    id: 8,
    name: 'Regional_Salary_Comparison',
    format: 'Excel',
    category: 'Analytics Data',
    size: '34.2 MB',
    records: 56789,
    status: 'Completed',
    createdBy: 'Emily Rodriguez',
    createdAt: '2025-01-02 13:15:00',
    completedAt: '2025-01-02 13:17:45',
    duration: 165,
    downloadCount: 6,
    expiresAt: '2025-02-02',
  },
];

const EXPORT_TRENDS = [
  { date: 'Dec 29', csv: 15, excel: 8, json: 5, pdf: 3 },
  { date: 'Dec 30', csv: 18, excel: 10, json: 6, pdf: 4 },
  { date: 'Dec 31', csv: 12, excel: 7, json: 4, pdf: 2 },
  { date: 'Jan 01', csv: 10, excel: 6, json: 3, pdf: 2 },
  { date: 'Jan 02', csv: 20, excel: 12, json: 7, pdf: 5 },
  { date: 'Jan 03', csv: 22, excel: 14, json: 8, pdf: 6 },
  { date: 'Jan 04', csv: 19, excel: 11, json: 6, pdf: 4 },
  { date: 'Jan 05', csv: 17, excel: 9, json: 5, pdf: 3 },
];

const FORMAT_USAGE = [
  { name: 'CSV', value: 45, exports: 5678, size: '234 GB', color: COLORS.chart.blue },
  { name: 'Excel', value: 30, exports: 3789, size: '456 GB', color: COLORS.chart.green },
  { name: 'JSON', value: 18, exports: 2234, size: '345 GB', color: COLORS.chart.orange },
  { name: 'PDF', value: 7, exports: 867, size: '89 GB', color: COLORS.chart.purple },
];

const QUICK_EXPORT_TEMPLATES = [
  {
    id: 1,
    name: 'All Interview Data',
    description: 'Complete interview records with AI scores and feedback',
    estimatedRecords: 234567,
    estimatedSize: '1.2 GB',
    lastUsed: '2 days ago',
  },
  {
    id: 2,
    name: 'Active Candidates Only',
    description: 'Currently active candidate profiles and applications',
    estimatedRecords: 45678,
    estimatedSize: '234 MB',
    lastUsed: '1 day ago',
  },
  {
    id: 3,
    name: 'Monthly Performance Report',
    description: 'Last 30 days of performance metrics and analytics',
    estimatedRecords: 12456,
    estimatedSize: '89 MB',
    lastUsed: '3 hours ago',
  },
  {
    id: 4,
    name: 'Company Job Postings',
    description: 'All active and archived job postings with applications',
    estimatedRecords: 145678,
    estimatedSize: '567 MB',
    lastUsed: '1 week ago',
  },
];

// ==================== STYLED COMPONENTS ====================

const MetricCard = ({ metric }) => (
  <Card
    sx={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: RADIUS.md,
      p: 3,
      height: '100%',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 40px rgba(102, 102, 255, 0.15)',
        border: '1px solid rgba(102, 102, 255, 0.3)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: metric.gradient,
      },
    }}
  >
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
      <Box>
        <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem', mb: 1 }}>
          {metric.label}
        </Typography>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
          {metric.value}
        </Typography>
        <Stack direction="row" alignItems="center" spacing={0.5}>
          {metric.trend === 'up' ? (
            <TrendingUp sx={{ fontSize: 16, color: COLORS.success }} />
          ) : (
            <TrendingDown sx={{ fontSize: 16, color: COLORS.error }} />
          )}
          <Typography
            sx={{
              fontSize: '0.875rem',
              color: metric.trend === 'up' ? COLORS.success : COLORS.error,
              fontWeight: 600,
            }}
          >
            {metric.change}
          </Typography>
        </Stack>
      </Box>
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: RADIUS.sm,
          background: metric.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <metric.icon sx={{ fontSize: 28, color: '#fff' }} />
      </Box>
    </Stack>
  </Card>
);

const ChartCard = ({ children }) => (
  <Card
    sx={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: RADIUS.md,
      p: 3,
      height: '100%',
    }}
  >
    {children}
  </Card>
);

// ==================== MAIN COMPONENT ====================

const ExportData = () => {
  const [selectedFormat, setSelectedFormat] = useState('csv');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleExport = (templateId) => {
    console.log('Exporting template:', templateId);
  };

  const handleDownload = (exportId) => {
    console.log('Downloading export:', exportId);
  };

  const handleDelete = (exportId) => {
    console.log('Deleting export:', exportId);
  };

  const filteredHistory = EXPORT_HISTORY.filter((exp) => {
    const matchesSearch = exp.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || exp.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
            💾 Export Data
          </Typography>
          <Typography sx={{ color: COLORS.text.secondary }}>
            Export platform data in multiple formats with customizable options
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            sx={{
              borderColor: 'rgba(255, 255, 255, 0.1)',
              color: '#fff',
              '&:hover': {
                borderColor: 'rgba(102, 102, 255, 0.5)',
                background: 'rgba(102, 102, 255, 0.1)',
              },
            }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<FileDownload />}
            sx={{
              background: GRADIENTS.primary,
              '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
            }}
          >
            New Export
          </Button>
        </Stack>
      </Stack>

      {/* Overall Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {OVERALL_METRICS.map((metric, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <MetricCard metric={metric} />
          </Grid>
        ))}
      </Grid>

      {/* Export Trends & Format Usage */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Export Activity by Format (Last 7 Days)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={EXPORT_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke={COLORS.text.secondary} />
                <YAxis stroke={COLORS.text.secondary} />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="csv"
                  stackId="1"
                  stroke={COLORS.chart.blue}
                  fill={COLORS.chart.blue}
                  fillOpacity={0.6}
                  name="CSV"
                />
                <Area
                  type="monotone"
                  dataKey="excel"
                  stackId="1"
                  stroke={COLORS.chart.green}
                  fill={COLORS.chart.green}
                  fillOpacity={0.6}
                  name="Excel"
                />
                <Area
                  type="monotone"
                  dataKey="json"
                  stackId="1"
                  stroke={COLORS.chart.orange}
                  fill={COLORS.chart.orange}
                  fillOpacity={0.6}
                  name="JSON"
                />
                <Area
                  type="monotone"
                  dataKey="pdf"
                  stackId="1"
                  stroke={COLORS.chart.purple}
                  fill={COLORS.chart.purple}
                  fillOpacity={0.6}
                  name="PDF"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} lg={4}>
          <ChartCard>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Format Usage Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={FORMAT_USAGE}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {FORMAT_USAGE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(17, 25, 40, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: RADIUS.sm,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.05)' }} />
            <Stack spacing={1.5}>
              {FORMAT_USAGE.map((format, index) => (
                <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Box sx={{ width: 12, height: 12, borderRadius: '50%', background: format.color }} />
                    <Typography sx={{ color: COLORS.text.secondary, fontSize: '0.875rem' }}>
                      {format.name}
                    </Typography>
                  </Stack>
                  <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                    {format.exports.toLocaleString()}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Quick Export Templates */}
      <ChartCard sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          ⚡ Quick Export Templates
        </Typography>
        <Grid container spacing={2}>
          {QUICK_EXPORT_TEMPLATES.map((template) => (
            <Grid item xs={12} sm={6} md={3} key={template.id}>
              <Card
                sx={{
                  background: 'rgba(102, 102, 255, 0.05)',
                  border: '1px solid rgba(102, 102, 255, 0.2)',
                  borderRadius: RADIUS.md,
                  p: 2.5,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(102, 102, 255, 0.1)',
                    transform: 'translateY(-4px)',
                  },
                }}
                onClick={() => handleExport(template.id)}
              >
                <Typography sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>{template.name}</Typography>
                <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 2, minHeight: 36 }}>
                  {template.description}
                </Typography>
                <Stack spacing={0.5} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>Records:</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#fff', fontWeight: 600 }}>
                      {template.estimatedRecords.toLocaleString()}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>Size:</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#fff', fontWeight: 600 }}>
                      {template.estimatedSize}
                    </Typography>
                  </Stack>
                </Stack>
                <Button
                  fullWidth
                  variant="contained"
                  size="small"
                  startIcon={<FileDownload />}
                  sx={{
                    background: GRADIENTS.primary,
                    '&:hover': { background: GRADIENTS.primary, opacity: 0.9 },
                  }}
                >
                  Export Now
                </Button>
                <Typography sx={{ fontSize: '0.7rem', color: COLORS.text.tertiary, textAlign: 'center', mt: 1 }}>
                  Last used: {template.lastUsed}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </ChartCard>

      {/* Export Formats */}
      <ChartCard sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          📄 Available Export Formats
        </Typography>
        <Grid container spacing={3}>
          {EXPORT_FORMATS.map((format, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card
                sx={{
                  background: 'rgba(102, 102, 255, 0.05)',
                  border: '1px solid rgba(102, 102, 255, 0.2)',
                  borderRadius: RADIUS.md,
                  p: 3,
                }}
              >
                <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: RADIUS.sm,
                      background: GRADIENTS.primary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <format.icon sx={{ fontSize: 28, color: '#fff' }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.25rem' }}>
                        {format.format}
                      </Typography>
                      <Chip
                        label={format.fileExtension}
                        size="small"
                        sx={{
                          background: 'rgba(102, 102, 255, 0.2)',
                          color: COLORS.primary,
                          fontSize: '0.7rem',
                        }}
                      />
                    </Stack>
                    <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary }}>
                      {format.description}
                    </Typography>
                  </Box>
                </Stack>

                <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 1 }}>
                      Best for:
                    </Typography>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {format.recommended.map((rec, idx) => (
                        <Chip
                          key={idx}
                          label={rec}
                          size="small"
                          sx={{
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: COLORS.success,
                            fontSize: '0.7rem',
                            mb: 0.5,
                          }}
                        />
                      ))}
                    </Stack>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                      Features:
                    </Typography>
                    <Stack spacing={0.25}>
                      {format.features.map((feature, idx) => (
                        <Typography key={idx} sx={{ fontSize: '0.7rem', color: COLORS.text.secondary }}>
                          • {feature}
                        </Typography>
                      ))}
                    </Stack>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary, mb: 0.5 }}>
                      Limitations:
                    </Typography>
                    <Stack spacing={0.25}>
                      {format.limitations.map((limit, idx) => (
                        <Typography key={idx} sx={{ fontSize: '0.7rem', color: COLORS.text.secondary }}>
                          • {limit}
                        </Typography>
                      ))}
                    </Stack>
                  </Grid>
                </Grid>
              </Card>
            </Grid>
          ))}
        </Grid>
      </ChartCard>

      {/* Available Datasets */}
      <ChartCard sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          🗄️ Available Datasets
        </Typography>
        {DATA_CATEGORIES.map((category, index) => (
          <Accordion
            key={index}
            sx={{
              background: 'rgba(102, 102, 255, 0.05)',
              border: '1px solid rgba(102, 102, 255, 0.2)',
              borderRadius: RADIUS.sm,
              mb: 2,
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore sx={{ color: '#fff' }} />}
              sx={{
                '& .MuiAccordionSummary-content': { my: 1.5 },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} sx={{ width: '100%' }}>
                <Typography sx={{ fontSize: '1.5rem' }}>{category.icon}</Typography>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{category.category}</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                    {category.totalRecords.toLocaleString()} total records
                  </Typography>
                </Box>
                <Chip
                  label={`${category.datasets.length} datasets`}
                  size="small"
                  sx={{
                    background: 'rgba(102, 102, 255, 0.2)',
                    color: COLORS.primary,
                  }}
                />
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={1.5}>
                {category.datasets.map((dataset, idx) => (
                  <Stack
                    key={idx}
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{
                      p: 1.5,
                      background: 'rgba(255, 255, 255, 0.02)',
                      borderRadius: RADIUS.sm,
                    }}
                  >
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                        {dataset.name}
                      </Typography>
                      <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          {dataset.records.toLocaleString()} records
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          {dataset.size}
                        </Typography>
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          {dataset.fields} fields
                        </Typography>
                      </Stack>
                    </Box>
                    <FormControlLabel control={<Checkbox />} label="" />
                  </Stack>
                ))}
              </Stack>
            </AccordionDetails>
          </Accordion>
        ))}
      </ChartCard>

      {/* Search and Filter */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          p: 3,
          mb: 3,
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search export history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: COLORS.text.secondary }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#fff',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                  '&:hover fieldset': { borderColor: 'rgba(102, 102, 255, 0.5)' },
                  '&.Mui-focused fieldset': { borderColor: COLORS.primary },
                },
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                displayEmpty
                sx={{
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(102, 102, 255, 0.5)',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: COLORS.primary,
                  },
                  '& .MuiSvgIcon-root': { color: COLORS.text.secondary },
                }}
              >
                <MenuItem value="all">All Statuses</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="processing">Processing</MenuItem>
                <MenuItem value="failed">Failed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Card>

      {/* Export History Table */}
      <Card
        sx={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: RADIUS.md,
          overflow: 'hidden',
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'rgba(102, 102, 255, 0.05)' }}>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Export Name
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Format
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Category
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Size
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Records
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Status
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Created
                </TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredHistory.map((exp) => (
                <TableRow
                  key={exp.id}
                  sx={{
                    '&:hover': {
                      background: 'rgba(102, 102, 255, 0.05)',
                    },
                  }}
                >
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>{exp.name}</Typography>
                      {exp.status === 'Completed' && (
                        <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                          Expires: {exp.expiresAt}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={exp.format}
                      size="small"
                      sx={{
                        background: 'rgba(102, 102, 255, 0.1)',
                        color: COLORS.primary,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {exp.category}
                  </TableCell>
                  <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {exp.size}
                  </TableCell>
                  <TableCell sx={{ color: COLORS.text.secondary, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    {exp.records.toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip
                      label={exp.status}
                      size="small"
                      icon={
                        exp.status === 'Completed' ? (
                          <CheckCircle sx={{ fontSize: 12 }} />
                        ) : exp.status === 'Processing' ? (
                          <Pending sx={{ fontSize: 12 }} />
                        ) : (
                          <ErrorIcon sx={{ fontSize: 12 }} />
                        )
                      }
                      sx={{
                        background:
                          exp.status === 'Completed'
                            ? 'rgba(16, 185, 129, 0.1)'
                            : exp.status === 'Processing'
                            ? 'rgba(245, 158, 11, 0.1)'
                            : 'rgba(239, 68, 68, 0.1)',
                        color:
                          exp.status === 'Completed'
                            ? COLORS.success
                            : exp.status === 'Processing'
                            ? COLORS.warning
                            : COLORS.error,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box>
                      <Typography sx={{ fontSize: '0.875rem', color: COLORS.text.secondary }}>
                        {new Date(exp.createdAt).toLocaleDateString()}
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: COLORS.text.tertiary }}>
                        by {exp.createdBy}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack direction="row" spacing={0.5}>
                      {exp.status === 'Completed' && (
                        <IconButton
                          size="small"
                          onClick={() => handleDownload(exp.id)}
                          sx={{ color: COLORS.success }}
                        >
                          <CloudDownload sx={{ fontSize: 18 }} />
                        </IconButton>
                      )}
                      <IconButton size="small" sx={{ color: COLORS.info }}>
                        <Visibility sx={{ fontSize: 18 }} />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(exp.id)}
                        sx={{ color: COLORS.error }}
                      >
                        <Delete sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default ExportData;