import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Divider,
  Alert,
  AlertTitle,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Collapse,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Radio,
  RadioGroup,
  FormLabel,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Business,
  CloudUpload,
  Save,
  Edit,
  Delete,
  Add,
  LocationOn,
  Phone,
  Email,
  Language,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  YouTube,
  Public,
  People,
  TrendingUp,
  EmojiEvents,
  CheckCircle,
  Info,
  PhotoCamera,
  Close,
  Launch,
  ContentCopy,
  Check,
  ErrorOutline,
  CardGiftcard,
  Celebration,
  LocalCafe,
  FlightTakeoff,
  Psychology,
  HealthAndSafety,
  CalendarToday,
  Star,
  Description,
  AttachMoney,
  Schedule,
  School,
  LocalHospital,
  FitnessCenter,
  Restaurant,
  Home,
  ExpandMore,
  ExpandLess,
  Visibility,
  Verified,
  Badge,
  Person,
  PersonAdd,
  Work,
  Assignment,
  AccountBalance,
  Article,
  Upload,
  Download,
  Security,
  VpnKey,
  ContactPhone,
  AlternateEmail,
  VerifiedUser,
  CardMembership,
  Gavel,
  EmojiEvents as Trophy,
  FilePresent,
  ManageAccounts,
  GroupAdd,
} from '@mui/icons-material';

// Advanced Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${alpha('#667eea', 0.05)} 0%, ${alpha('#764ba2', 0.05)} 100%)`,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '400px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    opacity: 0.05,
    zIndex: 0,
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: alpha('#ffffff', 0.9),
  backdropFilter: 'blur(20px)',
  borderRadius: '24px',
  border: `1px solid ${alpha('#ffffff', 0.2)}`,
  boxShadow: `0 8px 32px ${alpha('#000000', 0.08)}`,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 48px ${alpha('#000000', 0.12)}`,
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.5), transparent)',
    animation: `${shimmer} 3s infinite`,
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '24px',
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeInUp} 0.6s ease-out`,
  position: 'relative',
  overflow: 'hidden',
  boxShadow: `0 20px 60px ${alpha('#667eea', 0.4)}`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: '50%',
    background: alpha('#ffffff', 0.1),
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: alpha('#ffffff', 0.08),
  },
}));

const SectionCard = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(4),
  marginBottom: theme.spacing(3),
  animation: `${fadeInUp} 0.6s ease-out`,
}));

const UploadBox = styled(Box)(({ theme }) => ({
  width: 180,
  height: 180,
  borderRadius: '24px',
  border: `3px dashed ${alpha(theme.palette.primary.main, 0.3)}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  background: alpha(theme.palette.primary.main, 0.02),
  '&:hover': {
    borderColor: theme.palette.primary.main,
    background: alpha(theme.palette.primary.main, 0.08),
    transform: 'scale(1.02)',
    borderStyle: 'solid',
    '& .upload-icon': {
      transform: 'scale(1.1) rotate(5deg)',
    },
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    transition: 'all 0.3s',
    background: alpha('#ffffff', 0.5),
    '&:hover': {
      background: alpha('#ffffff', 0.8),
    },
    '&.Mui-focused': {
      background: '#ffffff',
      boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.1)}`,
    },
  },
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: '12px',
  padding: theme.spacing(1.5, 3),
  textTransform: 'none',
  fontWeight: 600,
  boxShadow: 'none',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
  },
  '&:active': {
    transform: 'translateY(0)',
  },
}));

const FileUploadCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  background: alpha('#ffffff', 0.6),
  transition: 'all 0.3s',
  '&:hover': {
    background: '#ffffff',
    borderColor: theme.palette.primary.main,
  },
}));

const StatCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: '16px',
  background: alpha('#ffffff', 0.6),
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  transition: 'all 0.3s',
  '&:hover': {
    background: '#ffffff',
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha('#000000', 0.08)}`,
  },
}));

const ProgressBar = styled(Box)(({ theme }) => ({
  height: 10,
  borderRadius: 10,
  background: alpha('#667eea', 0.1),
  overflow: 'hidden',
  position: 'relative',
}));

const ProgressFill = styled(Box)(({ theme, value }) => ({
  height: '100%',
  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  borderRadius: 10,
  transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
    animation: `${shimmer} 2s infinite`,
  },
}));

const CompanyProfileEnhanced = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [profileScore, setProfileScore] = useState(0);
  const [openEmployeeDialog, setOpenEmployeeDialog] = useState(false);
  const [openDocumentDialog, setOpenDocumentDialog] = useState(false);
  const [openContactDialog, setOpenContactDialog] = useState(false);

  // Company Data with Enhanced Fields
  const [companyData, setCompanyData] = useState({
    // Step 1: Account Information
    accountInfo: {
      fullName: 'John Smith',
      organizationName: 'TechCorp Solutions',
      region: 'North America',
      department: 'Human Resources',
      designation: 'HR Manager',
      phone: '+1 (555) 123-4567',
      phoneVerified: true,
      officialEmail: 'john.smith@techcorp.com',
      emailVerified: true,
      profileImage: null,
    },

    // Basic Company Info
    name: 'TechCorp Solutions',
    tagline: 'Innovating the Future of Technology',
    industry: 'Technology',
    companySize: '201-500',
    foundedYear: '2015',
    companyType: 'Private',
    website: 'https://techcorp.com',
    
    // Contact Info
    email: 'careers@techcorp.com',
    phone: '+1 (555) 123-4567',
    
    // Description
    description: 'TechCorp Solutions is a leading technology company specializing in innovative software solutions and digital transformation services. We help businesses leverage cutting-edge technology to achieve their goals and stay competitive in the digital age.',
    
    // Step 2: eKYC / Legal Information
    legalInfo: {
      proofType: 'MCA', // MCA / Aadhaar / PAN / MSME
      registrationNumber: 'MCA123456789',
      panNumber: 'ABCDE1234F',
      gstNumber: '27ABCDE1234F1Z5',
      msmeNumber: '',
      gstCertificate: null,
      incorporationCertificate: null,
      panCard: null,
      aadhaarCard: null,
      msmeRegistration: null,
      otherLegalDocs: [],
    },

    // Multiple Contacts
    contacts: {
      primary: {
        name: 'John Smith',
        email: 'john.smith@techcorp.com',
        phone: '+1 (555) 123-4567',
        designation: 'HR Manager',
      },
      secondary: {
        name: 'Jane Doe',
        email: 'jane.doe@techcorp.com',
        phone: '+1 (555) 123-4568',
        designation: 'Talent Acquisition Lead',
      },
    },

    // Proofs & Awards
    proofsAndAwards: [
      { type: 'Award', title: 'Best Tech Company 2024', file: null, uploadDate: '2024-01-15' },
      { type: 'Certificate', title: 'ISO 9001:2015 Certified', file: null, uploadDate: '2023-12-01' },
    ],
    
    // Social Media
    socialMedia: {
      linkedin: 'https://linkedin.com/company/techcorp',
      twitter: 'https://twitter.com/techcorp',
      facebook: 'https://facebook.com/techcorp',
      instagram: 'https://instagram.com/techcorp',
      youtube: 'https://youtube.com/techcorp',
    },
    
    // Headquarters
    headquarters: {
      address: '123 Tech Street',
      city: 'San Francisco',
      state: 'California',
      country: 'United States',
      zipCode: '94105',
    },
    
    // Additional Offices
    offices: [
      { city: 'New York', country: 'United States', employees: 150 },
      { city: 'London', country: 'United Kingdom', employees: 80 },
      { city: 'Tokyo', country: 'Japan', employees: 65 },
    ],
    
    // Company Culture
    values: [
      'Innovation',
      'Collaboration',
      'Customer Focus',
      'Integrity',
      'Excellence',
      'Diversity',
    ],
    
    // Benefits
    benefits: [
      { icon: 'health', name: 'Health Insurance', description: 'Comprehensive medical, dental, and vision coverage' },
      { icon: 'money', name: '401(k) Matching', description: 'Up to 6% employer match on retirement contributions' },
      { icon: 'time', name: 'Flexible Hours', description: 'Work-life balance with flexible scheduling' },
      { icon: 'vacation', name: 'Unlimited PTO', description: 'Take time off when you need it' },
      { icon: 'education', name: 'Learning Budget', description: '$2,000 annual budget for professional development' },
      { icon: 'gym', name: 'Wellness Program', description: 'Gym membership and wellness stipend' },
      { icon: 'remote', name: 'Remote Work', description: 'Work from anywhere with flexible policies' },
      { icon: 'lunch', name: 'Free Meals', description: 'Daily catered lunch and snacks' },
    ],

    // Step 3: Employee Accounts
    employeeAccounts: [
      {
        id: 1,
        name: 'Sarah Johnson',
        email: 'sarah.johnson@techcorp.com',
        phone: '+1 (555) 123-4570',
        department: 'Recruitment',
        designation: 'Senior Recruiter',
        status: 'Active',
        joinDate: '2023-06-15',
      },
      {
        id: 2,
        name: 'Michael Chen',
        email: 'michael.chen@techcorp.com',
        phone: '+1 (555) 123-4571',
        department: 'HR Operations',
        designation: 'HR Specialist',
        status: 'Active',
        joinDate: '2023-08-20',
      },
    ],
    
    // Settings
    profileVisibility: 'public',
    allowApplications: true,
    showSalaryRanges: true,
  });

  // New Employee Form
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    password: '',
    confirmPassword: '',
  });

  // New Contact Form
  const [newContact, setNewContact] = useState({
    name: '',
    email: '',
    phone: '',
    designation: '',
  });

  // New Document Form
  const [newDocument, setNewDocument] = useState({
    type: 'Award',
    title: '',
    file: null,
  });

  const [newOffice, setNewOffice] = useState({ city: '', country: '', employees: '' });
  const [newValue, setNewValue] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    account: true,
    basic: true,
    legal: true,
    contacts: true,
    contact: true,
    social: true,
    location: true,
    offices: true,
    culture: true,
    benefits: true,
    proofs: true,
    employees: true,
  });

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
      calculateProfileScore();
    }, 800);
  }, []);

  useEffect(() => {
    calculateProfileScore();
  }, [companyData]);

  const calculateProfileScore = () => {
    let score = 0;
    const weights = {
      accountInfo: 10,
      name: 5,
      tagline: 3,
      description: 10,
      logo: 8,
      profileImage: 5,
      email: 3,
      phone: 3,
      website: 3,
      legalInfo: 15,
      contacts: 10,
      headquarters: 5,
      offices: 5,
      values: 5,
      benefits: 5,
      socialMedia: 3,
      proofs: 7,
    };

    // Account Info
    if (companyData.accountInfo.fullName && companyData.accountInfo.phoneVerified && companyData.accountInfo.emailVerified) {
      score += weights.accountInfo;
    }

    // Basic Info
    if (companyData.name) score += weights.name;
    if (companyData.tagline) score += weights.tagline;
    if (companyData.description && companyData.description.length > 50) score += weights.description;
    if (logoPreview) score += weights.logo;
    if (profileImagePreview) score += weights.profileImage;
    if (companyData.email) score += weights.email;
    if (companyData.phone) score += weights.phone;
    if (companyData.website) score += weights.website;

    // Legal Info
    if (companyData.legalInfo.proofType && companyData.legalInfo.registrationNumber) {
      score += weights.legalInfo;
    }

    // Contacts
    if (companyData.contacts.primary.email && companyData.contacts.secondary.email) {
      score += weights.contacts;
    }

    // Location & Offices
    if (companyData.headquarters.address) score += weights.headquarters;
    if (companyData.offices.length > 0) score += weights.offices;
    
    // Culture & Benefits
    if (companyData.values.length >= 3) score += weights.values;
    if (companyData.benefits.length >= 5) score += weights.benefits;
    
    // Social Media
    const socialCount = Object.values(companyData.socialMedia).filter(Boolean).length;
    if (socialCount >= 2) score += weights.socialMedia;

    // Proofs & Awards
    if (companyData.proofsAndAwards.length > 0) score += weights.proofs;

    setProfileScore(Math.min(score, 100));
  };

  const handleSave = async () => {
    const errors = {};
    
    // Validate required fields
    if (!companyData.accountInfo.fullName) errors.fullName = 'Full name is required';
    if (!companyData.name) errors.name = 'Company name is required';
    if (!companyData.email) errors.email = 'Email is required';
    if (companyData.email && !isValidEmail(companyData.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!companyData.legalInfo.proofType) errors.proofType = 'Proof type is required';

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setSaving(true);
    setValidationErrors({});
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSaving(false);
    alert('Company profile updated successfully! ✓');
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleFileUpload = (event, type) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'logo') {
          setLogoPreview(reader.result);
        } else if (type === 'profile') {
          setProfileImagePreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddEmployee = () => {
    if (newEmployee.name && newEmployee.email && newEmployee.password === newEmployee.confirmPassword) {
      const employee = {
        id: companyData.employeeAccounts.length + 1,
        ...newEmployee,
        status: 'Pending',
        joinDate: new Date().toISOString().split('T')[0],
      };
      setCompanyData({
        ...companyData,
        employeeAccounts: [...companyData.employeeAccounts, employee],
      });
      setNewEmployee({
        name: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        password: '',
        confirmPassword: '',
      });
      setOpenEmployeeDialog(false);
    }
  };

  const handleRemoveEmployee = (id) => {
    setCompanyData({
      ...companyData,
      employeeAccounts: companyData.employeeAccounts.filter((emp) => emp.id !== id),
    });
  };

  const handleAddDocument = () => {
    if (newDocument.title && newDocument.file) {
      const doc = {
        ...newDocument,
        uploadDate: new Date().toISOString().split('T')[0],
      };
      setCompanyData({
        ...companyData,
        proofsAndAwards: [...companyData.proofsAndAwards, doc],
      });
      setNewDocument({ type: 'Award', title: '', file: null });
      setOpenDocumentDialog(false);
    }
  };

  const handleAddOffice = () => {
    if (newOffice.city && newOffice.country) {
      setCompanyData({
        ...companyData,
        offices: [...companyData.offices, { ...newOffice, employees: parseInt(newOffice.employees) || 0 }],
      });
      setNewOffice({ city: '', country: '', employees: '' });
    }
  };

  const handleRemoveOffice = (index) => {
    setCompanyData({
      ...companyData,
      offices: companyData.offices.filter((_, i) => i !== index),
    });
  };

  const handleAddValue = () => {
    if (newValue && !companyData.values.includes(newValue)) {
      setCompanyData({
        ...companyData,
        values: [...companyData.values, newValue],
      });
      setNewValue('');
    }
  };

  const handleRemoveValue = (value) => {
    setCompanyData({
      ...companyData,
      values: companyData.values.filter((v) => v !== value),
    });
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getBenefitIcon = (iconType) => {
    const iconMap = {
      health: <LocalHospital />,
      money: <AttachMoney />,
      time: <Schedule />,
      vacation: <FlightTakeoff />,
      education: <School />,
      gym: <FitnessCenter />,
      remote: <Home />,
      lunch: <Restaurant />,
      wellness: <HealthAndSafety />,
      party: <Celebration />,
      coffee: <LocalCafe />,
      learning: <Psychology />,
    };
    return iconMap[iconType] || <CheckCircle />;
  };

  const industries = ['Technology', 'Healthcare', 'Finance', 'Education', 'Manufacturing', 'Retail', 'Consulting', 'Media', 'Real Estate', 'Transportation', 'E-commerce', 'Telecommunications', 'Energy', 'Hospitality'];
  const companySizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5000+'];
  const companyTypes = ['Private', 'Public', 'Nonprofit', 'Government', 'Startup'];
  const proofTypes = ['MCA', 'Aadhaar', 'PAN', 'MSME'];
  const departments = ['Human Resources', 'Recruitment', 'HR Operations', 'Talent Acquisition', 'Employee Relations', 'Payroll'];

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box sx={{ position: 'relative' }}>
            <CircularProgress size={80} thickness={4} sx={{ color: '#667eea' }} />
            <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <Business sx={{ fontSize: 32, color: '#667eea' }} />
            </Box>
          </Box>
          <Typography variant="h6" color="text.secondary" fontWeight={600}>
            Loading Company Profile...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3, animation: `${fadeInUp} 0.4s ease-out` }}>
          <Breadcrumbs separator="›">
            <Link href="/dashboard" underline="hover" color="inherit" sx={{ '&:hover': { color: 'primary.main' } }}>
              Dashboard
            </Link>
            <Link href="/settings" underline="hover" color="inherit" sx={{ '&:hover': { color: 'primary.main' } }}>
              Settings
            </Link>
            <Typography color="primary.main" fontWeight={600}>
              Company Profile
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard elevation={0}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: alpha('#ffffff', 0.2),
                    animation: `${float} 3s ease-in-out infinite`,
                  }}
                >
                  <Business sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5, letterSpacing: '-0.5px' }}>
                    Company Profile
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9, fontWeight: 400 }}>
                    Complete employer registration & profile management
                  </Typography>
                </Box>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
              <ActionButton
                variant="contained"
                size="large"
                startIcon={saving ? <CircularProgress size={20} color="inherit" /> : <Save />}
                onClick={handleSave}
                disabled={saving}
                sx={{
                  bgcolor: '#fff',
                  color: '#667eea',
                  fontWeight: 700,
                  px: 4,
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' },
                }}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </ActionButton>
            </Stack>
          </Stack>
        </HeaderCard>

        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12} lg={8}>
            {/* Quick Stats */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={3}>
                <StatCard>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '12px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                      <People />
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700}>{companyData.companySize}</Typography>
                      <Typography variant="caption" color="text.secondary">Team Size</Typography>
                    </Box>
                  </Stack>
                </StatCard>
              </Grid>
              <Grid item xs={12} sm={3}>
                <StatCard>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '12px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                      <LocationOn />
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700}>{companyData.offices.length + 1}</Typography>
                      <Typography variant="caption" color="text.secondary">Locations</Typography>
                    </Box>
                  </Stack>
                </StatCard>
              </Grid>
              <Grid item xs={12} sm={3}>
                <StatCard>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '12px', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                      <CalendarToday />
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700}>{new Date().getFullYear() - parseInt(companyData.foundedYear)}</Typography>
                      <Typography variant="caption" color="text.secondary">Years Active</Typography>
                    </Box>
                  </Stack>
                </StatCard>
              </Grid>
              <Grid item xs={12} sm={3}>
                <StatCard>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '12px', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                      <ManageAccounts />
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700}>{companyData.employeeAccounts.length}</Typography>
                      <Typography variant="caption" color="text.secondary">Employee Accounts</Typography>
                    </Box>
                  </Stack>
                </StatCard>
              </Grid>
            </Grid>

            {/* STEP 1: Account Information */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('account')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#667eea', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#667eea' }}>
                    <Person />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Step 1: Account Information
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Primary account holder details
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small">
                  {expandedSections.account ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.account}>
                <Stack spacing={3}>
                  {/* Profile Image */}
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}>
                      Profile Image
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center">
                      <input type="file" accept="image/*" hidden id="profile-upload" onChange={(e) => handleFileUpload(e, 'profile')} />
                      <label htmlFor="profile-upload">
                        <Avatar
                          src={profileImagePreview}
                          sx={{
                            width: 120,
                            height: 120,
                            cursor: 'pointer',
                            border: `3px solid ${alpha('#667eea', 0.3)}`,
                            '&:hover': { borderColor: '#667eea', transform: 'scale(1.05)' },
                            transition: 'all 0.3s',
                          }}
                        >
                          <Person sx={{ fontSize: 48 }} />
                        </Avatar>
                      </label>
                      <ActionButton size="small" variant="outlined" component="label" htmlFor="profile-upload" startIcon={<PhotoCamera />}>
                        {profileImagePreview ? 'Change Photo' : 'Upload Photo'}
                      </ActionButton>
                    </Stack>
                  </Box>

                  <Divider />

                  <Grid container spacing={2.5}>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="Full Name (as per PAN/Aadhaar)"
                        value={companyData.accountInfo.fullName}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          accountInfo: { ...companyData.accountInfo, fullName: e.target.value }
                        })}
                        error={!!validationErrors.fullName}
                        helperText={validationErrors.fullName}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Person color="primary" /></InputAdornment>,
                        }}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="Organization Name"
                        value={companyData.accountInfo.organizationName}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          accountInfo: { ...companyData.accountInfo, organizationName: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Business color="primary" /></InputAdornment>,
                        }}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <StyledTextField
                        fullWidth
                        label="Location/Region"
                        value={companyData.accountInfo.region}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          accountInfo: { ...companyData.accountInfo, region: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><LocationOn color="primary" /></InputAdornment>,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel>Department</InputLabel>
                        <Select
                          value={companyData.accountInfo.department}
                          label="Department"
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            accountInfo: { ...companyData.accountInfo, department: e.target.value }
                          })}
                          sx={{ borderRadius: '12px', background: alpha('#ffffff', 0.5) }}
                        >
                          {departments.map((dept) => (
                            <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <StyledTextField
                        fullWidth
                        label="Designation"
                        value={companyData.accountInfo.designation}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          accountInfo: { ...companyData.accountInfo, designation: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Work color="primary" /></InputAdornment>,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="Phone Number"
                        value={companyData.accountInfo.phone}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          accountInfo: { ...companyData.accountInfo, phone: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Phone color="primary" /></InputAdornment>,
                          endAdornment: (
                            <InputAdornment position="end">
                              {companyData.accountInfo.phoneVerified ? (
                                <Chip label="Verified" size="small" color="success" icon={<Check />} />
                              ) : (
                                <Button size="small">Verify OTP</Button>
                              )}
                            </InputAdornment>
                          ),
                        }}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="Official Email"
                        type="email"
                        value={companyData.accountInfo.officialEmail}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          accountInfo: { ...companyData.accountInfo, officialEmail: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Email color="primary" /></InputAdornment>,
                          endAdornment: (
                            <InputAdornment position="end">
                              {companyData.accountInfo.emailVerified ? (
                                <Chip label="Verified" size="small" color="success" icon={<Check />} />
                              ) : (
                                <Button size="small">Verify</Button>
                              )}
                            </InputAdornment>
                          ),
                        }}
                        required
                      />
                    </Grid>
                  </Grid>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* STEP 2: eKYC / Legal Information */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('legal')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#f093fb', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f093fb' }}>
                    <Security />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Step 2: eKYC / Legal Information
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Company registration & legal documents
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small">
                  {expandedSections.legal ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.legal}>
                <Stack spacing={3}>
                  <Alert severity="info" icon={<Info />} sx={{ borderRadius: '12px' }}>
                    Upload your company's legal documents for verification. All documents must be clear and valid.
                  </Alert>

                  <Grid container spacing={2.5}>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Proof Type *</InputLabel>
                        <Select
                          value={companyData.legalInfo.proofType}
                          label="Proof Type *"
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            legalInfo: { ...companyData.legalInfo, proofType: e.target.value }
                          })}
                          error={!!validationErrors.proofType}
                          sx={{ borderRadius: '12px', background: alpha('#ffffff', 0.5) }}
                        >
                          {proofTypes.map((type) => (
                            <MenuItem key={type} value={type}>{type}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="Registration Number"
                        value={companyData.legalInfo.registrationNumber}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          legalInfo: { ...companyData.legalInfo, registrationNumber: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><AccountBalance color="primary" /></InputAdornment>,
                        }}
                        required
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="PAN Number"
                        value={companyData.legalInfo.panNumber}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          legalInfo: { ...companyData.legalInfo, panNumber: e.target.value.toUpperCase() }
                        })}
                        inputProps={{ maxLength: 10 }}
                        placeholder="ABCDE1234F"
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><CardMembership color="primary" /></InputAdornment>,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="GST Number"
                        value={companyData.legalInfo.gstNumber}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          legalInfo: { ...companyData.legalInfo, gstNumber: e.target.value.toUpperCase() }
                        })}
                        inputProps={{ maxLength: 15 }}
                        placeholder="27ABCDE1234F1Z5"
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Article color="primary" /></InputAdornment>,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField
                        fullWidth
                        label="MSME Number (if applicable)"
                        value={companyData.legalInfo.msmeNumber}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          legalInfo: { ...companyData.legalInfo, msmeNumber: e.target.value }
                        })}
                        InputProps={{
                          startAdornment: <InputAdornment position="start"><Badge color="primary" /></InputAdornment>,
                        }}
                      />
                    </Grid>
                  </Grid>

                  <Divider />

                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 2 }}>
                      Upload Legal Documents
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <FileUploadCard>
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2" fontWeight={600}>Certificate of Incorporation</Typography>
                              {companyData.legalInfo.incorporationCertificate && <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />}
                            </Stack>
                            <input type="file" accept=".pdf,.jpg,.png" hidden id="incorporation-upload" />
                            <ActionButton size="small" variant="outlined" component="label" htmlFor="incorporation-upload" startIcon={<Upload />} fullWidth>
                              Upload Document
                            </ActionButton>
                          </Stack>
                        </FileUploadCard>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <FileUploadCard>
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2" fontWeight={600}>GST Certificate</Typography>
                              {companyData.legalInfo.gstCertificate && <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />}
                            </Stack>
                            <input type="file" accept=".pdf,.jpg,.png" hidden id="gst-upload" />
                            <ActionButton size="small" variant="outlined" component="label" htmlFor="gst-upload" startIcon={<Upload />} fullWidth>
                              Upload Document
                            </ActionButton>
                          </Stack>
                        </FileUploadCard>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <FileUploadCard>
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2" fontWeight={600}>PAN Card</Typography>
                              {companyData.legalInfo.panCard && <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />}
                            </Stack>
                            <input type="file" accept=".pdf,.jpg,.png" hidden id="pan-upload" />
                            <ActionButton size="small" variant="outlined" component="label" htmlFor="pan-upload" startIcon={<Upload />} fullWidth>
                              Upload Document
                            </ActionButton>
                          </Stack>
                        </FileUploadCard>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <FileUploadCard>
                          <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2" fontWeight={600}>MSME Registration (Optional)</Typography>
                              {companyData.legalInfo.msmeRegistration && <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />}
                            </Stack>
                            <input type="file" accept=".pdf,.jpg,.png" hidden id="msme-upload" />
                            <ActionButton size="small" variant="outlined" component="label" htmlFor="msme-upload" startIcon={<Upload />} fullWidth>
                              Upload Document
                            </ActionButton>
                          </Stack>
                        </FileUploadCard>
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* Multiple Contacts */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('contacts')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#4facfe', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4facfe' }}>
                    <ContactPhone />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Contact Persons
                  </Typography>
                </Stack>
                <IconButton size="small">
                  {expandedSections.contacts ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.contacts}>
                <Stack spacing={3}>
                  <Alert severity="info" icon={<Info />} sx={{ borderRadius: '12px' }}>
                    Add primary and secondary contact persons for better communication
                  </Alert>

                  {/* Primary Contact */}
                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 2, color: 'primary.main' }}>
                      Primary Contact
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Name"
                          value={companyData.contacts.primary.name}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              primary: { ...companyData.contacts.primary, name: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Designation"
                          value={companyData.contacts.primary.designation}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              primary: { ...companyData.contacts.primary, designation: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Email"
                          value={companyData.contacts.primary.email}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              primary: { ...companyData.contacts.primary, email: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Phone"
                          value={companyData.contacts.primary.phone}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              primary: { ...companyData.contacts.primary, phone: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </Box>

                  <Divider />

                  {/* Secondary Contact */}
                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 2, color: 'secondary.main' }}>
                      Secondary Contact
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Name"
                          value={companyData.contacts.secondary.name}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              secondary: { ...companyData.contacts.secondary, name: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Designation"
                          value={companyData.contacts.secondary.designation}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              secondary: { ...companyData.contacts.secondary, designation: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Email"
                          value={companyData.contacts.secondary.email}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              secondary: { ...companyData.contacts.secondary, email: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <StyledTextField
                          fullWidth
                          label="Phone"
                          value={companyData.contacts.secondary.phone}
                          onChange={(e) => setCompanyData({
                            ...companyData,
                            contacts: {
                              ...companyData.contacts,
                              secondary: { ...companyData.contacts.secondary, phone: e.target.value }
                            }
                          })}
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* Proofs & Awards */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('proofs')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#FAA13C', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FAA13C' }}>
                    <Trophy />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Proofs & Awards
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {companyData.proofsAndAwards.length} documents uploaded
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small">
                  {expandedSections.proofs ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.proofs}>
                <Stack spacing={2.5}>
                  {companyData.proofsAndAwards.map((doc, index) => (
                    <FileUploadCard key={index}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ width: 40, height: 40, borderRadius: '8px', background: alpha('#FAA13C', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FAA13C' }}>
                            <FilePresent />
                          </Box>
                          <Box>
                            <Typography variant="body2" fontWeight={600}>{doc.title}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              {doc.type} • Uploaded: {doc.uploadDate}
                            </Typography>
                          </Box>
                        </Stack>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small"><Download /></IconButton>
                          <IconButton size="small" color="error"><Delete /></IconButton>
                        </Stack>
                      </Stack>
                    </FileUploadCard>
                  ))}

                  <ActionButton
                    fullWidth
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() => setOpenDocumentDialog(true)}
                  >
                    Add Proof / Award
                  </ActionButton>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* Basic Company Information */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('basic')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#667eea', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#667eea' }}>
                    <Business />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Company Information
                  </Typography>
                </Stack>
                <IconButton size="small">
                  {expandedSections.basic ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.basic}>
                <Stack spacing={3}>
                  {/* Company Logo */}
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 2, color: 'text.secondary' }}>
                      Company Logo
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center">
                      <input type="file" accept="image/*" hidden id="logo-upload" onChange={(e) => handleFileUpload(e, 'logo')} />
                      <label htmlFor="logo-upload">
                        <UploadBox>
                          {logoPreview ? (
                            <>
                              <img src={logoPreview} alt="Company Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }} />
                              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, bgcolor: alpha('#000', 0.5), borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s', '&:hover': { opacity: 1 } }}>
                                <Stack alignItems="center" spacing={1}>
                                  <PhotoCamera sx={{ fontSize: 32, color: '#fff' }} />
                                  <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>Change Logo</Typography>
                                </Stack>
                              </Box>
                            </>
                          ) : (
                            <Stack alignItems="center" spacing={1.5}>
                              <CloudUpload className="upload-icon" sx={{ fontSize: 48, color: 'primary.main', transition: 'all 0.3s' }} />
                              <Typography variant="body2" fontWeight={600} color="primary">Upload Logo</Typography>
                              <Typography variant="caption" color="text.secondary">Click to browse</Typography>
                            </Stack>
                          )}
                        </UploadBox>
                      </label>
                      <Stack spacing={1.5} sx={{ flex: 1 }}>
                        <Typography variant="body2" color="text.secondary">Upload your company logo to build brand recognition</Typography>
                        <Box sx={{ p: 2, borderRadius: '12px', bgcolor: alpha('#667eea', 0.05), border: `1px solid ${alpha('#667eea', 0.1)}` }}>
                          <Stack spacing={0.5}>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                              <Typography variant="caption">Square format (1:1 ratio)</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                              <Typography variant="caption">Minimum 400x400 pixels</Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                              <Typography variant="caption">PNG or JPG format, max 5MB</Typography>
                            </Stack>
                          </Stack>
                        </Box>
                        <ActionButton size="small" variant="outlined" component="label" htmlFor="logo-upload" startIcon={<PhotoCamera />} sx={{ alignSelf: 'flex-start' }}>
                          {logoPreview ? 'Change Logo' : 'Upload Logo'}
                        </ActionButton>
                      </Stack>
                    </Stack>
                  </Box>

                  <Divider />

                  <Grid container spacing={2.5}>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="Company Name" value={companyData.name} onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })} error={!!validationErrors.name} helperText={validationErrors.name} InputProps={{ startAdornment: <InputAdornment position="start"><Business color="primary" /></InputAdornment> }} required />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="Company Tagline" value={companyData.tagline} onChange={(e) => setCompanyData({ ...companyData, tagline: e.target.value })} placeholder="Your company's motto or slogan" InputProps={{ startAdornment: <InputAdornment position="start"><Star color="primary" /></InputAdornment> }} />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel>Industry</InputLabel>
                        <Select value={companyData.industry} label="Industry" onChange={(e) => setCompanyData({ ...companyData, industry: e.target.value })} sx={{ borderRadius: '12px', background: alpha('#ffffff', 0.5) }}>
                          {industries.map((industry) => <MenuItem key={industry} value={industry}>{industry}</MenuItem>)}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel>Company Size</InputLabel>
                        <Select value={companyData.companySize} label="Company Size" onChange={(e) => setCompanyData({ ...companyData, companySize: e.target.value })} sx={{ borderRadius: '12px', background: alpha('#ffffff', 0.5) }}>
                          {companySizes.map((size) => <MenuItem key={size} value={size}>{size} employees</MenuItem>)}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <StyledTextField fullWidth label="Founded Year" value={companyData.foundedYear} onChange={(e) => setCompanyData({ ...companyData, foundedYear: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><CalendarToday color="primary" /></InputAdornment> }} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Company Type</InputLabel>
                        <Select value={companyData.companyType} label="Company Type" onChange={(e) => setCompanyData({ ...companyData, companyType: e.target.value })} sx={{ borderRadius: '12px', background: alpha('#ffffff', 0.5) }}>
                          {companyTypes.map((type) => <MenuItem key={type} value={type}>{type}</MenuItem>)}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="Company Website" value={companyData.website} onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><Language color="primary" /></InputAdornment>, endAdornment: companyData.website && <InputAdornment position="end"><Tooltip title="Open website"><IconButton size="small" onClick={() => window.open(companyData.website, '_blank')}><Launch fontSize="small" /></IconButton></Tooltip></InputAdornment> }} />
                    </Grid>
                  </Grid>

                  <Box>
                    <StyledTextField fullWidth multiline rows={5} label="Company Description" value={companyData.description} onChange={(e) => setCompanyData({ ...companyData, description: e.target.value })} placeholder="Tell candidates about your company's mission, vision, and what makes you unique..." helperText={`${companyData.description.length} characters`} InputProps={{ startAdornment: <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 2 }}><Description color="primary" /></InputAdornment> }} />
                  </Box>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* Social Media */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('social')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#4facfe', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4facfe' }}>
                    <Public />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Social Media Presence
                  </Typography>
                </Stack>
                <IconButton size="small">
                  {expandedSections.social ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.social}>
                <Stack spacing={2.5}>
                  <Alert severity="info" icon={<Info />} sx={{ borderRadius: '12px', border: `1px solid ${alpha('#4facfe', 0.2)}` }}>
                    Connect your social media accounts to increase credibility and engagement
                  </Alert>

                  <Grid container spacing={2.5}>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="LinkedIn" value={companyData.socialMedia.linkedin} onChange={(e) => setCompanyData({ ...companyData, socialMedia: { ...companyData.socialMedia, linkedin: e.target.value } })} InputProps={{ startAdornment: <InputAdornment position="start"><LinkedIn sx={{ color: '#0077b5' }} /></InputAdornment>, endAdornment: companyData.socialMedia.linkedin && <InputAdornment position="end"><IconButton size="small" onClick={() => window.open(companyData.socialMedia.linkedin, '_blank')}><Launch fontSize="small" /></IconButton></InputAdornment> }} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="Twitter" value={companyData.socialMedia.twitter} onChange={(e) => setCompanyData({ ...companyData, socialMedia: { ...companyData.socialMedia, twitter: e.target.value } })} InputProps={{ startAdornment: <InputAdornment position="start"><Twitter sx={{ color: '#1DA1F2' }} /></InputAdornment>, endAdornment: companyData.socialMedia.twitter && <InputAdornment position="end"><IconButton size="small" onClick={() => window.open(companyData.socialMedia.twitter, '_blank')}><Launch fontSize="small" /></IconButton></InputAdornment> }} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="Facebook" value={companyData.socialMedia.facebook} onChange={(e) => setCompanyData({ ...companyData, socialMedia: { ...companyData.socialMedia, facebook: e.target.value } })} InputProps={{ startAdornment: <InputAdornment position="start"><Facebook sx={{ color: '#4267B2' }} /></InputAdornment>, endAdornment: companyData.socialMedia.facebook && <InputAdornment position="end"><IconButton size="small" onClick={() => window.open(companyData.socialMedia.facebook, '_blank')}><Launch fontSize="small" /></IconButton></InputAdornment> }} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <StyledTextField fullWidth label="Instagram" value={companyData.socialMedia.instagram} onChange={(e) => setCompanyData({ ...companyData, socialMedia: { ...companyData.socialMedia, instagram: e.target.value } })} InputProps={{ startAdornment: <InputAdornment position="start"><Instagram sx={{ color: '#E4405F' }} /></InputAdornment>, endAdornment: companyData.socialMedia.instagram && <InputAdornment position="end"><IconButton size="small" onClick={() => window.open(companyData.socialMedia.instagram, '_blank')}><Launch fontSize="small" /></IconButton></InputAdornment> }} />
                    </Grid>
                    <Grid item xs={12}>
                      <StyledTextField fullWidth label="YouTube" value={companyData.socialMedia.youtube} onChange={(e) => setCompanyData({ ...companyData, socialMedia: { ...companyData.socialMedia, youtube: e.target.value } })} InputProps={{ startAdornment: <InputAdornment position="start"><YouTube sx={{ color: '#FF0000' }} /></InputAdornment>, endAdornment: companyData.socialMedia.youtube && <InputAdornment position="end"><IconButton size="small" onClick={() => window.open(companyData.socialMedia.youtube, '_blank')}><Launch fontSize="small" /></IconButton></InputAdornment> }} />
                    </Grid>
                  </Grid>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* Headquarters Location */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('location')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#f5576c', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f5576c' }}>
                    <LocationOn />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Headquarters Location
                  </Typography>
                </Stack>
                <IconButton size="small">
                  {expandedSections.location ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.location}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12}>
                    <StyledTextField fullWidth label="Street Address" value={companyData.headquarters.address} onChange={(e) => setCompanyData({ ...companyData, headquarters: { ...companyData.headquarters, address: e.target.value } })} InputProps={{ startAdornment: <InputAdornment position="start"><LocationOn color="primary" /></InputAdornment> }} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <StyledTextField fullWidth label="City" value={companyData.headquarters.city} onChange={(e) => setCompanyData({ ...companyData, headquarters: { ...companyData.headquarters, city: e.target.value } })} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <StyledTextField fullWidth label="State/Province" value={companyData.headquarters.state} onChange={(e) => setCompanyData({ ...companyData, headquarters: { ...companyData.headquarters, state: e.target.value } })} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <StyledTextField fullWidth label="Country" value={companyData.headquarters.country} onChange={(e) => setCompanyData({ ...companyData, headquarters: { ...companyData.headquarters, country: e.target.value } })} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <StyledTextField fullWidth label="Zip/Postal Code" value={companyData.headquarters.zipCode} onChange={(e) => setCompanyData({ ...companyData, headquarters: { ...companyData.headquarters, zipCode: e.target.value } })} />
                  </Grid>
                </Grid>
              </Collapse>
            </SectionCard>

            {/* Additional Offices */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('offices')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#43e97b', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#43e97b' }}>
                    <Public />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Additional Offices
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {companyData.offices.length} locations worldwide
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small">
                  {expandedSections.offices ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.offices}>
                <Stack spacing={2.5}>
                  {companyData.offices.length > 0 && (
                    <Box>
                      <Stack spacing={2}>
                        {companyData.offices.map((office, index) => (
                          <Paper key={index} sx={{ padding: 2.5, borderRadius: '16px', border: `1px solid ${alpha('#43e97b', 0.1)}`, background: alpha('#ffffff', 0.6), backdropFilter: 'blur(10px)', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', '&:hover': { borderColor: '#43e97b', background: '#ffffff', transform: 'translateX(4px)', boxShadow: `0 4px 20px ${alpha('#43e97b', 0.15)}` } }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Stack direction="row" spacing={2} alignItems="center">
                                <Box sx={{ width: 48, height: 48, borderRadius: '12px', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                  <LocationOn />
                                </Box>
                                <Box>
                                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                    {office.city}, {office.country}
                                  </Typography>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <People sx={{ fontSize: 16, color: 'text.secondary' }} />
                                    <Typography variant="caption" color="text.secondary">
                                      {office.employees} employees
                                    </Typography>
                                  </Stack>
                                </Box>
                              </Stack>
                              <Tooltip title="Remove office">
                                <IconButton size="small" onClick={() => handleRemoveOffice(index)} sx={{ color: 'error.main', '&:hover': { bgcolor: alpha('#f5576c', 0.1) } }}>
                                  <Delete />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Paper>
                        ))}
                      </Stack>
                    </Box>
                  )}

                  <Divider />

                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 2 }}>
                      Add New Office
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                      <StyledTextField size="small" label="City" value={newOffice.city} onChange={(e) => setNewOffice({ ...newOffice, city: e.target.value })} sx={{ flex: 1 }} />
                      <StyledTextField size="small" label="Country" value={newOffice.country} onChange={(e) => setNewOffice({ ...newOffice, country: e.target.value })} sx={{ flex: 1 }} />
                      <StyledTextField size="small" label="Employees" type="number" value={newOffice.employees} onChange={(e) => setNewOffice({ ...newOffice, employees: e.target.value })} sx={{ width: { xs: '100%', sm: 140 } }} />
                      <ActionButton variant="contained" startIcon={<Add />} onClick={handleAddOffice} disabled={!newOffice.city || !newOffice.country}>
                        Add Office
                      </ActionButton>
                    </Stack>
                  </Box>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* STEP 3: Employee Accounts */}
            <SectionCard>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('employees')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#FAA13C', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FAA13C' }}>
                    <GroupAdd />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Step 3: Employee Accounts
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {companyData.employeeAccounts.length} employees added
                    </Typography>
                  </Box>
                </Stack>
                <IconButton size="small">
                  {expandedSections.employees ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.employees}>
                <Stack spacing={2.5}>
                  <Alert severity="info" icon={<Info />} sx={{ borderRadius: '12px' }}>
                    Add multiple employee accounts to manage recruitment and HR operations
                  </Alert>

                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {companyData.employeeAccounts.map((employee) => (
                          <TableRow key={employee.id} hover>
                            <TableCell>
                              <Stack direction="row" spacing={2} alignItems="center">
                                <Avatar sx={{ width: 32, height: 32 }}>
                                  {employee.name.charAt(0)}
                                </Avatar>
                                <Box>
                                  <Typography variant="body2" fontWeight={600}>{employee.name}</Typography>
                                  <Typography variant="caption" color="text.secondary">{employee.designation}</Typography>
                                </Box>
                              </Stack>
                            </TableCell>
                            <TableCell>{employee.email}</TableCell>
                            <TableCell>{employee.department}</TableCell>
                            <TableCell>
                              <Chip 
                                label={employee.status} 
                                size="small" 
                                color={employee.status === 'Active' ? 'success' : 'warning'}
                              />
                            </TableCell>
                            <TableCell align="right">
                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                <IconButton size="small"><Edit /></IconButton>
                                <IconButton size="small" color="error" onClick={() => handleRemoveEmployee(employee.id)}>
                                  <Delete />
                                </IconButton>
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <ActionButton
                    fullWidth
                    variant="contained"
                    startIcon={<PersonAdd />}
                    onClick={() => setOpenEmployeeDialog(true)}
                  >
                    Add Employee Account
                  </ActionButton>
                </Stack>
              </Collapse>
            </SectionCard>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} lg={4}>
            {/* Profile Completeness */}
            <SectionCard sx={{ animation: `${slideInRight} 0.6s ease-out` }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                <Box sx={{ width: 48, height: 48, borderRadius: '12px', background: `linear-gradient(135deg, ${profileScore >= 80 ? '#43e97b' : profileScore >= 60 ? '#FAA13C' : '#f5576c'} 0%, ${profileScore >= 80 ? '#38f9d7' : profileScore >= 60 ? '#FAD961' : '#f093fb'} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <TrendingUp />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Profile Strength
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {profileScore >= 80 ? 'Excellent!' : profileScore >= 60 ? 'Good progress' : 'Needs improvement'}
                  </Typography>
                </Box>
              </Stack>

              <Box sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography variant="body2" fontWeight={600}>Overall Completion</Typography>
                  <Typography variant="h6" fontWeight={700} color="primary">{profileScore}%</Typography>
                </Stack>
                <ProgressBar>
                  <ProgressFill value={profileScore} sx={{ width: `${profileScore}%` }} />
                </ProgressBar>
              </Box>

              <Alert severity={profileScore >= 80 ? 'success' : profileScore >= 60 ? 'info' : 'warning'} icon={profileScore >= 80 ? <CheckCircle /> : <Info />} sx={{ borderRadius: '12px' }}>
                <AlertTitle sx={{ fontWeight: 700 }}>
                  {profileScore >= 80 ? 'Outstanding Profile!' : profileScore >= 60 ? 'Almost There' : 'Complete Your Profile'}
                </AlertTitle>
                {profileScore >= 80 ? 'Your profile is comprehensive and will attract top talent' : 'Add more details to increase visibility'}
              </Alert>

              <Box sx={{ mt: 3 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 2 }}>Profile Checklist</Typography>
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {companyData.accountInfo.fullName && companyData.accountInfo.phoneVerified ? <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} /> : <ErrorOutline sx={{ fontSize: 20, color: 'text.secondary' }} />}
                    <Typography variant="caption">Account information verified</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {companyData.legalInfo.proofType && companyData.legalInfo.registrationNumber ? <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} /> : <ErrorOutline sx={{ fontSize: 20, color: 'text.secondary' }} />}
                    <Typography variant="caption">Legal documents uploaded</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {companyData.contacts.primary.email && companyData.contacts.secondary.email ? <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} /> : <ErrorOutline sx={{ fontSize: 20, color: 'text.secondary' }} />}
                    <Typography variant="caption">Contact persons added</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {logoPreview ? <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} /> : <ErrorOutline sx={{ fontSize: 20, color: 'text.secondary' }} />}
                    <Typography variant="caption">Company logo uploaded</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {companyData.employeeAccounts.length > 0 ? <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} /> : <ErrorOutline sx={{ fontSize: 20, color: 'text.secondary' }} />}
                    <Typography variant="caption">Employee accounts created</Typography>
                  </Stack>
                </Stack>
              </Box>
            </SectionCard>

            {/* Company Values */}
            <SectionCard sx={{ animation: `${slideInRight} 0.7s ease-out` }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5, cursor: 'pointer' }} onClick={() => toggleSection('culture')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#FAA13C', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FAA13C' }}>
                    <EmojiEvents />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Company Values
                  </Typography>
                </Stack>
                <IconButton size="small">
                  {expandedSections.culture ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.culture}>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {companyData.values.map((value, index) => (
                      <Chip
                        key={index}
                        label={value}
                        onDelete={() => handleRemoveValue(value)}
                        color="primary"
                        variant="outlined"
                        sx={{
                          borderRadius: '8px',
                          fontWeight: 600,
                          '&:hover': {
                            background: alpha('#667eea', 0.1),
                          },
                        }}
                      />
                    ))}
                  </Box>
                  
                  <Stack direction="row" spacing={1}>
                    <StyledTextField
                      size="small"
                      fullWidth
                      placeholder="Add a core value"
                      value={newValue}
                      onChange={(e) => setNewValue(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleAddValue();
                        }
                      }}
                    />
                    <ActionButton 
                      variant="contained" 
                      onClick={handleAddValue}
                      disabled={!newValue}
                      sx={{ minWidth: 'auto', px: 2 }}
                    >
                      <Add />
                    </ActionButton>
                  </Stack>

                  <Typography variant="caption" color="text.secondary">
                    Define your company's core values to attract candidates who share your vision
                  </Typography>
                </Stack>
              </Collapse>
            </SectionCard>

            {/* Benefits & Perks */}
            <SectionCard sx={{ animation: `${slideInRight} 0.8s ease-out` }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, cursor: 'pointer' }} onClick={() => toggleSection('benefits')}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#f093fb', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f093fb' }}>
                    <CardGiftcard />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Benefits & Perks
                  </Typography>
                </Stack>
                <IconButton size="small">
                  {expandedSections.benefits ? <ExpandLess /> : <ExpandMore />}
                </IconButton>
              </Stack>

              <Collapse in={expandedSections.benefits}>
                <Stack spacing={2}>
                  {companyData.benefits.map((benefit, index) => (
                    <Card key={index} sx={{ borderRadius: '16px', border: `1px solid ${alpha('#667eea', 0.1)}`, background: alpha('#ffffff', 0.7), transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', '&:hover': { transform: 'translateY(-4px)', boxShadow: `0 8px 24px ${alpha('#667eea', 0.15)}`, background: '#ffffff', '& .benefit-icon': { transform: 'scale(1.1) rotate(5deg)', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' } } }}>
                      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
                        <Stack direction="row" spacing={2}>
                          <Box
                            className="benefit-icon"
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: '12px',
                              bgcolor: alpha('#667eea', 0.1),
                              color: '#667eea',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              transition: 'all 0.3s',
                            }}
                          >
                            {getBenefitIcon(benefit.icon)}
                          </Box>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                              {benefit.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                              {benefit.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>

                <Box sx={{ mt: 3 }}>
                  <ActionButton
                    fullWidth
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() => {
                      // Open dialog to add new benefit
                    }}
                  >
                    Add New Benefit
                  </ActionButton>
                </Box>
              </Collapse>
            </SectionCard>

            {/* Profile Settings */}
            <SectionCard sx={{ animation: `${slideInRight} 0.9s ease-out` }}>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
                <Box sx={{ width: 40, height: 40, borderRadius: '10px', background: alpha('#43e97b', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#43e97b' }}>
                  <Verified />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Profile Settings
                </Typography>
              </Stack>

              <Stack spacing={2.5}>
                <Box sx={{ p: 2, borderRadius: '12px', border: `1px solid ${alpha('#000', 0.08)}`, transition: 'all 0.3s', '&:hover': { borderColor: 'primary.main', bgcolor: alpha('#667eea', 0.02) } }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={companyData.profileVisibility === 'public'}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          profileVisibility: e.target.checked ? 'public' : 'private'
                        })}
                        color="primary"
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          Public Profile
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Make your company profile visible to all candidates
                        </Typography>
                      </Box>
                    }
                  />
                </Box>

                <Box sx={{ p: 2, borderRadius: '12px', border: `1px solid ${alpha('#000', 0.08)}`, transition: 'all 0.3s', '&:hover': { borderColor: 'primary.main', bgcolor: alpha('#667eea', 0.02) } }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={companyData.allowApplications}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          allowApplications: e.target.checked
                        })}
                        color="primary"
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          Accept Applications
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Allow candidates to apply to your job postings
                        </Typography>
                      </Box>
                    }
                  />
                </Box>

                <Box sx={{ p: 2, borderRadius: '12px', border: `1px solid ${alpha('#000', 0.08)}`, transition: 'all 0.3s', '&:hover': { borderColor: 'primary.main', bgcolor: alpha('#667eea', 0.02) } }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={companyData.showSalaryRanges}
                        onChange={(e) => setCompanyData({
                          ...companyData,
                          showSalaryRanges: e.target.checked
                        })}
                        color="primary"
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          Show Salary Ranges
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Display salary information in job postings
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              </Stack>
            </SectionCard>
          </Grid>
        </Grid>

        {/* Add Employee Dialog */}
        <Dialog open={openEmployeeDialog} onClose={() => setOpenEmployeeDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Add Employee Account</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <StyledTextField fullWidth label="Full Name" value={newEmployee.name} onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })} required />
              <StyledTextField fullWidth label="Official Email" type="email" value={newEmployee.email} onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })} required />
              <StyledTextField fullWidth label="Phone Number" value={newEmployee.phone} onChange={(e) => setNewEmployee({ ...newEmployee, phone: e.target.value })} />
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select value={newEmployee.department} label="Department" onChange={(e) => setNewEmployee({ ...newEmployee, department: e.target.value })}>
                  {departments.map((dept) => <MenuItem key={dept} value={dept}>{dept}</MenuItem>)}
                </Select>
              </FormControl>
              <StyledTextField fullWidth label="Designation" value={newEmployee.designation} onChange={(e) => setNewEmployee({ ...newEmployee, designation: e.target.value })} />
              <StyledTextField fullWidth label="Password" type="password" value={newEmployee.password} onChange={(e) => setNewEmployee({ ...newEmployee, password: e.target.value })} required />
              <StyledTextField fullWidth label="Confirm Password" type="password" value={newEmployee.confirmPassword} onChange={(e) => setNewEmployee({ ...newEmployee, confirmPassword: e.target.value })} required />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenEmployeeDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleAddEmployee} disabled={!newEmployee.name || !newEmployee.email || newEmployee.password !== newEmployee.confirmPassword}>
              Add Employee
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add Document Dialog */}
        <Dialog open={openDocumentDialog} onClose={() => setOpenDocumentDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Add Proof / Award</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <FormControl fullWidth>
                <InputLabel>Document Type</InputLabel>
                <Select value={newDocument.type} label="Document Type" onChange={(e) => setNewDocument({ ...newDocument, type: e.target.value })}>
                  <MenuItem value="Award">Award</MenuItem>
                  <MenuItem value="Certificate">Certificate</MenuItem>
                  <MenuItem value="Recognition">Recognition</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
              <StyledTextField fullWidth label="Title" value={newDocument.title} onChange={(e) => setNewDocument({ ...newDocument, title: e.target.value })} required />
              <Box>
                <input type="file" accept=".pdf,.jpg,.png" hidden id="document-upload" onChange={(e) => setNewDocument({ ...newDocument, file: e.target.files[0] })} />
                <ActionButton variant="outlined" component="label" htmlFor="document-upload" startIcon={<Upload />} fullWidth>
                  {newDocument.file ? newDocument.file.name : 'Upload Document'}
                </ActionButton>
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDocumentDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleAddDocument} disabled={!newDocument.title || !newDocument.file}>
              Add Document
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </PageContainer>
  );
};

export default CompanyProfileEnhanced;