import React, { Suspense, lazy, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  LinearProgress,
  Card,
  CardContent,
  Avatar,
  Divider,
  Chip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
  Badge,
  AvatarGroup,
  Stack,
  Alert,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  Rating,
  Stepper,
  Step,
  StepLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  TrendingUp,
  Send as SendIcon,
  VideoCall as VideoCallIcon,
  ThumbUp as ThumbUpIcon,
  BookmarkBorder as BookmarkIcon,
  Bookmark as BookmarkFilledIcon,
  Engineering as EngineeringIcon,
  Description as DescriptionIcon,
  Timeline as TimelineIcon,
  AccountCircle as AccountCircleIcon,
  OpenInNew as OpenInNewIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
  Group as GroupIcon,
  CheckCircle as CheckCircleIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  AttachMoney as MoneyIcon,
  Speed as SpeedIcon,
  EmojiEvents as TrophyIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Share as ShareIcon,
  GetApp as DownloadIcon,
  EditNote as EditIcon,
  Psychology as AIIcon,
  AutoAwesome as SparkleIcon,
  Lightbulb as IdeaIcon,
  RocketLaunch as RocketIcon,
  ExpandMore as ExpandMoreIcon,
  ChatBubble as ChatIcon,
  Assessment as AssessmentIcon,
  LocalLibrary as CourseIcon,
  WorkspacePremium as CertificateIcon,
  ContactMail as NetworkIcon,
  Campaign as CampaignIcon,
  Stars as StarsIcon,
  Verified as VerifiedIcon,
  InsertChart as ChartIcon,
  AutoGraph as GraphIcon,
  Whatshot as FireIcon,
  Bolt as BoltIcon,
  ElectricBolt as LightningIcon,
  EmojiObjects as BulbIcon,
  Diamond as DiamondIcon,
  LocalFireDepartment as HotIcon,
} from '@mui/icons-material';

// Lazy load chart components
const CareerGrowthChart = lazy(() => import('./CareerGrowthChart'));
const ApplicationFunnelChart = lazy(() => import('./Applicationfunnel'));
const SkillRadarChart = lazy(() => import('./SkillGrowthRadar'));

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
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
const GradientBox = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #f5f7fa 0%, #e8eef5 50%, #f0f4f8 100%)',
  minHeight: '100vh',
  padding: theme.spacing(3),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '300px',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
    borderRadius: '0 0 50% 50%',
    zIndex: 0,
  }
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: 20,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  padding: theme.spacing(3),
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.12)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
    transition: 'left 0.5s',
  },
  '&:hover::before': {
    left: '100%',
  }
}));

const StatCard = styled(GlassCard)(({ theme, gradient }) => ({
  minWidth: 280,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: gradient || 'rgba(255, 255, 255, 0.95)',
  animation: `${fadeIn} 0.6s ease-out`,
}));

const HeroCard = styled(GlassCard)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  padding: theme.spacing(5),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-50%',
    right: '-50%',
    width: '200%',
    height: '200%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    animation: `${float} 6s ease-in-out infinite`,
  }
}));

const AIBadge = styled(Chip)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  fontWeight: 700,
  padding: '4px 8px',
  height: 'auto',
  '& .MuiChip-icon': {
    color: '#fff',
  },
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const JobMatchCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  border: '2px solid rgba(102, 126, 234, 0.1)',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'visible',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 40px rgba(102, 126, 234, 0.2)',
    borderColor: 'rgba(102, 126, 234, 0.3)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -2,
    left: -2,
    right: -2,
    bottom: -2,
    background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
    borderRadius: 16,
    opacity: 0,
    transition: 'opacity 0.3s ease',
    zIndex: -1,
  },
  '&:hover::before': {
    opacity: 0.5,
  }
}));

const InterviewCard = styled(Card)(({ theme, variant = 'primary' }) => {
  const gradients = {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    warning: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    info: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  };

  return {
    borderRadius: 20,
    background: gradients[variant],
    color: '#fff',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateY(-8px) scale(1.02)',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.25)',
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)',
      pointerEvents: 'none',
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      top: '-50%',
      left: '-50%',
      width: '200%',
      height: '200%',
      background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
      animation: `${float} 8s ease-in-out infinite`,
    }
  };
});

const SkillChip = styled(Chip)(({ theme, level = 'beginner' }) => {
  const colors = {
    beginner: { bg: '#e0f2fe', color: '#0369a1' },
    intermediate: { bg: '#fef3c7', color: '#b45309' },
    advanced: { bg: '#dcfce7', color: '#15803d' },
    expert: { bg: '#f3e8ff', color: '#7c3aed' },
  };

  return {
    backgroundColor: colors[level].bg,
    color: colors[level].color,
    fontWeight: 700,
    borderRadius: 12,
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'scale(1.05)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    }
  };
});

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: 12,
  borderRadius: 6,
  backgroundColor: 'rgba(0,0,0,0.08)',
  '& .MuiLinearProgress-bar': {
    borderRadius: 6,
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

const ActionButton = styled(Button)(({ theme, variant = 'primary' }) => ({
  borderRadius: 12,
  textTransform: 'none',
  fontWeight: 700,
  padding: '12px 24px',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 0,
    height: 0,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.3)',
    transform: 'translate(-50%, -50%)',
    transition: 'width 0.6s, height 0.6s',
  },
  '&:hover::before': {
    width: '300px',
    height: '300px',
  }
}));

// Mock user context
const mockUserContext = {
  savedJobs: [],
  addSavedJob: (job) => console.log('Saving job:', job),
  removeSavedJob: (job) => console.log('Removing job:', job),
  isJobSaved: (job) => false,
};

// AI-Powered Job Match Component
const AIJobMatch = ({ job, index }) => {
  const [saved, setSaved] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleSave = () => setSaved(!saved);

  return (
    <JobMatchCard sx={{ mb: 3 }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
            <Avatar
              src={job.companyLogo}
              sx={{
                width: 64,
                height: 64,
                border: '2px solid rgba(102, 126, 234, 0.2)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            >
              <BusinessIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {job.position}
                </Typography>
                {job.featured && (
                  <Chip
                    icon={<FireIcon />}
                    label="Hot"
                    size="small"
                    sx={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      color: '#fff',
                      fontWeight: 700,
                    }}
                  />
                )}
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                {job.company}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocationIcon sx={{ fontSize: '1rem', color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                    {job.location}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <TimeIcon sx={{ fontSize: '1rem', color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                    {job.postedTime}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <WorkIcon sx={{ fontSize: '1rem', color: 'text.secondary' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                    {job.type}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
            <AIBadge
              icon={<SparkleIcon />}
              label={`${job.aiMatchScore}% AI Match`}
              size="small"
            />
            <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
              {job.salary}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
            {job.description}
          </Typography>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, mb: 1, display: 'block' }}>
            Required Skills
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {job.skills.map((skill, idx) => (
              <SkillChip
                key={idx}
                label={skill.name}
                size="small"
                level={skill.level}
              />
            ))}
          </Box>
        </Box>

        <Box sx={{ mb: 2, p: 2, bgcolor: 'rgba(102, 126, 234, 0.05)', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <AIIcon sx={{ color: '#667eea', fontSize: '1.2rem' }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#667eea' }}>
              IRS Insights
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
            {job.aiInsight}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <ActionButton
            variant="contained"
            fullWidth
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)',
              }
            }}
          >
            Quick Apply
          </ActionButton>
          <Tooltip title={saved ? "Saved" : "Save Job"}>
            <IconButton
              onClick={handleSave}
              sx={{
                border: '2px solid',
                borderColor: saved ? '#16a34a' : 'rgba(0,0,0,0.12)',
                bgcolor: saved ? '#dcfce7' : 'transparent',
                '&:hover': {
                  bgcolor: saved ? '#bbf7d0' : 'rgba(0,0,0,0.04)',
                }
              }}
            >
              {saved ? <BookmarkFilledIcon sx={{ color: '#16a34a' }} /> : <BookmarkIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Share">
            <IconButton sx={{ border: '2px solid rgba(0,0,0,0.12)' }}>
              <ShareIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </JobMatchCard>
  );
};

// AI Interview Coach Component
const AIInterviewCoach = ({ interview, variant }) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [prepDialogOpen, setPrepDialogOpen] = useState(false);

  return (
    <>
      <InterviewCard variant={variant}>
        <CardContent sx={{ position: 'relative', zIndex: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  border: '3px solid rgba(255,255,255,0.3)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                }}
              >
                <BusinessIcon />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', mb: 0.5 }}>
                  {interview.company}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                  {interview.position}
                </Typography>
              </Box>
            </Box>
            <Chip
              label={interview.status}
              size="small"
              sx={{
                bgcolor: 'rgba(255,255,255,0.25)',
                color: '#fff',
                fontWeight: 700,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            />
          </Box>

          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 3, 
            mb: 2,
            p: 2,
            bgcolor: 'rgba(255,255,255,0.15)',
            borderRadius: 2,
            backdropFilter: 'blur(10px)',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', color: '#fff' }}>
              <CalendarIcon sx={{ fontSize: '1.1rem', mr: 1 }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.date}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', color: '#fff' }}>
              <TimeIcon sx={{ fontSize: '1.1rem', mr: 1 }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.time}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', color: '#fff' }}>
              <GroupIcon sx={{ fontSize: '1.1rem', mr: 1 }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{interview.interviewers}</Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 2, p: 2, bgcolor: 'rgba(255,255,255,0.15)', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <AIIcon sx={{ color: '#fff' }} />
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#fff' }}>
                IRS Preparation Score
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ flex: 1 }}>
                <ProgressBar variant="determinate" value={interview.prepScore} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {interview.prepScore}%
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <ActionButton
              variant="contained"
              fullWidth
              onClick={() => setPrepDialogOpen(true)}
              sx={{
                bgcolor: '#fff',
                color: '#667eea',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                }
              }}
            >
              IRS Practice Interview
            </ActionButton>
            <ActionButton
              variant="outlined"
              onClick={() => setDialogOpen(true)}
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
                color: '#fff',
                '&:hover': {
                  borderColor: '#fff',
                  bgcolor: 'rgba(255,255,255,0.1)',
                }
              }}
            >
              Details
            </ActionButton>
          </Box>
        </CardContent>
      </InterviewCard>

      {/* Interview Prep Dialog */}
      <Dialog open={prepDialogOpen} onClose={() => setPrepDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 1 }}>
          <AIIcon sx={{ color: '#667eea' }} />
          AI Interview Preparation
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Alert severity="info" sx={{ mb: 3 }}>
              Our AI will simulate a real interview based on the job requirements and your profile
            </Alert>

            <Stepper activeStep={0} sx={{ mb: 4 }}>
              <Step>
                <StepLabel>Company Research</StepLabel>
              </Step>
              <Step>
                <StepLabel>Technical Questions</StepLabel>
              </Step>
              <Step>
                <StepLabel>Behavioral Questions</StepLabel>
              </Step>
              <Step>
                <StepLabel>Mock Interview</StepLabel>
              </Step>
            </Stepper>

            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Recommended Preparation Topics:
            </Typography>
            <List>
              {[
                'Company culture and values',
                'Recent company news and products',
                'Technical skills assessment',
                'System design scenarios',
                'Behavioral interview questions',
              ].map((topic, idx) => (
                <ListItem key={idx}>
                  <ListItemIcon>
                    <CheckCircleIcon sx={{ color: '#10b981' }} />
                  </ListItemIcon>
                  <ListItemText primary={topic} />
                </ListItem>
              ))}
            </List>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setPrepDialogOpen(false)} sx={{ textTransform: 'none', fontWeight: 600 }}>
            Later
          </Button>
          <Button
            variant="contained"
            sx={{
              textTransform: 'none',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            Start AI Practice
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// Skill Assessment Component
const SkillAssessment = ({ skill, progress, recommendation }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Accordion 
      expanded={expanded} 
      onChange={() => setExpanded(!expanded)}
      sx={{ 
        mb: 2, 
        borderRadius: 2,
        '&:before': { display: 'none' },
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Box sx={{ width: '100%', pr: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              {skill.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Rating value={skill.level} readOnly size="small" />
              <Chip 
                label={`${progress}%`} 
                size="small"
                sx={{ 
                  bgcolor: progress >= 80 ? '#dcfce7' : progress >= 60 ? '#fef3c7' : '#fee2e2',
                  color: progress >= 80 ? '#15803d' : progress >= 60 ? '#b45309' : '#dc2626',
                  fontWeight: 700,
                }}
              />
            </Box>
          </Box>
          <ProgressBar variant="determinate" value={progress} />
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ pt: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {recommendation}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="contained"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              Take Assessment
            </Button>
            <Button
              size="small"
              variant="outlined"
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              View Courses
            </Button>
          </Box>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};

// Main Dashboard Component
export default function AIJobPortalDashboard() {
  const [activeTab, setActiveTab] = useState(0);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Mock data
  const stats = [
    { 
      title: "IRS Match Score", 
      value: "94/100", 
      change: 12, 
      icon: SparkleIcon, 
      color: "#667eea",
      description: "Your profile strength",
      gradient: "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)"
    },
    { 
      title: "Active Applications", 
      value: "28", 
      change: 8, 
      icon: SendIcon, 
      color: "#10b981",
      description: "In progress",
      gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%)"
    },
    { 
      title: "Interview Invites", 
      value: "12", 
      change: 15, 
      icon: VideoCallIcon, 
      color: "#f59e0b",
      description: "This month",
      gradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%)"
    },
    { 
      title: "Response Rate", 
      value: "76%", 
      change: 22, 
      icon: ThumbUpIcon, 
      color: "#ec4899",
      description: "Above average",
      gradient: "linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(219, 39, 119, 0.1) 100%)"
    },
    { 
      title: "Skill Endorsements", 
      value: "142", 
      change: 18, 
      icon: VerifiedIcon, 
      color: "#8b5cf6",
      description: "From recruiters",
      gradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%)"
    },
    { 
      title: "Network Reach", 
      value: "8.5K", 
      change: 35, 
      icon: NetworkIcon, 
      color: "#06b6d4",
      description: "Potential connections",
      gradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(8, 145, 178, 0.1) 100%)"
    },
  ];

  const jobMatches = [
    {
      position: "Senior AI Engineer",
      company: "Google",
      companyLogo: "/google.png",
      location: "Mountain View, CA",
      salary: "$180K - $250K",
      type: "Full-time",
      postedTime: "2 hours ago",
      aiMatchScore: 96,
      featured: true,
      description: "Lead AI initiatives and develop cutting-edge machine learning solutions for Google's products.",
      skills: [
        { name: "Python", level: "expert" },
        { name: "TensorFlow", level: "advanced" },
        { name: "ML Algorithms", level: "expert" },
        { name: "PyTorch", level: "advanced" },
      ],
      aiInsight: "Exceptional match! Your ML expertise and previous experience in scalable systems align perfectly. Google values your background in NLP projects."
    },
    {
      position: "Full Stack Developer",
      company: "Microsoft",
      location: "Redmond, WA",
      salary: "$150K - $200K",
      type: "Full-time",
      postedTime: "5 hours ago",
      aiMatchScore: 92,
      featured: true,
      description: "Build cloud-native applications and contribute to Azure's next-generation platform.",
      skills: [
        { name: "React", level: "expert" },
        { name: "Node.js", level: "advanced" },
        { name: "Azure", level: "intermediate" },
        { name: "TypeScript", level: "advanced" },
      ],
      aiInsight: "Strong match! Your full-stack experience and cloud knowledge are exactly what they're seeking. Consider highlighting your Azure certifications."
    },
    {
      position: "Senior Frontend Architect",
      company: "Apple",
      location: "Cupertino, CA",
      salary: "$170K - $230K",
      type: "Full-time",
      postedTime: "1 day ago",
      aiMatchScore: 89,
      featured: false,
      description: "Design and implement scalable frontend architectures for Apple's flagship applications.",
      skills: [
        { name: "React", level: "expert" },
        { name: "Swift UI", level: "intermediate" },
        { name: "System Design", level: "advanced" },
        { name: "Performance", level: "expert" },
      ],
      aiInsight: "Good match! Your frontend expertise stands out. Apple particularly values your experience with performance optimization and design systems."
    },
  ];

  const upcomingInterviews = [
    {
      company: "Amazon",
      position: "Senior SDE",
      date: "Tomorrow",
      time: "10:00 AM PST",
      interviewers: "3 Engineers",
      status: "Confirmed",
      prepScore: 85,
    },
    {
      company: "Meta",
      position: "Tech Lead",
      date: "Dec 28",
      time: "2:30 PM PST",
      interviewers: "2 Managers",
      status: "Scheduled",
      prepScore: 72,
    },
    {
      company: "Netflix",
      position: "Principal Engineer",
      date: "Dec 30",
      time: "11:00 AM PST",
      interviewers: "4 Engineers",
      status: "Pending",
      prepScore: 68,
    },
  ];

  const skillsData = [
    {
      name: "Machine Learning",
      level: 5,
      progress: 92,
      recommendation: "Take advanced ML certification to boost your profile. Focus on deep learning and neural networks."
    },
    {
      name: "React & Frontend",
      level: 5,
      progress: 95,
      recommendation: "You're at expert level! Share your knowledge through blog posts or mentoring to stand out."
    },
    {
      name: "System Design",
      level: 4,
      progress: 78,
      recommendation: "Complete system design interview course. Practice with real-world architecture problems."
    },
    {
      name: "Cloud Architecture",
      level: 4,
      progress: 82,
      recommendation: "AWS Solutions Architect certification would significantly boost your market value."
    },
  ];

  return (
    <GradientBox>
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 1600, mx: 'auto' }}>
        {/* Top Navigation Bar */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 3,
          p: 2,
          bgcolor: 'rgba(255,255,255,0.95)',
          borderRadius: 3,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ width: 48, height: 48, bgcolor: '#667eea' }}>
              <AccountCircleIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Ranga Kumar
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                Senior Software Engineer
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Notifications">
              <IconButton onClick={() => setNotificationOpen(true)}>
                <Badge badgeContent={5} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>
            <Tooltip title="Settings">
              <IconButton>
                <SettingsIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Hero Section */}
        <HeroCard sx={{ mb: 4, position: 'relative', zIndex: 1 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <SparkleIcon sx={{ fontSize: '2rem' }} />
                <Typography variant="h3" sx={{ fontWeight: 800 }}>
                  Welcome back, Ranga Kumar! 🚀
                </Typography>
              </Box>
              <Typography variant="h6" sx={{ opacity: 0.95, fontWeight: 500, mb: 3 }}>
                Your IRS-powered career assistant has found <strong>28 new matches</strong> and <strong>5 interview invitations</strong> today
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <ActionButton
                  variant="contained"
                  size="large"
                  startIcon={<SearchIcon />}
                  sx={{
                    bgcolor: '#fff',
                    color: '#667eea',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' }
                  }}
                >
                  Find Perfect Jobs
                </ActionButton>
                <ActionButton
                  variant="outlined"
                  size="large"
                  startIcon={<RocketIcon />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: '#fff',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.1)',
                    }
                  }}
                >
                  AI Resume Builder
                </ActionButton>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                bgcolor: 'rgba(255,255,255,0.15)', 
                p: 3, 
                borderRadius: 3,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}>
                <Typography variant="subtitle2" sx={{ mb: 2, opacity: 0.9, fontWeight: 600 }}>
                  Quick Stats Today
                </Typography>
                {[
                  { label: "Profile Views", value: "+124" },
                  { label: "New Messages", value: "8" },
                  { label: "Skill Matches", value: "96%" },
                ].map((stat, idx) => (
                  <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {stat.label}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </HeroCard>

        {/* Stats Carousel */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#1e293b' }}>
            Your Career Dashboard
          </Typography>
          <Box sx={{ 
            display: 'flex',
            gap: 3,
            overflowX: 'auto',
            pb: 2,
            '::-webkit-scrollbar': { height: 8 },
            '::-webkit-scrollbar-track': {
              backgroundColor: 'rgba(0,0,0,0.05)',
              borderRadius: 4,
            },
            '::-webkit-scrollbar-thumb': {
              backgroundColor: 'rgba(102, 126, 234, 0.3)',
              borderRadius: 4,
              '&:hover': {
                backgroundColor: 'rgba(102, 126, 234, 0.5)',
              },
            }
          }}>
            {stats.map((stat, index) => (
              <StatCard key={stat.title} gradient={stat.gradient}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                      {stat.description}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: `${stat.color}15`,
                      color: stat.color,
                    }}
                  >
                    <stat.icon sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
                  <TrendingUp sx={{ color: '#10b981', mr: 0.5, fontSize: '1.2rem' }} />
                  <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 700 }}>
                    +{stat.change}% vs last month
                  </Typography>
                </Box>
              </StatCard>
            ))}
          </Box>
        </Box>

        {/* Main Content Grid */}
        <Grid container spacing={3}>
          {/* Left Column - Job Matches & Interviews */}
          <Grid item xs={12} lg={8}>
            <Box sx={{ display: 'grid', gap: 3 }}>
              {/* AI Job Matches */}
              <GlassCard>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <SparkleIcon sx={{ color: '#667eea', fontSize: '1.8rem' }} />
                      <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        IRS-Powered Job Matches
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                      Personalized recommendations based on your skills and preferences
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="Filter">
                      <IconButton>
                        <FilterIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Refresh">
                      <IconButton>
                        <SparkleIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>

                <Box>
                  {jobMatches.map((job, index) => (
                    <AIJobMatch key={index} job={job} index={index} />
                  ))}
                </Box>

                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 2,
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: 2,
                    py: 1.5,
                    borderColor: '#667eea',
                    color: '#667eea',
                    '&:hover': {
                      borderColor: '#5568d3',
                      bgcolor: 'rgba(102, 126, 234, 0.05)',
                    }
                  }}
                >
                  View All Matches (156)
                </Button>
              </GlassCard>

              {/* Upcoming Interviews with AI Coach */}
              <GlassCard>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <VideoCallIcon sx={{ color: '#667eea', fontSize: '1.8rem' }} />
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    Upcoming Interviews & IRS Coach
                  </Typography>
                </Box>
                <Grid container spacing={2}>
                  {upcomingInterviews.map((interview, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <AIInterviewCoach 
                        interview={interview} 
                        variant={index === 0 ? 'primary' : index === 1 ? 'success' : 'warning'}
                      />
                    </Grid>
                  ))}
                </Grid>
              </GlassCard>

              {/* Career Analytics */}
              <GlassCard>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                  Career Growth Analytics
                </Typography>
                <Tabs 
                  value={activeTab} 
                  onChange={(e, v) => setActiveTab(v)}
                  sx={{ mb: 3, borderBottom: '1px solid rgba(0,0,0,0.12)' }}
                >
                  <Tab label="Applications" sx={{ textTransform: 'none', fontWeight: 600 }} />
                  <Tab label="Skills Growth" sx={{ textTransform: 'none', fontWeight: 600 }} />
                  <Tab label="Success Rate" sx={{ textTransform: 'none', fontWeight: 600 }} />
                </Tabs>
                <Box sx={{ height: 350 }}>
                  <Suspense fallback={<CircularProgress />}>
                    {activeTab === 0 && <ApplicationFunnelChart />}
                    {activeTab === 1 && <SkillRadarChart />}
                    {activeTab === 2 && <CareerGrowthChart />}
                  </Suspense>
                </Box>
              </GlassCard>
            </Box>
          </Grid>

          {/* Right Column - Skills, Profile, Learning */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ display: 'grid', gap: 3 }}>
              {/* Profile Strength */}
              <GlassCard>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <DiamondIcon sx={{ color: '#667eea', fontSize: '1.8rem' }} />
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Profile Strength
                  </Typography>
                </Box>
                
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                    <CircularProgress
                      variant="determinate"
                      value={94}
                      size={120}
                      thickness={6}
                      sx={{
                        color: '#667eea',
                        '& .MuiCircularProgress-circle': {
                          strokeLinecap: 'round',
                        }
                      }}
                    />
                    <Box sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}>
                      <Typography variant="h4" sx={{ fontWeight: 800 }}>94%</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        Excellent
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Alert severity="success" sx={{ mb: 2 }}>
                  Your profile is in the top 5% of candidates!
                </Alert>

                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                  Completed Sections:
                </Typography>
                <Box sx={{ '& > *': { mb: 1.5 } }}>
                  {[
                    { label: 'Professional Summary', done: true },
                    { label: 'Skills & Certifications', done: true },
                    { label: 'Work Experience', done: true },
                    { label: 'Project Portfolio', done: true },
                    { label: 'Recommendations', done: false },
                  ].map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center' }}>
                      {item.done ? (
                        <CheckCircleIcon sx={{ color: '#10b981', mr: 1.5 }} />
                      ) : (
                        <Box sx={{ width: 24, height: 24, borderRadius: '50%', border: '2px solid #d1d5db', mr: 1.5 }} />
                      )}
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {item.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 3,
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: 2,
                    py: 1.5,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  }}
                >
                  Optimize with AI
                </Button>
              </GlassCard>

              {/* AI Skill Assessment */}
              <GlassCard>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <AssessmentIcon sx={{ color: '#667eea', fontSize: '1.8rem' }} />
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    IRS Skill Assessment
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontWeight: 500 }}>
                  Track and improve your skills with AI-powered assessments
                </Typography>
                {skillsData.map((skill, idx) => (
                  <SkillAssessment key={idx} skill={skill} progress={skill.progress} recommendation={skill.recommendation} />
                ))}
              </GlassCard>

              {/* Trending Skills */}
              <GlassCard>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <HotIcon sx={{ color: '#f59e0b', fontSize: '1.8rem' }} />
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Trending Skills
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontWeight: 500 }}>
                  Most in-demand skills this month
                </Typography>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  {[
                    { name: "Generative IRS", growth: 245, demand: "Very High" },
                    { name: "React 19", growth: 156, demand: "High" },
                    { name: "LangChain", growth: 198, demand: "Very High" },
                    { name: "Vector Databases", growth: 178, demand: "High" },
                  ].map((skill, idx) => (
                    <Paper key={idx} sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(0,0,0,0.08)' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {skill.name}
                        </Typography>
                        <Chip 
                          label={skill.demand}
                          size="small"
                          sx={{
                            bgcolor: skill.demand === "Very High" ? '#fee2e2' : '#fef3c7',
                            color: skill.demand === "Very High" ? '#dc2626' : '#b45309',
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TrendingUp sx={{ color: '#10b981', fontSize: '1rem' }} />
                        <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 700 }}>
                          +{skill.growth}% demand growth
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              </GlassCard>

              {/* Learning Path */}
              <GlassCard>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <CourseIcon sx={{ color: '#667eea', fontSize: '1.8rem' }} />
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Your Learning Path
                  </Typography>
                </Box>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  {[
                    {
                      title: "Advanced System Design",
                      platform: "Coursera",
                      progress: 65,
                      duration: "6 weeks",
                      rating: 4.9,
                    },
                    {
                      title: "IRS & Machine Learning",
                      platform: "Stanford Online",
                      progress: 40,
                      duration: "10 weeks",
                      rating: 4.8,
                    },
                  ].map((course, idx) => (
                    <Paper key={idx} sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(0,0,0,0.08)' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {course.title}
                        </Typography>
                        <Chip 
                          label={`${course.progress}%`}
                          size="small"
                          sx={{ bgcolor: '#e0f2fe', color: '#0369a1', fontWeight: 700 }}
                        />
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                        {course.platform}
                      </Typography>
                      <ProgressBar variant="determinate" value={course.progress} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          {course.duration}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#f59e0b', fontWeight: 700 }}>
                          ★ {course.rating}
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 2,
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: 2,
                  }}
                >
                  Explore More Courses
                </Button>
              </GlassCard>
            </Box>
          </Grid>
        </Grid>

        {/* Notification Dialog */}
        <Dialog 
          open={notificationOpen} 
          onClose={() => setNotificationOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Notifications
            <IconButton onClick={() => setNotificationOpen(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <List>
              {[
                { type: 'interview', text: 'Interview scheduled with Amazon for tomorrow', time: '2 hours ago' },
                { type: 'match', text: 'New job match: Senior ML Engineer at Google (96% match)', time: '4 hours ago' },
                { type: 'message', text: 'Recruiter from Meta sent you a message', time: '5 hours ago' },
                { type: 'application', text: 'Your application to Netflix was viewed', time: '1 day ago' },
                { type: 'skill', text: 'Your React skill assessment score improved to 95%', time: '2 days ago' },
              ].map((notif, idx) => (
                <ListItem key={idx} sx={{ borderRadius: 2, mb: 1, '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' } }}>
                  <ListItemIcon>
                    <Avatar sx={{ bgcolor: '#667eea15', color: '#667eea', width: 40, height: 40 }}>
                      {notif.type === 'interview' ? <VideoCallIcon /> : 
                       notif.type === 'match' ? <SparkleIcon /> :
                       notif.type === 'message' ? <ChatIcon /> :
                       notif.type === 'application' ? <SendIcon /> : <AssessmentIcon />}
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText
                    primary={notif.text}
                    secondary={notif.time}
                    primaryTypographyProps={{ fontWeight: 600, fontSize: '0.9rem' }}
                    secondaryTypographyProps={{ fontSize: '0.75rem' }}
                  />
                </ListItem>
              ))}
            </List>
          </DialogContent>
        </Dialog>
      </Box>
    </GradientBox>
  );
}

// PropTypes
AIJobMatch.propTypes = {
  job: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
};

AIInterviewCoach.propTypes = {
  interview: PropTypes.object.isRequired,
  variant: PropTypes.string,
};

SkillAssessment.propTypes = {
  skill: PropTypes.object.isRequired,
  progress: PropTypes.number.isRequired,
  recommendation: PropTypes.string.isRequired,
};

