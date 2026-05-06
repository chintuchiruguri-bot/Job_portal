/**
 * ============================================================
 * 📊 PERFORMANCE - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive company performance analytics:
 * - Performance metrics dashboard
 * - Job posting analytics
 * - Application metrics
 * - Hiring success rates
 * - Response time tracking
 * - Performance trends (charts)
 * - Top/bottom performers
 * - Industry benchmarks
 * - Time period filtering
 * - Performance scoring (0-100)
 * - Comparative analysis
 * - KPI tracking
 * - Dark glassmorphism theme
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Menu,
  MenuItem,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  LinearProgress,
  Badge,
  Tabs,
  Tab,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Search as SearchIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Close as CloseIcon,
  Download as DownloadIcon,
  Business as BusinessIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Visibility as ViewIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  TrendingFlat as TrendingFlatIcon,
  Timeline as TimelineIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Assessment as AssessmentIcon,
  Star as StarIcon,
  StarHalf as StarHalfIcon,
  StarBorder as StarBorderIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Speed as SpeedIcon,
  People as PeopleIcon,
  Work as WorkIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  EmojiEvents as TrophyIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

// ============================================================
// STYLED COMPONENTS (Dark Glassmorphism Theme)
// ============================================================

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: 'transparent',
}));

const StatsCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const GridCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'transparent',
  '& .MuiTableCell-root': {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
  },
  '& .MuiTableRow-root:hover': {
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  color: '#fff',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#667eea',
  },
  '& .MuiSvgIcon-root': {
    color: '#fff',
  },
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: '#667eea',
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const PerformanceBadge = styled(Chip)(({ score }) => {
  let colors;
  if (score >= 90) {
    colors = { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' };
  } else if (score >= 75) {
    colors = { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' };
  } else if (score >= 60) {
    colors = { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' };
  } else if (score >= 40) {
    colors = { bg: 'rgba(249, 115, 22, 0.2)', border: '#f97316', text: '#f97316' };
  } else {
    colors = { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' };
  }

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

// ============================================================
// CHART COLORS
// ============================================================

const CHART_COLORS = {
  primary: '#667eea',
  success: '#22c55e',
  warning: '#fbbf24',
  error: '#ef4444',
  info: '#3b82f6',
  purple: '#8b5cf6',
  orange: '#f97316',
  pink: '#ec4899',
};

const PIE_COLORS = ['#667eea', '#22c55e', '#fbbf24', '#ef4444', '#8b5cf6', '#3b82f6'];

// ============================================================
// MOCK DATA - COMPANY PERFORMANCE
// ============================================================

const mockCompanyPerformance = [
  {
    id: 1,
    name: 'Tech Innovations Pvt Ltd',
    industry: 'IT & Software',
    performanceScore: 94,
    jobsPosted: 45,
    activeJobs: 12,
    totalApplications: 1250,
    qualifiedApplications: 890,
    interviews: 234,
    hires: 67,
    responseRate: 98,
    avgResponseTime: 12, // hours
    hiringSuccessRate: 85,
    candidateSatisfaction: 92,
    trend: 'up',
    monthlyGrowth: 12,
  },
  {
    id: 2,
    name: 'Global Finance Solutions',
    industry: 'Finance & Banking',
    performanceScore: 98,
    jobsPosted: 67,
    activeJobs: 23,
    totalApplications: 2890,
    qualifiedApplications: 2340,
    interviews: 567,
    hires: 145,
    responseRate: 100,
    avgResponseTime: 8,
    hiringSuccessRate: 92,
    candidateSatisfaction: 96,
    trend: 'up',
    monthlyGrowth: 18,
  },
  {
    id: 4,
    name: 'Manufacturing Excellence Ltd',
    industry: 'Manufacturing',
    performanceScore: 72,
    jobsPosted: 38,
    activeJobs: 15,
    totalApplications: 890,
    qualifiedApplications: 560,
    interviews: 145,
    hires: 34,
    responseRate: 78,
    avgResponseTime: 36,
    hiringSuccessRate: 68,
    candidateSatisfaction: 75,
    trend: 'flat',
    monthlyGrowth: 0,
  },
  {
    id: 6,
    name: 'E-Shop India',
    industry: 'E-commerce',
    performanceScore: 88,
    jobsPosted: 52,
    activeJobs: 11,
    totalApplications: 654,
    qualifiedApplications: 489,
    interviews: 167,
    hires: 48,
    responseRate: 95,
    avgResponseTime: 14,
    hiringSuccessRate: 80,
    candidateSatisfaction: 88,
    trend: 'up',
    monthlyGrowth: 8,
  },
  {
    id: 10,
    name: 'Hospitality Services Ltd',
    industry: 'Hospitality',
    performanceScore: 65,
    jobsPosted: 89,
    activeJobs: 18,
    totalApplications: 1680,
    qualifiedApplications: 890,
    interviews: 234,
    hires: 56,
    responseRate: 72,
    avgResponseTime: 48,
    hiringSuccessRate: 62,
    candidateSatisfaction: 68,
    trend: 'down',
    monthlyGrowth: -5,
  },
];

// Mock trend data
const mockTrendData = [
  { month: 'Jul', jobPosts: 145, applications: 3200, hires: 89 },
  { month: 'Aug', jobPosts: 178, applications: 3890, hires: 112 },
  { month: 'Sep', jobPosts: 165, applications: 3650, hires: 98 },
  { month: 'Oct', jobPosts: 198, applications: 4250, hires: 134 },
  { month: 'Nov', jobPosts: 215, applications: 4680, hires: 156 },
  { month: 'Dec', jobPosts: 234, applications: 5120, hires: 178 },
  { month: 'Jan', jobPosts: 291, applications: 6664, hires: 350 },
];

// Industry performance data
const mockIndustryData = [
  { name: 'IT & Software', value: 35, companies: 8 },
  { name: 'Finance', value: 22, companies: 5 },
  { name: 'E-commerce', value: 18, companies: 4 },
  { name: 'Manufacturing', value: 12, companies: 3 },
  { name: 'Healthcare', value: 8, companies: 2 },
  { name: 'Other', value: 5, companies: 1 },
];

// Calculate statistics
const calculateStats = (companies) => {
  const total = companies.length;
  const avgScore = Math.round(companies.reduce((sum, c) => sum + c.performanceScore, 0) / total);
  const topPerformers = companies.filter(c => c.performanceScore >= 90).length;
  const needsAttention = companies.filter(c => c.performanceScore < 70).length;
  const totalJobs = companies.reduce((sum, c) => sum + c.jobsPosted, 0);
  const totalHires = companies.reduce((sum, c) => sum + c.hires, 0);
  const avgHiringRate = Math.round(companies.reduce((sum, c) => sum + c.hiringSuccessRate, 0) / total);

  return { total, avgScore, topPerformers, needsAttention, totalJobs, totalHires, avgHiringRate };
};

// ============================================================
// PERFORMANCE DETAILS DIALOG
// ============================================================

const PerformanceDetailsDialog = ({ open, onClose, company }) => {
  const [tabValue, setTabValue] = useState(0);

  if (!company) return null;

  // Calculate conversion funnel
  const conversionFunnel = [
    { stage: 'Applications', value: company.totalApplications, percentage: 100 },
    { 
      stage: 'Qualified', 
      value: company.qualifiedApplications, 
      percentage: Math.round((company.qualifiedApplications / company.totalApplications) * 100) 
    },
    { 
      stage: 'Interviews', 
      value: company.interviews, 
      percentage: Math.round((company.interviews / company.totalApplications) * 100) 
    },
    { 
      stage: 'Hires', 
      value: company.hires, 
      percentage: Math.round((company.hires / company.totalApplications) * 100) 
    },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: '#667eea', width: 56, height: 56 }}>
              <AssessmentIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {company.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <PerformanceBadge
                  label={`${company.performanceScore}% Score`}
                  score={company.performanceScore}
                  size="small"
                />
                {company.trend === 'up' && (
                  <Chip
                    icon={<TrendingUpIcon sx={{ fontSize: 14 }} />}
                    label={`+${company.monthlyGrowth}%`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(34, 197, 94, 0.2)',
                      color: '#22c55e',
                      border: '1px solid #22c55e',
                      fontSize: '0.7rem',
                    }}
                  />
                )}
                {company.trend === 'down' && (
                  <Chip
                    icon={<TrendingDownIcon sx={{ fontSize: 14 }} />}
                    label={`${company.monthlyGrowth}%`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(239, 68, 68, 0.2)',
                      color: '#ef4444',
                      border: '1px solid #ef4444',
                      fontSize: '0.7rem',
                    }}
                  />
                )}
              </Box>
            </Box>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#fff' }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 48 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Recruitment Funnel" />
          <Tab label="Performance Metrics" />
        </Tabs>

        {/* Tab 1: Overview */}
        {tabValue === 0 && (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Job Posting Activity
                  </Typography>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <WorkIcon sx={{ fontSize: 18, color: '#667eea', mr: 1.5 }} />
                      <ListItemText
                        primary="Total Jobs Posted"
                        secondary={company.jobsPosted}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <AssignmentIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                      <ListItemText
                        primary="Active Jobs"
                        secondary={company.activeJobs}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                  </List>
                </InfoCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Application Metrics
                  </Typography>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <PeopleIcon sx={{ fontSize: 18, color: '#8b5cf6', mr: 1.5 }} />
                      <ListItemText
                        primary="Total Applications"
                        secondary={company.totalApplications.toLocaleString()}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <CheckCircleIcon sx={{ fontSize: 18, color: '#22c55e', mr: 1.5 }} />
                      <ListItemText
                        primary="Qualified Applications"
                        secondary={company.qualifiedApplications.toLocaleString()}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                  </List>
                </InfoCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Hiring Performance
                  </Typography>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <TrophyIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                      <ListItemText
                        primary="Total Hires"
                        secondary={company.hires}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <SpeedIcon sx={{ fontSize: 18, color: '#3b82f6', mr: 1.5 }} />
                      <ListItemText
                        primary="Success Rate"
                        secondary={`${company.hiringSuccessRate}%`}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                  </List>
                </InfoCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                    Response Metrics
                  </Typography>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ScheduleIcon sx={{ fontSize: 18, color: '#ec4899', mr: 1.5 }} />
                      <ListItemText
                        primary="Avg Response Time"
                        secondary={`${company.avgResponseTime}h`}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <StarIcon sx={{ fontSize: 18, color: '#fbbf24', mr: 1.5 }} />
                      <ListItemText
                        primary="Response Rate"
                        secondary={`${company.responseRate}%`}
                        primaryTypographyProps={{ sx: { color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' } }}
                        secondaryTypographyProps={{ sx: { color: '#fff', fontWeight: 700, fontSize: '1.5rem' } }}
                      />
                    </ListItem>
                  </List>
                </InfoCard>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Tab 2: Recruitment Funnel */}
        {tabValue === 1 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 3 }}>
                Candidate Conversion Funnel
              </Typography>
              {conversionFunnel.map((stage, index) => (
                <Box key={stage.stage} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {stage.stage}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {stage.value.toLocaleString()} ({stage.percentage}%)
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={stage.percentage}
                    sx={{
                      height: 12,
                      borderRadius: 6,
                      bgcolor: 'rgba(255,255,255,0.1)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: PIE_COLORS[index],
                        borderRadius: 6,
                      },
                    }}
                  />
                  {index < conversionFunnel.length - 1 && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
                      <TrendingDownIcon sx={{ color: 'rgba(255,255,255,0.3)' }} />
                    </Box>
                  )}
                </Box>
              ))}
            </InfoCard>

            <InfoCard>
              <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                Conversion Rates
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box sx={{ p: 2, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Application → Qualified
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {Math.round((company.qualifiedApplications / company.totalApplications) * 100)}%
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ p: 2, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Qualified → Interview
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {Math.round((company.interviews / company.qualifiedApplications) * 100)}%
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ p: 2, bgcolor: 'rgba(251, 191, 36, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Interview → Hire
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                      {Math.round((company.hires / company.interviews) * 100)}%
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ p: 2, bgcolor: 'rgba(139, 92, 246, 0.1)', borderRadius: 2 }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Overall Success Rate
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                      {Math.round((company.hires / company.totalApplications) * 100)}%
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Tab 3: Performance Metrics */}
        {tabValue === 2 && (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <InfoCard>
                  <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 3 }}>
                    Performance Score Breakdown
                  </Typography>
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" sx={{ color: '#fff' }}>Overall Score</Typography>
                      <Typography variant="h5" sx={{ color: '#667eea', fontWeight: 700 }}>
                        {company.performanceScore}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={company.performanceScore}
                      sx={{
                        height: 16,
                        borderRadius: 8,
                        bgcolor: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: company.performanceScore >= 90 ? '#22c55e' : company.performanceScore >= 75 ? '#8b5cf6' : '#fbbf24',
                          borderRadius: 8,
                        },
                      }}
                    />
                  </Box>

                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Response Rate
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                            {company.responseRate}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={company.responseRate}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': { bgcolor: '#22c55e', borderRadius: 3 },
                          }}
                        />
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Hiring Success Rate
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                            {company.hiringSuccessRate}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={company.hiringSuccessRate}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': { bgcolor: '#8b5cf6', borderRadius: 3 },
                          }}
                        />
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Candidate Satisfaction
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                            {company.candidateSatisfaction}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={company.candidateSatisfaction}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': { bgcolor: '#fbbf24', borderRadius: 3 },
                          }}
                        />
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Response Speed (Inverted)
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                            {company.avgResponseTime}h
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={100 - Math.min(company.avgResponseTime, 100)}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': { bgcolor: '#3b82f6', borderRadius: 3 },
                          }}
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </InfoCard>
              </Grid>
            </Grid>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const Performance = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    timePeriod: 'month',
    performanceLevel: 'all',
  });

  const stats = calculateStats(mockCompanyPerformance);

  // Filtering & Search Logic
  const filteredCompanies = useMemo(() => {
    return mockCompanyPerformance.filter(company => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.industry.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.performanceLevel === 'excellent' && company.performanceScore < 90) return false;
      if (filters.performanceLevel === 'good' && (company.performanceScore < 75 || company.performanceScore >= 90)) return false;
      if (filters.performanceLevel === 'needsAttention' && company.performanceScore >= 70) return false;

      return true;
    });
  }, [searchQuery, filters]);

  // Pagination
  const paginatedCompanies = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredCompanies.slice(start, start + rowsPerPage);
  }, [filteredCompanies, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedCompanies.map(c => c.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (company) => {
    setSelectedCompany(company);
    setDetailsDialogOpen(true);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${filteredCompanies.length} performance reports to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get performance rating
  const getPerformanceRating = (score) => {
    if (score >= 90) return { label: 'Excellent', color: '#22c55e', icon: StarIcon };
    if (score >= 75) return { label: 'Very Good', color: '#8b5cf6', icon: StarIcon };
    if (score >= 60) return { label: 'Good', color: '#fbbf24', icon: StarHalfIcon };
    if (score >= 40) return { label: 'Fair', color: '#f97316', icon: StarHalfIcon };
    return { label: 'Needs Improvement', color: '#ef4444', icon: StarBorderIcon };
  };

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Performance
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.avgScore}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <AssessmentIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Top Performers
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.topPerformers}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <TrophyIcon sx={{ color: '#22c55e', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Needs Attention
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.needsAttention}
                </Typography>
              </Box>
              <Badge badgeContent={stats.needsAttention} color="error">
                <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                  <WarningIcon sx={{ color: '#ef4444', fontSize: 28 }} />
                </Avatar>
              </Badge>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Hiring Rate
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.avgHiringRate}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <SpeedIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER CHARTS SECTION
  // ============================================================
  const renderCharts = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {/* Performance Trend Chart */}
      <Grid item xs={12} lg={8}>
        <DataCard>
          <CardContent>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Performance Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockTrendData}>
                <defs>
                  <linearGradient id="colorJobs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#667eea" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHires" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#fff" />
                <YAxis stroke="#fff" />
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="jobPosts"
                  stroke="#667eea"
                  fillOpacity={1}
                  fill="url(#colorJobs)"
                  name="Job Posts"
                />
                <Area
                  type="monotone"
                  dataKey="applications"
                  stroke="#22c55e"
                  fillOpacity={1}
                  fill="url(#colorApps)"
                  name="Applications"
                />
                <Area
                  type="monotone"
                  dataKey="hires"
                  stroke="#fbbf24"
                  fillOpacity={1}
                  fill="url(#colorHires)"
                  name="Hires"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </DataCard>
      </Grid>

      {/* Industry Distribution Chart */}
      <Grid item xs={12} lg={4}>
        <DataCard>
          <CardContent>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
              Industry Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={mockIndustryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {mockIndustryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{
                    background: 'rgba(30, 30, 46, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 8,
                    color: '#fff',
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          </CardContent>
        </DataCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <SearchField
          placeholder="Search by company name, industry..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newView) => newView && setViewMode(newView)}
            size="small"
            sx={{
              '& .MuiToggleButton-root': {
                color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.2)',
                '&.Mui-selected': {
                  background: 'rgba(102, 126, 234, 0.2)',
                  color: '#667eea',
                  border: '1px solid #667eea',
                },
              },
            }}
          >
            <ToggleButton value="table"><TableViewIcon /></ToggleButton>
            <ToggleButton value="grid"><GridViewIcon /></ToggleButton>
          </ToggleButtonGroup>

          <Tooltip title="Refresh">
            <ActionButton><RefreshIcon /></ActionButton>
          </Tooltip>

          <Tooltip title="Export">
            <ActionButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <ExportIcon />
            </ActionButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              sx: {
                background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <MenuItem onClick={() => handleExport('excel')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to Excel
            </MenuItem>
            <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to CSV
            </MenuItem>
            <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
              <DownloadIcon sx={{ mr: 1 }} /> Export to PDF
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Filters */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Time Period</InputLabel>
            <StyledSelect
              value={filters.timePeriod}
              onChange={(e) => setFilters({ ...filters, timePeriod: e.target.value })}
              label="Time Period"
            >
              <MenuItem value="week" sx={{ color: '#fff' }}>This Week</MenuItem>
              <MenuItem value="month" sx={{ color: '#fff' }}>This Month</MenuItem>
              <MenuItem value="quarter" sx={{ color: '#fff' }}>This Quarter</MenuItem>
              <MenuItem value="year" sx={{ color: '#fff' }}>This Year</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Performance Level</InputLabel>
            <StyledSelect
              value={filters.performanceLevel}
              onChange={(e) => setFilters({ ...filters, performanceLevel: e.target.value })}
              label="Performance Level"
            >
              <MenuItem value="all" sx={{ color: '#fff' }}>All Levels</MenuItem>
              <MenuItem value="excellent" sx={{ color: '#fff' }}>Excellent (90%+)</MenuItem>
              <MenuItem value="good" sx={{ color: '#fff' }}>Good (75-89%)</MenuItem>
              <MenuItem value="needsAttention" sx={{ color: '#fff' }}>Needs Attention (&lt;70%)</MenuItem>
            </StyledSelect>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );

  // ============================================================
  // RENDER TABLE VIEW
  // ============================================================
  const renderTableView = () => (
    <DataCard>
      <StyledTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selected.length === paginatedCompanies.length && paginatedCompanies.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedCompanies.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Performance</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobs/Hires</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Success Rate</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Trend</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCompanies.map((company) => {
              const rating = getPerformanceRating(company.performanceScore);
              const RatingIcon = rating.icon;

              return (
                <TableRow key={company.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selected.includes(company.id)}
                      onChange={() => handleSelectOne(company.id)}
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ bgcolor: '#667eea' }}>
                        <BusinessIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {company.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          {company.industry}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <RatingIcon sx={{ fontSize: 16, color: rating.color }} />
                        <PerformanceBadge
                          label={`${company.performanceScore}%`}
                          score={company.performanceScore}
                          size="small"
                        />
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={company.performanceScore}
                        sx={{
                          height: 4,
                          borderRadius: 2,
                          bgcolor: 'rgba(255,255,255,0.1)',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: rating.color,
                            borderRadius: 2,
                          },
                        }}
                      />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {company.jobsPosted} / {company.hires}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#22c55e', fontWeight: 600 }}>
                      {company.hiringSuccessRate}%
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {company.trend === 'up' && (
                      <Chip
                        icon={<TrendingUpIcon sx={{ fontSize: 14 }} />}
                        label={`+${company.monthlyGrowth}%`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(34, 197, 94, 0.2)',
                          color: '#22c55e',
                          border: '1px solid #22c55e',
                          fontSize: '0.7rem',
                        }}
                      />
                    )}
                    {company.trend === 'down' && (
                      <Chip
                        icon={<TrendingDownIcon sx={{ fontSize: 14 }} />}
                        label={`${company.monthlyGrowth}%`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(239, 68, 68, 0.2)',
                          color: '#ef4444',
                          border: '1px solid #ef4444',
                          fontSize: '0.7rem',
                        }}
                      />
                    )}
                    {company.trend === 'flat' && (
                      <Chip
                        icon={<TrendingFlatIcon sx={{ fontSize: 14 }} />}
                        label="0%"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(156, 163, 175, 0.2)',
                          color: '#9ca3af',
                          border: '1px solid #9ca3af',
                          fontSize: '0.7rem',
                        }}
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(company)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredCompanies.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        sx={{ color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      />
    </DataCard>
  );

  // ============================================================
  // RENDER GRID VIEW
  // ============================================================
  const renderGridView = () => (
    <>
      <Grid container spacing={3}>
        {paginatedCompanies.map((company) => {
          const rating = getPerformanceRating(company.performanceScore);
          const RatingIcon = rating.icon;

          return (
            <Grid item xs={12} sm={6} md={4} key={company.id}>
              <GridCard>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                  <Checkbox
                    checked={selected.includes(company.id)}
                    onChange={() => handleSelectOne(company.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  <PerformanceBadge
                    label={`${company.performanceScore}%`}
                    score={company.performanceScore}
                    size="small"
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5 }}>
                    <BusinessIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center', mb: 0.5 }}>
                    {company.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                    {company.industry}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <RatingIcon sx={{ fontSize: 18, color: rating.color }} />
                    <Typography variant="caption" sx={{ color: rating.color, fontWeight: 600 }}>
                      {rating.label}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Performance Score
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={company.performanceScore}
                    sx={{
                      mt: 0.5,
                      height: 8,
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.1)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: rating.color,
                        borderRadius: 4,
                      },
                    }}
                  />
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Grid container spacing={1} sx={{ mb: 2 }}>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(102, 126, 234, 0.1)', borderRadius: 1 }}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Jobs
                      </Typography>
                      <Typography variant="h6" sx={{ color: '#667eea', fontWeight: 700 }}>
                        {company.jobsPosted}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(34, 197, 94, 0.1)', borderRadius: 1 }}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Hires
                      </Typography>
                      <Typography variant="h6" sx={{ color: '#22c55e', fontWeight: 700 }}>
                        {company.hires}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ textAlign: 'center', p: 1, bgcolor: 'rgba(139, 92, 246, 0.1)', borderRadius: 1 }}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        Success Rate
                      </Typography>
                      <Typography variant="h6" sx={{ color: '#8b5cf6', fontWeight: 700 }}>
                        {company.hiringSuccessRate}%
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                {company.trend === 'up' && (
                  <Chip
                    icon={<TrendingUpIcon />}
                    label={`Trending Up: +${company.monthlyGrowth}%`}
                    size="small"
                    sx={{
                      width: '100%',
                      bgcolor: 'rgba(34, 197, 94, 0.2)',
                      color: '#22c55e',
                      border: '1px solid #22c55e',
                      mb: 2,
                    }}
                  />
                )}

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(company)}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                  }}
                >
                  View Details
                </Button>
              </GridCard>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredCompanies.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          sx={{ color: '#fff' }}
        />
      </Box>
    </>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          Performance Analytics
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Comprehensive company performance metrics and trends
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Charts Section */}
      {renderCharts()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Performance Details Dialog */}
      <PerformanceDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        company={selectedCompany}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            borderRadius: 3,
            background: {
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }[snackbar.severity],
            color: '#fff',
            fontWeight: 700,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '& .MuiAlert-icon': { color: '#fff' },
            '& .MuiAlert-action': { color: '#fff' },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default Performance;