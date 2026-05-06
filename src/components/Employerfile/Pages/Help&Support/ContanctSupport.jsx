// ================================================================
// CONTACT SUPPORT PAGE - ULTRA PROFESSIONAL VERSION
// Enterprise-grade support system with premium design
// Features: AI Assistant, Live Chat, Ticket Tracking, Knowledge Base
// ================================================================

import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  Button,
  Grid,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  Divider,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Badge,
  Stepper,
  Step,
  StepLabel,
  alpha,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  Tooltip,
  LinearProgress,
  Collapse,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  InputAdornment,
  Rating,
  Fade,
  Zoom,
  Slide,
  Grow,
  CircularProgress,
  AvatarGroup,
} from '@mui/material';
import {
  SupportAgent as SupportIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Chat as ChatIcon,
  VideoCall as VideoIcon,
  AttachFile as AttachIcon,
  Send as SendIcon,
  Check as CheckIcon,
  CheckCircle as CheckCircleIcon,
  Close as CloseIcon,
  AccessTime as AccessTimeIcon,
  PriorityHigh as UrgentIcon,
  Info as InfoIcon,
  Headset as HeadsetIcon,
  Schedule as ScheduleIcon,
  Star as StarIcon,
  Description as DescriptionIcon,
  CloudUpload as UploadIcon,
  Psychology as AiIcon,
  Search as SearchIcon,
  MenuBook as KnowledgeIcon,
  Forum as ForumIcon,
  History as HistoryIcon,
  TrendingUp as TrendingIcon,
  NavigateNext as NavigateNextIcon,
  Home as HomeIcon,
  ContactSupport as ContactIcon,
  Receipt as ReceiptIcon,
  Visibility as ViewIcon,
  QuestionAnswer as QaIcon,
  SmartToy as BotIcon,
  LocalOffer as OfferIcon,
  Speed as SpeedIcon,
  EmojiObjects as IdeaIcon,
  ExpandMore as ExpandIcon,
  Image as ImageIcon,
  InsertDriveFile as FileIcon,
  CheckCircleOutline as CheckOutlineIcon,
  RadioButtonUnchecked as RadioIcon,
  Verified as VerifiedIcon,
  Groups as GroupsIcon,
  Language as LanguageIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import { styled, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const typing = keyframes`
  0%, 100% { opacity: 0.2; }
  50% { opacity: 1; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const ContactCard = styled(Card)(({ theme, featured }) => ({
  borderRadius: 16,
  border: `2px solid ${featured ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  background: 'white',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: featured 
      ? 'linear-gradient(90deg, #667eea, #764ba2)'
      : 'transparent',
  },
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: `0 16px 48px ${alpha(theme.palette.primary.main, 0.2)}`,
    borderColor: theme.palette.primary.main,
  },
  animation: `${fadeIn} 0.6s ease-out`,
}));

const StatsCard = styled(Card)(({ theme, gradient }) => ({
  borderRadius: 16,
  background: gradient || 'white',
  color: gradient ? 'white' : 'inherit',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    transition: 'all 0.5s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)',
  },
  '&:hover::before': {
    top: -30,
    right: -30,
    width: 200,
    height: 200,
  },
}));

const ChatMessage = styled(Paper)(({ isUser }) => ({
  padding: '12px 16px',
  borderRadius: 16,
  maxWidth: '75%',
  animation: isUser ? `${slideInRight} 0.3s ease-out` : `${slideInLeft} 0.3s ease-out`,
  background: isUser 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    : 'white',
  color: isUser ? 'white' : 'inherit',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  borderBottomLeftRadius: isUser ? 16 : 4,
  borderBottomRightRadius: isUser ? 4 : 16,
}));

const GradientButton = styled(Button)(({ gradient }) => ({
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 32px',
  textTransform: 'none',
  fontSize: '1rem',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
    background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: 20,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
}));

const TypingIndicator = styled(Box)({
  display: 'flex',
  gap: 4,
  padding: '8px 12px',
  '& span': {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#667eea',
    animation: `${typing} 1.4s infinite`,
    '&:nth-of-type(2)': {
      animationDelay: '0.2s',
    },
    '&:nth-of-type(3)': {
      animationDelay: '0.4s',
    },
  },
});

const FloatingChatButton = styled(IconButton)(({ theme }) => ({
  position: 'fixed',
  bottom: 24,
  right: 24,
  width: 64,
  height: 64,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
  animation: `${float} 3s ease-in-out infinite`,
  zIndex: 1000,
  '&:hover': {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    transform: 'scale(1.1)',
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================
const PremiumContactSupport = () => {
  // State Management
  const [ticketForm, setTicketForm] = useState({
    subject: '',
    category: '',
    priority: 'medium',
    description: '',
    attachments: [],
  });
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI Support Assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
      avatar: null,
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [ticketStep, setTicketStep] = useState(0);
  const [showKnowledgeBase, setShowKnowledgeBase] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Contact Methods - Enhanced
  const contactMethods = [
    {
      id: 'ai',
      title: 'AI Assistant',
      description: 'Get instant answers from our AI',
      icon: <BotIcon />,
      color: '#667eea',
      availability: 'Available 24/7',
      responseTime: 'Instant',
      badge: 'NEW',
      action: () => setChatOpen(true),
    },
    {
      id: 'chat',
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: <ChatIcon />,
      color: '#10b981',
      availability: 'Online Now',
      responseTime: 'Under 2 min',
      badge: 'ONLINE',
      action: () => setChatOpen(true),
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'Send us a detailed message',
      icon: <EmailIcon />,
      color: '#3b82f6',
      availability: '24/7 Monitoring',
      responseTime: '2-4 hours',
      badge: null,
      action: () => setActiveTab(1),
    },
    {
      id: 'phone',
      title: 'Phone Support',
      description: 'Speak directly with our team',
      icon: <PhoneIcon />,
      color: '#f59e0b',
      availability: 'Mon-Fri, 9AM-6PM',
      responseTime: 'Immediate',
      badge: 'PRIORITY',
      action: () => console.log('Phone'),
    },
    {
      id: 'video',
      title: 'Video Call',
      description: 'Screen-sharing session',
      icon: <VideoIcon />,
      color: '#8b5cf6',
      availability: 'By Appointment',
      responseTime: 'Same Day',
      badge: null,
      action: () => console.log('Video'),
    },
    {
      id: 'community',
      title: 'Community Forum',
      description: 'Connect with other users',
      icon: <ForumIcon />,
      color: '#ef4444',
      availability: 'Active Community',
      responseTime: 'Varies',
      badge: null,
      action: () => console.log('Forum'),
    },
  ];

  // Support Categories - Enhanced
  const categories = [
    { value: 'technical', label: 'Technical Issue', icon: '🔧' },
    { value: 'billing', label: 'Billing Question', icon: '💳' },
    { value: 'account', label: 'Account Management', icon: '👤' },
    { value: 'job-posting', label: 'Job Posting Help', icon: '📝' },
    { value: 'candidates', label: 'Candidate Management', icon: '👥' },
    { value: 'feature', label: 'Feature Request', icon: '✨' },
    { value: 'bug', label: 'Report a Bug', icon: '🐛' },
    { value: 'general', label: 'General Inquiry', icon: '💬' },
  ];

  // Support Hours
  const supportHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM PST', status: 'open' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM PST', status: 'limited' },
    { day: 'Sunday', hours: 'Email Support Only', status: 'limited' },
  ];

  // Knowledge Base Articles
  const knowledgeBase = [
    {
      title: 'Getting Started Guide',
      category: 'Basics',
      views: 1234,
      helpful: 98,
    },
    {
      title: 'How to Post a Job',
      category: 'Job Posting',
      views: 2156,
      helpful: 95,
    },
    {
      title: 'Managing Candidates',
      category: 'Candidates',
      views: 1876,
      helpful: 92,
    },
    {
      title: 'Billing & Subscriptions',
      category: 'Billing',
      views: 987,
      helpful: 89,
    },
  ];

  // Recent Tickets
  const recentTickets = [
    {
      id: 'TKT-123456',
      subject: 'Unable to post job',
      status: 'resolved',
      date: '2024-11-20',
      priority: 'high',
    },
    {
      id: 'TKT-123455',
      subject: 'Billing inquiry',
      status: 'open',
      date: '2024-11-19',
      priority: 'medium',
    },
  ];

  // Support Team Members
  const supportTeam = [
    { name: 'Sarah Johnson', role: 'Senior Support', avatar: null, online: true },
    { name: 'Mike Chen', role: 'Technical Support', avatar: null, online: true },
    { name: 'Emma Williams', role: 'Customer Success', avatar: null, online: false },
    { name: 'James Brown', role: 'Support Lead', avatar: null, online: true },
  ];

  // Handlers
  const handleFormChange = (field, value) => {
    setTicketForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setTicketForm((prev) => ({
      ...prev,
      attachments: [...prev.attachments, ...files],
    }));
  };

  const handleRemoveFile = (index) => {
    setTicketForm((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const handleSubmitTicket = () => {
    const ticket = `TKT-${Date.now().toString().slice(-6)}`;
    setTicketNumber(ticket);
    setSubmitDialogOpen(true);
    setTicketStep(0);
    
    setTicketForm({
      subject: '',
      category: '',
      priority: 'medium',
      description: '',
      attachments: [],
    });
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      // AI Response
      const aiResponse = {
        id: messages.length + 2,
        text: getAIResponse(inputMessage),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };

  const getAIResponse = (question) => {
    const responses = {
      job: "I can help you with job posting! To create a new job post, go to Dashboard > Jobs > Create New Job. You can add details like title, description, requirements, and salary. Would you like me to guide you through the process?",
      billing: "For billing inquiries, you can view your invoices under Billing > Invoices. If you need to update your payment method or change your subscription, visit Billing > Subscription. Need specific help?",
      account: "I can assist with account settings! You can manage your profile, company information, and preferences in Settings. What specifically would you like to update?",
      default: "Thanks for reaching out! I'm here to help. Could you please provide more details about your question? You can also browse our Knowledge Base or create a support ticket for detailed assistance.",
    };

    const lowercaseQuestion = question.toLowerCase();
    if (lowercaseQuestion.includes('job') || lowercaseQuestion.includes('post')) {
      return responses.job;
    } else if (lowercaseQuestion.includes('billing') || lowercaseQuestion.includes('payment')) {
      return responses.billing;
    } else if (lowercaseQuestion.includes('account') || lowercaseQuestion.includes('profile')) {
      return responses.account;
    }
    return responses.default;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'info',
      medium: 'warning',
      high: 'error',
    };
    return colors[priority] || 'default';
  };

  const getStatusColor = (status) => {
    const colors = {
      open: 'warning',
      in_progress: 'info',
      resolved: 'success',
      closed: 'default',
    };
    return colors[status] || 'default';
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc', py: 4, position: 'relative' }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          sx={{ mb: 3 }}
        >
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
            Dashboard
          </Link>
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <SupportIcon sx={{ mr: 0.5 }} fontSize="small" />
            Help Center
          </Link>
          <Typography
            sx={{ display: 'flex', alignItems: 'center' }}
            color="text.primary"
            fontWeight={600}
          >
            <ContactIcon sx={{ mr: 0.5 }} fontSize="small" />
            Contact Support
          </Typography>
        </Breadcrumbs>

        {/* Header with Hero Section */}
        <GlassCard sx={{ p: 5, mb: 4 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" alignItems="center" spacing={3}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                  }}
                >
                  <HeadsetIcon fontSize="large" />
                </Avatar>
                <Box>
                  <Typography variant="h3" fontWeight={900} gutterBottom>
                    How can we help you?
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    Get instant support from our AI assistant, live chat, or submit a ticket
                  </Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                    <Chip 
                      icon={<CheckIcon />}
                      label="24/7 Available" 
                      color="success"
                      sx={{ fontWeight: 600 }}
                    />
                    <Chip 
                      icon={<SpeedIcon />}
                      label="Avg Response: 2 hours" 
                      sx={{ fontWeight: 600 }}
                    />
                    <Chip 
                      icon={<StarIcon />}
                      label="Priority Support" 
                      color="warning"
                      sx={{ fontWeight: 600 }}
                    />
                  </Stack>
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper 
                elevation={0}
                sx={{ 
                  p: 3, 
                  borderRadius: 3,
                  background: alpha('#10b981', 0.05),
                  border: '2px solid',
                  borderColor: alpha('#10b981', 0.2),
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar sx={{ bgcolor: '#10b981', width: 56, height: 56 }}>
                    <GroupsIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" fontWeight={900} color="#10b981">
                      {supportTeam.filter(m => m.online).length}/{supportTeam.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      Team Members Online
                    </Typography>
                  </Box>
                </Stack>
                <Divider sx={{ my: 2 }} />
                <AvatarGroup max={4} sx={{ justifyContent: 'flex-start' }}>
                  {supportTeam.map((member, idx) => (
                    <Tooltip key={idx} title={`${member.name} - ${member.role}`}>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        variant="dot"
                        sx={{
                          '& .MuiBadge-badge': {
                            backgroundColor: member.online ? '#10b981' : '#9ca3af',
                            boxShadow: '0 0 0 2px white',
                          },
                        }}
                      >
                        <Avatar sx={{ bgcolor: '#667eea', width: 40, height: 40 }}>
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                      </Badge>
                    </Tooltip>
                  ))}
                </AvatarGroup>
              </Paper>
            </Grid>
          </Grid>
        </GlassCard>

        {/* Quick Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={300}>
              <StatsCard gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <SpeedIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        2h
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Avg Response Time
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        Faster than 95% of services
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={400}>
              <StatsCard gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <StarIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        4.9
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Customer Satisfaction
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        Based on 1,234 reviews
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={500}>
              <StatsCard gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <CheckCircleIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        98%
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Resolution Rate
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        First contact resolution
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Zoom in timeout={600}>
              <StatsCard gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)">
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', width: 56, height: 56 }}>
                        <LanguageIcon fontSize="large" />
                      </Avatar>
                      <Typography variant="h4" fontWeight={900}>
                        15+
                      </Typography>
                    </Stack>
                    <Box>
                      <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                        Languages Supported
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        Multilingual support team
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </StatsCard>
            </Zoom>
          </Grid>
        </Grid>

        {/* Tabs Navigation */}
        <GlassCard sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{
              '& .MuiTab-root': { 
                py: 2.5, 
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'none',
              },
              '& .Mui-selected': {
                color: '#667eea',
              },
            }}
          >
            <Tab 
              label="Contact Methods" 
              icon={<ContactIcon />} 
              iconPosition="start" 
            />
            <Tab 
              label="Submit Ticket" 
              icon={<DescriptionIcon />} 
              iconPosition="start" 
            />
            <Tab 
              label="My Tickets" 
              icon={<HistoryIcon />} 
              iconPosition="start" 
            />
            <Tab 
              label="Knowledge Base" 
              icon={<KnowledgeIcon />} 
              iconPosition="start" 
            />
          </Tabs>
        </GlassCard>

        {/* Tab 0: Contact Methods */}
        {activeTab === 0 && (
          <Fade in timeout={500}>
            <Box>
              {/* Priority Support Banner */}
              <Alert
                severity="info"
                icon={<VerifiedIcon />}
                sx={{ 
                  mb: 4, 
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  border: '2px solid',
                  borderColor: alpha('#667eea', 0.2),
                }}
              >
                <Typography variant="body1" fontWeight={700} gutterBottom>
                  🎉 You have Priority Support with your Professional Plan
                </Typography>
                <Typography variant="body2">
                  • Jump the queue with priority ticket handling • Access to senior support engineers
                  • Extended support hours • Dedicated account manager
                </Typography>
              </Alert>

              {/* Contact Methods Grid */}
              <Grid container spacing={3}>
                {contactMethods.map((method, index) => (
                  <Grid item xs={12} sm={6} md={4} key={method.id}>
                    <Grow in timeout={300 + index * 100}>
                      <ContactCard onClick={method.action} featured={method.badge === 'NEW'}>
                        <CardContent sx={{ p: 3 }}>
                          <Stack spacing={2.5}>
                            {/* Icon and Badge */}
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                              <Avatar
                                sx={{
                                  width: 72,
                                  height: 72,
                                  bgcolor: alpha(method.color, 0.1),
                                  color: method.color,
                                }}
                              >
                                {method.icon}
                              </Avatar>
                              {method.badge && (
                                <Chip
                                  label={method.badge}
                                  size="small"
                                  sx={{
                                    height: 24,
                                    fontWeight: 800,
                                    fontSize: '0.7rem',
                                    background: method.badge === 'ONLINE' 
                                      ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                      : method.badge === 'NEW'
                                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                      : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                                    color: 'white',
                                  }}
                                />
                              )}
                            </Stack>

                            {/* Title and Description */}
                            <Box>
                              <Typography variant="h6" fontWeight={800} gutterBottom>
                                {method.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {method.description}
                              </Typography>
                            </Box>

                            <Divider />

                            {/* Details */}
                            <Stack spacing={1.5}>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <CheckCircleIcon sx={{ fontSize: 18, color: method.color }} />
                                <Typography variant="body2" fontWeight={600}>
                                  {method.availability}
                                </Typography>
                              </Stack>
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <SpeedIcon sx={{ fontSize: 18, color: method.color }} />
                                <Typography variant="body2">
                                  Response: <strong>{method.responseTime}</strong>
                                </Typography>
                              </Stack>
                            </Stack>

                            {/* Action Button */}
                            <Button
                              fullWidth
                              variant="contained"
                              sx={{
                                background: `linear-gradient(135deg, ${method.color} 0%, ${alpha(method.color, 0.8)} 100%)`,
                                borderRadius: 3,
                                py: 1.5,
                                textTransform: 'none',
                                fontWeight: 700,
                                '&:hover': {
                                  background: `linear-gradient(135deg, ${method.color} 0%, ${alpha(method.color, 0.8)} 100%)`,
                                  transform: 'translateY(-2px)',
                                },
                              }}
                            >
                              {method.id === 'ai' ? 'Start Chat' : 
                               method.id === 'chat' ? 'Start Live Chat' :
                               method.id === 'phone' ? 'Call Now' :
                               method.id === 'video' ? 'Schedule Call' :
                               method.id === 'email' ? 'Send Email' :
                               'Visit Forum'}
                            </Button>
                          </Stack>
                        </CardContent>
                      </ContactCard>
                    </Grow>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Fade>
        )}

        {/* Tab 1: Submit Ticket */}
        {activeTab === 1 && (
          <Fade in timeout={500}>
            <Grid container spacing={4}>
              {/* Ticket Form */}
              <Grid item xs={12} md={8}>
                <GlassCard sx={{ p: 4 }}>
                  {/* Header */}
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
                    <Avatar 
                      sx={{ 
                        width: 64,
                        height: 64,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                      }}
                    >
                      <DescriptionIcon fontSize="large" />
                    </Avatar>
                    <Box>
                      <Typography variant="h5" fontWeight={800}>
                        Submit a Support Ticket
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Our team will respond within 2-4 hours
                      </Typography>
                    </Box>
                  </Stack>

                  <Divider sx={{ mb: 4 }} />

                  {/* Stepper */}
                  <Stepper activeStep={ticketStep} sx={{ mb: 4 }}>
                    <Step>
                      <StepLabel>Issue Details</StepLabel>
                    </Step>
                    <Step>
                      <StepLabel>Additional Info</StepLabel>
                    </Step>
                    <Step>
                      <StepLabel>Review & Submit</StepLabel>
                    </Step>
                  </Stepper>

                  {/* Form Fields */}
                  <Stack spacing={3}>
                    {/* Subject */}
                    <TextField
                      fullWidth
                      label="Subject *"
                      placeholder="Brief description of your issue"
                      value={ticketForm.subject}
                      onChange={(e) => handleFormChange('subject', e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DescriptionIcon />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                        }
                      }}
                    />

                    {/* Category and Priority */}
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <FormControl fullWidth>
                          <InputLabel>Category *</InputLabel>
                          <Select
                            value={ticketForm.category}
                            onChange={(e) => handleFormChange('category', e.target.value)}
                            label="Category *"
                            sx={{ borderRadius: 3 }}
                          >
                            {categories.map((cat) => (
                              <MenuItem key={cat.value} value={cat.value}>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                  <Typography>{cat.icon}</Typography>
                                  <Typography>{cat.label}</Typography>
                                </Stack>
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <FormControl fullWidth>
                          <InputLabel>Priority *</InputLabel>
                          <Select
                            value={ticketForm.priority}
                            onChange={(e) => handleFormChange('priority', e.target.value)}
                            label="Priority *"
                            sx={{ borderRadius: 3 }}
                          >
                            <MenuItem value="low">
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <Chip label="LOW" size="small" color="info" />
                                <Typography variant="body2">General question</Typography>
                              </Stack>
                            </MenuItem>
                            <MenuItem value="medium">
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <Chip label="MEDIUM" size="small" color="warning" />
                                <Typography variant="body2">Need assistance</Typography>
                              </Stack>
                            </MenuItem>
                            <MenuItem value="high">
                              <Stack direction="row" alignItems="center" spacing={1}>
                                <Chip label="HIGH" size="small" color="error" />
                                <Typography variant="body2">Urgent issue</Typography>
                              </Stack>
                            </MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>

                    {/* Description */}
                    <TextField
                      fullWidth
                      multiline
                      rows={8}
                      label="Detailed Description *"
                      placeholder="Please provide as much detail as possible:
• What were you trying to do?
• What happened instead?
• Steps to reproduce the issue
• Error messages (if any)
• Screenshots or screen recordings"
                      value={ticketForm.description}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      helperText={`${ticketForm.description.length} characters`}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 3,
                        }
                      }}
                    />

                    {/* File Attachments */}
                    <Paper 
                      elevation={0}
                      sx={{ 
                        p: 3, 
                        borderRadius: 3,
                        border: '2px dashed',
                        borderColor: 'divider',
                        bgcolor: alpha('#667eea', 0.02),
                      }}
                    >
                      <Stack spacing={2}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <AttachIcon />
                          <Typography variant="subtitle2" fontWeight={700}>
                            Attachments (Optional)
                          </Typography>
                        </Stack>
                        
                        <Button
                          variant="outlined"
                          component="label"
                          startIcon={<UploadIcon />}
                          fullWidth
                          sx={{ 
                            borderRadius: 3,
                            py: 1.5,
                            textTransform: 'none',
                            fontWeight: 600,
                          }}
                        >
                          Upload Files (Max 10MB each)
                          <input
                            type="file"
                            multiple
                            hidden
                            onChange={handleFileUpload}
                            accept="image/*,.pdf,.doc,.docx,.txt,.zip"
                          />
                        </Button>

                        {ticketForm.attachments.length > 0 && (
                          <Stack spacing={1}>
                            {ticketForm.attachments.map((file, index) => (
                              <Paper
                                key={index}
                                elevation={0}
                                sx={{
                                  p: 2,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  borderRadius: 2,
                                  border: '1px solid',
                                  borderColor: 'divider',
                                }}
                              >
                                <Stack direction="row" alignItems="center" spacing={2}>
                                  <Avatar sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea' }}>
                                    {file.type.startsWith('image/') ? <ImageIcon /> : <FileIcon />}
                                  </Avatar>
                                  <Box>
                                    <Typography variant="body2" fontWeight={600}>
                                      {file.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {(file.size / 1024).toFixed(1)} KB
                                    </Typography>
                                  </Box>
                                </Stack>
                                <IconButton
                                  size="small"
                                  onClick={() => handleRemoveFile(index)}
                                  color="error"
                                >
                                  <CloseIcon />
                                </IconButton>
                              </Paper>
                            ))}
                          </Stack>
                        )}

                        <Typography variant="caption" color="text.secondary">
                          💡 Supported formats: Images, PDF, DOC, DOCX, TXT, ZIP • Max 5 files
                        </Typography>
                      </Stack>
                    </Paper>

                    {/* Submit Button */}
                    <Stack direction="row" spacing={2}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<CloseIcon />}
                        onClick={() => {
                          setTicketForm({
                            subject: '',
                            category: '',
                            priority: 'medium',
                            description: '',
                            attachments: [],
                          });
                        }}
                        sx={{ 
                          borderRadius: 3,
                          py: 1.5,
                          textTransform: 'none',
                          fontWeight: 600,
                        }}
                      >
                        Clear Form
                      </Button>
                      <GradientButton
                        fullWidth
                        startIcon={<SendIcon />}
                        onClick={handleSubmitTicket}
                        disabled={
                          !ticketForm.subject ||
                          !ticketForm.category ||
                          !ticketForm.description
                        }
                      >
                        Submit Ticket
                      </GradientButton>
                    </Stack>
                  </Stack>
                </GlassCard>
              </Grid>

              {/* Sidebar */}
              <Grid item xs={12} md={4}>
                <Stack spacing={3}>
                  {/* Support Hours */}
                  <GlassCard sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <ScheduleIcon color="primary" />
                      <Typography variant="h6" fontWeight={800}>
                        Support Hours
                      </Typography>
                    </Stack>
                    <List dense>
                      {supportHours.map((item, index) => (
                        <ListItem key={index} sx={{ px: 0, py: 1 }}>
                          <ListItemIcon sx={{ minWidth: 36 }}>
                            {item.status === 'open' ? (
                              <CheckCircleIcon sx={{ color: '#10b981' }} />
                            ) : (
                              <AccessTimeIcon sx={{ color: '#f59e0b' }} />
                            )}
                          </ListItemIcon>
                          <ListItemText
                            primary={item.day}
                            secondary={item.hours}
                            primaryTypographyProps={{ fontWeight: 700, variant: 'body2' }}
                            secondaryTypographyProps={{ variant: 'caption' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                    <Alert 
                      severity="info" 
                      icon={<EmailIcon />}
                      sx={{ mt: 2, borderRadius: 2 }}
                    >
                      <Typography variant="caption" fontWeight={600}>
                        Email tickets monitored 24/7
                      </Typography>
                    </Alert>
                  </GlassCard>

                  {/* Quick Tips */}
                  <GlassCard sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                      <IdeaIcon color="primary" />
                      <Typography variant="h6" fontWeight={800}>
                        Quick Tips
                      </Typography>
                    </Stack>
                    <List dense>
                      {[
                        'Include screenshots or videos when possible',
                        'Mention your browser and OS version',
                        'List steps to reproduce the issue',
                        'Check Knowledge Base for quick answers',
                        'Use specific, descriptive subject lines',
                      ].map((tip, index) => (
                        <ListItem key={index} sx={{ px: 0, py: 1 }}>
                          <ListItemIcon sx={{ minWidth: 32 }}>
                            <CheckOutlineIcon sx={{ color: '#10b981', fontSize: 20 }} />
                          </ListItemIcon>
                          <ListItemText
                            primary={tip}
                            primaryTypographyProps={{ variant: 'body2' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </GlassCard>

                  {/* Direct Contact */}
                  <GlassCard sx={{ p: 3 }}>
                    <Typography variant="h6" fontWeight={800} gutterBottom>
                      Direct Contact
                    </Typography>
                    <Stack spacing={2.5}>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 2, 
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ bgcolor: alpha('#10b981', 0.1), color: '#10b981' }}>
                            <EmailIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="caption" color="text.secondary" fontWeight={600}>
                              Email Support
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                              support@jobportal.com
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 2, 
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ bgcolor: alpha('#f59e0b', 0.1), color: '#f59e0b' }}>
                            <PhoneIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="caption" color="text.secondary" fontWeight={600}>
                              Phone Support
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                              +1 (555) 123-4567
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                      <Paper 
                        elevation={0}
                        sx={{ 
                          p: 2, 
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ bgcolor: alpha('#3b82f6', 0.1), color: '#3b82f6' }}>
                            <LocationIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="caption" color="text.secondary" fontWeight={600}>
                              Office Hours
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                              Mon-Fri, 9AM-6PM PST
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    </Stack>
                  </GlassCard>
                </Stack>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Tab 2: My Tickets */}
        {activeTab === 2 && (
          <Fade in timeout={500}>
            <Box>
              <GlassCard sx={{ p: 4 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Typography variant="h6" fontWeight={800}>
                    Recent Tickets
                  </Typography>
                  <Chip label={`${recentTickets.length} Active`} color="primary" />
                </Stack>
                
                <Stack spacing={2}>
                  {recentTickets.map((ticket) => (
                    <Paper
                      key={ticket.id}
                      elevation={0}
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '2px solid',
                        borderColor: 'divider',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: 'primary.main',
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 40px rgba(102, 126, 234, 0.15)',
                        }
                      }}
                    >
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} md={6}>
                          <Stack spacing={1}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Avatar sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea', width: 36, height: 36 }}>
                                <ReceiptIcon fontSize="small" />
                              </Avatar>
                              <Box>
                                <Typography variant="body1" fontWeight={800}>
                                  {ticket.id}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {new Date(ticket.date).toLocaleDateString()}
                                </Typography>
                              </Box>
                            </Stack>
                            <Typography variant="body2">
                              {ticket.subject}
                            </Typography>
                          </Stack>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Stack spacing={1}>
                            <Chip
                              label={ticket.status.toUpperCase()}
                              color={getStatusColor(ticket.status)}
                              size="small"
                              sx={{ fontWeight: 700 }}
                            />
                            <Chip
                              label={ticket.priority.toUpperCase()}
                              color={getPriorityColor(ticket.priority)}
                              size="small"
                              sx={{ fontWeight: 700 }}
                            />
                          </Stack>
                        </Grid>
                        <Grid item xs={12} md={3}>
                          <Stack direction="row" spacing={1}>
                            <Button
                              fullWidth
                              variant="outlined"
                              size="small"
                              startIcon={<ViewIcon />}
                              sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                            >
                              View
                            </Button>
                            <IconButton size="small">
                              <ChatIcon />
                            </IconButton>
                          </Stack>
                        </Grid>
                      </Grid>
                    </Paper>
                  ))}
                </Stack>

                {recentTickets.length === 0 && (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: alpha('#667eea', 0.1),
                        color: '#667eea',
                        margin: '0 auto',
                        mb: 2,
                      }}
                    >
                      <DescriptionIcon fontSize="large" />
                    </Avatar>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      No Tickets Yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      You haven't submitted any support tickets
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<SendIcon />}
                      onClick={() => setActiveTab(1)}
                      sx={{ mt: 2 }}
                    >
                      Submit Your First Ticket
                    </Button>
                  </Box>
                )}
              </GlassCard>
            </Box>
          </Fade>
        )}

        {/* Tab 3: Knowledge Base */}
        {activeTab === 3 && (
          <Fade in timeout={500}>
            <Box>
              {/* Search */}
              <GlassCard sx={{ p: 3, mb: 3 }}>
                <TextField
                  fullWidth
                  placeholder="Search knowledge base..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                    }
                  }}
                />
              </GlassCard>

              {/* Articles */}
              <Grid container spacing={3}>
                {knowledgeBase.map((article, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Grow in timeout={300 + index * 100}>
                      <Paper
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          border: '2px solid',
                          borderColor: 'divider',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: 'primary.main',
                            transform: 'translateY(-4px)',
                            boxShadow: '0 12px 40px rgba(102, 126, 234, 0.15)',
                          }
                        }}
                      >
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                            <Stack direction="row" spacing={2}>
                              <Avatar sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea' }}>
                                <KnowledgeIcon />
                              </Avatar>
                              <Box>
                                <Typography variant="h6" fontWeight={800} gutterBottom>
                                  {article.title}
                                </Typography>
                                <Chip 
                                  label={article.category} 
                                  size="small"
                                  sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea', fontWeight: 700 }}
                                />
                              </Box>
                            </Stack>
                          </Stack>
                          
                          <Divider />
                          
                          <Stack direction="row" justifyContent="space-between">
                            <Stack direction="row" spacing={2}>
                              <Typography variant="caption" color="text.secondary">
                                👁️ {article.views.toLocaleString()} views
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                👍 {article.helpful}% helpful
                              </Typography>
                            </Stack>
                            <Button size="small" endIcon={<NavigateNextIcon />}>
                              Read More
                            </Button>
                          </Stack>
                        </Stack>
                      </Paper>
                    </Grow>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Fade>
        )}

        {/* Success Dialog - Enhanced */}
        <Dialog
          open={submitDialogOpen}
          onClose={() => setSubmitDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 4 },
          }}
        >
          <DialogContent sx={{ p: 5, textAlign: 'center' }}>
            <Zoom in timeout={300}>
              <Avatar
                sx={{
                  width: 96,
                  height: 96,
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  margin: '0 auto',
                  mb: 3,
                  boxShadow: '0 8px 32px rgba(16, 185, 129, 0.3)',
                }}
              >
                <CheckCircleIcon sx={{ fontSize: 56 }} />
              </Avatar>
            </Zoom>
            
            <Typography variant="h4" fontWeight={900} gutterBottom>
              Ticket Submitted!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Your support ticket has been created successfully
            </Typography>
            
            <Paper 
              elevation={0}
              sx={{ 
                p: 3, 
                bgcolor: alpha('#667eea', 0.05),
                borderRadius: 3,
                border: '2px solid',
                borderColor: alpha('#667eea', 0.2),
                mb: 3,
              }}
            >
              <Typography variant="caption" color="text.secondary" gutterBottom>
                Your Ticket Number
              </Typography>
              <Typography variant="h5" fontWeight={900} color="primary">
                {ticketNumber}
              </Typography>
            </Paper>

            <Stack spacing={2} sx={{ textAlign: 'left' }}>
              <Alert severity="success" icon={<EmailIcon />}>
                Confirmation email sent to your registered email address
              </Alert>
              <Alert severity="info" icon={<AccessTimeIcon />}>
                Expected response time: <strong>2-4 hours</strong>
              </Alert>
              <Alert severity="warning" icon={<CheckCircleIcon />}>
                Priority support activated - You're in the fast lane!
              </Alert>
            </Stack>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
              Track your ticket status in the "My Tickets" tab
            </Typography>
          </DialogContent>
          <Divider />
          <DialogActions sx={{ p: 3 }}>
            <Button 
              fullWidth 
              variant="outlined"
              onClick={() => setActiveTab(2)}
              sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 600 }}
            >
              View My Tickets
            </Button>
            <GradientButton
              fullWidth
              onClick={() => setSubmitDialogOpen(false)}
            >
              Got it, Thanks!
            </GradientButton>
          </DialogActions>
        </Dialog>

        {/* Enhanced Live Chat Dialog */}
        <Dialog
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: { 
              borderRadius: 4,
              height: '80vh',
              maxHeight: 700,
            },
          }}
        >
          <DialogTitle sx={{ 
            p: 3,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
          }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" alignItems="center" spacing={2}>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  variant="dot"
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#10b981',
                      boxShadow: '0 0 0 2px rgba(255,255,255,0.3)',
                    },
                  }}
                >
                  <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }}>
                    <BotIcon />
                  </Avatar>
                </Badge>
                <Box>
                  <Typography variant="h6" fontWeight={800}>
                    AI Support Assistant
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.9 }}>
                    Online • Usually replies instantly
                  </Typography>
                </Box>
              </Stack>
              <IconButton onClick={() => setChatOpen(false)} sx={{ color: 'white' }}>
                <CloseIcon />
              </IconButton>
            </Stack>
          </DialogTitle>
          
          <DialogContent 
            sx={{ 
              p: 0, 
              bgcolor: alpha('#667eea', 0.02),
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Messages */}
            <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
              <Stack spacing={2}>
                {messages.map((msg) => (
                  <Stack
                    key={msg.id}
                    direction="row"
                    justifyContent={msg.isUser ? 'flex-end' : 'flex-start'}
                    sx={{ animation: `${msg.isUser ? slideInRight : slideInLeft} 0.3s ease-out` }}
                  >
                    {!msg.isUser && (
                      <Avatar 
                        sx={{ 
                          bgcolor: alpha('#667eea', 0.1), 
                          color: '#667eea',
                          mr: 1,
                        }}
                      >
                        <BotIcon fontSize="small" />
                      </Avatar>
                    )}
                    <ChatMessage isUser={msg.isUser}>
                      <Typography variant="body2">
                        {msg.text}
                      </Typography>
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          mt: 0.5, 
                          display: 'block',
                          opacity: 0.7,
                        }}
                      >
                        {msg.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </Typography>
                    </ChatMessage>
                  </Stack>
                ))}
                
                {isTyping && (
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Avatar sx={{ bgcolor: alpha('#667eea', 0.1), color: '#667eea', width: 32, height: 32 }}>
                      <BotIcon fontSize="small" />
                    </Avatar>
                    <Paper sx={{ p: 2, borderRadius: 3 }}>
                      <TypingIndicator>
                        <span />
                        <span />
                        <span />
                      </TypingIndicator>
                    </Paper>
                  </Stack>
                )}
                <div ref={messagesEndRef} />
              </Stack>
            </Box>

            {/* Quick Suggestions */}
            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="caption" color="text.secondary" gutterBottom>
                Quick questions:
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap', gap: 1 }}>
                {['How to post a job?', 'Billing question', 'Account settings'].map((question) => (
                  <Chip
                    key={question}
                    label={question}
                    size="small"
                    onClick={() => {
                      setInputMessage(question);
                      handleSendMessage();
                    }}
                    sx={{ 
                      cursor: 'pointer',
                      '&:hover': {
                        bgcolor: alpha('#667eea', 0.1),
                      }
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </DialogContent>

          {/* Input */}
          <Divider />
          <DialogActions sx={{ p: 2, bgcolor: 'white' }}>
            <TextField
              fullWidth
              placeholder="Type your message..."
              size="small"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              multiline
              maxRows={3}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      color="primary"
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim()}
                    >
                      <SendIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </DialogActions>
        </Dialog>

        {/* Floating Chat Button */}
        <Tooltip title="Open Live Chat" placement="left">
          <FloatingChatButton onClick={() => setChatOpen(true)}>
            <Badge badgeContent={1} color="error">
              <ChatIcon fontSize="large" />
            </Badge>
          </FloatingChatButton>
        </Tooltip>
      </Container>
    </Box>
  );
};

export default PremiumContactSupport;