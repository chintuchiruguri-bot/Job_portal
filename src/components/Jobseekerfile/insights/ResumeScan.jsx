import React, { useState, useMemo, useCallback, useRef } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Grid,
  LinearProgress,
  IconButton,
  Container,
  Chip,
  Divider,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Stack,
  Tooltip,
  Avatar,
  Badge,
  Alert,
  AlertTitle,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Snackbar,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Rating,
  Collapse,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  CloudUpload,
  CheckCircle,
  Error as ErrorIcon,
  Info,
  WarningAmber,
  Description,
  Download,
  ArrowBack,
  AutoFixHigh,
  InsertDriveFile,
  TrendingUp,
  Delete,
  Refresh,
  Share,
  Print,
  Edit,
  Visibility,
  VisibilityOff,
  ExpandMore,
  Add,
  Remove,
  Search,
  FilterList,
  Assessment,
  Timeline,
  BarChart,
  PieChart,
  ShowChart,
  Star,
  StarBorder,
  ThumbUp,
  ThumbDown,
  Speed,
  Psychology,
  School,
  Work,
  Code,
  Language,
  EmojiEvents,
  CompareArrows,
  Lightbulb,
  Security,
  VerifiedUser,
  AutoAwesome,
  Celebration,
  LocalFireDepartment,
  ContactPage,
  BusinessCenter,
  Phone,
  Email,
  LinkedIn,
  GitHub,
  Link as LinkIcon,
  AttachFile,
  PhotoCamera,
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatAlignLeft,
  FormatSize,
  ColorLens,
  Palette,
  TextFields,
  Menu as MenuIcon,
  Close,
  SaveAlt,
  CloudDone,
  Update,
  History,
} from '@mui/icons-material';

// Advanced Animations
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.05); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
  50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
`;

const progressAnimation = keyframes`
  0% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
`;

// Styled Components
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #F0F9FF 0%, #E0E7FF 50%, #FEF3C7 100%)',
  backgroundSize: '400% 400%',
  animation: `${shimmer} 15s ease infinite`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
    animation: `${float} 20s ease-in-out infinite`,
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 24,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.15)',
  },
}));

const UploadZone = styled(Box)(({ theme, isDragging }) => ({
  border: isDragging ? '3px solid #3B82F6' : '3px dashed #BFDBFE',
  borderRadius: 24,
  padding: theme.spacing(8),
  textAlign: 'center',
  background: isDragging ? 'linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)' : '#EFF6FF',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    borderColor: '#3B82F6',
    background: 'linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)',
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: '50%',
    background: 'rgba(59, 130, 246, 0.1)',
    animation: `${float} 6s ease-in-out infinite`,
  },
}));

const ScoreCircle = styled(Box)(({ score }) => {
  const getScoreColor = () => {
    if (score >= 90) return { primary: '#10B981', secondary: '#DCFCE7' };
    if (score >= 75) return { primary: '#3B82F6', secondary: '#DBEAFE' };
    if (score >= 60) return { primary: '#F59E0B', secondary: '#FEF3C7' };
    return { primary: '#EF4444', secondary: '#FEE2E2' };
  };

  const colors = getScoreColor();

  return {
    width: 160,
    height: 160,
    borderRadius: '50%',
    background: `conic-gradient(${colors.primary} ${score * 3.6}deg, ${colors.secondary} 0deg)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    animation: `${pulse} 3s ease-in-out infinite`,
    '&::before': {
      content: '""',
      position: 'absolute',
      width: 136,
      height: 136,
      borderRadius: '50%',
      background: '#fff',
    },
  };
});

const FeedbackCard = styled(Paper)(({ severity }) => {
  const severityConfig = {
    success: { bg: '#F0FDF4', border: '#BBF7D0', icon: '#166534' },
    warning: { bg: '#FEF3C7', border: '#FDE68A', icon: '#92400E' },
    error: { bg: '#FEE2E2', border: '#FECACA', icon: '#991B1B' },
    info: { bg: '#EFF6FF', border: '#BFDBFE', icon: '#1E40AF' },
  };

  const config = severityConfig[severity] || severityConfig.info;

  return {
    padding: '20px',
    borderRadius: 16,
    marginBottom: '16px',
    backgroundColor: config.bg,
    border: `2px solid ${config.border}`,
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateX(8px)',
      boxShadow: `0 4px 16px ${config.border}`,
    },
  };
});

const PremiumButton = styled(Button)(({ variant: buttonVariant = 'primary' }) => {
  const variants = {
    primary: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    danger: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
  };

  return {
    background: variants[buttonVariant] || variants.primary,
    color: '#ffffff',
    fontWeight: 700,
    borderRadius: 12,
    textTransform: 'none',
    padding: '12px 32px',
    boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.5)',
    },
  };
});

// Mock Data
const mockFeedback = [
  {
    id: 1,
    type: 'success',
    category: 'Technical Skills',
    title: 'Strong technical skills section',
    message: 'Your technical stack aligns well with current market demands.',
    details: 'Technologies like React, TypeScript, and Node.js are highly sought after. Keywords are well-placed and ATS-friendly.',
    priority: 'high',
    impact: '+15 points',
    suggestions: ['Add version numbers', 'Include certifications', 'Mention years of experience'],
  },
  {
    id: 2,
    type: 'warning',
    category: 'Work Experience',
    title: 'Add quantifiable achievements',
    message: 'Work experience descriptions could be more quantitative.',
    details: 'Use specific metrics, percentages, and concrete results to demonstrate impact.',
    priority: 'high',
    impact: '+20 points',
    suggestions: [
      'Add revenue impact percentages',
      'Include team size managed',
      'Specify performance improvements',
      'Show cost savings achieved',
    ],
  },
  {
    id: 3,
    type: 'error',
    category: 'Structure',
    title: 'Missing critical sections',
    message: 'Resume lacks important sections for ATS parsing.',
    details: 'Professional summary and education details are missing. These are critical for applicant tracking systems.',
    priority: 'critical',
    impact: '-25 points',
    suggestions: [
      'Add professional summary (3-4 lines)',
      'Include education section',
      'Add certifications if any',
      'Include contact information',
    ],
  },
  {
    id: 4,
    type: 'info',
    category: 'ATS Optimization',
    title: 'Good ATS compatibility',
    message: 'Resume structure is ATS-friendly.',
    details: 'Format is clean and parsable. Minor improvements recommended for optimal results.',
    priority: 'medium',
    impact: '+10 points',
    suggestions: ['Use standard section headings', 'Avoid tables and graphics', 'Keep formatting simple'],
  },
  {
    id: 5,
    type: 'warning',
    category: 'Keywords',
    title: 'Optimize keyword density',
    message: 'Some important industry keywords are missing.',
    details: 'Add relevant keywords for your target roles without keyword stuffing.',
    priority: 'high',
    impact: '+12 points',
    suggestions: ['Research job descriptions', 'Add industry buzzwords', 'Include soft skills'],
  },
];

const mockMetrics = [
  { label: 'Content Quality', score: 82, color: '#10B981', details: 'Strong content with room for quantification' },
  { label: 'ATS Compatibility', score: 85, color: '#3B82F6', details: 'Well-structured for ATS systems' },
  { label: 'Format & Design', score: 75, color: '#F59E0B', details: 'Clean design, could be more modern' },
  { label: 'Keyword Match', score: 70, color: '#8B5CF6', details: 'Good keywords, add more industry terms' },
  { label: 'Impact & Results', score: 68, color: '#EF4444', details: 'Needs more quantifiable achievements' },
  { label: 'Skills Section', score: 88, color: '#10B981', details: 'Comprehensive and well-organized' },
];

const industryBenchmarks = [
  { industry: 'Technology', avgScore: 78, yourScore: 82, color: '#3B82F6' },
  { industry: 'Finance', avgScore: 75, yourScore: 70, color: '#10B981' },
  { industry: 'Healthcare', avgScore: 72, yourScore: 68, color: '#F59E0B' },
  { industry: 'Marketing', avgScore: 76, yourScore: 75, color: '#8B5CF6' },
];

const skillGaps = [
  { skill: 'Cloud Computing', importance: 'High', hasIt: true, level: 'Advanced' },
  { skill: 'Machine Learning', importance: 'High', hasIt: false, level: 'Missing' },
  { skill: 'Agile Methodology', importance: 'Medium', hasIt: true, level: 'Intermediate' },
  { skill: 'DevOps', importance: 'High', hasIt: false, level: 'Missing' },
  { skill: 'Leadership', importance: 'Medium', hasIt: true, level: 'Advanced' },
];

// Main Component
export default function UltimateResumeScanner() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [overallScore, setOverallScore] = useState(78);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [compareDialogOpen, setCompareDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const fileInputRef = useRef(null);

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleFileSelect = useCallback((file) => {
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2),
        type: file.type,
        uploadedAt: new Date(),
      });
      setIsAnalyzing(true);
      
      // Simulate analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        showSnackbar('Resume analyzed successfully!', 'success');
      }, 2000);
    }
  }, [showSnackbar]);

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
    if (file && (file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      handleFileSelect(file);
    } else {
      showSnackbar('Please upload PDF or DOCX files only', 'error');
    }
  }, [handleFileSelect, showSnackbar]);

  const getScoreLabel = (score) => {
    if (score >= 90) return { label: 'Excellent', color: '#10B981' };
    if (score >= 75) return { label: 'Good', color: '#3B82F6' };
    if (score >= 60) return { label: 'Fair', color: '#F59E0B' };
    return { label: 'Needs Work', color: '#EF4444' };
  };

  const scoreLabel = getScoreLabel(overallScore);

  return (
    <GradientBackground>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}>
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Header */}
        <GlassCard sx={{ mb: 4, animation: `${fadeInUp} 0.6s ease-out` }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 88,
                    height: 88,
                    background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                    animation: `${float} 3s ease-in-out infinite`,
                    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)',
                  }}
                >
                  <AutoFixHigh sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#1E293B', mb: 1 }}>
                    IRS Resume Scanner Pro
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
                    Get instant AI-powered feedback, IRS optimization, and actionable insights
                  </Typography>
                </Box>
              </Box>

              <Stack direction="row" spacing={2}>
                <Tooltip title="Compare with Industry">
                  <IconButton
                    onClick={() => setCompareDialogOpen(true)}
                    sx={{
                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                      '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.2)' },
                    }}
                  >
                    <CompareArrows />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download Report">
                  <IconButton
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.2)' },
                    }}
                  >
                    <Download />
                  </IconButton>
                </Tooltip>
                <PremiumButton startIcon={<Refresh />} onClick={() => showSnackbar('Refreshing analysis...', 'info')}>
                  Re-Analyze
                </PremiumButton>
              </Stack>
            </Box>
          </CardContent>
        </GlassCard>

        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12} lg={8}>
            <GlassCard>
              <CardContent sx={{ p: 4 }}>
                {/* Upload Section */}
                {!uploadedFile ? (
                  <Box>
                    <Typography variant="h6" sx={{ mb: 3, fontWeight: 800, color: '#1E293B' }}>
                      Upload Your Resume
                    </Typography>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx"
                      style={{ display: 'none' }}
                      onChange={(e) => handleFileSelect(e.target.files[0])}
                    />
                    <UploadZone
                      isDragging={isDragging}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Box sx={{ position: 'relative', zIndex: 1 }}>
                        <Avatar
                          sx={{
                            width: 100,
                            height: 100,
                            mx: 'auto',
                            mb: 3,
                            background: 'linear-gradient(135deg, #DBEAFE 0%, #93C5FD 100%)',
                            border: '4px solid #BFDBFE',
                          }}
                        >
                          <CloudUpload sx={{ fontSize: 56, color: '#2563EB' }} />
                        </Avatar>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#1E293B', mb: 1 }}>
                          Drop your resume here
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                          or click to browse files
                        </Typography>
                        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 2 }}>
                          <Chip label="PDF" sx={{ bgcolor: '#fff', fontWeight: 700, border: '2px solid #BFDBFE' }} />
                          <Chip label="DOCX" sx={{ bgcolor: '#fff', fontWeight: 700, border: '2px solid #BFDBFE' }} />
                          <Chip label="Max 5MB" sx={{ bgcolor: '#fff', fontWeight: 700, border: '2px solid #BFDBFE' }} />
                        </Stack>
                        <Typography variant="caption" color="text.secondary">
                          Secure and confidential • Your data is encrypted
                        </Typography>
                      </Box>
                    </UploadZone>
                  </Box>
                ) : (
                  <Box>
                    {/* Uploaded File Display */}
                    <Box sx={{ mb: 4 }}>
                      <Typography variant="h6" sx={{ mb: 2, fontWeight: 800 }}>
                        Uploaded Resume
                      </Typography>
                      <Paper
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          border: '2px solid #E5E7EB',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          bgcolor: '#F9FAFB',
                        }}
                      >
                        <Avatar sx={{ width: 64, height: 64, bgcolor: '#FEE2E2' }}>
                          <InsertDriveFile sx={{ fontSize: 32, color: '#DC2626' }} />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {uploadedFile.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {uploadedFile.size} MB • Uploaded {uploadedFile.uploadedAt.toLocaleTimeString()}
                          </Typography>
                        </Box>
                        <Stack direction="row" spacing={1}>
                          {isAnalyzing ? (
                            <Chip
                              icon={<CircularProgress size={16} />}
                              label="Analyzing..."
                              sx={{ bgcolor: '#FEF3C7', color: '#92400E', fontWeight: 700 }}
                            />
                          ) : (
                            <Chip
                              icon={<CheckCircle />}
                              label="Analyzed"
                              sx={{ bgcolor: '#DCFCE7', color: '#166534', fontWeight: 700 }}
                            />
                          )}
                          <IconButton size="small" onClick={() => setUploadedFile(null)}>
                            <Delete />
                          </IconButton>
                        </Stack>
                      </Paper>
                    </Box>

                    <Divider sx={{ my: 4 }} />

                    {/* Tabs */}
                    <Tabs
                      value={selectedTab}
                      onChange={(e, newValue) => setSelectedTab(newValue)}
                      variant="scrollable"
                      scrollButtons="auto"
                      sx={{
                        mb: 3,
                        '& .MuiTab-root': {
                          textTransform: 'none',
                          fontWeight: 700,
                          fontSize: '1rem',
                        },
                      }}
                    >
                      <Tab label="Feedback" />
                      <Tab label="Metrics" />
                      <Tab label="Skill Gap" />
                      <Tab label="Optimization" />
                    </Tabs>

                    {/* Feedback Tab */}
                    {selectedTab === 0 && (
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                          <Typography variant="h6" sx={{ fontWeight: 800 }}>
                            Analysis Results
                          </Typography>
                          <Chip
                            icon={<CheckCircle />}
                            label={`${mockFeedback.length} Issues Found`}
                            sx={{ bgcolor: '#DBEAFE', color: '#1E40AF', fontWeight: 700 }}
                          />
                        </Box>

                        {mockFeedback.map((feedback) => (
                          <FeedbackCard key={feedback.id} severity={feedback.type}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                              <Avatar
                                sx={{
                                  bgcolor: feedback.type === 'success' ? '#DCFCE7' :
                                           feedback.type === 'warning' ? '#FEF3C7' :
                                           feedback.type === 'error' ? '#FEE2E2' : '#DBEAFE',
                                  width: 56,
                                  height: 56,
                                }}
                              >
                                {feedback.type === 'success' && <CheckCircle sx={{ color: '#166534', fontSize: 28 }} />}
                                {feedback.type === 'warning' && <WarningAmber sx={{ color: '#92400E', fontSize: 28 }} />}
                                {feedback.type === 'error' && <ErrorIcon sx={{ color: '#991B1B', fontSize: 28 }} />}
                                {feedback.type === 'info' && <Info sx={{ color: '#1E40AF', fontSize: 28 }} />}
                              </Avatar>
                              <Box sx={{ flex: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                                  <Box>
                                    <Chip
                                      label={feedback.category}
                                      size="small"
                                      sx={{ mb: 1, fontWeight: 600, fontSize: '0.75rem' }}
                                    />
                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
                                      {feedback.title}
                                    </Typography>
                                  </Box>
                                  <Chip
                                    label={feedback.impact}
                                    size="small"
                                    sx={{
                                      bgcolor: feedback.impact.includes('+') ? '#DCFCE7' : '#FEE2E2',
                                      color: feedback.impact.includes('+') ? '#166534' : '#991B1B',
                                      fontWeight: 700,
                                    }}
                                  />
                                </Box>
                                <Typography variant="body1" sx={{ mb: 1, fontWeight: 600 }}>
                                  {feedback.message}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                  {feedback.details}
                                </Typography>

                                <Accordion sx={{ bgcolor: 'transparent', boxShadow: 'none' }}>
                                  <AccordionSummary expandIcon={<ExpandMore />}>
                                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                      View Suggestions ({feedback.suggestions.length})
                                    </Typography>
                                  </AccordionSummary>
                                  <AccordionDetails>
                                    <List dense>
                                      {feedback.suggestions.map((suggestion, idx) => (
                                        <ListItem key={idx}>
                                          <ListItemIcon>
                                            <Lightbulb sx={{ fontSize: 20, color: '#F59E0B' }} />
                                          </ListItemIcon>
                                          <ListItemText primary={suggestion} />
                                        </ListItem>
                                      ))}
                                    </List>
                                  </AccordionDetails>
                                </Accordion>
                              </Box>
                            </Box>
                          </FeedbackCard>
                        ))}
                      </Box>
                    )}

                    {/* Metrics Tab */}
                    {selectedTab === 1 && (
                      <Box>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 800 }}>
                          Detailed Score Breakdown
                        </Typography>
                        <Grid container spacing={3}>
                          {mockMetrics.map((metric, idx) => (
                            <Grid item xs={12} md={6} key={idx}>
                              <Paper sx={{ p: 3, borderRadius: 3, border: '2px solid #E5E7EB' }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                                    {metric.label}
                                  </Typography>
                                  <Typography variant="h6" sx={{ fontWeight: 900, color: metric.color }}>
                                    {metric.score}%
                                  </Typography>
                                </Box>
                                <LinearProgress
                                  variant="determinate"
                                  value={metric.score}
                                  sx={{
                                    height: 10,
                                    borderRadius: 5,
                                    mb: 2,
                                    bgcolor: '#E5E7EB',
                                    '& .MuiLinearProgress-bar': {
                                      bgcolor: metric.color,
                                      borderRadius: 5,
                                    },
                                  }}
                                />
                                <Typography variant="body2" color="text.secondary">
                                  {metric.details}
                                </Typography>
                              </Paper>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {/* Skill Gap Tab */}
                    {selectedTab === 2 && (
                      <Box>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 800 }}>
                          Skill Gap Analysis
                        </Typography>
                        <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                          <Table>
                            <TableHead>
                              <TableRow sx={{ bgcolor: '#F9FAFB' }}>
                                <TableCell sx={{ fontWeight: 700 }}>Skill</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Importance</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Level</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {skillGaps.map((skill, idx) => (
                                <TableRow key={idx} hover>
                                  <TableCell sx={{ fontWeight: 600 }}>{skill.skill}</TableCell>
                                  <TableCell>
                                    <Chip
                                      label={skill.importance}
                                      size="small"
                                      color={skill.importance === 'High' ? 'error' : 'warning'}
                                      sx={{ fontWeight: 600 }}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    {skill.hasIt ? (
                                      <CheckCircle sx={{ color: '#10B981' }} />
                                    ) : (
                                      <ErrorIcon sx={{ color: '#EF4444' }} />
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={skill.level}
                                      size="small"
                                      sx={{
                                        bgcolor: skill.level === 'Advanced' ? '#DCFCE7' :
                                                skill.level === 'Intermediate' ? '#FEF3C7' : '#FEE2E2',
                                        color: skill.level === 'Advanced' ? '#166534' :
                                               skill.level === 'Intermediate' ? '#92400E' : '#991B1B',
                                        fontWeight: 700,
                                      }}
                                    />
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Box>
                    )}

                    {/* Optimization Tab */}
                    {selectedTab === 3 && (
                      <Box>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 800 }}>
                          AI-Powered Optimization Tips
                        </Typography>
                        <Grid container spacing={2}>
                          {[
                            { icon: <TrendingUp />, title: 'Add Metrics', desc: 'Include 5+ quantifiable achievements', priority: 'High' },
                            { icon: <AutoAwesome />, title: 'Use Action Verbs', desc: 'Start bullets with strong verbs', priority: 'Medium' },
                            { icon: <Search />, title: 'Keyword Optimize', desc: 'Add 10+ relevant keywords', priority: 'High' },
                            { icon: <FormatAlignLeft />, title: 'Format Consistency', desc: 'Ensure uniform styling', priority: 'Low' },
                          ].map((tip, idx) => (
                            <Grid item xs={12} sm={6} key={idx}>
                              <Paper sx={{ p: 3, borderRadius: 3, border: '2px solid #E5E7EB' }}>
                                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                  <Avatar sx={{ bgcolor: '#DBEAFE' }}>
                                    {tip.icon}
                                  </Avatar>
                                  <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.5 }}>
                                      {tip.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                      {tip.desc}
                                    </Typography>
                                  </Box>
                                </Box>
                                <Chip
                                  label={`${tip.priority} Priority`}
                                  size="small"
                                  color={tip.priority === 'High' ? 'error' : tip.priority === 'Medium' ? 'warning' : 'default'}
                                  sx={{ fontWeight: 700 }}
                                />
                              </Paper>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {/* Action Buttons */}
                    <Box sx={{ mt: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                      <PremiumButton variant="primary" startIcon={<Download />}>
                        Download Full Report
                      </PremiumButton>
                      <PremiumButton variant="success" startIcon={<AutoFixHigh />}>
                        Auto-Optimize
                      </PremiumButton>
                      <Button
                        variant="outlined"
                        startIcon={<Share />}
                        sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2 }}
                      >
                        Share Results
                      </Button>
                    </Box>
                  </Box>
                )}
              </CardContent>
            </GlassCard>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} lg={4}>
            {/* Score Card */}
            <GlassCard sx={{ mb: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <ScoreCircle score={overallScore}>
                    <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                      <Typography variant="h2" sx={{ fontWeight: 900, color: scoreLabel.color }}>
                        {overallScore}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Overall Score
                      </Typography>
                    </Box>
                  </ScoreCircle>

                  <Chip
                    label={scoreLabel.label}
                    sx={{
                      mt: 3,
                      bgcolor: `${scoreLabel.color}20`,
                      color: scoreLabel.color,
                      fontWeight: 700,
                      fontSize: '1rem',
                      px: 3,
                      py: 2.5,
                    }}
                  />
                </Box>

                <Divider sx={{ my: 3 }} />

                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2 }}>
                  Quick Metrics
                </Typography>

                {mockMetrics.slice(0, 4).map((metric, idx) => (
                  <Box key={idx} sx={{ mb: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {metric.label}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: metric.color }}>
                        {metric.score}%
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={metric.score}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: '#E5E7EB',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: metric.color,
                          borderRadius: 4,
                        },
                      }}
                    />
                  </Box>
                ))}
              </CardContent>
            </GlassCard>

            {/* Quick Stats */}
            <GlassCard>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 800 }}>
                  Quick Stats
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Paper
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: '#F9FAFB',
                        border: '2px solid #E5E7EB',
                      }}
                    >
                      <Avatar sx={{ width: 56, height: 56, mx: 'auto', mb: 1.5, bgcolor: '#DBEAFE' }}>
                        <TrendingUp sx={{ fontSize: 28, color: '#2563EB' }} />
                      </Avatar>
                      <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                        425
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Keywords
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper
                      sx={{
                        p: 2,
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: '#F9FAFB',
                        border: '2px solid #E5E7EB',
                      }}
                    >
                      <Avatar sx={{ width: 56, height: 56, mx: 'auto', mb: 1.5, bgcolor: '#DCFCE7' }}>
                        <CheckCircle sx={{ fontSize: 28, color: '#16A34A' }} />
                      </Avatar>
                      <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5 }}>
                        8/10
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        Sections
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
                  <AlertTitle sx={{ fontWeight: 800 }}>💡 Pro Tip</AlertTitle>
                  <Typography variant="body2">
                    Add 3-5 quantifiable achievements to each role to improve your score by 15+ points
                  </Typography>
                </Alert>
              </CardContent>
            </GlassCard>
          </Grid>
        </Grid>

        {/* Industry Comparison Dialog */}
        <Dialog
          open={compareDialogOpen}
          onClose={() => setCompareDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Industry Benchmark Comparison
              </Typography>
              <IconButton onClick={() => setCompareDialogOpen(false)}>
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              See how your resume compares to industry standards
            </Typography>

            <Grid container spacing={2}>
              {industryBenchmarks.map((benchmark, idx) => (
                <Grid item xs={12} sm={6} key={idx}>
                  <Paper sx={{ p: 3, borderRadius: 3, border: '2px solid #E5E7EB' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                      {benchmark.industry}
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">Industry Avg</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {benchmark.avgScore}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={benchmark.avgScore}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: '#E5E7EB',
                          '& .MuiLinearProgress-bar': { bgcolor: '#9CA3AF', borderRadius: 4 },
                        }}
                      />
                    </Box>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2">Your Score</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: benchmark.color }}>
                          {benchmark.yourScore}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={benchmark.yourScore}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: '#E5E7EB',
                          '& .MuiLinearProgress-bar': { bgcolor: benchmark.color, borderRadius: 4 },
                        }}
                      />
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setCompareDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </GradientBackground>
  );
}