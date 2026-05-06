import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box, Paper, Grid, Typography, TextField, IconButton, Avatar, List, ListItem,
  ListItemAvatar, ListItemText, Badge, Divider, InputAdornment, Fade, Button, Chip, Menu, MenuItem,
  Tooltip, Stack, Card, CardContent, Dialog, DialogTitle, DialogContent, DialogActions,
  Slide, CircularProgress, LinearProgress, Switch, FormControlLabel, ListItemButton, AvatarGroup,
  Snackbar, Alert, Select, FormControl, InputLabel, Checkbox, Radio, RadioGroup, FormLabel,
  Stepper, Step, StepLabel, ToggleButton, ToggleButtonGroup, Slider, Autocomplete, SpeedDial,
  SpeedDialAction, SpeedDialIcon, Accordion, AccordionSummary, AccordionDetails,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import {
  Search as SearchIcon, Send as SendIcon, AttachFile as AttachFileIcon, MoreVert as MoreVertIcon,
  Phone as PhoneIcon, VideoCall as VideoCallIcon, Info as InfoIcon, Archive as ArchiveIcon,
  Block as BlockIcon, InsertEmoticon as EmojiIcon, Image as ImageIcon, Star as StarIcon,
  CheckCircle as CheckCircleIcon, Business as BusinessIcon, Notifications as NotificationIcon,
  Settings as SettingsIcon, Close as CloseIcon, CallEnd as CallEndIcon, Mic as MicIcon,
  MicOff as MicOffIcon, Videocam as VideocamIcon, VideocamOff as VideocamOffIcon,
  VolumeUp as VolumeUpIcon, VolumeOff as VolumeOffIcon, Description as DescriptionIcon,
  PictureAsPdf as PdfIcon, Download as DownloadIcon, Reply as ReplyIcon, Delete as DeleteIcon,
  Edit as EditIcon, Group as GroupIcon, PersonAdd as PersonAddIcon, DoneAll as DoneAllIcon,
  Done as DoneIcon, AccessTime as AccessTimeIcon, PushPin as PushPinIcon, Folder as FolderIcon,
  Label as LabelIcon, Add as AddIcon, Check as CheckIcon, ThumbUp as ThumbUpIcon,
  Favorite as FavoriteIcon, Mood as MoodIcon, EmojiEmotions as EmojisIcon, Poll as PollIcon,
  Chat as ChatIcon,
  BarChart as ChartIcon, Analytics as AnalyticsIcon, Schedule as ScheduleIcon, Speed as SpeedIcon,
  FlashOn as FlashIcon, AutoAwesome as AutoIcon, Forward as ForwardIcon, SelectAll as SelectAllIcon,
  GetApp as ExportIcon, Backup as BackupIcon, CloudDownload as CloudDownloadIcon,
  TrendingUp as TrendingUpIcon, ShowChart as ShowChartIcon, PieChart as PieChartIcon,
  Timeline as TimelineIcon, ExpandMore as ExpandMoreIcon, Keyboard as KeyboardIcon,
  Bolt as BoltIcon, Celebration as CelebrationIcon, Lightbulb as LightbulbIcon,
  Timer as TimerIcon, HourglassEmpty as HourglassIcon, PersonSearch as PersonSearchIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha, keyframes } from '@mui/material/styles';

// Enhanced Corporate Theme
const corporateTheme = createTheme({
  palette: {
    primary: { main: '#1565C0', light: '#1976D2', dark: '#0D47A1' },
    secondary: { main: '#00897B', light: '#26A69A', dark: '#00695C' },
    success: { main: '#2E7D32', light: '#43A047', dark: '#1B5E20' },
    warning: { main: '#F57C00', light: '#FB8C00', dark: '#E65100' },
    error: { main: '#D32F2F', light: '#E57373', dark: '#C62828' },
    info: { main: '#0288D1', light: '#03A9F4', dark: '#01579B' },
    background: { default: '#F5F7FA', paper: '#FFFFFF' },
    text: { primary: '#1A2027', secondary: '#4A5568' },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
    h5: { fontWeight: 600, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    body1: { fontSize: '0.95rem', lineHeight: 1.6 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600, borderRadius: 10 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
  },
});

// Animations
const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const slideInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const bounceIn = keyframes`
  0% { opacity: 0; transform: scale(0.3); }
  50% { opacity: 1; transform: scale(1.05); }
  70% { transform: scale(0.9); }
  100% { transform: scale(1); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

// Styled Components
const StyledPaper = styled(Paper)(({ theme }) => ({
  height: 'calc(100vh - 32px)',
  margin: theme?.spacing?.(2) || 16,
  overflow: 'hidden',
  borderRadius: theme?.spacing?.(2) || 16,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  border: `1px solid ${alpha(theme?.palette?.primary?.main || '#1565C0', 0.08)}`,
}));

const HeaderBar = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 3),
  background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 100%)',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  boxShadow: '0 4px 20px rgba(21, 101, 192, 0.3)',
}));

const ChatHeader = styled(Box)(({ theme }) => ({
  padding: theme?.spacing?.(2, 3) || '16px 24px',
  borderBottom: `1px solid ${alpha(theme?.palette?.primary?.main || '#1565C0', 0.08)}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F7FA 100%)',
}));

const MessageBubble = styled(Box)(({ theme, sent }) => ({
  maxWidth: '70%',
  padding: theme?.spacing?.(1.5, 2) || '12px 16px',
  borderRadius: theme?.spacing?.(2) || 16,
  marginBottom: theme?.spacing?.(1) || 8,
  position: 'relative',
  wordBreak: 'break-word',
  animation: `${slideInUp} 0.3s ease-out`,
  ...(sent ? {
    background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 100%)',
    color: 'white',
    marginLeft: 'auto',
    borderBottomRightRadius: theme?.spacing?.(0.5) || 4,
  } : {
    background: theme?.palette?.grey?.[100] || '#F5F7FA',
    color: theme?.palette?.text?.primary || '#1A2027',
    borderBottomLeftRadius: theme?.spacing?.(0.5) || 4,
  }),
  '&:hover': {
    transform: 'translateY(-2px)',
    transition: 'transform 0.2s ease',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
}));

const ReactionContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: -12,
  right: 8,
  display: 'flex',
  gap: theme.spacing(0.5),
  animation: `${bounceIn} 0.4s ease`,
}));

const ReactionBubble = styled(Chip)(({ theme }) => ({
  height: 24,
  fontSize: '0.75rem',
  fontWeight: 600,
  borderRadius: 12,
  background: alpha(theme?.palette?.background?.paper || '#FFFFFF', 0.95),
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(theme?.palette?.primary?.main || '#1565C0', 0.2)}`,
  '&:hover': {
    background: alpha(theme?.palette?.primary?.main || '#1565C0', 0.1),
    transform: 'scale(1.1)',
    transition: 'all 0.2s ease',
  },
}));

// Mock Data with Enhanced Features
const initialConversations = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Senior HR Manager',
    company: 'Tech Corp',
    avatar: 'SJ',
    lastMessage: 'Thanks for applying! We\'d love to schedule an interview.',
    time: '2m ago',
    unread: 3,
    online: true,
    pinned: true,
    starred: false,
    labels: ['Important', 'Interview'],
    folder: 'Work',
    type: 'individual',
    presenceStatus: 'Available',
    presenceMessage: 'Happy to help!',
    typing: false,
    lastSeen: new Date(),
  },
  {
    id: 2,
    name: 'Tech Startup Team',
    role: 'Group Chat',
    company: 'Multiple Members',
    avatar: 'TS',
    lastMessage: 'Meeting scheduled for tomorrow at 10 AM',
    time: '15m ago',
    unread: 0,
    online: true,
    pinned: false,
    starred: true,
    labels: ['Team', 'Meetings'],
    folder: 'Work',
    type: 'group',
    members: ['John Doe', 'Jane Smith', 'Mike Wilson', 'Emily Brown'],
    typing: true,
    lastSeen: new Date(),
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'Recruiter',
    company: 'Global Solutions',
    avatar: 'MC',
    lastMessage: 'Your profile matches our requirements perfectly',
    time: '1h ago',
    unread: 0,
    online: false,
    pinned: false,
    starred: false,
    labels: ['Recruiting'],
    folder: 'Work',
    type: 'individual',
    presenceStatus: 'Away',
    presenceMessage: 'In a meeting',
    typing: false,
    lastSeen: new Date(Date.now() - 3600000),
  },
  {
    id: 4,
    name: 'Emma Wilson',
    role: 'Team Lead',
    company: 'Innovation Labs',
    avatar: 'EW',
    lastMessage: 'Can we discuss the project timeline?',
    time: '3h ago',
    unread: 1,
    online: true,
    pinned: false,
    starred: false,
    labels: ['Projects'],
    folder: 'Work',
    type: 'individual',
    presenceStatus: 'Busy',
    presenceMessage: 'Do not disturb',
    typing: false,
    lastSeen: new Date(),
  },
];

const initialMessages = {
  1: [
    {
      id: 1,
      text: 'Hi Sarah! Thank you for considering my application.',
      sender: 'me',
      time: '10:30 AM',
      date: 'Today',
      status: 'read',
      reactions: [{ emoji: '👍', count: 1, users: ['Sarah Johnson'] }],
      forwarded: false,
      edited: false,
    },
    {
      id: 2,
      text: 'Thanks for applying! We\'d love to schedule an interview.',
      sender: 'Sarah Johnson',
      time: '10:32 AM',
      date: 'Today',
      status: 'delivered',
      reactions: [{ emoji: '❤️', count: 1, users: ['me'] }],
      forwarded: false,
      edited: false,
    },
    {
      id: 3,
      text: 'That sounds great! When would be a good time for you?',
      sender: 'me',
      time: '10:35 AM',
      date: 'Today',
      status: 'read',
      reactions: [],
      forwarded: false,
      edited: false,
    },
  ],
  2: [
    {
      id: 1,
      text: 'Welcome to the Tech Startup Team chat!',
      sender: 'John Doe',
      time: '9:00 AM',
      date: 'Today',
      status: 'read',
      reactions: [
        { emoji: '👋', count: 4, users: ['Jane Smith', 'Mike Wilson', 'Emily Brown', 'me'] },
      ],
      forwarded: false,
      edited: false,
    },
    {
      id: 2,
      text: 'Meeting scheduled for tomorrow at 10 AM',
      sender: 'Jane Smith',
      time: '9:45 AM',
      date: 'Today',
      status: 'delivered',
      reactions: [{ emoji: '✅', count: 2, users: ['John Doe', 'me'] }],
      forwarded: false,
      edited: false,
    },
  ],
};

// Emoji Reactions Available
const availableReactions = ['👍', '❤️', '😂', '😮', '😢', '🙏', '🎉', '🔥'];

// Message Templates
const messageTemplates = [
  {
    id: 1,
    category: 'Greeting',
    title: 'Professional Greeting',
    content: 'Hello! Thank you for reaching out. How can I assist you today?',
    tags: ['greeting', 'professional'],
  },
  {
    id: 2,
    category: 'Follow-up',
    title: 'Interview Follow-up',
    content: 'Thank you for the opportunity to interview. I\'m very excited about the position and look forward to hearing from you.',
    tags: ['interview', 'follow-up'],
  },
  {
    id: 3,
    category: 'Response',
    title: 'Positive Response',
    content: 'That sounds excellent! I\'m available and looking forward to it.',
    tags: ['response', 'positive'],
  },
  {
    id: 4,
    category: 'Availability',
    title: 'Schedule Meeting',
    content: 'I\'m available for a call. What time works best for you?',
    tags: ['scheduling', 'availability'],
  },
];

// Auto-Reply Scenarios
const autoReplies = [
  {
    id: 1,
    trigger: 'meeting',
    response: 'I\'d be happy to schedule a meeting. Let me check my calendar.',
    enabled: true,
    delay: 2000,
  },
  {
    id: 2,
    trigger: 'interview',
    response: 'Thank you for considering me! I\'m very interested in the opportunity.',
    enabled: true,
    delay: 1500,
  },
  {
    id: 3,
    trigger: 'available',
    response: 'Yes, I\'m available. Please let me know the details.',
    enabled: false,
    delay: 2000,
  },
];

const MessagesApp = () => {
  // State Management
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const [filter, setFilter] = useState('All');
  
  // New Advanced States
  const [reactionMenu, setReactionMenu] = useState({ open: false, messageId: null, anchorEl: null });
  const [pollDialog, setPollDialog] = useState(false);
  const [analyticsDialog, setAnalyticsDialog] = useState(false);
  const [forwardDialog, setForwardDialog] = useState(false);
  const [exportDialog, setExportDialog] = useState(false);
  const [templatesDialog, setTemplatesDialog] = useState(false);
  const [autoReplyDialog, setAutoReplyDialog] = useState(false);
  const [bulkSelectMode, setBulkSelectMode] = useState(false);
  const [selectedMessages, setSelectedMessages] = useState([]);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [presenceDialog, setPresenceDialog] = useState(false);
  const [keyboardShortcutsDialog, setKeyboardShortcutsDialog] = useState(false);
  
  // Poll State
  const [currentPoll, setCurrentPoll] = useState({
    question: '',
    options: ['', ''],
    duration: 24,
    allowMultiple: false,
  });
  
  // Auto-Reply State
  const [autoReplySettings, setAutoReplySettings] = useState(autoReplies);
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(false);
  
  // Presence State
  const [presenceStatus, setPresenceStatus] = useState('Available');
  const [presenceMessage, setPresenceMessage] = useState('Happy to help!');
  
  // Analytics State
  const [chatAnalytics, setChatAnalytics] = useState({
    totalMessages: 0,
    averageResponseTime: '5 min',
    mostActiveHour: '10 AM',
    messagesPerDay: [12, 18, 15, 22, 19, 25, 20],
    topContacts: [],
    sentimentScore: 85,
    engagementRate: 92,
  });
  
  // Notification State
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  // Scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedConversation]);

  // Calculate Analytics
  useEffect(() => {
    const totalMsgs = Object.values(messages).flat().length;
    const topContactsData = conversations
      .map(conv => ({
        name: conv.name,
        messageCount: messages[conv.id]?.length || 0,
      }))
      .sort((a, b) => b.messageCount - a.messageCount)
      .slice(0, 5);
    
    setChatAnalytics(prev => ({
      ...prev,
      totalMessages: totalMsgs,
      topContacts: topContactsData,
    }));
  }, [messages, conversations]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl/Cmd + K: Search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('conversation-search')?.focus();
      }
      // Ctrl/Cmd + N: New Chat
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        showSnackbar('New chat feature coming soon!', 'info');
      }
      // Ctrl/Cmd + ?: Show shortcuts
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        setKeyboardShortcutsDialog(true);
      }
      // Ctrl/Cmd + B: Toggle bulk select
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        setBulkSelectMode(!bulkSelectMode);
      }
      // Escape: Exit bulk select
      if (e.key === 'Escape' && bulkSelectMode) {
        setBulkSelectMode(false);
        setSelectedMessages([]);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [bulkSelectMode]);

  // Show Snackbar
  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // Handle Send Message
  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage = {
      id: (messages[selectedConversation.id]?.length || 0) + 1,
      text: messageInput,
      sender: 'me',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: 'Today',
      status: 'sent',
      reactions: [],
      forwarded: false,
      edited: false,
    };

    setMessages(prev => ({
      ...prev,
      [selectedConversation.id]: [...(prev[selectedConversation.id] || []), newMessage],
    }));

    setMessageInput('');
    
    // Check for auto-reply triggers
    if (autoReplyEnabled) {
      checkAutoReply(messageInput);
    }
    
    showSnackbar('Message sent successfully!');
  };

  // Check Auto-Reply
  const checkAutoReply = (message) => {
    const messageLower = message.toLowerCase();
    const matchedReply = autoReplySettings.find(
      reply => reply.enabled && messageLower.includes(reply.trigger.toLowerCase())
    );

    if (matchedReply) {
      setTimeout(() => {
        const autoResponse = {
          id: (messages[selectedConversation.id]?.length || 0) + 2,
          text: matchedReply.response,
          sender: selectedConversation.name,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          date: 'Today',
          status: 'delivered',
          reactions: [],
          forwarded: false,
          edited: false,
        };

        setMessages(prev => ({
          ...prev,
          [selectedConversation.id]: [...(prev[selectedConversation.id] || []), autoResponse],
        }));

        showSnackbar('Auto-reply sent!', 'info');
      }, matchedReply.delay);
    }
  };

  // Handle Message Reaction
  const handleAddReaction = (messageId, emoji) => {
    setMessages(prev => {
      const convMessages = [...(prev[selectedConversation.id] || [])];
      const messageIndex = convMessages.findIndex(m => m.id === messageId);
      
      if (messageIndex !== -1) {
        const message = convMessages[messageIndex];
        const existingReaction = message.reactions.find(r => r.emoji === emoji);
        
        if (existingReaction) {
          if (existingReaction.users.includes('me')) {
            existingReaction.count--;
            existingReaction.users = existingReaction.users.filter(u => u !== 'me');
            if (existingReaction.count === 0) {
              message.reactions = message.reactions.filter(r => r.emoji !== emoji);
            }
          } else {
            existingReaction.count++;
            existingReaction.users.push('me');
          }
        } else {
          message.reactions.push({ emoji, count: 1, users: ['me'] });
        }
        
        convMessages[messageIndex] = message;
      }
      
      return {
        ...prev,
        [selectedConversation.id]: convMessages,
      };
    });
    
    setReactionMenu({ open: false, messageId: null, anchorEl: null });
    showSnackbar('Reaction added!');
  };

  // Handle Create Poll
  const handleCreatePoll = () => {
    if (!currentPoll.question.trim() || currentPoll.options.some(opt => !opt.trim())) {
      showSnackbar('Please fill all poll fields', 'error');
      return;
    }

    const pollMessage = {
      id: (messages[selectedConversation.id]?.length || 0) + 1,
      type: 'poll',
      poll: {
        question: currentPoll.question,
        options: currentPoll.options.map(opt => ({ text: opt, votes: 0, voters: [] })),
        duration: currentPoll.duration,
        allowMultiple: currentPoll.allowMultiple,
        createdAt: new Date(),
      },
      sender: 'me',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: 'Today',
      status: 'sent',
      reactions: [],
    };

    setMessages(prev => ({
      ...prev,
      [selectedConversation.id]: [...(prev[selectedConversation.id] || []), pollMessage],
    }));

    setCurrentPoll({ question: '', options: ['', ''], duration: 24, allowMultiple: false });
    setPollDialog(false);
    showSnackbar('Poll created successfully!');
  };

  // Handle Vote on Poll
  const handleVoteOnPoll = (messageId, optionIndex) => {
    setMessages(prev => {
      const convMessages = [...(prev[selectedConversation.id] || [])];
      const messageIndex = convMessages.findIndex(m => m.id === messageId);
      
      if (messageIndex !== -1 && convMessages[messageIndex].type === 'poll') {
        const poll = convMessages[messageIndex].poll;
        const option = poll.options[optionIndex];
        
        if (option.voters.includes('me')) {
          option.votes--;
          option.voters = option.voters.filter(v => v !== 'me');
        } else {
          if (!poll.allowMultiple) {
            poll.options.forEach(opt => {
              if (opt.voters.includes('me')) {
                opt.votes--;
                opt.voters = opt.voters.filter(v => v !== 'me');
              }
            });
          }
          option.votes++;
          option.voters.push('me');
        }
        
        convMessages[messageIndex].poll = poll;
      }
      
      return {
        ...prev,
        [selectedConversation.id]: convMessages,
      };
    });
    
    showSnackbar('Vote recorded!');
  };

  // Handle Forward Messages
  const handleForwardMessages = (targetConversationIds) => {
    if (selectedMessages.length === 0) {
      showSnackbar('No messages selected', 'error');
      return;
    }

    const messagesToForward = messages[selectedConversation.id].filter(m =>
      selectedMessages.includes(m.id)
    );

    targetConversationIds.forEach(targetId => {
      const forwardedMessages = messagesToForward.map(msg => ({
        ...msg,
        id: (messages[targetId]?.length || 0) + 1,
        sender: 'me',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        date: 'Today',
        status: 'sent',
        forwarded: true,
        originalSender: msg.sender,
      }));

      setMessages(prev => ({
        ...prev,
        [targetId]: [...(prev[targetId] || []), ...forwardedMessages],
      }));
    });

    setBulkSelectMode(false);
    setSelectedMessages([]);
    setForwardDialog(false);
    showSnackbar(`Forwarded ${selectedMessages.length} message(s)`);
  };

  // Handle Export Conversation
  const handleExportConversation = (format) => {
    const convMessages = messages[selectedConversation.id] || [];
    let exportContent = '';

    if (format === 'txt') {
      exportContent = `Conversation with ${selectedConversation.name}\n`;
      exportContent += `Exported on ${new Date().toLocaleString()}\n\n`;
      exportContent += '='.repeat(50) + '\n\n';
      
      convMessages.forEach(msg => {
        exportContent += `[${msg.time}] ${msg.sender === 'me' ? 'You' : msg.sender}:\n`;
        exportContent += `${msg.text}\n\n`;
      });
    } else if (format === 'json') {
      exportContent = JSON.stringify({
        conversation: selectedConversation.name,
        exportedAt: new Date().toISOString(),
        messages: convMessages,
      }, null, 2);
    } else if (format === 'html') {
      exportContent = `
<!DOCTYPE html>
<html>
<head>
  <title>Conversation with ${selectedConversation.name}</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
    .message { margin: 10px 0; padding: 10px; border-radius: 8px; }
    .sent { background: #1565C0; color: white; text-align: right; }
    .received { background: #f0f0f0; }
    .time { font-size: 0.8em; opacity: 0.7; }
  </style>
</head>
<body>
  <h1>Conversation with ${selectedConversation.name}</h1>
  <p>Exported on ${new Date().toLocaleString()}</p>
  <hr>
  ${convMessages.map(msg => `
    <div class="message ${msg.sender === 'me' ? 'sent' : 'received'}">
      <div><strong>${msg.sender === 'me' ? 'You' : msg.sender}</strong></div>
      <div>${msg.text}</div>
      <div class="time">${msg.time}</div>
    </div>
  `).join('')}
</body>
</html>`;
    }

    const blob = new Blob([exportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `conversation_${selectedConversation.name.replace(/\s+/g, '_')}_${Date.now()}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setExportDialog(false);
    showSnackbar(`Conversation exported as ${format.toUpperCase()}`);
  };

  // Handle Bulk Delete
  const handleBulkDelete = () => {
    setMessages(prev => ({
      ...prev,
      [selectedConversation.id]: prev[selectedConversation.id].filter(
        m => !selectedMessages.includes(m.id)
      ),
    }));

    setBulkSelectMode(false);
    setSelectedMessages([]);
    showSnackbar(`Deleted ${selectedMessages.length} message(s)`);
  };

  // Handle Insert Template
  const handleInsertTemplate = (template) => {
    setMessageInput(template.content);
    setTemplatesDialog(false);
    showSnackbar('Template inserted!');
  };

  // Handle Update Presence
  const handleUpdatePresence = () => {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === selectedConversation.id
          ? { ...conv, presenceStatus, presenceMessage }
          : conv
      )
    );
    setPresenceDialog(false);
    showSnackbar('Presence updated!');
  };

  // Filter Conversations
  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conv.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'All' ||
                         (filter === 'Unread' && conv.unread > 0) ||
                         (filter === 'Starred' && conv.starred) ||
                         (filter === 'Pinned' && conv.pinned);
    return matchesSearch && matchesFilter;
  });

  // Quick Actions
  const quickActions = [
    { icon: <PollIcon />, name: 'Create Poll', onClick: () => setPollDialog(true) },
    { icon: <AnalyticsIcon />, name: 'Analytics', onClick: () => setAnalyticsDialog(true) },
    { icon: <ForwardIcon />, name: 'Forward', onClick: () => { setBulkSelectMode(true); setForwardDialog(true); } },
    { icon: <ExportIcon />, name: 'Export', onClick: () => setExportDialog(true) },
    { icon: <AutoIcon />, name: 'Auto-Reply', onClick: () => setAutoReplyDialog(true) },
    { icon: <KeyboardIcon />, name: 'Shortcuts', onClick: () => setKeyboardShortcutsDialog(true) },
  ];

  return (
    <ThemeProvider theme={corporateTheme}>
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
        <StyledPaper elevation={0}>
          <Grid container sx={{ height: '100%' }}>
            {/* Conversations List */}
            <Grid
              item
              xs={12}
              md={showInfo ? 3 : 4}
              sx={{
                borderRight: `2px solid ${alpha(corporateTheme.palette.divider, 0.08)}`,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              {/* Header */}
              <HeaderBar>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: 'white',
                      color: 'primary.main',
                      fontWeight: 600,
                    }}
                  >
                    <BusinessIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ lineHeight: 1.2 }}>
                      Messages
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.9 }}>
                      {conversations.length} conversations
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1}>
                  <Tooltip title="Quick Actions">
                    <IconButton
                      sx={{ color: 'white' }}
                      onClick={() => setQuickActionsOpen(!quickActionsOpen)}
                    >
                      <SpeedIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Settings">
                    <IconButton sx={{ color: 'white' }}>
                      <SettingsIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </HeaderBar>

              {/* Search and Filters */}
              <Box sx={{ p: 2, borderBottom: `1px solid ${alpha(corporateTheme.palette.divider, 0.08)}` }}>
                <TextField
                  id="conversation-search"
                  fullWidth
                  size="small"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: 'text.secondary' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      bgcolor: alpha(corporateTheme.palette.primary.main, 0.04),
                    },
                  }}
                />
                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                  {['All', 'Unread', 'Starred', 'Pinned'].map((filterType) => (
                    <Chip
                      key={filterType}
                      label={filterType}
                      size="small"
                      onClick={() => setFilter(filterType)}
                      sx={{
                        fontWeight: 600,
                        bgcolor: filter === filterType ? 'primary.main' : alpha(corporateTheme.palette.primary.main, 0.08),
                        color: filter === filterType ? 'white' : 'primary.main',
                        '&:hover': {
                          bgcolor: filter === filterType ? 'primary.dark' : alpha(corporateTheme.palette.primary.main, 0.12),
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Box>

              {/* Bulk Select Mode Banner */}
              {bulkSelectMode && (
                <Box
                  sx={{
                    p: 1.5,
                    bgcolor: alpha(corporateTheme.palette.info.main, 0.1),
                    borderBottom: `1px solid ${alpha(corporateTheme.palette.divider, 0.08)}`,
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" fontWeight={600} sx={{ color: 'info.main' }}>
                      {selectedMessages.length} message(s) selected
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Tooltip title="Forward">
                        <IconButton size="small" onClick={() => setForwardDialog(true)}>
                          <ForwardIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" color="error" onClick={handleBulkDelete}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Cancel">
                        <IconButton
                          size="small"
                          onClick={() => {
                            setBulkSelectMode(false);
                            setSelectedMessages([]);
                          }}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Stack>
                </Box>
              )}

              {/* Conversations List */}
              <List sx={{ flex: 1, overflowY: 'auto', p: 0 }}>
                {filteredConversations.map((conversation) => (
                  <ListItemButton
                    key={conversation.id}
                    selected={selectedConversation?.id === conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    sx={{
                      px: 2,
                      py: 1.5,
                      borderBottom: `1px solid ${alpha(corporateTheme.palette.divider, 0.05)}`,
                      '&.Mui-selected': {
                        bgcolor: alpha(corporateTheme.palette.primary.main, 0.08),
                        borderLeft: `4px solid ${corporateTheme.palette.primary.main}`,
                      },
                      '&:hover': {
                        bgcolor: alpha(corporateTheme.palette.primary.main, 0.04),
                      },
                    }}
                  >
                    <ListItemAvatar>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        variant="dot"
                        sx={{
                          '& .MuiBadge-badge': {
                            bgcolor: conversation.online ? 'success.main' : 'grey.400',
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            border: '2px solid white',
                            animation: conversation.typing ? `${pulse} 1.5s ease-in-out infinite` : 'none',
                          },
                        }}
                      >
                        <Avatar
                          sx={{
                            bgcolor: 'primary.main',
                            width: 48,
                            height: 48,
                            fontWeight: 600,
                            fontSize: '1.1rem',
                          }}
                        >
                          {conversation.avatar}
                        </Avatar>
                      </Badge>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography variant="subtitle2" fontWeight={600} noWrap sx={{ flex: 1 }}>
                            {conversation.name}
                          </Typography>
                          {conversation.pinned && (
                            <PushPinIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                          )}
                          {conversation.starred && (
                            <StarIcon sx={{ fontSize: 16, color: 'warning.main' }} />
                          )}
                        </Stack>
                      }
                      secondary={
                        <Box>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                            sx={{ mb: 0.5 }}
                          >
                            {conversation.typing ? 'Typing...' : conversation.lastMessage}
                          </Typography>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap">
                            {conversation.labels.slice(0, 2).map((label) => (
                              <Chip
                                key={label}
                                label={label}
                                size="small"
                                sx={{
                                  height: 20,
                                  fontSize: '0.65rem',
                                  fontWeight: 600,
                                  bgcolor: alpha(corporateTheme.palette.primary.main, 0.1),
                                  color: 'primary.dark',
                                }}
                              />
                            ))}
                          </Stack>
                        </Box>
                      }
                    />
                    <Stack alignItems="flex-end" spacing={0.5} sx={{ ml: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        {conversation.time}
                      </Typography>
                      {conversation.unread > 0 && (
                        <Badge
                          badgeContent={conversation.unread}
                          color="primary"
                          sx={{
                            '& .MuiBadge-badge': {
                              fontWeight: 600,
                              minWidth: 20,
                              height: 20,
                              fontSize: '0.7rem',
                            },
                          }}
                        />
                      )}
                    </Stack>
                  </ListItemButton>
                ))}
              </List>
            </Grid>

            {/* Chat Area */}
            <Grid
              item
              xs={12}
              md={showInfo ? 6 : 8}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <ChatHeader>
                    <Stack direction="row" alignItems="center" spacing={2} sx={{ flex: 1 }}>
                      <Avatar
                        sx={{
                          width: 48,
                          height: 48,
                          bgcolor: 'primary.main',
                          fontWeight: 600,
                        }}
                      >
                        {selectedConversation.avatar}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" fontWeight={600}>
                          {selectedConversation.name}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: '50%',
                              bgcolor: selectedConversation.online ? 'success.main' : 'grey.400',
                            }}
                          />
                          <Typography variant="caption" color="text.secondary">
                            {selectedConversation.presenceStatus} · {selectedConversation.presenceMessage}
                          </Typography>
                        </Stack>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <Tooltip title="Voice Call">
                        <IconButton color="primary">
                          <PhoneIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Video Call">
                        <IconButton color="primary">
                          <VideoCallIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={bulkSelectMode ? 'Exit Selection Mode' : 'Bulk Select'}>
                        <IconButton
                          color={bulkSelectMode ? 'secondary' : 'default'}
                          onClick={() => {
                            setBulkSelectMode(!bulkSelectMode);
                            setSelectedMessages([]);
                          }}
                        >
                          <SelectAllIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Info">
                        <IconButton onClick={() => setShowInfo(!showInfo)}>
                          <InfoIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="More">
                        <IconButton>
                          <MoreVertIcon />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </ChatHeader>

                  {/* Messages Area */}
                  <Box
                    sx={{
                      flex: 1,
                      overflowY: 'auto',
                      p: 3,
                      bgcolor: alpha(corporateTheme.palette.primary.main, 0.02),
                      backgroundImage: `radial-gradient(${alpha(corporateTheme.palette.primary.main, 0.05)} 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }}
                  >
                    {(messages[selectedConversation.id] || []).map((message) => (
                      <Box
                        key={message.id}
                        sx={{
                          display: 'flex',
                          justifyContent: message.sender === 'me' ? 'flex-end' : 'flex-start',
                          mb: 2,
                          position: 'relative',
                        }}
                      >
                        {bulkSelectMode && (
                          <Checkbox
                            size="small"
                            checked={selectedMessages.includes(message.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedMessages([...selectedMessages, message.id]);
                              } else {
                                setSelectedMessages(selectedMessages.filter(id => id !== message.id));
                              }
                            }}
                            sx={{ mr: 1, mt: 1 }}
                          />
                        )}
                        
                        <Box sx={{ maxWidth: '70%' }}>
                          {message.type === 'poll' ? (
                            <Card
                              sx={{
                                background: 'white',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                animation: `${slideInUp} 0.3s ease-out`,
                              }}
                            >
                              <CardContent>
                                <Stack spacing={2}>
                                  <Stack direction="row" alignItems="center" spacing={1}>
                                    <PollIcon color="primary" />
                                    <Typography variant="subtitle1" fontWeight={600}>
                                      {message.poll.question}
                                    </Typography>
                                  </Stack>
                                  {message.poll.options.map((option, index) => {
                                    const totalVotes = message.poll.options.reduce((sum, opt) => sum + opt.votes, 0);
                                    const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0;
                                    const isVoted = option.voters.includes('me');

                                    return (
                                      <Box key={index}>
                                        <Button
                                          fullWidth
                                          variant={isVoted ? 'contained' : 'outlined'}
                                          onClick={() => handleVoteOnPoll(message.id, index)}
                                          sx={{
                                            justifyContent: 'space-between',
                                            textTransform: 'none',
                                            position: 'relative',
                                            overflow: 'hidden',
                                          }}
                                        >
                                          <Box
                                            sx={{
                                              position: 'absolute',
                                              left: 0,
                                              top: 0,
                                              bottom: 0,
                                              width: `${percentage}%`,
                                              bgcolor: alpha(corporateTheme.palette.primary.main, 0.1),
                                              transition: 'width 0.3s ease',
                                            }}
                                          />
                                          <Typography
                                            variant="body2"
                                            fontWeight={600}
                                            sx={{ position: 'relative', zIndex: 1 }}
                                          >
                                            {option.text}
                                          </Typography>
                                          <Typography
                                            variant="caption"
                                            fontWeight={600}
                                            sx={{ position: 'relative', zIndex: 1 }}
                                          >
                                            {option.votes} vote{option.votes !== 1 ? 's' : ''} · {percentage.toFixed(0)}%
                                          </Typography>
                                        </Button>
                                      </Box>
                                    );
                                  })}
                                  <Stack direction="row" justifyContent="space-between">
                                    <Typography variant="caption" color="text.secondary">
                                      {message.poll.allowMultiple ? 'Multiple votes allowed' : 'Single vote only'}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      Ends in {message.poll.duration}h
                                    </Typography>
                                  </Stack>
                                </Stack>
                              </CardContent>
                            </Card>
                          ) : (
                            <MessageBubble
                              sent={message.sender === 'me'}
                              onClick={(e) => {
                                if (!bulkSelectMode && e.detail === 2) {
                                  setReactionMenu({ open: true, messageId: message.id, anchorEl: e.currentTarget });
                                }
                              }}
                            >
                              <Stack spacing={0.5}>
                                {message.sender !== 'me' && (
                                  <Typography variant="caption" fontWeight={600} sx={{ opacity: 0.9 }}>
                                    {message.sender}
                                  </Typography>
                                )}
                                {message.forwarded && (
                                  <Stack direction="row" alignItems="center" spacing={0.5} sx={{ opacity: 0.7 }}>
                                    <ForwardIcon sx={{ fontSize: 14 }} />
                                    <Typography variant="caption">
                                      Forwarded from {message.originalSender}
                                    </Typography>
                                  </Stack>
                                )}
                                <Typography variant="body1">{message.text}</Typography>
                                <Stack direction="row" alignItems="center" spacing={1} justifyContent="space-between">
                                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                                    {message.time}
                                  </Typography>
                                  {message.sender === 'me' && (
                                    <Stack direction="row" alignItems="center" spacing={0.3}>
                                      {message.edited && (
                                        <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.65rem' }}>
                                          edited
                                        </Typography>
                                      )}
                                      {message.status === 'read' ? (
                                        <DoneAllIcon sx={{ fontSize: 14, opacity: 0.7 }} />
                                      ) : message.status === 'delivered' ? (
                                        <DoneAllIcon sx={{ fontSize: 14, opacity: 0.5 }} />
                                      ) : (
                                        <DoneIcon sx={{ fontSize: 14, opacity: 0.5 }} />
                                      )}
                                    </Stack>
                                  )}
                                </Stack>
                              </Stack>

                              {/* Message Reactions */}
                              {message.reactions.length > 0 && (
                                <ReactionContainer>
                                  {message.reactions.map((reaction, index) => (
                                    <ReactionBubble
                                      key={index}
                                      label={`${reaction.emoji} ${reaction.count}`}
                                      size="small"
                                      onClick={() => handleAddReaction(message.id, reaction.emoji)}
                                    />
                                  ))}
                                </ReactionContainer>
                              )}
                            </MessageBubble>
                          )}
                        </Box>
                      </Box>
                    ))}
                    <div ref={messagesEndRef} />
                  </Box>

                  {/* Message Input */}
                  <Box
                    sx={{
                      p: 2,
                      borderTop: `1px solid ${alpha(corporateTheme.palette.divider, 0.08)}`,
                      bgcolor: 'white',
                    }}
                  >
                    <Stack direction="row" spacing={1} alignItems="flex-end">
                      <Tooltip title="Message Templates">
                        <IconButton
                          size="small"
                          onClick={() => setTemplatesDialog(true)}
                          sx={{ mb: 1 }}
                        >
                          <LightbulbIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Attach File">
                        <IconButton size="small" sx={{ mb: 1 }}>
                          <AttachFileIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Emoji">
                        <IconButton size="small" sx={{ mb: 1 }}>
                          <EmojiIcon />
                        </IconButton>
                      </Tooltip>
                      <TextField
                        fullWidth
                        multiline
                        maxRows={4}
                        placeholder="Type a message..."
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 3,
                            bgcolor: alpha(corporateTheme.palette.primary.main, 0.04),
                          },
                        }}
                      />
                      <Tooltip title="Send">
                        <IconButton
                          color="primary"
                          onClick={handleSendMessage}
                          disabled={!messageInput.trim()}
                          sx={{
                            mb: 1,
                            bgcolor: 'primary.main',
                            color: 'white',
                            '&:hover': { bgcolor: 'primary.dark' },
                            '&:disabled': { bgcolor: 'grey.300' },
                          }}
                        >
                          <SendIcon />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                    {autoReplyEnabled && (
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
                        <AutoIcon sx={{ fontSize: 16, color: 'success.main' }} />
                        <Typography variant="caption" fontWeight={600} sx={{ color: 'success.main' }}>
                          Auto-reply is active
                        </Typography>
                      </Stack>
                    )}
                  </Box>
                </>
              ) : (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                  }}
                >
                  <Stack alignItems="center" spacing={2}>
                    <BusinessIcon sx={{ fontSize: 80, color: 'text.secondary', opacity: 0.3 }} />
                    <Typography variant="h6" color="text.secondary">
                      Select a conversation to start messaging
                    </Typography>
                  </Stack>
                </Box>
              )}
            </Grid>

            {/* Info Panel */}
            {showInfo && selectedConversation && (
              <Grid
                item
                xs={12}
                md={3}
                sx={{
                  borderLeft: `2px solid ${alpha(corporateTheme.palette.divider, 0.08)}`,
                  overflowY: 'auto',
                  p: 3,
                  animation: `${slideInUp} 0.3s ease-out`,
                }}
              >
                <Stack spacing={3}>
                  {/* Profile */}
                  <Box sx={{ textAlign: 'center' }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: 'primary.main',
                        margin: '0 auto',
                        fontSize: '2rem',
                        fontWeight: 600,
                      }}
                    >
                      {selectedConversation.avatar}
                    </Avatar>
                    <Typography variant="h6" fontWeight={600} sx={{ mt: 2 }}>
                      {selectedConversation.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedConversation.role}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedConversation.company}
                    </Typography>
                    
                    <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<PersonSearchIcon />}
                        onClick={() => setPresenceDialog(true)}
                      >
                        Update Status
                      </Button>
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Quick Actions */}
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                      Quick Actions
                    </Typography>
                    <Stack spacing={1}>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<PollIcon />}
                        onClick={() => setPollDialog(true)}
                      >
                        Create Poll
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<AnalyticsIcon />}
                        onClick={() => setAnalyticsDialog(true)}
                      >
                        View Analytics
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<ExportIcon />}
                        onClick={() => setExportDialog(true)}
                      >
                        Export Chat
                      </Button>
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Conversation Info */}
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                      Conversation Details
                    </Typography>
                    <Stack spacing={1.5}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Messages
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {messages[selectedConversation.id]?.length || 0}
                        </Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Labels
                        </Typography>
                        <Stack direction="row" spacing={0.5}>
                          {selectedConversation.labels.map((label) => (
                            <Chip key={label} label={label} size="small" />
                          ))}
                        </Stack>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Folder
                        </Typography>
                        <Chip
                          icon={<FolderIcon sx={{ fontSize: 16 }} />}
                          label={selectedConversation.folder}
                          size="small"
                        />
                      </Stack>
                    </Stack>
                  </Box>

                  {selectedConversation.type === 'group' && (
                    <>
                      <Divider />
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1.5 }}>
                          Group Members ({selectedConversation.members.length})
                        </Typography>
                        <List dense>
                          {selectedConversation.members.map((member, index) => (
                            <ListItem key={index}>
                              <ListItemAvatar>
                                <Avatar sx={{ width: 32, height: 32, fontSize: '0.9rem' }}>
                                  {member.charAt(0)}
                                </Avatar>
                              </ListItemAvatar>
                              <ListItemText
                                primary={member}
                                primaryTypographyProps={{ variant: 'body2' }}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </Box>
                    </>
                  )}
                </Stack>
              </Grid>
            )}
          </Grid>
        </StyledPaper>

        {/* Quick Actions Speed Dial */}
        <SpeedDial
          ariaLabel="Quick Actions"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          icon={<SpeedDialIcon />}
          open={quickActionsOpen}
          onClose={() => setQuickActionsOpen(false)}
          onOpen={() => setQuickActionsOpen(true)}
        >
          {quickActions.map((action) => (
            <SpeedDialAction
              key={action.name}
              icon={action.icon}
              tooltipTitle={action.name}
              onClick={() => {
                action.onClick();
                setQuickActionsOpen(false);
              }}
            />
          ))}
        </SpeedDial>

        {/* Reaction Menu */}
        <Menu
          anchorEl={reactionMenu.anchorEl}
          open={reactionMenu.open}
          onClose={() => setReactionMenu({ open: false, messageId: null, anchorEl: null })}
        >
          <Stack direction="row" spacing={1} sx={{ px: 2, py: 1 }}>
            {availableReactions.map((emoji) => (
              <Tooltip key={emoji} title={emoji}>
                <IconButton
                  size="small"
                  onClick={() => handleAddReaction(reactionMenu.messageId, emoji)}
                  sx={{
                    fontSize: '1.5rem',
                    '&:hover': {
                      transform: 'scale(1.3)',
                      transition: 'transform 0.2s ease',
                    },
                  }}
                >
                  {emoji}
                </IconButton>
              </Tooltip>
            ))}
          </Stack>
        </Menu>

        {/* Create Poll Dialog */}
        <Dialog
          open={pollDialog}
          onClose={() => setPollDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PollIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Create Poll
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                label="Poll Question"
                placeholder="What's your question?"
                value={currentPoll.question}
                onChange={(e) => setCurrentPoll({ ...currentPoll, question: e.target.value })}
              />
              
              {currentPoll.options.map((option, index) => (
                <Stack key={index} direction="row" spacing={1}>
                  <TextField
                    fullWidth
                    label={`Option ${index + 1}`}
                    placeholder={`Enter option ${index + 1}`}
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...currentPoll.options];
                      newOptions[index] = e.target.value;
                      setCurrentPoll({ ...currentPoll, options: newOptions });
                    }}
                  />
                  {currentPoll.options.length > 2 && (
                    <IconButton
                      color="error"
                      onClick={() => {
                        const newOptions = currentPoll.options.filter((_, i) => i !== index);
                        setCurrentPoll({ ...currentPoll, options: newOptions });
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Stack>
              ))}
              
              {currentPoll.options.length < 5 && (
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={() => setCurrentPoll({ ...currentPoll, options: [...currentPoll.options, ''] })}
                >
                  Add Option
                </Button>
              )}
              
              <FormControl fullWidth>
                <InputLabel>Duration (hours)</InputLabel>
                <Select
                  value={currentPoll.duration}
                  onChange={(e) => setCurrentPoll({ ...currentPoll, duration: e.target.value })}
                  label="Duration (hours)"
                >
                  <MenuItem value={1}>1 hour</MenuItem>
                  <MenuItem value={6}>6 hours</MenuItem>
                  <MenuItem value={12}>12 hours</MenuItem>
                  <MenuItem value={24}>24 hours</MenuItem>
                  <MenuItem value={48}>48 hours</MenuItem>
                  <MenuItem value={72}>72 hours</MenuItem>
                </Select>
              </FormControl>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={currentPoll.allowMultiple}
                    onChange={(e) => setCurrentPoll({ ...currentPoll, allowMultiple: e.target.checked })}
                  />
                }
                label="Allow multiple votes"
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPollDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleCreatePoll}>
              Create Poll
            </Button>
          </DialogActions>
        </Dialog>

        {/* Analytics Dialog */}
        <Dialog
          open={analyticsDialog}
          onClose={() => setAnalyticsDialog(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <AnalyticsIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Chat Analytics
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              {/* Overview Cards */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ bgcolor: alpha(corporateTheme.palette.primary.main, 0.08) }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <ChatIcon color="primary" />
                        <Typography variant="h4" fontWeight={600}>
                          {chatAnalytics.totalMessages}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Messages
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ bgcolor: alpha(corporateTheme.palette.success.main, 0.08) }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <TrendingUpIcon color="success" />
                        <Typography variant="h4" fontWeight={600}>
                          {chatAnalytics.engagementRate}%
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Engagement Rate
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ bgcolor: alpha(corporateTheme.palette.warning.main, 0.08) }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <TimerIcon color="warning" />
                        <Typography variant="h4" fontWeight={600}>
                          {chatAnalytics.averageResponseTime}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Avg Response Time
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ bgcolor: alpha(corporateTheme.palette.info.main, 0.08) }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <MoodIcon color="info" />
                        <Typography variant="h4" fontWeight={600}>
                          {chatAnalytics.sentimentScore}%
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Sentiment Score
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              {/* Messages Per Day Chart */}
              <Card>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                    Messages This Week
                  </Typography>
                  <Stack spacing={1}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <Box key={day}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Typography variant="body2" sx={{ minWidth: 40 }}>
                            {day}
                          </Typography>
                          <Box sx={{ flex: 1 }}>
                            <LinearProgress
                              variant="determinate"
                              value={(chatAnalytics.messagesPerDay[index] / 25) * 100}
                              sx={{ height: 8, borderRadius: 4 }}
                            />
                          </Box>
                          <Typography variant="body2" fontWeight={600} sx={{ minWidth: 30 }}>
                            {chatAnalytics.messagesPerDay[index]}
                          </Typography>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>

              {/* Top Contacts */}
              <Card>
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                    Most Active Contacts
                  </Typography>
                  <List>
                    {chatAnalytics.topContacts.map((contact, index) => (
                      <ListItem key={index}>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            {contact.name.charAt(0)}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={contact.name}
                          secondary={`${contact.messageCount} messages`}
                        />
                        <Chip
                          label={`#${index + 1}`}
                          size="small"
                          color="primary"
                          sx={{ fontWeight: 600 }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAnalyticsDialog(false)}>Close</Button>
            <Button variant="contained" startIcon={<ExportIcon />}>
              Export Report
            </Button>
          </DialogActions>
        </Dialog>

        {/* Forward Dialog */}
        <Dialog
          open={forwardDialog}
          onClose={() => setForwardDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <ForwardIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Forward Messages
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Select conversations to forward {selectedMessages.length} message(s)
            </Typography>
            <List>
              {conversations
                .filter(conv => conv.id !== selectedConversation?.id)
                .map((conv) => (
                  <ListItemButton
                    key={conv.id}
                    onClick={() => handleForwardMessages([conv.id])}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {conv.avatar}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={conv.name}
                      secondary={conv.company}
                    />
                  </ListItemButton>
                ))}
            </List>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setForwardDialog(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>

        {/* Export Dialog */}
        <Dialog
          open={exportDialog}
          onClose={() => setExportDialog(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <ExportIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Export Conversation
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Choose export format
            </Typography>
            <Stack spacing={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<DescriptionIcon />}
                onClick={() => handleExportConversation('txt')}
              >
                Text File (.txt)
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<DescriptionIcon />}
                onClick={() => handleExportConversation('json')}
              >
                JSON File (.json)
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<DescriptionIcon />}
                onClick={() => handleExportConversation('html')}
              >
                HTML File (.html)
              </Button>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setExportDialog(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>

        {/* Message Templates Dialog */}
        <Dialog
          open={templatesDialog}
          onClose={() => setTemplatesDialog(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <LightbulbIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Message Templates
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {messageTemplates.map((template) => (
                <Card
                  key={template.id}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: alpha(corporateTheme.palette.primary.main, 0.04),
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s ease',
                    },
                  }}
                  onClick={() => handleInsertTemplate(template)}
                >
                  <CardContent>
                    <Stack spacing={1}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="subtitle1" fontWeight={600}>
                          {template.title}
                        </Typography>
                        <Chip
                          label={template.category}
                          size="small"
                          color="primary"
                          sx={{ fontWeight: 600 }}
                        />
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        {template.content}
                      </Typography>
                      <Stack direction="row" spacing={0.5}>
                        {template.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.7rem',
                              bgcolor: alpha(corporateTheme.palette.primary.main, 0.1),
                            }}
                          />
                        ))}
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTemplatesDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Auto-Reply Settings Dialog */}
        <Dialog
          open={autoReplyDialog}
          onClose={() => setAutoReplyDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <AutoIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Auto-Reply Settings
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={autoReplyEnabled}
                    onChange={(e) => setAutoReplyEnabled(e.target.checked)}
                    color="success"
                  />
                }
                label={
                  <Typography variant="body1" fontWeight={600}>
                    Enable Auto-Reply
                  </Typography>
                }
              />

              <Divider />

              <Typography variant="subtitle2" fontWeight={600}>
                Auto-Reply Rules
              </Typography>

              {autoReplySettings.map((rule, index) => (
                <Card key={rule.id} variant="outlined">
                  <CardContent>
                    <Stack spacing={2}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Chip
                          label={`Trigger: "${rule.trigger}"`}
                          size="small"
                          color="primary"
                        />
                        <Switch
                          checked={rule.enabled}
                          onChange={(e) => {
                            const newSettings = [...autoReplySettings];
                            newSettings[index].enabled = e.target.checked;
                            setAutoReplySettings(newSettings);
                          }}
                        />
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        Response: {rule.response}
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <HourglassIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">
                          Delay: {rule.delay / 1000}s
                        </Typography>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAutoReplyDialog(false)}>Close</Button>
            <Button variant="contained">Save Settings</Button>
          </DialogActions>
        </Dialog>

        {/* Presence Update Dialog */}
        <Dialog
          open={presenceDialog}
          onClose={() => setPresenceDialog(false)}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PersonSearchIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Update Presence
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={presenceStatus}
                  onChange={(e) => setPresenceStatus(e.target.value)}
                  label="Status"
                >
                  <MenuItem value="Available">🟢 Available</MenuItem>
                  <MenuItem value="Busy">🔴 Busy</MenuItem>
                  <MenuItem value="Away">🟡 Away</MenuItem>
                  <MenuItem value="Offline">⚫ Offline</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                label="Status Message"
                placeholder="What's your status?"
                value={presenceMessage}
                onChange={(e) => setPresenceMessage(e.target.value)}
                multiline
                rows={2}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPresenceDialog(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleUpdatePresence}>
              Update
            </Button>
          </DialogActions>
        </Dialog>

        {/* Keyboard Shortcuts Dialog */}
        <Dialog
          open={keyboardShortcutsDialog}
          onClose={() => setKeyboardShortcutsDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <KeyboardIcon color="primary" />
              <Typography variant="h6" fontWeight={600}>
                Keyboard Shortcuts
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              {[
                { keys: 'Ctrl/Cmd + K', action: 'Search conversations' },
                { keys: 'Ctrl/Cmd + N', action: 'New chat' },
                { keys: 'Ctrl/Cmd + B', action: 'Toggle bulk select mode' },
                { keys: 'Ctrl/Cmd + /', action: 'Show keyboard shortcuts' },
                { keys: 'Enter', action: 'Send message' },
                { keys: 'Shift + Enter', action: 'New line in message' },
                { keys: 'Escape', action: 'Exit bulk select mode' },
                { keys: 'Double Click', action: 'Add reaction to message' },
              ].map((shortcut, index) => (
                <Stack
                  key={index}
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography variant="body2">{shortcut.action}</Typography>
                  <Chip
                    label={shortcut.keys}
                    size="small"
                    sx={{
                      fontFamily: 'monospace',
                      fontWeight: 600,
                      bgcolor: alpha(corporateTheme.palette.primary.main, 0.1),
                    }}
                  />
                </Stack>
              ))}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setKeyboardShortcutsDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            variant="filled"
            sx={{ borderRadius: 2 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
};

export default MessagesApp;