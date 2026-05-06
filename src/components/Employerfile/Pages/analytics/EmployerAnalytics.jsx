import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Alert,
  Tooltip,
  Divider,
  Stack,
  Avatar,
  AvatarGroup,
  Badge,
  ToggleButton,
  ToggleButtonGroup,
  Rating,
  CircularProgress,
  ListItem,
  ListItemIcon,
  ListItemText,
  List,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  TrendingUp,
  TrendingDown,
  People,
  Work,
  Schedule,
  AttachMoney,
  CheckCircle,
  Cancel,
  Pending,
  BarChart,
  PieChart,
  ShowChart,
  Assessment,
  FilterList,
  GetApp,
  Share,
  Refresh,
  MoreVert,
  InsertChart,
  Timeline,
  LinkedIn,
  Language,
  Business,
  Group,
  Person,
  School,
  LocationOn,
  Speed,
  Psychology,
  EmojiEvents,
  Star,
  Code,
  Description,
  PictureAsPdf,
  TableChart,
  DateRange,
  CalendarToday,
  ArrowUpward,
  ArrowDownward,
  Info,
  Warning,
  Check,
  Close,
  CloudDownload,
  Email,
  Print,
  Search,
  Visibility,
  ThumbUp,
  Security,
  Diversity3,
  AutoGraph,
  Insights,
  AdminPanelSettings,
  Campaign,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#0a0f1e' : '#f8fafc',
  minHeight: '100vh',
  paddingBottom: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '60vh',
    background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
}));

const HeaderSection = styled(Paper)(({ theme }) => ({
  borderRadius: 20,
  padding: theme.spacing(4),
  marginBottom: theme.spacing(3),
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
  animation: `${fadeIn} 0.6s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -100,
    right: -100,
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.8), rgba(255,255,255,0.2))',
    backgroundSize: '200% 100%',
    animation: `${shimmer} 2s linear infinite`,
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  background: theme.palette.mode === 'dark' 
    ? 'rgba(255, 255, 255, 0.05)' 
    : 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeIn} 0.5s ease-out backwards`,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover::before': {
    opacity: 1,
  },
}));

const MetricCard = styled(GlassCard)(({ theme, color = 'primary' }) => ({
  height: '100%',
  '& .metric-icon': {
    width: 60,
    height: 60,
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(2),
    background: `linear-gradient(135deg, ${theme.palette[color]?.main || '#667eea'} 0%, ${theme.palette[color]?.dark || '#764ba2'} 100%)`,
    color: '#fff',
    boxShadow: `0 8px 24px ${alpha(theme.palette[color]?.main || '#667eea', 0.3)}`,
    animation: `${float} 3s ease-in-out infinite`,
  },
  '& .trend-positive': {
    color: theme.palette.success.main,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  '& .trend-negative': {
    color: theme.palette.error.main,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' 
    ? 'rgba(255, 255, 255, 0.05)' 
    : 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(20px)',
  borderRadius: 16,
  padding: theme.spacing(1),
  marginBottom: theme.spacing(3),
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
  '& .MuiTabs-indicator': {
    height: '100%',
    borderRadius: 12,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    zIndex: 0,
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.95rem',
  minHeight: 48,
  color: theme.palette.text.secondary,
  zIndex: 1,
  transition: 'all 0.3s ease',
  '&.Mui-selected': {
    color: '#fff',
  },
  '&:hover': {
    color: theme.palette.primary.main,
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: 12,
  textTransform: 'none',
  fontWeight: 600,
  padding: '10px 24px',
  boxShadow: 'none',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
  },
}));

const ChartContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  background: theme.palette.mode === 'dark' 
    ? 'rgba(255, 255, 255, 0.03)' 
    : 'rgba(249, 250, 251, 0.8)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
  marginTop: theme.spacing(2),
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 8,
  borderRadius: 8,
  backgroundColor: alpha(theme.palette.primary.main, 0.1),
  '& .MuiLinearProgress-bar': {
    borderRadius: 8,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

// ==================== MOCK DATA ====================
const mockAnalyticsData = {
  overview: {
    totalJobs: 45,
    activeJobs: 32,
    totalApplications: 1250,
    newApplicationsThisWeek: 185,
    interviewsScheduled: 78,
    interviewsCompleted: 156,
    offersExtended: 23,
    totalHires: 18,
    avgTimeToHire: 28,
    avgCostPerHire: 4500,
    offerAcceptanceRate: 85,
    candidateSatisfaction: 4.5,
  },
  
  kpiMetrics: [
    {
      id: 1,
      title: 'Total Hires',
      value: '45',
      change: '+12%',
      trend: 'up',
      icon: CheckCircle,
      color: 'success',
      subtitle: 'This Quarter',
    },
    {
      id: 2,
      title: 'Avg. Time to Hire',
      value: '28 Days',
      change: '-5%',
      trend: 'up',
      icon: Schedule,
      color: 'info',
      subtitle: 'Improved',
    },
    {
      id: 3,
      title: 'Cost per Hire',
      value: '$4,500',
      change: '-8%',
      trend: 'up',
      icon: AttachMoney,
      color: 'warning',
      subtitle: 'Reduced',
    },
    {
      id: 4,
      title: 'Offer Acceptance',
      value: '85%',
      change: '+5%',
      trend: 'up',
      icon: EmojiEvents,
      color: 'secondary',
      subtitle: 'Success Rate',
    },
  ],

  hiringFunnel: [
    { stage: 'Applications', count: 1250, percentage: 100, color: '#667eea' },
    { stage: 'Screened', count: 625, percentage: 50, color: '#764ba2' },
    { stage: 'Interviewed', count: 312, percentage: 50, color: '#f093fb' },
    { stage: 'Offers', count: 53, percentage: 17, color: '#4facfe' },
    { stage: 'Hired', count: 45, percentage: 85, color: '#00f2fe' },
  ],

  departmentPerformance: [
    { 
      department: 'Engineering', 
      hires: 20, 
      avgTime: 32, 
      avgCost: 5500, 
      satisfaction: 4.3,
      icon: Code,
    },
    { 
      department: 'Product', 
      hires: 8, 
      avgTime: 28, 
      avgCost: 5200, 
      satisfaction: 4.4,
      icon: Psychology,
    },
    { 
      department: 'Design', 
      hires: 5, 
      avgTime: 24, 
      avgCost: 4800, 
      satisfaction: 4.5,
      icon: Business,
    },
    { 
      department: 'Sales', 
      hires: 7, 
      avgTime: 21, 
      avgCost: 3800, 
      satisfaction: 4.2,
      icon: TrendingUp,
    },
    { 
      department: 'Marketing', 
      hires: 5, 
      avgTime: 25, 
      avgCost: 4200, 
      satisfaction: 4.3,
      icon: Campaign,
    },
  ],

  sourcesData: [
    {
      source: 'LinkedIn',
      applications: 450,
      hires: 18,
      conversionRate: 4.0,
      avgCost: 3200,
      qualityScore: 4.3,
      icon: LinkedIn,
    },
    {
      source: 'Indeed',
      applications: 380,
      hires: 12,
      conversionRate: 3.2,
      avgCost: 2800,
      qualityScore: 3.8,
      icon: Work,
    },
    {
      source: 'Company Website',
      applications: 220,
      hires: 10,
      conversionRate: 4.5,
      avgCost: 1500,
      qualityScore: 4.5,
      icon: Language,
    },
    {
      source: 'Referrals',
      applications: 120,
      hires: 8,
      conversionRate: 6.7,
      avgCost: 800,
      qualityScore: 4.8,
      icon: Group,
    },
    {
      source: 'Recruiters',
      applications: 80,
      hires: 5,
      conversionRate: 6.3,
      avgCost: 4000,
      qualityScore: 4.2,
      icon: Person,
    },
  ],

  jobPerformance: [
    {
      title: 'Senior Full Stack Developer',
      applications: 450,
      shortlisted: 95,
      hired: 18,
      conversionRate: 4.0,
      qualityScore: 82,
      avgTimeToFill: 32,
      status: 'Active',
    },
    {
      title: 'Product Manager',
      applications: 280,
      shortlisted: 68,
      hired: 12,
      conversionRate: 4.3,
      qualityScore: 85,
      avgTimeToFill: 28,
      status: 'Active',
    },
    {
      title: 'UX Designer',
      applications: 220,
      shortlisted: 48,
      hired: 8,
      conversionRate: 3.6,
      qualityScore: 78,
      avgTimeToFill: 24,
      status: 'Filled',
    },
    {
      title: 'Data Scientist',
      applications: 180,
      shortlisted: 42,
      hired: 5,
      conversionRate: 2.8,
      qualityScore: 88,
      avgTimeToFill: 35,
      status: 'Active',
    },
    {
      title: 'DevOps Engineer',
      applications: 120,
      shortlisted: 28,
      hired: 4,
      conversionRate: 3.3,
      qualityScore: 80,
      avgTimeToFill: 30,
      status: 'Active',
    },
  ],

  weeklyTrends: [
    { week: 'Week 1', applications: 280, reviewed: 245, shortlisted: 58 },
    { week: 'Week 2', applications: 295, reviewed: 268, shortlisted: 62 },
    { week: 'Week 3', applications: 310, reviewed: 285, shortlisted: 68 },
    { week: 'Week 4', applications: 365, reviewed: 310, shortlisted: 72 },
  ],

  candidateAnalytics: {
    experienceDistribution: [
      { level: 'Entry (0-2 yrs)', percentage: 28, count: 350 },
      { level: 'Mid (3-5 yrs)', percentage: 35, count: 438 },
      { level: 'Senior (6-10 yrs)', percentage: 25, count: 312 },
      { level: 'Lead (10+ yrs)', percentage: 12, count: 150 },
    ],
    educationDistribution: [
      { level: 'High School', percentage: 8, count: 100 },
      { level: "Bachelor's", percentage: 45, count: 562 },
      { level: "Master's", percentage: 35, count: 438 },
      { level: 'PhD', percentage: 12, count: 150 },
    ],
    topSkills: [
      { skill: 'JavaScript', count: 420, percentage: 75 },
      { skill: 'React', count: 385, percentage: 68 },
      { skill: 'Python', count: 340, percentage: 60 },
      { skill: 'Node.js', count: 310, percentage: 55 },
      { skill: 'SQL', count: 295, percentage: 52 },
      { skill: 'AWS', count: 280, percentage: 50 },
    ],
    topCities: [
      { city: 'San Francisco, CA', count: 285, percentage: 23 },
      { city: 'New York, NY', count: 240, percentage: 19 },
      { city: 'Seattle, WA', count: 185, percentage: 15 },
      { city: 'Austin, TX', count: 155, percentage: 12 },
      { city: 'Boston, MA', count: 130, percentage: 10 },
      { city: 'Other', count: 255, percentage: 21 },
    ],
  },

  aiInterviewInsights: {
    completionRate: 87,
    avgScore: 76,
    avgTimePerRound: 25,
    totalInterviews: 156,
    passRate: 68,
    roundStats: [
      {
        round: 'Round 1 - Technical',
        completed: 156,
        avgScore: 72,
        avgTime: 30,
        passRate: 75,
        difficulty: 'Medium',
      },
      {
        round: 'Round 2 - Behavioral',
        completed: 117,
        avgScore: 78,
        avgTime: 25,
        passRate: 70,
        difficulty: 'Medium',
      },
      {
        round: 'Round 3 - System Design',
        completed: 82,
        avgScore: 80,
        avgTime: 35,
        passRate: 65,
        difficulty: 'Hard',
      },
    ],
    performanceByExperience: [
      { level: 'Fresher (0-2 yrs)', avgScore: 68, passRate: 62, count: 45 },
      { level: 'Mid (3-5 yrs)', avgScore: 76, passRate: 70, count: 58 },
      { level: 'Senior (6-10 yrs)', avgScore: 82, passRate: 75, count: 38 },
      { level: 'Expert (10+ yrs)', avgScore: 88, passRate: 82, count: 15 },
    ],
    topPerformers: [
      { 
        name: 'Alice Johnson',
        score: 95,
        rounds: 3,
        avgTime: 22,
        experience: 'Senior',
        position: 'Full Stack Developer',
      },
      { 
        name: 'Bob Smith',
        score: 92,
        rounds: 3,
        avgTime: 24,
        experience: 'Senior',
        position: 'DevOps Engineer',
      },
      { 
        name: 'Carol White',
        score: 90,
        rounds: 3,
        avgTime: 26,
        experience: 'Mid-Level',
        position: 'Frontend Developer',
      },
    ],
  },

  diversityMetrics: {
    genderDistribution: [
      { category: 'Male', percentage: 52, count: 650 },
      { category: 'Female', percentage: 45, count: 562 },
      { category: 'Non-Binary', percentage: 2, count: 25 },
      { category: 'Prefer not to say', percentage: 1, count: 13 },
    ],
    ethnicityData: [
      { ethnicity: 'Asian', percentage: 35 },
      { ethnicity: 'White', percentage: 30 },
      { ethnicity: 'Hispanic/Latino', percentage: 15 },
      { ethnicity: 'Black/African American', percentage: 12 },
      { ethnicity: 'Other', percentage: 8 },
    ],
    diversityScore: 78,
    inclusionScore: 82,
    payEquityScore: 85,
  },

  teamAnalytics: [
    {
      name: 'Sarah Williams',
      role: 'Senior Recruiter',
      hires: 12,
      avgTime: 22,
      interviews: 45,
      satisfaction: 4.8,
      efficiency: 92,
    },
    {
      name: 'Mike Johnson',
      role: 'Recruiter',
      hires: 10,
      avgTime: 25,
      interviews: 38,
      satisfaction: 4.6,
      efficiency: 88,
    },
    {
      name: 'David Lee',
      role: 'Hiring Manager',
      hires: 8,
      avgTime: 28,
      interviews: 32,
      satisfaction: 4.7,
      efficiency: 85,
    },
    {
      name: 'Emily Chen',
      role: 'Recruiter',
      hires: 7,
      avgTime: 24,
      interviews: 28,
      satisfaction: 4.5,
      efficiency: 86,
    },
  ],
};

// ==================== MAIN COMPONENT ====================
const EmployerAnalytics = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [dateRange, setDateRange] = useState('last30days');
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [filterMenuAnchor, setFilterMenuAnchor] = useState(null);

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  // ==================== OVERVIEW TAB ====================
  const OverviewTab = () => (
    <Box>
      {/* KPI Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {mockAnalyticsData.kpiMetrics.map((metric, index) => (
          <Grid item xs={12} sm={6} md={3} key={metric.id}>
            <MetricCard color={metric.color} sx={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent>
                <Box className="metric-icon">
                  <metric.icon sx={{ fontSize: 32 }} />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {metric.title}
                </Typography>
                <Box className={metric.trend === 'up' ? 'trend-positive' : 'trend-negative'}>
                  {metric.trend === 'up' ? <TrendingUp fontSize="small" /> : <TrendingDown fontSize="small" />}
                  <Typography variant="body2" fontWeight={600}>
                    {metric.change}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    {metric.subtitle}
                  </Typography>
                </Box>
              </CardContent>
            </MetricCard>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Hiring Funnel */}
        <Grid item xs={12} md={8}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                📊 Hiring Funnel Analysis
              </Typography>
              {mockAnalyticsData.hiringFunnel.map((stage, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      {stage.stage}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Chip 
                        label={`${stage.count}`} 
                        size="small" 
                        sx={{ 
                          fontWeight: 600,
                          bgcolor: alpha(stage.color, 0.1),
                          color: stage.color,
                        }} 
                      />
                      <Typography variant="body2" color="text.secondary">
                        {stage.percentage}%
                      </Typography>
                    </Stack>
                  </Stack>
                  <LinearProgress 
                    variant="determinate" 
                    value={stage.percentage} 
                    sx={{
                      height: 8,
                      borderRadius: 8,
                      bgcolor: alpha(stage.color, 0.1),
                      '& .MuiLinearProgress-bar': {
                        bgcolor: stage.color,
                        borderRadius: 8,
                      },
                    }}
                  />
                </Box>
              ))}
              <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
                Overall conversion rate: <strong>3.6%</strong> (45 hires from 1,250 applications)
              </Alert>
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={4}>
          <Stack spacing={2}>
            <GlassCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  ⚡ Quick Stats
                </Typography>
                <Stack spacing={2}>
                  {[
                    { label: 'New This Week', value: '185', color: 'info' },
                    { label: 'Pending Review', value: '325', color: 'warning' },
                    { label: 'Shortlisted', value: '245', color: 'secondary' },
                    { label: 'Hired', value: '45', color: 'success' },
                  ].map((stat, index) => (
                    <Paper
                      key={index}
                      sx={{
                        p: 2,
                        bgcolor: alpha(stat.color === 'info' ? '#2196f3' : 
                                      stat.color === 'warning' ? '#ff9800' :
                                      stat.color === 'secondary' ? '#9c27b0' : '#4caf50', 0.08),
                        borderRadius: 2,
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
                        {stat.value}
                      </Typography>
                    </Paper>
                  ))}
                </Stack>
              </CardContent>
            </GlassCard>

            {/* Quality Metrics */}
            <GlassCard>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  🎯 Quality Metrics
                </Typography>
                <Stack spacing={2}>
                  {[
                    { label: 'Quality of Hire', value: 84, color: '#4caf50' },
                    { label: 'Retention Rate', value: 92, color: '#2196f3' },
                    { label: 'Satisfaction', value: 90, color: '#ff9800' },
                  ].map((metric, index) => (
                    <Box key={index}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="body2">{metric.label}</Typography>
                        <Typography variant="body2" fontWeight={600}>{metric.value}%</Typography>
                      </Stack>
                      <LinearProgress 
                        variant="determinate" 
                        value={metric.value}
                        sx={{
                          height: 6,
                          borderRadius: 6,
                          bgcolor: alpha(metric.color, 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: metric.color,
                            borderRadius: 6,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </GlassCard>
          </Stack>
        </Grid>

        {/* Department Performance */}
        <Grid item xs={12}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                🏢 Department Performance
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700 }}>Hires</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700 }}>Avg. Time (Days)</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700 }}>Avg. Cost</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700 }}>Satisfaction</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockAnalyticsData.departmentPerformance.map((dept, index) => (
                      <TableRow 
                        key={index}
                        sx={{
                          '&:hover': { bgcolor: alpha('#667eea', 0.05) },
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ bgcolor: '#667eea', width: 32, height: 32 }}>
                              <dept.icon fontSize="small" />
                            </Avatar>
                            <Typography fontWeight={600}>{dept.department}</Typography>
                          </Stack>
                        </TableCell>
                        <TableCell align="center">
                          <Chip label={dept.hires} color="primary" size="small" />
                        </TableCell>
                        <TableCell align="center">{dept.avgTime}</TableCell>
                        <TableCell align="center">${dept.avgCost.toLocaleString()}</TableCell>
                        <TableCell align="center">
                          <Stack direction="row" spacing={0.5} justifyContent="center">
                            <Rating value={dept.satisfaction} readOnly precision={0.1} size="small" />
                            <Typography variant="body2" color="text.secondary">
                              {dept.satisfaction}
                            </Typography>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Top Performers */}
        <Grid item xs={12}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                ⭐ Top Performers
              </Typography>
              <Grid container spacing={2}>
                {mockAnalyticsData.teamAnalytics.slice(0, 3).map((member, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, ${
                          index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32'
                        }15, transparent)`,
                        border: `2px solid ${
                          index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32'
                        }30`,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          top: -10,
                          right: -10,
                          fontSize: 80,
                          fontWeight: 900,
                          color: alpha('#000', 0.03),
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                        <Avatar
                          sx={{
                            width: 56,
                            height: 56,
                            bgcolor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32',
                            fontWeight: 700,
                          }}
                        >
                          {index + 1}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {member.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {member.role}
                          </Typography>
                        </Box>
                      </Stack>
                      <Grid container spacing={1}>
                        <Grid item xs={4}>
                          <Paper sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {member.hires}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Hires
                            </Typography>
                          </Paper>
                        </Grid>
                        <Grid item xs={4}>
                          <Paper sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {member.avgTime}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Days
                            </Typography>
                          </Paper>
                        </Grid>
                        <Grid item xs={4}>
                          <Paper sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                            <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5}>
                              <Star sx={{ fontSize: 16, color: '#ffd700' }} />
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                {member.satisfaction}
                              </Typography>
                            </Stack>
                            <Typography variant="caption" color="text.secondary">
                              Rating
                            </Typography>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );

  // ==================== RECRUITMENT METRICS TAB ====================
  const RecruitmentMetricsTab = () => (
    <Box>
      <Grid container spacing={3}>
        {/* Time Metrics */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                ⏱️ Time Metrics
              </Typography>
              <Stack spacing={3}>
                {[
                  { label: 'Time to Hire', value: '28 days', target: '30 days', percentage: 93, status: 'success' },
                  { label: 'Time to Fill', value: '35 days', target: '40 days', percentage: 87, status: 'success' },
                  { label: 'Time in Screening', value: '5 days', target: '7 days', percentage: 71, status: 'warning' },
                  { label: 'Time in Interview', value: '12 days', target: '14 days', percentage: 85, status: 'success' },
                ].map((metric, index) => (
                  <Box key={index}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2" fontWeight={600}>
                        {metric.label}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {metric.value}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          / {metric.target}
                        </Typography>
                      </Stack>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={metric.percentage}
                      sx={{
                        height: 8,
                        borderRadius: 8,
                        bgcolor: alpha(metric.status === 'success' ? '#4caf50' : '#ff9800', 0.1),
                        '& .MuiLinearProgress-bar': {
                          bgcolor: metric.status === 'success' ? '#4caf50' : '#ff9800',
                          borderRadius: 8,
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Cost Metrics */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                💰 Cost Metrics
              </Typography>
              <Stack spacing={3}>
                {[
                  { label: 'Average Cost per Hire', value: '$4,500', change: '-8%', trend: 'down' },
                  { label: 'Internal Recruiting Cost', value: '$1,200', change: '-5%', trend: 'down' },
                  { label: 'External Recruiting Cost', value: '$2,800', change: '-10%', trend: 'down' },
                  { label: 'Advertising Cost', value: '$500', change: '+3%', trend: 'up' },
                ].map((metric, index) => (
                  <Paper
                    key={index}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: alpha('#667eea', 0.03),
                      border: `1px solid ${alpha('#667eea', 0.1)}`,
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {metric.label}
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, mt: 0.5 }}>
                          {metric.value}
                        </Typography>
                      </Box>
                      <Chip
                        icon={metric.trend === 'down' ? <TrendingDown /> : <TrendingUp />}
                        label={metric.change}
                        color={metric.trend === 'down' ? 'success' : 'error'}
                        size="small"
                      />
                    </Stack>
                  </Paper>
                ))}
              </Stack>
              <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
                Total savings this quarter: <strong>$12,500</strong> compared to last quarter
              </Alert>
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Quality Metrics */}
        <Grid item xs={12}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                🎯 Quality & Effectiveness Metrics
              </Typography>
              <Grid container spacing={3}>
                {[
                  { 
                    title: 'Offer Acceptance Rate',
                    value: 85,
                    target: 80,
                    icon: CheckCircle,
                    color: '#4caf50',
                    description: '5% above target',
                  },
                  { 
                    title: 'Quality of Hire',
                    value: 4.2,
                    target: 4.0,
                    icon: Star,
                    color: '#ffd700',
                    description: 'Based on manager ratings',
                  },
                  { 
                    title: 'First Year Retention',
                    value: 92,
                    target: 90,
                    icon: EmojiEvents,
                    color: '#2196f3',
                    description: '2% above target',
                  },
                  { 
                    title: 'Candidate Satisfaction',
                    value: 4.5,
                    target: 4.0,
                    icon: ThumbUp,
                    color: '#ff9800',
                    description: 'Excellent feedback',
                  },
                ].map((metric, index) => (
                  <Grid item xs={12} sm={6} md={3} key={index}>
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, ${alpha(metric.color, 0.1)}, transparent)`,
                        border: `1px solid ${alpha(metric.color, 0.2)}`,
                        height: '100%',
                      }}
                    >
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 2,
                          bgcolor: alpha(metric.color, 0.15),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                        }}
                      >
                        <metric.icon sx={{ fontSize: 28, color: metric.color }} />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {metric.title}
                      </Typography>
                      <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                        {typeof metric.value === 'number' && metric.value > 5 ? `${metric.value}%` : metric.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {metric.description}
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <LinearProgress
                          variant="determinate"
                          value={(metric.value / (typeof metric.target === 'number' && metric.target > 5 ? metric.target : 5)) * 100}
                          sx={{
                            height: 6,
                            borderRadius: 6,
                            bgcolor: alpha(metric.color, 0.1),
                            '& .MuiLinearProgress-bar': {
                              bgcolor: metric.color,
                              borderRadius: 6,
                            },
                          }}
                        />
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );

  // ==================== SOURCES TAB ====================
  const SourcesTab = () => (
    <Box>
      <GlassCard>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              🌐 Source Effectiveness Analysis
            </Typography>
            <Chip 
              label="Best ROI: Referrals" 
              color="success" 
              icon={<EmojiEvents />}
              sx={{ fontWeight: 600 }}
            />
          </Stack>
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha('#667eea', 0.05) }}>
                  <TableCell sx={{ fontWeight: 700 }}>Source</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Applications</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Hires</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Conversion</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Avg. Cost</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Quality Score</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>ROI</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockAnalyticsData.sourcesData.map((source, index) => (
                  <TableRow 
                    key={index}
                    sx={{ 
                      '&:hover': { 
                        bgcolor: alpha('#667eea', 0.05),
                        transform: 'scale(1.01)',
                      },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ bgcolor: '#667eea' }}>
                          <source.icon />
                        </Avatar>
                        <Typography fontWeight={600}>{source.source}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2">{source.applications}</Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip 
                        label={source.hires} 
                        color="success" 
                        size="small"
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={`${source.conversionRate}%`}
                        sx={{
                          bgcolor: alpha('#2196f3', 0.1),
                          color: '#2196f3',
                          fontWeight: 600,
                        }}
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2">${source.avgCost.toLocaleString()}</Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                        <Rating value={source.qualityScore / 5 * 5} readOnly precision={0.1} size="small" />
                        <Typography variant="body2" color="text.secondary">
                          {source.qualityScore}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={source.avgCost < 1000 ? 'Excellent' : source.avgCost < 3000 ? 'Good' : 'Fair'}
                        color={source.avgCost < 1000 ? 'success' : source.avgCost < 3000 ? 'primary' : 'warning'}
                        size="small"
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Alert severity="success" sx={{ mt: 3, borderRadius: 2 }}>
            <strong>Key Insight:</strong> Referrals have the highest conversion rate (6.7%) and lowest cost ($800) with excellent quality scores (4.8/5). Consider increasing referral program incentives.
          </Alert>
        </CardContent>
      </GlassCard>

      {/* Source Comparison Charts */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                📊 Applications by Source
              </Typography>
              {mockAnalyticsData.sourcesData.map((source, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      {source.source}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {source.applications}
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(source.applications / 450) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 8,
                      bgcolor: alpha('#667eea', 0.1),
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #667eea, #764ba2)',
                        borderRadius: 8,
                      },
                    }}
                  />
                </Box>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                💎 Quality vs Cost Analysis
              </Typography>
              {mockAnalyticsData.sourcesData.map((source, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 2,
                    bgcolor: alpha('#667eea', 0.03),
                    border: `1px solid ${alpha('#667eea', 0.1)}`,
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight={600}>
                        {source.source}
                      </Typography>
                      <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                        <Chip 
                          label={`$${source.avgCost}`} 
                          size="small"
                          sx={{ bgcolor: alpha('#ff9800', 0.1), color: '#ff9800' }}
                        />
                        <Chip 
                          label={`${source.qualityScore}/5`} 
                          size="small"
                          sx={{ bgcolor: alpha('#4caf50', 0.1), color: '#4caf50' }}
                        />
                      </Stack>
                    </Box>
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: alpha(
                          source.qualityScore > 4.5 && source.avgCost < 1000 ? '#4caf50' :
                          source.qualityScore > 4.0 ? '#2196f3' : '#ff9800',
                          0.1
                        ),
                      }}
                    >
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700,
                          color: source.qualityScore > 4.5 && source.avgCost < 1000 ? '#4caf50' :
                                 source.qualityScore > 4.0 ? '#2196f3' : '#ff9800',
                        }}
                      >
                        {source.qualityScore > 4.5 && source.avgCost < 1000 ? 'A+' :
                         source.qualityScore > 4.0 ? 'A' : 'B'}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );

  // ==================== JOB PERFORMANCE TAB ====================
  const JobPerformanceTab = () => (
    <Box>
      <GlassCard>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
            💼 Job Posting Performance
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: alpha('#667eea', 0.05) }}>
                  <TableCell sx={{ fontWeight: 700 }}>Job Title</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Applications</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Shortlisted</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Hired</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Conversion</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Quality</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mockAnalyticsData.jobPerformance.map((job, index) => (
                  <TableRow 
                    key={index}
                    sx={{
                      '&:hover': { bgcolor: alpha('#667eea', 0.05) },
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <TableCell>
                      <Typography fontWeight={600}>{job.title}</Typography>
                    </TableCell>
                    <TableCell align="center">{job.applications}</TableCell>
                    <TableCell align="center">
                      <Chip label={job.shortlisted} color="primary" size="small" />
                    </TableCell>
                    <TableCell align="center">
                      <Chip label={job.hired} color="success" size="small" />
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" fontWeight={600} color="primary">
                        {job.conversionRate}%
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                        <Typography variant="body2" fontWeight={600}>
                          {job.qualityScore}
                        </Typography>
                        <Star sx={{ fontSize: 16, color: '#ffd700' }} />
                      </Stack>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={job.status}
                        color={job.status === 'Active' ? 'primary' : 'success'}
                        size="small"
                        icon={job.status === 'Active' ? <Pending /> : <CheckCircle />}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </GlassCard>

      {/* Weekly Application Trends */}
      <GlassCard sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
            📈 Weekly Application Trends
          </Typography>
          {mockAnalyticsData.weeklyTrends.map((week, index) => (
            <Box key={index} sx={{ mb: 3 }}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1.5 }}>
                {week.week}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" color="text.secondary">Applications</Typography>
                      <Typography variant="caption" fontWeight={600}>{week.applications}</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(week.applications / 365) * 100}
                      sx={{
                        height: 6,
                        borderRadius: 6,
                        bgcolor: alpha('#2196f3', 0.1),
                        '& .MuiLinearProgress-bar': {
                          bgcolor: '#2196f3',
                          borderRadius: 6,
                        },
                      }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" color="text.secondary">Reviewed</Typography>
                      <Typography variant="caption" fontWeight={600}>{week.reviewed}</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(week.reviewed / 310) * 100}
                      sx={{
                        height: 6,
                        borderRadius: 6,
                        bgcolor: alpha('#9c27b0', 0.1),
                        '& .MuiLinearProgress-bar': {
                          bgcolor: '#9c27b0',
                          borderRadius: 6,
                        },
                      }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                      <Typography variant="caption" color="text.secondary">Shortlisted</Typography>
                      <Typography variant="caption" fontWeight={600}>{week.shortlisted}</Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(week.shortlisted / 72) * 100}
                      sx={{
                        height: 6,
                        borderRadius: 6,
                        bgcolor: alpha('#4caf50', 0.1),
                        '& .MuiLinearProgress-bar': {
                          bgcolor: '#4caf50',
                          borderRadius: 6,
                        },
                      }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Box>
          ))}
        </CardContent>
      </GlassCard>
    </Box>
  );

  // ==================== CANDIDATE ANALYTICS TAB ====================
  const CandidateAnalyticsTab = () => (
    <Box>
      <Grid container spacing={3}>
        {/* Experience Distribution */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                📊 Experience Level Distribution
              </Typography>
              {mockAnalyticsData.candidateAnalytics.experienceDistribution.map((level, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2" fontWeight={600}>{level.level}</Typography>
                    <Stack direction="row" spacing={1}>
                      <Typography variant="body2" color="text.secondary">{level.count}</Typography>
                      <Typography variant="body2" fontWeight={600} color="primary">
                        {level.percentage}%
                      </Typography>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={level.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 8,
                      bgcolor: alpha('#667eea', 0.1),
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #667eea, #764ba2)',
                        borderRadius: 8,
                      },
                    }}
                  />
                </Box>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Education Distribution */}
        <Grid item xs={12} md={6}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                🎓 Education Level Distribution
              </Typography>
              {mockAnalyticsData.candidateAnalytics.educationDistribution.map((level, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2" fontWeight={600}>{level.level}</Typography>
                    <Stack direction="row" spacing={1}>
                      <Typography variant="body2" color="text.secondary">{level.count}</Typography>
                      <Typography variant="body2" fontWeight={600} color="secondary">
                        {level.percentage}%
                      </Typography>
                    </Stack>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={level.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 8,
                      bgcolor: alpha('#9c27b0', 0.1),
                      '& .MuiLinearProgress-bar': {
                        bgcolor: '#9c27b0',
                        borderRadius: 8,
                      },
                    }}
                  />
                </Box>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Top Skills */}
        <Grid item xs={12} md={8}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                💻 Top Skills in Demand
              </Typography>
              <Grid container spacing={2}>
                {mockAnalyticsData.candidateAnalytics.topSkills.map((skill, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Paper
                      sx={{
                        p: 2.5,
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${alpha('#667eea', 0.05)}, transparent)`,
                        border: `1px solid ${alpha('#667eea', 0.15)}`,
                      }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                        <Typography variant="body1" fontWeight={700}>{skill.skill}</Typography>
                        <Chip
                          label={skill.count}
                          size="small"
                          sx={{
                            bgcolor: alpha('#2196f3', 0.1),
                            color: '#2196f3',
                            fontWeight: 600,
                          }}
                        />
                      </Stack>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <LinearProgress
                          variant="determinate"
                          value={skill.percentage}
                          sx={{
                            flex: 1,
                            height: 6,
                            borderRadius: 6,
                            bgcolor: alpha('#2196f3', 0.1),
                            '& .MuiLinearProgress-bar': {
                              bgcolor: '#2196f3',
                              borderRadius: 6,
                            },
                          }}
                        />
                        <Typography variant="body2" fontWeight={600} color="primary">
                          {skill.percentage}%
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Top Cities */}
        <Grid item xs={12} md={4}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                📍 Top Locations
              </Typography>
              {mockAnalyticsData.candidateAnalytics.topCities.map((city, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 2,
                    bgcolor: alpha('#667eea', 0.03),
                    border: `1px solid ${alpha('#667eea', 0.1)}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: alpha('#667eea', 0.1),
                      color: '#667eea',
                      fontWeight: 700,
                      width: 36,
                      height: 36,
                    }}
                  >
                    {index + 1}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      {city.city}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={city.percentage}
                        sx={{
                          flex: 1,
                          height: 4,
                          borderRadius: 4,
                          bgcolor: alpha('#667eea', 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: '#667eea',
                            borderRadius: 4,
                          },
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {city.count}
                      </Typography>
                    </Stack>
                  </Box>
                </Paper>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );

  // ==================== AI INTERVIEW INSIGHTS TAB ====================
  const AIInterviewInsightsTab = () => (
    <Box>
      <Grid container spacing={3}>
        {/* Key Metrics Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard color="primary">
            <CardContent>
              <Box className="metric-icon">
                <Psychology sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockAnalyticsData.aiInterviewInsights.completionRate}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completion Rate
              </Typography>
            </CardContent>
          </MetricCard>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard color="success">
            <CardContent>
              <Box className="metric-icon">
                <Assessment sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockAnalyticsData.aiInterviewInsights.avgScore}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Average Score
              </Typography>
            </CardContent>
          </MetricCard>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard color="info">
            <CardContent>
              <Box className="metric-icon">
                <Schedule sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockAnalyticsData.aiInterviewInsights.avgTimePerRound}m
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg. Time/Round
              </Typography>
            </CardContent>
          </MetricCard>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <MetricCard color="secondary">
            <CardContent>
              <Box className="metric-icon">
                <CheckCircle sx={{ fontSize: 32 }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockAnalyticsData.aiInterviewInsights.passRate}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Pass Rate
              </Typography>
            </CardContent>
          </MetricCard>
        </Grid>

        {/* Round-wise Performance */}
        <Grid item xs={12} md={8}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                🎯 Round-wise Performance Analysis
              </Typography>
              {mockAnalyticsData.aiInterviewInsights.roundStats.map((round, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 3,
                    mb: 2,
                    borderRadius: 3,
                    bgcolor: alpha('#667eea', 0.03),
                    border: `1px solid ${alpha('#667eea', 0.1)}`,
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {round.round}
                      </Typography>
                      <Chip
                        label={`Difficulty: ${round.difficulty}`}
                        size="small"
                        color={round.difficulty === 'Hard' ? 'error' : 'primary'}
                        sx={{ mt: 0.5 }}
                      />
                    </Box>
                    <Chip
                      label={`${round.completed} completed`}
                      sx={{
                        bgcolor: alpha('#2196f3', 0.1),
                        color: '#2196f3',
                        fontWeight: 600,
                      }}
                    />
                  </Stack>
                  <Grid container spacing={3}>
                    <Grid item xs={4}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Average Score
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        {round.avgScore}/100
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={round.avgScore}
                        sx={{
                          mt: 1,
                          height: 6,
                          borderRadius: 6,
                          bgcolor: alpha('#4caf50', 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: '#4caf50',
                            borderRadius: 6,
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Avg. Time
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        {round.avgTime} min
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={(round.avgTime / 40) * 100}
                        sx={{
                          mt: 1,
                          height: 6,
                          borderRadius: 6,
                          bgcolor: alpha('#2196f3', 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: '#2196f3',
                            borderRadius: 6,
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        Pass Rate
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        {round.passRate}%
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={round.passRate}
                        sx={{
                          mt: 1,
                          height: 6,
                          borderRadius: 6,
                          bgcolor: alpha('#ff9800', 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: '#ff9800',
                            borderRadius: 6,
                          },
                        }}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Performance by Experience */}
        <Grid item xs={12} md={4}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                📈 Performance by Experience
              </Typography>
              {mockAnalyticsData.aiInterviewInsights.performanceByExperience.map((level, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 2,
                    bgcolor: alpha('#667eea', 0.03),
                    border: `1px solid ${alpha('#667eea', 0.1)}`,
                  }}
                >
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    {level.level}
                  </Typography>
                  <Stack direction="row" spacing={2} sx={{ mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">Avg Score</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {level.avgScore}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">Pass Rate</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {level.passRate}%
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">Count</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {level.count}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </CardContent>
          </GlassCard>
        </Grid>

        {/* Top Performers */}
        <Grid item xs={12}>
          <GlassCard>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                🏆 Top AI Interview Performers
              </Typography>
              <Grid container spacing={2}>
                {mockAnalyticsData.aiInterviewInsights.topPerformers.map((performer, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, ${
                          index === 0 ? alpha('#ffd700', 0.15) :
                          index === 1 ? alpha('#c0c0c0', 0.15) :
                          alpha('#cd7f32', 0.15)
                        }, transparent)`,
                        border: `2px solid ${
                          index === 0 ? alpha('#ffd700', 0.3) :
                          index === 1 ? alpha('#c0c0c0', 0.3) :
                          alpha('#cd7f32', 0.3)
                        }`,
                        position: 'relative',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          bgcolor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : '#cd7f32',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontWeight: 700,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        {performer.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {performer.position}
                      </Typography>
                      <Grid container spacing={1}>
                        <Grid item xs={6}>
                          <Paper sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                            <Typography variant="caption" color="text.secondary">Score</Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#4caf50' }}>
                              {performer.score}
                            </Typography>
                          </Paper>
                        </Grid>
                        <Grid item xs={6}>
                          <Paper sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                            <Typography variant="caption" color="text.secondary">Rounds</Typography>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                              {performer.rounds}
                            </Typography>
                          </Paper>
                        </Grid>
                        <Grid item xs={12}>
                          <Paper sx={{ p: 1.5, textAlign: 'center', borderRadius: 2 }}>
                            <Typography variant="caption" color="text.secondary">Experience</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {performer.experience}
                            </Typography>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                ))}
              </Grid>

              <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
                <strong>AI Insight:</strong> Senior-level candidates with 6-10 years of experience show the highest interview success rate (75%) and average scores (82/100). Consider adjusting difficulty levels for different experience tiers.
              </Alert>
            </CardContent>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );

  // ==================== CUSTOM REPORTS TAB ====================
  const CustomReportsTab = () => (
    <Box>
      <GlassCard>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              📊 Custom Reports Builder
            </Typography>
            <ActionButton variant="contained" startIcon={<GetApp />}>
              Export Report
            </ActionButton>
          </Stack>

          <Grid container spacing={3}>
            {/* Report Templates */}
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                📋 Report Templates
              </Typography>
              {[
                { 
                  title: 'Comprehensive Report',
                  description: 'Full analytics with all metrics',
                  icon: Assessment,
                  sections: 5,
                },
                { 
                  title: 'Executive Summary',
                  description: 'High-level overview',
                  icon: Business,
                  sections: 3,
                },
                { 
                  title: 'Recruitment Report',
                  description: 'Pipeline and candidates',
                  icon: People,
                  sections: 4,
                },
                { 
                  title: 'Financial Report',
                  description: 'Cost analysis and budget',
                  icon: AttachMoney,
                  sections: 4,
                },
              ].map((template, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2.5,
                    mb: 2,
                    borderRadius: 2,
                    cursor: 'pointer',
                    border: `1px solid ${alpha('#667eea', 0.1)}`,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#667eea',
                      transform: 'translateX(4px)',
                      boxShadow: `0 4px 16px ${alpha('#667eea', 0.2)}`,
                    },
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: alpha('#667eea', 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <template.icon sx={{ fontSize: 24, color: '#667eea' }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" fontWeight={700}>
                        {template.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {template.description}
                      </Typography>
                    </Box>
                    <Chip
                      label={`${template.sections} sections`}
                      size="small"
                      sx={{
                        bgcolor: alpha('#2196f3', 0.1),
                        color: '#2196f3',
                      }}
                    />
                  </Stack>
                </Paper>
              ))}
            </Grid>

            {/* Export Options */}
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                💾 Export Options
              </Typography>
              {[
                { 
                  format: 'PDF Report',
                  size: '~2 MB',
                  icon: PictureAsPdf,
                  color: '#d32f2f',
                },
                { 
                  format: 'Excel File',
                  size: '~800 KB',
                  icon: TableChart,
                  color: '#388e3c',
                },
                { 
                  format: 'CSV File',
                  size: '~500 KB',
                  icon: Description,
                  color: '#1976d2',
                },
                { 
                  format: 'JSON Data',
                  size: '~300 KB',
                  icon: Code,
                  color: '#f57c00',
                },
              ].map((option, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2.5,
                    mb: 2,
                    borderRadius: 2,
                    cursor: 'pointer',
                    border: `1px solid ${alpha(option.color, 0.2)}`,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: option.color,
                      transform: 'translateX(4px)',
                      boxShadow: `0 4px 16px ${alpha(option.color, 0.2)}`,
                    },
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: alpha(option.color, 0.1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <option.icon sx={{ fontSize: 24, color: option.color }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body1" fontWeight={700}>
                        {option.format}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        File size: {option.size}
                      </Typography>
                    </Box>
                    <IconButton
                      sx={{
                        bgcolor: alpha(option.color, 0.1),
                        '&:hover': { bgcolor: alpha(option.color, 0.2) },
                      }}
                    >
                      <CloudDownload sx={{ color: option.color }} />
                    </IconButton>
                  </Stack>
                </Paper>
              ))}
            </Grid>

            {/* Scheduled Reports */}
            <Grid item xs={12}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: alpha('#667eea', 0.03),
                  border: `1px solid ${alpha('#667eea', 0.1)}`,
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  📅 Schedule Automated Reports
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      select
                      label="Frequency"
                      defaultValue="weekly"
                      size="small"
                    >
                      <MenuItem value="daily">Daily</MenuItem>
                      <MenuItem value="weekly">Weekly</MenuItem>
                      <MenuItem value="monthly">Monthly</MenuItem>
                      <MenuItem value="quarterly">Quarterly</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      type="email"
                      label="Email Address"
                      placeholder="reports@company.com"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<Schedule />}
                      sx={{
                        height: '100%',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      }}
                    >
                      Schedule Report
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </GlassCard>
    </Box>
  );

  // ==================== TAB RENDERING ====================
  const renderTabContent = () => {
    switch (currentTab) {
      case 0:
        return <OverviewTab />;
      case 1:
        return <RecruitmentMetricsTab />;
      case 2:
        return <SourcesTab />;
      case 3:
        return <JobPerformanceTab />;
      case 4:
        return <CandidateAnalyticsTab />;
      case 5:
        return <AIInterviewInsightsTab />;
      case 6:
        return <CustomReportsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <HeaderSection>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <BarChart sx={{ fontSize: 32 }} />
                </Box>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                    Analytics Dashboard
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    Comprehensive insights into your recruitment performance
                  </Typography>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <Select
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      color: '#fff',
                      borderRadius: 2,
                      '& .MuiSelect-icon': { color: '#fff' },
                      '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                    }}
                  >
                    <MenuItem value="last7days">Last 7 Days</MenuItem>
                    <MenuItem value="last30days">Last 30 Days</MenuItem>
                    <MenuItem value="last3months">Last 3 Months</MenuItem>
                    <MenuItem value="lastyear">Last Year</MenuItem>
                  </Select>
                </FormControl>
                <Tooltip title="Refresh Data">
                  <IconButton
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      color: '#fff',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.3)' },
                    }}
                  >
                    <Refresh />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Export">
                  <IconButton
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      color: '#fff',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.3)' },
                    }}
                    onClick={() => setExportDialogOpen(true)}
                  >
                    <GetApp />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>
        </HeaderSection>

        {/* Tabs */}
        <StyledTabs value={currentTab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
          <StyledTab icon={<InsertChart />} label="Overview" iconPosition="start" />
          <StyledTab icon={<Timeline />} label="Recruitment Metrics" iconPosition="start" />
          <StyledTab icon={<ShowChart />} label="Sources" iconPosition="start" />
          <StyledTab icon={<Work />} label="Job Performance" iconPosition="start" />
          <StyledTab icon={<People />} label="Candidate Analytics" iconPosition="start" />
          <StyledTab icon={<Psychology />} label="AI Interview Insights" iconPosition="start" />
          <StyledTab icon={<Assessment />} label="Custom Reports" iconPosition="start" />
        </StyledTabs>

        {/* Tab Content */}
        <Box sx={{ mt: 3 }}>
          {renderTabContent()}
        </Box>
      </Container>
    </PageContainer>
  );
};

export default EmployerAnalytics;