import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Chip,
  Avatar,
  AvatarGroup,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Tooltip,
  Badge,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  InputAdornment,
  CircularProgress,
  LinearProgress,
  Fade,
  Zoom,
  Grow,
  Collapse,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemAvatar,
  Rating,
  Skeleton,
  Switch,
  FormControlLabel,
  Breadcrumbs,
  Link,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Business,
  Person,
  People,
  Group,
  Groups,
  Work,
  WorkOutline,
  Engineering,
  Code,
  DesignServices,
  Campaign,
  Support,
  AccountBalance,
  Analytics,
  BarChart,
  PieChart,
  TrendingUp,
  TrendingDown,
  ShowChart,
  Assessment,
  Insights,
  Search,
  FilterList,
  FilterAlt,
  Sort,
  ViewList,
  ViewModule,
  GridView,
  TableChart,
  ExpandMore,
  ExpandLess,
  ChevronRight,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreVert,
  MoreHoriz,
  Edit,
  Delete,
  Visibility,
  Download,
  Upload,
  Print,
  Share,
  Email,
  Phone,
  LocationOn,
  CalendarToday,
  Schedule,
  AccessTime,
  Timer,
  Star,
  StarBorder,
  StarHalf,
  Bookmark,
  BookmarkBorder,
  Favorite,
  FavoriteBorder,
  ThumbUp,
  ThumbDown,
  CheckCircle,
  CheckCircleOutline,
  Cancel,
  Close,
  Add,
  Remove,
  Refresh,
  Sync,
  CloudDownload,
  PictureAsPdf,
  Description,
  InsertDriveFile,
  AttachFile,
  Link as LinkIcon,
  OpenInNew,
  Launch,
  ArrowForward,
  ArrowBack,
  ArrowUpward,
  ArrowDownward,
  NavigateNext,
  NavigateBefore,
  FirstPage,
  LastPage,
  PlayArrow,
  Pause,
  Stop,
  SkipNext,
  SkipPrevious,
  Settings,
  Tune,
  Build,
  Construction,
  Psychology,
  School,
  EmojiEvents,
  MilitaryTech,
  Verified,
  VerifiedUser,
  Security,
  Shield,
  LocalFireDepartment,
  Whatshot,
  Bolt,
  FlashOn,
  AutoAwesome,
  Lens,
  Lightbulb,
  Info,
  InfoOutlined,
  Help,
  HelpOutline,
  Warning,
  WarningAmber,
  Error,
  ErrorOutline,
  Notifications,
  NotificationsActive,
  NotificationsNone,
  Message,
  Chat,
  Forum,
  Comment,
  Send,
  Reply,
  Forward,
  Archive,
  Unarchive,
  Inventory,
  Category,
  Label,
  LocalOffer,
  Tag,
  Sell,
  SmartToy,
  Memory,
  Storage,
  Cloud,
  CloudQueue,
  Speed,
  Equalizer,
  Timeline,
  DonutLarge,
  BubbleChart,
  ScatterPlot,
  StackedLineChart,
  Leaderboard,
  MoveToInbox,
  Outbox,
  Drafts,
  MarkunreadMailbox,
  ContactMail,
  ContactPhone,
  Contacts,
  PersonAdd,
  PersonRemove,
  GroupAdd,
  GroupRemove,
  SupervisorAccount,
  ManageAccounts,
  AdminPanelSettings,
  AssignmentInd,
  AssignmentTurnedIn,
  Assignment,
  Task,
  TaskAlt,
  Rule,
  Gavel,
  Policy,
  FactCheck,
  Grading,
  Quiz,
  HowToReg,
  AppRegistration,
  Login,
  Logout,
  ExitToApp,
  MeetingRoom,
  NoMeetingRoom,
  EventAvailable,
  EventBusy,
  Event,
  Today,
  DateRange,
  WatchLater,
  History,
  Update,
  Publish,
  Unpublished,
  Public,
  PublicOff,
  Language,
  Translate,
  Flag,
  Tour,
  Explore,
  Map,
  Place,
  Room,
  MyLocation,
  NearMe,
  Navigation,
  Directions,
  Route,
  Moving,
  LocalShipping,
  Inventory2,
  Warehouse,
  Storefront,
  Store,
  ShoppingCart,
  ShoppingBag,
  Receipt,
  ReceiptLong,
  CreditCard,
  Payment,
  Payments,
  AccountBalanceWallet,
  Savings,
  MonetizationOn,
  AttachMoney,
  Money,
  PriceCheck,
  RequestQuote,
  Calculate,
  Functions,
  DataObject,
  DataArray,
  Terminal,
  DeveloperMode,
  BugReport,
  Adb,
  Android,
  Apple,
  DesktopWindows,
  Computer,
  Laptop,
  PhoneIphone,
  Tablet,
  Watch,
  Tv,
  Monitor,
  Mouse,
  Keyboard,
  Headphones,
  Mic,
  Videocam,
  Camera,
  Image,
  Photo,
  PhotoLibrary,
  Collections,
  Movie,
  VideoLibrary,
  MusicNote,
  AudioFile,
  Folder,
  FolderOpen,
  FolderSpecial,
  CreateNewFolder,
  SnippetFolder,
  Topic,
  Article,
  Feed,
  Newspaper,
  MenuBook,
  LibraryBooks,
  AutoStories,
  ImportContacts,
  ChromeReaderMode,
  StickyNote2,
  Note,
  NoteAdd,
  NoteAlt,
  EditNote,
  PostAdd,
  AddComment,
  Textsms,
  Sms,
  Mms,
  RateReview,
  Reviews,
  ThumbsUpDown,
  SentimentSatisfied,
  SentimentDissatisfied,
  SentimentNeutral,
  SentimentVeryDissatisfied,
  SentimentVerySatisfied,
  EmojiEmotions,
  EmojiPeople,
  EmojiObjects,
  EmojiEvents as EmojiEventsIcon,
  Cake,
  Celebration,
  CardGiftcard,
  Redeem,
  Loyalty,
  WorkspacePremium,
  Diamond,
  Spa,
  SelfImprovement,
  FitnessCenter,
  SportsEsports,
  SportsSoccer,
  Pool,
  Waves,
  Park,
  Forest,
  Terrain,
  Landscape,
  Nature,
  NaturePeople,
  Pets,
  Coronavirus,
  Vaccines,
  HealthAndSafety,
  MedicalServices,
  LocalHospital,
  Medication,
  Healing,
  Bloodtype,
  MonitorHeart,
  Biotech,
  Science,
  Extension,
  Hub,
  DeviceHub,
  SettingsInputComponent,
  SettingsInputHdmi,
  SettingsEthernet,
  Wifi,
  WifiOff,
  SignalCellularAlt,
  NetworkCheck,
  Router,
  Dns,
  VpnKey,
  VpnLock,
  Lock,
  LockOpen,
  LockOutlined,
  Key,
  Password,
  Pin,
  Pattern,
  Fingerprint,
  Face,
  FaceRetouchingNatural,
  RecordVoiceOver,
  VoiceOverOff,
  SpeakerNotes,
  SpeakerNotesOff,
  Campaign as CampaignIcon,
  Announcement,
  NotificationImportant,
  PriorityHigh,
  NewReleases,
  Verified as VerifiedIcon,
  MarkEmailRead,
  MarkEmailUnread,
  Mail,
  MailOutline,
  Inbox,
  AllInbox,
  SelectAll,
  Deselect,
  DoneAll,
  RemoveDone,
  RadioButtonChecked,
  RadioButtonUnchecked,
  CheckBox,
  CheckBoxOutlineBlank,
  IndeterminateCheckBox,
  ToggleOn,
  ToggleOff,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(37, 99, 235, 0.3); }
  50% { box-shadow: 0 0 40px rgba(37, 99, 235, 0.6); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const scaleIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

// ==================== DESIGN TOKENS ====================
const DESIGN_TOKENS = {
  colors: {
    primary: { main: '#2563eb', light: '#3b82f6', dark: '#1e40af' },
    secondary: { main: '#7c3aed', light: '#8b5cf6', dark: '#6d28d9' },
    success: { main: '#10b981', light: '#34d399', dark: '#059669' },
    warning: { main: '#f59e0b', light: '#fbbf24', dark: '#d97706' },
    error: { main: '#ef4444', light: '#f87171', dark: '#dc2626' },
    info: { main: '#06b6d4', light: '#22d3ee', dark: '#0891b2' },
    purple: '#8b5cf6',
    pink: '#ec4899',
    indigo: '#6366f1',
    orange: '#f97316',
    teal: '#14b8a6',
    emerald: '#10b981',
    rose: '#f43f5e',
    amber: '#f59e0b',
    cyan: '#06b6d4',
    lime: '#84cc16',
    violet: '#8b5cf6',
    fuchsia: '#d946ef',
    sky: '#0ea5e9',
    slate: '#64748b',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)',
    secondary: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 50%, #a78bfa 100%)',
    success: 'linear-gradient(135deg, #10b981 0%, #34d399 50%, #6ee7b7 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #fcd34d 100%)',
    error: 'linear-gradient(135deg, #ef4444 0%, #f87171 50%, #fca5a5 100%)',
    info: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 50%, #67e8f9 100%)',
    purple: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 50%, #c4b5fd 100%)',
    cool: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)',
    warm: 'linear-gradient(135deg, #f59e0b 0%, #f97316 50%, #ef4444 100%)',
    fire: 'linear-gradient(135deg, #ef4444 0%, #f97316 50%, #fbbf24 100%)',
    ocean: 'linear-gradient(135deg, #0891b2 0%, #0ea5e9 50%, #38bdf8 100%)',
    forest: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)',
    sunset: 'linear-gradient(135deg, #f43f5e 0%, #f97316 50%, #fbbf24 100%)',
    midnight: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)',
  },
  borderRadius: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
  shadows: {
    sm: '0 1px 2px rgba(0,0,0,0.05)',
    md: '0 4px 6px rgba(0,0,0,0.07)',
    lg: '0 10px 15px rgba(0,0,0,0.1)',
    xl: '0 20px 25px rgba(0,0,0,0.15)',
    glow: (color) => `0 0 20px ${alpha(color, 0.4)}`,
  },
};

// ==================== DEPARTMENT CONFIGURATION ====================
const DEPARTMENTS = [
  { 
    id: 'engineering', 
    name: 'Engineering', 
    icon: <Engineering />, 
    color: DESIGN_TOKENS.colors.primary.main,
    gradient: DESIGN_TOKENS.gradients.primary,
    bgColor: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
  },
  { 
    id: 'design', 
    name: 'Design & UX', 
    icon: <DesignServices />, 
    color: DESIGN_TOKENS.colors.purple,
    gradient: DESIGN_TOKENS.gradients.purple,
    bgColor: alpha(DESIGN_TOKENS.colors.purple, 0.08),
  },
  { 
    id: 'marketing', 
    name: 'Marketing', 
    icon: <Campaign />, 
    color: DESIGN_TOKENS.colors.orange,
    gradient: DESIGN_TOKENS.gradients.warm,
    bgColor: alpha(DESIGN_TOKENS.colors.orange, 0.08),
  },
  { 
    id: 'sales', 
    name: 'Sales', 
    icon: <TrendingUp />, 
    color: DESIGN_TOKENS.colors.success.main,
    gradient: DESIGN_TOKENS.gradients.success,
    bgColor: alpha(DESIGN_TOKENS.colors.success.main, 0.08),
  },
  { 
    id: 'hr', 
    name: 'Human Resources', 
    icon: <People />, 
    color: DESIGN_TOKENS.colors.pink,
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 50%, #f9a8d4 100%)',
    bgColor: alpha(DESIGN_TOKENS.colors.pink, 0.08),
  },
  { 
    id: 'finance', 
    name: 'Finance', 
    icon: <AccountBalance />, 
    color: DESIGN_TOKENS.colors.emerald,
    gradient: DESIGN_TOKENS.gradients.forest,
    bgColor: alpha(DESIGN_TOKENS.colors.emerald, 0.08),
  },
  { 
    id: 'operations', 
    name: 'Operations', 
    icon: <Settings />, 
    color: DESIGN_TOKENS.colors.slate,
    gradient: 'linear-gradient(135deg, #64748b 0%, #94a3b8 50%, #cbd5e1 100%)',
    bgColor: alpha(DESIGN_TOKENS.colors.slate, 0.08),
  },
  { 
    id: 'support', 
    name: 'Customer Support', 
    icon: <Support />, 
    color: DESIGN_TOKENS.colors.info.main,
    gradient: DESIGN_TOKENS.gradients.ocean,
    bgColor: alpha(DESIGN_TOKENS.colors.info.main, 0.08),
  },
  { 
    id: 'product', 
    name: 'Product', 
    icon: <Inventory />, 
    color: DESIGN_TOKENS.colors.indigo,
    gradient: 'linear-gradient(135deg, #6366f1 0%, #818cf8 50%, #a5b4fc 100%)',
    bgColor: alpha(DESIGN_TOKENS.colors.indigo, 0.08),
  },
  { 
    id: 'data', 
    name: 'Data & Analytics', 
    icon: <Analytics />, 
    color: DESIGN_TOKENS.colors.cyan,
    gradient: DESIGN_TOKENS.gradients.info,
    bgColor: alpha(DESIGN_TOKENS.colors.cyan, 0.08),
  },
];

// ==================== MOCK DATA ====================
const generateMockCandidates = () => {
  const firstNames = ['John', 'Sarah', 'Michael', 'Emily', 'David', 'Jessica', 'James', 'Ashley', 'Robert', 'Amanda', 'William', 'Stephanie', 'Christopher', 'Jennifer', 'Daniel', 'Elizabeth', 'Matthew', 'Nicole', 'Andrew', 'Samantha', 'Ryan', 'Rachel', 'Brandon', 'Lauren', 'Kevin', 'Megan', 'Jason', 'Hannah', 'Justin', 'Brittany', 'Priya', 'Raj', 'Aisha', 'Mohammed', 'Chen', 'Wei', 'Yuki', 'Hiroshi', 'Maria', 'Carlos'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Moore', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Green', 'Adams', 'Baker', 'Nelson', 'Hill', 'Patel', 'Singh', 'Kumar', 'Shah', 'Lee', 'Kim', 'Wong', 'Chen', 'Tanaka', 'Suzuki', 'Lopez'];
  
  const jobTitles = {
    engineering: ['Senior Software Engineer', 'Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'DevOps Engineer', 'Cloud Architect', 'Mobile Developer', 'QA Engineer', 'Site Reliability Engineer', 'Machine Learning Engineer'],
    design: ['UI/UX Designer', 'Product Designer', 'Visual Designer', 'UX Researcher', 'Design Lead', 'Interaction Designer', 'Brand Designer', 'Motion Designer'],
    marketing: ['Marketing Manager', 'Digital Marketing Specialist', 'Content Strategist', 'SEO Specialist', 'Social Media Manager', 'Brand Manager', 'Growth Hacker', 'Email Marketing Specialist'],
    sales: ['Sales Executive', 'Account Manager', 'Business Development Rep', 'Sales Director', 'Inside Sales Rep', 'Enterprise Sales', 'Sales Operations', 'Channel Partner Manager'],
    hr: ['HR Manager', 'Recruiter', 'HR Business Partner', 'Talent Acquisition Lead', 'Compensation Analyst', 'HR Coordinator', 'Learning & Development', 'Employee Relations'],
    finance: ['Financial Analyst', 'Accountant', 'Finance Manager', 'Controller', 'FP&A Analyst', 'Tax Specialist', 'Treasury Analyst', 'Audit Manager'],
    operations: ['Operations Manager', 'Project Manager', 'Business Analyst', 'Process Improvement', 'Supply Chain Manager', 'Logistics Coordinator', 'Facilities Manager'],
    support: ['Customer Success Manager', 'Technical Support Engineer', 'Support Team Lead', 'Customer Service Rep', 'Implementation Specialist', 'Onboarding Specialist'],
    product: ['Product Manager', 'Product Owner', 'Technical Product Manager', 'Associate Product Manager', 'Product Marketing Manager', 'Product Analyst'],
    data: ['Data Scientist', 'Data Analyst', 'Data Engineer', 'Business Intelligence Analyst', 'Analytics Manager', 'Quantitative Analyst', 'Research Scientist'],
  };

  const skills = {
    engineering: ['React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'TypeScript', 'GraphQL', 'MongoDB', 'PostgreSQL', 'Java', 'Go', 'Rust', 'CI/CD', 'Microservices'],
    design: ['Figma', 'Sketch', 'Adobe XD', 'Prototyping', 'User Research', 'Design Systems', 'Illustration', 'Animation', 'HTML/CSS', 'Accessibility'],
    marketing: ['Google Analytics', 'SEO/SEM', 'Content Marketing', 'Social Media', 'Email Marketing', 'Copywriting', 'Marketing Automation', 'Brand Strategy'],
    sales: ['Salesforce', 'CRM', 'Negotiation', 'Lead Generation', 'Pipeline Management', 'B2B Sales', 'Account Management', 'Cold Calling'],
    hr: ['Recruiting', 'HRIS', 'Employee Relations', 'Performance Management', 'Compensation', 'Training', 'Labor Law', 'Onboarding'],
    finance: ['Excel', 'Financial Modeling', 'Budgeting', 'Forecasting', 'GAAP', 'SAP', 'Quickbooks', 'Tax Planning', 'Audit'],
    operations: ['Project Management', 'Lean Six Sigma', 'Process Optimization', 'Vendor Management', 'ERP Systems', 'Agile', 'Scrum'],
    support: ['Zendesk', 'Intercom', 'Customer Service', 'Technical Troubleshooting', 'Documentation', 'Training', 'Escalation Management'],
    product: ['Roadmapping', 'User Stories', 'Agile', 'Market Research', 'Competitive Analysis', 'Stakeholder Management', 'Jira', 'Product Analytics'],
    data: ['SQL', 'Python', 'R', 'Tableau', 'Power BI', 'Machine Learning', 'Statistics', 'Data Visualization', 'ETL', 'Big Data'],
  };

  const statuses = ['shortlisted', 'interview_scheduled', 'interview_completed', 'offer_pending', 'under_review'];
  const statusLabels = {
    shortlisted: 'Shortlisted',
    interview_scheduled: 'Interview Scheduled',
    interview_completed: 'Interview Completed',
    offer_pending: 'Offer Pending',
    under_review: 'Under Review',
  };

  const candidates = [];
  let id = 1;

  DEPARTMENTS.forEach((dept) => {
    const numCandidates = Math.floor(Math.random() * 15) + 8; // 8-22 candidates per dept
    
    for (let i = 0; i < numCandidates; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const deptJobTitles = jobTitles[dept.id] || jobTitles.engineering;
      const deptSkills = skills[dept.id] || skills.engineering;
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      candidates.push({
        id: id++,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
        phone: `+1 ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
        avatar: `${firstName.charAt(0)}${lastName.charAt(0)}`,
        avatarColor: dept.color,
        department: dept.id,
        departmentName: dept.name,
        jobTitle: deptJobTitles[Math.floor(Math.random() * deptJobTitles.length)],
        experience: Math.floor(Math.random() * 15) + 1,
        skills: deptSkills.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 4) + 3),
        rating: (Math.random() * 2 + 3).toFixed(1),
        aiScore: Math.floor(Math.random() * 30) + 70,
        matchScore: Math.floor(Math.random() * 25) + 75,
        status: status,
        statusLabel: statusLabels[status],
        appliedDate: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString(),
        shortlistedDate: new Date(Date.now() - Math.floor(Math.random() * 14) * 24 * 60 * 60 * 1000).toISOString(),
        location: ['New York, NY', 'San Francisco, CA', 'Austin, TX', 'Seattle, WA', 'Boston, MA', 'Chicago, IL', 'Denver, CO', 'Los Angeles, CA', 'Miami, FL', 'Remote'][Math.floor(Math.random() * 10)],
        education: ['MIT', 'Stanford', 'Harvard', 'UC Berkeley', 'Georgia Tech', 'Carnegie Mellon', 'University of Texas', 'UCLA', 'Columbia', 'University of Michigan'][Math.floor(Math.random() * 10)],
        currentCompany: ['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix', 'Uber', 'Airbnb', 'Stripe', 'Salesforce', 'Adobe', 'Oracle', 'IBM', 'Cisco', 'Intel'][Math.floor(Math.random() * 15)],
        noticePeriod: ['Immediate', '2 Weeks', '1 Month', '2 Months', '3 Months'][Math.floor(Math.random() * 5)],
        expectedSalary: `$${Math.floor(Math.random() * 100 + 80)}K - $${Math.floor(Math.random() * 50 + 150)}K`,
        isStarred: Math.random() > 0.7,
        hasResume: Math.random() > 0.1,
        interviewCount: Math.floor(Math.random() * 4),
        notes: Math.floor(Math.random() * 10),
      });
    }
  });

  return candidates;
};

const mockCandidates = generateMockCandidates();

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(180deg, ${alpha(DESIGN_TOKENS.colors.primary.main, 0.02)} 0%, ${alpha(DESIGN_TOKENS.colors.purple, 0.03)} 50%, ${alpha(DESIGN_TOKENS.colors.primary.main, 0.02)} 100%)`,
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(8),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.xl,
  padding: theme.spacing(4),
  marginBottom: theme.spacing(4),
  background: DESIGN_TOKENS.gradients.cool,
  color: '#fff',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: `0 20px 40px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.3)}`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -100,
    right: -100,
    width: 300,
    height: 300,
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -120,
    left: -120,
    width: 350,
    height: 350,
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '50%',
  },
}));

const StatsCard = styled(Paper)(({ theme, gradient }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  padding: theme.spacing(3),
  background: gradient || theme.palette.background.paper,
  color: gradient ? '#fff' : 'inherit',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 24px ${alpha('#000', 0.12)}`,
  },
}));

const DepartmentCard = styled(Paper)(({ theme, color, selected }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  padding: theme.spacing(2.5),
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  border: selected ? `2px solid ${color}` : `2px solid transparent`,
  background: selected ? alpha(color, 0.05) : theme.palette.background.paper,
  boxShadow: selected ? `0 8px 24px ${alpha(color, 0.2)}` : '0 2px 8px rgba(0,0,0,0.06)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 12px 28px ${alpha(color, 0.15)}`,
    borderColor: alpha(color, 0.3),
  },
}));

const CandidateCard = styled(Paper)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.lg,
  padding: theme.spacing(2.5),
  transition: 'all 0.3s ease',
  border: `1px solid ${alpha('#000', 0.06)}`,
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    borderColor: alpha(DESIGN_TOKENS.colors.primary.main, 0.2),
  },
}));

const FilterChip = styled(Chip)(({ theme, selected }) => ({
  borderRadius: 20,
  fontWeight: 500,
  transition: 'all 0.2s ease',
  cursor: 'pointer',
  ...(selected && {
    background: DESIGN_TOKENS.gradients.primary,
    color: '#fff',
    boxShadow: `0 4px 12px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.3)}`,
  }),
}));

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  padding: theme.spacing(1, 3),
  fontWeight: 600,
  textTransform: 'none',
  boxShadow: 'none',
  '&:hover': {
    boxShadow: `0 4px 12px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.3)}`,
  },
}));

const StatusBadge = styled(Chip)(({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'shortlisted':
        return { bg: alpha(DESIGN_TOKENS.colors.primary.main, 0.1), color: DESIGN_TOKENS.colors.primary.main };
      case 'interview_scheduled':
        return { bg: alpha(DESIGN_TOKENS.colors.info.main, 0.1), color: DESIGN_TOKENS.colors.info.main };
      case 'interview_completed':
        return { bg: alpha(DESIGN_TOKENS.colors.success.main, 0.1), color: DESIGN_TOKENS.colors.success.main };
      case 'offer_pending':
        return { bg: alpha(DESIGN_TOKENS.colors.warning.main, 0.1), color: DESIGN_TOKENS.colors.warning.main };
      case 'under_review':
        return { bg: alpha(DESIGN_TOKENS.colors.purple, 0.1), color: DESIGN_TOKENS.colors.purple };
      default:
        return { bg: alpha('#000', 0.06), color: '#666' };
    }
  };

  const styles = getStatusStyles();
  return {
    backgroundColor: styles.bg,
    color: styles.color,
    fontWeight: 600,
    fontSize: '0.75rem',
    height: 24,
  };
});

const ScoreBadge = styled(Box)(({ score, type }) => {
  const getColor = () => {
    if (score >= 90) return DESIGN_TOKENS.colors.success.main;
    if (score >= 80) return DESIGN_TOKENS.colors.primary.main;
    if (score >= 70) return DESIGN_TOKENS.colors.warning.main;
    return DESIGN_TOKENS.colors.error.main;
  };

  return {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px 10px',
    borderRadius: 12,
    backgroundColor: alpha(getColor(), 0.1),
    color: getColor(),
    fontWeight: 700,
    fontSize: '0.8rem',
  };
});

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: DESIGN_TOKENS.borderRadius.lg,
    backgroundColor: theme.palette.background.paper,
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    },
    '&.Mui-focused': {
      boxShadow: `0 4px 16px ${alpha(DESIGN_TOKENS.colors.primary.main, 0.15)}`,
    },
  },
}));

// ==================== MAIN COMPONENT ====================
const ShortlistedCandidatesByDepartment = () => {
  // State Management
  const [candidates] = useState(mockCandidates);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list' | 'table'
  const [sortBy, setSortBy] = useState('shortlistedDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [expandedDepartments, setExpandedDepartments] = useState({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  // Computed Values
  const departmentStats = useMemo(() => {
    const stats = {};
    DEPARTMENTS.forEach((dept) => {
      const deptCandidates = candidates.filter((c) => c.department === dept.id);
      stats[dept.id] = {
        total: deptCandidates.length,
        shortlisted: deptCandidates.filter((c) => c.status === 'shortlisted').length,
        interviewScheduled: deptCandidates.filter((c) => c.status === 'interview_scheduled').length,
        interviewCompleted: deptCandidates.filter((c) => c.status === 'interview_completed').length,
        offerPending: deptCandidates.filter((c) => c.status === 'offer_pending').length,
        avgScore: deptCandidates.length > 0 
          ? Math.round(deptCandidates.reduce((acc, c) => acc + c.aiScore, 0) / deptCandidates.length) 
          : 0,
        avgMatchScore: deptCandidates.length > 0 
          ? Math.round(deptCandidates.reduce((acc, c) => acc + c.matchScore, 0) / deptCandidates.length) 
          : 0,
        starred: deptCandidates.filter((c) => c.isStarred).length,
      };
    });
    return stats;
  }, [candidates]);

  const totalStats = useMemo(() => ({
    total: candidates.length,
    shortlisted: candidates.filter((c) => c.status === 'shortlisted').length,
    interviewScheduled: candidates.filter((c) => c.status === 'interview_scheduled').length,
    interviewCompleted: candidates.filter((c) => c.status === 'interview_completed').length,
    offerPending: candidates.filter((c) => c.status === 'offer_pending').length,
    underReview: candidates.filter((c) => c.status === 'under_review').length,
    avgScore: Math.round(candidates.reduce((acc, c) => acc + c.aiScore, 0) / candidates.length),
    starred: candidates.filter((c) => c.isStarred).length,
  }), [candidates]);

  const filteredCandidates = useMemo(() => {
    let filtered = [...candidates];

    // Department filter
    if (selectedDepartment !== 'all') {
      filtered = filtered.filter((c) => c.department === selectedDepartment);
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.jobTitle.toLowerCase().includes(query) ||
        c.skills.some((s) => s.toLowerCase().includes(query)) ||
        c.currentCompany.toLowerCase().includes(query)
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      let aVal, bVal;
      switch (sortBy) {
        case 'name':
          aVal = a.name;
          bVal = b.name;
          break;
        case 'aiScore':
          aVal = a.aiScore;
          bVal = b.aiScore;
          break;
        case 'matchScore':
          aVal = a.matchScore;
          bVal = b.matchScore;
          break;
        case 'experience':
          aVal = a.experience;
          bVal = b.experience;
          break;
        case 'shortlistedDate':
        default:
          aVal = new Date(a.shortlistedDate);
          bVal = new Date(b.shortlistedDate);
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      }
      return aVal < bVal ? 1 : -1;
    });

    return filtered;
  }, [candidates, selectedDepartment, statusFilter, searchQuery, sortBy, sortOrder]);

  const groupedByDepartment = useMemo(() => {
    const grouped = {};
    filteredCandidates.forEach((candidate) => {
      if (!grouped[candidate.department]) {
        grouped[candidate.department] = [];
      }
      grouped[candidate.department].push(candidate);
    });
    return grouped;
  }, [filteredCandidates]);

  // Handlers
  const handleSelectCandidate = (candidateId) => {
    setSelectedCandidates((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCandidates.length === filteredCandidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(filteredCandidates.map((c) => c.id));
    }
  };

  const handleToggleDepartment = (deptId) => {
    setExpandedDepartments((prev) => ({
      ...prev,
      [deptId]: !prev[deptId],
    }));
  };

  const handleMenuOpen = (event, candidate) => {
    setAnchorEl(event.currentTarget);
    setSelectedCandidate(candidate);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleViewDetails = (candidate) => {
    setSelectedCandidate(candidate);
    setDetailsDialogOpen(true);
    handleMenuClose();
  };

  const getDepartmentById = (deptId) => {
    return DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // ==================== RENDER FUNCTIONS ====================

  // Header Section
  const renderHeader = () => (
    <HeaderCard elevation={0}>
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={3}>
          <Box>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
              <Avatar sx={{ width: 56, height: 56, bgcolor: 'rgba(255,255,255,0.2)' }}>
                <Groups sx={{ fontSize: 32 }} />
              </Avatar>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>
                  Shortlisted Candidates
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Overview of all shortlisted candidates by department
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Stack direction="row" spacing={2}>
            <ActionButton
              variant="contained"
              startIcon={<Download />}
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
            >
              Export Report
            </ActionButton>
            <ActionButton
              variant="contained"
              startIcon={<Email />}
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
            >
              Bulk Email
            </ActionButton>
            <ActionButton
              variant="contained"
              startIcon={<SmartToy />}
              sx={{ bgcolor: '#fff', color: DESIGN_TOKENS.colors.primary.main, '&:hover': { bgcolor: '#f0f7ff' } }}
            >
              AI Schedule Interview
            </ActionButton>
          </Stack>
        </Stack>
      </Box>
    </HeaderCard>
  );

  // Stats Overview
  const renderStatsOverview = () => (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient={DESIGN_TOKENS.gradients.primary}>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="overline" sx={{ opacity: 0.8 }}>Total Shortlisted</Typography>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                <People />
              </Avatar>
            </Stack>
            <Typography variant="h3" sx={{ fontWeight: 800 }}>{totalStats.total}</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <TrendingUp sx={{ fontSize: 18 }} />
              <Typography variant="body2">+12% from last month</Typography>
            </Stack>
          </Stack>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient={DESIGN_TOKENS.gradients.success}>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="overline" sx={{ opacity: 0.8 }}>Interview Scheduled</Typography>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                <CalendarToday />
              </Avatar>
            </Stack>
            <Typography variant="h3" sx={{ fontWeight: 800 }}>{totalStats.interviewScheduled}</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Schedule sx={{ fontSize: 18 }} />
              <Typography variant="body2">{totalStats.interviewCompleted} completed</Typography>
            </Stack>
          </Stack>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient={DESIGN_TOKENS.gradients.warning}>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="overline" sx={{ opacity: 0.8 }}>Offer Pending</Typography>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                <Assignment />
              </Avatar>
            </Stack>
            <Typography variant="h3" sx={{ fontWeight: 800 }}>{totalStats.offerPending}</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Timer sx={{ fontSize: 18 }} />
              <Typography variant="body2">Awaiting decision</Typography>
            </Stack>
          </Stack>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard gradient={DESIGN_TOKENS.gradients.purple}>
          <Stack spacing={1}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="overline" sx={{ opacity: 0.8 }}>Avg AI Score</Typography>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                <Psychology />
              </Avatar>
            </Stack>
            <Typography variant="h3" sx={{ fontWeight: 800 }}>{totalStats.avgScore}%</Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Star sx={{ fontSize: 18 }} />
              <Typography variant="body2">{totalStats.starred} starred candidates</Typography>
            </Stack>
          </Stack>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // Department Filter Cards
  const renderDepartmentFilters = () => (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Filter by Department
      </Typography>
      <Grid container spacing={2}>
        {/* All Departments */}
        <Grid item xs={6} sm={4} md={2.4}>
          <DepartmentCard
            color={DESIGN_TOKENS.colors.primary.main}
            selected={selectedDepartment === 'all'}
            onClick={() => setSelectedDepartment('all')}
          >
            <Stack spacing={1.5}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1), width: 40, height: 40 }}>
                  <Business sx={{ color: DESIGN_TOKENS.colors.primary.main }} />
                </Avatar>
                {selectedDepartment === 'all' && (
                  <CheckCircle sx={{ color: DESIGN_TOKENS.colors.primary.main, fontSize: 20 }} />
                )}
              </Stack>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>All Departments</Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, color: DESIGN_TOKENS.colors.primary.main }}>
                  {totalStats.total}
                </Typography>
              </Box>
            </Stack>
          </DepartmentCard>
        </Grid>

        {/* Individual Departments */}
        {DEPARTMENTS.map((dept) => (
          <Grid item xs={6} sm={4} md={2.4} key={dept.id}>
            <DepartmentCard
              color={dept.color}
              selected={selectedDepartment === dept.id}
              onClick={() => setSelectedDepartment(dept.id)}
            >
              <Stack spacing={1.5}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Avatar sx={{ bgcolor: alpha(dept.color, 0.1), width: 40, height: 40 }}>
                    {React.cloneElement(dept.icon, { sx: { color: dept.color } })}
                  </Avatar>
                  {selectedDepartment === dept.id && (
                    <CheckCircle sx={{ color: dept.color, fontSize: 20 }} />
                  )}
                </Stack>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.8rem' }} noWrap>
                    {dept.name}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="baseline">
                    <Typography variant="h5" sx={{ fontWeight: 800, color: dept.color }}>
                      {departmentStats[dept.id]?.total || 0}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ({departmentStats[dept.id]?.avgScore || 0}% avg)
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </DepartmentCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  // Search and Filter Bar
  const renderSearchAndFilters = () => (
    <Paper sx={{ p: 3, borderRadius: DESIGN_TOKENS.borderRadius.lg, mb: 4 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} justifyContent="space-between">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ flex: 1 }}>
          <SearchField
            placeholder="Search candidates by name, email, skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ minWidth: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            }}
          />

          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              label="Status"
              sx={{ borderRadius: DESIGN_TOKENS.borderRadius.md }}
            >
              <MenuItem value="all">All Statuses</MenuItem>
              <MenuItem value="shortlisted">Shortlisted</MenuItem>
              <MenuItem value="interview_scheduled">Interview Scheduled</MenuItem>
              <MenuItem value="interview_completed">Interview Completed</MenuItem>
              <MenuItem value="offer_pending">Offer Pending</MenuItem>
              <MenuItem value="under_review">Under Review</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              label="Sort By"
              sx={{ borderRadius: DESIGN_TOKENS.borderRadius.md }}
            >
              <MenuItem value="shortlistedDate">Date Shortlisted</MenuItem>
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="aiScore">AI Score</MenuItem>
              <MenuItem value="matchScore">Match Score</MenuItem>
              <MenuItem value="experience">Experience</MenuItem>
            </Select>
          </FormControl>

          <IconButton 
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            sx={{ border: `1px solid ${alpha('#000', 0.1)}`, borderRadius: DESIGN_TOKENS.borderRadius.md }}
          >
            {sortOrder === 'asc' ? <ArrowUpward /> : <ArrowDownward />}
          </IconButton>
        </Stack>

        <Stack direction="row" spacing={1}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, val) => val && setViewMode(val)}
            size="small"
          >
            <ToggleButton value="grid">
              <Tooltip title="Grid View"><GridView /></Tooltip>
            </ToggleButton>
            <ToggleButton value="list">
              <Tooltip title="List View"><ViewList /></Tooltip>
            </ToggleButton>
            <ToggleButton value="table">
              <Tooltip title="Table View"><TableChart /></Tooltip>
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Stack>

      {/* Selected Count & Bulk Actions */}
      {selectedCandidates.length > 0 && (
        <Fade in>
          <Paper 
            sx={{ 
              mt: 2, 
              p: 2, 
              bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.05), 
              borderRadius: DESIGN_TOKENS.borderRadius.md,
              border: `1px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.2)}`,
            }}
          >
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Checkbox
                  checked={selectedCandidates.length === filteredCandidates.length}
                  indeterminate={selectedCandidates.length > 0 && selectedCandidates.length < filteredCandidates.length}
                  onChange={handleSelectAll}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedCandidates.length} candidate(s) selected
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1}>
                <Button size="small" startIcon={<Email />}>Email All</Button>
                <Button size="small" startIcon={<SmartToy />}>Schedule AI Interview</Button>
                <Button size="small" startIcon={<Download />}>Export</Button>
                <Button size="small" color="error" startIcon={<Delete />}>Remove</Button>
              </Stack>
            </Stack>
          </Paper>
        </Fade>
      )}
    </Paper>
  );

  // Candidate Card Component
  const renderCandidateCard = (candidate) => {
    const dept = getDepartmentById(candidate.department);
    
    return (
      <CandidateCard key={candidate.id}>
        <Stack spacing={2}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
            <Stack direction="row" spacing={2} alignItems="center">
              <Checkbox
                checked={selectedCandidates.includes(candidate.id)}
                onChange={() => handleSelectCandidate(candidate.id)}
                size="small"
              />
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                  candidate.isStarred ? (
                    <Star sx={{ fontSize: 16, color: DESIGN_TOKENS.colors.warning.main }} />
                  ) : null
                }
              >
                <Avatar 
                  sx={{ 
                    width: 48, 
                    height: 48, 
                    bgcolor: candidate.avatarColor,
                    fontWeight: 600,
                  }}
                >
                  {candidate.avatar}
                </Avatar>
              </Badge>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {candidate.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {candidate.jobTitle}
                </Typography>
              </Box>
            </Stack>
            <IconButton size="small" onClick={(e) => handleMenuOpen(e, candidate)}>
              <MoreVert />
            </IconButton>
          </Stack>

          {/* Department & Status */}
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip
              size="small"
              icon={React.cloneElement(dept.icon, { sx: { fontSize: 16 } })}
              label={dept.name}
              sx={{ bgcolor: dept.bgColor, color: dept.color, fontWeight: 500 }}
            />
            <StatusBadge status={candidate.status} label={candidate.statusLabel} size="small" />
          </Stack>

          {/* Scores */}
          <Stack direction="row" spacing={2}>
            <Tooltip title="AI Interview Score">
              <ScoreBadge score={candidate.aiScore}>
                <Psychology sx={{ fontSize: 14, mr: 0.5 }} />
                {candidate.aiScore}%
              </ScoreBadge>
            </Tooltip>
            <Tooltip title="Profile Match Score">
              <ScoreBadge score={candidate.matchScore}>
                <CheckCircle sx={{ fontSize: 14, mr: 0.5 }} />
                {candidate.matchScore}%
              </ScoreBadge>
            </Tooltip>
          </Stack>

          {/* Details */}
          <Stack spacing={1}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Work sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {candidate.experience} years at {candidate.currentCompany}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {candidate.location}
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                Shortlisted: {formatDate(candidate.shortlistedDate)}
              </Typography>
            </Stack>
          </Stack>

          {/* Skills */}
          <Box>
            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
              {candidate.skills.slice(0, 4).map((skill, idx) => (
                <Chip
                  key={idx}
                  label={skill}
                  size="small"
                  variant="outlined"
                  sx={{ fontSize: '0.7rem', height: 22 }}
                />
              ))}
              {candidate.skills.length > 4 && (
                <Chip
                  label={`+${candidate.skills.length - 4}`}
                  size="small"
                  sx={{ fontSize: '0.7rem', height: 22, bgcolor: alpha('#000', 0.05) }}
                />
              )}
            </Stack>
          </Box>

          {/* Actions */}
          <Divider />
          <Stack direction="row" spacing={1} justifyContent="space-between">
            <Button size="small" startIcon={<Visibility />} onClick={() => handleViewDetails(candidate)}>
              View
            </Button>
            <Button size="small" startIcon={<Email />}>
              Contact
            </Button>
            <Button size="small" variant="contained" startIcon={<SmartToy />}>
              Interview
            </Button>
          </Stack>
        </Stack>
      </CandidateCard>
    );
  };

  // Grid View
  const renderGridView = () => (
    <Grid container spacing={3}>
      {filteredCandidates.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((candidate) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={candidate.id}>
          <Fade in timeout={300}>
            {renderCandidateCard(candidate)}
          </Fade>
        </Grid>
      ))}
    </Grid>
  );

  // List View (Grouped by Department)
  const renderListView = () => (
    <Stack spacing={3}>
      {Object.entries(groupedByDepartment).map(([deptId, deptCandidates]) => {
        const dept = getDepartmentById(deptId);
        const isExpanded = expandedDepartments[deptId] !== false; // Default expanded
        
        return (
          <Paper key={deptId} sx={{ borderRadius: DESIGN_TOKENS.borderRadius.lg, overflow: 'hidden' }}>
            {/* Department Header */}
            <Box
              sx={{
                p: 2,
                background: dept.gradient,
                color: '#fff',
                cursor: 'pointer',
              }}
              onClick={() => handleToggleDepartment(deptId)}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                    {dept.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {dept.name}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      {deptCandidates.length} shortlisted candidates • Avg Score: {departmentStats[deptId]?.avgScore}%
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Chip
                    label={`${departmentStats[deptId]?.interviewScheduled || 0} interviews`}
                    size="small"
                    sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                  />
                  <IconButton sx={{ color: '#fff' }}>
                    {isExpanded ? <ExpandLess /> : <ExpandMore />}
                  </IconButton>
                </Stack>
              </Stack>
            </Box>

            {/* Candidates List */}
            <Collapse in={isExpanded}>
              <Box sx={{ p: 2 }}>
                <Grid container spacing={2}>
                  {deptCandidates.map((candidate) => (
                    <Grid item xs={12} sm={6} md={4} key={candidate.id}>
                      {renderCandidateCard(candidate)}
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Collapse>
          </Paper>
        );
      })}
    </Stack>
  );

  // Table View
  const renderTableView = () => (
    <Paper sx={{ borderRadius: DESIGN_TOKENS.borderRadius.lg, overflow: 'hidden' }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.05) }}>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedCandidates.length === filteredCandidates.length}
                  indeterminate={selectedCandidates.length > 0 && selectedCandidates.length < filteredCandidates.length}
                  onChange={handleSelectAll}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Candidate</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Position</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Experience</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>AI Score</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Match</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Shortlisted</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCandidates.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((candidate) => {
              const dept = getDepartmentById(candidate.department);
              
              return (
                <TableRow
                  key={candidate.id}
                  hover
                  selected={selectedCandidates.includes(candidate.id)}
                  sx={{ '&:hover': { bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.02) } }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedCandidates.includes(candidate.id)}
                      onChange={() => handleSelectCandidate(candidate.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={
                          candidate.isStarred ? (
                            <Star sx={{ fontSize: 12, color: DESIGN_TOKENS.colors.warning.main }} />
                          ) : null
                        }
                      >
                        <Avatar sx={{ bgcolor: candidate.avatarColor, width: 36, height: 36 }}>
                          {candidate.avatar}
                        </Avatar>
                      </Badge>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {candidate.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {candidate.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      icon={React.cloneElement(dept.icon, { sx: { fontSize: 14 } })}
                      label={dept.name}
                      sx={{ bgcolor: dept.bgColor, color: dept.color, fontWeight: 500, fontSize: '0.7rem' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{candidate.jobTitle}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {candidate.currentCompany}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{candidate.experience} years</Typography>
                  </TableCell>
                  <TableCell>
                    <ScoreBadge score={candidate.aiScore}>{candidate.aiScore}%</ScoreBadge>
                  </TableCell>
                  <TableCell>
                    <ScoreBadge score={candidate.matchScore}>{candidate.matchScore}%</ScoreBadge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={candidate.status} label={candidate.statusLabel} size="small" />
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">{formatDate(candidate.shortlistedDate)}</Typography>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="View Details">
                        <IconButton size="small" onClick={() => handleViewDetails(candidate)}>
                          <Visibility sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Send Email">
                        <IconButton size="small">
                          <Email sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Schedule Interview">
                        <IconButton size="small" color="primary">
                          <SmartToy sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Tooltip>
                      <IconButton size="small" onClick={(e) => handleMenuOpen(e, candidate)}>
                        <MoreVert sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredCandidates.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[10, 25, 50, 100]}
      />
    </Paper>
  );

  // Candidate Details Dialog
  const renderDetailsDialog = () => (
    <Dialog
      open={detailsDialogOpen}
      onClose={() => setDetailsDialogOpen(false)}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: { borderRadius: DESIGN_TOKENS.borderRadius.xl } }}
    >
      {selectedCandidate && (
        <>
          <DialogTitle sx={{ p: 0 }}>
            <Box
              sx={{
                background: getDepartmentById(selectedCandidate.department).gradient,
                p: 3,
                color: '#fff',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 64, height: 64, bgcolor: 'rgba(255,255,255,0.2)', fontSize: '1.5rem' }}>
                    {selectedCandidate.avatar}
                  </Avatar>
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="h5" sx={{ fontWeight: 700 }}>
                        {selectedCandidate.name}
                      </Typography>
                      {selectedCandidate.isStarred && <Star sx={{ color: '#fbbf24' }} />}
                    </Stack>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      {selectedCandidate.jobTitle}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Chip
                        size="small"
                        label={getDepartmentById(selectedCandidate.department).name}
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                      />
                      <StatusBadge status={selectedCandidate.status} label={selectedCandidate.statusLabel} size="small" />
                    </Stack>
                  </Box>
                </Stack>
                <IconButton onClick={() => setDetailsDialogOpen(false)} sx={{ color: '#fff' }}>
                  <Close />
                </IconButton>
              </Stack>
            </Box>
          </DialogTitle>

          <DialogContent sx={{ p: 3 }}>
            <Grid container spacing={3}>
              {/* Scores */}
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Performance Scores</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.05), borderRadius: 2 }}>
                      <Psychology sx={{ fontSize: 32, color: DESIGN_TOKENS.colors.primary.main, mb: 1 }} />
                      <Typography variant="h4" sx={{ fontWeight: 800, color: DESIGN_TOKENS.colors.primary.main }}>
                        {selectedCandidate.aiScore}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">AI Score</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.05), borderRadius: 2 }}>
                      <CheckCircle sx={{ fontSize: 32, color: DESIGN_TOKENS.colors.success.main, mb: 1 }} />
                      <Typography variant="h4" sx={{ fontWeight: 800, color: DESIGN_TOKENS.colors.success.main }}>
                        {selectedCandidate.matchScore}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">Match Score</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(DESIGN_TOKENS.colors.warning.main, 0.05), borderRadius: 2 }}>
                      <Star sx={{ fontSize: 32, color: DESIGN_TOKENS.colors.warning.main, mb: 1 }} />
                      <Typography variant="h4" sx={{ fontWeight: 800, color: DESIGN_TOKENS.colors.warning.main }}>
                        {selectedCandidate.rating}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">Rating</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: alpha(DESIGN_TOKENS.colors.purple, 0.05), borderRadius: 2 }}>
                      <Quiz sx={{ fontSize: 32, color: DESIGN_TOKENS.colors.purple, mb: 1 }} />
                      <Typography variant="h4" sx={{ fontWeight: 800, color: DESIGN_TOKENS.colors.purple }}>
                        {selectedCandidate.interviewCount}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">Interviews</Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>

              {/* Contact Info */}
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Contact Information</Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1), width: 36, height: 36 }}>
                      <Email sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.primary.main }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Email</Typography>
                      <Typography variant="body2">{selectedCandidate.email}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.1), width: 36, height: 36 }}>
                      <Phone sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.success.main }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Phone</Typography>
                      <Typography variant="body2">{selectedCandidate.phone}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.error.main, 0.1), width: 36, height: 36 }}>
                      <LocationOn sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.error.main }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Location</Typography>
                      <Typography variant="body2">{selectedCandidate.location}</Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>

              {/* Professional Info */}
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Professional Details</Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.info.main, 0.1), width: 36, height: 36 }}>
                      <Work sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.info.main }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Current Company</Typography>
                      <Typography variant="body2">{selectedCandidate.currentCompany} • {selectedCandidate.experience} years exp</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.purple, 0.1), width: 36, height: 36 }}>
                      <School sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.purple }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Education</Typography>
                      <Typography variant="body2">{selectedCandidate.education}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.warning.main, 0.1), width: 36, height: 36 }}>
                      <Timer sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.warning.main }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Notice Period</Typography>
                      <Typography variant="body2">{selectedCandidate.noticePeriod}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ bgcolor: alpha(DESIGN_TOKENS.colors.success.main, 0.1), width: 36, height: 36 }}>
                      <AttachMoney sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.success.main }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Expected Salary</Typography>
                      <Typography variant="body2">{selectedCandidate.expectedSalary}</Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>

              {/* Skills */}
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Skills</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {selectedCandidate.skills.map((skill, idx) => (
                    <Chip
                      key={idx}
                      label={skill}
                      sx={{
                        bgcolor: alpha(getDepartmentById(selectedCandidate.department).color, 0.1),
                        color: getDepartmentById(selectedCandidate.department).color,
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Stack>
              </Grid>

              {/* Timeline */}
              <Grid item xs={12}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Timeline</Typography>
                <Stack direction="row" spacing={4}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CalendarToday sx={{ fontSize: 18, color: 'text.secondary' }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">Applied</Typography>
                      <Typography variant="body2">{formatDate(selectedCandidate.appliedDate)}</Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircle sx={{ fontSize: 18, color: DESIGN_TOKENS.colors.success.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">Shortlisted</Typography>
                      <Typography variant="body2">{formatDate(selectedCandidate.shortlistedDate)}</Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 3, borderTop: `1px solid ${alpha('#000', 0.08)}` }}>
            <Button onClick={() => setDetailsDialogOpen(false)}>Close</Button>
            <Button variant="outlined" startIcon={<Email />}>Send Email</Button>
            <Button variant="outlined" startIcon={<Download />}>Download Resume</Button>
            <Button variant="contained" startIcon={<SmartToy />}>Schedule AI Interview</Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );

  // Context Menu
  const renderContextMenu = () => (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleMenuClose}
      PaperProps={{ sx: { borderRadius: DESIGN_TOKENS.borderRadius.md, minWidth: 200 } }}
    >
      <MenuItem onClick={() => handleViewDetails(selectedCandidate)}>
        <ListItemIcon><Visibility sx={{ fontSize: 20 }} /></ListItemIcon>
        <ListItemText>View Details</ListItemText>
      </MenuItem>
      <MenuItem onClick={handleMenuClose}>
        <ListItemIcon><Email sx={{ fontSize: 20 }} /></ListItemIcon>
        <ListItemText>Send Email</ListItemText>
      </MenuItem>
      <MenuItem onClick={handleMenuClose}>
        <ListItemIcon><Phone sx={{ fontSize: 20 }} /></ListItemIcon>
        <ListItemText>Call Candidate</ListItemText>
      </MenuItem>
      <MenuItem onClick={handleMenuClose}>
        <ListItemIcon><SmartToy sx={{ fontSize: 20 }} /></ListItemIcon>
        <ListItemText>Schedule AI Interview</ListItemText>
      </MenuItem>
      <Divider />
      <MenuItem onClick={handleMenuClose}>
        <ListItemIcon><Download sx={{ fontSize: 20 }} /></ListItemIcon>
        <ListItemText>Download Resume</ListItemText>
      </MenuItem>
      <MenuItem onClick={handleMenuClose}>
        <ListItemIcon><Star sx={{ fontSize: 20, color: DESIGN_TOKENS.colors.warning.main }} /></ListItemIcon>
        <ListItemText>Star Candidate</ListItemText>
      </MenuItem>
      <Divider />
      <MenuItem onClick={handleMenuClose} sx={{ color: DESIGN_TOKENS.colors.error.main }}>
        <ListItemIcon><Delete sx={{ fontSize: 20, color: DESIGN_TOKENS.colors.error.main }} /></ListItemIcon>
        <ListItemText>Remove from Shortlist</ListItemText>
      </MenuItem>
    </Menu>
  );

  // Pagination for Grid View
  const renderPagination = () => (
    viewMode === 'grid' && (
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredCandidates.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[12, 24, 48, 96]}
          labelRowsPerPage="Candidates per page:"
        />
      </Box>
    )
  );

  // ==================== MAIN RENDER ====================
  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 2 }}>
          <Link href="#" underline="hover" color="inherit">Dashboard</Link>
          <Link href="#" underline="hover" color="inherit">Candidates</Link>
          <Typography color="text.primary">Shortlisted</Typography>
        </Breadcrumbs>

        {/* Header */}
        {renderHeader()}

        {/* Stats Overview */}
        {renderStatsOverview()}

        {/* Department Filters */}
        {renderDepartmentFilters()}

        {/* Search and Filters */}
        {renderSearchAndFilters()}

        {/* Results Count */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="body1" color="text.secondary">
            Showing <strong>{Math.min(filteredCandidates.length, rowsPerPage)}</strong> of{' '}
            <strong>{filteredCandidates.length}</strong> shortlisted candidates
            {selectedDepartment !== 'all' && (
              <> in <strong>{getDepartmentById(selectedDepartment).name}</strong></>
            )}
          </Typography>
          <Button startIcon={<Refresh />} onClick={() => window.location.reload()}>
            Refresh
          </Button>
        </Stack>

        {/* Main Content */}
        {viewMode === 'grid' && renderGridView()}
        {viewMode === 'list' && renderListView()}
        {viewMode === 'table' && renderTableView()}

        {/* Pagination for Grid View */}
        {renderPagination()}

        {/* Empty State */}
        {filteredCandidates.length === 0 && (
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: DESIGN_TOKENS.borderRadius.lg }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: alpha(DESIGN_TOKENS.colors.primary.main, 0.1), mx: 'auto', mb: 2 }}>
              <People sx={{ fontSize: 40, color: DESIGN_TOKENS.colors.primary.main }} />
            </Avatar>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>No Candidates Found</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Try adjusting your filters or search criteria
            </Typography>
            <Button variant="contained" onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
              setSelectedDepartment('all');
            }}>
              Clear Filters
            </Button>
          </Paper>
        )}

        {/* Dialogs and Menus */}
        {renderDetailsDialog()}
        {renderContextMenu()}
      </Container>
    </PageContainer>
  );
};

export default ShortlistedCandidatesByDepartment;