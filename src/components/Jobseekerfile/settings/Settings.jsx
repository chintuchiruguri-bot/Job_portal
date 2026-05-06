import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Card,
  LinearProgress,
  Checkbox,
  MenuItem,
  Divider,
  Tooltip,
  Badge,
  Select,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Collapse,
  Alert,
  Snackbar,
  Slider,
  Switch,
  FormControlLabel,
  Autocomplete,
  Grid,
  CircularProgress,
  FormHelperText,
  alpha,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

// ═══════════════════════════════════════════════════════════════════════════════
// KEYFRAME ANIMATIONS
// ═══════════════════════════════════════════════════════════════════════════════

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeInDown = keyframes`
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 5px rgba(99, 102, 241, 0.5), 0 0 10px rgba(99, 102, 241, 0.3); }
  50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 30px rgba(99, 102, 241, 0.5); }
`;

// ═══════════════════════════════════════════════════════════════════════════════
// DESIGN SYSTEM - COLORS & GRADIENTS
// ═══════════════════════════════════════════════════════════════════════════════

const colors = {
  primary: '#6366f1',
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',
  secondary: '#8b5cf6',
  secondaryLight: '#a78bfa',
  success: '#10b981',
  successLight: '#34d399',
  warning: '#f59e0b',
  warningLight: '#fbbf24',
  error: '#ef4444',
  errorLight: '#f87171',
  info: '#06b6d4',
  infoLight: '#22d3ee',
  pink: '#ec4899',
  pinkLight: '#f472b6',
  orange: '#f97316',
  orangeLight: '#fb923c',
  teal: '#14b8a6',
  tealLight: '#2dd4bf',
  purple: '#a855f7',
  indigo: '#6366f1',
  cyan: '#06b6d4',
  dark: '#0f172a',
  darker: '#020617',
  light: '#f8fafc',
};

const gradients = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  secondary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
  info: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
  pink: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
  orange: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
  teal: 'linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)',
  hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  dark: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
  mesh: 'radial-gradient(at 40% 20%, hsla(260,80%,60%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,80%,60%,0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,80%,60%,0.3) 0px, transparent 50%)',
};

// ═══════════════════════════════════════════════════════════════════════════════
// STYLED COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

const PageContainer = styled(Box)(() => ({
  minHeight: '100vh',
  background: `linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)`,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: gradients.mesh,
    opacity: 0.5,
    pointerEvents: 'none',
  },
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
  padding: theme.spacing(3),
  maxWidth: 1400,
  margin: '0 auto',
}));

const GlassCard = styled(Card)(({ cardcolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${alpha(cardcolor, 0.15)} 0%, ${alpha(cardcolor, 0.05)} 100%)`,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(cardcolor, 0.2)}`,
  borderRadius: 24,
  boxShadow: `0 8px 32px ${alpha(cardcolor, 0.15)}`,
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  overflow: 'hidden',
}));

const SectionCard = styled(Box)(({ sectioncolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${alpha('#1e293b', 0.8)} 0%, ${alpha('#0f172a', 0.8)} 100%)`,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(sectioncolor, 0.2)}`,
  borderRadius: 20,
  padding: 24,
  marginBottom: 24,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: `linear-gradient(90deg, ${sectioncolor}, ${alpha(sectioncolor, 0.5)})`,
  },
}));

const StyledTextField = styled(TextField)(() => ({
  '& .MuiOutlinedInput-root': {
    background: alpha('#1e293b', 0.5),
    backdropFilter: 'blur(10px)',
    borderRadius: 12,
    color: '#fff',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: alpha(colors.primary, 0.3),
      transition: 'all 0.3s ease',
    },
    '&:hover fieldset': {
      borderColor: alpha(colors.primary, 0.5),
    },
    '&.Mui-focused fieldset': {
      borderColor: colors.primary,
      boxShadow: `0 0 0 3px ${alpha(colors.primary, 0.2)}`,
    },
    '&.Mui-error fieldset': {
      borderColor: colors.error,
    },
  },
  '& .MuiInputLabel-root': {
    color: alpha('#fff', 0.7),
    '&.Mui-focused': {
      color: colors.primary,
    },
    '&.Mui-error': {
      color: colors.error,
    },
  },
  '& .MuiInputAdornment-root': {
    color: alpha('#fff', 0.5),
  },
  '& .MuiFormHelperText-root': {
    color: alpha('#fff', 0.6),
    '&.Mui-error': {
      color: colors.error,
    },
  },
}));

const StyledSelect = styled(Select)(() => ({
  background: alpha('#1e293b', 0.5),
  backdropFilter: 'blur(10px)',
  borderRadius: 12,
  color: '#fff',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: alpha(colors.primary, 0.3),
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: alpha(colors.primary, 0.5),
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: colors.primary,
  },
  '& .MuiSvgIcon-root': {
    color: alpha('#fff', 0.7),
  },
}));

const StyledAutocomplete = styled(Autocomplete)(() => ({
  '& .MuiOutlinedInput-root': {
    background: alpha('#1e293b', 0.5),
    backdropFilter: 'blur(10px)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: alpha(colors.primary, 0.3),
    },
    '&:hover fieldset': {
      borderColor: alpha(colors.primary, 0.5),
    },
    '&.Mui-focused fieldset': {
      borderColor: colors.primary,
    },
  },
  '& .MuiInputLabel-root': {
    color: alpha('#fff', 0.7),
  },
  '& .MuiAutocomplete-tag': {
    background: alpha(colors.primary, 0.2),
    color: '#fff',
    border: `1px solid ${alpha(colors.primary, 0.3)}`,
  },
}));

const ActionButton = styled(Button)(({ buttoncolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${buttoncolor} 0%, ${alpha(buttoncolor, 0.8)} 100%)`,
  color: '#fff',
  fontWeight: 600,
  borderRadius: 12,
  padding: '12px 24px',
  textTransform: 'none',
  boxShadow: `0 4px 16px ${alpha(buttoncolor, 0.3)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha(buttoncolor, 0.4)}`,
  },
  '&:disabled': {
    background: alpha('#64748b', 0.3),
    color: alpha('#fff', 0.5),
  },
}));

const OutlinedActionButton = styled(Button)(({ buttoncolor = colors.primary }) => ({
  background: 'transparent',
  color: '#fff',
  fontWeight: 600,
  borderRadius: 12,
  padding: '12px 24px',
  textTransform: 'none',
  border: `2px solid ${alpha(buttoncolor, 0.5)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: alpha(buttoncolor, 0.1),
    border: `2px solid ${buttoncolor}`,
    transform: 'translateY(-2px)',
  },
}));

const UploadBox = styled(Box)(({ isDragging = false }) => ({
  border: `2px dashed ${alpha(isDragging ? colors.success : colors.primary, 0.5)}`,
  borderRadius: 16,
  padding: 32,
  textAlign: 'center',
  cursor: 'pointer',
  background: isDragging ? alpha(colors.success, 0.1) : alpha('#1e293b', 0.3),
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: colors.primary,
    background: alpha(colors.primary, 0.1),
  },
}));

const ProgressStep = styled(Box)(({ active = false, completed = false }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 48,
  height: 48,
  borderRadius: '50%',
  background: completed ? gradients.success : active ? gradients.primary : alpha('#1e293b', 0.5),
  border: `2px solid ${completed ? colors.success : active ? colors.primary : alpha('#fff', 0.2)}`,
  color: '#fff',
  fontWeight: 700,
  fontSize: '1.1rem',
  transition: 'all 0.4s ease',
  position: 'relative',
  zIndex: 1,
  boxShadow: active || completed ? `0 4px 16px ${alpha(active ? colors.primary : colors.success, 0.4)}` : 'none',
}));

const ProgressConnector = styled(Box)(({ completed = false }) => ({
  flex: 1,
  height: 4,
  background: completed ? `linear-gradient(90deg, ${colors.success}, ${colors.successLight})` : alpha('#fff', 0.1),
  margin: '0 8px',
  borderRadius: 2,
  transition: 'all 0.4s ease',
}));

const OTPInput = styled(TextField)(() => ({
  width: 56,
  '& .MuiOutlinedInput-root': {
    background: alpha('#1e293b', 0.5),
    borderRadius: 12,
    '& input': {
      textAlign: 'center',
      fontSize: '1.5rem',
      fontWeight: 700,
      color: '#fff',
      padding: '16px 8px',
    },
    '& fieldset': {
      borderColor: alpha(colors.primary, 0.3),
    },
    '&:hover fieldset': {
      borderColor: alpha(colors.primary, 0.5),
    },
    '&.Mui-focused fieldset': {
      borderColor: colors.primary,
    },
  },
}));

const SkillTag = styled(Chip)(({ skillcolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${alpha(skillcolor, 0.2)} 0%, ${alpha(skillcolor, 0.1)} 100%)`,
  border: `1px solid ${alpha(skillcolor, 0.3)}`,
  color: '#fff',
  fontWeight: 600,
  borderRadius: 20,
  padding: '4px 8px',
  '& .MuiChip-deleteIcon': {
    color: alpha('#fff', 0.7),
    '&:hover': {
      color: colors.error,
    },
  },
}));

const EducationCard = styled(Box)(() => ({
  background: alpha('#1e293b', 0.5),
  border: `1px solid ${alpha(colors.primary, 0.2)}`,
  borderRadius: 16,
  padding: 20,
  marginBottom: 16,
  position: 'relative',
  transition: 'all 0.3s ease',
  '&:hover': {
    border: `1px solid ${alpha(colors.primary, 0.4)}`,
    boxShadow: `0 4px 16px ${alpha(colors.primary, 0.2)}`,
  },
}));

const ExperienceCard = styled(Box)(() => ({
  background: alpha('#1e293b', 0.5),
  border: `1px solid ${alpha(colors.secondary, 0.2)}`,
  borderRadius: 16,
  padding: 24,
  marginBottom: 16,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    background: gradients.secondary,
    borderRadius: '4px 0 0 4px',
  },
}));

const AIInterviewCard = styled(Box)(() => ({
  background: `linear-gradient(135deg, ${alpha(colors.purple, 0.2)} 0%, ${alpha(colors.pink, 0.1)} 100%)`,
  border: `2px solid ${alpha(colors.purple, 0.3)}`,
  borderRadius: 24,
  padding: 32,
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    background: `radial-gradient(circle, ${alpha(colors.purple, 0.3)} 0%, transparent 70%)`,
    animation: `${pulse} 3s ease-in-out infinite`,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    background: `radial-gradient(circle, ${alpha(colors.pink, 0.3)} 0%, transparent 70%)`,
    animation: `${pulse} 4s ease-in-out infinite 1s`,
  },
}));

const LanguageRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  background: alpha('#1e293b', 0.3),
  borderRadius: 12,
  marginBottom: 12,
  border: `1px solid ${alpha('#fff', 0.1)}`,
  flexWrap: 'wrap',
}));

// ═══════════════════════════════════════════════════════════════════════════════
// CONSTANTS & OPTIONS
// ═══════════════════════════════════════════════════════════════════════════════

const STEPS = [
  { id: 'personal', label: 'Personal Details', icon: '👤', description: 'Basic information' },
  { id: 'education', label: 'Education', icon: '🎓', description: 'Academic qualifications' },
  { id: 'career', label: 'Career Details', icon: '💼', description: 'Work experience' },
  { id: 'accomplishments', label: 'Accomplishments', icon: '🏆', description: 'Achievements & profiles' },
  { id: 'interview', label: 'AI Interview', icon: '🤖', description: 'Final verification' },
];

const GENDERS = ['Male', 'Female', 'Non-Binary', 'Prefer not to say'];
const CATEGORIES = ['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'];
const MARITAL_STATUS = ['Single', 'Married', 'Divorced', 'Widowed', 'Prefer not to say'];

const EDUCATION_TYPES = [
  { value: 'phd', label: 'PhD / Doctorate', icon: '🎓' },
  { value: 'pg', label: 'Post Graduate / Masters', icon: '📚' },
  { value: 'ug', label: 'Under Graduate / Bachelors', icon: '🎯' },
  { value: 'diploma', label: '12th / Diploma / ITI', icon: '📖' },
  { value: 'secondary', label: '10th / Secondary', icon: '📝' },
];

const PROFICIENCY_LEVELS = ['Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced', 'Native'];
const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Trainee'];

const LANGUAGES_LIST = [
  'English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali', 'Marathi',
  'Gujarati', 'Punjabi', 'Urdu', 'Odia', 'Assamese', 'Sanskrit', 'French', 'German',
  'Spanish', 'Japanese', 'Chinese', 'Korean', 'Arabic', 'Russian', 'Portuguese', 'Italian'
];

const COUNTRIES_WORK_PERMIT = [
  'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France', 'Singapore', 'UAE',
  'Japan', 'Netherlands', 'Switzerland', 'Ireland', 'New Zealand', 'Sweden', 'Norway'
];

const SKILLS_LIST = [
  'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'TypeScript', 'Angular', 'Vue.js',
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'MySQL',
  'GraphQL', 'REST API', 'Git', 'CI/CD', 'Agile', 'Scrum', 'Machine Learning', 'AI',
  'Data Analysis', 'SQL', 'NoSQL', 'Redis', 'Elasticsearch', 'Microservices', 'DevOps',
  'HTML', 'CSS', 'SASS', 'Tailwind', 'Material UI', 'Redux', 'Next.js', 'Express.js'
];

const NOTICE_PERIODS = [
  { value: 'immediate', label: 'Immediate' },
  { value: '15', label: '15 Days' },
  { value: '30', label: '30 Days (1 Month)' },
  { value: '45', label: '45 Days' },
  { value: '60', label: '60 Days (2 Months)' },
  { value: '90', label: '90 Days (3 Months)' },
];

// ═══════════════════════════════════════════════════════════════════════════════
// INITIAL STATE
// ═══════════════════════════════════════════════════════════════════════════════

const initialProfileState = {
  personal: {
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    emailVerified: false,
    phone: '',
    phoneVerified: false,
    dateOfBirth: '',
    gender: '',
    category: '',
    maritalStatus: '',
    profileImage: null,
    currentAddress: { street: '', city: '', state: '', country: 'India', pincode: '' },
    permanentAddress: { street: '', city: '', state: '', country: 'India', pincode: '' },
    sameAsCurrentAddress: false,
    disability: { hasDisability: false, percentage: 0, document: null },
    workPermits: [],
    languages: [],
  },
  education: [],
  career: {
    isFresher: null,
    fresher: {
      careerProfile: '',
      academicProjects: [],
      internships: [],
    },
    experienced: {
      totalExperience: { years: 0, months: 0 },
      relevantExperience: { years: 0, months: 0 },
      workHistory: [],
      currentSalary: '',
      expectedSalary: '',
      noticePeriod: '',
      lastWorkingDay: '',
      certifications: [],
      skills: { primary: [], secondary: [] },
      keySkills: [],
    },
  },
  accomplishments: {
    onlineProfiles: {
      linkedin: '', github: '', portfolio: '', stackoverflow: '',
      behance: '', dribbble: '', medium: '', twitter: '',
    },
    workSamples: [],
    publications: [],
    presentations: [],
    patents: [],
    profileHeadline: '',
    profileSummary: '',
  },
  aiInterview: {
    completed: false,
    attempts: 0,
    maxAttempts: 5,
    bestScore: 0,
    lastAttemptDate: null,
  },
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

const JobSeekerProfile = () => {
  // Core State
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState(initialProfileState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [completionPercentage, setCompletionPercentage] = useState(0);

  // OTP States
  const [emailOTP, setEmailOTP] = useState(['', '', '', '', '', '']);
  const [phoneOTP, setPhoneOTP] = useState(['', '', '', '', '', '']);
  const [showEmailOTP, setShowEmailOTP] = useState(false);
  const [showPhoneOTP, setShowPhoneOTP] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [otpSent, setOtpSent] = useState({ email: false, phone: false });

  // Dialog States
  const [aiInterviewDialog, setAiInterviewDialog] = useState(false);
  const [upgradeDialog, setUpgradeDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);

  // Drag & Drop
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const otpInputRefs = useRef([]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // EFFECTS
  // ═══════════════════════════════════════════════════════════════════════════════

  // Calculate completion percentage
  useEffect(() => {
    let completed = 0;
    let total = 0;

    // Personal details (40% weight)
    const personalFields = ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender'];
    personalFields.forEach(field => {
      total += 1;
      if (profile.personal[field]) completed += 1;
    });

    // Email & Phone verification
    total += 2;
    if (profile.personal.emailVerified) completed += 1;
    if (profile.personal.phoneVerified) completed += 1;

    // Education (20% weight)
    total += 1;
    if (profile.education.length > 0) completed += 1;

    // Career (25% weight)
    total += 1;
    if (profile.career.isFresher !== null) completed += 1;

    // Accomplishments (10% weight)
    total += 1;
    if (profile.accomplishments.profileHeadline) completed += 1;

    // AI Interview (5% weight)
    total += 1;
    if (profile.aiInterview.completed) completed += 1;

    setCompletionPercentage(Math.round((completed / total) * 100));
  }, [profile]);

  // OTP Timer
  useEffect(() => {
    let interval;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - UTILITY
  // ═══════════════════════════════════════════════════════════════════════════════

  const showSnackbarMessage = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - PERSONAL DETAILS
  // ═══════════════════════════════════════════════════════════════════════════════

  const handlePersonalChange = useCallback((field, value) => {
    setProfile(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  }, [errors]);

  const handleAddressChange = useCallback((type, field, value) => {
    setProfile(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        [type]: { ...prev.personal[type], [field]: value },
      },
    }));
  }, []);

  const handleSameAddressToggle = useCallback((checked) => {
    setProfile(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        sameAsCurrentAddress: checked,
        permanentAddress: checked ? { ...prev.personal.currentAddress } : prev.personal.permanentAddress,
      },
    }));
  }, []);

  const handleDisabilityChange = useCallback((field, value) => {
    setProfile(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        disability: { ...prev.personal.disability, [field]: value },
      },
    }));
  }, []);

  const handleLanguageAdd = useCallback(() => {
    setProfile(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        languages: [
          ...prev.personal.languages,
          { name: '', proficiency: 'Intermediate', read: false, write: false, speak: false },
        ],
      },
    }));
  }, []);

  const handleLanguageChange = useCallback((index, field, value) => {
    setProfile(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        languages: prev.personal.languages.map((lang, i) =>
          i === index ? { ...lang, [field]: value } : lang
        ),
      },
    }));
  }, []);

  const handleLanguageRemove = useCallback((index) => {
    setProfile(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        languages: prev.personal.languages.filter((_, i) => i !== index),
      },
    }));
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - OTP VERIFICATION
  // ═══════════════════════════════════════════════════════════════════════════════

  const handleSendOTP = useCallback((type) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (type === 'email') {
        setShowEmailOTP(true);
        setOtpSent(prev => ({ ...prev, email: true }));
      } else {
        setShowPhoneOTP(true);
        setOtpSent(prev => ({ ...prev, phone: true }));
      }
      setOtpTimer(60);
      showSnackbarMessage(`OTP sent to your ${type}!`, 'success');
    }, 1500);
  }, [showSnackbarMessage]);

  const handleVerifyOTP = useCallback((type) => {
    const otp = type === 'email' ? emailOTP.join('') : phoneOTP.join('');
    if (otp.length !== 6) {
      showSnackbarMessage('Please enter complete OTP', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      handlePersonalChange(type === 'email' ? 'emailVerified' : 'phoneVerified', true);
      if (type === 'email') {
        setShowEmailOTP(false);
        setEmailOTP(['', '', '', '', '', '']);
      } else {
        setShowPhoneOTP(false);
        setPhoneOTP(['', '', '', '', '', '']);
      }
      showSnackbarMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} verified successfully!`, 'success');
    }, 1000);
  }, [emailOTP, phoneOTP, handlePersonalChange, showSnackbarMessage]);

  const handleOTPChange = useCallback((type, index, value) => {
    if (!/^\d*$/.test(value)) return;

    const setOTP = type === 'email' ? setEmailOTP : setPhoneOTP;
    setOTP(prev => {
      const newOTP = [...prev];
      newOTP[index] = value.slice(-1);
      return newOTP;
    });

    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  }, []);

  const handleOTPKeyDown = useCallback((type, index, e) => {
    if (e.key === 'Backspace' && !e.target.value && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  }, []);

  const handleProfileImageUpload = useCallback((event) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showSnackbarMessage('Image size must be less than 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        handlePersonalChange('profileImage', reader.result);
        showSnackbarMessage('Profile image uploaded successfully!', 'success');
      };
      reader.readAsDataURL(file);
    }
  }, [handlePersonalChange, showSnackbarMessage]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      if (file.type === 'application/pdf' || file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
        showSnackbarMessage('Resume uploaded! Scanning for details...', 'info');
        setTimeout(() => {
          showSnackbarMessage('Resume scanned successfully! Details auto-filled.', 'success');
        }, 2000);
      } else {
        showSnackbarMessage('Please upload PDF or DOCX file', 'error');
      }
    }
  }, [showSnackbarMessage]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - EDUCATION
  // ═══════════════════════════════════════════════════════════════════════════════

  const handleAddEducation = useCallback(() => {
    setProfile(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now(),
          type: '',
          institution: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
          isPursuing: false,
          expectedEndDate: '',
          scoreType: 'percentage',
          score: '',
          careerGap: false,
          gapReason: '',
        },
      ],
    }));
  }, []);

  const handleEducationChange = useCallback((index, field, value) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      ),
    }));
  }, []);

  const handleRemoveEducation = useCallback((index) => {
    setProfile(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - CAREER
  // ═══════════════════════════════════════════════════════════════════════════════

  const handleCareerTypeChange = useCallback((isFresher) => {
    setProfile(prev => ({
      ...prev,
      career: { ...prev.career, isFresher },
    }));
  }, []);

  const handleFresherChange = useCallback((field, value) => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        fresher: { ...prev.career.fresher, [field]: value },
      },
    }));
  }, []);

  const handleExperiencedChange = useCallback((field, value) => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: { ...prev.career.experienced, [field]: value },
      },
    }));
  }, []);

  const handleAddWorkHistory = useCallback(() => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: {
          ...prev.career.experienced,
          workHistory: [
            ...prev.career.experienced.workHistory,
            {
              id: Date.now(),
              jobTitle: '',
              company: '',
              employmentType: 'Full-time',
              startDate: '',
              endDate: '',
              isCurrent: false,
              location: '',
              responsibilities: '',
              skillsUsed: [],
              teamSize: '',
            },
          ],
        },
      },
    }));
  }, []);

  const handleWorkHistoryChange = useCallback((index, field, value) => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: {
          ...prev.career.experienced,
          workHistory: prev.career.experienced.workHistory.map((work, i) =>
            i === index ? { ...work, [field]: value } : work
          ),
        },
      },
    }));
  }, []);

  const handleRemoveWorkHistory = useCallback((index) => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: {
          ...prev.career.experienced,
          workHistory: prev.career.experienced.workHistory.filter((_, i) => i !== index),
        },
      },
    }));
  }, []);

  const handleAddCertification = useCallback(() => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: {
          ...prev.career.experienced,
          certifications: [
            ...prev.career.experienced.certifications,
            {
              id: Date.now(),
              name: '',
              issuer: '',
              credentialId: '',
              issueDate: '',
              expiryDate: '',
              document: null,
            },
          ],
        },
      },
    }));
  }, []);

  const handleCertificationChange = useCallback((index, field, value) => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: {
          ...prev.career.experienced,
          certifications: prev.career.experienced.certifications.map((cert, i) =>
            i === index ? { ...cert, [field]: value } : cert
          ),
        },
      },
    }));
  }, []);

  const handleRemoveCertification = useCallback((index) => {
    setProfile(prev => ({
      ...prev,
      career: {
        ...prev.career,
        experienced: {
          ...prev.career.experienced,
          certifications: prev.career.experienced.certifications.filter((_, i) => i !== index),
        },
      },
    }));
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - ACCOMPLISHMENTS
  // ═══════════════════════════════════════════════════════════════════════════════

  const handleAccomplishmentsChange = useCallback((field, value) => {
    setProfile(prev => ({
      ...prev,
      accomplishments: { ...prev.accomplishments, [field]: value },
    }));
  }, []);

  const handleOnlineProfileChange = useCallback((platform, value) => {
    setProfile(prev => ({
      ...prev,
      accomplishments: {
        ...prev.accomplishments,
        onlineProfiles: { ...prev.accomplishments.onlineProfiles, [platform]: value },
      },
    }));
  }, []);

  // ═══════════════════════════════════════════════════════════════════════════════
  // HANDLERS - NAVIGATION & VALIDATION
  // ═══════════════════════════════════════════════════════════════════════════════

  const validateStep = useCallback((step) => {
    const newErrors = {};

    if (step === 0) {
      if (!profile.personal.firstName) newErrors.firstName = 'First name is required';
      if (!profile.personal.lastName) newErrors.lastName = 'Last name is required';
      if (!profile.personal.email) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.personal.email))
        newErrors.email = 'Invalid email format';
      if (!profile.personal.emailVerified) newErrors.emailVerified = 'Please verify your email';
      if (!profile.personal.phone) newErrors.phone = 'Phone number is required';
      else if (!/^\+?[\d\s-]{10,}$/.test(profile.personal.phone))
        newErrors.phone = 'Invalid phone number';
      if (!profile.personal.phoneVerified) newErrors.phoneVerified = 'Please verify your phone';
      if (!profile.personal.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      if (!profile.personal.gender) newErrors.gender = 'Please select gender';
    }

    if (step === 1) {
      if (profile.education.length === 0) {
        newErrors.education = 'Please add at least one education';
      }
    }

    if (step === 2) {
      if (profile.career.isFresher === null) {
        newErrors.careerType = 'Please select your career type';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [profile]);

  const handleNext = useCallback(() => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      showSnackbarMessage('Please fill all required fields', 'error');
    }
  }, [currentStep, validateStep, showSnackbarMessage]);

  const handlePrevious = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStepClick = useCallback((index) => {
    if (index <= currentStep) {
      setCurrentStep(index);
    }
  }, [currentStep]);

  const handleSubmitRegistration = useCallback(() => {
    if (profile.aiInterview.completed) {
      showSnackbarMessage('Registration submitted successfully! 🎉', 'success');
    } else {
      showSnackbarMessage('Please complete the AI Interview first', 'warning');
    }
  }, [profile.aiInterview.completed, showSnackbarMessage]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - PROGRESS HEADER
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderProgressHeader = () => (
    <Box sx={{ mb: 4, animation: `${fadeInDown} 0.6s ease-out` }}>
      {/* Title and Completion */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{
            color: '#fff',
            fontWeight: 800,
            background: gradients.hero,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundSize: '200% 200%',
            animation: `${gradientShift} 5s ease infinite`,
            mb: 0.5,
          }}>
            Complete Your Profile
          </Typography>
          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
            Fill in your details to get discovered by top recruiters
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
              Profile Completion
            </Typography>
            <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
              {completionPercentage}%
            </Typography>
          </Box>
          <Box sx={{ position: 'relative', width: 60, height: 60 }}>
            <CircularProgress
              variant="determinate"
              value={100}
              size={60}
              thickness={4}
              sx={{ color: alpha('#fff', 0.1), position: 'absolute' }}
            />
            <CircularProgress
              variant="determinate"
              value={completionPercentage}
              size={60}
              thickness={4}
              sx={{
                color: completionPercentage >= 80 ? colors.success : completionPercentage >= 50 ? colors.warning : colors.primary,
                position: 'absolute',
              }}
            />
            <Box sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '1.2rem',
            }}>
              {completionPercentage >= 80 ? '🎉' : completionPercentage >= 50 ? '👍' : '📝'}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Step Progress */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: alpha('#1e293b', 0.5),
        backdropFilter: 'blur(10px)',
        borderRadius: 16,
        padding: 3,
        border: `1px solid ${alpha(colors.primary, 0.2)}`,
      }}>
        {STEPS.map((step, index) => (
          <React.Fragment key={step.id}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: index <= currentStep ? 'pointer' : 'default',
                opacity: index <= currentStep ? 1 : 0.5,
                transition: 'all 0.3s ease',
                '&:hover': index <= currentStep ? { transform: 'scale(1.05)' } : {},
              }}
              onClick={() => handleStepClick(index)}
            >
              <ProgressStep active={index === currentStep} completed={index < currentStep}>
                {index < currentStep ? '✓' : step.icon}
              </ProgressStep>
              <Typography
                variant="caption"
                sx={{
                  color: index === currentStep ? '#fff' : alpha('#fff', 0.6),
                  fontWeight: index === currentStep ? 700 : 500,
                  mt: 1,
                  textAlign: 'center',
                  display: { xs: 'none', md: 'block' },
                }}
              >
                {step.label}
              </Typography>
            </Box>
            {index < STEPS.length - 1 && (
              <ProgressConnector completed={index < currentStep} />
            )}
          </React.Fragment>
        ))}
      </Box>
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - PERSONAL DETAILS SECTION
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderPersonalDetails = () => (
    <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
      {/* Resume Upload Banner */}
      <SectionCard sectioncolor={colors.success} sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{
            width: 64,
            height: 64,
            borderRadius: 3,
            background: gradients.success,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
          }}>
            📄
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 0.5 }}>
              Quick Fill with Resume
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
              Upload your resume and we'll auto-fill most of the details for you
            </Typography>
          </Box>
          <UploadBox
            isDragging={isDragging}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            sx={{ py: 2, px: 4, minWidth: 200 }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  showSnackbarMessage('Resume uploaded! Scanning...', 'info');
                }
              }}
            />
            <Typography sx={{ color: '#fff', fontWeight: 600 }}>
              📤 Upload Resume
            </Typography>
          </UploadBox>
        </Box>
      </SectionCard>

      {/* Profile Image & Basic Info */}
      <SectionCard sectioncolor={colors.primary}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          👤 Basic Information
        </Typography>

        <Grid container spacing={3}>
          {/* Profile Image */}
          <Grid item xs={12} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                  <IconButton
                    component="label"
                    sx={{
                      bgcolor: colors.primary,
                      color: '#fff',
                      width: 36,
                      height: 36,
                      '&:hover': { bgcolor: colors.primaryDark },
                    }}
                  >
                    📷
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleProfileImageUpload}
                    />
                  </IconButton>
                }
              >
                <Avatar
                  src={profile.personal.profileImage}
                  sx={{
                    width: 140,
                    height: 140,
                    border: `4px solid ${alpha(colors.primary, 0.3)}`,
                    background: gradients.primary,
                    fontSize: '3rem',
                  }}
                >
                  {profile.personal.firstName?.charAt(0) || '👤'}
                </Avatar>
              </Badge>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.6), mt: 1, display: 'block' }}>
                Max 5MB • JPG, PNG
              </Typography>
            </Box>
          </Grid>

          {/* Name Fields */}
          <Grid item xs={12} md={9}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <StyledTextField
                  fullWidth
                  label="First Name *"
                  value={profile.personal.firstName}
                  onChange={(e) => handlePersonalChange('firstName', e.target.value)}
                  error={!!errors.firstName}
                  helperText={errors.firstName || 'As per government ID'}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">👤</InputAdornment>,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <StyledTextField
                  fullWidth
                  label="Middle Name"
                  value={profile.personal.middleName}
                  onChange={(e) => handlePersonalChange('middleName', e.target.value)}
                  helperText="Optional"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <StyledTextField
                  fullWidth
                  label="Last Name *"
                  value={profile.personal.lastName}
                  onChange={(e) => handlePersonalChange('lastName', e.target.value)}
                  error={!!errors.lastName}
                  helperText={errors.lastName || 'As per government ID'}
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </SectionCard>

      {/* Contact Information */}
      <SectionCard sectioncolor={colors.info}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          📧 Contact Information
        </Typography>

        <Grid container spacing={3}>
          {/* Email */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
              <StyledTextField
                fullWidth
                label="Email Address *"
                type="email"
                value={profile.personal.email}
                onChange={(e) => handlePersonalChange('email', e.target.value)}
                error={!!errors.email || !!errors.emailVerified}
                helperText={errors.email || errors.emailVerified}
                disabled={profile.personal.emailVerified}
                InputProps={{
                  startAdornment: <InputAdornment position="start">📧</InputAdornment>,
                  endAdornment: profile.personal.emailVerified && (
                    <InputAdornment position="end">
                      <Chip
                        label="✓ Verified"
                        size="small"
                        sx={{
                          background: alpha(colors.success, 0.2),
                          color: colors.success,
                          fontWeight: 600,
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
              {!profile.personal.emailVerified && profile.personal.email && (
                <ActionButton
                  buttoncolor={colors.info}
                  onClick={() => handleSendOTP('email')}
                  disabled={loading || (otpSent.email && otpTimer > 0)}
                  sx={{ minWidth: 120, height: 56 }}
                >
                  {otpSent.email && otpTimer > 0 ? `${otpTimer}s` : 'Send OTP'}
                </ActionButton>
              )}
            </Box>

            {/* Email OTP Input */}
            <Collapse in={showEmailOTP}>
              <Box sx={{ mt: 2, p: 2, borderRadius: 2, background: alpha(colors.info, 0.1), border: `1px solid ${alpha(colors.info, 0.3)}` }}>
                <Typography variant="body2" sx={{ color: '#fff', mb: 2, textAlign: 'center' }}>
                  Enter the 6-digit OTP sent to your email
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 2 }}>
                  {emailOTP.map((digit, index) => (
                    <OTPInput
                      key={index}
                      value={digit}
                      onChange={(e) => handleOTPChange('email', index, e.target.value)}
                      onKeyDown={(e) => handleOTPKeyDown('email', index, e)}
                      inputRef={(el) => (otpInputRefs.current[index] = el)}
                      inputProps={{ maxLength: 1 }}
                    />
                  ))}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Button onClick={() => setShowEmailOTP(false)} sx={{ color: alpha('#fff', 0.7) }}>
                    Cancel
                  </Button>
                  <ActionButton buttoncolor={colors.success} onClick={() => handleVerifyOTP('email')} disabled={loading}>
                    Verify OTP
                  </ActionButton>
                </Box>
              </Box>
            </Collapse>
          </Grid>

          {/* Phone */}
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
              <StyledTextField
                fullWidth
                label="Phone Number *"
                value={profile.personal.phone}
                onChange={(e) => handlePersonalChange('phone', e.target.value)}
                error={!!errors.phone || !!errors.phoneVerified}
                helperText={errors.phone || errors.phoneVerified}
                disabled={profile.personal.phoneVerified}
                InputProps={{
                  startAdornment: <InputAdornment position="start">📱</InputAdornment>,
                  endAdornment: profile.personal.phoneVerified && (
                    <InputAdornment position="end">
                      <Chip
                        label="✓ Verified"
                        size="small"
                        sx={{
                          background: alpha(colors.success, 0.2),
                          color: colors.success,
                          fontWeight: 600,
                        }}
                      />
                    </InputAdornment>
                  ),
                }}
              />
              {!profile.personal.phoneVerified && profile.personal.phone && (
                <ActionButton
                  buttoncolor={colors.info}
                  onClick={() => handleSendOTP('phone')}
                  disabled={loading || (otpSent.phone && otpTimer > 0)}
                  sx={{ minWidth: 120, height: 56 }}
                >
                  {otpSent.phone && otpTimer > 0 ? `${otpTimer}s` : 'Send OTP'}
                </ActionButton>
              )}
            </Box>

            {/* Phone OTP Input */}
            <Collapse in={showPhoneOTP}>
              <Box sx={{ mt: 2, p: 2, borderRadius: 2, background: alpha(colors.info, 0.1), border: `1px solid ${alpha(colors.info, 0.3)}` }}>
                <Typography variant="body2" sx={{ color: '#fff', mb: 2, textAlign: 'center' }}>
                  Enter the 6-digit OTP sent to your phone
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 2 }}>
                  {phoneOTP.map((digit, index) => (
                    <OTPInput
                      key={index}
                      value={digit}
                      onChange={(e) => handleOTPChange('phone', index, e.target.value)}
                      onKeyDown={(e) => handleOTPKeyDown('phone', index, e)}
                      inputProps={{ maxLength: 1 }}
                    />
                  ))}
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <Button onClick={() => setShowPhoneOTP(false)} sx={{ color: alpha('#fff', 0.7) }}>
                    Cancel
                  </Button>
                  <ActionButton buttoncolor={colors.success} onClick={() => handleVerifyOTP('phone')} disabled={loading}>
                    Verify OTP
                  </ActionButton>
                </Box>
              </Box>
            </Collapse>
          </Grid>
        </Grid>
      </SectionCard>

      {/* Personal Details */}
      <SectionCard sectioncolor={colors.secondary}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          📋 Personal Details
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <StyledTextField
              fullWidth
              label="Date of Birth *"
              type="date"
              value={profile.personal.dateOfBirth}
              onChange={(e) => handlePersonalChange('dateOfBirth', e.target.value)}
              error={!!errors.dateOfBirth}
              helperText={errors.dateOfBirth}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: <InputAdornment position="start">🎂</InputAdornment>,
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth error={!!errors.gender}>
              <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Gender *</InputLabel>
              <StyledSelect
                value={profile.personal.gender}
                onChange={(e) => handlePersonalChange('gender', e.target.value)}
                label="Gender *"
              >
                {GENDERS.map((gender) => (
                  <MenuItem key={gender} value={gender}>{gender}</MenuItem>
                ))}
              </StyledSelect>
              {errors.gender && (
                <FormHelperText sx={{ color: colors.error }}>{errors.gender}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Category</InputLabel>
              <StyledSelect
                value={profile.personal.category}
                onChange={(e) => handlePersonalChange('category', e.target.value)}
                label="Category"
              >
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Marital Status</InputLabel>
              <StyledSelect
                value={profile.personal.maritalStatus}
                onChange={(e) => handlePersonalChange('maritalStatus', e.target.value)}
                label="Marital Status"
              >
                {MARITAL_STATUS.map((status) => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>
        </Grid>
      </SectionCard>

      {/* Address Information */}
      <SectionCard sectioncolor={colors.teal}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          📍 Address Information
        </Typography>

        {/* Current Address */}
        <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
          Current Address
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12}>
            <StyledTextField
              fullWidth
              label="Street Address"
              value={profile.personal.currentAddress.street}
              onChange={(e) => handleAddressChange('currentAddress', 'street', e.target.value)}
              placeholder="House/Flat No., Street, Area"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledTextField
              fullWidth
              label="City"
              value={profile.personal.currentAddress.city}
              onChange={(e) => handleAddressChange('currentAddress', 'city', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledTextField
              fullWidth
              label="State"
              value={profile.personal.currentAddress.state}
              onChange={(e) => handleAddressChange('currentAddress', 'state', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledTextField
              fullWidth
              label="Country"
              value={profile.personal.currentAddress.country}
              onChange={(e) => handleAddressChange('currentAddress', 'country', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StyledTextField
              fullWidth
              label="Pincode"
              value={profile.personal.currentAddress.pincode}
              onChange={(e) => handleAddressChange('currentAddress', 'pincode', e.target.value)}
            />
          </Grid>
        </Grid>

        {/* Same as Current Address */}
        <FormControlLabel
          control={
            <Checkbox
              checked={profile.personal.sameAsCurrentAddress}
              onChange={(e) => handleSameAddressToggle(e.target.checked)}
              sx={{ color: alpha('#fff', 0.7), '&.Mui-checked': { color: colors.teal } }}
            />
          }
          label={<Typography sx={{ color: '#fff' }}>Permanent address same as current address</Typography>}
          sx={{ mb: 2 }}
        />

        {/* Permanent Address */}
        <Collapse in={!profile.personal.sameAsCurrentAddress}>
          <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
            Permanent Address
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <StyledTextField
                fullWidth
                label="Street Address"
                value={profile.personal.permanentAddress.street}
                onChange={(e) => handleAddressChange('permanentAddress', 'street', e.target.value)}
                placeholder="House/Flat No., Street, Area"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StyledTextField
                fullWidth
                label="City"
                value={profile.personal.permanentAddress.city}
                onChange={(e) => handleAddressChange('permanentAddress', 'city', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StyledTextField
                fullWidth
                label="State"
                value={profile.personal.permanentAddress.state}
                onChange={(e) => handleAddressChange('permanentAddress', 'state', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StyledTextField
                fullWidth
                label="Country"
                value={profile.personal.permanentAddress.country}
                onChange={(e) => handleAddressChange('permanentAddress', 'country', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StyledTextField
                fullWidth
                label="Pincode"
                value={profile.personal.permanentAddress.pincode}
                onChange={(e) => handleAddressChange('permanentAddress', 'pincode', e.target.value)}
              />
            </Grid>
          </Grid>
        </Collapse>
      </SectionCard>

      {/* Disability Information */}
      <SectionCard sectioncolor={colors.orange}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          ♿ Disability Information
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={profile.personal.disability.hasDisability}
              onChange={(e) => handleDisabilityChange('hasDisability', e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: colors.orange },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: colors.orange },
              }}
            />
          }
          label={<Typography sx={{ color: '#fff' }}>I have a disability</Typography>}
        />

        <Collapse in={profile.personal.disability.hasDisability}>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>
                Disability Percentage
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Slider
                  value={profile.personal.disability.percentage}
                  onChange={(e, value) => handleDisabilityChange('percentage', value)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={100}
                  sx={{
                    color: colors.orange,
                    '& .MuiSlider-thumb': { background: gradients.orange },
                  }}
                />
                <Typography sx={{ color: '#fff', fontWeight: 700, minWidth: 50 }}>
                  {profile.personal.disability.percentage}%
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>
                Upload Doctor's Certificate
              </Typography>
              <UploadBox sx={{ py: 2 }}>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{ display: 'none' }}
                  id="disability-doc"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      handleDisabilityChange('document', e.target.files[0]);
                      showSnackbarMessage('Document uploaded successfully', 'success');
                    }
                  }}
                />
                <label htmlFor="disability-doc" style={{ cursor: 'pointer' }}>
                  <Typography sx={{ color: alpha('#fff', 0.7) }}>
                    📄 {profile.personal.disability.document?.name || 'Click to upload document'}
                  </Typography>
                </label>
              </UploadBox>
            </Grid>
          </Grid>
        </Collapse>
      </SectionCard>

      {/* Work Permits */}
      <SectionCard sectioncolor={colors.purple}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>
          🌍 Work Permits
        </Typography>

        <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 2 }}>
          Select countries where you have work authorization
        </Typography>

        <StyledAutocomplete
          multiple
          options={COUNTRIES_WORK_PERMIT}
          value={profile.personal.workPermits}
          onChange={(e, value) => handlePersonalChange('workPermits', value)}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Select countries..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  background: alpha('#1e293b', 0.5),
                  color: '#fff',
                },
              }}
            />
          )}
          renderTags={(value, getTagProps) =>
            value.map((option, index) => (
              <SkillTag key={option} label={option} skillcolor={colors.purple} {...getTagProps({ index })} />
            ))
          }
        />
      </SectionCard>

      {/* Languages */}
      <SectionCard sectioncolor={colors.pink}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            🗣️ Languages
          </Typography>
          <ActionButton buttoncolor={colors.pink} onClick={handleLanguageAdd} startIcon={<span>➕</span>} size="small">
            Add Language
          </ActionButton>
        </Box>

        {profile.personal.languages.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography sx={{ color: alpha('#fff', 0.5), fontSize: '3rem', mb: 1 }}>🗣️</Typography>
            <Typography sx={{ color: alpha('#fff', 0.6) }}>
              No languages added yet. Click "Add Language" to get started.
            </Typography>
          </Box>
        ) : (
          profile.personal.languages.map((lang, index) => (
            <LanguageRow key={index}>
              <FormControl sx={{ minWidth: 150 }}>
                <StyledSelect
                  value={lang.name}
                  onChange={(e) => handleLanguageChange(index, 'name', e.target.value)}
                  displayEmpty
                  size="small"
                >
                  <MenuItem value="" disabled>Select Language</MenuItem>
                  {LANGUAGES_LIST.map((l) => (
                    <MenuItem key={l} value={l}>{l}</MenuItem>
                  ))}
                </StyledSelect>
              </FormControl>

              <FormControl sx={{ minWidth: 140 }}>
                <StyledSelect
                  value={lang.proficiency}
                  onChange={(e) => handleLanguageChange(index, 'proficiency', e.target.value)}
                  size="small"
                >
                  {PROFICIENCY_LEVELS.map((level) => (
                    <MenuItem key={level} value={level}>{level}</MenuItem>
                  ))}
                </StyledSelect>
              </FormControl>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={lang.read}
                      onChange={(e) => handleLanguageChange(index, 'read', e.target.checked)}
                      size="small"
                      sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.pink } }}
                    />
                  }
                  label={<Typography variant="caption" sx={{ color: '#fff' }}>Read</Typography>}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={lang.write}
                      onChange={(e) => handleLanguageChange(index, 'write', e.target.checked)}
                      size="small"
                      sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.pink } }}
                    />
                  }
                  label={<Typography variant="caption" sx={{ color: '#fff' }}>Write</Typography>}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={lang.speak}
                      onChange={(e) => handleLanguageChange(index, 'speak', e.target.checked)}
                      size="small"
                      sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.pink } }}
                    />
                  }
                  label={<Typography variant="caption" sx={{ color: '#fff' }}>Speak</Typography>}
                />
              </Box>

              <IconButton onClick={() => handleLanguageRemove(index)} sx={{ color: colors.error, ml: 'auto' }}>
                🗑️
              </IconButton>
            </LanguageRow>
          ))
        )}
      </SectionCard>
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - EDUCATION SECTION
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderEducationDetails = () => (
    <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
      <SectionCard sectioncolor={colors.primary}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
            🎓 Education Details
          </Typography>
          <ActionButton buttoncolor={colors.primary} onClick={handleAddEducation} startIcon={<span>➕</span>}>
            Add Education
          </ActionButton>
        </Box>

        {errors.education && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {errors.education}
          </Alert>
        )}

        {profile.education.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <Typography sx={{ color: alpha('#fff', 0.5), fontSize: '4rem', mb: 2 }}>🎓</Typography>
            <Typography variant="h6" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>
              No education added yet
            </Typography>
            <Typography sx={{ color: alpha('#fff', 0.5), mb: 3 }}>
              Add your academic qualifications to strengthen your profile
            </Typography>
            <ActionButton buttoncolor={colors.primary} onClick={handleAddEducation}>
              Add Your First Education
            </ActionButton>
          </Box>
        ) : (
          profile.education.map((edu, index) => (
            <EducationCard key={edu.id} sx={{ animation: `${fadeInUp} 0.4s ease-out ${index * 0.1}s both` }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{
                    width: 48, height: 48, borderRadius: 2,
                    background: gradients.primary,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem',
                  }}>
                    {EDUCATION_TYPES.find(t => t.value === edu.type)?.icon || '📚'}
                  </Box>
                  <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>
                    Education #{index + 1}
                  </Typography>
                </Box>
                <IconButton onClick={() => handleRemoveEducation(index)} sx={{ color: colors.error }}>
                  🗑️
                </IconButton>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={4}>
                  <FormControl fullWidth>
                    <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Qualification Type *</InputLabel>
                    <StyledSelect
                      value={edu.type}
                      onChange={(e) => handleEducationChange(index, 'type', e.target.value)}
                      label="Qualification Type *"
                    >
                      {EDUCATION_TYPES.map((type) => (
                        <MenuItem key={type.value} value={type.value}>
                          {type.icon} {type.label}
                        </MenuItem>
                      ))}
                    </StyledSelect>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <StyledTextField
                    fullWidth
                    label="Degree/Course Name"
                    value={edu.degree}
                    onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                    placeholder="e.g., B.Tech, MBA"
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <StyledTextField
                    fullWidth
                    label="Field of Study"
                    value={edu.field}
                    onChange={(e) => handleEducationChange(index, 'field', e.target.value)}
                    placeholder="e.g., Computer Science"
                  />
                </Grid>
                <Grid item xs={12}>
                  <StyledTextField
                    fullWidth
                    label="Institution Name *"
                    value={edu.institution}
                    onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                    placeholder="University / College / School name"
                    InputProps={{ startAdornment: <InputAdornment position="start">🏫</InputAdornment> }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StyledTextField
                    fullWidth label="Start Date" type="month" value={edu.startDate}
                    onChange={(e) => handleEducationChange(index, 'startDate', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormControlLabel
                    control={
                      <Checkbox checked={edu.isPursuing}
                        onChange={(e) => handleEducationChange(index, 'isPursuing', e.target.checked)}
                        sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.primary } }}
                      />
                    }
                    label={<Typography sx={{ color: '#fff' }}>Currently Pursuing</Typography>}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StyledTextField
                    fullWidth label={edu.isPursuing ? "Expected End Date" : "End Date"} type="month"
                    value={edu.isPursuing ? edu.expectedEndDate : edu.endDate}
                    onChange={(e) => handleEducationChange(index, edu.isPursuing ? 'expectedEndDate' : 'endDate', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <FormControl sx={{ minWidth: 90 }}>
                      <StyledSelect value={edu.scoreType} onChange={(e) => handleEducationChange(index, 'scoreType', e.target.value)} size="small">
                        <MenuItem value="percentage">%</MenuItem>
                        <MenuItem value="cgpa">CGPA</MenuItem>
                      </StyledSelect>
                    </FormControl>
                    <StyledTextField fullWidth label="Score" value={edu.score}
                      onChange={(e) => handleEducationChange(index, 'score', e.target.value)}
                      placeholder={edu.scoreType === 'cgpa' ? 'Out of 10' : '%'}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Divider sx={{ borderColor: alpha('#fff', 0.1), my: 1 }} />
                  <FormControlLabel
                    control={
                      <Checkbox checked={edu.careerGap}
                        onChange={(e) => handleEducationChange(index, 'careerGap', e.target.checked)}
                        sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.warning } }}
                      />
                    }
                    label={<Typography sx={{ color: alpha('#fff', 0.7) }}>Career gap before/after this education</Typography>}
                  />
                  <Collapse in={edu.careerGap}>
                    <StyledTextField fullWidth label="Reason for Gap" value={edu.gapReason}
                      onChange={(e) => handleEducationChange(index, 'gapReason', e.target.value)}
                      placeholder="Brief explanation" sx={{ mt: 1 }}
                    />
                  </Collapse>
                </Grid>
              </Grid>
            </EducationCard>
          ))
        )}
      </SectionCard>
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - CAREER DETAILS
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderCareerDetails = () => (
    <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
      <SectionCard sectioncolor={colors.secondary}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>💼 Career Type</Typography>
        {errors.careerType && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{errors.careerType}</Alert>}
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box onClick={() => handleCareerTypeChange(true)} sx={{
              p: 3, borderRadius: 3, cursor: 'pointer', transition: 'all 0.3s ease',
              border: `2px solid ${profile.career.isFresher === true ? colors.success : alpha('#fff', 0.2)}`,
              background: profile.career.isFresher === true ? alpha(colors.success, 0.15) : alpha('#1e293b', 0.3),
              '&:hover': { borderColor: colors.success, transform: 'translateY(-4px)' },
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ width: 56, height: 56, borderRadius: 3, background: gradients.success, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>🎓</Box>
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>Fresher</Typography>
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Recent graduate or &lt;1 year exp</Typography>
                </Box>
                {profile.career.isFresher === true && <Chip label="✓ Selected" sx={{ ml: 'auto', background: colors.success, color: '#fff' }} />}
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box onClick={() => handleCareerTypeChange(false)} sx={{
              p: 3, borderRadius: 3, cursor: 'pointer', transition: 'all 0.3s ease',
              border: `2px solid ${profile.career.isFresher === false ? colors.primary : alpha('#fff', 0.2)}`,
              background: profile.career.isFresher === false ? alpha(colors.primary, 0.15) : alpha('#1e293b', 0.3),
              '&:hover': { borderColor: colors.primary, transform: 'translateY(-4px)' },
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ width: 56, height: 56, borderRadius: 3, background: gradients.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>💼</Box>
                <Box>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>Experienced</Typography>
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>1+ years professional exp</Typography>
                </Box>
                {profile.career.isFresher === false && <Chip label="✓ Selected" sx={{ ml: 'auto', background: colors.primary, color: '#fff' }} />}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </SectionCard>

      {profile.career.isFresher === true && (
        <SectionCard sectioncolor={colors.success}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>📝 Career Profile</Typography>
          <StyledTextField fullWidth multiline rows={4} label="Career Profile / Objective"
            value={profile.career.fresher.careerProfile}
            onChange={(e) => handleFresherChange('careerProfile', e.target.value)}
            placeholder="Describe your career goals..."
            helperText={`${profile.career.fresher.careerProfile.length}/500`}
          />
        </SectionCard>
      )}

      {profile.career.isFresher === false && (
        <>
          <SectionCard sectioncolor={colors.primary}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>📊 Experience Summary</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>Total Experience</Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <StyledTextField label="Years" type="number" sx={{ width: 100 }}
                    value={profile.career.experienced.totalExperience.years}
                    onChange={(e) => handleExperiencedChange('totalExperience', { ...profile.career.experienced.totalExperience, years: parseInt(e.target.value) || 0 })}
                  />
                  <StyledTextField label="Months" type="number" sx={{ width: 100 }}
                    value={profile.career.experienced.totalExperience.months}
                    onChange={(e) => handleExperiencedChange('totalExperience', { ...profile.career.experienced.totalExperience, months: parseInt(e.target.value) || 0 })}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>Relevant Experience</Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <StyledTextField label="Years" type="number" sx={{ width: 100 }}
                    value={profile.career.experienced.relevantExperience.years}
                    onChange={(e) => handleExperiencedChange('relevantExperience', { ...profile.career.experienced.relevantExperience, years: parseInt(e.target.value) || 0 })}
                  />
                  <StyledTextField label="Months" type="number" sx={{ width: 100 }}
                    value={profile.career.experienced.relevantExperience.months}
                    onChange={(e) => handleExperiencedChange('relevantExperience', { ...profile.career.experienced.relevantExperience, months: parseInt(e.target.value) || 0 })}
                  />
                </Box>
              </Grid>
            </Grid>
          </SectionCard>

          <SectionCard sectioncolor={colors.secondary}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>🏢 Work History</Typography>
              <ActionButton buttoncolor={colors.secondary} onClick={handleAddWorkHistory} startIcon={<span>➕</span>}>Add Experience</ActionButton>
            </Box>
            {profile.career.experienced.workHistory.map((work, index) => (
              <ExperienceCard key={work.id}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>Experience #{index + 1}</Typography>
                  <IconButton onClick={() => handleRemoveWorkHistory(index)} sx={{ color: colors.error }}>🗑️</IconButton>
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <StyledTextField fullWidth label="Job Title *" value={work.jobTitle}
                      onChange={(e) => handleWorkHistoryChange(index, 'jobTitle', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <StyledTextField fullWidth label="Company *" value={work.company}
                      onChange={(e) => handleWorkHistoryChange(index, 'company', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Type</InputLabel>
                      <StyledSelect value={work.employmentType} label="Type"
                        onChange={(e) => handleWorkHistoryChange(index, 'employmentType', e.target.value)}>
                        {EMPLOYMENT_TYPES.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                      </StyledSelect>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <StyledTextField fullWidth label="Start Date" type="month" value={work.startDate}
                      onChange={(e) => handleWorkHistoryChange(index, 'startDate', e.target.value)}
                      InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControlLabel
                      control={<Checkbox checked={work.isCurrent}
                        onChange={(e) => handleWorkHistoryChange(index, 'isCurrent', e.target.checked)}
                        sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.secondary } }} />}
                      label={<Typography sx={{ color: '#fff', fontSize: '0.875rem' }}>Current</Typography>}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <StyledTextField fullWidth multiline rows={2} label="Responsibilities"
                      value={work.responsibilities}
                      onChange={(e) => handleWorkHistoryChange(index, 'responsibilities', e.target.value)} />
                  </Grid>
                </Grid>
              </ExperienceCard>
            ))}
          </SectionCard>

          <SectionCard sectioncolor={colors.success}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>💰 Compensation</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <StyledTextField fullWidth label="Current Salary" value={profile.career.experienced.currentSalary}
                  onChange={(e) => handleExperiencedChange('currentSalary', e.target.value)}
                  InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StyledTextField fullWidth label="Expected Salary" value={profile.career.experienced.expectedSalary}
                  onChange={(e) => handleExperiencedChange('expectedSalary', e.target.value)}
                  InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth>
                  <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Notice Period</InputLabel>
                  <StyledSelect value={profile.career.experienced.noticePeriod} label="Notice Period"
                    onChange={(e) => handleExperiencedChange('noticePeriod', e.target.value)}>
                    {NOTICE_PERIODS.map((n) => <MenuItem key={n.value} value={n.value}>{n.label}</MenuItem>)}
                  </StyledSelect>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StyledTextField fullWidth label="Last Working Day" type="date"
                  value={profile.career.experienced.lastWorkingDay}
                  onChange={(e) => handleExperiencedChange('lastWorkingDay', e.target.value)}
                  InputLabelProps={{ shrink: true }} />
              </Grid>
            </Grid>
          </SectionCard>

          <SectionCard sectioncolor={colors.info}>
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>🛠️ Skills</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>Primary (Max 5)</Typography>
                <StyledAutocomplete multiple freeSolo options={SKILLS_LIST}
                  value={profile.career.experienced.skills.primary}
                  onChange={(e, v) => { if (v.length <= 5) handleExperiencedChange('skills', { ...profile.career.experienced.skills, primary: v }); }}
                  renderInput={(params) => <TextField {...params} placeholder="Add skills..." sx={{ '& .MuiOutlinedInput-root': { background: alpha('#1e293b', 0.5), color: '#fff' } }} />}
                  renderTags={(value, getTagProps) => value.map((o, i) => <SkillTag key={o} label={o} skillcolor={colors.success} {...getTagProps({ index: i })} />)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>Secondary</Typography>
                <StyledAutocomplete multiple freeSolo options={SKILLS_LIST}
                  value={profile.career.experienced.skills.secondary}
                  onChange={(e, v) => handleExperiencedChange('skills', { ...profile.career.experienced.skills, secondary: v })}
                  renderInput={(params) => <TextField {...params} placeholder="Add skills..." sx={{ '& .MuiOutlinedInput-root': { background: alpha('#1e293b', 0.5), color: '#fff' } }} />}
                  renderTags={(value, getTagProps) => value.map((o, i) => <SkillTag key={o} label={o} skillcolor={colors.info} {...getTagProps({ index: i })} />)}
                />
              </Grid>
            </Grid>
          </SectionCard>

          <SectionCard sectioncolor={colors.orange}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>🏅 Certifications</Typography>
              <ActionButton buttoncolor={colors.orange} onClick={handleAddCertification} startIcon={<span>➕</span>}>Add</ActionButton>
            </Box>
            {profile.career.experienced.certifications.map((cert, index) => (
              <EducationCard key={cert.id}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <StyledTextField fullWidth label="Certification Name" value={cert.name}
                      onChange={(e) => handleCertificationChange(index, 'name', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <StyledTextField fullWidth label="Issuer" value={cert.issuer}
                      onChange={(e) => handleCertificationChange(index, 'issuer', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <StyledTextField fullWidth label="Credential ID" value={cert.credentialId}
                      onChange={(e) => handleCertificationChange(index, 'credentialId', e.target.value)} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <StyledTextField fullWidth label="Issue Date" type="month" value={cert.issueDate}
                      onChange={(e) => handleCertificationChange(index, 'issueDate', e.target.value)}
                      InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <StyledTextField fullWidth label="Expiry Date" type="month" value={cert.expiryDate}
                      onChange={(e) => handleCertificationChange(index, 'expiryDate', e.target.value)}
                      InputLabelProps={{ shrink: true }} />
                  </Grid>
                </Grid>
              </EducationCard>
            ))}
          </SectionCard>
        </>
      )}
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - ACCOMPLISHMENTS
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderAccomplishments = () => (
    <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
      <SectionCard sectioncolor={colors.info}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>🔗 Online Profiles</Typography>
        <Grid container spacing={2}>
          {[
            { key: 'linkedin', label: 'LinkedIn', icon: '💼' },
            { key: 'github', label: 'GitHub', icon: '🐱' },
            { key: 'portfolio', label: 'Portfolio', icon: '🌐' },
            { key: 'stackoverflow', label: 'Stack Overflow', icon: '📚' },
            { key: 'behance', label: 'Behance', icon: '🎨' },
            { key: 'dribbble', label: 'Dribbble', icon: '🏀' },
            { key: 'medium', label: 'Medium', icon: '📝' },
            { key: 'twitter', label: 'Twitter', icon: '🐦' },
          ].map((p) => (
            <Grid item xs={12} sm={6} md={3} key={p.key}>
              <StyledTextField fullWidth label={p.label} value={profile.accomplishments.onlineProfiles[p.key]}
                onChange={(e) => handleOnlineProfileChange(p.key, e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start">{p.icon}</InputAdornment> }} />
            </Grid>
          ))}
        </Grid>
      </SectionCard>

      <SectionCard sectioncolor={colors.primary}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>✍️ Profile Headline & Summary</Typography>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <StyledTextField fullWidth label="Profile Headline *" value={profile.accomplishments.profileHeadline}
              onChange={(e) => { if (e.target.value.length <= 100) handleAccomplishmentsChange('profileHeadline', e.target.value); }}
              placeholder="e.g., Senior React Developer | 5+ Years Experience"
              InputProps={{ endAdornment: <InputAdornment position="end"><Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>{profile.accomplishments.profileHeadline.length}/100</Typography></InputAdornment> }}
            />
          </Grid>
          <Grid item xs={12}>
            <StyledTextField fullWidth multiline rows={6} label="Profile Summary"
              value={profile.accomplishments.profileSummary}
              onChange={(e) => { if (e.target.value.length <= 2000) handleAccomplishmentsChange('profileSummary', e.target.value); }}
              placeholder="Write about your career goals, achievements, hackathons, hobbies..."
            />
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.5), display: 'block', textAlign: 'right', mt: 1 }}>
              {profile.accomplishments.profileSummary.length}/2000
            </Typography>
          </Grid>
        </Grid>
      </SectionCard>

      <SectionCard sectioncolor={colors.purple}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>📂 Work Samples</Typography>
          <ActionButton buttoncolor={colors.purple} startIcon={<span>➕</span>}>Add</ActionButton>
        </Box>
        <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Add links to projects, case studies</Typography>
      </SectionCard>

      <SectionCard sectioncolor={colors.teal}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>📄 Publications</Typography>
          <ActionButton buttoncolor={colors.teal} startIcon={<span>➕</span>}>Add</ActionButton>
        </Box>
        <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Add research papers, articles</Typography>
      </SectionCard>

      <SectionCard sectioncolor={colors.orange}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>💡 Patents (Optional)</Typography>
          <ActionButton buttoncolor={colors.orange} startIcon={<span>➕</span>}>Add</ActionButton>
        </Box>
        <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Add patents you hold</Typography>
      </SectionCard>
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - AI INTERVIEW
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderAIInterview = () => (
    <Box sx={{ animation: `${fadeInUp} 0.6s ease-out` }}>
      <AIInterviewCard>
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ width: 100, height: 100, borderRadius: '50%', background: gradients.hero, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '3rem', animation: `${float} 3s ease-in-out infinite` }}>🤖</Box>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800, mb: 2 }}>Final AI Interview</Typography>
          <Typography variant="body1" sx={{ color: alpha('#fff', 0.8), mb: 4, maxWidth: 600, mx: 'auto' }}>
            Complete a short 10-15 minute AI interview to verify your profile
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mb: 4, flexWrap: 'wrap' }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" sx={{ color: colors.primary, fontWeight: 800 }}>{profile.aiInterview.attempts}</Typography>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>Attempts Used</Typography>
            </Box>
            <Divider orientation="vertical" flexItem sx={{ borderColor: alpha('#fff', 0.2) }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" sx={{ color: colors.success, fontWeight: 800 }}>{profile.aiInterview.maxAttempts - profile.aiInterview.attempts}</Typography>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>Attempts Left</Typography>
            </Box>
            <Divider orientation="vertical" flexItem sx={{ borderColor: alpha('#fff', 0.2) }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h3" sx={{ color: colors.warning, fontWeight: 800 }}>{profile.aiInterview.bestScore || '--'}</Typography>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>Best Score</Typography>
            </Box>
          </Box>

          <Box sx={{ maxWidth: 400, mx: 'auto', mb: 4 }}>
            <LinearProgress variant="determinate" value={(profile.aiInterview.attempts / profile.aiInterview.maxAttempts) * 100}
              sx={{ height: 10, borderRadius: 5, bgcolor: alpha('#fff', 0.1), '& .MuiLinearProgress-bar': { background: gradients.primary, borderRadius: 5 } }} />
          </Box>

          {profile.aiInterview.attempts < profile.aiInterview.maxAttempts ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <ActionButton buttoncolor={colors.success} onClick={() => setAiInterviewDialog(true)} startIcon={<span>🎬</span>} sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}>
                Start AI Interview
              </ActionButton>
              <OutlinedActionButton buttoncolor={colors.info} startIcon={<span>📖</span>}>View Instructions</OutlinedActionButton>
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center' }}>
              <Alert severity="warning" sx={{ maxWidth: 500, mx: 'auto', mb: 3, borderRadius: 2, background: alpha(colors.warning, 0.15), border: `1px solid ${alpha(colors.warning, 0.3)}`, color: '#fff' }}>
                You've used all 5 free attempts. Upgrade for unlimited!
              </Alert>
              <ActionButton buttoncolor={colors.warning} onClick={() => setUpgradeDialog(true)} startIcon={<span>⭐</span>} sx={{ px: 4, py: 1.5 }}>
                Upgrade to Premium
              </ActionButton>
            </Box>
          )}

          <Box sx={{ mt: 6 }}>
            <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>What to expect:</Typography>
            <Grid container spacing={2} sx={{ maxWidth: 800, mx: 'auto' }}>
              {[{ icon: '⏱️', text: '10-15 min' }, { icon: '🎯', text: 'Profile-based questions' }, { icon: '📊', text: 'Instant score' }, { icon: '🏆', text: 'Best score saved' }, { icon: '🔄', text: '5 free attempts' }, { icon: '👁️', text: 'Recruiter visibility' }].map((f, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5, borderRadius: 2, background: alpha('#1e293b', 0.5) }}>
                    <Typography sx={{ fontSize: '1.5rem' }}>{f.icon}</Typography>
                    <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>{f.text}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </AIInterviewCard>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: alpha('#fff', 0.6), mb: 3 }}>
          {profile.aiInterview.completed ? '✅ Interview completed! Ready to submit.' : 'Complete the interview to finish registration.'}
        </Typography>
        <ActionButton buttoncolor={profile.aiInterview.completed ? colors.success : colors.primary}
          disabled={!profile.aiInterview.completed && profile.aiInterview.attempts === 0}
          startIcon={<span>{profile.aiInterview.completed ? '✅' : '🚀'}</span>}
          sx={{ px: 6, py: 2, fontSize: '1.1rem' }}
          onClick={handleSubmitRegistration}>
          {profile.aiInterview.completed ? 'Submit Registration' : 'Complete Interview to Submit'}
        </ActionButton>
      </Box>
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - NAVIGATION
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderNavigation = () => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4, pt: 3, borderTop: `1px solid ${alpha('#fff', 0.1)}` }}>
      <OutlinedActionButton buttoncolor={colors.primary} onClick={handlePrevious} disabled={currentStep === 0} startIcon={<span>←</span>}>
        Previous
      </OutlinedActionButton>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <OutlinedActionButton buttoncolor={colors.info} onClick={() => setPreviewDialog(true)}>👁️ Preview</OutlinedActionButton>
        {currentStep < STEPS.length - 1 ? (
          <ActionButton buttoncolor={colors.primary} onClick={handleNext} endIcon={<span>→</span>}>Save & Continue</ActionButton>
        ) : (
          <ActionButton buttoncolor={colors.success} onClick={() => showSnackbarMessage('Profile saved!', 'success')} startIcon={<span>💾</span>}>Save Profile</ActionButton>
        )}
      </Box>
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // MAIN RENDER
  // ═══════════════════════════════════════════════════════════════════════════════

  return (
    <PageContainer>
      <ContentWrapper>
        {renderProgressHeader()}
        <GlassCard cardcolor={colors.primary} sx={{ p: 0 }}>
          <Box sx={{ p: 3 }}>
            {currentStep === 0 && renderPersonalDetails()}
            {currentStep === 1 && renderEducationDetails()}
            {currentStep === 2 && renderCareerDetails()}
            {currentStep === 3 && renderAccomplishments()}
            {currentStep === 4 && renderAIInterview()}
            {renderNavigation()}
          </Box>
        </GlassCard>

        <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ background: alpha('#1e293b', 0.95), backdropFilter: 'blur(10px)', border: `1px solid ${alpha(snackbar.severity === 'success' ? colors.success : colors.error, 0.3)}`, color: '#fff' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* AI Interview Dialog */}
        <Dialog open={aiInterviewDialog} onClose={() => setAiInterviewDialog(false)} maxWidth="sm" fullWidth
          PaperProps={{ sx: { background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`, border: `1px solid ${alpha(colors.purple, 0.3)}`, borderRadius: 4 } }}>
          <DialogTitle sx={{ color: '#fff', textAlign: 'center' }}>
            <Box sx={{ fontSize: '3rem', mb: 1 }}>🎬</Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>Start AI Interview</Typography>
          </DialogTitle>
          <DialogContent>
            <Typography sx={{ color: alpha('#fff', 0.8), textAlign: 'center', mb: 2 }}>Make sure you have:</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
              {['Quiet environment', 'Good internet', 'Camera/mic access', 'Resume handy'].map((item, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#fff' }}>✅ {item}</Box>
              ))}
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, justifyContent: 'center', gap: 2 }}>
            <OutlinedActionButton buttoncolor={colors.primary} onClick={() => setAiInterviewDialog(false)}>Cancel</OutlinedActionButton>
            <ActionButton buttoncolor={colors.success} onClick={() => {
              setAiInterviewDialog(false);
              setProfile(p => ({ ...p, aiInterview: { ...p.aiInterview, attempts: p.aiInterview.attempts + 1, completed: true, bestScore: Math.max(p.aiInterview.bestScore, 78) } }));
              showSnackbarMessage('Interview completed! Score: 78/100', 'success');
            }}>🎬 Begin</ActionButton>
          </DialogActions>
        </Dialog>

        {/* Upgrade Dialog */}
        <Dialog open={upgradeDialog} onClose={() => setUpgradeDialog(false)} maxWidth="sm" fullWidth
          PaperProps={{ sx: { background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`, border: `1px solid ${alpha(colors.warning, 0.3)}`, borderRadius: 4 } }}>
          <DialogTitle sx={{ color: '#fff', textAlign: 'center' }}>
            <Box sx={{ fontSize: '3rem', mb: 1 }}>⭐</Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>Upgrade to Premium</Typography>
          </DialogTitle>
          <DialogContent>
            <Box sx={{ p: 3, borderRadius: 3, background: alpha(colors.warning, 0.1), border: `2px solid ${alpha(colors.warning, 0.3)}`, textAlign: 'center' }}>
              <Typography variant="h3" sx={{ color: colors.warning, fontWeight: 800 }}>₹499<Typography component="span" variant="body1" sx={{ color: alpha('#fff', 0.6) }}>/month</Typography></Typography>
              <Box sx={{ mt: 2 }}>
                {['Unlimited Interviews', 'Priority Visibility', 'Resume Builder', 'Cover Letter Generator'].map((f, i) => (
                  <Typography key={i} sx={{ color: '#fff' }}>✅ {f}</Typography>
                ))}
              </Box>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, justifyContent: 'center', gap: 2 }}>
            <OutlinedActionButton buttoncolor={colors.primary} onClick={() => setUpgradeDialog(false)}>Maybe Later</OutlinedActionButton>
            <ActionButton buttoncolor={colors.warning}>⭐ Upgrade Now</ActionButton>
          </DialogActions>
        </Dialog>

        {/* Preview Dialog */}
        <Dialog open={previewDialog} onClose={() => setPreviewDialog(false)} maxWidth="md" fullWidth
          PaperProps={{ sx: { background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`, border: `1px solid ${alpha(colors.primary, 0.3)}`, borderRadius: 4, maxHeight: '90vh' } }}>
          <DialogTitle sx={{ color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>👁️ Profile Preview</Typography>
            <IconButton onClick={() => setPreviewDialog(false)} sx={{ color: '#fff' }}>✕</IconButton>
          </DialogTitle>
          <DialogContent>
            <Box sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
                <Avatar src={profile.personal.profileImage} sx={{ width: 100, height: 100, border: `3px solid ${colors.primary}` }}>
                  {profile.personal.firstName?.charAt(0) || '?'}
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                    {profile.personal.firstName} {profile.personal.lastName || 'Your Name'}
                  </Typography>
                  <Typography sx={{ color: alpha('#fff', 0.7), mb: 1 }}>{profile.accomplishments.profileHeadline || 'No headline'}</Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {profile.personal.emailVerified && <Chip label="✓ Email" size="small" sx={{ bgcolor: alpha(colors.success, 0.2), color: colors.success }} />}
                    {profile.personal.phoneVerified && <Chip label="✓ Phone" size="small" sx={{ bgcolor: alpha(colors.success, 0.2), color: colors.success }} />}
                  </Box>
                </Box>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, bgcolor: alpha(colors.primary, 0.1) }}>
                    <Typography variant="h4" sx={{ color: colors.primary, fontWeight: 700 }}>{profile.education.length}</Typography>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>Education</Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, bgcolor: alpha(colors.secondary, 0.1) }}>
                    <Typography variant="h4" sx={{ color: colors.secondary, fontWeight: 700 }}>{profile.career.experienced.workHistory.length}</Typography>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>Experience</Typography>
                  </Box>
                </Grid>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center', p: 2, borderRadius: 2, bgcolor: alpha(colors.success, 0.1) }}>
                    <Typography variant="h4" sx={{ color: colors.success, fontWeight: 700 }}>{profile.aiInterview.bestScore || '--'}</Typography>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>AI Score</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </DialogContent>
        </Dialog>
      </ContentWrapper>
    </PageContainer>
  );
};

export default JobSeekerProfile;