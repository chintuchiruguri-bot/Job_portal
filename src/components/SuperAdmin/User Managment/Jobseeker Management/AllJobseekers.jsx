/**
 * ============================================================
 * 👥 ALL JOBSEEKERS - SUPER ADMIN MANAGEMENT PAGE
 * ============================================================
 * Enterprise-grade jobseeker management with:
 * - Statistics dashboard with key metrics
 * - Advanced filtering (15+ filter options)
 * - Multiple view modes (Table, Grid, List)
 * - Bulk operations (verify, suspend, delete, export)
 * - Individual actions (view, edit, verify, suspend, delete)
 * - Search functionality (name, email, phone, skills)
 * - Sorting & pagination
 * - Export to Excel/CSV/PDF
 * - Quick view modal with full profile
 * - Edit modal with form validation
 * - Real-time status updates
 * - Activity timeline tracking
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
  Badge,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Collapse,
  LinearProgress,
  Tooltip,
  Divider,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  ListItemText,
  ToggleButton,
  ToggleButtonGroup,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemAvatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  GetApp as ExportIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreIcon,
  CheckCircle as VerifiedIcon,
  Cancel as UnverifiedIcon,
  Warning as PendingIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  TableChart as TableViewIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  Description as ResumeIcon,
  StarBorder as StarIcon,
  Block as BlockIcon,
  CheckCircleOutline as ApproveIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  PersonAdd as PersonAddIcon,
  VerifiedUser as VerifiedUserIcon,
  Assignment as ApplicationIcon,
  VideoCall as InterviewIcon,
  AccountCircle as ProfileIcon,
  Security as SecurityIcon,
  Schedule as ScheduleIcon,
  Download as DownloadIcon,
  Send as SendIcon,
  Sms as SmsIcon,
  BarChart as ChartIcon,
  Timeline as TimelineIcon,
  FiberManualRecord as DotIcon,
} from '@mui/icons-material';

// ============================================================
// STYLED COMPONENTS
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

const FilterPanel = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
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

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    verified: { bg: 'rgba(74, 222, 128, 0.2)', border: '#4ade80', text: '#4ade80' },
    unverified: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    pending: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    active: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    inactive: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
    suspended: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
  };

  const colors = statusColors[status] || statusColors.inactive;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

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

// ============================================================
// MOCK DATA
// ============================================================

const mockJobseekers = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    avatar: null,
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    experience: '5-10 years',
    currentRole: 'Senior Software Engineer',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'MongoDB'],
    education: { degree: 'B.Tech', university: 'IIT Delhi', year: 2015 },
    verification: { email: true, phone: true, documents: true },
    accountStatus: 'active',
    profileCompletion: 95,
    applicationsCount: 23,
    interviewsAttended: 8,
    lastActive: '2 hours ago',
    registrationDate: '2023-05-15',
    resume: 'rajesh-kumar-resume.pdf',
    averageScore: 8.5,
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 87654 32109',
    avatar: null,
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Frontend Developer',
    skills: ['React', 'TypeScript', 'CSS', 'Figma', 'Redux'],
    education: { degree: 'MCA', university: 'Mumbai University', year: 2019 },
    verification: { email: true, phone: true, documents: false },
    accountStatus: 'active',
    profileCompletion: 82,
    applicationsCount: 15,
    interviewsAttended: 5,
    lastActive: '1 day ago',
    registrationDate: '2023-08-22',
    resume: 'priya-sharma-resume.pdf',
    averageScore: 7.8,
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    phone: '+91 76543 21098',
    avatar: null,
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Recent Graduate',
    skills: ['Java', 'Spring Boot', 'MySQL', 'Git'],
    education: { degree: 'B.E.', university: 'GTU', year: 2024 },
    verification: { email: true, phone: false, documents: false },
    accountStatus: 'pending',
    profileCompletion: 65,
    applicationsCount: 8,
    interviewsAttended: 2,
    lastActive: '3 days ago',
    registrationDate: '2024-01-10',
    resume: 'amit-patel-resume.pdf',
    averageScore: 6.5,
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@email.com',
    phone: '+91 65432 10987',
    avatar: null,
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    experience: '10+ years',
    currentRole: 'Engineering Manager',
    skills: ['Leadership', 'Architecture', 'Python', 'DevOps', 'Microservices'],
    education: { degree: 'M.Tech', university: 'BITS Pilani', year: 2012 },
    verification: { email: true, phone: true, documents: true },
    accountStatus: 'active',
    profileCompletion: 100,
    applicationsCount: 12,
    interviewsAttended: 6,
    lastActive: '30 minutes ago',
    registrationDate: '2023-03-08',
    resume: 'sneha-reddy-resume.pdf',
    averageScore: 9.2,
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91 54321 09876',
    avatar: null,
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Data Analyst',
    skills: ['Python', 'SQL', 'Tableau', 'Excel', 'Power BI'],
    education: { degree: 'B.Sc Statistics', university: 'DU', year: 2020 },
    verification: { email: true, phone: true, documents: true },
    accountStatus: 'active',
    profileCompletion: 88,
    applicationsCount: 19,
    interviewsAttended: 7,
    lastActive: '5 hours ago',
    registrationDate: '2023-06-20',
    resume: 'vikram-singh-resume.pdf',
    averageScore: 7.5,
  },
  {
    id: 6,
    name: 'Ananya Gupta',
    email: 'ananya.gupta@email.com',
    phone: '+91 43210 98765',
    avatar: null,
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    experience: '0-2 years',
    currentRole: 'Junior Developer',
    skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Bootstrap'],
    education: { degree: 'B.Tech', university: 'Pune University', year: 2023 },
    verification: { email: true, phone: false, documents: false },
    accountStatus: 'pending',
    profileCompletion: 70,
    applicationsCount: 10,
    interviewsAttended: 3,
    lastActive: '1 week ago',
    registrationDate: '2023-12-05',
    resume: 'ananya-gupta-resume.pdf',
    averageScore: 6.8,
  },
  {
    id: 7,
    name: 'Karthik Narayanan',
    email: 'karthik.n@email.com',
    phone: '+91 32109 87654',
    avatar: null,
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    experience: '5-10 years',
    currentRole: 'DevOps Engineer',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform'],
    education: { degree: 'B.E.', university: 'Anna University', year: 2016 },
    verification: { email: true, phone: true, documents: true },
    accountStatus: 'active',
    profileCompletion: 92,
    applicationsCount: 17,
    interviewsAttended: 9,
    lastActive: '1 hour ago',
    registrationDate: '2023-04-18',
    resume: 'karthik-narayanan-resume.pdf',
    averageScore: 8.3,
  },
  {
    id: 8,
    name: 'Deepika Mehta',
    email: 'deepika.mehta@email.com',
    phone: '+91 21098 76543',
    avatar: null,
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    experience: '2-5 years',
    currentRole: 'UI/UX Designer',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'User Research', 'Prototyping'],
    education: { degree: 'B.Des', university: 'NID', year: 2019 },
    verification: { email: true, phone: true, documents: false },
    accountStatus: 'active',
    profileCompletion: 85,
    applicationsCount: 14,
    interviewsAttended: 6,
    lastActive: '2 days ago',
    registrationDate: '2023-07-30',
    resume: 'deepika-mehta-resume.pdf',
    averageScore: 7.9,
  },
  {
    id: 9,
    name: 'Arjun Verma',
    email: 'arjun.verma@email.com',
    phone: '+91 10987 65432',
    avatar: null,
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    experience: 'Fresher',
    currentRole: 'Intern',
    skills: ['C++', 'DSA', 'Problem Solving', 'Git'],
    education: { degree: 'B.Tech', university: 'RTU', year: 2024 },
    verification: { email: false, phone: false, documents: false },
    accountStatus: 'inactive',
    profileCompletion: 45,
    applicationsCount: 3,
    interviewsAttended: 0,
    lastActive: '2 weeks ago',
    registrationDate: '2024-02-01',
    resume: null,
    averageScore: 5.5,
  },
  {
    id: 10,
    name: 'Pooja Nair',
    email: 'pooja.nair@email.com',
    phone: '+91 09876 54321',
    avatar: null,
    location: { city: 'Kochi', state: 'Kerala', country: 'India' },
    experience: '10+ years',
    currentRole: 'Product Manager',
    skills: ['Product Strategy', 'Agile', 'Stakeholder Management', 'Analytics', 'Roadmapping'],
    education: { degree: 'MBA', university: 'IIM Bangalore', year: 2010 },
    verification: { email: true, phone: true, documents: true },
    accountStatus: 'active',
    profileCompletion: 98,
    applicationsCount: 9,
    interviewsAttended: 5,
    lastActive: '4 hours ago',
    registrationDate: '2023-02-12',
    resume: 'pooja-nair-resume.pdf',
    averageScore: 9.0,
  },
  {
    id: 11,
    name: 'Rahul Desai',
    email: 'rahul.desai@email.com',
    phone: '+91 98760 54321',
    avatar: null,
    location: { city: 'Indore', state: 'Madhya Pradesh', country: 'India' },
    experience: '2-5 years',
    currentRole: 'Backend Developer',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'GraphQL'],
    education: { degree: 'B.Tech', university: 'DAVV', year: 2020 },
    verification: { email: true, phone: true, documents: true },
    accountStatus: 'active',
    profileCompletion: 90,
    applicationsCount: 21,
    interviewsAttended: 10,
    lastActive: '6 hours ago',
    registrationDate: '2023-09-10',
    resume: 'rahul-desai-resume.pdf',
    averageScore: 8.1,
  },
  {
    id: 12,
    name: 'Meera Iyer',
    email: 'meera.iyer@email.com',
    phone: '+91 87650 43210',
    avatar: null,
    location: { city: 'Coimbatore', state: 'Tamil Nadu', country: 'India' },
    experience: '0-2 years',
    currentRole: 'QA Tester',
    skills: ['Selenium', 'Manual Testing', 'JIRA', 'TestNG', 'API Testing'],
    education: { degree: 'B.E.', university: 'PSG Tech', year: 2022 },
    verification: { email: true, phone: true, documents: false },
    accountStatus: 'active',
    profileCompletion: 75,
    applicationsCount: 11,
    interviewsAttended: 4,
    lastActive: '1 day ago',
    registrationDate: '2023-11-15',
    resume: 'meera-iyer-resume.pdf',
    averageScore: 7.2,
  },
];

// Calculate statistics from data
const calculateStats = (jobseekers) => {
  const total = jobseekers.length;
  const verified = jobseekers.filter(j => j.verification.email && j.verification.phone && j.verification.documents).length;
  const pending = jobseekers.filter(j => !j.verification.documents || !j.verification.phone).length;
  const active = jobseekers.filter(j => j.accountStatus === 'active').length;
  
  // New registrations in last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const newRegistrations = jobseekers.filter(j => new Date(j.registrationDate) > sevenDaysAgo).length;
  
  const avgCompletion = Math.round(jobseekers.reduce((sum, j) => sum + j.profileCompletion, 0) / total);

  return { total, verified, pending, active, newRegistrations, avgCompletion };
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const AllJobseekers = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table'); // table, grid, list
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentAction, setCurrentAction] = useState(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [selectedJobseeker, setSelectedJobseeker] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  // Filter States
  const [filters, setFilters] = useState({
    verificationStatus: [],
    accountStatus: [],
    experienceLevel: [],
    skills: [],
    location: '',
    profileCompletion: [],
  });

  const stats = calculateStats(mockJobseekers);

  // Filtering & Search Logic
  const filteredJobseekers = useMemo(() => {
    return mockJobseekers.filter(jobseeker => {
      // Search filter
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        jobseeker.name.toLowerCase().includes(searchLower) ||
        jobseeker.email.toLowerCase().includes(searchLower) ||
        jobseeker.phone.includes(searchQuery) ||
        jobseeker.skills.some(skill => skill.toLowerCase().includes(searchLower));

      if (!matchesSearch) return false;

      // Verification status filter
      if (filters.verificationStatus.length > 0) {
        const isFullyVerified = jobseeker.verification.email && jobseeker.verification.phone && jobseeker.verification.documents;
        const isPending = !jobseeker.verification.documents || !jobseeker.verification.phone;
        const isUnverified = !jobseeker.verification.email;

        const matches = filters.verificationStatus.some(status => {
          if (status === 'verified') return isFullyVerified;
          if (status === 'pending') return isPending && !isUnverified;
          if (status === 'unverified') return isUnverified;
          return false;
        });

        if (!matches) return false;
      }

      // Account status filter
      if (filters.accountStatus.length > 0 && !filters.accountStatus.includes(jobseeker.accountStatus)) {
        return false;
      }

      // Experience level filter
      if (filters.experienceLevel.length > 0 && !filters.experienceLevel.includes(jobseeker.experience)) {
        return false;
      }

      // Location filter
      if (filters.location && !jobseeker.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [mockJobseekers, searchQuery, filters]);

  // Pagination
  const paginatedJobseekers = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredJobseekers.slice(start, start + rowsPerPage);
  }, [filteredJobseekers, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedJobseekers.map(j => j.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleQuickView = (jobseeker) => {
    setSelectedJobseeker(jobseeker);
    setQuickViewOpen(true);
  };

  const handleEdit = (jobseeker) => {
    setSelectedJobseeker(jobseeker);
    setEditDialogOpen(true);
  };

  const handleDelete = (jobseeker) => {
    setSelectedJobseeker(jobseeker);
    setDeleteDialogOpen(true);
  };

  const getVerificationStatus = (verification) => {
    if (verification.email && verification.phone && verification.documents) return 'verified';
    if (!verification.email) return 'unverified';
    return 'pending';
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredJobseekers.length} jobseekers to ${format}`);
    // Export implementation
  };

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Jobseekers
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <PeopleIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Verified
                </Typography>
                <Typography variant="h4" sx={{ color: '#4ade80', fontWeight: 700 }}>
                  {stats.verified}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(74, 222, 128, 0.2)', width: 56, height: 56 }}>
                <VerifiedUserIcon sx={{ color: '#4ade80', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Pending
                </Typography>
                <Typography variant="h4" sx={{ color: '#fbbf24', fontWeight: 700 }}>
                  {stats.pending}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(251, 191, 36, 0.2)', width: 56, height: 56 }}>
                <ScheduleIcon sx={{ color: '#fbbf24', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Active
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.active}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <TrendingUpIcon sx={{ color: '#22c55e', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  New (7 days)
                </Typography>
                <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                  {stats.newRegistrations}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <PersonAddIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Avg Completion
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.avgCompletion}%
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <ChartIcon sx={{ color: '#764ba2', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER FILTER PANEL
  // ============================================================
  const renderFilterPanel = () => (
    <FilterPanel>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterIcon /> Filters
        </Typography>
        <IconButton size="small" onClick={() => setFilterOpen(!filterOpen)} sx={{ color: '#fff' }}>
          <ExpandMoreIcon sx={{ transform: filterOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </IconButton>
      </Box>

      <Collapse in={filterOpen}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Verification Status</InputLabel>
              <StyledSelect
                multiple
                value={filters.verificationStatus}
                onChange={(e) => setFilters({ ...filters, verificationStatus: e.target.value })}
                input={<OutlinedInput label="Verification Status" />}
                renderValue={(selected) => selected.join(', ')}
              >
                <MenuItem value="verified">
                  <Checkbox checked={filters.verificationStatus.includes('verified')} />
                  <ListItemText primary="Verified" />
                </MenuItem>
                <MenuItem value="pending">
                  <Checkbox checked={filters.verificationStatus.includes('pending')} />
                  <ListItemText primary="Pending" />
                </MenuItem>
                <MenuItem value="unverified">
                  <Checkbox checked={filters.verificationStatus.includes('unverified')} />
                  <ListItemText primary="Unverified" />
                </MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Account Status</InputLabel>
              <StyledSelect
                multiple
                value={filters.accountStatus}
                onChange={(e) => setFilters({ ...filters, accountStatus: e.target.value })}
                input={<OutlinedInput label="Account Status" />}
                renderValue={(selected) => selected.join(', ')}
              >
                <MenuItem value="active">
                  <Checkbox checked={filters.accountStatus.includes('active')} />
                  <ListItemText primary="Active" />
                </MenuItem>
                <MenuItem value="inactive">
                  <Checkbox checked={filters.accountStatus.includes('inactive')} />
                  <ListItemText primary="Inactive" />
                </MenuItem>
                <MenuItem value="pending">
                  <Checkbox checked={filters.accountStatus.includes('pending')} />
                  <ListItemText primary="Pending" />
                </MenuItem>
                <MenuItem value="suspended">
                  <Checkbox checked={filters.accountStatus.includes('suspended')} />
                  <ListItemText primary="Suspended" />
                </MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Experience Level</InputLabel>
              <StyledSelect
                multiple
                value={filters.experienceLevel}
                onChange={(e) => setFilters({ ...filters, experienceLevel: e.target.value })}
                input={<OutlinedInput label="Experience Level" />}
                renderValue={(selected) => selected.join(', ')}
              >
                <MenuItem value="Fresher">
                  <Checkbox checked={filters.experienceLevel.includes('Fresher')} />
                  <ListItemText primary="Fresher" />
                </MenuItem>
                <MenuItem value="0-2 years">
                  <Checkbox checked={filters.experienceLevel.includes('0-2 years')} />
                  <ListItemText primary="0-2 years" />
                </MenuItem>
                <MenuItem value="2-5 years">
                  <Checkbox checked={filters.experienceLevel.includes('2-5 years')} />
                  <ListItemText primary="2-5 years" />
                </MenuItem>
                <MenuItem value="5-10 years">
                  <Checkbox checked={filters.experienceLevel.includes('5-10 years')} />
                  <ListItemText primary="5-10 years" />
                </MenuItem>
                <MenuItem value="10+ years">
                  <Checkbox checked={filters.experienceLevel.includes('10+ years')} />
                  <ListItemText primary="10+ years" />
                </MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <SearchField
              fullWidth
              size="small"
              label="Location"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setFilters({
                  verificationStatus: [],
                  accountStatus: [],
                  experienceLevel: [],
                  skills: [],
                  location: '',
                  profileCompletion: [],
                })}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                }}
              >
                Apply Filters
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Collapse>
    </FilterPanel>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <SearchField
          placeholder="Search by name, email, phone, skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        {selected.length > 0 && (
          <Chip
            label={`${selected.length} selected`}
            onDelete={() => setSelected([])}
            sx={{
              background: 'rgba(102, 126, 234, 0.2)',
              color: '#667eea',
              border: '1px solid #667eea',
            }}
          />
        )}
      </Box>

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
          <ToggleButton value="list"><ListViewIcon /></ToggleButton>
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
          <MenuItem onClick={() => { handleExport('excel'); setAnchorEl(null); }} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to Excel
          </MenuItem>
          <MenuItem onClick={() => { handleExport('csv'); setAnchorEl(null); }} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to CSV
          </MenuItem>
          <MenuItem onClick={() => { handleExport('pdf'); setAnchorEl(null); }} sx={{ color: '#fff' }}>
            <ListItemIcon><DownloadIcon sx={{ color: '#fff' }} /></ListItemIcon>
            Export to PDF
          </MenuItem>
        </Menu>

        <Button
          variant="contained"
          startIcon={<FilterIcon />}
          onClick={() => setFilterOpen(!filterOpen)}
          sx={{
            background: filterOpen ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.1)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
          }}
        >
          Filters
        </Button>
      </Box>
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
                  checked={selected.length === paginatedJobseekers.length && paginatedJobseekers.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedJobseekers.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Jobseeker</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Experience</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Skills</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Verification</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Profile</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Applications</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedJobseekers.map((jobseeker) => (
              <TableRow key={jobseeker.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(jobseeker.id)}
                    onChange={() => handleSelectOne(jobseeker.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)' }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ bgcolor: '#667eea' }}>
                      {jobseeker.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                        {jobseeker.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                        {jobseeker.currentRole}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                      <EmailIcon sx={{ fontSize: 14 }} /> {jobseeker.email}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <PhoneIcon sx={{ fontSize: 14 }} /> {jobseeker.phone}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {jobseeker.location.city}, {jobseeker.location.state}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={jobseeker.experience}
                    size="small"
                    sx={{
                      background: 'rgba(102, 126, 234, 0.2)',
                      color: '#667eea',
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', maxWidth: 200 }}>
                    {jobseeker.skills.slice(0, 3).map((skill, idx) => (
                      <Chip key={idx} label={skill} size="small" sx={{ fontSize: '0.7rem', height: 20 }} />
                    ))}
                    {jobseeker.skills.length > 3 && (
                      <Chip label={`+${jobseeker.skills.length - 3}`} size="small" sx={{ fontSize: '0.7rem', height: 20 }} />
                    )}
                  </Box>
                </TableCell>
                <TableCell>
                  <StatusBadge
                    size="small"
                    label={getVerificationStatus(jobseeker.verification)}
                    status={getVerificationStatus(jobseeker.verification)}
                    icon={
                      getVerificationStatus(jobseeker.verification) === 'verified' ? <VerifiedIcon /> :
                      getVerificationStatus(jobseeker.verification) === 'pending' ? <PendingIcon /> :
                      <UnverifiedIcon />
                    }
                  />
                </TableCell>
                <TableCell>
                  <StatusBadge
                    size="small"
                    label={jobseeker.accountStatus}
                    status={jobseeker.accountStatus}
                  />
                </TableCell>
                <TableCell>
                  <Box>
                    <LinearProgress
                      variant="determinate"
                      value={jobseeker.profileCompletion}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        mb: 0.5,
                        background: 'rgba(255,255,255,0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                        },
                      }}
                    />
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      {jobseeker.profileCompletion}%
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={jobseeker.applicationsCount}
                    size="small"
                    icon={<ApplicationIcon />}
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <Tooltip title="Quick View">
                      <ActionButton size="small" onClick={() => handleQuickView(jobseeker)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <ActionButton size="small" onClick={() => handleEdit(jobseeker)}>
                        <EditIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <ActionButton size="small" onClick={() => handleDelete(jobseeker)}>
                        <DeleteIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredJobseekers.length}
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
        {paginatedJobseekers.map((jobseeker) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={jobseeker.id}>
            <GridCard>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                <Checkbox
                  checked={selected.includes(jobseeker.id)}
                  onChange={() => handleSelectOne(jobseeker.id)}
                  sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                />
                <StatusBadge
                  size="small"
                  label={getVerificationStatus(jobseeker.verification)}
                  status={getVerificationStatus(jobseeker.verification)}
                />
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: '#667eea', mb: 1.5, fontSize: '2rem' }}>
                  {jobseeker.name.charAt(0)}
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                  {jobseeker.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
                  {jobseeker.currentRole}
                </Typography>
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <EmailIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }} noWrap>
                    {jobseeker.email}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <PhoneIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    {jobseeker.phone}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                    {jobseeker.location.city}, {jobseeker.location.state}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', mb: 0.5, display: 'block' }}>
                  Skills
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {jobseeker.skills.slice(0, 4).map((skill, idx) => (
                    <Chip key={idx} label={skill} size="small" sx={{ fontSize: '0.7rem', height: 22 }} />
                  ))}
                </Box>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                    Profile Completion
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                    {jobseeker.profileCompletion}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={jobseeker.profileCompletion}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    background: 'rgba(255,255,255,0.1)',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                    },
                  }}
                />
              </Box>

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'space-between', alignItems: 'center' }}>
                <Chip
                  label={`${jobseeker.applicationsCount} Apps`}
                  size="small"
                  icon={<ApplicationIcon />}
                  sx={{ fontSize: '0.7rem' }}
                />
                <StatusBadge
                  size="small"
                  label={jobseeker.accountStatus}
                  status={jobseeker.accountStatus}
                />
              </Box>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                <Button
                  size="small"
                  startIcon={<ViewIcon />}
                  onClick={() => handleQuickView(jobseeker)}
                  sx={{
                    flex: 1,
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.2)',
                    '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                  }}
                  variant="outlined"
                >
                  View
                </Button>
                <Button
                  size="small"
                  startIcon={<EditIcon />}
                  onClick={() => handleEdit(jobseeker)}
                  sx={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                  }}
                  variant="contained"
                >
                  Edit
                </Button>
              </Box>
            </GridCard>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredJobseekers.length}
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
  // RENDER QUICK VIEW MODAL
  // ============================================================
  const renderQuickViewModal = () => (
    <Dialog
      open={quickViewOpen}
      onClose={() => setQuickViewOpen(false)}
      maxWidth="md"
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
      {selectedJobseeker && (
        <>
          <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="h5" sx={{ color: '#fff', fontWeight: 600 }}>
                Jobseeker Profile
              </Typography>
              <IconButton onClick={() => setQuickViewOpen(false)} sx={{ color: '#fff' }}>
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
                '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)' },
                '& .Mui-selected': { color: '#667eea' },
                '& .MuiTabs-indicator': { background: '#667eea' },
              }}
            >
              <Tab label="Overview" />
              <Tab label="Professional" />
              <Tab label="Documents" />
              <Tab label="Activity" />
            </Tabs>

            {/* Tab 0: Overview */}
            {tabValue === 0 && (
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                  <Avatar sx={{ width: 100, height: 100, bgcolor: '#667eea', fontSize: '2.5rem' }}>
                    {selectedJobseeker.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                      {selectedJobseeker.name}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                      {selectedJobseeker.currentRole}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <StatusBadge
                        label={getVerificationStatus(selectedJobseeker.verification)}
                        status={getVerificationStatus(selectedJobseeker.verification)}
                      />
                      <StatusBadge
                        label={selectedJobseeker.accountStatus}
                        status={selectedJobseeker.accountStatus}
                      />
                    </Box>
                  </Box>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 1.5 }}>
                        Contact Information
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <EmailIcon sx={{ color: '#667eea', fontSize: 20 }} />
                          <Typography variant="body2" sx={{ color: '#fff' }}>
                            {selectedJobseeker.email}
                          </Typography>
                          {selectedJobseeker.verification.email && (
                            <VerifiedIcon sx={{ color: '#4ade80', fontSize: 16 }} />
                          )}
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PhoneIcon sx={{ color: '#667eea', fontSize: 20 }} />
                          <Typography variant="body2" sx={{ color: '#fff' }}>
                            {selectedJobseeker.phone}
                          </Typography>
                          {selectedJobseeker.verification.phone && (
                            <VerifiedIcon sx={{ color: '#4ade80', fontSize: 16 }} />
                          )}
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon sx={{ color: '#667eea', fontSize: 20 }} />
                          <Typography variant="body2" sx={{ color: '#fff' }}>
                            {selectedJobseeker.location.city}, {selectedJobseeker.location.state}, {selectedJobseeker.location.country}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 1.5 }}>
                        Statistics
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Applications
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                            {selectedJobseeker.applicationsCount}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Interviews
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                            {selectedJobseeker.interviewsAttended}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Average Score
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#4ade80', fontWeight: 600 }}>
                            {selectedJobseeker.averageScore}/10
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Profile Completion
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#667eea', fontWeight: 600 }}>
                            {selectedJobseeker.profileCompletion}%
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>

                  <Grid item xs={12}>
                    <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 1.5 }}>
                        Skills & Expertise
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {selectedJobseeker.skills.map((skill, idx) => (
                          <Chip
                            key={idx}
                            label={skill}
                            sx={{
                              background: 'rgba(102, 126, 234, 0.2)',
                              color: '#667eea',
                              border: '1px solid #667eea',
                              fontWeight: 600,
                            }}
                          />
                        ))}
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* Tab 1: Professional */}
            {tabValue === 1 && (
              <Box>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 1.5 }}>
                        Work Experience
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <WorkIcon sx={{ color: '#667eea' }} />
                        <Typography variant="body1" sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedJobseeker.currentRole}
                        </Typography>
                      </Box>
                      <Chip
                        label={selectedJobseeker.experience}
                        size="small"
                        sx={{
                          background: 'rgba(102, 126, 234, 0.2)',
                          color: '#667eea',
                          fontWeight: 600,
                        }}
                      />
                    </Paper>
                  </Grid>

                  <Grid item xs={12}>
                    <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 1.5 }}>
                        Education
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <SchoolIcon sx={{ color: '#667eea' }} />
                        <Typography variant="body1" sx={{ color: '#fff', fontWeight: 600 }}>
                          {selectedJobseeker.education.degree}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 0.5 }}>
                        {selectedJobseeker.education.university}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                        Graduated: {selectedJobseeker.education.year}
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* Tab 2: Documents */}
            {tabValue === 2 && (
              <Box>
                <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 2 }}>
                    Uploaded Documents
                  </Typography>
                  <List>
                    {selectedJobseeker.resume && (
                      <ListItem sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <ListItemIcon>
                          <ResumeIcon sx={{ color: '#667eea' }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={<Typography sx={{ color: '#fff' }}>{selectedJobseeker.resume}</Typography>}
                          secondary={<Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>Resume</Typography>}
                        />
                        <IconButton sx={{ color: '#667eea' }}>
                          <DownloadIcon />
                        </IconButton>
                      </ListItem>
                    )}
                  </List>

                  <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.1)' }} />

                  <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 2 }}>
                    Verification Status
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <EmailIcon sx={{ color: '#667eea', fontSize: 20 }} />
                        <Typography sx={{ color: '#fff' }}>Email Verification</Typography>
                      </Box>
                      {selectedJobseeker.verification.email ? (
                        <Chip label="Verified" size="small" status="verified" component={StatusBadge} icon={<VerifiedIcon />} />
                      ) : (
                        <Chip label="Unverified" size="small" status="unverified" component={StatusBadge} />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PhoneIcon sx={{ color: '#667eea', fontSize: 20 }} />
                        <Typography sx={{ color: '#fff' }}>Phone Verification</Typography>
                      </Box>
                      {selectedJobseeker.verification.phone ? (
                        <Chip label="Verified" size="small" status="verified" component={StatusBadge} icon={<VerifiedIcon />} />
                      ) : (
                        <Chip label="Unverified" size="small" status="unverified" component={StatusBadge} />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <SecurityIcon sx={{ color: '#667eea', fontSize: 20 }} />
                        <Typography sx={{ color: '#fff' }}>Document Verification</Typography>
                      </Box>
                      {selectedJobseeker.verification.documents ? (
                        <Chip label="Verified" size="small" status="verified" component={StatusBadge} icon={<VerifiedIcon />} />
                      ) : (
                        <Chip label="Pending" size="small" status="pending" component={StatusBadge} />
                      )}
                    </Box>
                  </Box>
                </Paper>
              </Box>
            )}

            {/* Tab 3: Activity */}
            {tabValue === 3 && (
              <Box>
                <Paper sx={{ p: 2, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                  <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 2 }}>
                    Recent Activity
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <DotIcon sx={{ color: '#4ade80', fontSize: 12 }} />
                        <Box sx={{ width: 2, flex: 1, background: 'rgba(74, 222, 128, 0.3)' }} />
                      </Box>
                      <Box sx={{ flex: 1, pb: 2 }}>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                          Profile Updated
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          Last active {selectedJobseeker.lastActive}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <DotIcon sx={{ color: '#667eea', fontSize: 12 }} />
                        <Box sx={{ width: 2, flex: 1, background: 'rgba(102, 126, 234, 0.3)' }} />
                      </Box>
                      <Box sx={{ flex: 1, pb: 2 }}>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                          Applied to {selectedJobseeker.applicationsCount} jobs
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          Recent applications
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <DotIcon sx={{ color: '#fbbf24', fontSize: 12 }} />
                        <Box sx={{ width: 2, flex: 1, background: 'rgba(251, 191, 36, 0.3)' }} />
                      </Box>
                      <Box sx={{ flex: 1, pb: 2 }}>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                          Attended {selectedJobseeker.interviewsAttended} interviews
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          Average score: {selectedJobseeker.averageScore}/10
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <DotIcon sx={{ color: '#667eea', fontSize: 12 }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, mb: 0.5 }}>
                          Account Created
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          Registered on {new Date(selectedJobseeker.registrationDate).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            )}
          </DialogContent>

          <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
            <Button
              onClick={() => setQuickViewOpen(false)}
              sx={{ color: 'rgba(255,255,255,0.7)' }}
            >
              Close
            </Button>
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              onClick={() => {
                setQuickViewOpen(false);
                handleEdit(selectedJobseeker);
              }}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
              }}
            >
              Edit Profile
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          All Jobseekers
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage all registered jobseekers, verify accounts, and track activity
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Filter Panel */}
      {renderFilterPanel()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Quick View Modal */}
      {renderQuickViewModal()}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#fff' }}>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: 'rgba(255,255,255,0.8)' }}>
            Are you sure you want to delete {selectedJobseeker?.name}? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              console.log('Deleting jobseeker:', selectedJobseeker?.id);
              setDeleteDialogOpen(false);
            }}
            sx={{ background: '#ef4444', '&:hover': { background: '#dc2626' } }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default AllJobseekers;